var vn = Object.defineProperty;
var zn = (t, e, o) => e in t ? vn(t, e, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: o
}) : t[e] = o;
var F = (t, e, o) => zn(t, typeof e != "symbol" ? e + "" : e, o);
import {m as qt, a as fo, T as h0, F as V0, b as Te, P as Ct, s as M0, c as r0, H as g0, R as Et, d as Ue, S as F0, e as Xt, f as ke, g as Yt, r as Pn, B as u0, h as v0, p as Sn, l as kn, i as je, j as An, k as Q0, n as Ht, o as In, q as Oo, t as Fo, U as Cn} from "./index-DQhZo6hh.js";
import {h as Q, b7 as Tn, b8 as En, b9 as Nn, B as Rt, aO as wt, w as Ft, g as ft, ba as _n, Q as Qt, a as Lt, E as Nt, C as Gt, aZ as i0, V as rt, bb as Y0, aT as yt, bc as Fe, aR as Kt, aS as a0, bd as at, be as K0, bf as e0, a$ as U0, bg as we, bh as c0, bi as On, aU as po, aV as ge, bj as E0, a_ as ao, U as I0, I as b0, K as qo, t as Qo, bk as mo, aW as re, s as R0, y as he, M as Fn, aX as Jo, x as ie, O as uo, i as ro, aP as Ln, a8 as Gn, X as Jt, S as Lo, j as Bn} from "./three-BCEJWiw8.js";
const Ce = 0
  , Rn = 1
  , Vn = new Q
  , Go = new Tn
  , De = new En
  , Bo = new Q
  , Ae = new Nn;
class Kn {
    constructor() {
        this.tolerance = -1,
        this.faces = [],
        this.newFaces = [],
        this.assigned = new Ro,
        this.unassigned = new Ro,
        this.vertices = []
    }
    setFromPoints(e) {
        if (e.length >= 4) {
            this.makeEmpty();
            for (let o = 0, n = e.length; o < n; o++)
                this.vertices.push(new Wn(e[o]));
            this._compute()
        }
        return this
    }
    setFromObject(e) {
        const o = [];
        return e.updateMatrixWorld(!0),
        e.traverse(function(n) {
            const s = n.geometry;
            if (s !== void 0) {
                const r = s.attributes.position;
                if (r !== void 0)
                    for (let a = 0, i = r.count; a < i; a++) {
                        const c = new Q;
                        c.fromBufferAttribute(r, a).applyMatrix4(n.matrixWorld),
                        o.push(c)
                    }
            }
        }),
        this.setFromPoints(o)
    }
    containsPoint(e) {
        const o = this.faces;
        for (let n = 0, s = o.length; n < s; n++)
            if (o[n].distanceToPoint(e) > this.tolerance)
                return !1;
        return !0
    }
    intersectRay(e, o) {
        const n = this.faces;
        let s = -1 / 0
          , r = 1 / 0;
        for (let a = 0, i = n.length; a < i; a++) {
            const c = n[a]
              , h = c.distanceToPoint(e.origin)
              , l = c.normal.dot(e.direction);
            if (h > 0 && l >= 0)
                return null;
            const d = l !== 0 ? -h / l : 0;
            if (!(d <= 0) && (l > 0 ? r = Math.min(d, r) : s = Math.max(d, s),
            s > r))
                return null
        }
        return s !== -1 / 0 ? e.at(s, o) : e.at(r, o),
        o
    }
    intersectsRay(e) {
        return this.intersectRay(e, Vn) !== null
    }
    makeEmpty() {
        return this.faces = [],
        this.vertices = [],
        this
    }
    _addVertexToFace(e, o) {
        return e.face = o,
        o.outside === null ? this.assigned.append(e) : this.assigned.insertBefore(o.outside, e),
        o.outside = e,
        this
    }
    _removeVertexFromFace(e, o) {
        return e === o.outside && (e.next !== null && e.next.face === o ? o.outside = e.next : o.outside = null),
        this.assigned.remove(e),
        this
    }
    _removeAllVerticesFromFace(e) {
        if (e.outside !== null) {
            const o = e.outside;
            let n = e.outside;
            for (; n.next !== null && n.next.face === e; )
                n = n.next;
            return this.assigned.removeSubList(o, n),
            o.prev = n.next = null,
            e.outside = null,
            o
        }
    }
    _deleteFaceVertices(e, o) {
        const n = this._removeAllVerticesFromFace(e);
        if (n !== void 0)
            if (o === void 0)
                this.unassigned.appendChain(n);
            else {
                let s = n;
                do {
                    const r = s.next;
                    o.distanceToPoint(s.point) > this.tolerance ? this._addVertexToFace(s, o) : this.unassigned.append(s),
                    s = r
                } while (s !== null)
            }
        return this
    }
    _resolveUnassignedPoints(e) {
        if (this.unassigned.isEmpty() === !1) {
            let o = this.unassigned.first();
            do {
                const n = o.next;
                let s = this.tolerance
                  , r = null;
                for (let a = 0; a < e.length; a++) {
                    const i = e[a];
                    if (i.mark === Ce) {
                        const c = i.distanceToPoint(o.point);
                        if (c > s && (s = c,
                        r = i),
                        s > 1e3 * this.tolerance)
                            break
                    }
                }
                r !== null && this._addVertexToFace(o, r),
                o = n
            } while (o !== null)
        }
        return this
    }
    _computeExtremes() {
        const e = new Q
          , o = new Q
          , n = []
          , s = [];
        for (let r = 0; r < 3; r++)
            n[r] = s[r] = this.vertices[0];
        e.copy(this.vertices[0].point),
        o.copy(this.vertices[0].point);
        for (let r = 0, a = this.vertices.length; r < a; r++) {
            const i = this.vertices[r]
              , c = i.point;
            for (let h = 0; h < 3; h++)
                c.getComponent(h) < e.getComponent(h) && (e.setComponent(h, c.getComponent(h)),
                n[h] = i);
            for (let h = 0; h < 3; h++)
                c.getComponent(h) > o.getComponent(h) && (o.setComponent(h, c.getComponent(h)),
                s[h] = i)
        }
        return this.tolerance = 3 * Number.EPSILON * (Math.max(Math.abs(e.x), Math.abs(o.x)) + Math.max(Math.abs(e.y), Math.abs(o.y)) + Math.max(Math.abs(e.z), Math.abs(o.z))),
        {
            min: n,
            max: s
        }
    }
    _computeInitialHull() {
        const e = this.vertices
          , o = this._computeExtremes()
          , n = o.min
          , s = o.max;
        let r = 0
          , a = 0;
        for (let f = 0; f < 3; f++) {
            const g = s[f].point.getComponent(f) - n[f].point.getComponent(f);
            g > r && (r = g,
            a = f)
        }
        const i = n[a]
          , c = s[a];
        let h, l;
        r = 0,
        Go.set(i.point, c.point);
        for (let f = 0, g = this.vertices.length; f < g; f++) {
            const u = e[f];
            if (u !== i && u !== c) {
                Go.closestPointToPoint(u.point, !0, Bo);
                const p = Bo.distanceToSquared(u.point);
                p > r && (r = p,
                h = u)
            }
        }
        r = -1,
        De.setFromCoplanarPoints(i.point, c.point, h.point);
        for (let f = 0, g = this.vertices.length; f < g; f++) {
            const u = e[f];
            if (u !== i && u !== c && u !== h) {
                const p = Math.abs(De.distanceToPoint(u.point));
                p > r && (r = p,
                l = u)
            }
        }
        const d = [];
        if (De.distanceToPoint(l.point) < 0) {
            d.push(t0.create(i, c, h), t0.create(l, c, i), t0.create(l, h, c), t0.create(l, i, h));
            for (let f = 0; f < 3; f++) {
                const g = (f + 1) % 3;
                d[f + 1].getEdge(2).setTwin(d[0].getEdge(g)),
                d[f + 1].getEdge(1).setTwin(d[g + 1].getEdge(0))
            }
        } else {
            d.push(t0.create(i, h, c), t0.create(l, i, c), t0.create(l, c, h), t0.create(l, h, i));
            for (let f = 0; f < 3; f++) {
                const g = (f + 1) % 3;
                d[f + 1].getEdge(2).setTwin(d[0].getEdge((3 - f) % 3)),
                d[f + 1].getEdge(0).setTwin(d[g + 1].getEdge(1))
            }
        }
        for (let f = 0; f < 4; f++)
            this.faces.push(d[f]);
        for (let f = 0, g = e.length; f < g; f++) {
            const u = e[f];
            if (u !== i && u !== c && u !== h && u !== l) {
                r = this.tolerance;
                let p = null;
                for (let M = 0; M < 4; M++) {
                    const y = this.faces[M].distanceToPoint(u.point);
                    y > r && (r = y,
                    p = this.faces[M])
                }
                p !== null && this._addVertexToFace(u, p)
            }
        }
        return this
    }
    _reindexFaces() {
        const e = [];
        for (let o = 0; o < this.faces.length; o++) {
            const n = this.faces[o];
            n.mark === Ce && e.push(n)
        }
        return this.faces = e,
        this
    }
    _nextVertexToAdd() {
        if (this.assigned.isEmpty() === !1) {
            let e, o = 0;
            const n = this.assigned.first().face;
            let s = n.outside;
            do {
                const r = n.distanceToPoint(s.point);
                r > o && (o = r,
                e = s),
                s = s.next
            } while (s !== null && s.face === n);
            return e
        }
    }
    _computeHorizon(e, o, n, s) {
        this._deleteFaceVertices(n),
        n.mark = Rn;
        let r;
        o === null ? r = o = n.getEdge(0) : r = o.next;
        do {
            const a = r.twin
              , i = a.face;
            i.mark === Ce && (i.distanceToPoint(e) > this.tolerance ? this._computeHorizon(e, a, i, s) : s.push(r)),
            r = r.next
        } while (r !== o);
        return this
    }
    _addAdjoiningFace(e, o) {
        const n = t0.create(e, o.tail(), o.head());
        return this.faces.push(n),
        n.getEdge(-1).setTwin(o.twin),
        n.getEdge(0)
    }
    _addNewFaces(e, o) {
        this.newFaces = [];
        let n = null
          , s = null;
        for (let r = 0; r < o.length; r++) {
            const a = o[r]
              , i = this._addAdjoiningFace(e, a);
            n === null ? n = i : i.next.setTwin(s),
            this.newFaces.push(i.face),
            s = i
        }
        return n.next.setTwin(s),
        this
    }
    _addVertexToHull(e) {
        const o = [];
        return this.unassigned.clear(),
        this._removeVertexFromFace(e, e.face),
        this._computeHorizon(e.point, null, e.face, o),
        this._addNewFaces(e, o),
        this._resolveUnassignedPoints(this.newFaces),
        this
    }
    _cleanup() {
        return this.assigned.clear(),
        this.unassigned.clear(),
        this.newFaces = [],
        this
    }
    _compute() {
        let e;
        for (this._computeInitialHull(); (e = this._nextVertexToAdd()) !== void 0; )
            this._addVertexToHull(e);
        return this._reindexFaces(),
        this._cleanup(),
        this
    }
}
class t0 {
    constructor() {
        this.normal = new Q,
        this.midpoint = new Q,
        this.area = 0,
        this.constant = 0,
        this.outside = null,
        this.mark = Ce,
        this.edge = null
    }
    static create(e, o, n) {
        const s = new t0
          , r = new $e(e,s)
          , a = new $e(o,s)
          , i = new $e(n,s);
        return r.next = i.prev = a,
        a.next = r.prev = i,
        i.next = a.prev = r,
        s.edge = r,
        s.compute()
    }
    getEdge(e) {
        let o = this.edge;
        for (; e > 0; )
            o = o.next,
            e--;
        for (; e < 0; )
            o = o.prev,
            e++;
        return o
    }
    compute() {
        const e = this.edge.tail()
          , o = this.edge.head()
          , n = this.edge.next.head();
        return Ae.set(e.point, o.point, n.point),
        Ae.getNormal(this.normal),
        Ae.getMidpoint(this.midpoint),
        this.area = Ae.getArea(),
        this.constant = this.normal.dot(this.midpoint),
        this
    }
    distanceToPoint(e) {
        return this.normal.dot(e) - this.constant
    }
}
class $e {
    constructor(e, o) {
        this.vertex = e,
        this.prev = null,
        this.next = null,
        this.twin = null,
        this.face = o
    }
    head() {
        return this.vertex
    }
    tail() {
        return this.prev ? this.prev.vertex : null
    }
    length() {
        const e = this.head()
          , o = this.tail();
        return o !== null ? o.point.distanceTo(e.point) : -1
    }
    lengthSquared() {
        const e = this.head()
          , o = this.tail();
        return o !== null ? o.point.distanceToSquared(e.point) : -1
    }
    setTwin(e) {
        return this.twin = e,
        e.twin = this,
        this
    }
}
class Wn {
    constructor(e) {
        this.point = e,
        this.prev = null,
        this.next = null,
        this.face = null
    }
}
class Ro {
    constructor() {
        this.head = null,
        this.tail = null
    }
    first() {
        return this.head
    }
    last() {
        return this.tail
    }
    clear() {
        return this.head = this.tail = null,
        this
    }
    insertBefore(e, o) {
        return o.prev = e.prev,
        o.next = e,
        o.prev === null ? this.head = o : o.prev.next = o,
        e.prev = o,
        this
    }
    insertAfter(e, o) {
        return o.prev = e,
        o.next = e.next,
        o.next === null ? this.tail = o : o.next.prev = o,
        e.next = o,
        this
    }
    append(e) {
        return this.head === null ? this.head = e : this.tail.next = e,
        e.prev = this.tail,
        e.next = null,
        this.tail = e,
        this
    }
    appendChain(e) {
        for (this.head === null ? this.head = e : this.tail.next = e,
        e.prev = this.tail; e.next !== null; )
            e = e.next;
        return this.tail = e,
        this
    }
    remove(e) {
        return e.prev === null ? this.head = e.next : e.prev.next = e.next,
        e.next === null ? this.tail = e.prev : e.next.prev = e.prev,
        this
    }
    removeSubList(e, o) {
        return e.prev === null ? this.head = o.next : e.prev.next = o.next,
        o.next === null ? this.tail = e.prev : o.next.prev = e.prev,
        this
    }
    isEmpty() {
        return this.head === null
    }
}
class tn extends Rt {
    constructor(e=[]) {
        super();
        const o = []
          , n = []
          , r = new Kn().setFromPoints(e).faces;
        for (let a = 0; a < r.length; a++) {
            const i = r[a];
            let c = i.edge;
            do {
                const h = c.head().point;
                o.push(h.x, h.y, h.z),
                n.push(i.normal.x, i.normal.y, i.normal.z),
                c = c.next
            } while (c !== i.edge)
        }
        this.setAttribute("position", new wt(o,3)),
        this.setAttribute("normal", new wt(n,3))
    }
}
const Xn = t => t === "low" ? 0 : t === "mid" ? 1 : 2
  , Vo = {
    bench: {
        r: 1.65,
        h: 1.55
    },
    crate: {
        r: 1.2,
        h: 1.4
    },
    giftStack: {
        r: 1,
        h: 2.7
    },
    sled: {
        r: 1.9,
        h: 1.15
    },
    lantern: {
        r: .4,
        h: 2.65
    },
    fence: {
        r: 1.65,
        h: 1.45
    },
    robin: {
        r: .4,
        h: .55
    },
    twigs: {
        r: .95,
        h: 1.5
    },
    firewood: {
        r: 1.5,
        h: 1.7
    },
    barrel: {
        r: .55,
        h: 1.4
    },
    signpost: {
        r: 1.25,
        h: 2.65
    },
    mailbox: {
        r: .45,
        h: 1.95
    },
    snowman: {
        r: 1.15,
        h: 3.05
    },
    nutcracker: {
        r: .5,
        h: 2.75
    },
    teddy: {
        r: .65,
        h: 1.95
    },
    reindeer: {
        r: 1.45,
        h: 3.1
    },
    pottedTree: {
        r: .6,
        h: 2.5
    },
    rock: {
        r: 1.35,
        h: 1.35
    },
    berryBush: {
        r: 1.2,
        h: 1.3
    },
    well: {
        r: 1.55,
        h: 3.95
    },
    cart: {
        r: 1.95,
        h: 1.6
    },
    stump: {
        r: .95,
        h: 1.1
    },
    birdhouse: {
        r: .55,
        h: 3.15
    }
}
  , Z = (t, e, o) => new Q(t,e,o)
  , Ko = {
    bench: [Z(-.85, 1.468, -.53), Z(.9, 1.468, -.53), Z(-1.42, 1.155, -.1), Z(.1, .81, .3)],
    crate: [Z(-.3, 1.26, -.35)],
    fence: [Z(0, 1, -.05), Z(-.7, 1, -.05)],
    signpost: [Z(0, 2.6, 0)],
    mailbox: [Z(0, 1.93, 0)],
    well: [Z(.5, 3.9, 0), Z(0, 1.11, .97)],
    birdhouse: [Z(0, 3.12, .1), Z(0, 2.476, .39)],
    cart: [Z(-1.17, 1.1, .28), Z(.72, 1.1, 0)],
    firewood: [Z(.35, 1.61, -.1), Z(-.7, 1.58, .2)],
    sled: [Z(.85, .58, 0)]
}
  , G = 0
  , X = 1
  , fe = 2
  , j = 3
  , pe = 4
  , dt = 5
  , vt = 6
  , en = 7
  , Yn = 8
  , Hn = 16
  , lt = {
    GLAZE: G,
    WOOD: X,
    STONE: fe,
    METAL: j,
    LEAF: pe,
    CLOTH: dt,
    SNOW: vt,
    GLOW: en,
    ICE: Yn,
    NOSNOW: Hn
}
  , q = t => new Gt(t)
  , w = {
    cranberry: q("#8E1B24"),
    pine: q("#1F3D2E"),
    pine2: q("#2f5a40"),
    gold: q("#C9A45C"),
    cream: q("#F3EAD8"),
    walnut: q("#5A3A26"),
    wood1: q("#7a4f2e"),
    wood2: q("#9a6a3f"),
    wood3: q("#b08050"),
    snow: q("#F4F7FB"),
    night: q("#14213A"),
    iron: q("#1d1a18"),
    stone1: q("#8a857e"),
    stone2: q("#a29c92"),
    berry: q("#b3121f"),
    robin: q("#d2642a"),
    robinBack: q("#6b4a32"),
    seam: q("#3a2618"),
    hollow: q("#24170f"),
    coal: q("#141110"),
    carrot: q("#d9682a"),
    rope: q("#cdb88c"),
    belly: q("#ede3d2"),
    wing: q("#56392a"),
    robinEdge: q("#8d8780"),
    bark: q("#4a3020"),
    sap: q("#d8b583"),
    heart: q("#b8874f"),
    pith: q("#7a5532"),
    base: q("#2a1d17"),
    water: q("#1a2a44"),
    straw: q("#d9b96a"),
    apple: q("#a3161f"),
    leafy: q("#3c6b3f")
}
  , kt = (t, e) => t.clone().multiplyScalar(e)
  , p0 = (t, e, o) => t.clone().lerp(e, o);
function N0(t) {
    let e = t >>> 0;
    return () => (e = e * 1664525 + 1013904223 >>> 0) / 4294967296
}
const W0 = (t, e) => {
    const o = Math.sin(t * 127.1 + e * 311.7) * 43758.5453;
    return o - Math.floor(o)
}
  , me = [0, 0, 0];
function on(t, e) {
    const o = t.s ?? 1
      , n = new ft().compose(new Q(...t.p ?? me), new Qt().setFromEuler(new E0(...t.r ?? me,"YXZ")), typeof o == "number" ? new Q(o,o,o) : new Q(...o));
    return e ? e.clone().multiply(n) : n
}
const it = (t, e=me, o=1, n) => on({
    p: t,
    r: e,
    s: o
}, n);
class Zn {
    constructor(e, o) {
        F(this, "parts", []);
        F(this, "glows", []);
        F(this, "rnd");
        this.d = o,
        this.rnd = N0(e)
    }
    n(e, o, n=o) {
        return this.d === 0 ? e : this.d === 1 ? o : n
    }
    add(e, o, n, s={}, r={}) {
        const a = e.index ? e.toNonIndexed() : e.clone();
        e.dispose();
        for (const b of Object.keys(a.attributes))
            b !== "position" && b !== "normal" && a.deleteAttribute(b);
        a.attributes.normal || a.computeVertexNormals();
        const i = a.attributes.position
          , c = a.attributes.normal
          , h = i.count
          , l = new Float32Array(h * 3)
          , d = new Float32Array(h * 2)
          , f = new Float32Array(h * 3)
          , g = r.seed ?? this.rnd();
        a.computeBoundingBox();
        const u = a.boundingBox.getSize(new Q)
          , p = r.grain ? new Q(...r.grain) : u.x >= u.y && u.x >= u.z ? Z(1, 0, 0) : u.y >= u.z ? Z(0, 1, 0) : Z(0, 0, 1)
          , M = (b, S) => {
            const [A,I] = Array.isArray(S) ? S : [S, n];
            l[b * 3] = A.r,
            l[b * 3 + 1] = A.g,
            l[b * 3 + 2] = A.b,
            d[b * 2] = I,
            d[b * 2 + 1] = g
        }
        ;
        if (o instanceof Gt)
            for (let b = 0; b < h; b++)
                M(b, o);
        else {
            const b = new Q
              , S = new Q
              , A = new Q
              , I = new Q;
            if (r.vertex)
                for (let N = 0; N < h; N++)
                    M(N, o(b.fromBufferAttribute(i, N), S.fromBufferAttribute(c, N)));
            else
                for (let N = 0; N < h; N += 3) {
                    b.set(0, 0, 0),
                    S.set(0, 0, 0);
                    for (let P = 0; P < 3; P++)
                        b.add(A.fromBufferAttribute(i, N + P)),
                        S.add(I.fromBufferAttribute(c, N + P));
                    const z = o(b.multiplyScalar(1 / 3), S.normalize());
                    for (let P = 0; P < 3; P++)
                        M(N + P, z)
                }
        }
        const y = on(s, r.at);
        a.applyMatrix4(y),
        p.transformDirection(y);
        for (let b = 0; b < h; b++)
            f.set([p.x, p.y, p.z], b * 3);
        a.setAttribute("color", new Lt(l,3)),
        a.setAttribute("aMat", new Lt(d,2)),
        a.setAttribute("aGrain", new Lt(f,3)),
        this.parts.push(a)
    }
    snow(e, o, n, s, r=0, a, i=this.rnd()) {
        const [c,h] = this.n([1, 8], [2, 12], [3, 16]);
        this.add(n0(e, o, n, c, h, Math.min(.03, n * .4), i), w.snow, vt, {
            p: s,
            r: [0, r, 0]
        }, {
            at: a
        })
    }
    finish(e) {
        const o = qt(this.parts);
        if (!o)
            throw new Error("props: merge failed");
        if (this.parts.forEach(s => s.dispose()),
        e > 0) {
            const s = o.attributes.position
              , r = o.attributes.color
              , a = o.attributes.aMat;
            for (let i = 0; i < s.count; i++) {
                const c = s.getY(i);
                if (c >= e || Math.round(a.getX(i)) === vt)
                    continue;
                const h = Math.max(0, c / e)
                  , l = .7 + .3 * h * h * (3 - 2 * h);
                r.setXYZ(i, r.getX(i) * l, r.getY(i) * l, r.getZ(i) * l)
            }
        }
        const n = fo(o);
        return o.dispose(),
        n.computeBoundingBox(),
        n.computeBoundingSphere(),
        {
            geo: n,
            glows: this.glows
        }
    }
}
const $ = (t, e, o) => new Kt(t,e,o)
  , D = (t, e, o, n, s=!1, r=0) => new at(t,e,o,n,1,s,r)
  , tt = (t, e, o) => new yt(t,e,o)
  , wo = (t, e) => new yt(1,t,e,0,Math.PI * 2,0,Math.PI / 2)
  , o0 = (t, e, o, n=!1) => new c0(t,e,o,1,n)
  , Bt = (t, e, o, n, s=Math.PI * 2) => new e0(t,e,o,n,s)
  , H0 = (t, e, o=0) => new U0(t.map( ([n,s]) => new rt(n,s)),e,o)
  , Z0 = t => new On(t)
  , xe = t => new we(t)
  , X0 = (t, e, o, n) => new po(new ge(t),e,o,n);
function U(t, e, o, n) {
    n = Math.min(n, .45 * Math.min(t, e, o));
    const s = t / 2
      , r = e / 2
      , a = o / 2
      , i = [];
    for (const c of [-1, 1])
        for (const h of [-1, 1])
            for (const l of [-1, 1])
                i.push(Z(c * s, h * (r - n), l * (a - n)), Z(c * (s - n), h * r, l * (a - n)), Z(c * (s - n), h * (r - n), l * a));
    return new tn(i)
}
function n0(t, e, o, n=2, s=12, r=.02, a=0) {
    const i = [0, o, 0]
      , c = [];
    for (let l = 0; l <= n; l++) {
        const d = l === n
          , f = d ? 1 : (l + 1) / n;
        for (let g = 0; g < s; g++) {
            const u = g / s * Math.PI * 2 + Math.PI / s
              , p = Math.cos(u)
              , M = Math.sin(u)
              , y = Math.pow(Math.pow(Math.abs(p), 4) + Math.pow(Math.abs(M), 4), -.25)
              , b = 1 + .07 * Math.sin(u * 3 + a * 6.28) * f
              , S = d ? 1.05 : f
              , A = 1 + .08 * Math.sin(u * 2 + a * 9.1) * f;
            i.push(p * y * (t / 2) * S * b, d ? -r : o * Math.sqrt(Math.max(0, 1 - f ** 4)) * A, M * y * (e / 2) * S * b)
        }
    }
    for (let l = 0; l < s; l++)
        c.push(0, 1 + (l + 1) % s, 1 + l);
    for (let l = 0; l < n; l++)
        for (let d = 0; d < s; d++) {
            const f = 1 + l * s + d
              , g = 1 + l * s + (d + 1) % s;
            c.push(f, g, g + s, f, g + s, f + s)
        }
    const h = new Rt;
    return h.setAttribute("position", new wt(i,3)),
    h.setIndex(c),
    h.computeVertexNormals(),
    h
}
function nn(t, e, o) {
    const n = new at(e,e,t,o,1,!1);
    return n.rotateZ(Math.PI / 2),
    n.scale(1, .62, 1),
    n
}
function sn(t) {
    t.deleteAttribute("normal"),
    t.deleteAttribute("uv");
    const e = fo(t);
    return t.dispose(),
    e
}
function an(t, e, o) {
    const n = sn(t)
      , s = n.attributes.position;
    for (let r = 0; r < s.count; r++) {
        const a = 1 + (o() - .5) * e;
        s.setXYZ(r, s.getX(r) * a, s.getY(r) * a, s.getZ(r) * a)
    }
    return n.computeVertexNormals(),
    n
}
function Wo(t, e, o, n) {
    const s = new i0;
    return s.moveTo(t, -o / 2),
    s.lineTo(t + e - n, -o / 2),
    s.lineTo(t + e, 0),
    s.lineTo(t + e - n, o / 2),
    s.lineTo(t, o / 2),
    s.closePath(),
    s
}
const Ee = (t, e, o=0) => new K0(t,o > 0 ? {
    depth: e,
    bevelEnabled: !0,
    bevelThickness: o,
    bevelSize: o,
    bevelSegments: 1,
    curveSegments: 4
} : {
    depth: e,
    bevelEnabled: !1,
    curveSegments: 1
})
  , Ne = t => (Math.atan2(t.x, t.z) + Math.PI * 2) % (Math.PI * 2);
