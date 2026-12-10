/* sbdb.js — a tiny Firestore-like adapter over supabase-js v2 and the
 * public.docs table (collection, id, data jsonb, version, updated_at).
 *
 *   const db = SBDB.create(supabaseClient)
 *   const off = db.collection('posts').onSnapshot(snap => {
 *     snap.docs.forEach(d => console.log(d.id, d.data()))   // snap.metadata.fromCache === false
 *   }, err => console.error(err.code))
 *   await db.collection('posts').doc('id').set({...})       // upsert (replace data)
 *   await db.collection('posts').doc('id').update({...})    // shallow merge (RPC merge_doc)
 *   await db.collection('posts').doc('id').delete()
 *   await db.collection('posts').doc().set({...})           // new random id
 *   await db.rpc('decide_approval', {p_id, p_status, p_note})
 *
 * Errors are thrown as Error objects with a Firestore-style .code
 * ('permission-denied', 'not-found', 'invalid-argument', 'unauthenticated',
 * 'failed-precondition', 'unavailable', 'unknown').
 */
(function () {
  'use strict';
  var TABLE = 'docs';
  var PAGE = 1000;

  function codeOf(e) {
    var c = e && (e.code || '');
    var m = String((e && (e.message || e.details)) || '');
    if (c === '42501' || /permission denied|row-level security/i.test(m)) return 'permission-denied';
    if (c === 'P0002' || c === 'PGRST116') return 'not-found';
    if (c === '22023' || c === '23514' || c === '22P02') return 'invalid-argument';
    if (c === '55000') return 'failed-precondition';
    if (c === 'PGRST301' || c === 'PGRST302' || /jwt/i.test(m)) return 'unauthenticated';
    if (/fetch|network|Failed to/i.test(m)) return 'unavailable';
    return 'unknown';
  }
  function wrap(e) {
    if (e && e.code && /^[a-z-]+$/.test(e.code)) return e;
    var err = new Error((e && e.message) || 'error');
    err.code = codeOf(e);
    err.cause = e;
    return err;
  }
  function newId() {
    var a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', b = new Uint8Array(20), s = '';
    crypto.getRandomValues(b);
    for (var i = 0; i < b.length; i++) s += a[b[i] % a.length];
    return s;
  }
  function clone(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }

  function create(sb) {
    if (!sb || !sb.from) throw new Error('SBDB.create needs a supabase client');
    var live = {};          // collection -> {rows: Map(id -> {data, version}), subs: Set, chan, timer, loading}
    var delChan = null;     // one unfiltered DELETE listener for all collections

    function emit(col) {
      var L = live[col]; if (!L || L.timer) return;
      L.timer = setTimeout(function () {
        L.timer = null;
        var docs = [];
        L.rows.forEach(function (r, id) { docs.push({ id: id, data: function () { var d = clone(r.data) || {}; if (r.at) d._at = r.at; return d; } }); });
        var snap = { docs: docs, size: docs.length, empty: docs.length === 0, metadata: { fromCache: false, hasPendingWrites: false } };
        L.subs.forEach(function (s) { try { s.cb(snap); } catch (e) { console.error(e); } });
      }, 16);
    }

    function apply(col, row) {
      var L = live[col]; if (!L || !row || row.id == null) return;
      var cur = L.rows.get(row.id);
      if (cur && cur.version > (row.version || 0)) return;   // stale event
      L.rows.set(row.id, { data: row.data || {}, version: row.version || 0, at: row.updated_at || new Date().toISOString() });
      if (L.loading) L.touched.add(row.id);
      emit(col);
    }

    function remove(col, id) {
      var L = live[col]; if (!L) return;
      if (L.rows.delete(id)) emit(col);
      if (L.loading) L.touched.add(id);
    }

    async function fetchAll(col) {
      var L = live[col]; if (!L) return;
      L.loading = true; L.touched = new Set();
      try {
        var seen = new Map(), from = 0;
        for (;;) {
          var res = await sb.from(TABLE).select('id,data,version,updated_at').eq('collection', col).order('id').range(from, from + PAGE - 1);
          if (res.error) throw res.error;
          (res.data || []).forEach(function (r) { seen.set(r.id, r); });
          if (!res.data || res.data.length < PAGE) break;
          from += PAGE;
        }
        seen.forEach(function (r, id) {
          var cur = L.rows.get(id);
          if (!cur || !L.touched.has(id) || cur.version <= r.version) L.rows.set(id, { data: r.data || {}, version: r.version || 0, at: r.updated_at });
        });
        Array.from(L.rows.keys()).forEach(function (id) { if (!seen.has(id) && !L.touched.has(id)) L.rows.delete(id); });
        L.ready = true;
        L.loading = false;
        emit(col);
      } catch (e) {
        L.loading = false;
        var err = wrap(e);
        L.subs.forEach(function (s) { if (s.err) try { s.err(err); } catch (x) {} });
      }
    }

    function ensureDeleteChannel() {
      if (delChan) return;
      delChan = sb.channel('afaq-docs-delete')
        .on('postgres_changes', { event: 'DELETE', schema: 'public', table: TABLE }, function (p) {
          var o = p && p.old; if (o && o.collection) remove(o.collection, o.id);
        })
        .subscribe();
    }

    function startLive(col) {
      if (live[col]) return live[col];
      var L = live[col] = { rows: new Map(), subs: new Set(), timer: null, loading: false, touched: new Set(), ready: false, chan: null };
      ensureDeleteChannel();
      var first = true;
      L.chan = sb.channel('afaq-docs-' + col)
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: TABLE, filter: 'collection=eq.' + col }, function (p) { apply(col, p.new); })
        .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: TABLE, filter: 'collection=eq.' + col }, function (p) { apply(col, p.new); })
        .subscribe(function (status) {
          // (Re)subscribed → reload the collection so nothing missed while offline is lost.
          if (status === 'SUBSCRIBED' && !first) fetchAll(col);
          if (status === 'SUBSCRIBED') first = false;
        });
      fetchAll(col);
      return L;
    }

    function stopLive(col) {
      var L = live[col]; if (!L || L.subs.size) return;
      try { sb.removeChannel(L.chan); } catch (e) {}
      delete live[col];
    }

    function refreshAll(cols) { (Array.isArray(cols) ? cols : Object.keys(live)).forEach(function (c) { if (live[c]) fetchAll(c); }); }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') refreshAll(); });
      window.addEventListener('online', function () { refreshAll(); });
    }

    function docRef(col, id) {
      id = id == null ? newId() : String(id);
      return {
        id: id,
        set: async function (data) {
          if (!data || typeof data !== 'object' || Array.isArray(data)) throw wrap({ code: '22023', message: 'data must be an object' });
          if (data._at !== undefined) { data = Object.assign({}, data); delete data._at; }
          var r = await sb.from(TABLE).upsert({ collection: col, id: id, data: data }, { onConflict: 'collection,id' }).select('id,data,version,updated_at');
          if (r.error) throw wrap(r.error);
          if (!r.data || !r.data.length) throw wrap({ code: '42501', message: 'permission denied' });
          apply(col, r.data[0]);
        },
        update: async function (patch) {
          var r = await sb.rpc('merge_doc', { p_collection: col, p_id: id, p_patch: patch || {} });
          if (r.error) throw wrap(r.error);
          // Show the merged doc right away; the realtime event (same or newer version) confirms it.
          var L = live[col], cur = L && L.rows.get(id);
          if (L && r.data && typeof r.data === 'object') apply(col, { id: id, data: r.data, version: (cur ? cur.version : 0) + 1 });
        },
        delete: async function () {
          var r = await sb.from(TABLE).delete().eq('collection', col).eq('id', id).select('id');
          if (r.error) throw wrap(r.error);
          if (!r.data || !r.data.length) throw wrap({ code: '42501', message: 'permission denied or not found' });
          remove(col, id);
        }
      };
    }

    return {
      collection: function (col) {
        col = String(col);
        return {
          doc: function (id) { return docRef(col, id); },
          onSnapshot: function (cb, err) {
            var L = startLive(col), s = { cb: cb, err: err };
            L.subs.add(s);
            if (L.ready) emit(col);
            return function () { L.subs.delete(s); stopLive(col); };
          }
        };
      },
      rpc: async function (name, args) {
        var r = await sb.rpc(name, args || {});
        if (r.error) throw wrap(r.error);
        return r.data;
      },
      refresh: refreshAll
    };
  }

  window.SBDB = { create: create, newId: newId };
})();