function Un(t, e) {
    const [o,n] = [[w.wood2, X], [w.pine2, G], [w.cranberry, G]][e]
      , s = -.2;
    for (const r of [-1, 1]) {
        const a = r * 1.42;
        if (t.d === 0)
            t.add($(.09, 1.1, .1), w.iron, j, {
                p: [a, .55, .34]
            }),
            t.add($(.09, 1.52, .1), w.iron, j, {
                p: [a, .745, -.47],
                r: [s, 0, 0]
            });
        else {
            const i = t.n(0, 10, 14)
              , c = t.n(0, 5, 6);
            t.add(X0([Z(a, .02, .44), Z(a, .3, .36), Z(a, .7, .33), Z(a, 1.1, .36)], i, .048, c), w.iron, j),
            t.add(X0([Z(a, .02, -.4), Z(a, .36, -.36), Z(a, .74, -.44), Z(a, 1.12, -.54), Z(a, 1.5, -.62)], i, .05, c), w.iron, j);
            for (const h of [.45, -.41])
                t.add(tt(1, 6, 4), w.iron, j, {
                    p: [a, .04, h],
                    s: [.07, .045, .1]
                });
            t.add(X0([Z(a, .7, .33), Z(a, .5, .05), Z(a, .48, -.2), Z(a, .7, -.44)], t.n(0, 8, 10), .026, 4), w.iron, j)
        }
        t.add($(.09, .08, .9), w.iron, j, {
            p: [a, .7, -.04]
        }),
        t.add(t.d === 0 ? $(.1, .07, .97) : U(.12, .07, .97, .025), w.iron, j, {
            p: [a, 1.12, -.065]
        }),
        t.add(Bt(.09, .03, t.n(3, 5), t.n(4, 8), Math.PI * 1.5), w.iron, j, {
            p: [a, 1.03, .42],
            r: [0, Math.PI / 2, 0]
        })
    }
    for (const r of [.3, .02, -.26])
        t.add(U(3, .07, .25, .025), kt(o, .92 + t.rnd() * .16), n, {
            p: [0, .775, r]
        });
    for (const r of [.3, .6]) {
        const a = .745 + .98 * r + .016915000000000003
          , i = -.47 - .199 * r + .085 * .98;
        t.add(U(3, .24, .07, .025), kt(o, .92 + t.rnd() * .16), n, {
            p: [0, a, i],
            r: [s, 0, 0]
        })
    }
    if (t.d > 0)
        for (const r of [-1, 1])
            t.add(tt(.035, 5, 4), w.iron, j, {
                p: [r * 1.33, .81, .3]
            });
    t.snow(1.25, .66, .085, [.72, .81, .03])
}
function jn(t, e) {
    if (t.d === 0) {
        t.add($(1.2, 1.16, 1.2), w.wood3, X, {
            p: [0, .58, 0]
        });
        for (const n of [.39, .78])
            t.add($(1.214, .028, 1.214), w.seam, X, {
                p: [0, n, 0]
            })
    } else {
        t.add($(1.12, 1.14, 1.12), w.hollow, X, {
            p: [0, .58, 0]
        });
        for (let n = 0; n < 4; n++)
            for (let s = 0; s < 3; s++) {
                const r = it([0, 0, 0], [0, n * Math.PI / 2, 0]);
                t.add(U(1.14, .36, .07, .018), kt(w.wood3, .86 + t.rnd() * .22), X, {
                    p: [0, .2 + s * .385, .57]
                }, {
                    at: r,
                    grain: [1, 0, 0]
                })
            }
    }
    for (const [n,s] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
        t.add(t.d === 0 ? $(.15, 1.2, .15) : U(.16, 1.2, .16, .03), w.wood1, X, {
            p: [n * .555, .6, s * .555]
        });
    const o = n => {
        if (t.d === 0) {
            t.add($(1.32, .1, 1.32), w.wood2, X, {}, {
                at: n
            });
            for (const s of [-.22, .22])
                t.add($(.026, .104, 1.322), w.seam, X, {
                    p: [s, 0, 0]
                }, {
                    at: n
                });
            return
        }
        for (const s of [-.44, 0, .44])
            t.add(U(.42, .08, 1.32, .02), kt(w.wood2, .9 + t.rnd() * .18), X, {
                p: [s, .01, 0]
            }, {
                at: n,
                grain: [0, 0, 1]
            });
        for (const s of [-.48, .48])
            t.add(U(1.3, .06, .16, .02), w.wood1, X, {
                p: [0, -.06, s]
            }, {
                at: n
            })
    }
    ;
    if (e === 0)
        o(it([0, 1.21, 0])),
        t.snow(.9, .78, .1, [.16, 1.255, .06]);
    else {
        if (t.add(new a0(1.12,1.12), w.hollow, G, {
            p: [0, t.d === 0 ? 1.165 : 1.152, 0],
            r: [-Math.PI / 2, 0, 0]
        }),
        o(it([-.28, 1.21, -.32], [0, .26, 0])),
        t.d > 0)
            for (let s = 0; s < 5; s++)
                t.add($(.5, .012, .03), w.straw, dt, {
                    p: [.1 + (t.rnd() - .5) * .6, 1.13, .2 + (t.rnd() - .5) * .5],
                    r: [0, t.rnd() * 3, 0]
                });
        t.n([[.36, 1.2, .36], [.08, 1.17, .42]], [[.36, 1.2, .36], [.08, 1.17, .42], [.3, 1.16, .08], [-.02, 1.14, .18], [.46, 1.15, .12]]).forEach( (s, r) => {
            const a = r % 2 ? p0(w.apple, w.gold, .35) : w.apple;
            t.add(tt(.16, t.n(5, 8), t.n(3, 6)), a, G, {
                p: s,
                s: [1, .9, 1]
            }),
            t.d > 0 && t.add(D(.008, .012, .07, 3), w.seam, X, {
                p: [s[0], s[1] + .15, s[2]],
                r: [.3, 0, .2]
            })
        }
        )
    }
}
const io = t => t === w.gold ? j : G;
function rn(t, e, o) {
    const n = io(e);
    for (const s of [-1, 1])
        if (t.add(Bt(.12, .035, t.n(3, 5), t.n(7, 12)), e, n, {
            p: [s * .11, .1, 0],
            r: [0, 0, -s * .55],
            s: [1, .85, .7]
        }, {
            at: o
        }),
        t.d === 0)
            t.add($(.09, .012, .3), e, n, {
                p: [s * .08, .008, .12],
                r: [0, s * .5, 0]
            }, {
                at: o
            });
        else {
            const r = new i0([new rt(-.045,0), new rt(.045,0), new rt(.045,.32), new rt(0,.27), new rt(-.045,.32)]);
            t.add(Ee(r, .012), e, n, {
                p: [s * .05, .016, .02],
                r: [Math.PI / 2, s * .5, 0]
            }, {
                at: o
            })
        }
    t.add(tt(.06, t.n(5, 8), t.n(3, 5)), e, n, {
        p: [0, .04, 0],
        s: [1, .9, .8]
    }, {
        at: o
    })
}
function f0(t, e, o, n, s, r, a, i, c=!0) {
    t.add(c ? U(e, o, n, .04) : $(e, o, n), r, G, {
        p: [0, o / 2, 0]
    }, {
        at: s
    }),
    t.add($(e + .02, o + .02, .13), a, io(a), {
        p: [0, o / 2, 0]
    }, {
        at: s
    }),
    t.add($(.13, o + .02, n + .02), a, io(a), {
        p: [0, o / 2, 0]
    }, {
        at: s
    }),
    i && rn(t, a, it([0, o, 0], me, 1, s))
}
function Dn(t, e) {
    const o = w;
    if (e < 2) {
        const r = e === 0 ? [[o.cranberry, o.gold], [o.gold, o.cranberry], [o.cream, o.cranberry]] : [[o.pine, o.cream], [o.cream, o.pine2], [o.cranberry, o.cream]];
        f0(t, 1.5, 1, 1.3, it([0, 0, 0]), r[0][0], r[0][1], !1),
        f0(t, 1.1, .8, .95, it([.06, 1, -.04], [0, .38, 0]), r[1][0], r[1][1], !1),
        f0(t, .72, .62, .72, it([-.04, 1.8, .03], [0, -.2, 0]), r[2][0], r[2][1], !0),
        t.d > 0 && (t.add(U(.26, .17, .02, .008), o.cream, G, {
            p: [.42, .62, .665],
            r: [0, 0, .25]
        }),
        t.add(D(.006, .006, .3, 3, !0), o.gold, j, {
            p: [.36, .84, .662],
            r: [0, 0, .5]
        }),
        t.snow(.34, .3, .06, [-.52, 1, .38]));
        return
    }
    f0(t, 1.45, .9, 1.25, it([0, 0, 0], [0, .1, 0]), o.night, o.gold, !1);
    const n = it([.05, .9, 0], [0, -.3, 0])
      , s = t.n(12, 18, 24);
    t.add(D(.5, .5, .56, s), o.cream, G, {
        p: [0, .28, 0]
    }, {
        at: n
    }),
    t.add(D(.53, .53, .14, s), o.cream, G, {
        p: [0, .57, 0]
    }, {
        at: n
    }),
    t.d > 0 && t.add(Bt(.505, .018, 3, s), o.gold, j, {
        p: [0, .08, 0],
        r: [Math.PI / 2, 0, 0]
    }, {
        at: n
    }),
    t.add($(.13, .68, 1.08), o.night, G, {
        p: [0, .32, 0]
    }, {
        at: n
    }),
    rn(t, o.night, it([0, .64, 0], me, 1, n))
}
function $n(t, e) {
    const o = [[-1.42, .13], [-1.3, .04], [.55, .04], [1, .1], [1.32, .38], [1.36, .7], [1.2, .84], [1.04, .74], [1.1, .6]];
    for (const s of [-.45, .45]) {
        t.add(X0(o.map( ([r,a]) => Z(r, a, s)), t.n(18, 24, 40), .045, t.n(4, 5, 6)), w.iron, j);
        for (const r of [-1, -.1, .8])
            t.add(t.d === 0 ? $(.07, .46, .07) : U(.08, .46, .08, .02), w.wood1, X, {
                p: [r, .29, s]
            });
        if (t.d > 0 && t.add(X0([Z(-1.05, .72, s), Z(-.1, .74, s), Z(.8, .72, s), Z(1.1, .62, s)], 12, .03, 4), w.wood1, X, {}, {
            grain: [1, 0, 0]
        }),
        t.d > 0)
            for (const r of [-1, .8])
                t.add(D(.022, .022, .2, 4), w.wood1, X, {
                    p: [r, .64, s]
                })
    }
    for (const s of [-.95, .75])
        t.add($(.1, .06, 1), w.wood1, X, {
            p: [s, .49, 0]
        });
    for (const s of [-.34, 0, .34])
        t.add(U(2.4, .06, .3, .02), kt(w.wood2, .92 + t.rnd() * .16), X, {
            p: [-.05, .55, s]
        });
    t.add(D(.035, .035, .9, t.n(5, 8)), w.wood1, X, {
        p: [1.35, .55, 0],
        r: [Math.PI / 2, 0, 0]
    });
    const n = [Z(1.35, .55, -.3), Z(1.6, .3, -.36), Z(1.86, .06, -.1), Z(1.8, .05, .25), Z(1.55, .3, .33), Z(1.35, .55, .3)];
    t.add(X0(n, t.n(14, 22), .025, t.n(3, 4)), w.rope, dt),
    e === 1 ? (f0(t, .7, .5, .6, it([-.6, .58, 0], [0, .12, 0]), w.cranberry, w.gold, !1, t.d > 0),
    f0(t, .5, .4, .5, it([.28, .58, .05], [0, .4, 0]), w.pine, w.cream, t.d > 0, t.d > 0)) : t.snow(1.1, .72, .07, [-.45, .58, 0])
}
function qn(t) {
    if (t.add(D(.16, .22, .12, 8), w.iron, j, {
        p: [0, .06, 0]
    }),
    t.d > 0 && t.add(D(.1, .15, .1, 8), w.iron, j, {
        p: [0, .17, 0]
    }),
    t.add(D(.06, .07, 1.42, t.n(6, 8), !0), w.iron, j, {
        p: [0, .81, 0]
    }),
    t.d > 0)
        for (const e of [.5, 1.2])
            t.add(Bt(.075, .018, 3, 8), w.iron, j, {
                p: [0, e, 0],
                r: [Math.PI / 2, 0, 0]
            });
    t.add($(.46, .06, .46), w.iron, j, {
        p: [0, 1.53, 0]
    }),
    t.add($(.36, .5, .36), q("#ffcf8a"), en, {
        p: [0, 1.81, 0]
    });
    for (const [e,o] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
        t.add($(.05, .54, .05), w.iron, j, {
            p: [e * .19, 1.81, o * .19]
        });
    t.add($(.4, .03, .4), w.iron, j, {
        p: [0, 1.81, 0]
    }),
    t.add($(.03, .5, .4), w.iron, j, {
        p: [0, 1.81, 0]
    }),
    t.add($(.4, .5, .03), w.iron, j, {
        p: [0, 1.81, 0]
    }),
    t.add($(.46, .05, .46), w.iron, j, {
        p: [0, 2.09, 0]
    }),
    t.add(o0(.38, .28, 4), w.iron, j, {
        p: [0, 2.25, 0],
        r: [0, Math.PI / 4, 0]
    }),
    t.add(tt(.05, 5, 3), w.gold, j, {
        p: [0, 2.41, 0]
    }),
    t.add(Bt(.08, .018, 3, 8), w.iron, j, {
        p: [0, 2.53, 0]
    }),
    t.d > 0 && t.add(o0(.27, .17, 4), w.snow, vt, {
        p: [0, 2.296, 0],
        r: [0, Math.PI / 4, 0]
    }),
    t.glows.push(Z(0, 1.81, 0))
}
function Qn(t, e) {
    const o = e === 1
      , n = o ? G : X
      , s = o ? w.cream : w.wood1
      , r = o ? kt(w.cream, .9) : w.walnut
      , a = o ? w.cream : w.wood2;
    for (const [i,c] of [[-1.5, .2], [1.5, .17]])
        t.add(U(c, 1.25, c, .03), s, n, {
            p: [i, .625, 0]
        }),
        t.add(o0(c * .72, .2, 4), s, n, {
            p: [i, 1.35, 0],
            r: [0, Math.PI / 4, 0]
        });
    for (const i of [.42, .92])
        t.add(t.d < 2 ? $(3, .1, .06) : U(3, .1, .06, .015), r, n, {
            p: [0, i, -.05]
        });
    for (const i of [-1.058, -.353, .353, 1.058])
        t.add(t.d < 2 ? $(.15, .95, .045) : U(.15, .95, .045, .012), kt(a, .92 + t.rnd() * .14), n, {
            p: [i, .6, 0]
        }),
        t.add(o0(.106, .14, 4), a, n, {
            r: [0, Math.PI / 4, 0]
        }, {
            at: new ft().makeTranslation(i, 1.145, 0).multiply(new ft().makeScale(1, 1, .3))
        });
    t.add(nn(2.8, .055, t.n(4, 6)), w.snow, vt, {
        p: [0, .968, -.05]
    })
}
function Jn(t, e) {
    const o = e === 1;
    for (const i of [-.045, .045])
        t.add(D(.012, .012, .14, 3, !0), w.seam, G, {
            p: [i, .07, 0]
        });
    const n = it([0, .13, 0], [o ? .5 : -.3, 0, 0])
      , s = (i, c) => c.z > .25 && c.y > -.55 ? w.robin : c.z > .08 && c.y > -.3 ? w.robinEdge : c.y < -.35 ? w.belly : w.robinBack;
    t.add(tt(1, t.n(6, 6, 8), t.n(5, 5, 6)), s, G, {
        p: [0, .11, 0],
        s: [.165, .155, .215]
    }, {
        at: n,
        vertex: !0
    });
    for (const i of [-1, 1])
        t.add(tt(1, 4, 3), w.wing, G, {
            p: [i * .15, .13, -.05],
            r: [.25, i * .12, 0],
            s: [.03, .09, .16]
        }, {
            at: n
        });
    t.add($(.11, .022, .22), kt(w.robinBack, .85), G, {
        p: [0, .13, -.26],
        r: [.55, 0, 0]
    }, {
        at: n
    });
    const r = o ? it([0, .19, .27], [.8, 0, 0]) : it([0, .44, .1], [-.15, 0, 0])
      , a = (i, c) => c.z > .3 && c.y < .45 ? w.robin : w.robinBack;
    t.add(tt(.115, t.n(6, 6, 8), t.n(4, 4, 6)), a, G, {}, {
        at: r,
        vertex: !0
    });
    for (const i of [-1, 1])
        t.add(Z0(.022), w.coal, G, {
            p: [i * .075, .025, .07]
        }, {
            at: r
        });
    t.add(o0(.026, .09, 3), w.seam, G, {
        p: [0, -.01, .135],
        r: [Math.PI / 2, 0, 0]
    }, {
        at: r
    })
}
function ts(t, e) {
    const o = N0(40 + e * 7);
    t.add(wo(t.n(7, 10), t.n(2, 3)), w.snow, vt, {
        s: [.5, .16, .42]
    });
    const n = t.n(4, 5);
    for (let s = 0; s < 4; s++) {
        const r = s / 4 * Math.PI * 2 + o() * .8
          , a = .1 + o() * .2
          , i = .85 + o() * .75
          , c = it([Math.cos(r) * a, -.05, Math.sin(r) * a], [0, -r, -(.12 + o() * .3)]);
        t.add(D(.014, .035, i, n, !0), w.walnut, X, {
            p: [0, i / 2, 0]
        }, {
            at: c
        });
        const h = s < 2 ? 2 : 1;
        for (let l = 0; l < h; l++) {
            const d = i * (.42 + l * .25)
              , f = i * (.3 + o() * .15)
              , g = it([0, d, 0], [0, o() * 6.28, (l % 2 ? 1 : -1) * (.55 + o() * .3)], 1, c);
            t.add(D(.008, .016, f, 3, !0), w.walnut, X, {
                p: [0, f / 2, 0]
            }, {
                at: g
            }),
            l === 0 && s % 2 === 0 && t.add(xe(.05), w.snow, vt, {
                p: [0, d + .02, 0],
                s: [1.3, .6, 1.3]
            }, {
                at: c
            })
        }
    }
}
function cn(t, e, o, n, s, r) {
    const a = t.n(6, 8, 9)
      , i = (c, h) => Math.abs(h.y) > .9 ? Math.hypot(c.x, c.z) < .001 ? w.heart : w.sap : s;
    t.add(D(e, e, o, a, !1, r), i, X, {
        r: [Math.PI / 2, 0, 0]
    }, {
        at: n,
        vertex: !0,
        grain: [0, 1, 0]
    })
}
function es(t) {
    const e = N0(77);
    t.add($(2.4, .08, 1), w.walnut, X, {
        p: [0, .04, 0]
    });
    for (const o of [-1.12, 1.12])
        t.add(t.d === 0 ? $(.13, 1.52, .13) : U(.14, 1.52, .14, .025), w.wood1, X, {
            p: [o, .76, 0]
        });
    t.add(U(2.7, .08, 1.2, .03), w.wood2, X, {
        p: [0, 1.56, 0],
        r: [.1, 0, 0]
    }),
    [5, 4, 3].forEach( (o, n) => {
        for (let s = 0; s < o; s++) {
            const r = (s - (o - 1) / 2) * .42 + (e() - .5) * .03
              , a = .29 + n * .364;
            cn(t, .19 + e() * .025, .86 + e() * .12, it([r, a, (e() - .5) * .08]), p0(w.bark, w.walnut, e()), e() * 1.05)
        }
    }
    ),
    t.add(n0(.62, 1, .07, t.n(1, 2), t.n(8, 12), .02, .3), w.snow, vt, {
        p: [.98, 1.605, 0],
        r: [.1, 0, 0]
    })
}
const B0 = [[.42, 0], [.49, .3], [.52, .62], [.49, .94], [.42, 1.24]];
function Xo(t) {
    for (let e = 1; e < B0.length; e++) {
        const [o,n] = B0[e - 1]
          , [s,r] = B0[e];
        if (t <= r)
            return o + (s - o) * (t - n) / (r - n)
    }
    return B0[B0.length - 1][0]
}
function os(t, e) {
    const o = e === 1 ? w.wood3 : w.wood2
      , n = 12
      , s = l => {
        if (l.y > 1.17 && Math.hypot(l.x, l.z) < .385)
            return kt(w.wood3, .9);
        const d = Math.floor(Ne(l) / (Math.PI * 2 / n)) % n;
        return kt(o, .82 + .3 * W0(d, 3 + e))
    }
      , r = t.n(n, n * 2, n * 3)
      , a = H0([...B0, [.37, 1.24], [.37, 1.18], [0, 1.18]], r);
    if (t.d > 0) {
        const l = a.attributes.position;
        for (let d = 0; d < l.count; d++) {
            const f = l.getX(d)
              , g = l.getZ(d);
            if (Math.hypot(f, g) < .4 || l.getY(d) > 1.2)
                continue;
            const p = Ne(Z(f, 0, g)) / (Math.PI * 2 / n) % 1
              , M = Math.min(p, 1 - p) < .02 ? .982 : 1;
            l.setXYZ(d, f * M, l.getY(d), g * M)
        }
        a.computeVertexNormals()
    }
    t.add(a, s, X, {}, {
        grain: [0, 1, 0]
    });
    const i = t.n(12, 20, 28);
    for (const l of e === 1 ? [.12, .36, .88] : [.12, .36, .88, 1.12])
        t.add(D(Xo(l + .035) + .014, Xo(l - .035) + .014, .07, i, !0), w.iron, j, {
            p: [0, l, 0]
        });
    if (e === 0) {
        t.add(n0(.7, .7, .1, t.n(1, 2, 3), t.n(8, 14, 18), 0, .7), w.snow, vt, {
            p: [0, 1.18, 0]
        });
        return
    }
    const c = H0([[.48, 1.05], [.475, 1.22], [.44, 1.3], [.3, 1.36], [0, 1.38]], t.n(12, 24))
      , h = c.attributes.position;
    for (let l = 0; l < h.count; l++) {
        if (h.getY(l) > 1.06)
            continue;
        const d = Math.atan2(h.getX(l), h.getZ(l))
          , f = Math.sin(d * 6);
        h.setXYZ(l, h.getX(l) * (1 + .04 * f), h.getY(l) + .025 * f, h.getZ(l) * (1 + .04 * f))
    }
    c.computeVertexNormals(),
    t.add(c, w.cream, dt),
    t.add(D(.488, .49, .035, i, !0), w.rope, dt, {
        p: [0, 1.14, 0]
    })
}
function ns(t) {
    t.add(U(.18, 2.54, .18, .03), w.walnut, X, {
        p: [0, 1.27, 0]
    });
    for (const o of [-1, 1])
        t.add($(.26, .035, .28), w.cranberry, G, {
            p: [o * .114, 2.538, 0],
            r: [0, 0, -o * .5]
        });
    const e = [[[-.22, 2.12, 0], .15, w.cranberry, w.cream], [[.22, 1.78, 0], Math.PI + .2, w.cream, w.cranberry]];
    for (const [o,n,s,r] of e) {
        const a = it(o, [0, n, 0]);
        t.add(Ee(Wo(0, 1.45, .34, .24), .06), s, G, {
            p: [0, 0, -.03]
        }, {
            at: a,
            grain: [1, 0, 0]
        });
        for (const i of [.03, -.042])
            t.add(Ee(Wo(.06, 1.33, .24, .18), .012), r, G, {
                p: [0, 0, i]
            }, {
                at: a
            });
        if (t.d > 0) {
            for (const i of [.045, -.045])
                t.add(tt(.022, 4, 3), w.iron, j, {
                    p: [.12, 0, i]
                }, {
                    at: a
                });
            t.add(nn(1.1, .04, 5), w.snow, vt, {
                p: [.6, .175, 0]
            }, {
                at: a
            })
        }
    }
    t.add(Bt(.17, .055, t.n(4, 6), t.n(10, 16)), w.pine2, pe, {
        p: [0, 1.35, .13]
    });
    for (const [o,n] of [[-.05, 1.19], [.03, 1.2], [-.01, 1.17]])
        t.add(xe(.035), w.berry, G, {
            p: [o, n, .18]
        });
    for (const o of [-1, 1])
        t.add($(.12, .07, .03), w.cranberry, G, {
            p: [o * .06, 1.52, .19],
            r: [0, 0, o * .4]
        });
    t.add(wo(t.n(7, 10), t.n(2, 3)), w.snow, vt, {
        s: [.32, .1, .32]
    })
}
function ss(t) {
    const e = n => n.y < .12 ? w.base : n.y < .19 ? [w.gold, j] : n.y > 1.55 && n.y < 1.63 ? [w.gold, j] : w.cranberry
      , o = [[.44, 0], [.44, .12], [.38, .16], [.36, .2], [.36, 1.5], [.42, 1.54], [.42, 1.64], [.36, 1.68], [.3, 1.82], [.17, 1.9], [0, 1.93]];
    if (t.add(H0(o, t.n(12, 20, 28)), e, G),
    t.add($(.3, .05, .05), w.coal, G, {
        p: [0, 1.36, .36]
    }),
    t.add($(.36, .025, .06), w.gold, j, {
        p: [0, 1.395, .365]
    }),
    t.add($(.22, .16, .03), w.gold, j, {
        p: [0, 1.12, .355]
    }),
    t.d > 0) {
        const s = Math.asin(.5555555555555556)
          , r = kt(w.cranberry, .78);
        for (const a of [.4, 1.16])
            t.add(Bt(.36 + .008, .016, 3, 8, s * 2), r, G, {
                p: [0, a, 0],
                r: [Math.PI / 2, s - Math.PI / 2, 0]
            });
        for (const a of [-1, 1])
            t.add($(.032, .76, .03), r, G, {
                p: [a * .2, .78, Math.sqrt(.36 * .36 - .04) + .004],
                r: [0, a * s, 0]
            });
        t.add(D(.025, .025, .02, 6), w.gold, j, {
            p: [.12, .8, .342],
            r: [Math.PI / 2, .34, 0]
        });
        for (let a = 0; a < 16; a++) {
            const i = a / 16 * Math.PI * 2;
            t.add(tt(.022, 4, 3), w.gold, j, {
                p: [Math.sin(i) * .385, 1.505, Math.cos(i) * .385]
            })
        }
    }
}
function as(t) {
    t.add(tt(.66, t.n(9, 14, 18), t.n(6, 10, 12)), w.snow, vt, {
        p: [0, .56, 0],
        s: [1, .93, 1]
    }),
    t.add(tt(.48, t.n(8, 12, 16), t.n(5, 9, 11)), w.snow, vt, {
        p: [.02, 1.48, .01]
    }),
    t.add(tt(.34, t.n(8, 12, 14), t.n(5, 8, 10)), w.snow, vt, {
        p: [0, 2.2, .02]
    });
    for (const n of [-1, 1])
        t.add(Z0(.04), w.coal, G, {
            p: [n * .11, 2.3, .325]
        });
    for (const [n,s] of [[1.64, .465], [1.47, .485], [1.3, .45]])
        t.add(t.d === 0 ? Z0(.05) : tt(.045, 5, 4), w.coal, G, {
            p: [0, n, s],
            s: [1, 1, .7]
        });
    if (t.d > 0)
        for (let n = 0; n < 5; n++) {
            const s = (n - 2) / 2 * .7;
            t.add(tt(.022, 4, 3), w.coal, G, {
                p: [Math.sin(s) * .15, 2.1 + (1 - Math.cos(s)) * .1, .3 + Math.cos(s) * .035]
            })
        }
    t.add(o0(.055, .3, t.n(5, 7)), w.carrot, G, {
        p: [0, 2.2, .48],
        r: [Math.PI / 2, 0, 0]
    }),
    t.add(Bt(.3, .075, t.n(3, 5), t.n(7, 14)), w.cranberry, dt, {
        p: [0, 1.9, .02],
        r: [Math.PI / 2, 0, 0]
    });
    const e = n => Math.abs(n.y) < .09 ? w.cream : w.cranberry;
    if (t.add(new Kt(.17,.55,.05,1,3,1), e, dt, {
        p: [.2, 1.66, .47],
        r: [-.35, 0, .12]
    }),
    t.d > 0)
        for (let n = 0; n < 4; n++)
            t.add($(.025, .08, .03), w.cream, dt, {
                p: [.15 + n * .038, 1.36, .56],
                r: [-.35, 0, .12]
            });
    const o = it([0, 2.42, .02], [0, 0, .2]);
    t.add(D(.26, .27, .1, t.n(8, 14), !0), w.cream, dt, {
        p: [0, .05, 0]
    }, {
        at: o
    }),
    t.add(o0(.26, .4, t.n(8, 14)), w.cranberry, dt, {
        p: [0, .3, 0]
    }, {
        at: o
    }),
    t.add(tt(.08, t.n(5, 7), t.n(3, 5)), w.cream, dt, {
        p: [0, .52, 0]
    }, {
        at: o
    });
    for (const n of [-1, 1]) {
        const s = it([n * .4, 1.58, 0], [0, 0, -n * (n < 0 ? 1 : 1.2)]);
        t.add(D(.016, .03, .8, 4, !0), w.walnut, X, {
            p: [0, .4, 0]
        }, {
            at: s
        }),
        t.add(D(.01, .016, .25, 3, !0), w.walnut, X, {
            p: [0, .1, 0]
        }, {
            at: it([0, .6, 0], [0, 0, n * .6], 1, s)
        })
    }
}
function rs(t) {
    const e = q("#efcfb1")
      , o = t.n(12, 16, 20)
      , n = t.n(7, 9, 10);
    t.add(D(.42, .46, .16, o), w.pine2, G, {
        p: [0, .08, 0]
    }),
    t.add(D(.43, .43, .04, o), w.gold, j, {
        p: [0, .17, 0]
    });
    for (const s of [-.13, .13])
        t.add(D(.11, .12, .34, n), w.coal, G, {
            p: [s, .36, .02]
        }),
        t.add(D(.11, .11, .46, n), w.cream, G, {
            p: [s, .76, 0]
        });
    t.add(D(.3, .34, .74, o), w.cranberry, G, {
        p: [0, 1.35, 0]
    }),
    t.add(D(.345, .345, .08, o), w.coal, G, {
        p: [0, 1.06, 0]
    }),
    t.add(new Kt(.12,.1,.04), w.gold, j, {
        p: [0, 1.06, .34]
    });
    for (const s of [1.25, 1.42, 1.59])
        t.add(tt(.035, 5, 4), w.gold, j, {
            p: [0, s, .31]
        });
    if (t.d > 0)
        for (const s of [-1, 1])
            t.add($(.03, .5, .02), w.gold, j, {
                p: [s * .09, 1.38, .315],
                r: [0, s * .25, 0]
            });
    for (const s of [-1, 1])
        t.add(D(.08, .09, .6, t.n(6, 8)), w.cranberry, G, {
            p: [s * .38, 1.38, 0],
            r: [0, 0, s * .12]
        }),
        t.add(tt(.13, t.n(7, 10), t.n(4, 6)), w.gold, j, {
            p: [s * .33, 1.72, 0],
            s: [1, .45, 1]
        }),
        t.add(tt(.08, t.n(6, 8), t.n(4, 6)), w.cream, G, {
            p: [s * .42, 1.06, 0]
        });
    if (t.add(tt(.23, t.n(10, 14, 16), t.n(7, 10, 12)), e, G, {
        p: [0, 1.98, 0]
    }),
    t.add(tt(.2, t.n(8, 10), t.n(5, 7)), w.cream, G, {
        p: [0, 1.86, .1],
        s: [1, .7, .8]
    }),
    t.d > 0)
        for (const s of [-1, 1])
            t.add(tt(1, 6, 4), w.cream, G, {
                p: [s * .08, 1.93, .21],
                s: [.09, .035, .04],
                r: [0, 0, s * -.35]
            });
    for (const s of [-1, 1])
        t.add(Z0(.03), w.coal, G, {
            p: [s * .08, 2.03, .2]
        });
    t.add(tt(.035, 5, 4), q("#d77a6e"), G, {
        p: [0, 1.97, .23]
    }),
    t.add(D(.22, .24, .56, o), w.coal, G, {
        p: [0, 2.43, 0]
    }),
    t.add(D(.245, .245, .06, o), w.gold, j, {
        p: [0, 2.2, 0]
    }),
    t.d > 0 && t.add(xe(.07), w.gold, j, {
        p: [0, 2.45, .23],
        s: [1, 1.2, .4]
    }),
    t.add(o0(.06, .22, t.n(6, 8)), w.cranberry, G, {
        p: [0, 2.82, .02]
    })
}
function is(t) {
    const e = q("#8a5a36")
      , o = q("#c99c6c")
      , n = q("#3a2416")
      , s = t.n(10, 12, 16)
      , r = t.n(7, 9, 11);
    t.add(tt(.5, s, r), e, dt, {
        p: [0, .62, 0],
        s: [1, 1.08, .92]
    }),
    t.add(tt(.34, t.n(8, 10), t.n(6, 8)), o, dt, {
        p: [0, .58, .24],
        s: [1, 1.15, .5]
    }),
    t.add(tt(.38, s, r), e, dt, {
        p: [0, 1.38, .02]
    });
    for (const a of [-1, 1])
        t.add(tt(.14, 7, 5), e, dt, {
            p: [a * .28, 1.68, 0],
            s: [1, 1, .6]
        }),
        t.add(tt(.08, 6, 4), o, dt, {
            p: [a * .28, 1.68, .06],
            s: [1, 1, .5]
        }),
        t.add(tt(.17, t.n(7, 9), t.n(5, 6)), e, dt, {
            p: [a * .5, .78, .12],
            s: [.8, 1.45, .8],
            r: [.3, 0, a * .45]
        }),
        t.add(tt(.2, t.n(7, 9), t.n(5, 6)), e, dt, {
            p: [a * .28, .24, .36],
            s: [.9, .8, 1.45]
        }),
        t.add(tt(.12, 6, 4), o, dt, {
            p: [a * .28, .24, .62],
            s: [1, 1, .35]
        }),
        t.add(Z0(.035), w.coal, G, {
            p: [a * .13, 1.45, .33]
        });
    t.add(tt(.16, 8, 5), o, dt, {
        p: [0, 1.3, .3],
        s: [1.1, .85, .9]
    }),
    t.add(tt(.055, 6, 4), n, G, {
        p: [0, 1.36, .45]
    }),
    t.add(Bt(.31, .07, t.n(4, 5), t.n(12, 16)), w.cranberry, dt, {
        p: [0, 1.05, .02],
        r: [Math.PI / 2, 0, 0]
    }),
    t.add(new Kt(.14,.4,.05), w.cranberry, dt, {
        p: [.17, .86, .33],
        r: [-.25, 0, .18]
    })
}
function cs(t) {
    const e = q("#8b5d3b")
      , o = q("#e8dcc6")
      , n = q("#2a1d17")
      , s = q("#d8c39a");
    t.add(tt(.55, t.n(12, 16), t.n(8, 10)), e, G, {
        p: [-.05, 1.5, 0],
        s: [1.45, .78, .72]
    }),
    t.add(tt(.36, 8, 6), o, G, {
        p: [.5, 1.42, 0],
        s: [.8, .9, .85]
    });
    for (const [i,c] of [[.52, .2], [.52, -.2], [-.6, .2], [-.6, -.2]])
        t.add(D(.07, .085, 1.1, t.n(6, 8)), e, G, {
            p: [i, .7, c]
        }),
        t.add(D(.085, .09, .12, t.n(6, 8)), n, G, {
            p: [i, .13, c]
        });
    const r = it([.72, 1.85, 0], [0, 0, -.55]);
    t.add(D(.17, .24, .72, t.n(8, 10)), e, G, {
        p: [0, 0, 0]
    }, {
        at: r
    }),
    t.add(Bt(.21, .045, 4, t.n(12, 16)), w.cranberry, dt, {
        p: [.62, 1.74, 0],
        r: [Math.PI / 2, 0, -.55]
    }),
    t.add(tt(.07, 6, 4), w.gold, j, {
        p: [.78, 1.6, 0]
    });
    const a = it([1.05, 2.22, 0], [0, 0, .25]);
    t.add(tt(.24, t.n(10, 12), t.n(7, 8)), e, G, {
        s: [1.35, .88, .82]
    }, {
        at: a
    }),
    t.add(tt(.15, 8, 5), o, G, {
        p: [.3, -.07, 0],
        s: [1, .85, .9]
    }, {
        at: a
    }),
    t.add(tt(.055, 6, 4), n, G, {
        p: [.45, -.03, 0]
    }, {
        at: a
    });
    for (const i of [-1, 1]) {
        t.add(Z0(.03), w.coal, G, {
            p: [.12, .06, i * .17]
        }, {
            at: a
        }),
        t.add(o0(.06, .22, 5), e, G, {
            p: [-.18, .16, i * .18],
            r: [i * .9, 0, .6]
        }, {
            at: a
        });
        const c = it([-.05, .2, i * .1], [i * .35, 0, .35], 1, a);
        t.add(D(.025, .04, .62, 5, !0), s, G, {
            p: [0, .31, 0]
        }, {
            at: c
        });
        for (const [h,l] of [[.25, -.9], [.48, -.75]])
            t.add(D(.016, .026, .26, 4, !0), s, G, {
                p: [0, .13, 0]
            }, {
                at: it([0, h, 0], [0, 0, l], 1, c)
            })
    }
    t.add(tt(.1, 6, 4), o, G, {
        p: [-.83, 1.66, 0]
    }),
    t.d > 0 && t.add(n0(.46, .26, .05, 1, 10, .04, .2), w.snow, vt, {
        p: [-.12, 1.9, 0]
    })
}
function ls(t) {
    const e = q("#a8553a")
      , o = t.n(12, 16, 20);
    t.add(D(.4, .3, .56, o), e, G, {
        p: [0, .28, 0]
    }),
    t.add(D(.45, .45, .1, o), kt(e, .9), G, {
        p: [0, .58, 0]
    }),
    t.add(D(.38, .38, .03, o), w.hollow, fe, {
        p: [0, .62, 0]
    }),
    t.add(new Kt(.3,.16,.05), w.cranberry, dt, {
        p: [0, .33, .39]
    }),
    t.add(D(.05, .06, .3, 6), w.walnut, X, {
        p: [0, .75, 0]
    });
    for (const [n,s,r] of [[1.15, .56, .62], [1.56, .43, .56], [1.93, .3, .48]]) {
        if (t.d === 0) {
            t.add(o0(s, r, 12), p0(w.pine, w.pine2, .5), pe, {
                p: [0, n, 0]
            });
            continue
        }
        const a = o0(s, r, 27, !0)
          , i = a.attributes.position;
        for (let c = 0; c < i.count; c++) {
            const h = i.getY(c) / r + .5
              , l = Math.atan2(i.getZ(c), i.getX(c))
              , d = .5 + .5 * Math.cos(l * 9);
            h < .05 && i.setXYZ(c, i.getX(c) * (1 + .08 * d), i.getY(c) - r * .12 * (1 - d), i.getZ(c) * (1 + .08 * d))
        }
        a.computeVertexNormals(),
        t.add(a, p0(w.pine, w.pine2, .5), pe, {
            p: [0, n, 0]
        })
    }
    t.add(xe(.13), w.gold, j, {
        p: [0, 2.28, 0],
        s: [1, 1.2, .5]
    });
    for (const [n,s,r,a] of [[.35, 1, .25, "b"], [-.3, 1.1, .3, "g"], [.12, 1.5, .33, "g"], [-.22, 1.42, .28, "b"], [.05, 1.8, .24, "b"]])
        t.add(tt(.065, t.n(6, 8), t.n(4, 6)), a === "b" ? w.berry : w.gold, a === "b" ? G : j, {
            p: [n, s, r]
        })
}
function ds(t, e) {
    const o = N0(300 + e * 17);
    [[[0, .3, 0, .85, .6, .72], [.85, .16, .38, .45, .36, .42], [-.72, .1, .45, .3, .24, .28]], [[0, .18, 0, 1.15, .42, .8], [1, .12, -.3, .35, .28, .32], [-.9, .08, .4, .26, .2, .24]], [[0, .5, 0, .5, .95, .46], [.6, .15, .3, .38, .3, .36], [-.5, .1, .35, .3, .22, .28]]][e].forEach( ([s,r,a,i,c,h], l) => {
        t.add(an(new Fe(1,t.n(0, 1)), t.n(.35, .22), o), kt(p0(w.stone1, w.stone2, o()), .9 + o() * .15), fe, {
            p: [s, r, a],
            r: [0, o() * 6.28, 0],
            s: [i, c, h]
        }),
        l === 0 && t.d > 0 && t.add(n0(i * 1.1, h * 1, .1, 2, 12, .08, o()), w.snow, vt, {
            p: [s, r + c * .92, a]
        })
    }
    )
}
function hs(t, e) {
    const o = N0(500 + e * 31)
      , n = e === 0 ? [[0, .5, 0, .78, .62, .72], [.62, .34, .12, .5, .42, .48], [-.6, .36, .05, .52, .44, .5], [.12, .32, .52, .48, .38, .42], [-.18, .38, -.5, .5, .42, .45]] : [[0, .62, 0, .62, .66, .6], [.5, .36, .2, .46, .4, .44], [-.48, .4, -.1, .48, .44, .46], [-.1, .34, .48, .44, .36, .4], [.2, .42, -.46, .46, .4, .42]];
    for (const [s,r,a,i,c,h] of n)
        t.add(an(new yt(1,t.n(7, 10),t.n(4, 6)), .14, o), p0(w.pine, w.pine2, o()), pe, {
            p: [s, r, a],
            s: [i, c, h]
        });
    for (let s = 0; s < t.n(4, 6); s++) {
        const [r,a,i,c,h,l] = n[s % n.length]
          , d = o() * Math.PI * 2
          , f = .15 + o() * .65
          , g = Z(Math.cos(d) * Math.cos(f), Math.sin(f), Math.sin(d) * Math.cos(f))
          , u = r + g.x * c
          , p = a + g.y * h
          , M = i + g.z * l;
        for (let y = 0; y < 3; y++)
            t.add(t.d < 2 ? xe(.055) : tt(.055, 5, 4), w.berry, G, {
                p: [u + (o() - .5) * .12, p + (o() - .5) * .08, M + (o() - .5) * .12]
            })
    }
    if (t.d > 0) {
        const [s,r,,a,i] = n[0];
        t.add(n0(a * 1.2, n[0][5] * 1.1, .08, 2, 12, .06, o()), w.snow, vt, {
            p: [s, r + i * .9, n[0][2]]
        })
    }
}
function fs(t) {
    const o = Math.PI * 2 / 12
      , n = t.n(12, 24);
    for (let a = 0; a < 3; a++) {
        const i = a * .32 - .02
          , c = a * o * .5
          , h = d => {
            const f = Math.floor(((Ne(d) - c) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) / o) % 12;
            return kt(p0(w.stone1, w.stone2, W0(a * 13 + f, 5)), .85 + .25 * W0(f, a + 9))
        }
          , l = H0([[1.02, i], [1.09, i + .16], [1.02, i + .32]], n, c);
        if (t.d > 0) {
            const d = l.attributes.position;
            for (let f = 0; f < d.count; f++) {
                const g = ((Ne(Z(d.getX(f), 0, d.getZ(f))) - c) / o % 1 + 1) % 1
                  , u = Math.min(g, 1 - g) < .05 ? .975 : 1;
                d.setXYZ(f, d.getX(f) * u, d.getY(f), d.getZ(f) * u)
            }
            l.computeVertexNormals()
        }
        t.add(l, h, fe)
    }
    t.add(H0([[1.04, .92], [1.13, .98], [1.12, 1.1], [.82, 1.12], [.79, .84]], n), kt(w.stone2, 1.05), fe),
    t.add(new Y0(.8,n), w.water, G, {
        p: [0, .84, 0],
        r: [-Math.PI / 2, 0, 0]
    });
    for (const a of [-.96, .96])
        t.add(U(.16, 2.52, .16, .03), w.wood1, X, {
            p: [a, 2.36, 0]
        });
    if (t.d > 0)
        for (const a of [-.96, .96])
            for (const i of [-1, 1])
                t.add(U(.08, .5, .08, .015), w.wood1, X, {
                    p: [a, 3.4, i * .2],
                    r: [i * .6, 0, 0]
                });
    if (t.add(D(.055, .055, 2.12, t.n(6, 8)), w.walnut, X, {
        p: [0, 2.75, 0],
        r: [0, 0, Math.PI / 2]
    }),
    t.add(D(.14, .14, .62, t.n(8, 12)), w.rope, dt, {
        p: [0, 2.75, 0],
        r: [0, 0, Math.PI / 2]
    }),
    t.d > 0)
        for (const a of [-.27, -.13, 0, .13, .27])
            t.add(Bt(.145, .012, 3, 12), kt(w.rope, .85), dt, {
                p: [a, 2.75, 0],
                r: [0, Math.PI / 2, 0]
            });
    t.add($(.05, .36, .06), w.iron, j, {
        p: [1.13, 2.6, 0]
    }),
    t.add(D(.035, .035, .2, 5), w.walnut, X, {
        p: [1.22, 2.45, 0],
        r: [0, 0, Math.PI / 2]
    }),
    t.add(D(.018, .018, .84, 3, !0), w.rope, dt, {
        p: [0, 2.19, 0]
    });
    const s = (a, i) => i.y > .9 ? w.water : w.wood3;
    t.add(D(.2, .15, .3, t.n(8, 12)), s, X, {
        p: [0, 1.45, 0]
    });
    const r = a => .15 + (a - 1.3) / 6 + .008;
    if (t.d > 0)
        for (const a of [1.36, 1.54])
            t.add(D(r(a + .015), r(a - .015), .03, 12, !0), w.iron, j, {
                p: [0, a, 0]
            });
    t.add(Bt(.19, .014, 3, t.n(5, 8), Math.PI), w.iron, j, {
        p: [0, 1.6, 0]
    });
    for (const a of [-1, 1]) {
        const i = a * .6
          , c = Math.cos(.6)
          , h = a * Math.sin(.6)
          , l = -Math.sin(.6)
          , d = a * Math.cos(.6)
          , f = 3.75 + l * .5 + c * .035
          , g = d * .5 + h * .035;
        if (t.add(U(2.6, .07, 1, .025), w.wood2, X, {
            p: [0, f, g],
            r: [i, 0, 0]
        }, {
            grain: [1, 0, 0]
        }),
        t.d > 0)
            for (const u of [-1.27, 1.27])
                t.add(U(.06, .12, 1.02, .015), w.wood1, X, {
                    p: [u, f - c * .07, g - h * .07],
                    r: [i, 0, 0]
                });
        t.add(U(2.5, .09, .82, .04), w.snow, vt, {
            p: [0, f + c * .08 - l * .06, g + h * .08 - d * .06],
            r: [i, 0, 0]
        })
    }
    t.add(D(.09, .09, 2.5, t.n(6, 8)), w.snow, vt, {
        p: [0, 3.82, 0],
        r: [0, 0, Math.PI / 2]
    })
}
function ps(t, e) {
    t.add($(1.95, .06, 1), w.wood2, X, {
        p: [-.225, .75, 0]
    });
    for (const n of [-.5, .5])
        t.add(t.d === 0 ? $(1.95, .32, .06) : U(1.95, .32, .06, .015), kt(w.wood2, .92 + t.rnd() * .16), X, {
            p: [-.225, .94, n]
        });
    for (const n of [-1.17, .72])
        t.add($(.06, .32, .94), w.wood2, X, {
            p: [n, .94, 0]
        });
    t.add($(1.97, .02, 1.07), w.seam, X, {
        p: [-.225, .94, 0]
    });
    for (const n of [-1.17, .72])
        for (const s of [-.5, .5])
            t.add(t.d === 0 ? $(.08, .44, .08) : U(.08, .44, .08, .018), w.wood1, X, {
                p: [n, .9, s]
            });
    for (const n of [-.4, .4])
        t.add($(1.15, .07, .07), w.wood1, X, {
            p: [1.28, .8, n],
            r: [0, 0, -.14]
        }),
        t.add($(.07, .72, .07), w.wood1, X, {
            p: [.62, .38, n]
        });
    t.add(D(.04, .04, .9, t.n(6, 8)), w.walnut, X, {
        p: [1.83, .73, 0],
        r: [Math.PI / 2, 0, 0]
    }),
    t.add(D(.05, .05, 1.36, 6), w.iron, j, {
        p: [-.25, .55, 0],
        r: [Math.PI / 2, 0, 0]
    });
    for (const n of [-.62, .62]) {
        const s = it([-.25, .55, n]);
        t.add(Bt(.5, .05, t.n(4, 6), t.n(12, 20, 24)), w.iron, j, {}, {
            at: s
        }),
        t.d > 0 && t.add(Bt(.44, .045, 4, t.n(12, 18, 20)), w.wood2, X, {}, {
            at: s
        }),
        t.add(D(.09, .09, .14, t.n(6, 10)), w.wood1, X, {
            r: [Math.PI / 2, 0, 0]
        }, {
            at: s
        });
        const r = t.n(3, 3, 4);
        for (let a = 0; a < r; a++)
            t.add($(.06, .92, .04), w.wood2, X, {
                r: [0, 0, a * Math.PI / r]
            }, {
                at: s
            })
    }
    if (e === 0) {
        f0(t, .6, .5, .55, it([-.7, .78, -.1], [0, .2, 0]), w.cranberry, w.gold, !1, t.d > 0),
        f0(t, .45, .4, .45, it([-.05, .78, .12], [0, -.3, 0]), w.cream, w.cranberry, t.d > 0, t.d > 0),
        f0(t, .35, .3, .35, it([-.68, 1.28, -.08], [0, .5, 0]), w.night, w.gold, !1, !1);
        return
    }
    const o = N0(91);
    for (const [n,s] of [[-.27, .91], [0, .91], [.27, .91], [-.135, 1.14], [.135, 1.14]])
        cn(t, .13, 1.3, it([-.3 + (o() - .5) * .1, s, n], [0, Math.PI / 2, 0]), p0(w.bark, w.walnut, o()), o())
}
function ms(t, e) {
    const o = N0(700 + e * 13)
      , n = e === 1 ? 1 : .68
      , s = e === 1 ? .2 : 0
      , r = t.d === 0 ? [[.28, n], [.15, n + .005], [0, n + .008]] : [[.33, n], [.27, n + .003], [.2, n + .005], [.13, n + .006], [.06, n + .007], [0, n + .008]]
      , a = sn(H0([[.62, -.03], [.52, .1], [.45, .28], [.43, n - .06], [.39, n - .01], ...r], t.n(10, 16, 20)))
      , i = a.attributes.position;
    for (let l = 0; l < i.count; l++) {
        const d = i.getX(l)
          , f = i.getY(l)
          , g = i.getZ(l)
          , u = Math.atan2(d, g)
          , p = f < n - .03 ? 1 + .07 * Math.sin(u * 5 + f * 3) + .04 * Math.sin(u * 11 + 1.3) : 1;
        i.setXYZ(l, d * p, f > n - .1 ? f + d * s : f, g * p)
    }
    a.computeVertexNormals();
    const c = p0(w.bark, w.walnut, o())
      , h = l => {
        if (l.y < n - .1 + l.x * s + .08)
            return c;
        const d = Math.hypot(l.x, l.z);
        return t.d > 0 && d > .01 && d < .36 ? Math.round(d / .068) % 2 ? kt(w.heart, .86) : w.sap : d < .01 ? w.pith : d < .2 ? w.heart : d < .33 ? w.sap : kt(w.heart, .85)
    }
    ;
    t.add(a, h, X, {}, {
        vertex: !0,
        grain: [0, 1, 0]
    });
    for (let l = 0; l < 5; l++) {
        const d = l / 5 * Math.PI * 2 + o() * .7
          , f = .3 + o() * .12;
        t.add(tt(1, t.n(6, 8), t.n(4, 5)), c, X, {
            p: [Math.cos(d) * .5, .07, Math.sin(d) * .5],
            r: [0, -d, -.35],
            s: [f, .15, .13]
        }, {
            grain: [1, 0, 0]
        })
    }
    if (t.add(wo(t.n(7, 10), t.n(2, 3)), w.snow, vt, {
        p: [-.05, n + .005 - .05 * s, -.05],
        s: [.26, .06, .22]
    }),
    e === 0)
        for (let l = 0; l < 3; l++)
            t.add($(.12, .03, .07), q("#d2b07a"), X, {
                p: [.75 + o() * .2, .015, (o() - .5) * .9],
                r: [0, o() * 3, 0]
            })
}
function us(t, e) {
    const o = [w.cranberry, w.pine2, w.night][e];
    t.add(D(.06, .07, 2.2, t.n(6, 8), !0), w.walnut, X, {
        p: [0, 1.1, 0]
    });
    for (const l of [-1, 1])
        t.add($(.04, .35, .04), w.walnut, X, {
            p: [l * .12, 2.03, 0],
            r: [0, 0, l * .6]
        });
    t.add(U(.68, .06, .68, .02), w.walnut, X, {
        p: [0, 2.2, 0]
    });
    const n = new i0([new rt(-.3,0), new rt(.3,0), new rt(.3,.5), new rt(0,.78), new rt(-.3,.5)]);
    t.add(Ee(n, .55), o, G, {
        p: [0, 2.23, -.275]
    }),
    t.add(new Y0(.085,t.n(8, 12)), w.hollow, G, {
        p: [0, 2.6, .277]
    }),
    t.d > 0 && t.add(Bt(.092, .014, 3, 12), w.cream, G, {
        p: [0, 2.6, .28]
    }),
    t.add(D(.016, .016, .16, 4, !0), w.walnut, X, {
        p: [0, 2.46, .34],
        r: [Math.PI / 2, 0, 0]
    });
    const s = Math.atan2(.28, .3)
      , r = 3.01
      , a = Math.cos(s)
      , i = -Math.sin(s)
      , c = Math.sin(s)
      , h = Math.cos(s);
    for (const l of [-1, 1])
        t.add(U(.52, .05, .72, .015), w.wood1, X, {
            p: [l * (a * .26 + c * .025), r + i * .26 + h * .025, 0],
            r: [0, 0, -l * s]
        }, {
            grain: [0, 0, 1]
        }),
        t.add(U(.46, .06, .66, .025), w.snow, vt, {
            p: [l * (a * .23 + c * .055), r + i * .23 + h * .055, 0],
            r: [0, 0, -l * s]
        });
    t.add(D(.05, .05, .66, t.n(6, 8)), w.snow, vt, {
        p: [0, 3.07, 0],
        r: [Math.PI / 2, 0, 0]
    })
}
const co = {
    bench: {
        n: 3,
        auto: !0,
        ao: .35,
        make: Un
    },
    crate: {
        n: 2,
        auto: !0,
        ao: .35,
        make: jn
    },
    giftStack: {
        n: 3,
        ao: .3,
        make: Dn
    },
    sled: {
        n: 2,
        ao: .2,
        make: $n
    },
    lantern: {
        n: 1,
        ao: .3,
        make: qn
    },
    fence: {
        n: 2,
        tint: !1,
        ao: .25,
        make: Qn
    },
    robin: {
        n: 2,
        ao: 0,
        make: Jn
    },
    twigs: {
        n: 2,
        auto: !0,
        ao: .2,
        make: ts
    },
    firewood: {
        n: 1,
        ao: .3,
        make: es
    },
    barrel: {
        n: 2,
        ao: .35,
        make: os
    },
    signpost: {
        n: 1,
        ao: .3,
        make: ns
    },
    mailbox: {
        n: 1,
        ao: .3,
        make: ss
    },
    snowman: {
        n: 1,
        ao: .3,
        make: as
    },
    nutcracker: {
        n: 1,
        ao: .3,
        make: rs
    },
    teddy: {
        n: 1,
        ao: .35,
        make: is
    },
    reindeer: {
        n: 1,
        ao: .3,
        make: cs
    },
    pottedTree: {
        n: 1,
        ao: .3,
        make: ls
    },
    rock: {
        n: 3,
        ao: .25,
        make: ds
    },
    berryBush: {
        n: 2,
        auto: !0,
        ao: .35,
        make: hs
    },
    well: {
        n: 1,
        ao: .4,
        make: fs
    },
    cart: {
        n: 2,
        ao: .3,
        make: ps
    },
    stump: {
        n: 2,
        auto: !0,
        ao: .25,
        make: ms
    },
    birdhouse: {
        n: 3,
        auto: !0,
        ao: .3,
        make: us
    }
}
  , Yo = new Map;
function ws(t, e, o) {
    const n = `${t}:${e}:${o}`;
    let s = Yo.get(n);
    if (!s) {
        const r = co[t]
          , a = new Zn(1013 + Object.keys(co).indexOf(t) * 97 + e * 7,o);
        r.make(a, e),
        s = a.finish(r.ao),
        Yo.set(n, s)
    }
    return s
}
const gs = `
attribute vec2 aMat;
attribute vec3 aGrain;
varying vec2 vPrMat;
varying vec3 vPrP;
varying vec3 vPrN;
varying vec3 vPrG;`
  , xs = `
varying vec2 vPrMat;
varying vec3 vPrP;
varying vec3 vPrN;
varying vec3 vPrG;
float prHash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.zyx + 31.32);
  return fract((p.x + p.y) * p.z);
}
float prNoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = mix(prHash(i), prHash(i + vec3(1.0, 0.0, 0.0)), f.x);
  float b = mix(prHash(i + vec3(0.0, 1.0, 0.0)), prHash(i + vec3(1.0, 1.0, 0.0)), f.x);
  float c = mix(prHash(i + vec3(0.0, 0.0, 1.0)), prHash(i + vec3(1.0, 0.0, 1.0)), f.x);
  float d = mix(prHash(i + vec3(0.0, 1.0, 1.0)), prHash(i + vec3(1.0, 1.0, 1.0)), f.x);
  return mix(mix(a, b, f.y), mix(c, d, f.y), f.z);
}
float prFade(float freq, float px) { return 1.0 - smoothstep(0.25, 0.6, freq * px); }`
  , Ms = `
float prRough = roughness;
float prMetal = metalness;
vec3 prEmit = vec3(0.0);
int prKind = int(vPrMat.x + 0.5);
float prNoSnow = prKind >= 16 ? 1.0 : 0.0;
{
  int k = prKind >= 16 ? prKind - 16 : prKind;
  float sd = vPrMat.y;
  vec3 p = vPrP;
  vec3 n = normalize(vPrN);
  float px = length(fwidth(p));
  vec3 col = diffuseColor.rgb;
  if (k == 1) {
    vec3 g = normalize(vPrG);
    vec3 b1 = normalize(cross(g, abs(g.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 b2 = cross(g, b1);
    vec3 q = vec3(dot(p, b1), dot(p, b2), dot(p, g));
    float warp = prNoise(q * vec3(3.0, 3.0, 0.4) + sd * 37.0);
    float lines = 0.5 + 0.5 * sin((q.x * 0.8 + q.y * 0.6) * 38.0 + warp * 8.0);
    lines = mix(0.5, lines * lines, prFade(6.0, px));
    float fine = mix(0.5, prNoise(q * vec3(24.0, 24.0, 1.2)), prFade(24.0, px));
    float knot = smoothstep(0.86, 0.97, prNoise(q * vec3(2.6, 2.6, 0.7) + sd * 23.0)) * prFade(5.0, px);
    float endg = smoothstep(0.7, 0.95, abs(dot(n, g)));
    col *= mix(0.8 + 0.3 * lines, 1.0, endg) * (0.88 + 0.2 * fine) * (0.88 + 0.24 * sd) * (1.0 - 0.32 * knot * (1.0 - endg));
    prRough = 0.66 + 0.1 * fine;
  } else if (k == 2) {
    float m = prNoise(p * 2.4 + sd * 17.0) * 0.6 + prNoise(p * 7.0 + 3.1) * 0.4;
    float speck = step(0.78, prNoise(p * 16.0)) * prFade(16.0, px);
    float fleck = smoothstep(0.8, 0.9, prNoise(p * 11.0 + 9.7)) * prFade(11.0, px);
    col *= (0.76 + 0.46 * m) * (1.0 - 0.2 * speck) * (1.0 + 0.16 * fleck);
    prRough = 0.88 - 0.1 * m;
  } else if (k == 3) {
    float m = prNoise(p * 6.0 + sd * 11.0);
    col *= 0.88 + 0.24 * m;
    prMetal = 0.6;
    prRough = 0.34 + 0.26 * m;
  } else if (k == 4) {
    float m = prNoise(p * 4.5 + sd * 7.0) * 0.6 + prNoise(p * 12.0) * 0.4;
    col *= mix(0.5, 1.15, smoothstep(-0.7, 0.9, n.y)) * (0.75 + 0.45 * m);
    prRough = 0.52 + 0.14 * m;
  } else if (k == 5) {
    vec3 a = abs(n);
    vec2 uv = a.x > a.y && a.x > a.z ? p.zy : (a.y > a.z ? p.xz : p.xy);
    float wv = sin(uv.x * 88.0) * sin(uv.y * 88.0);
    float m = prNoise(p * 8.0 + sd * 5.0);
    col *= (0.93 + 0.08 * wv * prFade(14.0, px)) * (0.9 + 0.14 * m);
    prRough = 0.8;
  } else if (k == 6) {
    float m = prNoise(p * 3.5 + sd * 9.0);
    float grain = mix(0.5, prNoise(p * 26.0 + sd * 3.0), prFade(26.0, px));
    float hollow = 1.0 - smoothstep(-0.3, 0.75, n.y);
    col *= mix(vec3(1.0), vec3(0.76, 0.84, 0.98), hollow * 0.85) * (0.95 + 0.07 * m) * (0.97 + 0.06 * grain);
    prRough = 0.56 + 0.1 * m;
  } else if (k == 7) {
    prEmit = vec3(1.0, 0.7, 0.35) * 1.6;
    prRough = 0.25;
  } else if (k == 8) {
    col = mix(col, vec3(0.82, 0.92, 1.0), 0.35);
    prEmit = vec3(0.05, 0.08, 0.13);
    prRough = 0.07;
    prMetal = 0.0;
  } else {
    float b = prNoise(p * vec3(2.2, 9.0, 2.2) + sd * 13.0);
    float b2 = prNoise(p * vec3(8.0, 2.0, 8.0) + sd * 3.0);
    col *= 0.92 + 0.11 * b + 0.05 * b2;
    float cn = prNoise(p * 4.0 + 7.3);
    float crack = (1.0 - smoothstep(0.0, max(px * 3.0, 0.006), abs(cn - 0.5))) * prFade(4.0, px);
    col *= 1.0 - 0.07 * crack;
    prRough = 0.3 + 0.1 * b;
  }
  diffuseColor.rgb = col;
}`;
function bs(t) {
    const e = t.onBeforeCompile;
    return t.onBeforeCompile = (o, n) => {
        e.call(t, o, n),
        o.fragmentShader = o.fragmentShader.replace("snowK = smoothstep(", "snowK = (1.0 - prNoSnow) * smoothstep(")
    }
    ,
    t
}
function lo() {
    const t = new Ft({
        vertexColors: !0,
        roughness: .5,
        metalness: 0,
        envMapIntensity: .8
    })
      , e = t.onBeforeCompile;
    t.onBeforeCompile = (n, s) => {
        e == null || e.call(t, n, s),
        n.vertexShader = n.vertexShader.replace("#include <common>", `#include <common>
${gs}`).replace("#include <begin_vertex>", `#include <begin_vertex>
vPrMat = aMat; vPrP = position; vPrN = normal; vPrG = aGrain;`),
        n.fragmentShader = n.fragmentShader.replace("#include <common>", `#include <common>
${xs}`).replace("#include <color_fragment>", `#include <color_fragment>
${Ms}`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor = prRough;
#define metalness prMetal`).replace("#include <aomap_fragment>", `#include <aomap_fragment>
totalEmissiveRadiance += prEmit;`)
    }
    ;
    const o = t.customProgramCacheKey.bind(t);
    return t.customProgramCacheKey = () => o() + "|props",
    t
}
function ut(t, e, o, n=.5, s=[1, 0, 0]) {
    for (const l of Object.keys(t.attributes))
        l !== "position" && l !== "normal" && t.deleteAttribute(l);
    t.attributes.normal || t.computeVertexNormals();
    const r = t.attributes.position.count;
    t.index || t.setIndex([...Array(r).keys()]);
    const a = new Gt(e)
      , i = new Float32Array(r * 3)
      , c = new Float32Array(r * 2)
      , h = new Float32Array(r * 3);
    for (let l = 0; l < r; l++)
        i.set([a.r, a.g, a.b], l * 3),
        c.set([o, n], l * 2),
        h.set(s, l * 3);
    return t.setAttribute("color", new Lt(i,3)),
    t.setAttribute("aMat", new Lt(c,2)),
    t.setAttribute("aGrain", new Lt(h,3)),
    t
}
function ce(t, e) {
    t.applyMatrix4(e);
    const o = t.attributes.aGrain;
    return o && o.transformDirection(e),
    t
}
const ys = [["position", 3], ["normal", 3], ["color", 3], ["aMat", 2], ["aGrain", 3]];
function vs(t) {
    const e = (n, s, r, a) => {
        const i = t.attributes[n].array;
        for (let c = 0; c < s.length; c++)
            s[c] = Math.round(Math.min(1, Math.max(a, i[c])) * r);
        t.setAttribute(n, new Lt(s,3,!0))
    }
      , o = t.attributes.position.count * 3;
    e("normal", new Int8Array(o), 127, -1),
    e("aGrain", new Int8Array(o), 127, -1),
    e("color", new Uint16Array(o), 65535, 0)
}
function qe(t, e, o=[], n=2) {
    const s = []
      , r = []
      , a = new ft
      , i = new ft
      , c = new _n
      , h = new Qt
      , l = Z(0, 1, 0);
    t.forEach( (g, u) => {
        const p = co[g.kind]
          , M = Math.min(p.n - 1, Math.max(0, Math.floor(g.v ?? (p.auto ? W0(g.x * .37, g.z * .53) * p.n : 0))))
          , y = ws(g.kind, M, n)
          , b = g.s ?? 1
          , S = g.ry ?? 0;
        a.compose(Z(g.x, g.y, g.z), h.setFromAxisAngle(l, S), Z(b, b, b));
        const A = y.geo.clone();
        A.applyMatrix4(a),
        A.attributes.aGrain.applyMatrix3(c.setFromMatrix4(i.makeRotationY(S)));
        const I = W0(g.x * 1.7 + u * .13, g.z * 2.3)
          , N = p.tint === !1 ? 1 : .95 + .1 * W0(g.z, g.x + 4.1)
          , z = A.attributes.aMat
          , P = A.attributes.color;
        for (let O = 0; O < z.count; O++)
            z.setY(O, (z.getY(O) + I) % 1),
            N !== 1 && P.setXYZ(O, P.getX(O) * N, P.getY(O) * N, P.getZ(O) * N);
        s.push(A);
        for (const O of y.glows)
            r.push(O.clone().applyMatrix4(a))
    }
    ),
    s.push(...o);
    let d;
    if (s.length) {
        const g = qt(s);
        if (!g)
            throw new Error("props: merge failed");
        d = g,
        s.forEach(u => u.dispose()),
        vs(d)
    } else {
        d = new Rt;
        for (const [g,u] of ys)
            d.setAttribute(g, new Lt(new Float32Array(0),u))
    }
    d.computeBoundingBox(),
    d.computeBoundingSphere();
    const f = new Nt(d,e ?? lo());
    return f.castShadow = f.receiveShadow = !0,
    f.name = "props",
    {
        mesh: f,
        glows: r
    }
}
const jt = {
    cream: 0,
    brick: 1,
    pine: 2,
    stone: 3,
    cranberry: 4,
    blue: 5,
    timber: 6,
    gingerbread: 7
}
  , oe = {
    slate: 0,
    terracotta: 1,
    shakes: 2,
    gingerbread: 3
};
class Qe {
    constructor() {
        F(this, "parts", [])
    }
    add(e, o) {
        const n = e.index ? e.toNonIndexed() : e.clone();
        for (const s of Object.keys(n.attributes))
            ["position", "normal", "uv"].includes(s) || n.deleteAttribute(s);
        n.attributes.normal || n.computeVertexNormals(),
        n.attributes.uv || n.setAttribute("uv", new wt(new Float32Array(n.attributes.position.count * 2),2)),
        n.applyMatrix4(o),
        this.parts.push(n)
    }
    mesh(e, o=!0) {
        const n = this.parts.length ? qt(this.parts) : new Rt;
        this.parts.forEach(r => r.dispose()),
        this.parts = [],
        n.computeBoundingSphere();
        const s = new Nt(n,e);
        return s.castShadow = s.receiveShadow = o,
        s
    }
}
function Le(t, e, o, n, s=1, r=1) {
    const a = t.attributes.uv
      , i = e % o
      , c = Math.floor(e / o)
      , h = .012
      , l = i / o + h / o
      , d = 1 - (c + 1) / n + h / n
      , f = (1 - 2 * h) / o
      , g = (1 - 2 * h) / n;
    for (let u = 0; u < a.count; u++)
        a.setXY(u, l + Math.min(1, a.getX(u) * s) * f, d + Math.min(1, a.getY(u) * r) * g);
    return a.needsUpdate = !0,
    t
}
function x0(t, e, o, n, s=4, r=2, a=!1) {
    const i = new Kt(t,e,o)
      , c = i.attributes.uv
      , h = [[o, e], [o, e], [t, o], [t, o], [t, e], [t, e]]
      , l = 10;
    for (let d = 0; d < 6; d++) {
        const [f,g] = h[d];
        for (let u = 0; u < 4; u++) {
            const p = d * 4 + u;
            if (a && (d === 2 || d === 3)) {
                const M = c.getX(p)
                  , y = c.getY(p);
                c.setXY(p, (1 - y) * Math.min(1, g / l), (1 - M) * Math.min(1, f / l))
            } else
                c.setXY(p, c.getX(p) * Math.min(1, f / l), c.getY(p) * Math.min(1, g / l))
        }
    }
    return Le(i, n, s, r)
}
function zs(t, e, o=4, n=2, s=0, r=0) {
    const a = t.attributes.position
      , i = new Float32Array(a.count * 2);
    for (let c = 0; c < a.count; c++)
        i[c * 2] = Math.min(1, Math.max(0, (a.getX(c) - s) / 10 + Math.abs(a.getZ(c)) / 10)),
        i[c * 2 + 1] = Math.min(1, Math.max(0, (a.getY(c) - r) / 10));
    return t.setAttribute("uv", new Lt(i,2)),
    Le(t, e, o, n)
}
const Ps = (t=2) => ({
    detail: t,
    walls: new Qe,
    roofs: new Qe,
    snow: new Qe,
    windows: [],
    parts: []
})
  , xt = "#f2e9d8"
  , Ss = ["#8e1b24", "#2f5a40", "#8e1b24", "#1f3d2e", "#1f3d2e", "#8e1b24", "#2f5a40", "#7a1d22"]
  , _e = (t, e=.78) => "#" + new Gt(t).multiplyScalar(e).getHexString()
  , v = (t, e, o, n=0, s=0, r=0) => new ft().compose(new Q(t,e,o), new Qt().setFromEuler(new E0(n,s,r)), new Q(1,1,1))
  , W = (t, e, o) => new Kt(t,e,o)
  , {GLAZE: ot, WOOD: Dt, STONE: It, METAL: ct, LEAF: ln, CLOTH: le, SNOW: C0, GLOW: ks, ICE: As, NOSNOW: Je} = lt
  , j0 = (t, e, o, n=[1, 0, 0]) => (s, r, a, i, c=n) => t.parts.push(ce(ut(s, r, a, o, c), e.clone().multiply(i)));
function dn(t, e, o, n, s, r, a, i) {
    const c = j0(t, e, a)
      , h = Math.max(1, Math.floor(Math.abs(n - o) / i));
    for (let l = 0; l < h; l++) {
        const d = Math.abs(Math.sin(a * 91.7 + l * 12.9898) * 43758.5) % 1;
        if (d < .18)
            continue;
        const f = .16 + d * d * .62
          , g = .045 + .03 * d
          , u = o + (n - o) * ((l + .5 + (d - .5) * .5) / h)
          , p = new c0(g,f,t.detail === 2 ? 6 : 4,1,!0);
        p.rotateX(Math.PI),
        c(p, "#e4f1fb", As, v(u, s - f / 2, r))
    }
}
function ne(t, e, o, n, s={}) {
    const r = s.seed ?? .5
      , a = j0(t, e, r)
      , i = t.detail
      , c = .2
      , h = .22
      , l = (f, g, u) => i === 2 && !s.simple ? U(f, g, u, .03) : W(f, g, u);
    if (a(l(o + 2 * c, c, h), xt, ot, v(0, -n / 2 - c / 2, h / 2)),
    a(l(c, n, h), xt, ot, v(-o / 2 - c / 2, 0, h / 2), [0, 1, 0]),
    a(l(c, n, h), xt, ot, v(o / 2 + c / 2, 0, h / 2), [0, 1, 0]),
    s.arch) {
        const f = new e0(o / 2 + c / 2,c / 2,i === 0 ? 5 : 6,i === 0 ? 10 : 16,Math.PI);
        a(f, xt, ot, v(0, n / 2, h / 2)),
        i > 0 && a(U(.3, .42, h + .08, .04), xt, ot, v(0, n / 2 + o / 2 + c * .6, h / 2 + .04))
    } else
        a(l(o + 2 * c, c, h), xt, ot, v(0, n / 2 + c / 2, h / 2)),
        (!s.simple || i > 0) && a(l(o + 2 * c + .24, .17, h + .1), xt, ot, v(0, n / 2 + c + .085, h / 2 + .05));
    (!s.simple || i > 0) && (a(W(.075, n, .07), xt, ot, v(0, 0, .04), [0, 1, 0]),
    a(W(o, .075, .07), xt, ot, v(0, n * .12, .04)));
    const d = -n / 2 - c - .065;
    if (a(l(o + 2 * c + .34, .13, .5), xt, ot, v(0, d, .25)),
    s.planter && i > 0) {
        const f = o + .1
          , g = d + .065 + .17;
        a(U(f, .34, .34, .03), s.planter, Dt, v(0, g, .3));
        const u = i === 2 ? 4 : 3;
        for (let p = 0; p < u; p++) {
            const M = new yt(1,i === 2 ? 8 : 6,i === 2 ? 5 : 4);
            M.scale(f / u / 2 + .08, .2, .2),
            a(M, p % 2 ? "#2f5a40" : "#1f3d2e", ln, v(-f / 2 + f / u * (p + .5), g + .2, .3))
        }
        for (let p = 0; p < 5; p++)
            a(new we(.05), "#b3121f", ot, v(-f / 2 + .25 + p * ((f - .5) / 4), g + .32 + p % 2 * .04, .42 - p % 3 * .05));
        a(n0(f * .8, .3, .07, 1, 10, .04, r), "#f4f7fb", C0, v(.1, g + .33, .3))
    } else
        s.snow !== !1 && i > 0 && a(n0(o + 2 * c + .1, .4, .08, 1, 10, .03, r), "#f4f7fb", C0, v(0, d + .065, .27));
    if (s.shutters) {
        const f = o * .48
          , g = n + c * 1.6;
        for (const u of [-1, 1]) {
            const p = u * (o / 2 + c + f / 2 + .04);
            a(i === 0 ? W(f, g, .07) : U(f, g, .08, .025), s.shutters, ot, v(p, 0, .05), [0, 1, 0]),
            a(W(f * .7, g * .78, .04), _e(s.shutters, .86), ot, v(p, 0, .1), [0, 1, 0]);
            const M = i === 2 ? 7 : 5
              , y = i === 0 ? [-g * .18, g * .18] : Array.from({
                length: M
            }, (b, S) => -g * .33 + g * .66 * S / (M - 1));
            for (const b of y)
                a(W(f * .72, .06, .05), _e(s.shutters, .7), ot, v(p, b, .13, i === 0 ? 0 : -.35, 0, 0));
            if (i > 0)
                for (const b of [-g * .36, g * .36])
                    a(W(.16, .05, .03), "#1d1a18", ct, v(u * (o / 2 + c + .1), b, .1))
        }
    }
}
function Is(t, e, o, n, s, r=!0) {
    const a = j0(t, e, n, [0, 1, 0])
      , i = t.detail
      , c = 1.55
      , h = 2.6
      , l = .22
      , d = .24
      , f = (u, p, M) => i === 2 ? U(u, p, M, .03) : W(u, p, M)
      , g = i > 0 ? .5 : 0;
    if (a(f(l, h + g, d), xt, ot, v(-c / 2 - l / 2, (h + g) / 2, d / 2)),
    a(f(l, h + g, d), xt, ot, v(c / 2 + l / 2, (h + g) / 2, d / 2)),
    a(f(c + 2 * l + .2, .26, d + .08), xt, ot, v(0, h + g + .13, d / 2 + .04), [1, 0, 0]),
    i > 0) {
        a(W(c, .12, d * .8), xt, ot, v(0, h + .06, d * .4), [1, 0, 0]);
        for (const u of [-c / 4, 0, c / 4])
            a(W(.06, g - .12, .06), xt, ot, v(u, h + .12 + (g - .12) / 2, .03));
        if (t.windows.push({
            m: e.clone().multiply(v(0, h + .12 + (g - .12) / 2, -.01)).multiply(new ft().makeScale(c, g - .12, 1)),
            cell: (Math.floor(n * 8) + 2) % 8,
            area: s
        }),
        i === 2) {
            const u = new i0([new rt(-c / 2 - .45,0), new rt(c / 2 + .45,0), new rt(0,.5)])
              , p = new K0(u,{
                depth: .22,
                bevelEnabled: !1
            });
            a(p, xt, ot, v(0, h + g + .26, .04))
        }
    }
    a(W(c, h, .1), o, Dt, v(0, h / 2, .05));
    for (const [u,p] of [[-.37, .72], [.37, .72], [-.37, 1.85], [.37, 1.85]])
        a(i === 2 ? U(.52, p > 1 ? .95 : 1.05, .05, .02) : W(.52, p > 1 ? .95 : 1.05, .05), _e(o), Dt, v(u, p, .12));
    if (a(new yt(.095,i === 0 ? 6 : 8,i === 0 ? 4 : 6), "#d9b465", ct, v(.56, 1.25, .2)),
    i > 0) {
        a(W(.22, .32, .03), "#d9b465", ct, v(.56, 1.25, .12));
        for (const u of [.45, h - .45])
            a(W(.5, .07, .03), "#1d1a18", ct, v(-c / 2 + .25, u, .115));
        a(W(.34, .07, .03), "#d9b465", ct, v(0, 1.42, .115))
    }
    a(new e0(.34,.11,i === 0 ? 5 : i === 1 ? 6 : 8,i === 0 ? 10 : i === 1 ? 14 : 18), "#2f5a40", ln, v(0, 2.05, .2));
    for (const [u,p] of [[-.2, 1.78], [-.05, 1.73], [.12, 1.76]])
        a(new yt(.06,5,4), "#b3121f", ot, v(u, p, .3));
    if (a(W(.26, .12, .06), "#9c1d28", le, v(0, 2.4, .29), [1, 0, 0]),
    i > 0)
        for (const u of [-1, 1])
            a(W(.07, .24, .03), "#9c1d28", le, v(u * .08, 2.24, .3, 0, 0, u * .3));
    if (a(U(c + .9, .3, .95, .06), "#9a948b", It, v(0, -.15, .62), [1, 0, 0]),
    i > 0 && a(U(c + 1.3, .3, .7, .06), "#8d877e", It, v(0, -.45, 1.3), [1, 0, 0]),
    r)
        for (const u of [-1, 1]) {
            const p = u * (c / 2 + .55);
            if (a(W(.05, .05, .32), "#1d1a18", ct, v(p, 2.15, .16)),
            a(W(.3, .42, .3), "#ffd39a", ks, v(p, 2.05, .38)),
            a(new c0(.26,.2,4), "#1d1a18", ct, v(p, 2.36, .38, 0, Math.PI / 4, 0)),
            i > 0) {
                for (const [M,y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
                    a(W(.035, .44, .035), "#1d1a18", ct, v(p + M * .15, 2.05, .38 + y * .15));
                a(W(.34, .04, .34), "#1d1a18", ct, v(p, 1.83, .38)),
                a(new c0(.17,.1,4), "#f4f7fb", C0, v(p, 2.42, .38, 0, Math.PI / 4, 0))
            }
        }
}
function Cs(t, e, o, n, s, r) {
    const a = j0(t, e, r)
      , i = t.detail
      , c = 2.3
      , h = .26
      , l = .3
      , d = .44 + h + c / 2;
    if (a(W(o + 2 * h, .44, .26), n, Dt, v(0, .22, .13)),
    i > 0)
        for (const z of [-o / 4, o / 4])
            a(U(o / 2 - .3, .26, .05, .02), _e(n), Dt, v(z, .22, .27));
    a(W(o + 2 * h, h, l), xt, ot, v(0, d - c / 2 - h / 2, l / 2)),
    a(W(o + 2 * h, h, l), xt, ot, v(0, d + c / 2 + h / 2, l / 2));
    for (const z of [-o / 2 - h / 2, o / 2 + h / 2])
        a(i === 2 ? U(h, c, l, .03) : W(h, c, l), xt, ot, v(z, d, l / 2), [0, 1, 0]);
    for (const z of [-o / 6, o / 6])
        a(W(.1, c, .09), xt, ot, v(z, d, .05), [0, 1, 0]);
    a(W(o, .1, .09), xt, ot, v(0, d + c * .27, .05)),
    a(W(o + 2 * h + .3, .14, .42), xt, ot, v(0, d - c / 2 - h - .07, .24)),
    i > 0 && a(n0(o + 2 * h, .34, .07, 1, 12, .03, r), "#f4f7fb", C0, v(0, d - c / 2 - h, .27));
    const f = o + .7
      , g = d + c / 2 + h + .32
      , u = .95
      , p = 1.2
      , M = Math.atan2(p, u)
      , y = Math.hypot(u, p)
      , b = Math.max(6, Math.round(f / .42))
      , S = f / b;
    for (let z = 0; z < b; z++) {
        const P = -f / 2 + S * (z + .5)
          , O = z % 2 ? "#f6efe2" : "#9c1d28";
        a(W(S * 1.001, .06, y), O, le + Je, v(P, g - p / 2, u / 2, M, 0, 0), [0, 0, 1]),
        a(W(S * 1.001, .22, .04), O, le + Je, v(P, g - p - .11, u + .01));
        const T = new Y0(S / 2,i === 0 ? 6 : 8,Math.PI,Math.PI);
        a(T, O, le + Je, v(P, g - p - .22, u + .012))
    }
    if (i > 0) {
        const z = new at(.11,.11,f,6);
        z.rotateZ(Math.PI / 2),
        z.scale(1, .7, 1),
        a(z, "#f4f7fb", C0, v(0, g + .02, .1)),
        a(new at(.05,.05,f,6).rotateZ(Math.PI / 2), "#1d1a18", ct, v(0, g - p + .02, u))
    }
    for (const z of [-f / 2 + .12, f / 2 - .12])
        a(new at(.035,.035,Math.hypot(u, .5),5), "#1d1a18", ct, v(z, g - p - .25, u / 2, Math.atan2(u, .5), 0, 0));
    const A = g + .62
      , I = Math.min(f * .7, 4.4)
      , N = .7;
    a(U(I, N, .14, .05), "#3b2617", Dt, v(0, A, .07));
    for (const [z,P,O,T] of [[0, N / 2 - .04, I - .08, .05], [0, -N / 2 + .04, I - .08, .05], [-I / 2 + .04, 0, .05, N - .08], [I / 2 - .04, 0, .05, N - .08]])
        a(W(O, T, .03), "#d9b465", ct, v(z, A + P, .15));
    if (i > 0)
        for (const z of [-1, 1])
            a(new yt(.06,6,4), "#d9b465", ct, v(z * (I / 2 - .2), A, .17));
    if (s === "envelope") {
        a(W(.62, .4, .05), "#f3ead8", ot, v(0, A, .17));
        for (const z of [-1, 1])
            a(W(.38, .045, .03), "#8e1b24", ot, v(z * .15, A + .08, .21, 0, 0, z * -.55))
    } else
        a(new at(.26,.26,.06,16), "#b07a45", It, v(0, A, .18, Math.PI / 2, 0, 0)),
        a(new e0(.19,.03,5,16), "#fbf5ea", ot, v(0, A, .22))
}
function Ts(t, e, o, n, s, r, a, i) {
    const c = [6, 6, 8][a]
      , h = [12, 12, 16][a]
      , l = Math.cos(s)
      , d = Math.sin(s)
      , f = n / 2 - .12
      , g = Math.min(.9, f * .4)
      , u = []
      , p = []
      , M = 2 * (c + 1) - 1;
    for (let S = 0; S < h; S++) {
        const A = f * Math.sin(Math.PI * (S / (h - 1) - .5))
          , I = Math.abs(A) > f - g ? Math.sqrt(Math.max(0, 1 - ((Math.abs(A) - (f - g)) / g) ** 2)) : 1
          , N = .3 * (1 + .14 * Math.sin(A * 1.7 + i * 6.1) + .07 * Math.sin(A * 4.3 + i * 2.3));
        for (let z = 0; z < M; z++) {
            const P = z < c ? -1 : z > c ? 1 : 0
              , O = P < 0 ? z : P > 0 ? M - 1 - z : c
              , T = P || 1
              , C = e + o / 2 + .1
              , B = N * 1.3 * I
              , K = -(t / 4 + .15 + d * (.225 + B)) / l
              , V = (.6 + .07 * Math.sin(A * 1.25 + i * 4 + T) + .04 * Math.sin(A * 3.1 + T * 2)) * (.82 + .18 * I)
              , k = K + V * (r / 2 - K);
            let x, E;
            if (O === 0)
                x = k + .08,
                E = -.03;
            else {
                const nt = (c - O) / (c - 1);
                x = K + (k - K) * nt;
                const J = nt > .62 ? Math.sqrt(Math.max(0, 1 - ((nt - .62) / .38) ** 2)) : 1;
                E = (B + (N * I - B) * Math.min(1, nt * 2.5)) * J
            }
            const _ = T * (t / 4 + .15) + T * d * (.225 + E) + T * l * x
              , Y = C + l * (.225 + E) - d * x;
            u.push(P === 0 ? 0 : _, Y, A),
            p.push(_ / 7, A / 7)
        }
    }
    const y = [];
    for (let S = 0; S < h - 1; S++)
        for (let A = 0; A < M - 1; A++) {
            const I = S * M + A
              , N = I + 1
              , z = I + M
              , P = z + 1;
            y.push(I, z, N, N, z, P)
        }
    const b = new Rt;
    return b.setAttribute("position", new wt(u,3)),
    b.setAttribute("uv", new wt(p,2)),
    b.setIndex(y),
    b.computeVertexNormals(),
    b
}
const Es = new Qt
  , Ns = new E0
  , to = (t, e, o, n=0, s=0, r=0, a=1) => new ft().compose(new Q(t,e,o), Es.clone().setFromEuler(Ns.set(n, s, r)), new Q(a,a,a));
function Ie(t, e) {
    const o = t.detail
      , n = to(e.x, 0, e.z, 0, e.ry ?? 0, 0)
      , s = (x, E, _, Y=0, nt=0, J=0) => n.clone().multiply(to(x, E, _, Y, nt, J))
      , r = e.roofH ?? e.w * .42
      , a = Math.abs(Math.sin(e.x * 12.9 + e.z * 78.2))
      , i = j0(t, n, a)
      , c = e.facade === jt.timber ? "#4a3020" : "#3a2618";
    t.walls.add(x0(e.w + .5, .6, e.d + .5, jt.stone), s(0, .3, 0)),
    i(o === 0 ? W(e.w + .66, .12, e.d + .66) : U(e.w + .66, .12, e.d + .66, .04), "#a8a094", It, v(0, .62, 0)),
    t.walls.add(x0(e.w, e.h, e.d, e.facade), s(0, .6 + e.h / 2, 0));
    const h = new i0([new rt(-e.w / 2,0), new rt(e.w / 2,0), new rt(0,r)])
      , l = new ao(h)
      , d = l.attributes.uv;
    for (let x = 0; x < d.count; x++)
        d.setXY(x, (d.getX(x) + e.w / 2) / 10, d.getY(x) / 10 + .2);
    Le(l, e.facade, 4, 2);
    const f = .6 + e.h;
    t.walls.add(l, s(0, f, e.d / 2)),
    t.walls.add(l, s(0, f, -e.d / 2, 0, Math.PI, 0));
    const g = Math.atan2(r, e.w / 2)
      , u = Math.hypot(r, e.w / 2) + 1.1
      , p = e.d + 1.6
      , M = Math.cos(g)
      , y = Math.sin(g);
    for (const x of [-1, 1]) {
        const E = x * e.w / 4
          , _ = f + r / 2;
        t.roofs.add(x0(u, .45, p, e.roof, 2, 2, !0), s(E + x * .15, _ + .1, 0, 0, 0, -x * g).multiply(to(0, 0, 0, 0, x < 0 ? Math.PI : 0, 0)));
        const Y = x * (e.w / 4 + .15) + x * M * (u / 2)
          , nt = _ + .1 - y * (u / 2);
        i(W(.1, .56, p + .04), c, Dt, v(Y + x * M * .05, nt - y * .05, 0, 0, 0, -x * g), [0, 0, 1]);
        const J = Y + x * (.1 * M + .17)
          , ht = nt + .1 * M - .05
          , st = new at(.15,.15,p - .1,o === 0 ? 4 : 6,1,!0,-Math.PI / 2,Math.PI);
        if (st.rotateX(Math.PI / 2),
        i(st, "#3b3532", ct, v(J, ht, 0), [0, 0, 1]),
        i(W(.28, .05, p - .12), "#f4f7fb", C0, v(J, ht - .01, 0)),
        o > 0 && (dn(t, n.clone().multiply(v(J, ht - .14, 0, 0, Math.PI / 2, 0)), -p / 2 + .25, p / 2 - .25, 0, 0, a + x, o === 2 ? .34 : .55),
        x === 1)) {
            const pt = e.d / 2 - .55
              , zt = e.w / 2 + .11
              , Wt = [new Q(J,ht - .05,pt), new Q(J - .05,ht - .4,pt), new Q(zt + .04,ht - .75,pt), new Q(zt,ht - 1.2,pt), new Q(zt,1.4,pt), new Q(zt,.85,pt), new Q(zt + .18,.66,pt)];
            i(new po(new ge(Wt),o === 2 ? 20 : 12,.075,o === 2 ? 6 : 5), "#3b3532", ct, v(0, 0, 0), [0, 1, 0]);
            for (const s0 of [1.6, (ht + 1.6) / 2])
                i(W(.05, .08, .26), "#3b3532", ct, v(zt - .04, s0, pt))
        }
    }
    t.snow.add(Ts(e.w, f, r, p, g, u, o, a), n);
    const b = Math.hypot(r, e.w / 2) + .72
      , S = b / 2 - .12;
    for (const x of [-1, 1])
        for (const E of [e.d / 2 + .75, -e.d / 2 - .75]) {
            const _ = v(x * M * S, f + r + .05 - y * S, E, 0, 0, -x * g);
            if (i(o === 2 ? U(b, .32, .3, .05) : W(b, .32, .3), c, Dt, _),
            o > 0 && E > 0) {
                const Y = Math.floor(b / .34);
                for (let nt = 1; nt < Y - 1; nt++) {
                    const J = new Y0(.15,o === 2 ? 8 : 6,Math.PI,Math.PI);
                    i(J, xt, ot, _.clone().multiply(v(-b / 2 + (nt + .5) * (b / Y), -.16, .13)))
                }
            }
        }
    const A = -(e.w / 4 + .15 + y * .225) / M
      , I = f + r / 2 + .1 + M * .225 - y * A;
    if (i(new at(.08,.1,.7,o === 0 ? 5 : 8), c, Dt, v(0, I + .2, e.d / 2 + .75), [0, 1, 0]),
    i(new yt(.14,o === 0 ? 6 : 10,o === 0 ? 4 : 7), "#c9a45c", ct, v(0, I + .62, e.d / 2 + .75)),
    o > 0 && i(new c0(.08,.36,8).rotateX(Math.PI), c, Dt, v(0, I - .45, e.d / 2 + .75)),
    e.chimney) {
        const x = e.w * .22
          , E = -e.d * .2
          , _ = f + r * 1.05 + 1.4;
        t.walls.add(x0(1.4, r + 1.6, 1.4, jt.brick), s(x, f + r * .55 + .6, E)),
        i(o === 0 ? W(1.66, .22, 1.66) : U(1.66, .22, 1.66, .04), "#9a4a33", It, v(x, _ - .35, E)),
        i(o === 0 ? W(1.56, .2, 1.56) : U(1.56, .2, 1.56, .04), "#8a3f2b", It, v(x, _ - .08, E));
        const Y = e.w > 6 ? [[-.3, 0], [.32, .05]] : [[0, 0]];
        for (const [ht,st] of Y) {
            const pt = new U0([[.2, 0], [.18, .4], [.2, .46], [.22, .52], [.15, .52], [.15, .3]].map( ([zt,Wt]) => new rt(zt,Wt)),o === 0 ? 6 : o === 1 ? 10 : 12);
            i(pt, "#a8553a", ot, v(x + ht, _ + .02, E + st), [0, 1, 0]),
            i(new Y0(.15,6).rotateX(-Math.PI / 2), "#17110d", ot, v(x + ht, _ + .34, E + st))
        }
        const nt = n0(1.5, 1.5, .3, [1, 2, 3][o], [8, 12, 16][o], .05, a)
          , J = new Float32Array(nt.attributes.position.count * 2);
        nt.setAttribute("uv", new Lt(J,2)),
        t.snow.add(nt, s(x, _ + .02, E))
    }
    const N = e.storeys ?? (e.h > 6.5 ? 2 : 1)
      , z = e.win ?? Math.max(1, Math.round(e.w / 4.2))
      , P = e.interior ?? 0
      , O = 1.55
      , T = 2
      , C = (x, E, _, Y, nt, J=O, ht=T) => t.windows.push({
        m: s(x, E, _, 0, Y, 0).multiply(new ft().makeScale(J, ht, 1)),
        cell: nt,
        area: e.area
    })
      , B = Ss[e.facade] ?? "#8e1b24";
    for (let x = 0; x < N; x++) {
        const E = .6 + e.h / N * (x + .58);
        for (let _ = 0; _ < z; _++) {
            const Y = (_ - (z - 1) / 2) * (e.w / z);
            !(x === 0 && (e.shop || e.door !== -1 && Math.abs(Y) < 1.6)) && (C(Y, E, e.d / 2 + .03, 0, (P + _ + x) % 8),
            ne(t, s(Y, E, e.d / 2 + .03), O, T, {
                shutters: e.shop ? void 0 : B,
                seed: a,
                planter: x === 0 && !e.shop && (_ + Math.round(a * 3)) % 2 === 0 ? B : void 0
            })),
            C(Y, E, -e.d / 2 - .03, Math.PI, (P + _ + x + 3) % 8),
            ne(t, s(Y, E, -e.d / 2 - .03, 0, Math.PI, 0), O, T, {
                seed: a,
                simple: !0,
                snow: !1
            })
        }
        if (e.d > 6)
            for (const _ of [-1, 1])
                C(_ * e.w / 2 + _ * .03, E, 0, _ * Math.PI / 2, (P + x + 5) % 8, 1.4, 1.4),
                ne(t, s(_ * e.w / 2 + _ * .03, E, 0, 0, _ * Math.PI / 2, 0), 1.4, 1.4, {
                    seed: a
                })
    }
    const K = f + r * .36
      , V = Math.min(1.1, e.w * .15)
      , k = Math.min(1.15, r * .34);
    if (C(0, K, e.d / 2 + .03, 0, (P + 6) % 8, V, k),
    ne(t, s(0, K, e.d / 2 + .03), V, k, {
        seed: a,
        snow: o === 2
    }),
    e.shop) {
        const x = e.w * .56;
        C(-e.w * .12, .6 + .44 + .26 + 1.15, e.d / 2 + .04, 0, P, x, 2.3),
        Cs(t, s(-e.w * .12, .6, e.d / 2 + .03), x, B, e.facade === jt.gingerbread ? "cookie" : "envelope", a)
    }
    e.door !== -1 && Is(t, s(e.shop ? e.w * .33 : 0, .6, e.d / 2 + .03), e.facade === jt.timber ? "#5a3a26" : B, a, e.area, !e.shop);
    for (const [x,E] of [[-1, -1], [1, -1], [1, 1], [-1, 1]])
        i(o === 2 ? U(.3, e.h, .3, .05) : W(.3, e.h, .3), e.facade === jt.timber ? "#4a3020" : xt, e.facade === jt.timber ? Dt : ot, v(x * e.w / 2, .6 + e.h / 2, E * e.d / 2), [0, 1, 0])
}
function _s(t, e) {
    const o = []
      , n = [];
    for (let r = 0; r < 4; r++) {
        const a = r * Math.PI / 2
          , i = Math.sin(a)
          , c = Math.cos(a)
          , h = Math.cos(a)
          , l = -Math.sin(a);
        let d = 0;
        const f = t.map( ([g,u], p) => (p && (d += Math.hypot((t[p - 1][0] - g) / Math.SQRT2, u - t[p - 1][1])),
        {
            hw: g / Math.SQRT2,
            y: u,
            v: d / 10
        }));
        for (let g = 0; g < f.length - 1; g++) {
            const u = f[g]
              , p = f[g + 1]
              , M = (S, A) => [i * S.hw + h * S.hw * A, S.y, c * S.hw + l * S.hw * A]
              , y = (S, A) => [.5 + S.hw * A / 10, S.v]
              , b = [[u, -1], [u, 1], [p, 1], [u, -1], [p, 1], [p, -1]];
            for (const [S,A] of b)
                o.push(...M(S, A)),
                n.push(...y(S, A))
        }
    }
    const s = new Rt;
    return s.setAttribute("position", new wt(o,3)),
    s.setAttribute("uv", new wt(n,2)),
    s.computeVertexNormals(),
    Le(s, e, 2, 2)
}
function Os(t, e, o, n) {
    const s = t.detail
      , r = j0(t, e, .37)
      , a = (y, b, S, A=0) => e.clone().multiply(v(y, b, S, 0, A, 0))
      , i = jt.stone
      , c = "#c9bfae"
      , h = "#d8cfbf";
    t.walls.add(x0(o, .7, o, i), a(0, .35, 0)),
    r(s === 0 ? W(o + .16, .14, o + .16) : U(o + .16, .14, o + .16, .05), c, It, v(0, .74, 0)),
    t.walls.add(x0(4.4, 12.5, 4.4, i), a(0, .7 + 6.25, 0));
    for (const y of [5.42, 13.2])
        r(s === 0 ? W(4.66, .28, 4.66) : U(4.66, .28, 4.66, .06), c, It, v(0, y, 0));
    if (s > 0)
        for (const [y,b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]])
            for (let S = 1.1, A = 0; S < 13; S += .62,
            A++) {
                if (Math.abs(S - 5.42) < .42)
                    continue;
                const I = (A + (y * b > 0 ? 1 : 0)) % 2 === 0
                  , N = I ? .95 : .55
                  , z = I ? .55 : .95;
                r(s === 2 ? U(N, .56, z, .04) : W(N, .56, z), A % 3 ? c : h, It, v(y * (2.2 - N / 2 + .05), S, b * (2.2 - z / 2 + .05)))
            }
    for (const [y,b] of [[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]])
        t.walls.add(x0(.7, 4, .7, i), a(y, 13.2 + 2, b));
    const l = new i0;
    l.moveTo(-1.56, 15.3),
    l.lineTo(-1.25, 15.3),
    l.lineTo(-1.25, 15.5),
    l.absarc(0, 15.5, 1.25, Math.PI, 0, !0),
    l.lineTo(1.25, 15.3),
    l.lineTo(1.56, 15.3),
    l.lineTo(1.56, 17.2),
    l.lineTo(-1.56, 17.2),
    l.closePath();
    const d = new K0(l,{
        depth: .5,
        bevelEnabled: !1,
        curveSegments: s === 0 ? 8 : 14
    });
    zs(d, i, 4, 2, -1.6, 13);
    for (let y = 0; y < 4; y++) {
        const b = y * Math.PI / 2;
        t.walls.add(d, a(0, 0, 0, b).multiply(v(0, 0, 1.7)));
        const S = v(0, 0, 0, 0, b, 0);
        if (r(W(.42, .2, .62), c, It, S.clone().multiply(v(-1.38, 15.4, 1.95))),
        r(W(.42, .2, .62), c, It, S.clone().multiply(v(1.38, 15.4, 1.95))),
        s > 0) {
            r(new e0(1.3,.09,4,s === 2 ? 16 : 12,Math.PI), c, It, S.clone().multiply(v(0, 15.5, 2.21))),
            r(s === 2 ? U(.36, .5, .3, .04) : W(.36, .5, .3), h, It, S.clone().multiply(v(0, 16.78, 2.12))),
            r(s === 2 ? U(3.12, .14, .4, .04) : W(3.12, .14, .4), c, It, S.clone().multiply(v(0, 13.95, 1.95)));
            for (let A = 0; A < 6; A++) {
                const I = new U0([[.001, 0], [.09, .02], [.06, .12], [.1, .3], [.06, .5], [.09, .58], [.001, .6]].map( ([N,z]) => new rt(N,z)),s === 2 ? 8 : 5);
                r(I, h, It, S.clone().multiply(v(-1.25 + A * .5, 13.28, 1.95)), [0, 1, 0])
            }
        }
    }
    r(s === 0 ? W(.32, .32, 3.9) : U(.32, .32, 3.9, .04), "#5a3a26", Dt, v(0, 16.86, 0), [0, 0, 1]);
    for (const y of [-1.62, 1.62])
        r(W(.42, .42, .14), "#1d1a18", ct, v(0, 16.86, y));
    if (r(s === 0 ? W(4.7, .22, 4.7) : U(4.7, .22, 4.7, .06), c, It, v(0, 17.12, 0)),
    s === 2)
        for (let y = 0; y < 4; y++)
            for (let b = 0; b < 11; b++)
                r(W(.18, .16, .14), h, It, v(0, 0, 0, 0, y * Math.PI / 2, 0).multiply(v(-2.1 + b * .42, 16.94, 2.38)));
    if (t.walls.add(x0(5, .6, 5, i), a(0, 17.5, 0)),
    t.roofs.add(_s([[3.82, 0], [3.3, .42], [2.6, 1.45], [.16, 5.4], [0, 5.55]], oe.slate), a(0, 17.8, 0)),
    s > 0)
        for (let y = 0; y < 4; y++)
            dn(t, e.clone().multiply(v(0, 17.78, 0, 0, y * Math.PI / 2, 0)), -2.4, 2.4, 0, 2.72, .5 + y, s === 2 ? .36 : .6);
    const f = "#c9a45c"
      , g = "#1d1a18";
    if (r(new yt(.24,s === 0 ? 8 : 12,s === 0 ? 6 : 8), f, ct, v(0, 23.5, 0)),
    r(new at(.035,.05,1.7,6), g, ct, v(0, 24.4, 0), [0, 1, 0]),
    s > 0) {
        for (const A of [0, Math.PI / 2])
            r(new at(.02,.02,1.1,4).rotateZ(Math.PI / 2), g, ct, v(0, 24.05, 0, 0, A, 0));
        for (const [A,I] of [[.55, 0], [-.55, 0], [0, .55], [0, -.55]])
            r(new yt(.05,6,4), f, ct, v(A, 24.05, I));
        const y = v(0, 24.65, 0, 0, .7, 0);
        r(new at(.025,.025,1.5,4).rotateZ(Math.PI / 2), f, ct, y);
        const b = new i0([new rt(0,-.14), new rt(.3,0), new rt(0,.14)]);
        r(new K0(b,{
            depth: .03,
            bevelEnabled: !1
        }), f, ct, y.clone().multiply(v(.72, 0, -.015)));
        const S = new i0([new rt(0,0), new rt(.4,.2), new rt(.3,0), new rt(.4,-.2)]);
        r(new K0(S,{
            depth: .03,
            bevelEnabled: !1
        }), f, ct, y.clone().multiply(v(-.95, 0, -.015))),
        r(new yt(.09,8,6), f, ct, v(0, 25.28, 0))
    }
    for (const [y,b] of [[7.5, 2.6], [3, 2]])
        t.windows.push({
            m: a(0, y, 2.23).multiply(new ft().makeScale(1.3, b, 1)),
            cell: 5,
            area: n
        }),
        ne(t, a(0, y, 2.23), 1.3, b, {
            arch: !0
        });
    const u = 2.2
      , p = 11.45
      , M = [24, 36, 48][s];
    r(s === 0 ? W(3, 3, .16) : U(3, 3, .16, .06), c, It, v(0, p, u + .08)),
    s > 0 && r(n0(2.7, .22, .07, 1, 10, .02, .4), "#f4f7fb", C0, v(0, p + 1.5, u + .08)),
    r(new at(1.28,1.28,.06,M).rotateX(Math.PI / 2), "#f3ead8", ot, v(0, p, u + .19)),
    r(new e0(1.32,.085,s === 0 ? 4 : 6,M), f, ct, v(0, p, u + .22));
    for (let y = 0; y < 12; y++) {
        const b = y / 12 * Math.PI * 2
          , S = y % 3 === 0;
        r(W(S ? .1 : .06, S ? .3 : .18, .03), "#2a1e17", ot, v(Math.sin(b) * 1.04, p + Math.cos(b) * 1.04, u + .235, 0, 0, -b))
    }
    r(W(.1, .68, .03), "#2a1e17", ct, v(0, p + .34, u + .26)),
    r(W(.46, .12, .03), "#2a1e17", ct, v(.23, p, u + .28)),
    r(new at(.1,.1,.06,10).rotateX(Math.PI / 2), f, ct, v(0, p, u + .3))
}
function Fs(t) {
    const e = [16, 24, 32][t]
      , o = [[0, -.1], [1.3, -.1], [1.47, .02], [1.46, .14], [1.2, .5], [.95, 1.15], [.84, 1.7], [.66, 2.08], [.34, 2.24], [0, 2.27]]
      , s = [new U0(o.map( ([a,i]) => new rt(a,i)),e)];
    if (t > 0) {
        for (const a of [.2, 1.75])
            s.push(new e0(a < 1 ? 1.4 : .83,.035,4,e).rotateX(Math.PI / 2).translate(0, a, 0));
        for (const a of [0, Math.PI / 2])
            s.push(new e0(.22,.06,5,10,Math.PI).rotateY(a).translate(0, 2.25, 0));
        s.push(new at(.05,.05,1.6,6).translate(0, 1.2, 0), new yt(.2,8,6).translate(0, .35, 0))
    }
    const r = qt(s.map(a => {
        const i = a.index ? a.toNonIndexed() : a;
        for (const c of Object.keys(i.attributes))
            c !== "position" && c !== "normal" && i.deleteAttribute(c);
        return i
    }
    ));
    return r.translate(0, -2.2, 0),
    r
}
const Tt = (t=0, e=0, o=0) => new Q(t,e,o)
  , Ls = ["reindeer", "harness", "snowman", "sleigh"];
function Gs() {
    const t = new Rt;
    return t.setAttribute("position", new wt([0, -1, 0, 0, -1, .001, .001, -1, 0],3)),
    t.setAttribute("normal", new wt([0, 1, 0, 0, 1, 0, 0, 1, 0],3)),
    t.setAttribute("color", new wt([1, 1, 1, 1, 1, 1, 1, 1, 1],3)),
    t.setAttribute("aMat", new wt([16, 0, 16, 0, 16, 0],2)),
    t.setAttribute("aGrain", new wt([1, 0, 0, 1, 0, 0, 1, 0, 0],3)),
    t.setIndex([0, 1, 2]),
    t
}
function Bs(t) {
    t.updateWorldMatrix(!0, !1);
    const e = new Rt
      , o = n => n === "_amat" ? "aMat" : n === "_agrain" ? "aGrain" : n;
    for (const [n,s] of Object.entries(t.geometry.attributes)) {
        const r = s
          , a = new Float32Array(r.count * r.itemSize);
        for (let i = 0; i < r.count; i++)
            for (let c = 0; c < r.itemSize; c++)
                a[i * r.itemSize + c] = r.getComponent(i, c);
        e.setAttribute(o(n), new Lt(a,r.itemSize))
    }
    return e.setIndex(t.geometry.index),
    e.applyMatrix4(t.matrixWorld),
    e
}
const Ho = t => t * t * (3 - 2 * t)
  , L0 = 160;
function Rs() {
    const t = document.createElement("canvas");
    t.width = t.height = 32;
    const e = t.getContext("2d")
      , o = e.createRadialGradient(16, 16, 0, 16, 16, 16);
    return o.addColorStop(0, "rgba(255,248,220,1)"),
    o.addColorStop(.35, "rgba(255,214,120,0.75)"),
    o.addColorStop(1, "rgba(255,170,60,0)"),
    e.fillStyle = o,
    e.fillRect(0, 0, 32, 32),
    new re(t)
}
class Vs {
    constructor(e, o, n, s, r) {
        F(this, "root", new I0);
        F(this, "deer");
        F(this, "collars");
        F(this, "snowmen");
        F(this, "sleigh");
        F(this, "spots", []);
        F(this, "sleighSpot");
        F(this, "harnessed", 0);
        F(this, "shown", 0);
        F(this, "pop", [0, 0, 0, 0]);
        F(this, "time", 0);
        F(this, "flight", -1);
        F(this, "rider", Tt());
        F(this, "riding", !1);
        F(this, "sparks");
        F(this, "sparkLife", new Float32Array(L0));
        F(this, "sparkVel", new Float32Array(L0 * 3));
        F(this, "sparkNext", 0);
        F(this, "sparkAcc", 0);
        F(this, "m", new ft);
        F(this, "q", new Qt);
        F(this, "path", new ge([Tt(12.4, .4, 21), Tt(15, 6, 15), Tt(12, 15, 2), Tt(2, 24, -14), Tt(-14, 30, -22), Tt(-24, 31, -8), Tt(-18, 28, 10), Tt(-4, 25, 16), Tt(10, 18, 18), Tt(15, 8, 22), Tt(12.4, .4, 21)],!1,"centripetal"));
        const a = Gs();
        this.deer = new b0(a,n,5),
        this.collars = new b0(a,n,4),
        this.snowmen = new b0(a,n,2),
        this.sleigh = new Nt(a,n);
        for (const d of [this.deer, this.collars, this.snowmen, this.sleigh])
            d.castShadow = r,
            d.receiveShadow = !0,
            d.frustumCulled = !1,
            this.root.add(d);
        h0.deer.forEach(d => this.spots.push({
            x: d.x,
            y: s(d.x, d.z) - .04,
            z: d.z,
            ry: 0,
            s: V0
        }));
        const i = Te.filter(d => d.kind === "snowman")
          , c = Te.find(d => d.kind === "reindeer");
        c && this.spots.push({
            x: c.x,
            y: s(c.x, c.z) - .04,
            z: c.z,
            ry: c.ry,
            s: c.s
        }),
        i.forEach( (d, f) => this.snowmen.setMatrixAt(f, this.compose(d.x, s(d.x, d.z) - .06, d.z, d.ry, d.s))),
        this.snowmen.count = i.length;
        const h = h0.sleigh;
        this.sleighSpot = {
            x: h.x,
            y: s(h.x, h.z) - .02,
            z: h.z,
            ry: h.ry,
            s: V0
        },
        this.collars.count = 0;
        const l = new Rt;
        l.setAttribute("position", new Lt(new Float32Array(L0 * 3).fill(-1e4),3)),
        l.setAttribute("color", new Lt(new Float32Array(L0 * 3),3)),
        this.sparks = new qo(l,new Qo({
            map: Rs(),
            size: .55,
            vertexColors: !0,
            transparent: !0,
            depthWrite: !1,
            blending: mo
        })),
        this.sparks.frustumCulled = !1,
        this.sparks.visible = !1,
        this.root.add(this.sparks),
        this.place(),
        e.model(`assets/3d/models/figures-${o}.glb`).then(d => {
            if (!d)
                return;
            const f = {};
            for (const g of Ls) {
                const u = d.scene.getObjectByName(g);
                u != null && u.geometry && (f[g] = Bs(u))
            }
            f.reindeer && (this.deer.geometry = f.reindeer),
            f.harness && (this.collars.geometry = f.harness),
            f.snowman && (this.snowmen.geometry = f.snowman),
            f.sleigh && (this.sleigh.geometry = f.sleigh),
            a.dispose()
        }
        )
    }
    compose(e, o, n, s, r, a=0) {
        return this.q.setFromEuler(new E0(0,s,a,"YXZ")),
        new ft().compose(Tt(e, o, n), this.q, Tt(r, r, r))
    }
    setHarnessed(e, o=!1) {
        if (e = Math.max(0, Math.min(4, Math.round(e))),
        e > this.harnessed && !o)
            for (let n = this.harnessed; n < e; n++)
                this.pop[n] = 1;
        this.harnessed = e,
        o && (this.shown = e,
        this.pop.fill(0))
    }
    fly() {
        this.flight = 0
    }
    get flying() {
        return this.flight >= 0
    }
    place() {
        const e = this.flight;
        if (e < 0) {
            this.riding = !1,
            this.spots.forEach( (n, s) => {
                const r = s < 4 ? this.pop[s] : 0
                  , a = Math.sin(r * Math.PI) * 1.1 * (r > 0 ? 1 : 0)
                  , i = s < 4 && s < this.harnessed ? Math.sin(this.time * 1.6 + s * 1.7) * .03 : 0;
                if (this.m.copy(this.compose(n.x, n.y + a + i, n.z, n.ry, n.s)),
                this.deer.setMatrixAt(s, this.m),
                s < 4) {
                    const c = s < this.shown ? 1 : s < this.harnessed ? Math.min(1, (1 - r) * 1.6) : 0;
                    if (c > 0) {
                        const h = this.compose(n.x, n.y + a + i, n.z, n.ry, n.s * (.5 + .5 * Ho(c)));
                        this.collars.setMatrixAt(s, h)
                    }
                }
            }
            ),
            this.collars.count = Math.max(this.shown, this.harnessed);
            const o = this.sleighSpot;
            this.sleigh.matrix.copy(this.compose(o.x, o.y, o.z, o.ry, o.s))
        } else {
            const o = Ho(Math.min(1, e))
              , n = this.path.getPoint(o)
              , s = this.path.getTangent(Math.min(.999, Math.max(.001, o)))
              , r = Math.atan2(-s.z, s.x)
              , a = Math.atan2(s.y, Math.hypot(s.x, s.z)) * .6
              , i = Tt(Math.cos(r), 0, -Math.sin(r))
              , c = Tt(Math.sin(r), 0, Math.cos(r))
              , h = V0;
            this.sleigh.matrix.copy(this.compose(n.x, n.y, n.z, r, h, a)),
            this.rider.copy(n),
            this.riding = !1,
            h0.deer.forEach( (l, d) => {
                const f = d < 2 ? 1 : 2
                  , g = d % 2 ? 1 : -1
                  , u = Math.sin(this.time * 9 + d * 1.3) * .18
                  , p = n.clone().addScaledVector(i, (f * 3.5 + .6) * h).addScaledVector(c, g * 1.1 * h).add(Tt(0, .6 + u + f * .5 * Math.sin(a), 0));
                this.deer.setMatrixAt(d, this.compose(p.x, p.y, p.z, r, h, a)),
                this.collars.setMatrixAt(d, this.compose(p.x, p.y, p.z, r, h, a))
            }
            ),
            this.collars.count = 4
        }
        this.sleigh.matrixAutoUpdate = !1,
        this.sleigh.matrixWorldNeedsUpdate = !0,
        this.deer.instanceMatrix.needsUpdate = !0,
        this.collars.instanceMatrix.needsUpdate = !0
    }
    sparkle(e) {
        const o = this.sparks.geometry.attributes.position
          , n = this.sparks.geometry.attributes.color
          , s = this.flight >= 0;
        if (s) {
            this.sparks.visible = !0,
            this.sparkAcc += e * 70;
            const a = new Q;
            for (; this.sparkAcc >= 1; ) {
                this.sparkAcc -= 1;
                const i = this.sparkNext;
                this.sparkNext = (i + 1) % L0;
                const c = Math.floor(Math.random() * 7);
                c < 3 ? a.setFromMatrixPosition(this.sleigh.matrix) : (this.deer.getMatrixAt(c - 3, this.m),
                a.setFromMatrixPosition(this.m)),
                o.setXYZ(i, a.x + (Math.random() - .5) * 1.6, a.y + Math.random() * .4, a.z + (Math.random() - .5) * 1.6),
                this.sparkVel.set([(Math.random() - .5) * .6, -.8 - Math.random() * 1.2, (Math.random() - .5) * .6], i * 3),
                this.sparkLife[i] = 1
            }
        }
        let r = !1;
        for (let a = 0; a < L0; a++) {
            if (this.sparkLife[a] <= 0)
                continue;
            this.sparkLife[a] = Math.max(0, this.sparkLife[a] - e / 1.6);
            const i = this.sparkLife[a];
            o.setXYZ(a, o.getX(a) + this.sparkVel[a * 3] * e, o.getY(a) + this.sparkVel[a * 3 + 1] * e, o.getZ(a) + this.sparkVel[a * 3 + 2] * e);
            const c = .6 + .4 * Math.sin(this.time * 18 + a);
            n.setXYZ(a, i * c, i * c * .85, i * c * .5),
            i <= 0 && o.setXYZ(a, 0, -1e4, 0),
            r = !0
        }
        o.needsUpdate = n.needsUpdate = !0,
        !r && !s && (this.sparks.visible = !1)
    }
    update(e) {
        this.time += e;
        for (let o = 0; o < 4; o++)
            this.pop[o] > 0 && (this.pop[o] = Math.max(0, this.pop[o] - e * 1.6),
            this.pop[o] === 0 && (this.shown = Math.max(this.shown, o + 1)));
        this.flight >= 0 && (this.flight += e / 16,
        this.flight >= 1 && (this.flight = -1,
        this.shown = this.harnessed = 4)),
        this.place(),
        this.sparkle(e)
    }
}
const Ge = {
    w: 7.2,
    d: 3.6,
    h: 3.4,
    ridge: 5.5
}
  , St = Ge.w
  , Mt = Ge.d
  , At = Ge.h
  , J0 = Ge.ridge
  , Zt = (t, e, o, n, s=.05) => n ? U(t, e, o, s) : new Kt(t,e,o)
  , bt = (t, e, o, n, s=0, r=0, a=0) => ce(t, new ft().compose(new Q(e,o,n), new Qt().setFromEuler(new E0(s,r,a)), new Q(1,1,1)))
  , z0 = (t, e) => {
    const o = Math.sin(t * 91.7 + e * 47.3) * 43758.5453;
    return o - Math.floor(o)
}
  , Zo = ["#7a5434", "#835c39", "#6f4c2f", "#8a6240"];
function Ks(t) {
    const e = []
      , o = (u, p, M, y) => e.push(ut(u, p, lt.WOOD, y, M));
    for (const [u,p] of [[-St / 2, -Mt / 2], [St / 2, -Mt / 2], [-St / 2, Mt / 2], [St / 2, Mt / 2]])
        o(bt(Zt(.34, At + .2, .34, t), u, (At + .2) / 2, p), "#5e3f27", [0, 1, 0], z0(u, p));
    o(bt(Zt(St + .5, .36, .36, t), 0, At, Mt / 2), "#5e3f27", [1, 0, 0], .3),
    o(bt(Zt(St + .5, .3, .3, t), 0, At, -Mt / 2), "#5e3f27", [1, 0, 0], .6);
    const n = Math.round(St / .46);
    for (let u = 0; u < n; u++) {
        const p = -St / 2 + (u + .5) * (St / n)
          , M = At - .15 + z0(u, 1) * .12;
        o(bt(Zt(St / n - .03, M, .12, t, .03), p, M / 2, -Mt / 2 + .06), Zo[u % 4], [0, 1, 0], z0(u, 2))
    }
    const s = Math.round(Mt / .46);
    for (const u of [-1, 1])
        for (let p = 0; p < s; p++) {
            const M = -Mt / 2 + (p + .5) * (Mt / s)
              , y = At - .15 + z0(p, u + 3) * .12;
            o(bt(Zt(.12, y, Mt / s - .03, t, .03), u * (St / 2 - .06), y / 2, M), Zo[(p + 2) % 4], [0, 1, 0], z0(p, u + 5))
        }
    for (const u of [Mt / 2 - .02, -Mt / 2 + .06]) {
        const p = new i0;
        p.moveTo(-St / 2, 0),
        p.lineTo(St / 2, 0),
        p.lineTo(0, J0 - At - .1),
        p.lineTo(-St / 2, 0),
        o(bt(new K0(p,{
            depth: .1,
            bevelEnabled: !1
        }), 0, At + .15, u - .05), "#6a4a2e", [0, 1, 0], .4)
    }
    const r = St / 2 + .55
      , a = Math.hypot(r, J0 - At)
      , i = Math.atan2(J0 - At, r)
      , c = Mt + 1.1;
    for (const u of [-1, 1]) {
        const p = u * r / 2
          , M = At + .2 + (J0 - At) / 2;
        o(bt(Zt(a + .1, .2, c, t, .04), p, M, .1, 0, 0, -u * i), "#4b3122", [1, 0, 0], u > 0 ? .2 : .7);
        const y = Zt(a + .18, .32, c + .08, t, .12);
        e.push(ut(bt(y, p - u * .04, M + .24, .1, 0, 0, -u * i), "#f4f7fb", lt.SNOW, u > 0 ? .3 : .8));
        const b = t === 2 ? 9 : t === 1 ? 6 : 4;
        for (let S = 0; S < b; S++) {
            const A = -c / 2 + .3 + (S + .5) / b * (c - .6)
              , I = .25 + z0(S, u) * .35;
            e.push(ut(bt(new c0(.06,I,5).rotateX(Math.PI), u * (r - .05), At + .1 - I / 2, A + .1), "#dfeefa", lt.ICE + lt.NOSNOW, .5))
        }
    }
    e.push(ut(bt(new at(.22,.22,c + .1,t ? 10 : 6).rotateX(Math.PI / 2), 0, J0 + .32, .1), "#f4f7fb", lt.SNOW, .5)),
    e.push(ut(bt(Zt(St - .3, .1, Mt - .2, t, .04), 0, .05, 0), "#d6b467", lt.WOOD + lt.NOSNOW, .5, [1, 0, .3]));
    for (const [u,p,M] of [[-2.2, -.6, .15], [-1, -.9, -.1]]) {
        e.push(ut(bt(Zt(1.3, .62, .72, t, .12), u, .4, p, 0, M, 0), "#d9b96a", lt.WOOD + lt.NOSNOW, z0(u, p), [1, 0, 0]));
        for (const y of [-.35, .35])
            e.push(ut(bt(Zt(.05, .64, .74, 0), u + y, .4, p, 0, M, 0), "#8c6a3a", lt.CLOTH + lt.NOSNOW, .5))
    }
    o(bt(Zt(2.4, .5, .6, t, .05), 1.6, .45, -Mt / 2 + .45), "#7a5434", [1, 0, 0], .8),
    e.push(ut(bt(Zt(2.2, .12, .45, t, .05), 1.6, .72, -Mt / 2 + .45), "#d6b467", lt.WOOD + lt.NOSNOW, .3, [1, 0, 0]));
    const h = St / 2 - 1.1
      , l = At - .75
      , d = Mt / 2 + .05;
    e.push(ut(bt(new at(.03,.03,.4,4), h, At - .25, d), "#1d1a18", lt.METAL, .5)),
    e.push(ut(bt(new at(.2,.22,.4,t ? 8 : 6), h, l, d), "#ffcf7a", 7, .5)),
    e.push(ut(bt(new c0(.28,.2,t ? 8 : 6), h, l + .3, d), "#2a2522", lt.METAL, .4)),
    e.push(ut(bt(new at(.25,.25,.06,t ? 8 : 6), h, l - .22, d), "#2a2522", lt.METAL, .4)),
    e.push(ut(bt(new e0(.2,.05,5,t ? 12 : 8,Math.PI * 1.35).rotateZ(-Math.PI * .175), 0, At + .62, Mt / 2 + .02), "#C9A45C", lt.METAL, .3));
    const f = At + 1.25;
    e.push(ut(bt(new e0(.42,.13,t ? 6 : 4,t ? 18 : 10), 0, f, Mt / 2 + .05), "#2f5a40", lt.LEAF + lt.NOSNOW, .6));
    for (let u = 0; u < (t ? 7 : 4); u++) {
        const p = u / (t ? 7 : 4) * Math.PI * 2 + .4;
        e.push(ut(bt(new yt(.06,6,4), Math.cos(p) * .42, f + Math.sin(p) * .42, Mt / 2 + .17), "#b3121f", lt.GLAZE + lt.NOSNOW, .8))
    }
    for (const u of [-1, 1])
        e.push(ut(bt(new yt(.16,6,4).scale(1.4, .8, .5), u * .18, f - .42, Mt / 2 + .2, 0, 0, u * .4), "#8E1B24", lt.GLAZE + lt.NOSNOW, .6));
    const g = [...Array(t ? 9 : 6).keys()].map(u => new Q(-St / 2 + .4 + u / (t ? 8 : 5) * (St - .8),At - .24 - .12 * Math.sin(u / (t ? 8 : 5) * Math.PI * 4) ** 2,Mt / 2 + .22));
    return {
        parts: e,
        lantern: new Q(h,l,d),
        bulbs: g
    }
}
const se = 8
  , $t = {
    uLit: {
        value: new Float32Array(se)
    },
    uTime: {
        value: 0
    },
    uSnow: {
        value: .6
    }
}
  , Ws = `
varying vec3 vWN; varying vec3 vWP;
uniform float uSnow; uniform float uTime;
float vh(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.yzx + 33.33); return fract((p.x + p.y) * p.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(vh(vec3(i, 1.0)), vh(vec3(i + vec2(1, 0), 1.0)), f.x), mix(vh(vec3(i + vec2(0, 1), 1.0)), vh(vec3(i + vec2(1, 1), 1.0)), f.x), f.y); }
`
  , Xs = `
{
  vec4 wp = vec4(transformed, 1.0);
  vec3 wn = objectNormal;
  #ifdef USE_INSTANCING
    wp = instanceMatrix * wp;
    wn = mat3(instanceMatrix) * wn;
  #endif
  wp = modelMatrix * wp;
  vWP = wp.xyz;
  vWN = normalize(mat3(modelMatrix) * wn);
}`;
function T0(t, e=1, o=1, n=.62) {
    const s = {
        value: new Q(e,o,n)
    }
      , r = t.onBeforeCompile;
    t.onBeforeCompile = (i, c) => {
        r == null || r.call(t, i, c),
        i.uniforms.uSnow = $t.uSnow,
        i.uniforms.uSnowP = s,
        i.uniforms.uTime = $t.uTime,
        i.vertexShader = i.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vWN; varying vec3 vWP;`).replace("#include <project_vertex>", `#include <project_vertex>
${Xs}`),
        i.fragmentShader = i.fragmentShader.replace("#include <common>", `#include <common>
${Ws}
uniform vec3 uSnowP;`).replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>
float snowK = 0.0;
{
  float n = vnoise(vWP.xz * 1.7) * 0.6 + vnoise(vWP.xz * 6.0) * 0.4;
  snowK = smoothstep(uSnowP.z - uSnow * 0.12, uSnowP.z + 0.22 - uSnow * 0.12, normalize(vWN).y + (n - 0.5) * 0.35) * uSnowP.x;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.95, 0.99), snowK);
  roughnessFactor = mix(roughnessFactor, 0.62, snowK);
  metalnessFactor = mix(metalnessFactor, 0.0, snowK);
}`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
{vec3 cell=floor(vWP*9.),V=normalize(cameraPosition-vWP);
float facing=pow(max(dot(normalize(vWN+(vec3(vh(cell+1.3),vh(cell+2.7),vh(cell+5.1))-.5)*.9),normalize(V+vec3(0,1,0))),0.),24.);
totalEmissiveRadiance+=vec3(1,.97,.9)*step(.985,vh(cell))*facing*snowK*2.5*uSnowP.y;}`)
    }
    ;
    const a = t.customProgramCacheKey.bind(t);
    return t.customProgramCacheKey = () => a() + "|snow",
    t
}
function de(t, e, o) {
    const n = {
        value: new rt(e,o)
    }
      , s = t.onBeforeCompile;
    t.onBeforeCompile = (a, i) => {
        s == null || s.call(t, a, i),
        a.uniforms.uCells = n,
        a.vertexShader = a.vertexShader.replace("#include <common>", `#include <common>
attribute vec2 aCell; uniform vec2 uCells;`).replace("#include <uv_vertex>", `#include <uv_vertex>
#ifdef USE_MAP
vMapUv = (uv + vec2(aCell.x, uCells.y - 1.0 - aCell.y)) / uCells;
#endif`)
    }
    ;
    const r = t.customProgramCacheKey.bind(t);
    return t.customProgramCacheKey = () => r() + "|cells",
    t
}
function Ys(t) {
    const e = new he({
        map: Ct.white,
        color: "#ffffff",
        toneMapped: !0
    });
    e.color.set("#ffb15a"),
    t.tex("window_atlas", {
        srgb: !0
    }).then(s => {
        s && (s.wrapS = s.wrapT = R0,
        e.map = s,
        e.color.set("#ffffff"))
    }
    ),
    de(e, 4, 2);
    const o = e.onBeforeCompile;
    e.onBeforeCompile = (s, r) => {
        o == null || o.call(e, s, r),
        s.uniforms.uLit = $t.uLit,
        s.uniforms.uTime = $t.uTime,
        s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aArea;
varying float vLit;
uniform float uLit[8];
uniform float uTime;`).replace("#include <begin_vertex>", `#include <begin_vertex>
{
  int a = int(aArea + 0.5);
  float l = 0.0;
  for (int i = 0; i < 8; i++) if (i == a) l = uLit[i];
  float seed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5);
  vLit = l * (0.93 + 0.07 * sin(uTime * (1.5 + seed * 2.0) + seed * 40.0));
}`),
        s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vLit;`).replace("#include <map_fragment>", `#include <map_fragment>
diffuseColor.rgb *= mix(vec3(0.05, 0.06, 0.09), vec3(2.6), vLit);`)
    }
    ;
    const n = e.customProgramCacheKey.bind(e);
    return e.customProgramCacheKey = () => n() + "|window",
    e
}
function Uo(t, e, o, n=.34, s=1) {
    const r = T0(new Ft({
        map: Ct.white,
        color: o,
        roughness: n,
        metalness: 0,
        envMapIntensity: .85
    }), s);
    return t.tex(e, {
        srgb: !0
    }).then(a => {
        a && (a.wrapS = a.wrapT = R0,
        r.map = a,
        r.color.set("#ffffff"))
    }
    ),
    r
}
const Oe = 10
  , ho = {
    uLamp: {
        value: Array.from({
            length: Oe
        }, () => new Jo(0,-1e4,0,0))
    },
    uLampR: {
        value: 4.2
    }
}
  , Hs = `
uniform vec4 uLamp[${Oe}];uniform float uLampR;
float lampPools(vec3 wp){float g=0.;for(int i=0;i<${Oe};i++){vec4 L=uLamp[i];vec2 d=wp.xz-L.xz;float k=max(0.,1.-dot(d,d)/(uLampR*uLampR));g+=L.w*k*k*(1.-smoothstep(.8,2.4,wp.y-L.y));}return g;}`;
function hn(t, e) {
    t.uniforms.uLamp = ho.uLamp,
    t.uniforms.uLampR = ho.uLampR,
    t.uniforms.uPoolK = e,
    t.vertexShader = t.vertexShader.replace("#include <common>", `#include <common>
${Hs}
varying float vPool;`).replace("#include <fog_vertex>", `#include <fog_vertex>
vPool=lampPools(vWP);`),
    t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
varying float vPool;uniform float uPoolK;`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
{float lampK=vPool*uPoolK;diffuseColor.rgb*=mix(vec3(1),vec3(1,.78,.52),min(lampK,1.));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1,.62,.3)*lampK*.55;}`)
}
function jo(t, e) {
    const o = new Ft({
        map: Ct.white,
        normalMap: Ct.normal,
        roughnessMap: Ct.orm,
        color: "#f2f5fb",
        roughness: 1,
        emissive: "#2a3446",
        emissiveIntensity: .35,
        envMapIntensity: .6
    })
      , n = [e, e];
    M0(o, "map", t.tex("snow_albedo", {
        srgb: !0
    }), n),
    M0(o, "normalMap", t.tex("snow_normal"), n),
    M0(o, "roughnessMap", t.tex("snow_orm"), n),
    t.tex("snow_albedo", {
        srgb: !0
    }).then(i => i && o.color.set("#ffffff")),
    o.normalScale.set(.75, .75),
    T0(o, 1, 1.4);
    const s = {
        value: .55
    }
      , r = o.onBeforeCompile;
    o.onBeforeCompile = (i, c) => {
        r.call(o, i, c),
        hn(i, s),
        i.fragmentShader = i.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>
{float g1=vnoise(vWP.xz*.9),g2=vnoise(vWP.xz*4.5+3.1),rip=sin(dot(vWP.xz,vec2(.83,.55))*4.6+g1*7.)*.5+.5;
diffuseColor.rgb*=.95+.06*g2-.035*rip*smoothstep(.75,.95,normalize(vWN).y);
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.92,1),(1.-g1)*.4);}`)
    }
    ;
    const a = o.customProgramCacheKey.bind(o);
    return o.customProgramCacheKey = () => a() + "|snowdetail",
    o
}
function eo(t, e, o) {
    const n = new Ft({
        map: Ct.white,
        normalMap: Ct.normal,
        roughnessMap: Ct.orm,
        color: "#9aa0a6",
        roughness: 1,
        metalness: 0,
        envMapIntensity: .7
    });
    M0(n, "map", t.tex(`${e}_albedo`, {
        srgb: !0
    }), o.repeat),
    M0(n, "normalMap", t.tex(`${e}_normal`), o.repeat),
    M0(n, "roughnessMap", t.tex(`${e}_orm`), o.repeat),
    t.tex(`${e}_albedo`, {
        srgb: !0
    }).then(c => c && n.color.set(o.color)),
    n.normalScale.set(o.normal, o.normal),
    T0(n, o.snow, o.glint ?? .8, o.line ?? .62);
    const s = {
        value: o.pool ?? .8
    }
      , r = {
        value: o.mottle ?? .18
    }
      , a = n.onBeforeCompile;
    n.onBeforeCompile = (c, h) => {
        a.call(n, c, h),
        hn(c, s),
        c.uniforms.uMottle = r,
        c.fragmentShader = c.fragmentShader.replace("#include <common>", `#include <common>
uniform float uMottle;`).replace("#include <map_fragment>", `#include <map_fragment>
diffuseColor.rgb*=1.-uMottle*.5+uMottle*vnoise(vWP.xz*.45+7.3);`)
    }
    ;
    const i = n.customProgramCacheKey.bind(n);
    return n.customProgramCacheKey = () => i() + "|street",
    n
}
function Zs(t, e, o, n, s) {
    const r = new Fn({
        map: Ct.white,
        normalMap: Ct.normal,
        color: "#e2f1fb",
        roughness: .07,
        metalness: 0,
        transparent: !0,
        opacity: .42,
        envMapIntensity: 1.5,
        clearcoat: e ? 1 : 0,
        clearcoatRoughness: .04
    });
    M0(r, "map", t.tex("ice_albedo", {
        srgb: !0
    }), [1.5, 1.5]),
    M0(r, "normalMap", t.tex("ice_normal"), [1.5, 1.5]),
    r.normalScale.set(.3, .3);
    const a = {
        value: new Jo(o.x,o.z,n,s)
    };
    return r.onBeforeCompile = i => {
        i.uniforms.uPond = a,
        i.vertexShader = i.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vIceP;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vIceP=(modelMatrix*vec4(transformed,1.)).xyz;`),
        i.fragmentShader = i.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vIceP;uniform vec4 uPond;
vec2 iceH(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float iceN(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(iceH(i).x,iceH(i+vec2(1,0)).x,f.x),mix(iceH(i+vec2(0,1)).x,iceH(i+vec2(1,1)).x,f.x),f.y);}
float iceC(vec2 p){vec2 n=floor(p),f=fract(p),mg,mr,g,r;float md=8.;
for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){g=vec2(i,j);r=g+iceH(n+g)-f;if(dot(r,r)<md){md=dot(r,r);mr=r;mg=g;}}
md=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){g=mg+vec2(i,j);r=g+iceH(n+g)-f;if(dot(mr-r,mr-r)>1e-5)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}
return md;}`).replace("#include <map_fragment>", `#include <map_fragment>
float iceRim,iceCr,iceBub;{
vec2 p=vIceP.xz-uPond.xy;iceRim=smoothstep(.55,.98,length(p/uPond.zw));float px=length(fwidth(p));
vec2 w=vec2(iceN(p*.5+1.3),iceN(p*.5+7.1))-.5;
iceCr=(1.-smoothstep(0.,max(px*.35,.008),iceC(p*.32+w*.3+3.7)))*smoothstep(.38,.72,iceN(p*.2+4.))*(.5+.5*iceRim);
vec2 bh=iceH(floor(p*2.2)+5.);float br=.06+.1*bh.y,bd=length(fract(p*2.2)-.5-(bh-.5)*.5);
iceBub=step(.82,bh.x)*(1.-smoothstep(br-.05,br,bd))*(.4+.6*smoothstep(br-.1,br,bd));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.97,1),clamp(iceRim*.55+iceCr*.6+iceBub*.6,0.,1.));
diffuseColor.a=clamp(mix(opacity*.62,.86,iceRim*iceRim)+iceCr*.32+iceBub*.35,0.,.95);}`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.55,max(iceRim*.7,iceCr));`)
    }
    ,
    r.customProgramCacheKey = () => "pond-ice",
    r
}
function Us(t) {
    $t.uTime.value = t
}
function js(t) {
    let e = t >>> 0;
    return () => (e = e * 1664525 + 1013904223 >>> 0) / 4294967296
}
const P0 = new Gt("#f3f6fb");
function Ds(t) {
    const e = []
      , o = [[.44, .36, .12, 11], [.37, .32, .3, 10], [.3, .29, .47, 9], [.22, .26, .63, 8], [.14, .24, .78, 7]]
      , n = 3
      , s = 3
      , r = 2
      , a = new Gt("#1c3f2b")
      , i = new Gt("#3f7a55")
      , c = new Gt("#163323")
      , h = new Gt;
    o.forEach( ([g,u,p,M], y) => {
        const b = M * n
          , S = y * .7
          , A = (k, x, E) => {
            const _ = .5 + .5 * Math.cos((k + S) * M)
              , Y = Math.max(0, 1 - x * 1.8)
              , nt = g * (1 - x) * (1 + .16 * _ * Y - .1 * (1 - _) * Y)
              , J = p + u * x - u * .26 * (1 - _) * Y * Y + u * .05 * _ * Y;
            return {
                x: Math.cos(k) * (nt + E),
                y: J + E * .6,
                z: Math.sin(k) * (nt + E),
                wave: _
            }
        }
          , I = []
          , N = []
          , z = []
          , P = (k, x, E) => {
            const _ = I.length / 3;
            for (const st of k)
                for (let pt = 0; pt < b; pt++) {
                    const zt = pt / b * Math.PI * 2
                      , Wt = .5 + .5 * Math.cos((zt + S) * M)
                      , s0 = A(zt, st, x(st, Wt));
                    I.push(s0.x, s0.y, s0.z);
                    const m0 = E(st, s0.wave);
                    N.push(m0.r, m0.g, m0.b)
                }
            for (let st = 0; st < k.length - 1; st++)
                for (let pt = 0; pt < b; pt++) {
                    const zt = _ + st * b + pt
                      , Wt = _ + st * b + (pt + 1) % b;
                    z.push(zt, Wt, Wt + b, zt, Wt + b, zt + b)
                }
            const Y = I.length / 3
              , nt = A(0, 1, x(1, 1));
            I.push(0, nt.y, 0);
            const J = E(1, 1);
            N.push(J.r, J.g, J.b);
            const ht = _ + (k.length - 1) * b;
            for (let st = 0; st < b; st++)
                z.push(ht + st, ht + (st + 1) % b, Y)
        }
          , O = Array.from({
            length: s
        }, (k, x) => x / s * .92);
        P(O, () => 0, (k, x) => h.copy(c).lerp(a, .4 + .6 * x).lerp(i, Math.min(1, k * .75 + y * .1 + .08 * x)).clone());
        const T = k => .56 - .3 * k + .05 * Math.sin(y * 3.1)
          , C = I.length / 3;
        for (let k = 0; k <= r; k++)
            for (let x = 0; x < b; x++) {
                const E = x / b * Math.PI * 2
                  , _ = .5 + .5 * Math.cos((E + S) * M)
                  , Y = T(_)
                  , nt = Y + (.94 - Y) * (k / r)
                  , J = k === 0 ? -.004 : .016 + .01 * _
                  , ht = A(E, nt, J);
                I.push(ht.x, ht.y, ht.z);
                const st = h.copy(P0).multiplyScalar(k === 0 ? .94 : 1);
                N.push(st.r, st.g, st.b)
            }
        for (let k = 0; k < r; k++)
            for (let x = 0; x < b; x++) {
                const E = C + k * b + x
                  , _ = C + k * b + (x + 1) % b;
                z.push(E, _, _ + b, E, _ + b, E + b)
            }
        const B = I.length / 3;
        I.push(0, p + u * .99 + .012, 0),
        N.push(P0.r, P0.g, P0.b);
        const K = C + r * b;
        for (let k = 0; k < b; k++)
            z.push(K + k, K + (k + 1) % b, B);
        const V = new Rt;
        V.setAttribute("position", new wt(I,3)),
        V.setAttribute("color", new wt(N,3)),
        V.setIndex(z.map( (k, x) => x % 3 === 1 ? z[x + 1] : x % 3 === 2 ? z[x - 1] : k)),
        V.computeVertexNormals(),
        e.push(V.toNonIndexed())
    }
    );
    const l = new at(.035,.05,.2,t === 0 ? 5 : 7,1,!0).translate(0, .1, 0).toNonIndexed()
      , d = new Gt("#4a3020");
    l.setAttribute("color", new wt(Array.from({
        length: l.attributes.position.count
    }, () => [d.r, d.g, d.b]).flat(),3)),
    e.push(l);
    const f = new yt(.4,t === 0 ? 10 : 16,t === 0 ? 3 : 5,0,Math.PI * 2,0,Math.PI / 2).toNonIndexed();
    return f.scale(1, .3, 1),
    f.setAttribute("color", new wt(Array.from({
        length: f.attributes.position.count
    }, () => [P0.r, P0.g, P0.b]).flat(),3)),
    e.push(f),
    qt(e.map(g => {
        for (const u of Object.keys(g.attributes))
            ["position", "normal", "color"].includes(u) || g.deleteAttribute(u);
        return g
    }
    ))
}
function $s(t, e=2) {
    const o = T0(new Ft({
        vertexColors: !0,
        roughness: .42,
        envMapIntensity: .8,
        side: ie
    }), .32, 1, .8)
      , n = o.onBeforeCompile;
    o.onBeforeCompile = (i, c) => {
        n.call(o, i, c),
        i.vertexShader = i.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vPineL;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vPineL = position;`),
        i.fragmentShader = i.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vPineL;`).replace("#include <color_fragment>", `#include <color_fragment>
{
  vec3 q = vPineL;
  float tuft = vnoise(vec2(q.x * 46.0 + q.z * 29.0, q.y * 9.0)) * vnoise(vec2(q.z * 46.0 - q.x * 23.0, q.y * 9.0 + 5.0));
  float fine = vnoise(vec2(q.x * 130.0 - q.z * 70.0, q.y * 30.0 + q.z * 40.0));
  float isSnow = smoothstep(0.72, 0.85, min(vColor.r, min(vColor.g, vColor.b)));
  diffuseColor.rgb *= mix(0.74 + 0.55 * tuft + 0.14 * fine, 0.95 + 0.08 * fine, isSnow);
}`)
    }
    ;
    const s = o.customProgramCacheKey.bind(o);
    o.customProgramCacheKey = () => s() + "|needles";
    const r = new b0(Ds(e),o,t.length)
      , a = new uo;
    return t.forEach( (i, c) => {
        a.position.set(i.x, i.y ?? 0, i.z),
        a.rotation.set(Math.sin(c * 2.3) * .035, i.ry ?? c * 1.7, Math.cos(c * 1.9) * .035);
        const h = i.w ?? .9 + .1 * Math.abs(Math.sin(c * 3.7));
        a.scale.set(i.h * h, i.h, i.h * h),
        a.updateMatrix(),
        r.setMatrixAt(c, a.matrix)
    }
    ),
    r.castShadow = r.receiveShadow = !0,
    r
}
function qs(t, e=.25) {
    const o = []
      , n = [];
    for (let i = 0; i < 10; i++) {
        const c = Math.PI / 2 + i * Math.PI / 5
          , h = i % 2 ? t * .44 : t;
        n.push(new Q(Math.cos(c) * h,Math.sin(c) * h,0))
    }
    const s = new Q(0,0,e)
      , r = new Q(0,0,-e);
    for (let i = 0; i < 10; i++) {
        const c = n[i]
          , h = n[(i + 1) % 10];
        o.push(s.x, s.y, s.z, c.x, c.y, c.z, h.x, h.y, h.z),
        o.push(r.x, r.y, r.z, h.x, h.y, h.z, c.x, c.y, c.z)
    }
    const a = new Rt;
    return a.setAttribute("position", new wt(o,3)),
    a.computeVertexNormals(),
    a
}
function Qs(t, e, o, n, s) {
    const r = []
      , i = Math.round(o * 5 * [6, 8, 10][n]);
    for (let u = 0; u <= i; u++) {
        const p = u / i
          , M = t * (.86 - .74 * p)
          , y = -p * o * Math.PI * 2 + s
          , b = p * o * 5 % 1
          , S = Math.sin(b * Math.PI) ** 1.5 * (.5 + .5 * p)
          , A = e * (1 - M / t) * 1.12 + .25;
        r.push(new Q(Math.cos(y) * (A + .12 * S),M - S,Math.sin(y) * (A + .12 * S)))
    }
    const c = new ge(r)
      , h = i * 2
      , l = [3, 4, 4][n]
      , d = new po(c,h,.15,l)
      , f = d.attributes.position
      , g = new Q;
    for (let u = 0; u < f.count; u++) {
        const p = Math.floor(u / (l + 1));
        p % 2 !== 0 && (c.getPointAt(p / h, g),
        f.setXYZ(u, g.x + (f.getX(u) - g.x) * .55, g.y + (f.getY(u) - g.y) * .55, g.z + (f.getZ(u) - g.z) * .55))
    }
    return d.computeVertexNormals(),
    ut(d, "#d9b465", lt.METAL, .3, [0, 1, 0])
}
function Js(t, e) {
    const o = [16, 28, 36][e]
      , n = 9
      , s = [[.05, .32], [t * .3, .3], [t * .7, .2], [t, .08], [t * 1.02, 0]]
      , r = new U0(s.map( ([h,l]) => new rt(h,l)),o)
      , a = r.attributes.position;
    for (let h = 0; h < a.count; h++) {
        const l = a.getX(h)
          , d = a.getZ(h)
          , f = Math.hypot(l, d) / t
          , g = Math.atan2(l, d)
          , u = Math.sin(g * n) * .09 * f;
        a.setXYZ(h, l * (1 + u * .3), a.getY(h) + u * .6, d * (1 + u * .3))
    }
    r.computeVertexNormals();
    const i = new e0(t * 1,.06,3,o).rotateX(Math.PI / 2).translate(0, .06, 0)
      , c = i.attributes.position;
    for (let h = 0; h < c.count; h++) {
        const l = Math.atan2(c.getX(h), c.getZ(h));
        c.setY(h, c.getY(h) + Math.sin(l * n) * .09 * .6)
    }
    return i.computeVertexNormals(),
    [ut(r, "#8e1b24", lt.CLOTH + lt.NOSNOW, .6), ut(i, "#c9a45c", lt.METAL, .2)]
}
function ta(t, e, o, n) {
    const s = n.detail ?? 2
      , r = new I0
      , a = js(n.seed)
      , i = new Nt(new c0(o * .78,e * .94,16,1),new Ft({
        color: "#2a4a32",
        roughness: .9
    }));
    i.position.y = e * .47 + e * .04,
    r.add(i);
    const c = new Nt(new at(o * .08,o * .11,e * .12,10),new Ft({
        color: "#4a2e1c",
        roughness: .8
    }));
    c.position.y = e * .06,
    r.add(c);
    const h = T0(de(new Ft({
        map: Ct.white,
        color: "#2e5b3c",
        alphaTest: .45,
        side: ie,
        roughness: .75
    }), 4, 2), .35, .6, .9);
    t.tex("garland_atlas", {
        srgb: !0
    }).then(x => {
        x && (h.map = x,
        h.color.set("#ffffff"))
    }
    );
    const l = new a0(1,.5);
    l.translate(.5, 0, 0),
    l.rotateX(-Math.PI / 2);
    const d = []
      , f = Math.round(e / 1.1)
      , g = new uo;
    for (let x = 0; x < f; x++) {
        const E = x / f
          , _ = e * (.1 + E * .86)
          , Y = o * (1 - E) * .98 + .15
          , nt = Math.max(4, Math.round(Y * 4.2));
        for (let J = 0; J < nt; J++) {
            const ht = J / nt * Math.PI * 2 + x * .7 + a() * .3
              , st = Y * (1.05 + a() * .25) + .6;
            g.position.set(Math.cos(ht) * Y * .25, _ + a() * .4, Math.sin(ht) * Y * .25),
            g.rotation.set(0, -ht, 0, "YXZ"),
            g.rotateZ(-.45 - a() * .25),
            g.rotateX((a() - .5) * .8),
            g.scale.set(st, 1, st * .9),
            g.updateMatrix(),
            d.push({
                m: g.matrix.clone(),
                cell: [0, 0, 1, 4, 6][Math.floor(a() * 5)]
            })
        }
    }
    const u = new b0(l,h,d.length)
      , p = new Float32Array(d.length * 2);
    d.forEach( (x, E) => {
        u.setMatrixAt(E, x.m),
        p[E * 2] = x.cell % 4,
        p[E * 2 + 1] = Math.floor(x.cell / 4)
    }
    ),
    l.setAttribute("aCell", new ro(p,2)),
    u.castShadow = !0,
    u.receiveShadow = !0,
    r.add(u);
    const M = n.bigOrnaments ?? 0
      , y = M || Math.round(e * 1.6)
      , b = new Ft({
        color: "#ffffff",
        metalness: .7,
        roughness: .14,
        envMapIntensity: 1.5,
        emissive: "#ffb060",
        emissiveIntensity: 0
    })
      , S = {
        uOn: {
            value: new Float32Array(Math.max(1, M))
        }
    };
    M && (b.onBeforeCompile = x => {
        x.uniforms.uOn = S.uOn,
        x.vertexShader = x.vertexShader.replace("#include <common>", `#include <common>
varying float vIdx;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vIdx = float(gl_InstanceID);`),
        x.fragmentShader = x.fragmentShader.replace("#include <common>", `#include <common>
varying float vIdx;
uniform float uOn[${M}];`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
{ float on = 0.0; for (int i = 0; i < ${M}; i++) if (abs(float(i) - vIdx) < 0.5) on = uOn[i]; totalEmissiveRadiance += diffuseColor.rgb * on * 2.4; }`)
    }
    ,
    b.customProgramCacheKey = () => `bauble-big-${M}`);
    const [A,I] = M ? [[12, 9], [16, 12], [18, 14]][s] : [[8, 6], [11, 8], [13, 9]][s]
      , N = new yt(M ? .7 : .38,A,I)
      , z = new b0(N,b,y)
      , P = ["#a3121f", "#d4a94e", "#a3121f", "#e8e2d4", "#1f5c3d"];
    for (let x = 0; x < y; x++) {
        const E = M ? .15 + x / M * .72 : a() * .85
          , _ = M ? x * 2.4 : a() * Math.PI * 2
          , Y = o * (1 - E) * .92 + .3;
        g.position.set(Math.cos(_) * Y, e * (.1 + E * .86) - .3, Math.sin(_) * Y),
        g.rotation.set(0, 0, 0),
        g.scale.setScalar(M ? 1 : .7 + a() * .6),
        g.updateMatrix(),
        z.setMatrixAt(x, g.matrix),
        z.setColorAt(x, new Gt(P[x % P.length]))
    }
    z.castShadow = !0,
    r.add(z);
    const O = Math.round(e * 4)
      , T = {
        uCascade: {
            value: 0
        },
        uTime: $t.uTime,
        uH: {
            value: e
        }
    }
      , C = new he({
        color: "#ffc27a"
    });
    C.onBeforeCompile = x => {
        x.uniforms.uCascade = T.uCascade,
        x.uniforms.uTime = T.uTime,
        x.uniforms.uH = T.uH,
        x.vertexShader = x.vertexShader.replace("#include <common>", `#include <common>
uniform float uCascade; uniform float uTime; uniform float uH; varying float vOn;`).replace("#include <begin_vertex>", `#include <begin_vertex>
{ float hh = instanceMatrix[3].y / uH; float tw = 0.75 + 0.25 * sin(uTime * 3.0 + instanceMatrix[3].x * 9.0 + instanceMatrix[3].z * 5.0); vOn = smoothstep(hh - 0.04, hh + 0.02, uCascade) * tw; }`),
        x.fragmentShader = x.fragmentShader.replace("#include <common>", `#include <common>
varying float vOn;`).replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb *= mix(0.12, 5.0, vOn);`)
    }
    ,
    C.customProgramCacheKey = () => "cascade-bulb";
    const B = new b0(s === 0 ? new we(.17) : new Fe(.16,0),C,O);
    for (let x = 0; x < O; x++) {
        const E = x / O
          , _ = E * Math.PI * 2 * (e / 3) + a() * .3
          , Y = o * (1 - E * .98) * .95 + .35;
        g.position.set(Math.cos(_) * Y, e * (.1 + E * .86), Math.sin(_) * Y),
        g.scale.setScalar(1),
        g.updateMatrix(),
        B.setMatrixAt(x, g.matrix)
    }
    r.add(B);
    const K = [Qs(e, o, M ? 2 : 3, s, n.seed), ...Js(o * .62, s)];
    let V = null
      , k = null;
    return k = new Ft({
        color: "#e8c46a",
        metalness: 1,
        roughness: .22,
        emissive: "#ffcf6a",
        emissiveIntensity: 0,
        envMapIntensity: 1.4
    }),
    V = new Nt(qs(e * .075, e * .022),k),
    V.position.y = e + e * .02,
    V.castShadow = !0,
    r.add(V),
    {
        root: r,
        star: V,
        starMat: k,
        height: e,
        parts: K,
        setCascade(x) {
            T.uCascade.value = x
        },
        setLit(x) {
            for (let E = 0; E < M; E++)
                S.uOn.value[E] = E < x ? 1 : 0
        },
        update() {}
    }
}
const ea = `
varying vec3 vWP; varying vec3 vWN; varying float vT;
uniform float uLen;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vWN = normalize(mat3(modelMatrix) * normal);
  vT = 0.5 - position.y / uLen; // along the cone's own axis: 0 at the lamp, 1 where it lands (linear: exact per pixel)
  gl_Position = projectionMatrix * viewMatrix * wp;
}`
  , oa = `
varying vec3 vWP; varying vec3 vWN; varying float vT;
uniform float uOpacity; uniform vec3 uColor;
void main(){
  vec3 v = normalize(cameraPosition - vWP);
  float face = abs(dot(normalize(vWN), v));
  float t = clamp(vT, 0.0, 1.0);
  float a = uOpacity * pow(face, 2.2) * smoothstep(0.0, 0.12, t) * (1.0 - 0.6 * t) * (1.0 - smoothstep(0.82, 1.0, t));
  gl_FragColor = vec4(uColor * a, 1.0);
}`;
function na(t, e, o, n, s, r=48) {
    const a = {
        uOpacity: {
            value: s
        },
        uColor: {
            value: new Gt(n)
        },
        uLen: {
            value: t.distanceTo(e)
        }
    }
      , i = new at(Math.max(.3, o * .06),o,a.uLen.value,r,8,!0)
      , c = new Nt(i,new Ln({
        uniforms: a,
        vertexShader: ea,
        fragmentShader: oa,
        transparent: !0,
        depthWrite: !1,
        blending: mo,
        side: Gn
    }));
    return c.position.copy(t).add(e).multiplyScalar(.5),
    c.quaternion.setFromUnitVectors(new Q(0,1,0), t.clone().sub(e).normalize()),
    c.frustumCulled = !1,
    {
        mesh: c,
        u: a
    }
}
const et = (t, e, o) => new Q(t,e,o)
  , ue = et(0, 1, 0);
function Be(t) {
    let e = t >>> 0;
    return () => (e = e * 1664525 + 1013904223 >>> 0) / 4294967296
}
function sa(t, e=720) {
    const o = t.getSpacedPoints(e).map(h => et(h.x, 0, h.z))
      , n = o.map( (h, l) => {
        const d = o[Math.max(0, l - 1)]
          , f = o[Math.min(o.length - 1, l + 1)]
          , g = new rt(f.x - d.x,f.z - d.z).normalize();
        return new rt(-g.y,g.x)
    }
    )
      , s = 4
      , r = new Map
      , a = (h, l) => (h + 64) * 512 + (l + 64);
    o.forEach( (h, l) => {
        const d = a(Math.floor(h.x / s), Math.floor(h.z / s));
        let f = r.get(d);
        f || r.set(d, f = []),
        f.push(l)
    }
    );
    const i = (h, l) => {
        let d = 99
          , f = -1;
        const g = Math.floor(h / s)
          , u = Math.floor(l / s);
        for (let p = -1; p <= 1; p++)
            for (let M = -1; M <= 1; M++)
                for (const y of r.get(a(g + p, u + M)) ?? []) {
                    const b = Math.hypot(o[y].x - h, o[y].z - l);
                    b < d && (d = b,
                    f = y)
                }
        return f
    }
    ;
    return {
        pts: o,
        nrm: n,
        dist: (h, l) => {
            const d = i(h, l);
            return d < 0 ? 99 : Math.hypot(o[d].x - h, o[d].z - l)
        }
        ,
        nearest: i
    }
}
function fn(t, e, o=0, n=0) {
    const s = t.attributes.position
      , r = new Float32Array(s.count * 2)
      , a = et(0, 0, 0)
      , i = et(0, 0, 0)
      , c = et(0, 0, 0)
      , h = et(0, 0, 0);
    for (let l = 0; l < s.count; l += 3) {
        a.fromBufferAttribute(s, l),
        i.fromBufferAttribute(s, l + 1),
        c.fromBufferAttribute(s, l + 2),
        h.subVectors(c, i).cross(a.clone().sub(i)).normalize();
        const d = Math.abs(h.x)
          , f = Math.abs(h.y)
          , g = Math.abs(h.z);
        for (let u = 0; u < 3; u++) {
            const p = u === 0 ? a : u === 1 ? i : c
              , [M,y] = f >= d && f >= g ? [p.x + o, p.z + n] : d >= g ? [p.z + n, p.y] : [p.x + o, p.y];
            r[(l + u) * 2] = M / e,
            r[(l + u) * 2 + 1] = y / e
        }
    }
    return t.setAttribute("uv", new Lt(r,2)),
    t
}
const Ot = {
    w: .42,
    top: .7,
    foot: .16,
    over: .06
}
  , pn = 6;
function aa(t, e, o, n) {
    const s = t / 2
      , r = o / 2
      , a = n
      , i = [];
    for (const d of [-1, 1])
        for (const f of [-1, 1])
            i.push(et(d * s, 0, f * r)),
            a > 0 ? i.push(et(d * s, e - a, f * r), et(d * (s - a), e, f * (r - a))) : i.push(et(d * s, e, f * r));
    const c = new tn(i)
      , h = c.attributes.normal;
    c.setIndex([...Array(h.count).keys()].filter(d => h.getY(d) > -.9));
    const l = c.toNonIndexed();
    return c.dispose(),
    l
}
function ra(t, e, o, n, s=11) {
    const r = Be(s)
      , a = n === "low"
      , i = r0 / 2 - Ot.over + Ot.w / 2
      , c = Et.inner - .35
      , h = (P, O) => Math.max(Math.abs(P), Math.abs(O)) > c
      , l = (P, O, T) => t.dist(P, O) < r0 / 2 + T
      , d = (P, O, T) => e.some(C => Math.hypot(C.x - P, C.z - O) < C.r + T)
      , f = []
      , g = []
      , u = (P, O, T, C, B) => {
        const K = Ot.top - Ot.foot + (r() - .5) * .07
          , V = aa(B, K, Ot.w * (.94 + r() * .1), a ? 0 : .055)
          , k = new ft().compose(et(P, Ot.foot, O), new Qt().setFromAxisAngle(ue, Math.atan2(-C, T) + (r() - .5) * .05), et(1, 1, 1));
        V.applyMatrix4(k),
        f.push(fn(V, pn))
    }
      , p = () => a ? 1.5 + r() * .5 : .8 + r() * .45
      , M = .05;
    for (const P of [1, -1]) {
        const O = t.pts.map( (k, x) => et(k.x + t.nrm[x].x * i * P, 0, k.z + t.nrm[x].y * i * P))
          , T = [0];
        for (let k = 1; k < O.length; k++)
            T.push(T[k - 1] + O[k].distanceTo(O[k - 1]));
        const C = k => {
            let x = 0
              , E = T.length - 1;
            for (; E - x > 1; ) {
                const Y = x + E >> 1;
                T[Y] < k ? x = Y : E = Y
            }
            const _ = (k - T[x]) / Math.max(1e-6, T[E] - T[x]);
            return {
                p: O[x].clone().lerp(O[E], _),
                i: _ < .5 ? x : E
            }
        }
        ;
        let B = []
          , K = -1;
        const V = () => {
            B.length > 1 && g.push(B),
            B = []
        }
        ;
        for (let k = 0; k < T[T.length - 1]; ) {
            const x = p()
              , E = C(k)
              , _ = C(Math.min(T[T.length - 1], k + x))
              , Y = C(k + x / 2);
            if ([E, Y, _].every( ({p: J}) => !h(J.x, J.z) && !l(J.x, J.z, i - r0 / 2 - .13) && !d(J.x, J.z, Ot.w * .5)) && _.p.distanceTo(E.p) > x * .6) {
                u((E.p.x + _.p.x) / 2, (E.p.z + _.p.z) / 2, _.p.x - E.p.x, _.p.z - E.p.z, _.p.distanceTo(E.p) - M);
                for (let J = E.i; J <= _.i; J += a ? 6 : 2)
                    B.length && J <= K || (B.push({
                        x: O[J].x,
                        z: O[J].z,
                        nx: t.nrm[J].x * P,
                        nz: t.nrm[J].y * P
                    }),
                    K = J)
            } else
                V();
            k += x
        }
        V()
    }
    for (const P of e) {
        const O = P.r - Ot.over + Ot.w / 2
          , T = Math.max(8, Math.round(Math.PI * 2 * O / (a ? 1.4 : .85)))
          , C = k => {
            const x = k / T * Math.PI * 2;
            return {
                x: P.x + Math.cos(x) * O,
                z: P.z + Math.sin(x) * O,
                nx: Math.cos(x),
                nz: Math.sin(x)
            }
        }
          , B = k => [k, k + .5, k + 1].map(C).every(x => !h(x.x, x.z) && !l(x.x, x.z, Ot.w * .5 + .08) && !e.some(E => E !== P && Math.hypot(E.x - x.x, E.z - x.z) < E.r + Ot.w * .5))
          , K = [...Array(T).keys()].find(k => !B(k)) ?? 0;
        let V = [];
        for (let k = K; k <= K + T; k++)
            if (k < K + T && B(k)) {
                const x = C(k)
                  , E = C(k + 1)
                  , _ = C(k + .5);
                u(_.x, _.z, E.x - x.x, E.z - x.z, Math.hypot(E.x - x.x, E.z - x.z) - M),
                V.push(x, _)
            } else
                V.length && (V.push(C(k)),
                g.push(V),
                V = [])
    }
    const y = []
      , b = []
      , S = (P, O) => Math.sin(P * 1.7 + O * .6) * .5 + Math.sin(P * .5 - O * 2.3) * .5
      , A = Ot.w / 2 - .05;
    for (const P of g) {
        const O = y.length / 3;
        let T = 0;
        for (const B of P) {
            const K = 1 + .25 * S(B.x, B.z)
              , V = .85 * K
              , k = [[A, Ot.top - .12 - .06 * (1 - K)], [A + .3 * K, .5 + .06 * K], [A + V, -1]];
            for (const [x,E] of k) {
                const _ = B.x + B.nx * x
                  , Y = B.z + B.nz * x
                  , nt = t.dist(_, Y) < r0 / 2 + .05 || d(_, Y, .05);
                y.push(_, nt ? .3 : E < 0 ? o(_, Y) - .05 : Math.max(E, o(_, Y) + .04), Y)
            }
            T++
        }
        const C = P[0].nz * (P[1].x - P[0].x) - P[0].nx * (P[1].z - P[0].z) < 0;
        for (let B = 0; B < T - 1; B++)
            for (let K = 0; K < 2; K++) {
                const V = O + B * 3 + K
                  , k = V + 3;
                C ? b.push(V, k, V + 1, V + 1, k, k + 1) : b.push(V, V + 1, k, V + 1, k + 1, k)
            }
    }
    const I = new Rt;
    I.setAttribute("position", new wt(y,3)),
    I.setIndex(b),
    I.computeVertexNormals();
    const N = new Float32Array(y.length / 3 * 2);
    for (let P = 0; P < y.length / 3; P++)
        N[P * 2] = (y[P * 3] + g0) / (2 * g0),
        N[P * 2 + 1] = (g0 - y[P * 3 + 2]) / (2 * g0);
    I.setAttribute("uv", new Lt(N,2));
    const z = qt(f);
    return f.forEach(P => P.dispose()),
    {
        stones: z,
        banks: I
    }
}
const oo = "#24211d"
  , ae = "#c9a45c"
  , mn = 3
  , S0 = t => {
    const e = t.index ? t.toNonIndexed() : t;
    return e !== t && t.dispose(),
    e.deleteAttribute("normal"),
    e.computeVertexNormals(),
    e
}
  , te = (t, e, o=0) => new U0(t.map( ([n,s]) => new rt(n,s)),e,o)
  , ee = Math.PI / 4;
function ia(t) {
    const e = []
      , o = (l, d=0, f=oo, g=0, u=0) => e.push(ut(l.translate(g, d, u), f, mn, .3 + e.length * .07))
      , n = Math.SQRT2
      , s = 4.2
      , r = 4.86
      , a = .16
      , i = .235;
    if (t === "low")
        o(new at(.27,.32,.42,6), .21),
        o(new at(.075,.1,3.64,6,1,!0), 2.24),
        o(new Kt(.9,.06,.06), 3.72),
        o(S0(new at(a * n + .03,.1,.16,4,1,!1,ee)), s - .08),
        o(S0(new c0(.43,.36,4,1,!1,ee)), r + .17),
        o(new we(.065), r + .42, ae);
    else {
        const l = t === "high" ? 12 : 8;
        o(S0(new at(.31,.35,.2,8,1,!1,Math.PI / 8)), .1),
        o(S0(new at(.24,.27,.18,8,1,!1,Math.PI / 8)), .29),
        o(S0(new at(.15,.24,.1,8,1,!0,Math.PI / 8)), .43),
        o(te([[.15, .47], [.19, .56], [.17, .68], [.12, .84], [.105, .98], [.135, 1.03], [.135, 1.09], [.095, 1.13]], l));
        const d = new at(.072,.092,2.7,16,1,!0)
          , f = d.attributes.position;
        for (let g = 0; g < f.count; g++)
            g % 17 % 2 && f.setXYZ(g, f.getX(g) * .8, f.getY(g), f.getZ(g) * .8);
        d.deleteAttribute("normal"),
        d.computeVertexNormals(),
        o(d, 2.48),
        o(te([[.075, 3.8], [.12, 3.85], [.12, 3.9], [.095, 3.94]], l)),
        o(te([[.095, 3.94], [.115, 3.96], [.115, 4], [.085, 4.04]], l), 0, ae),
        o(new Kt(.92,.055,.055), 3.7);
        for (const g of [-.48, .48])
            o(new yt(.05,6,4), 3.7, oo, g);
        o(S0(te([[.06, 4.03], [.11, 4.07], [.2, 4.13], [.23, 4.17]], 4, ee))),
        o(new Kt(a * 2 + .05,.045,a * 2 + .05), s - .01);
        for (const [g,u] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
            const p = et(g * a, s, u * a)
              , M = et(g * i, r, u * i)
              , y = new Kt(.034,p.distanceTo(M),.034).applyQuaternion(new Qt().setFromUnitVectors(ue, M.clone().sub(p).normalize()));
            o(y, (s + r) / 2, oo, (p.x + M.x) / 2, (p.z + M.z) / 2)
        }
        o(new Kt(i * 2 + .07,.05,i * 2 + .07), r + .02),
        o(S0(te([[.43, r + .045], [.4, r + .09], [.3, r + .16], [.19, r + .24], [.1, r + .32], [.06, r + .37]], 4, ee))),
        o(new at(.06,.075,.07,6), r + .4),
        o(new yt(.058,8,6), r + .49, ae),
        o(new c0(.025,.14,6), r + .6, ae)
    }
    const c = qt(e);
    e.forEach(l => l.dispose());
    const h = new at(i * n,a * n,r - s,4,1,!0,ee);
    return h.translate(0, (s + r) / 2, 0),
    {
        iron: c,
        glass: h
    }
}
function ca(t, e) {
    const o = new Fe(1,e);
    o.deleteAttribute("normal"),
    o.deleteAttribute("uv");
    const n = fo(o);
    o.dispose();
    const s = [0, 1, 2].map( () => ({
        k: et(t() - .5, t() - .5, t() - .5).normalize().multiplyScalar(1.6 + t() * 1.6),
        ph: t() * 6.28,
        a: .06 + t() * .06
    }))
      , r = n.attributes.position
      , a = et(0, 0, 0);
    for (let c = 0; c < r.count; c++) {
        a.fromBufferAttribute(r, c);
        let h = 1;
        for (const {k: l, ph: d, a: f} of s)
            h += f * Math.sin(a.dot(l) + d);
        a.multiplyScalar(h),
        a.y < 0 && (a.y *= .55),
        r.setXYZ(c, a.x, a.y, a.z)
    }
    n.computeVertexNormals();
    const i = n.toNonIndexed();
    return n.dispose(),
    i
}
function la(t, e, o, n, s=5) {
    const r = Be(s)
      , a = []
      , i = (l, d, f, g, u, p, M) => {
        const b = [0]
          , S = z => et(Math.cos(z / 720 * Math.PI * 2) * l, 0, Math.sin(z / 720 * Math.PI * 2) * d);
        for (let z = 1; z <= 720; z++)
            b.push(b[z - 1] + S(z).distanceTo(S(z - 1)));
        const A = b[720];
        let I = r() * .5
          , N = f[0];
        for (; I < A - N * .8; ) {
            const z = f[0] + r() * (f[1] - f[0]);
            if (I += (N + z) * .8,
            N = z,
            I > A - z * .5)
                break;
            if (r() < p)
                continue;
            let P = 0;
            for (; P < 720 && b[P] < I; )
                P++;
            const O = P / 720 * Math.PI * 2
              , T = et(Math.cos(O) / l, 0, Math.sin(O) / d).normalize()
              , C = S(P).addScaledVector(T, (r() - .5) * .25)
              , B = g[0] + r() * (g[1] - g[0])
              , K = ca(r, u)
              , V = Math.atan2(-T.z, T.x) + Math.PI / 2 + (r() - .5) * .6;
            K.applyMatrix4(new ft().compose(et(t.x + C.x, M + B * .2, t.z + C.z), new Qt().setFromEuler(new E0((r() - .5) * .25,V,(r() - .5) * .25)), et(z, B, z * (.72 + r() * .3)))),
            a.push(fn(K, pn, r() * 30, r() * 30))
        }
    }
      , c = n !== "low";
    i(e - .15, o - .15, c ? [.42, .88] : [.6, .9], [.28, .5], c ? 2 : 1, 0, .08),
    c && i(e + .55, o + .55, [.24, .4], [.16, .26], 1, .45, .06);
    const h = qt(a);
    return a.forEach(l => l.dispose()),
    h
}
const da = (t, e) => {
    const o = []
      , n = []
      , s = et(0, 0, 0)
      , r = et(0, 0, 0)
      , a = et(0, 0, 0);
    t.forEach( (c, h) => {
        a.subVectors(t[Math.min(t.length - 1, h + 1)], t[Math.max(0, h - 1)]).normalize(),
        s.crossVectors(a, ue).normalize(),
        r.crossVectors(s, a).normalize();
        for (let l = 0; l < 3; l++) {
            const d = l / 3 * Math.PI * 2;
            o.push(c.x + (s.x * Math.cos(d) + r.x * Math.sin(d)) * e, c.y + (s.y * Math.cos(d) + r.y * Math.sin(d)) * e, c.z + (s.z * Math.cos(d) + r.z * Math.sin(d)) * e)
        }
        if (h > 0)
            for (let l = 0; l < 3; l++) {
                const d = (h - 1) * 3 + l
                  , f = (h - 1) * 3 + (l + 1) % 3;
                n.push(d, f, d + 3, f, f + 3, d + 3)
            }
    }
    );
    const i = new Rt;
    return i.setAttribute("position", new wt(o,3)),
    i.setIndex(n),
    i.computeVertexNormals(),
    i
}
;
function ha(t, e, o) {
    const n = []
      , s = []
      , r = o === "low"
      , a = r ? 4 : 7
      , i = r ? 3 : 4
      , c = 4.2
      , h = .3;
    for (const d of t) {
        const g = y => et(d.c.x + Math.cos(y) * d.rx, 0, d.c.z + Math.sin(y) * d.rz)
          , u = y => {
            const b = g(y / 360 * Math.PI * 2);
            return !d.blocked(b.x, b.z)
        }
          , p = [...Array(360).keys()].find(y => !u(y))
          , M = p === void 0 ? [[0, 360]] : [];
        if (p !== void 0)
            for (let y = p + 1, b = -1; y <= p + 360; y++)
                y < p + 360 && u(y) ? b = b < 0 ? y : b : b >= 0 && (M.push([b, y]),
                b = -1);
        for (const [y,b] of M) {
            const S = b - y >= 360
              , A = y / 360 * Math.PI * 2
              , I = b / 360 * Math.PI * 2;
            let N = 0;
            for (let T = 0; T < 24; T++)
                N += g(A + (I - A) * (T + 1) / 24).distanceTo(g(A + (I - A) * T / 24));
            const z = Math.max(1, Math.round(N / c));
            if (!S && N < 2.2)
                continue;
            const P = [];
            for (let T = 0; T <= z && !(S && T === z); T++) {
                const C = g(A + (I - A) * T / z);
                C.y = d.y + .42,
                P.push(C)
            }
            for (const T of P) {
                const C = e(T.x, T.z) - .1
                  , B = T.y + .06 - C
                  , K = new at(.06,.075,B,r ? 5 : 6,1,!0);
                K.translate(T.x, C + B / 2, T.z),
                n.push(ut(K, "#8e1b24", 0, .4));
                const V = r ? new we(.1) : new yt(.095,8,5);
                V.translate(T.x, T.y + .1, T.z),
                n.push(ut(V, ae, mn, .6))
            }
            const O = S ? P.length : P.length - 1;
            for (let T = 0; T < O; T++) {
                const C = P[T]
                  , B = P[(T + 1) % P.length]
                  , K = [];
                for (let V = 0; V <= a; V++) {
                    const k = V / a;
                    K.push(C.clone().lerp(B, k).setY(C.y + (B.y - C.y) * k - h * 4 * k * (1 - k)))
                }
                n.push(ut(da(K, .026), "#1d2b21", 0, .2));
                for (let V = 0; V < i; V++) {
                    const k = (V + .5) / i
                      , x = C.clone().lerp(B, k);
                    s.push({
                        x: x.x,
                        y: C.y + (B.y - C.y) * k - h * 4 * k * (1 - k) - .13,
                        z: x.z,
                        area: d.area
                    })
                }
            }
        }
    }
    const l = n.length ? qt(n) : null;
    return n.forEach(d => d.dispose()),
    {
        geo: l,
        bulbs: s
    }
}
const fa = (t, e, o) => {
    const n = e - t.x
      , s = o - t.z
      , r = Math.cos(t.ry)
      , a = Math.sin(t.ry)
      , i = n * r - s * a
      , c = n * a + s * r;
    return Math.hypot(Math.max(0, Math.abs(i) - t.hw), Math.max(0, Math.abs(c) - t.hd))
}
;
function pa(t) {
    const e = Be(t.seed ?? 31)
      , o = t.tier === "low"
      , n = []
      , s = (l, d) => Math.max(Math.abs(l), Math.abs(d)) < t.usable && t.frame.dist(l, d) > r0 / 2 + Ot.w + .75 && Math.hypot((l - t.pond.x) / (t.pond.rx + 1.3), (d - t.pond.z) / (t.pond.rz + 1.3)) > 1 && t.circles.every(f => Math.hypot(f.x - l, f.z - d) > f.r + .3) && t.houses.every(f => fa(f, l, d) > .2) && n.every(f => Math.hypot(f.x - l, f.z - d) > .9)
      , r = (l, d, f, g={}) => {
        e() > f || !s(l, d) || n.push({
            x: l,
            z: d,
            y: t.groundY(l, d),
            tufts: o ? 1 : 1 + Math.floor(e() * (g.tufts ?? 2.6)),
            spread: .32,
            stalks: !o && e() < .32 ? 1 + Math.floor(e() * 2) : 0,
            shrub: !o && e() < (g.shrub ?? .06)
        })
    }
      , a = Math.max(1, Math.round((o ? 2.6 : 1.9) / (t.frame.pts[1].distanceTo(t.frame.pts[0]) || .15)));
    for (const l of [1, -1])
        for (let d = Math.floor(e() * a); d < t.frame.pts.length; d += a) {
            const f = t.frame.pts[d]
              , g = t.frame.nrm[d]
              , u = 2.95 + e() * .7;
            r(f.x + g.x * u * l, f.z + g.y * u * l, o ? .3 : .85)
        }
    const i = t.fence
      , c = i.inset - .55;
    for (let l = i.from + 1; l < i.to - 1; l += 2.6)
        (l < i.gate[0] - 1 || l > i.gate[1] + 1) && r(l + (e() - .5), c - e() * .3, o ? .25 : .6);
    for (const l of [-1, 1])
        for (let d = i.sideTo + 1; d < i.to - 1; d += 2.6)
            r(l * (i.inset - .55 - e() * .3), d + (e() - .5), o ? .25 : .6);
    for (const l of t.houses)
        for (const [d,f] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
            const g = d * (l.hw + .45)
              , u = f * (l.hd + .45)
              , p = Math.cos(l.ry)
              , M = Math.sin(l.ry);
            r(l.x + g * p + u * M, l.z - g * M + u * p, o ? .45 : .9, {
                shrub: .45,
                tufts: 2
            })
        }
    const h = t.usable - .6;
    for (let l = -h; l < h; l += 3.1)
        for (const [d,f] of [[l, -h], [-h, l], [h, l]])
            f < i.sideTo && r(d + (e() - .5) * .6, f + (e() - .5) * .6, o ? .12 : .4, {
                shrub: .15
            });
    return n
}
const G0 = ["#cdb47c", "#bfa46a", "#d6c291", "#ab9362", "#b89c64", "#9f8c5c", "#a97f54", "#959462"].map(t => new Gt(t))
  , Do = new Gt("#eef3f8")
  , ma = 4;
function ua(t, e, o=23) {
    const n = Be(o)
      , s = []
      , r = []
      , a = []
      , i = []
      , c = []
      , h = et(0, 0, 0)
      , l = et(0, 0, 0)
      , d = et(0, 0, 0)
      , f = (M, y, b, S, A, I, N) => {
        d.subVectors(b, y).cross(h.subVectors(M, y)).normalize();
        for (const [z,P] of [[M, S], [y, A], [b, I]])
            s.push(z.x, z.y, z.z),
            r.push(d.x, d.y, d.z),
            a.push(P.r, P.g, P.b),
            i.push(ma, N),
            c.push(0, 1, 0)
    }
      , g = (M, y, b, S, A) => {
        const I = l.subVectors(y, M).normalize().clone()
          , N = et(0, 0, 0).crossVectors(I, Math.abs(I.y) < .95 ? ue : et(1, 0, 0)).normalize()
          , z = et(0, 0, 0).crossVectors(I, N).normalize()
          , P = n() * 6.28
          , O = [0, 1, 2].map(C => {
            const B = P + C / 3 * Math.PI * 2;
            return M.clone().addScaledVector(N, Math.cos(B) * b).addScaledVector(z, Math.sin(B) * b)
        }
        )
          , T = n();
        for (let C = 0; C < 3; C++)
            f(O[C], O[(C + 1) % 3], y, S, S, A, T)
    }
      , u = e === "low" ? [5, 7] : e === "mid" ? [10, 14] : [12, 17];
    for (const M of t) {
        for (let y = 0; y < M.tufts; y++) {
            const b = n() * 6.28
              , S = n() * M.spread
              , A = M.x + Math.cos(b) * S
              , I = M.z + Math.sin(b) * S
              , N = u[0] + Math.floor(n() * (u[1] - u[0] + 1))
              , z = .55 + n() * .45
              , P = G0[Math.floor(n() * G0.length)];
            for (let O = 0; O < N; O++) {
                const T = n() * 6.28
                  , C = Math.sqrt(n()) * .16
                  , B = et(A + Math.cos(T) * C, M.y - .06, I + Math.sin(T) * C)
                  , K = .1 + C / .16 * .45 + n() * .25
                  , V = T + (n() - .5) * .7
                  , k = (.4 + n() * .5) * z * 1.2
                  , x = B.clone().add(et(Math.cos(V) * Math.sin(K) * k, Math.cos(K) * k, Math.sin(V) * Math.sin(K) * k))
                  , E = (n() < .75 ? P : G0[Math.floor(n() * G0.length)]).clone().multiplyScalar(.8 + n() * .25)
                  , _ = E.clone().multiplyScalar(1.3).lerp(Do, .35 + n() * .3);
                g(B, x, .03 + n() * .02, E, _)
            }
        }
        for (let y = 0; y < (M.stalks ?? 0); y++) {
            const b = n() * 6.28
              , S = n() * M.spread
              , A = et(M.x + Math.cos(b) * S, M.y - .06, M.z + Math.sin(b) * S)
              , I = .05 + n() * .25
              , N = n() * 6.28
              , z = 1.2 + n() * .7
              , P = A.clone().add(et(Math.cos(N) * Math.sin(I) * z, Math.cos(I) * z, Math.sin(N) * Math.sin(I) * z))
              , O = G0[3].clone().multiplyScalar(.9);
            g(A, P, .018, O, O.clone().multiplyScalar(1.2));
            const T = A.clone().lerp(P, 1 - .16 / z)
              , C = G0[2].clone().multiplyScalar(.9);
            g(T, P, .055, C, C.clone().lerp(Do, .5)),
            g(T, A.clone().lerp(P, 1 - .34 / z), .055, C, C.clone().multiplyScalar(.8))
        }
        if (M.shrub) {
            const y = new Gt(n() < .5 ? "#2b4433" : "#34503a")
              , b = n();
            for (let S = 0; S < 2 + Math.floor(n() * 2); S++) {
                const A = new Fe(1,e === "low" ? 0 : 1)
                  , I = A.attributes.position
                  , N = .32 + n() * .16
                  , z = new ft().compose(et(M.x + (n() - .5) * .5, M.y + N * .25, M.z + (n() - .5) * .5), new Qt().setFromAxisAngle(ue, n() * 6), et(N * 1.15, N * .85, N));
                for (let P = 0; P < I.count; P += 3) {
                    const O = [0, 1, 2].map(K => et(0, 0, 0).fromBufferAttribute(I, P + K))
                      , T = K => K.multiplyScalar(.88 + .24 * Math.abs(Math.sin(K.x * 9.1 + K.y * 7.3 + K.z * 5.7))).applyMatrix4(z)
                      , C = O.map(T)
                      , B = K => y.clone().multiplyScalar(K.y > M.y + N * .5 ? 1.15 : .75);
                    f(C[0], C[1], C[2], B(C[0]), B(C[1]), B(C[2]), b)
                }
                A.dispose()
            }
        }
    }
    if (!s.length)
        return null;
    const p = new Rt;
    return p.setAttribute("position", new wt(s,3)),
    p.setAttribute("normal", new wt(r,3)),
    p.setAttribute("color", new wt(a,3)),
    p.setAttribute("aMat", new wt(i,2)),
    p.setAttribute("aGrain", new wt(c,3)),
    p.setIndex([...Array(s.length / 3).keys()]),
    p
}
const gt = (t, e, o) => new Q(t,e,o);
function wa(t) {
    let e = t >>> 0;
    return () => (e = e * 1664525 + 1013904223 >>> 0) / 4294967296
}
function no(t) {
    const e = t.onBeforeCompile;
    t.onBeforeCompile = (n, s) => {
        e == null || e.call(t, n, s),
        n.vertexShader = n.vertexShader.replace("#include <project_vertex>", `vec4 mvPosition;
{
  mat4 im = mat4(1.0);
  #ifdef USE_INSTANCING
    im = instanceMatrix;
  #endif
  vec3 c = (modelMatrix * im * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  float sx = length((modelMatrix * im)[0].xyz), sy = length((modelMatrix * im)[1].xyz);
  vec3 toCam = cameraPosition - c;
  vec3 f = normalize(vec3(toCam.x, 0.0, toCam.z) + vec3(0.0, 0.0, 1e-4));
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), f));
  vec3 world = c + right * transformed.x * sx + vec3(0.0, 1.0, 0.0) * transformed.y * sy + f * 0.01;
  mvPosition = viewMatrix * vec4(world, 1.0);
}
gl_Position = projectionMatrix * mvPosition;`),
        n.fragmentShader = n.fragmentShader.replace("#include <normal_fragment_begin>", `#include <normal_fragment_begin>
normal = normalize(mix(normal, vec3(0.0, 1.0, 0.0), 0.35));`)
    }
    ;
    const o = t.customProgramCacheKey.bind(t);
    return t.customProgramCacheKey = () => o() + "|bill",
    t
}
function so(t, e) {
    const o = {
        value: e
    };
    t.userData.self = o;
    const n = t.onBeforeCompile;
    t.onBeforeCompile = (r, a) => {
        n == null || n.call(t, r, a),
        r.uniforms.uSelf = o,
        r.fragmentShader = r.fragmentShader.replace("#include <common>", `#include <common>
uniform float uSelf;`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * uSelf;`)
    }
    ;
    const s = t.customProgramCacheKey.bind(t);
    return t.customProgramCacheKey = () => s() + "|self",
    t
}
function ga() {
    const t = document.createElement("canvas");
    t.width = t.height = 64;
    const e = t.getContext("2d")
      , o = e.createRadialGradient(32, 32, 0, 32, 32, 32);
    return o.addColorStop(0, "rgba(0,0,0,0.85)"),
    o.addColorStop(.45, "rgba(0,0,0,0.5)"),
    o.addColorStop(1, "rgba(0,0,0,0)"),
    e.fillStyle = o,
    e.fillRect(0, 0, 64, 64),
    new re(t)
}
function $o(t, e=4) {
    const o = new he({
        color: t
    })
      , n = {
        value: e
    };
    return o.onBeforeCompile = s => {
        s.uniforms.uBoost = n,
        s.uniforms.uLit = $t.uLit,
        s.uniforms.uTime = $t.uTime,
        s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float aArea; varying float vOn; uniform float uLit[8]; uniform float uTime;`).replace("#include <begin_vertex>", `#include <begin_vertex>
{ int a = int(aArea + 0.5); float l = 0.0; for (int i = 0; i < 8; i++) if (i == a) l = uLit[i]; vOn = l * (0.82 + 0.18 * sin(uTime * 2.6 + instanceMatrix[3].x * 7.0 + instanceMatrix[3].z * 3.0)); }`),
        s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying float vOn; uniform float uBoost;`).replace("#include <color_fragment>", `#include <color_fragment>
diffuseColor.rgb *= mix(0.08, uBoost, vOn);`)
    }
    ,
    o.customProgramCacheKey = () => "area-bulb",
    o
}
function w0(t, e, o, n={}) {
    const s = new b0(t,e,Math.max(1, o.length));
    s.count = o.length;
    const r = new Float32Array(Math.max(1, o.length))
      , a = new Float32Array(Math.max(1, o.length) * 2);
    return o.forEach( (i, c) => {
        s.setMatrixAt(c, i.m),
        r[c] = i.area ?? 7,
        n.cells && (a[c * 2] = (i.cell ?? 0) % n.cells,
        a[c * 2 + 1] = Math.floor((i.cell ?? 0) / n.cells))
    }
    ),
    n.area && t.setAttribute("aArea", new ro(r,1)),
    n.cells && t.setAttribute("aCell", new ro(a,2)),
    s
}
const Ut = (t, e, o, n=0, s=1, r=s, a=s) => new ft().compose(gt(t, e, o), new Qt().setFromEuler(new E0(0,n,0)), gt(s, r, a));
class va {
    constructor(e, o) {
        F(this, "root", new I0);
        F(this, "grow", new I0);
        F(this, "bigTree");
        F(this, "figures");
        F(this, "litGoal", new Float32Array(se));
        F(this, "litCur", new Float32Array(se));
        F(this, "dayK", 1);
        F(this, "duskK", 0);
        F(this, "figMat", null);
        F(this, "bell");
        F(this, "bellSwing", 0);
        F(this, "photoMat");
        F(this, "santa");
        F(this, "santaMat");
        F(this, "santaAt", gt(0, 0, 0));
        F(this, "santaGlow");
        F(this, "contactMat", new he({
            map: ga(),
            color: "#20160f",
            transparent: !0,
            opacity: .5,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2
        }));
        F(this, "santaShadow");
        F(this, "groundY", () => .35);
        F(this, "santaGoal", gt(0, 0, 0));
        F(this, "hop", 0);
        F(this, "path");
        F(this, "pathLen", 1);
        F(this, "stopU", new Map);
        F(this, "walk", null);
        F(this, "santaU", -1);
        F(this, "santaBeam");
        F(this, "beamK", 0);
        F(this, "followers", []);
        F(this, "followShadow");
        F(this, "trail", []);
        F(this, "flank", [gt(0, 0, 0), gt(0, 0, 0)]);
        F(this, "flankDir", gt(1, 0, 0));
        F(this, "flankAway", gt(0, 0, 1));
        F(this, "tmpV", gt(0, 0, 0));
        F(this, "spotNear", 1);
        F(this, "santaReady", Promise.resolve());
        F(this, "starK", 0);
        F(this, "starGoal", 0);
        F(this, "cascadeK", 0);
        F(this, "cascadeGoal", 0);
        F(this, "smoke");
        F(this, "lampFeet", []);
        F(this, "lampTmp", new Q);
        F(this, "time", 0);
        F(this, "ready", Promise.resolve());
        F(this, "photoToken", 0);
        this.assets = e,
        this.root.add(this.grow);
        const n = this.grow
          , s = wa(42)
          , r = new a0(g0 * 2,g0 * 2,96,96);
        r.rotateX(-Math.PI / 2);
        const a = new ge(Ue,!1,"centripetal");
        this.path = a,
        this.pathLen = a.getLength();
        const i = a.getSpacedPoints(600);
        for (const m of F0) {
            let L = 0
              , R = 1 / 0;
            i.forEach( (H, Pt) => {
                const mt = Math.hypot(H.x - Xt[m].stop.x, H.z - Xt[m].stop.z);
                mt < R && (R = mt,
                L = Pt / 600)
            }
            ),
            this.stopU.set(m, L)
        }
        const c = a.getSpacedPoints(120)
          , h = r.attributes.position
          , l = [...Object.values(Xt).map(m => ({
            x: m.pos.x,
            z: m.pos.z,
            r: 4.5
        })), ...ke.map(m => ({
            x: m.x,
            z: m.z,
            r: m.w * .55 + .6
        }))];
        this.groundY = (m, L) => {
            let R = 99;
            for (const d0 of c)
                R = Math.min(R, Math.hypot(d0.x - m, d0.z - L));
            let H = 99;
            for (const d0 of l)
                H = Math.min(H, Math.hypot(d0.x - m, d0.z - L) - d0.r);
            const Pt = Math.max(Math.abs(m), Math.abs(L)) - g0 + 2.5
              , mt = Math.sin(m * .55 + L * .31) * .22 + Math.sin(m * 1.3 - L * .9) * .1 + Math.sin(L * .7) * .15
              , O0 = Jt.smoothstep(Math.min(R - 1.6, H), 0, 3)
              , q0 = Math.max(.14, .35 + mt * O0) + Math.max(0, Pt) * .55
              , Se = Math.hypot((m - Xt.icePond.pos.x) / (Yt.rx + .2), (L - Xt.icePond.pos.z) / (Yt.rz + .2));
            return Jt.lerp(.04, q0, Jt.smoothstep(Se, .97, 1.25))
        }
        ;
        const d = this.groundY;
        for (let m = 0; m < h.count; m++)
            h.setY(m, d(h.getX(m), h.getZ(m)));
        r.computeVertexNormals();
        const f = sa(a)
          , g = Ue[Ue.length - 1]
          , u = [{
            x: Xt.bellTower.stop.x,
            z: Xt.bellTower.stop.z,
            r: 2.6
        }, {
            x: Xt.bakery.stop.x,
            z: Xt.bakery.stop.z,
            r: 2.6
        }, {
            x: g.x,
            z: g.z,
            r: r0 / 2
        }]
          , p = ra(f, u, d, o.tier)
          , M = new Nt(qt([r, p.banks]),jo(e, g0 * 2 / 10));
        r.dispose(),
        p.banks.dispose(),
        M.receiveShadow = !0,
        n.add(M);
        const y = a.getLength()
          , b = 4.8
          , S = eo(e, "paving", {
            color: "#eef0f3",
            repeat: [r0 / b, 1],
            normal: 1.7,
            snow: .2,
            glint: .7,
            mottle: .22,
            pool: .85
        })
          , A = Pn(c.map(m => gt(m.x, .42, m.z)), r0, null, o.tier === "low" ? 160 : 240, 0, y / b)
          , I = A.attributes.normal;
        for (let m = 0; m < I.count; m++)
            I.setXYZ(m, 0, 1, 0);
        const N = u.map( (m, L) => {
            const R = new Y0(m.r,L < 2 ? 40 : 24);
            R.rotateX(-Math.PI / 2),
            R.translate(m.x, .43, m.z);
            const H = R.attributes.position
              , Pt = R.attributes.uv;
            for (let mt = 0; mt < H.count; mt++)
                Pt.setXY(mt, H.getX(mt) / r0, H.getZ(mt) / b);
            return R
        }
        )
          , z = new Nt(qt([A, ...N]),S);
        z.receiveShadow = !0,
        n.add(z);
        const P = new Nt(p.stones,eo(e, "stone", {
            color: "#c4c0b9",
            repeat: [1, 1],
            normal: 1.1,
            snow: .6,
            glint: 1,
            line: .6,
            mottle: .25
        }));
        P.receiveShadow = !0,
        n.add(P);
        const O = Xn(o.tier)
          , T = Ps(O)
          , C = Xt
          , B = m => F0.indexOf(m)
          , K = Q0;
        Ie(T, {
            x: C.postOffice.pos.x,
            z: C.postOffice.pos.z,
            ...K.postOffice,
            facade: jt.cranberry,
            roof: oe.slate,
            chimney: !0,
            shop: !0,
            door: 0,
            interior: 4,
            area: B("postOffice")
        }),
        Ie(T, {
            x: C.workshop.pos.x,
            z: C.workshop.pos.z,
            ...K.workshop,
            facade: jt.timber,
            roof: oe.shakes,
            chimney: !0,
            win: 2,
            door: 2,
            interior: 3,
            area: B("workshop")
        }),
        Ie(T, {
            x: C.bakery.pos.x,
            z: C.bakery.pos.z,
            ...K.bakery,
            facade: jt.gingerbread,
            roof: oe.gingerbread,
            chimney: !0,
            shop: !0,
            door: 1,
            interior: 6,
            area: B("bakery")
        }),
        ke.forEach( (m, L) => Ie(T, {
            x: m.x,
            z: m.z,
            ry: m.ry,
            w: m.w,
            d: m.d,
            h: m.h,
            facade: jt[m.facade],
            roof: oe[m.roof],
            chimney: L % 2 === 0,
            door: L % 4,
            interior: L * 3 % 8,
            area: 7
        }));
        const V = C.bellTower.pos
          , k = new I0;
        k.position.set(V.x, 0, V.z),
        k.rotation.y = u0.ry,
        k.updateMatrix(),
        Os(T, k.matrix.clone(), u0.base, B("bellTower"));
        const x = new Ft({
            color: "#c9a25a",
            metalness: 1,
            roughness: .28,
            envMapIntensity: 1.3
        });
        this.bell = new I0,
        this.bell.position.set(0, 16.6, 0);
        const E = new Nt(Fs(O),x);
        E.castShadow = !0,
        this.bell.add(E),
        k.add(this.bell),
        n.add(k);
        const _ = (m, L, R) => (m.normalMap = Ct.normal,
        m.normalScale.set(R, R),
        e.tex(L).then(H => {
            H && (H.wrapS = H.wrapT = R0,
            m.normalMap = H)
        }
        ),
        m)
          , Y = T.walls.mesh(_(Uo(e, "facade_atlas", "#e9dcc4"), "facade_normal", 1))
          , nt = T.roofs.mesh(_(Uo(e, "roof_atlas", "#5a4a44", .42, .3), "roof_normal", 1))
          , J = T.snow.mesh(jo(e, .6));
        n.add(Y, nt, J);
        const ht = w0(new a0(1,1), Ys(e), T.windows, {
            area: !0,
            cells: 4
        });
        n.add(ht);
        const st = C.icePond.pos
          , pt = new I0;
        pt.position.set(st.x, 0, st.z);
        const zt = new i0;
        zt.absellipse(0, 0, Yt.rx - .6, Yt.rz - .5, 0, Math.PI * 2, !1, 0);
        const Wt = new Nt(new ao(zt,48),new Ft({
            color: "#25384a",
            roughness: .9
        }));
        Wt.rotation.x = -Math.PI / 2,
        Wt.position.y = .12,
        pt.add(Wt);
        const s0 = []
          , m0 = new uo;
        for (let m = 0; m < 6; m++) {
            const L = new a0(2.5,2.5)
              , R = L.attributes.uv
              , H = m % 3
              , Pt = Math.floor(m / 3);
            for (let mt = 0; mt < R.count; mt++)
                R.setXY(mt, (H + R.getX(mt)) / 3, (1 - Pt + R.getY(mt)) / 2);
            m0.rotation.set(-Math.PI / 2, 0, (s() - .5) * .6),
            m0.position.set(-4.2 + H * 4.2 + (s() - .5) * .6, .2, -1.5 + Pt * 3 + (s() - .5) * .4),
            m0.updateMatrix(),
            s0.push(L.applyMatrix4(m0.matrix))
        }
        this.photoMat = new Ft({
            color: "#cfe0ee",
            roughness: .7,
            map: Ct.white
        }),
        pt.add(new Nt(qt(s0, !1),this.photoMat)),
        s0.forEach(m => m.dispose());
        const un = Zs(e, o.sheen, st, Yt.rx - .6, Yt.rz - .5)
          , Me = new Nt(new ao(zt,48),un);
        Me.rotation.x = -Math.PI / 2,
        Me.position.y = .32,
        Me.renderOrder = 2,
        pt.add(Me),
        n.add(pt);
        const go = new Nt(la(st, Yt.rx - .25, Yt.rz - .25, o.tier),eo(e, "stone", {
            color: "#857e75",
            repeat: [1, 1],
            normal: 1.3,
            snow: .72,
            glint: 1.2,
            line: .85,
            mottle: .45,
            pool: .6
        }));
        go.receiveShadow = !0,
        n.add(go),
        this.bigTree = ta(e, v0.h, v0.r, {
            seed: 7,
            area: B("square"),
            detail: O
        }),
        this.bigTree.root.position.copy(C.square.pos),
        n.add(this.bigTree.root);
        const Re = m => Vo[m].r
          , Ve = Sn(Re).map(m => ({
            ...m,
            y: d(m.x, m.z) - .12
        }));
        n.add($s(Ve, O));
        const xo = (m, L) => {
            let R = 7
              , H = 99;
            return F0.forEach( (Pt, mt) => {
                const O0 = Math.hypot(C[Pt].pos.x - m, C[Pt].pos.z - L);
                O0 < H && (H = O0,
                R = mt)
            }
            ),
            R
        }
          , wn = kn(Re).filter( (m, L, R) => R.slice(0, L).every(H => Math.hypot(H.x - m.x, H.z - m.z) > 3))
          , Ke = ia(o.tier)
          , D0 = wn.map( ({x: m, z: L}) => {
            const R = f.nearest(m, L)
              , H = f.nrm[Math.max(0, R)];
            return {
                x: m,
                z: L,
                y: d(m, L) - .12,
                ry: R < 0 ? 0 : Math.atan2(H.x, H.y),
                area: xo(m, L)
            }
        }
        )
          , We = D0.map(m => ce(Ke.iron.clone(), Ut(m.x, m.y, m.z, m.ry)));
        Ke.iron.dispose(),
        n.add(w0(Ke.glass, $o("#ffb866", 3.6), D0.map(m => ({
            m: Ut(m.x, m.y, m.z, m.ry),
            area: m.area
        })), {
            area: !0
        })),
        this.lampFeet = D0.map(m => ({
            p: gt(m.x, m.y + .12, m.z),
            area: m.area
        }));
        const $0 = []
          , Mo = [...je.filter(m => !m.on).map(m => ({
            x: m.x,
            z: m.z,
            r: Re(m.kind) * (m.s ?? 1)
        })), ...Ve.map(m => ({
            x: m.x,
            z: m.z,
            r: m.h * An * (m.w ?? 1)
        })), ...D0.map(m => ({
            x: m.x,
            z: m.z,
            r: .45
        }))]
          , bo = (m, L) => f.dist(m, L) < r0 / 2 + Ot.w + .2 || Mo.some(R => Math.hypot(R.x - m, R.z - L) < R.r + .35)
          , be = ha([{
            c: st,
            rx: Yt.rx + .75,
            rz: Yt.rz + .75,
            y: 1.15,
            area: B("icePond"),
            blocked: bo
        }, {
            c: C.square.pos,
            rx: v0.ring[0],
            rz: v0.ring[1],
            y: 1.05,
            area: B("square"),
            blocked: bo
        }], d, o.tier);
        be.geo && We.push(be.geo);
        for (const m of be.bulbs)
            $0.push({
                m: Ut(m.x, m.y, m.z, 0, .12, .17, .12),
                area: m.area
            });
        const gn = [...["postOffice", "workshop", "bakery"].map(m => ({
            x: C[m].pos.x,
            z: C[m].pos.z,
            ry: Q0[m].ry,
            hw: Q0[m].w / 2 + .3,
            hd: Q0[m].d / 2 + .3
        })), ...ke.map(m => ({
            x: m.x,
            z: m.z,
            ry: m.ry,
            hw: m.w / 2 + .3,
            hd: m.d / 2 + .3
        })), {
            x: C.bellTower.pos.x,
            z: C.bellTower.pos.z,
            ry: u0.ry,
            hw: u0.base / 2 + .1,
            hd: u0.base / 2 + .1
        }]
          , ye = ua(pa({
            frame: f,
            groundY: d,
            circles: [...Mo, ...u.map(m => ({
                ...m,
                r: m.r + Ot.w + .6
            })), {
                x: C.square.pos.x,
                z: C.square.pos.z,
                r: v0.r + .4
            }, ...[-1.9, 1.9].map(m => ({
                x: Ht.x + m,
                z: Ht.z,
                r: 2.4
            })), {
                x: h0.sleigh.x,
                z: h0.sleigh.z,
                r: 2.4
            }, ...h0.deer.map(m => ({
                x: m.x,
                z: m.z,
                r: 1.3
            })), ...Te.map(m => ({
                x: m.x,
                z: m.z,
                r: 1.1 * m.s / V0
            })), ...be.bulbs.map(m => ({
                x: m.x,
                z: m.z,
                r: .2
            }))],
            houses: gn,
            pond: {
                x: st.x,
                z: st.z,
                rx: Yt.rx,
                rz: Yt.rz
            },
            fence: Oo,
            usable: Cn,
            tier: o.tier
        }), o.tier)
          , yo = T0(lo(), .8, 1, .7);
        ye && o.tier === "low" && We.push(ye);
        const vo = qe([], yo, We).mesh;
        if (vo.name = "street",
        n.add(vo),
        ye && o.tier !== "low") {
            const m = qe([], yo, [ye]).mesh;
            m.name = "grass",
            m.castShadow = !1,
            n.add(m)
        }
        const y0 = []
          , zo = new Map;
        for (const m of je) {
            if (m.on)
                continue;
            const L = {
                kind: m.kind,
                x: m.x,
                y: d(m.x, m.z) - .08,
                z: m.z,
                ry: m.ry ?? 0,
                s: m.s ?? 1,
                v: m.v ?? 0
            };
            y0.push(L),
            m.id && zo.set(m.id, L)
        }
        const ve = (m, L, R, H) => {
            const Pt = Math.hypot(R - m, H - L)
              , mt = Math.max(1, Math.round(Pt / 3))
              , O0 = Math.atan2(-(H - L), R - m);
            for (let q0 = 0; q0 < mt; q0++) {
                const Se = (q0 + .5) / mt
                  , d0 = m + (R - m) * Se
                  , _o = L + (H - L) * Se;
                y0.push({
                    kind: "fence",
                    x: d0,
                    y: d(d0, _o) - .1,
                    z: _o,
                    ry: O0,
                    s: Pt / mt / 3,
                    v: 0
                })
            }
        }
          , _t = Oo;
        ve(_t.from, _t.inset, _t.gate[0], _t.inset),
        ve(_t.gate[1], _t.inset, _t.to, _t.inset),
        ve(-_t.inset, _t.sideTo, -_t.inset, _t.to),
        ve(_t.inset, _t.sideTo, _t.inset, _t.to);
        const Po = (m, L) => {
            var Pt, mt;
            const R = ((Pt = Ko[m.kind]) == null ? void 0 : Pt[L]) ?? ((mt = Ko[m.kind]) == null ? void 0 : mt[0]);
            if (!R)
                return null;
            const H = R.clone().multiplyScalar(m.s ?? 1).applyAxisAngle(gt(0, 1, 0), m.ry ?? 0);
            return gt(m.x + H.x, m.y + H.y, m.z + H.z)
        }
        ;
        let xn = 0;
        for (const m of je) {
            if (!m.on)
                continue;
            const L = zo.get(m.on)
              , R = L && Po(L, m.p ?? 0);
            R && y0.push({
                kind: "robin",
                x: R.x,
                y: R.y,
                z: R.z,
                ry: m.ry ?? (L.ry ?? 0) + (xn++ % 2 ? .9 : -.7),
                s: 1,
                v: m.v ?? 0
            })
        }
        const So = y0.filter(m => m.kind === "fence");
        [3, 11, 19].forEach( (m, L) => {
            const R = So[m % So.length]
              , H = R && Po(R, 0);
            H && y0.push({
                kind: "robin",
                x: H.x,
                y: H.y,
                z: H.z,
                ry: (R.ry ?? 0) + (L % 2 ? 1.2 : -1),
                s: 1,
                v: 0
            })
        }
        );
        const ko = bs(T0(lo(), .8, 1, .7))
          , Mn = [this.bigTree].flatMap(m => m.parts.map(L => ce(L, new ft().makeTranslation(m.root.position.x, m.root.position.y, m.root.position.z))))
          , _0 = Ks(O)
          , Xe = Ut(Ht.x, d(Ht.x, Ht.z) - .1, Ht.z, Ht.ry);
        for (const m of _0.parts)
            ce(m, Xe);
        $0.push({
            m: Ut(0, 0, 0, 0, .22).premultiply(Xe.clone().multiply(new ft().makeTranslation(_0.lantern.x, _0.lantern.y, _0.lantern.z))),
            area: B("stable")
        });
        for (const m of _0.bulbs)
            $0.push({
                m: new ft().makeTranslation(m.x, m.y, m.z).premultiply(Xe).multiply(new ft().makeScale(.12, .17, .12)),
                area: B("stable")
            });
        const Ao = qe(y0, ko, [...xa(), ...T.parts, ...Mn, ..._0.parts], O);
        n.add(Ao.mesh),
        this.figures = new Vs(e,o.tier,ko,d,o.shadows),
        n.add(this.figures.root);
        for (const m of Ao.glows)
            $0.push({
                m: Ut(m.x, m.y, m.z, 0, .2),
                area: xo(m.x, m.z)
            });
        n.add(w0(new yt(1,6,5), $o("#ffb760", 6), $0, {
            area: !0
        }));
        const Ye = In.map( ({x: m, z: L, h: R, cell: H}) => ({
            m: Ut(m, d(m, L) - .08, L, 0, R, R, R),
            cell: H,
            x: m,
            z: L,
            h: R
        }));
        if (Ye.length) {
            const m = so(no(de(new Ft({
                map: Ct.white,
                color: "#ffffff",
                alphaTest: .5,
                roughness: .45,
                side: ie
            }), 4, 2)), .22);
            this.figMat = m,
            e.tex("figurine_atlas", {
                srgb: !0
            }).then(H => {
                H && (H.wrapS = H.wrapT = R0,
                m.map = H)
            }
            );
            const L = new a0(1,1);
            L.translate(0, .5, 0);
            const R = w0(L, m, Ye, {
                cells: 4
            });
            R.castShadow = !0,
            n.add(R)
        }
        const Io = []
          , Vt = (m, L, R, H, Pt=0) => Io.push({
            m: Ut(m, d(m, L) + .05, L, Pt, R, 1, H)
        })
          , l0 = Q0;
        Vt(C.postOffice.pos.x, C.postOffice.pos.z, l0.postOffice.w * 1.35, l0.postOffice.d * 1.45, l0.postOffice.ry),
        Vt(C.workshop.pos.x, C.workshop.pos.z, l0.workshop.w * 1.35, l0.workshop.d * 1.45, l0.workshop.ry),
        Vt(C.bakery.pos.x, C.bakery.pos.z, l0.bakery.w * 1.35, l0.bakery.d * 1.45, l0.bakery.ry),
        ke.forEach(m => Vt(m.x, m.z, m.w * 1.35, m.d * 1.45, m.ry)),
        Vt(C.bellTower.pos.x, C.bellTower.pos.z, u0.base * 1.45, u0.base * 1.45, u0.ry),
        Vt(C.square.pos.x, C.square.pos.z, v0.r * 2.1, v0.r * 2.1),
        Vt(Ht.x, Ht.z, Ht.w * 1.25, Ht.d * 1.45, Ht.ry),
        Vt(h0.sleigh.x, h0.sleigh.z, 5.4, 2.8);
        for (const m of h0.deer)
            Vt(m.x, m.z, 3.4, 1.3);
        for (const m of Te)
            Vt(m.x, m.z, (m.kind === "reindeer" ? 3.4 : 2.2) * m.s / V0, (m.kind === "reindeer" ? 1.3 : 2.2) * m.s / V0, m.ry);
        Ve.forEach(m => Vt(m.x, m.z, m.h * .95, m.h * .95)),
        Ye.forEach(m => Vt(m.x, m.z, m.h * .75, m.h * .45)),
        D0.forEach(m => Vt(m.x, m.z, 1.4, 1.4));
        for (const m of y0) {
            if (m.kind === "robin" || m.kind === "fence")
                continue;
            const L = Vo[m.kind].r * (m.s ?? 1) * 2.5;
            Vt(m.x, m.z, L, L * .85, m.ry ?? 0)
        }
        const Co = new a0(1,1);
        Co.rotateX(-Math.PI / 2);
        const To = w0(Co, this.contactMat, Io);
        To.renderOrder = 1,
        n.add(To),
        this.santaMat = so(no(de(new Ft({
            map: Ct.white,
            color: "#ffffff",
            alphaTest: .5,
            roughness: .4,
            side: ie
        }), 2, 2)), .62),
        this.santaReady = e.tex("santa_atlas", {
            srgb: !0
        }).then(m => {
            m && (m.wrapS = m.wrapT = R0,
            this.santaMat.map = m,
            this.santa.count = 1)
        }
        );
        const Eo = new a0(1,1);
        Eo.translate(0, .5, 0),
        this.santa = w0(Eo, this.santaMat, [{
            m: new ft,
            cell: 0
        }], {
            cells: 2
        }),
        this.santa.count = 0,
        this.santa.frustumCulled = !1,
        this.santa.castShadow = !1,
        n.add(this.santa);
        const bn = ( () => {
            const m = document.createElement("canvas");
            m.width = m.height = 64;
            const L = m.getContext("2d")
              , R = L.createRadialGradient(32, 32, 0, 32, 32, 32);
            return R.addColorStop(0, "rgba(255,214,150,0.9)"),
            R.addColorStop(.5, "rgba(255,190,110,0.35)"),
            R.addColorStop(1, "rgba(255,170,90,0)"),
            L.fillStyle = R,
            L.fillRect(0, 0, 64, 64),
            new re(m)
        }
        )()
          , ze = new a0(1,1);
        ze.rotateX(-Math.PI / 2),
        this.santaGlow = new Nt(ze,new he({
            map: bn,
            transparent: !0,
            depthWrite: !1,
            blending: mo,
            color: "#ffffff",
            opacity: .85
        })),
        this.santaGlow.scale.set(6.5, 1, 6.5),
        this.santaGlow.renderOrder = 3,
        this.santaShadow = new Nt(ze,this.contactMat),
        this.santaShadow.scale.set(2.2, 1, 1.4),
        this.santaBeam = na(gt(0, 24, 0), gt(0, 0, 0), 4.2, "#ffe0b0", .1, 36),
        this.santaBeam.mesh.renderOrder = 4,
        n.add(this.santaGlow, this.santaShadow, this.santaBeam.mesh);
        for (let m = 0; m < 2; m++) {
            const L = so(no(de(new Ft({
                map: Ct.white,
                color: "#ffffff",
                alphaTest: .5,
                roughness: .4,
                side: ie
            }), 1, 1)), .3)
              , R = new a0(1,1);
            R.translate(0, .5, 0);
            const H = w0(R, L, [{
                m: new ft,
                cell: 0
            }], {
                cells: 1
            });
            H.count = 0,
            H.frustumCulled = !1,
            H.castShadow = !1,
            n.add(H),
            this.followers.push({
                mesh: H,
                mat: L,
                at: gt(0, 0, 0),
                h: 4.8,
                aspect: .42,
                hop: m * 1.9,
                url: ""
            })
        }
        this.followShadow = w0(ze, this.contactMat, [{
            m: new ft
        }, {
            m: new ft
        }]),
        this.followShadow.count = 0,
        this.followShadow.frustumCulled = !1,
        this.followShadow.renderOrder = 1,
        n.add(this.followShadow);
        const yn = new Float32Array(24)
          , No = new Rt;
        No.setAttribute("position", new Lt(yn,3));
        const Pe = document.createElement("canvas");
        Pe.width = Pe.height = 64;
        const He = Pe.getContext("2d")
          , Ze = He.createRadialGradient(32, 32, 0, 32, 32, 32);
        Ze.addColorStop(0, "rgba(235,235,240,0.55)"),
        Ze.addColorStop(1, "rgba(235,235,240,0)"),
        He.fillStyle = Ze,
        He.fillRect(0, 0, 64, 64),
        this.smoke = new qo(No,new Qo({
            map: new re(Pe),
            size: 3.2,
            transparent: !0,
            depthWrite: !1,
            opacity: .6
        })),
        n.add(this.smoke);
        for (let m = 0; m < se; m++)
            this.litGoal[m] = this.litCur[m] = $t.uLit.value[m] = .12
    }
    get santaWalking() {
        return this.walk !== null
    }
    get santaSpot() {
        return this.beamK * this.spotNear
    }
    santaWaitPosition(e=new Q) {
        return e.set(this.santaGoal.x, this.groundY(this.santaGoal.x, this.santaGoal.z), this.santaGoal.z)
    }
    santaPosition(e=new Q) {
        return e.set(this.santaAt.x, this.groundY(this.santaAt.x, this.santaAt.z), this.santaAt.z)
    }
    setPhotos(e) {
        const o = ++this.photoToken
          , n = e.filter(Boolean);
        n.length && this.assets.afterFirstLook().then( () => {
            const r = document.createElement("canvas");
            r.width = 256 * 3,
            r.height = 256 * 2;
            const a = r.getContext("2d");
            a.fillStyle = "#cfe0ee",
            a.fillRect(0, 0, r.width, r.height);
            const i = new re(r);
            i.colorSpace = Lo,
            i.anisotropy = 4;
            let c = !1;
            for (let h = 0; h < 6; h++) {
                const l = new Image;
                l.crossOrigin = "anonymous",
                l.decoding = "async",
                l.onload = () => {
                    if (o !== this.photoToken)
                        return;
                    const d = Math.min(l.width, l.height);
                    if (a.drawImage(l, (l.width - d) / 2, (l.height - d) / 2, d, d, h % 3 * 256, Math.floor(h / 3) * 256, 256, 256),
                    i.needsUpdate = !0,
                    !c) {
                        c = !0;
                        const f = this.photoMat.map;
                        f && f !== Ct.white && f.dispose(),
                        this.photoMat.map = i
                    }
                }
                ,
                l.src = n[h % n.length]
            }
        }
        )
    }
    setProgress(e, o, n=!1) {
        F0.forEach( (I, N) => this.litGoal[N] = e.includes(I) ? 1 : I === o ? .32 : .1),
        this.litGoal[7] = .25 + .75 * (e.length / F0.length),
        n && this.litCur.set(this.litGoal);
        const s = o ?? "square"
          , r = Xt[s]
          , a = gt(r.stop.x - r.pos.x, 0, r.stop.z - r.pos.z).normalize();
        this.santaGoal.set(r.stop.x + a.x * 1.2, 0, r.stop.z + a.z * 1.2 + .6);
        const i = this.stopU.get(s) ?? 0
          , c = i >= this.santaU || this.santaU < 0 ? 1 : -1
          , h = this.path.getTangentAt(Jt.clamp(i, 0, 1));
        this.flankDir.set(h.x, 0, h.z).normalize().multiplyScalar(c),
        this.flankAway.copy(a);
        const l = gt(Math.sin(r.face), 0, Math.cos(r.face))
          , d = gt(Math.cos(r.face), 0, -Math.sin(r.face))
          , f = [];
        for (const I of [-2.4, -1.7, -1, 1, 1.7, 2.4]) {
            const N = i + I * 2.7 * c / this.pathLen;
            if (N < 0 || N > 1)
                continue;
            const z = this.path.getPointAt(N)
              , P = gt(z.x + a.x * 1.2, 0, z.z + a.z * 1.2 + .6)
              , O = P.clone().sub(this.santaGoal)
              , T = O.dot(d)
              , C = O.dot(l);
            Math.abs(T) < 1.5 || C < -1 || f.push({
                at: P,
                side: Math.sign(T),
                score: -Math.abs(C - .4) - .7 * Math.abs(Math.abs(T) - 2.6) - .3 * Math.abs(I),
                k: I
            })
        }
        const g = I => f.filter(N => N.side === I).sort( (N, z) => z.score - N.score)[0];
        let u = g(-1)
          , p = g(1);
        if (!u || !p) {
            const I = f.sort( (N, z) => Math.abs(N.k) - Math.abs(z.k));
            u = I[0],
            p = I.find(N => N !== u && Math.sign(N.k) === Math.sign((u == null ? void 0 : u.k) ?? 1)) ?? I[1]
        }
        const M = I => this.santaGoal.clone().addScaledVector(d, I * 2.6)
          , y = I => I ? I.k < 0 : !1
          , [b,S] = y(p) && !y(u) ? [p, u] : [u, p];
        this.flank[0].copy(b ? b.at : M(-1)),
        this.flank[1].copy(S ? S.at : M(1));
        const A = this.santaAt.lengthSq() === 0 || this.santaU < 0;
        if (n || A)
            this.santaAt.copy(this.santaGoal),
            this.santaU = i,
            this.walk = null,
            this.trail = [this.santaAt.clone()],
            this.followers.forEach( (I, N) => I.at.copy(this.flank[N]));
        else if (Math.abs(i - this.santaU) > .002) {
            const I = Math.abs(i - this.santaU) * this.pathLen;
            this.walk = {
                u0: this.santaU,
                u1: i,
                t: 0,
                dur: Jt.clamp(I / 9, 1.4, 4.2)
            }
        }
        $t.uSnow.value = .35 + .45 * (e.length / F0.length),
        e.includes("stable") ? this.figures.setHarnessed(4, n) : n && this.figures.setHarnessed(0, !0)
    }
    setCast(e) {
        e.slice(0, 2).forEach( (o, n) => {
            const s = this.followers[n];
            s && (s.h = o.height,
            s.url !== o.fig && (s.url = o.fig,
            new Bn().load(o.fig, r => {
                if (s.url !== o.fig)
                    return r.dispose();
                r.colorSpace = Lo,
                r.wrapS = r.wrapT = R0,
                r.anisotropy = 4;
                const a = s.mat.map;
                s.mat.map = r,
                a && a !== Ct.white && a.dispose();
                const i = r.image;
                s.aspect = i.width / Math.max(1, i.height),
                s.mesh.count = 1,
                this.followShadow.count = 2
            }
            , void 0, () => {
                s.url === o.fig && (s.mesh.count = 0)
            }
            )))
        }
        )
    }
    behind(e, o) {
        let n = this.santaAt
          , s = e;
        for (let r = this.trail.length - 1; r >= 0; r--) {
            const a = this.trail[r]
              , i = n.distanceTo(a);
            if (i >= s && i > 1e-4)
                return o.copy(n).lerp(a, s / i);
            s -= i,
            n = a
        }
        return o.copy(n)
    }
    setDaylight(e, o) {
        this.dayK = e,
        this.duskK = o,
        this.figMat && (this.figMat.userData.self.value = Jt.lerp(.22, .05, e))
    }
    harnessLit(e) {
        this.figures.setHarnessed(e / 10 * 4)
    }
    ringBell() {
        this.bellSwing = 1
    }
    setStar(e) {
        this.starGoal = e
    }
    santaPose(e) {
        const o = this.santa.geometry.getAttribute("aCell");
        o.setXY(0, e % 2, Math.floor(e / 2)),
        o.needsUpdate = !0
    }
    update(e) {
        this.time += e,
        Us(this.time);
        const o = .4 + .6 * Math.max(1 - this.dayK, this.duskK)
          , n = this.litCur;
        for (let p = 0; p < se; p++)
            n[p] += (this.litGoal[p] - n[p]) * Math.min(1, e * 1.4),
            $t.uLit.value[p] = n[p] * o;
        this.grow.updateWorldMatrix(!0, !1);
        const s = ho.uLamp.value;
        for (let p = 0; p < Oe; p++) {
            const M = this.lampFeet[p];
            if (!M) {
                s[p].set(0, -1e4, 0, 0);
                continue
            }
            const y = this.lampTmp.copy(M.p).applyMatrix4(this.grow.matrixWorld);
            s[p].set(y.x, y.y, y.z, (Jt.smoothstep(n[M.area], .15, .9) * .9 + .1 * n[M.area]) * (1 - .92 * this.dayK))
        }
        this.bellSwing > .001 && (this.bellSwing = Math.max(0, this.bellSwing - e * .35),
        this.bell.rotation.z = Math.sin(this.time * 7) * .5 * this.bellSwing);
        let r = !1;
        if (this.walk) {
            const p = this.walk;
            p.t = Math.min(1, p.t + e / p.dur);
            const M = p.t * p.t * (3 - 2 * p.t);
            this.santaU = p.u0 + (p.u1 - p.u0) * M;
            const y = this.path.getPointAt(Jt.clamp(this.santaU, 0, 1));
            this.santaAt.lerp(gt(y.x, 0, y.z), p.t < .12 ? Math.min(1, e * 8) : 1),
            this.hop += e * 10,
            r = !0,
            p.t >= 1 && (this.walk = null)
        } else
            this.santaAt.distanceTo(this.santaGoal) > .05 ? (this.santaAt.lerp(this.santaGoal, Math.min(1, e * 2.4)),
            this.hop += e * 8,
            r = !0) : this.hop += e * 2.2;
        const a = r ? Math.abs(Math.sin(this.hop)) * .8 : Math.abs(Math.sin(this.hop)) * .12;
        this.beamK += ((r ? 1 : 0) - this.beamK) * Math.min(1, e * 2.5);
        const i = this.groundY(this.santaAt.x, this.santaAt.z);
        if (this.figures.update(e),
        this.figures.riding) {
            const p = this.figures.rider;
            this.santa.setMatrixAt(0, Ut(p.x, p.y - .3, p.z, 0, 3.4, 3.4, 3.4))
        } else
            this.santa.setMatrixAt(0, Ut(this.santaAt.x, i - .05 + a, this.santaAt.z, 0, 5.4, 5.4, 5.4));
        this.santaGlow.position.set(this.santaAt.x, i + .08, this.santaAt.z);
        const c = 1 - this.dayK
          , h = this.beamK * this.spotNear * c;
        this.santaGlow.material.opacity = (.45 + this.spotNear * (.25 + .15 * Math.sin(this.time * 2.2)) + .25 * h) * c,
        this.santaGlow.visible = c > .01,
        this.santaGlow.scale.set(6.5 + 3.5 * h, 1, 6.5 + 3.5 * h),
        this.santaMat.userData.self.value = Jt.lerp(.12, .62 + .22 * this.beamK, c),
        this.santaBeam.mesh.position.set(this.santaAt.x, i + 12, this.santaAt.z),
        this.santaBeam.u.uOpacity.value = (.13 + .17 * this.beamK + .015 * Math.sin(this.time * 1.7)) * this.spotNear * c,
        this.santaBeam.mesh.visible = this.spotNear * c > .01,
        this.santaShadow.visible = !this.figures.riding,
        this.figures.riding && (this.santaGlow.visible = this.santaBeam.mesh.visible = !1),
        this.santaShadow.position.set(this.santaAt.x, i + .06, this.santaAt.z),
        this.santaShadow.scale.set(2.2 - a * .6, 1, 1.4 - a * .4),
        this.santa.instanceMatrix.needsUpdate = !0;
        const l = this.trail[this.trail.length - 1];
        (!l || l.distanceToSquared(this.santaAt) > .09) && (this.trail.push(this.santaAt.clone()),
        this.trail.length > 240 && this.trail.shift());
        const d = !this.walk && this.santaAt.distanceTo(this.santaGoal) < .6;
        this.followers.forEach( (p, M) => {
            if (!p.mesh.count)
                return;
            let y;
            if (!d)
                y = this.behind(M === 0 ? 3 : 5.8, this.tmpV);
            else {
                const z = Math.sign(this.tmpV.copy(this.flank[M]).sub(this.santaGoal).dot(this.flankDir)) || 1;
                y = this.tmpV.copy(p.at).sub(this.santaGoal).dot(this.flankDir) * z < 1 && p.at.distanceTo(this.flank[M]) > 2 ? this.tmpV.copy(this.santaGoal).addScaledVector(this.flankAway, 1.5).addScaledVector(this.flankDir, 1.8 * z) : this.flank[M]
            }
            const S = p.at.distanceTo(y) > .12;
            S && p.at.lerp(y, Math.min(1, e * (d ? 2.2 : 3.6))),
            p.hop += e * (S ? 9.5 : 2);
            const A = S ? Math.abs(Math.sin(p.hop)) * .6 : Math.abs(Math.sin(p.hop)) * .08
              , I = this.groundY(p.at.x, p.at.z)
              , N = p.h * p.aspect;
            p.mesh.setMatrixAt(0, Ut(p.at.x, I - .05 + A, p.at.z, 0, N, p.h, N)),
            p.mesh.instanceMatrix.needsUpdate = !0,
            this.followShadow.setMatrixAt(M, Ut(p.at.x, I + .06, p.at.z, 0, 1.7 - A * .5, 1, 1.1 - A * .3)),
            p.mat.userData.self.value = Jt.lerp(.1, .42, c)
        }
        ),
        this.followShadow.instanceMatrix.needsUpdate = !0,
        this.starK += (this.starGoal - this.starK) * Math.min(1, e * 1.2);
        const f = this.bigTree;
        if (f.star && f.starMat) {
            const p = f.height;
            f.star.position.y = Jt.lerp(-3, p + p * .02, Math.min(1, this.starK * 1.05)),
            f.star.rotation.y = this.time * (.6 + (1 - this.starK) * 2),
            f.starMat.emissiveIntensity = this.starK > .97 ? 3 + Math.sin(this.time * 3) * .6 : this.starK * .8
        }
        this.starK > .97 && (this.cascadeGoal = 1),
        this.cascadeK += (this.cascadeGoal - this.cascadeK) * Math.min(1, e * .45),
        f.setCascade(this.cascadeK * 1.05);
        const g = this.smoke.geometry.attributes.position
          , u = Xt.workshop.pos;
        for (let p = 0; p < 8; p++) {
            const M = (this.time * .25 + p / 8) % 1;
            g.setXYZ(p, u.x - 1.2 + Math.sin(M * 6 + p) * .6 * M, 12.5 + M * 9, u.z - 1.2 + M * 1.5)
        }
        g.needsUpdate = !0,
        this.smoke.material.opacity = .35 + .35 * $t.uLit.value[4]
    }
}
const k0 = ut
  , A0 = (t, e, o, n, s=0) => t.applyMatrix4(new ft().compose(gt(e, o, n), new Qt().setFromAxisAngle(gt(0, 1, 0), s), gt(1, 1, 1)));
function xa() {
    const t = []
      , e = Et.outer - Et.inner
      , o = (Et.outer + Et.inner) / 2
      , n = Et.outer * 2;
    for (let s = 0; s < 4; s++) {
        const r = s * Math.PI / 2
          , a = s % 2 ? n - e * 2 : n
          , i = (p, M) => [Math.sin(r) * M + Math.cos(r) * p, Math.cos(r) * M - Math.sin(r) * p]
          , [c,h] = i(0, o);
        t.push(A0(k0(new Fo(a,Et.h,e,2,.32), "#1f3d2e", 0, .2 + s * .1), c, Et.h / 2, h, r));
        const [l,d] = i(0, Et.inner - .18);
        t.push(A0(k0(new Fo(a - e * 2,.7,.5,1,.15), "#2f5a40", 0), l, .35, d, r));
        const [f,g] = i(0, o);
        t.push(A0(k0(new Kt(a - 1.2,.08,.22), "#c9a45c", 3), f, Et.h + .02, g, r));
        const u = Math.floor(a / 6);
        for (let p = 0; p < u; p++) {
            const [M,y] = i(-a / 2 + (p + .5) * (a / u), o)
              , b = new yt(.2,8,5,0,Math.PI * 2,0,Math.PI / 2);
            b.scale(1, .7, 1),
            t.push(A0(k0(b, "#d9b465", 3), M, Et.h + .05, y))
        }
    }
    for (const [s,r] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        const a = s * (Et.outer - 1.25)
          , i = r * (Et.outer - 1.25);
        t.push(A0(k0(new at(1.05,1.2,Et.h + 1.1,12), "#8e1b24", 0, .3), a, (Et.h + 1.1) / 2, i)),
        t.push(A0(k0(new at(1.25,1.25,.22,12), "#c9a45c", 3), a, Et.h + 1.15, i)),
        t.push(A0(k0(new yt(.62,12,8), "#c9a45c", 3), a, Et.h + 1.75, i))
    }
    return t
}
export {va as Village};

