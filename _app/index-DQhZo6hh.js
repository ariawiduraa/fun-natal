const __vite__mapDeps = (i, m=__vite__mapDeps, d=(m.f || (m.f = ["_app/village-BiCsfc7J.js", "_app/three-BCEJWiw8.js"]))) => i.map(i => d[i]);
var hy = Object.defineProperty;
var fy = (l, i, s) => i in l ? hy(l, i, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: s
}) : l[i] = s;
var V = (l, i, s) => fy(l, typeof i != "symbol" ? i + "" : i, s);
import {B as _i, a as Ri, T as gy, b as DA, c as gp, L as dp, d as Xl, F as Wl, M as Ya, V as js, C as bt, e as ja, S as ba, f as dy, P as my, D as mp, g as Gi, h as pe, I as pp, Q as XA, i as RA, O as bp, j as yp, k as py, l as by, m as no, N as yy, n as vy, o as vp, p as ya, q as Tr, R as eo, r as Ey, s as WA, t as Cy, u as Wu, v as By, w as Fa, x as Ts, y as si, z as ky, A as Iy, E as ut, G as wy, H as My, J as Qy, K as Ep, U as da, W as Cp, X as Qt, Y as Bp, Z as xy, _ as Sy, $ as zy, a0 as Ty, a1 as kp, a2 as Dy, a3 as om, a4 as rm, a5 as cm, a6 as um, a7 as NA, a8 as Ry, a9 as Ny, aa as jy, ab as Ip, ac as Gy, ad as Kt, ae as li, af as Kl, ag as Ly, ah as Uy, ai as wp, aj as to, ak as Am, al as jA, am as GA, an as _y, ao as Hy, ap as Oy, aq as Fy, ar as hm, as as fm, at as LA, au as Pu, av as Mr, aw as Mp, ax as Qp, ay as UA, az as Yl, aA as Jl, aB as Mn, aC as Je, aD as xp, aE as Sp, aF as ri, aG as qy, aH as Ky, aI as Yy, aJ as Jy, aK as Vy, aL as gm, aM as dm, aN as Qr, aO as Qn, aP as Ni, aQ as Xy, aR as Wy, aS as Ds, aT as _A, aU as Py, aV as Rr, aW as PA, aX as mm, aY as Zy, aZ as $y, a_ as ev, a$ as tv, b0 as Zu, b1 as av, b2 as nv, b3 as iv, b4 as sv, b5 as lv, b6 as ov} from "./three-BCEJWiw8.js";
(function() {
    const i = document.createElement("link").relList;
    if (i && i.supports && i.supports("modulepreload"))
        return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]'))
        o(c);
    new MutationObserver(c => {
        for (const u of c)
            if (u.type === "childList")
                for (const A of u.addedNodes)
                    A.tagName === "LINK" && A.rel === "modulepreload" && o(A)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function s(c) {
        const u = {};
        return c.integrity && (u.integrity = c.integrity),
        c.referrerPolicy && (u.referrerPolicy = c.referrerPolicy),
        c.crossOrigin === "use-credentials" ? u.credentials = "include" : c.crossOrigin === "anonymous" ? u.credentials = "omit" : u.credentials = "same-origin",
        u
    }
    function o(c) {
        if (c.ep)
            return;
        c.ep = !0;
        const u = s(c);
        fetch(c.href, u)
    }
}
)();
var $u = {
    exports: {}
}
  , Rl = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pm;
function rv() {
    if (pm)
        return Rl;
    pm = 1;
    var l = Symbol.for("react.transitional.element")
      , i = Symbol.for("react.fragment");
    function s(o, c, u) {
        var A = null;
        if (u !== void 0 && (A = "" + u),
        c.key !== void 0 && (A = "" + c.key),
        "key" in c) {
            u = {};
            for (var f in c)
                f !== "key" && (u[f] = c[f])
        } else
            u = c;
        return c = u.ref,
        {
            $$typeof: l,
            type: o,
            key: A,
            ref: c !== void 0 ? c : null,
            props: u
        }
    }
    return Rl.Fragment = i,
    Rl.jsx = s,
    Rl.jsxs = s,
    Rl
}
var bm;
function cv() {
    return bm || (bm = 1,
    $u.exports = rv()),
    $u.exports
}
var m = cv()
  , eA = {
    exports: {}
}
  , Nl = {}
  , tA = {
    exports: {}
}
  , aA = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ym;
function uv() {
    return ym || (ym = 1,
    (function(l) {
        function i(z, W) {
            var te = z.length;
            z.push(W);
            e: for (; 0 < te; ) {
                var ue = te - 1 >>> 1
                  , ge = z[ue];
                if (0 < c(ge, W))
                    z[ue] = W,
                    z[te] = ge,
                    te = ue;
                else
                    break e
            }
        }
        function s(z) {
            return z.length === 0 ? null : z[0]
        }
        function o(z) {
            if (z.length === 0)
                return null;
            var W = z[0]
              , te = z.pop();
            if (te !== W) {
                z[0] = te;
                e: for (var ue = 0, ge = z.length, I = ge >>> 1; ue < I; ) {
                    var O = 2 * (ue + 1) - 1
                      , $ = z[O]
                      , Ae = O + 1
                      , Ce = z[Ae];
                    if (0 > c($, te))
                        Ae < ge && 0 > c(Ce, $) ? (z[ue] = Ce,
                        z[Ae] = te,
                        ue = Ae) : (z[ue] = $,
                        z[O] = te,
                        ue = O);
                    else if (Ae < ge && 0 > c(Ce, te))
                        z[ue] = Ce,
                        z[Ae] = te,
                        ue = Ae;
                    else
                        break e
                }
            }
            return W
        }
        function c(z, W) {
            var te = z.sortIndex - W.sortIndex;
            return te !== 0 ? te : z.id - W.id
        }
        if (l.unstable_now = void 0,
        typeof performance == "object" && typeof performance.now == "function") {
            var u = performance;
            l.unstable_now = function() {
                return u.now()
            }
        } else {
            var A = Date
              , f = A.now();
            l.unstable_now = function() {
                return A.now() - f
            }
        }
        var d = []
          , g = []
          , y = 1
          , b = null
          , E = 3
          , C = !1
          , k = !1
          , w = !1
          , j = !1
          , Q = typeof setTimeout == "function" ? setTimeout : null
          , B = typeof clearTimeout == "function" ? clearTimeout : null
          , R = typeof setImmediate < "u" ? setImmediate : null;
        function G(z) {
            for (var W = s(g); W !== null; ) {
                if (W.callback === null)
                    o(g);
                else if (W.startTime <= z)
                    o(g),
                    W.sortIndex = W.expirationTime,
                    i(d, W);
                else
                    break;
                W = s(g)
            }
        }
        function U(z) {
            if (w = !1,
            G(z),
            !k)
                if (s(d) !== null)
                    k = !0,
                    se || (se = !0,
                    oe());
                else {
                    var W = s(g);
                    W !== null && ce(U, W.startTime - z)
                }
        }
        var se = !1
          , N = -1
          , K = 5
          , ie = -1;
        function Y() {
            return j ? !0 : !(l.unstable_now() - ie < K)
        }
        function Z() {
            if (j = !1,
            se) {
                var z = l.unstable_now();
                ie = z;
                var W = !0;
                try {
                    e: {
                        k = !1,
                        w && (w = !1,
                        B(N),
                        N = -1),
                        C = !0;
                        var te = E;
                        try {
                            t: {
                                for (G(z),
                                b = s(d); b !== null && !(b.expirationTime > z && Y()); ) {
                                    var ue = b.callback;
                                    if (typeof ue == "function") {
                                        b.callback = null,
                                        E = b.priorityLevel;
                                        var ge = ue(b.expirationTime <= z);
                                        if (z = l.unstable_now(),
                                        typeof ge == "function") {
                                            b.callback = ge,
                                            G(z),
                                            W = !0;
                                            break t
                                        }
                                        b === s(d) && o(d),
                                        G(z)
                                    } else
                                        o(d);
                                    b = s(d)
                                }
                                if (b !== null)
                                    W = !0;
                                else {
                                    var I = s(g);
                                    I !== null && ce(U, I.startTime - z),
                                    W = !1
                                }
                            }
                            break e
                        } finally {
                            b = null,
                            E = te,
                            C = !1
                        }
                        W = void 0
                    }
                } finally {
                    W ? oe() : se = !1
                }
            }
        }
        var oe;
        if (typeof R == "function")
            oe = function() {
                R(Z)
            }
            ;
        else if (typeof MessageChannel < "u") {
            var X = new MessageChannel
              , ne = X.port2;
            X.port1.onmessage = Z,
            oe = function() {
                ne.postMessage(null)
            }
        } else
            oe = function() {
                Q(Z, 0)
            }
            ;
        function ce(z, W) {
            N = Q(function() {
                z(l.unstable_now())
            }, W)
        }
        l.unstable_IdlePriority = 5,
        l.unstable_ImmediatePriority = 1,
        l.unstable_LowPriority = 4,
        l.unstable_NormalPriority = 3,
        l.unstable_Profiling = null,
        l.unstable_UserBlockingPriority = 2,
        l.unstable_cancelCallback = function(z) {
            z.callback = null
        }
        ,
        l.unstable_forceFrameRate = function(z) {
            0 > z || 125 < z ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : K = 0 < z ? Math.floor(1e3 / z) : 5
        }
        ,
        l.unstable_getCurrentPriorityLevel = function() {
            return E
        }
        ,
        l.unstable_next = function(z) {
            switch (E) {
            case 1:
            case 2:
            case 3:
                var W = 3;
                break;
            default:
                W = E
            }
            var te = E;
            E = W;
            try {
                return z()
            } finally {
                E = te
            }
        }
        ,
        l.unstable_requestPaint = function() {
            j = !0
        }
        ,
        l.unstable_runWithPriority = function(z, W) {
            switch (z) {
            case 1:
            case 2:
            case 3:
            case 4:
            case 5:
                break;
            default:
                z = 3
            }
            var te = E;
            E = z;
            try {
                return W()
            } finally {
                E = te
            }
        }
        ,
        l.unstable_scheduleCallback = function(z, W, te) {
            var ue = l.unstable_now();
            switch (typeof te == "object" && te !== null ? (te = te.delay,
            te = typeof te == "number" && 0 < te ? ue + te : ue) : te = ue,
            z) {
            case 1:
                var ge = -1;
                break;
            case 2:
                ge = 250;
                break;
            case 5:
                ge = 1073741823;
                break;
            case 4:
                ge = 1e4;
                break;
            default:
                ge = 5e3
            }
            return ge = te + ge,
            z = {
                id: y++,
                callback: W,
                priorityLevel: z,
                startTime: te,
                expirationTime: ge,
                sortIndex: -1
            },
            te > ue ? (z.sortIndex = te,
            i(g, z),
            s(d) === null && z === s(g) && (w ? (B(N),
            N = -1) : w = !0,
            ce(U, te - ue))) : (z.sortIndex = ge,
            i(d, z),
            k || C || (k = !0,
            se || (se = !0,
            oe()))),
            z
        }
        ,
        l.unstable_shouldYield = Y,
        l.unstable_wrapCallback = function(z) {
            var W = E;
            return function() {
                var te = E;
                E = W;
                try {
                    return z.apply(this, arguments)
                } finally {
                    E = te
                }
            }
        }
    }
    )(aA)),
    aA
}
var vm;
function Av() {
    return vm || (vm = 1,
    tA.exports = uv()),
    tA.exports
}
var nA = {
    exports: {}
}
  , Qe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Em;
function hv() {
    if (Em)
        return Qe;
    Em = 1;
    var l = Symbol.for("react.transitional.element")
      , i = Symbol.for("react.portal")
      , s = Symbol.for("react.fragment")
      , o = Symbol.for("react.strict_mode")
      , c = Symbol.for("react.profiler")
      , u = Symbol.for("react.consumer")
      , A = Symbol.for("react.context")
      , f = Symbol.for("react.forward_ref")
      , d = Symbol.for("react.suspense")
      , g = Symbol.for("react.memo")
      , y = Symbol.for("react.lazy")
      , b = Symbol.for("react.activity")
      , E = Symbol.iterator;
    function C(I) {
        return I === null || typeof I != "object" ? null : (I = E && I[E] || I["@@iterator"],
        typeof I == "function" ? I : null)
    }
    var k = {
        isMounted: function() {
            return !1
        },
        enqueueForceUpdate: function() {},
        enqueueReplaceState: function() {},
        enqueueSetState: function() {}
    }
      , w = Object.assign
      , j = {};
    function Q(I, O, $) {
        this.props = I,
        this.context = O,
        this.refs = j,
        this.updater = $ || k
    }
    Q.prototype.isReactComponent = {},
    Q.prototype.setState = function(I, O) {
        if (typeof I != "object" && typeof I != "function" && I != null)
            throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, I, O, "setState")
    }
    ,
    Q.prototype.forceUpdate = function(I) {
        this.updater.enqueueForceUpdate(this, I, "forceUpdate")
    }
    ;
    function B() {}
    B.prototype = Q.prototype;
    function R(I, O, $) {
        this.props = I,
        this.context = O,
        this.refs = j,
        this.updater = $ || k
    }
    var G = R.prototype = new B;
    G.constructor = R,
    w(G, Q.prototype),
    G.isPureReactComponent = !0;
    var U = Array.isArray;
    function se() {}
    var N = {
        H: null,
        A: null,
        T: null,
        S: null
    }
      , K = Object.prototype.hasOwnProperty;
    function ie(I, O, $) {
        var Ae = $.ref;
        return {
            $$typeof: l,
            type: I,
            key: O,
            ref: Ae !== void 0 ? Ae : null,
            props: $
        }
    }
    function Y(I, O) {
        return ie(I.type, O, I.props)
    }
    function Z(I) {
        return typeof I == "object" && I !== null && I.$$typeof === l
    }
    function oe(I) {
        var O = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + I.replace(/[=:]/g, function($) {
            return O[$]
        })
    }
    var X = /\/+/g;
    function ne(I, O) {
        return typeof I == "object" && I !== null && I.key != null ? oe("" + I.key) : O.toString(36)
    }
    function ce(I) {
        switch (I.status) {
        case "fulfilled":
            return I.value;
        case "rejected":
            throw I.reason;
        default:
            switch (typeof I.status == "string" ? I.then(se, se) : (I.status = "pending",
            I.then(function(O) {
                I.status === "pending" && (I.status = "fulfilled",
                I.value = O)
            }, function(O) {
                I.status === "pending" && (I.status = "rejected",
                I.reason = O)
            })),
            I.status) {
            case "fulfilled":
                return I.value;
            case "rejected":
                throw I.reason
            }
        }
        throw I
    }
    function z(I, O, $, Ae, Ce) {
        var de = typeof I;
        (de === "undefined" || de === "boolean") && (I = null);
        var Me = !1;
        if (I === null)
            Me = !0;
        else
            switch (de) {
            case "bigint":
            case "string":
            case "number":
                Me = !0;
                break;
            case "object":
                switch (I.$$typeof) {
                case l:
                case i:
                    Me = !0;
                    break;
                case y:
                    return Me = I._init,
                    z(Me(I._payload), O, $, Ae, Ce)
                }
            }
        if (Me)
            return Ce = Ce(I),
            Me = Ae === "" ? "." + ne(I, 0) : Ae,
            U(Ce) ? ($ = "",
            Me != null && ($ = Me.replace(X, "$&/") + "/"),
            z(Ce, O, $, "", function(_t) {
                return _t
            })) : Ce != null && (Z(Ce) && (Ce = Y(Ce, $ + (Ce.key == null || I && I.key === Ce.key ? "" : ("" + Ce.key).replace(X, "$&/") + "/") + Me)),
            O.push(Ce)),
            1;
        Me = 0;
        var it = Ae === "" ? "." : Ae + ":";
        if (U(I))
            for (var qe = 0; qe < I.length; qe++)
                Ae = I[qe],
                de = it + ne(Ae, qe),
                Me += z(Ae, O, $, de, Ce);
        else if (qe = C(I),
        typeof qe == "function")
            for (I = qe.call(I),
            qe = 0; !(Ae = I.next()).done; )
                Ae = Ae.value,
                de = it + ne(Ae, qe++),
                Me += z(Ae, O, $, de, Ce);
        else if (de === "object") {
            if (typeof I.then == "function")
                return z(ce(I), O, $, Ae, Ce);
            throw O = String(I),
            Error("Objects are not valid as a React child (found: " + (O === "[object Object]" ? "object with keys {" + Object.keys(I).join(", ") + "}" : O) + "). If you meant to render a collection of children, use an array instead.")
        }
        return Me
    }
    function W(I, O, $) {
        if (I == null)
            return I;
        var Ae = []
          , Ce = 0;
        return z(I, Ae, "", "", function(de) {
            return O.call($, de, Ce++)
        }),
        Ae
    }
    function te(I) {
        if (I._status === -1) {
            var O = I._result;
            O = O(),
            O.then(function($) {
                (I._status === 0 || I._status === -1) && (I._status = 1,
                I._result = $)
            }, function($) {
                (I._status === 0 || I._status === -1) && (I._status = 2,
                I._result = $)
            }),
            I._status === -1 && (I._status = 0,
            I._result = O)
        }
        if (I._status === 1)
            return I._result.default;
        throw I._result
    }
    var ue = typeof reportError == "function" ? reportError : function(I) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var O = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof I == "object" && I !== null && typeof I.message == "string" ? String(I.message) : String(I),
                error: I
            });
            if (!window.dispatchEvent(O))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", I);
            return
        }
        console.error(I)
    }
      , ge = {
        map: W,
        forEach: function(I, O, $) {
            W(I, function() {
                O.apply(this, arguments)
            }, $)
        },
        count: function(I) {
            var O = 0;
            return W(I, function() {
                O++
            }),
            O
        },
        toArray: function(I) {
            return W(I, function(O) {
                return O
            }) || []
        },
        only: function(I) {
            if (!Z(I))
                throw Error("React.Children.only expected to receive a single React element child.");
            return I
        }
    };
    return Qe.Activity = b,
    Qe.Children = ge,
    Qe.Component = Q,
    Qe.Fragment = s,
    Qe.Profiler = c,
    Qe.PureComponent = R,
    Qe.StrictMode = o,
    Qe.Suspense = d,
    Qe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = N,
    Qe.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(I) {
            return N.H.useMemoCache(I)
        }
    },
    Qe.cache = function(I) {
        return function() {
            return I.apply(null, arguments)
        }
    }
    ,
    Qe.cacheSignal = function() {
        return null
    }
    ,
    Qe.cloneElement = function(I, O, $) {
        if (I == null)
            throw Error("The argument must be a React element, but you passed " + I + ".");
        var Ae = w({}, I.props)
          , Ce = I.key;
        if (O != null)
            for (de in O.key !== void 0 && (Ce = "" + O.key),
            O)
                !K.call(O, de) || de === "key" || de === "__self" || de === "__source" || de === "ref" && O.ref === void 0 || (Ae[de] = O[de]);
        var de = arguments.length - 2;
        if (de === 1)
            Ae.children = $;
        else if (1 < de) {
            for (var Me = Array(de), it = 0; it < de; it++)
                Me[it] = arguments[it + 2];
            Ae.children = Me
        }
        return ie(I.type, Ce, Ae)
    }
    ,
    Qe.createContext = function(I) {
        return I = {
            $$typeof: A,
            _currentValue: I,
            _currentValue2: I,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        },
        I.Provider = I,
        I.Consumer = {
            $$typeof: u,
            _context: I
        },
        I
    }
    ,
    Qe.createElement = function(I, O, $) {
        var Ae, Ce = {}, de = null;
        if (O != null)
            for (Ae in O.key !== void 0 && (de = "" + O.key),
            O)
                K.call(O, Ae) && Ae !== "key" && Ae !== "__self" && Ae !== "__source" && (Ce[Ae] = O[Ae]);
        var Me = arguments.length - 2;
        if (Me === 1)
            Ce.children = $;
        else if (1 < Me) {
            for (var it = Array(Me), qe = 0; qe < Me; qe++)
                it[qe] = arguments[qe + 2];
            Ce.children = it
        }
        if (I && I.defaultProps)
            for (Ae in Me = I.defaultProps,
            Me)
                Ce[Ae] === void 0 && (Ce[Ae] = Me[Ae]);
        return ie(I, de, Ce)
    }
    ,
    Qe.createRef = function() {
        return {
            current: null
        }
    }
    ,
    Qe.forwardRef = function(I) {
        return {
            $$typeof: f,
            render: I
        }
    }
    ,
    Qe.isValidElement = Z,
    Qe.lazy = function(I) {
        return {
            $$typeof: y,
            _payload: {
                _status: -1,
                _result: I
            },
            _init: te
        }
    }
    ,
    Qe.memo = function(I, O) {
        return {
            $$typeof: g,
            type: I,
            compare: O === void 0 ? null : O
        }
    }
    ,
    Qe.startTransition = function(I) {
        var O = N.T
          , $ = {};
        N.T = $;
        try {
            var Ae = I()
              , Ce = N.S;
            Ce !== null && Ce($, Ae),
            typeof Ae == "object" && Ae !== null && typeof Ae.then == "function" && Ae.then(se, ue)
        } catch (de) {
            ue(de)
        } finally {
            O !== null && $.types !== null && (O.types = $.types),
            N.T = O
        }
    }
    ,
    Qe.unstable_useCacheRefresh = function() {
        return N.H.useCacheRefresh()
    }
    ,
    Qe.use = function(I) {
        return N.H.use(I)
    }
    ,
    Qe.useActionState = function(I, O, $) {
        return N.H.useActionState(I, O, $)
    }
    ,
    Qe.useCallback = function(I, O) {
        return N.H.useCallback(I, O)
    }
    ,
    Qe.useContext = function(I) {
        return N.H.useContext(I)
    }
    ,
    Qe.useDebugValue = function() {}
    ,
    Qe.useDeferredValue = function(I, O) {
        return N.H.useDeferredValue(I, O)
    }
    ,
    Qe.useEffect = function(I, O) {
        return N.H.useEffect(I, O)
    }
    ,
    Qe.useEffectEvent = function(I) {
        return N.H.useEffectEvent(I)
    }
    ,
    Qe.useId = function() {
        return N.H.useId()
    }
    ,
    Qe.useImperativeHandle = function(I, O, $) {
        return N.H.useImperativeHandle(I, O, $)
    }
    ,
    Qe.useInsertionEffect = function(I, O) {
        return N.H.useInsertionEffect(I, O)
    }
    ,
    Qe.useLayoutEffect = function(I, O) {
        return N.H.useLayoutEffect(I, O)
    }
    ,
    Qe.useMemo = function(I, O) {
        return N.H.useMemo(I, O)
    }
    ,
    Qe.useOptimistic = function(I, O) {
        return N.H.useOptimistic(I, O)
    }
    ,
    Qe.useReducer = function(I, O, $) {
        return N.H.useReducer(I, O, $)
    }
    ,
    Qe.useRef = function(I) {
        return N.H.useRef(I)
    }
    ,
    Qe.useState = function(I) {
        return N.H.useState(I)
    }
    ,
    Qe.useSyncExternalStore = function(I, O, $) {
        return N.H.useSyncExternalStore(I, O, $)
    }
    ,
    Qe.useTransition = function() {
        return N.H.useTransition()
    }
    ,
    Qe.version = "19.2.0",
    Qe
}
var Cm;
function ZA() {
    return Cm || (Cm = 1,
    nA.exports = hv()),
    nA.exports
}
var iA = {
    exports: {}
}
  , Gt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Bm;
function fv() {
    if (Bm)
        return Gt;
    Bm = 1;
    var l = ZA();
    function i(d) {
        var g = "https://react.dev/errors/" + d;
        if (1 < arguments.length) {
            g += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var y = 2; y < arguments.length; y++)
                g += "&args[]=" + encodeURIComponent(arguments[y])
        }
        return "Minified React error #" + d + "; visit " + g + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function s() {}
    var o = {
        d: {
            f: s,
            r: function() {
                throw Error(i(522))
            },
            D: s,
            C: s,
            L: s,
            m: s,
            X: s,
            S: s,
            M: s
        },
        p: 0,
        findDOMNode: null
    }
      , c = Symbol.for("react.portal");
    function u(d, g, y) {
        var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: b == null ? null : "" + b,
            children: d,
            containerInfo: g,
            implementation: y
        }
    }
    var A = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function f(d, g) {
        if (d === "font")
            return "";
        if (typeof g == "string")
            return g === "use-credentials" ? g : ""
    }
    return Gt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o,
    Gt.createPortal = function(d, g) {
        var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!g || g.nodeType !== 1 && g.nodeType !== 9 && g.nodeType !== 11)
            throw Error(i(299));
        return u(d, g, null, y)
    }
    ,
    Gt.flushSync = function(d) {
        var g = A.T
          , y = o.p;
        try {
            if (A.T = null,
            o.p = 2,
            d)
                return d()
        } finally {
            A.T = g,
            o.p = y,
            o.d.f()
        }
    }
    ,
    Gt.preconnect = function(d, g) {
        typeof d == "string" && (g ? (g = g.crossOrigin,
        g = typeof g == "string" ? g === "use-credentials" ? g : "" : void 0) : g = null,
        o.d.C(d, g))
    }
    ,
    Gt.prefetchDNS = function(d) {
        typeof d == "string" && o.d.D(d)
    }
    ,
    Gt.preinit = function(d, g) {
        if (typeof d == "string" && g && typeof g.as == "string") {
            var y = g.as
              , b = f(y, g.crossOrigin)
              , E = typeof g.integrity == "string" ? g.integrity : void 0
              , C = typeof g.fetchPriority == "string" ? g.fetchPriority : void 0;
            y === "style" ? o.d.S(d, typeof g.precedence == "string" ? g.precedence : void 0, {
                crossOrigin: b,
                integrity: E,
                fetchPriority: C
            }) : y === "script" && o.d.X(d, {
                crossOrigin: b,
                integrity: E,
                fetchPriority: C,
                nonce: typeof g.nonce == "string" ? g.nonce : void 0
            })
        }
    }
    ,
    Gt.preinitModule = function(d, g) {
        if (typeof d == "string")
            if (typeof g == "object" && g !== null) {
                if (g.as == null || g.as === "script") {
                    var y = f(g.as, g.crossOrigin);
                    o.d.M(d, {
                        crossOrigin: y,
                        integrity: typeof g.integrity == "string" ? g.integrity : void 0,
                        nonce: typeof g.nonce == "string" ? g.nonce : void 0
                    })
                }
            } else
                g == null && o.d.M(d)
    }
    ,
    Gt.preload = function(d, g) {
        if (typeof d == "string" && typeof g == "object" && g !== null && typeof g.as == "string") {
            var y = g.as
              , b = f(y, g.crossOrigin);
            o.d.L(d, y, {
                crossOrigin: b,
                integrity: typeof g.integrity == "string" ? g.integrity : void 0,
                nonce: typeof g.nonce == "string" ? g.nonce : void 0,
                type: typeof g.type == "string" ? g.type : void 0,
                fetchPriority: typeof g.fetchPriority == "string" ? g.fetchPriority : void 0,
                referrerPolicy: typeof g.referrerPolicy == "string" ? g.referrerPolicy : void 0,
                imageSrcSet: typeof g.imageSrcSet == "string" ? g.imageSrcSet : void 0,
                imageSizes: typeof g.imageSizes == "string" ? g.imageSizes : void 0,
                media: typeof g.media == "string" ? g.media : void 0
            })
        }
    }
    ,
    Gt.preloadModule = function(d, g) {
        if (typeof d == "string")
            if (g) {
                var y = f(g.as, g.crossOrigin);
                o.d.m(d, {
                    as: typeof g.as == "string" && g.as !== "script" ? g.as : void 0,
                    crossOrigin: y,
                    integrity: typeof g.integrity == "string" ? g.integrity : void 0
                })
            } else
                o.d.m(d)
    }
    ,
    Gt.requestFormReset = function(d) {
        o.d.r(d)
    }
    ,
    Gt.unstable_batchedUpdates = function(d, g) {
        return d(g)
    }
    ,
    Gt.useFormState = function(d, g, y) {
        return A.H.useFormState(d, g, y)
    }
    ,
    Gt.useFormStatus = function() {
        return A.H.useHostTransitionStatus()
    }
    ,
    Gt.version = "19.2.0",
    Gt
}
var km;
function zp() {
    if (km)
        return iA.exports;
    km = 1;
    function l() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)
            } catch (i) {
                console.error(i)
            }
    }
    return l(),
    iA.exports = fv(),
    iA.exports
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Im;
function gv() {
    if (Im)
        return Nl;
    Im = 1;
    var l = Av()
      , i = ZA()
      , s = zp();
    function o(e) {
        var t = "https://react.dev/errors/" + e;
        if (1 < arguments.length) {
            t += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var a = 2; a < arguments.length; a++)
                t += "&args[]=" + encodeURIComponent(arguments[a])
        }
        return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }
    function c(e) {
        return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
    }
    function u(e) {
        var t = e
          , a = e;
        if (e.alternate)
            for (; t.return; )
                t = t.return;
        else {
            e = t;
            do
                t = e,
                (t.flags & 4098) !== 0 && (a = t.return),
                e = t.return;
            while (e)
        }
        return t.tag === 3 ? a : null
    }
    function A(e) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function f(e) {
        if (e.tag === 31) {
            var t = e.memoizedState;
            if (t === null && (e = e.alternate,
            e !== null && (t = e.memoizedState)),
            t !== null)
                return t.dehydrated
        }
        return null
    }
    function d(e) {
        if (u(e) !== e)
            throw Error(o(188))
    }
    function g(e) {
        var t = e.alternate;
        if (!t) {
            if (t = u(e),
            t === null)
                throw Error(o(188));
            return t !== e ? null : e
        }
        for (var a = e, n = t; ; ) {
            var r = a.return;
            if (r === null)
                break;
            var h = r.alternate;
            if (h === null) {
                if (n = r.return,
                n !== null) {
                    a = n;
                    continue
                }
                break
            }
            if (r.child === h.child) {
                for (h = r.child; h; ) {
                    if (h === a)
                        return d(r),
                        e;
                    if (h === n)
                        return d(r),
                        t;
                    h = h.sibling
                }
                throw Error(o(188))
            }
            if (a.return !== n.return)
                a = r,
                n = h;
            else {
                for (var p = !1, v = r.child; v; ) {
                    if (v === a) {
                        p = !0,
                        a = r,
                        n = h;
                        break
                    }
                    if (v === n) {
                        p = !0,
                        n = r,
                        a = h;
                        break
                    }
                    v = v.sibling
                }
                if (!p) {
                    for (v = h.child; v; ) {
                        if (v === a) {
                            p = !0,
                            a = h,
                            n = r;
                            break
                        }
                        if (v === n) {
                            p = !0,
                            n = h,
                            a = r;
                            break
                        }
                        v = v.sibling
                    }
                    if (!p)
                        throw Error(o(189))
                }
            }
            if (a.alternate !== n)
                throw Error(o(190))
        }
        if (a.tag !== 3)
            throw Error(o(188));
        return a.stateNode.current === a ? e : t
    }
    function y(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e;
        for (e = e.child; e !== null; ) {
            if (t = y(e),
            t !== null)
                return t;
            e = e.sibling
        }
        return null
    }
    var b = Object.assign
      , E = Symbol.for("react.element")
      , C = Symbol.for("react.transitional.element")
      , k = Symbol.for("react.portal")
      , w = Symbol.for("react.fragment")
      , j = Symbol.for("react.strict_mode")
      , Q = Symbol.for("react.profiler")
      , B = Symbol.for("react.consumer")
      , R = Symbol.for("react.context")
      , G = Symbol.for("react.forward_ref")
      , U = Symbol.for("react.suspense")
      , se = Symbol.for("react.suspense_list")
      , N = Symbol.for("react.memo")
      , K = Symbol.for("react.lazy")
      , ie = Symbol.for("react.activity")
      , Y = Symbol.for("react.memo_cache_sentinel")
      , Z = Symbol.iterator;
    function oe(e) {
        return e === null || typeof e != "object" ? null : (e = Z && e[Z] || e["@@iterator"],
        typeof e == "function" ? e : null)
    }
    var X = Symbol.for("react.client.reference");
    function ne(e) {
        if (e == null)
            return null;
        if (typeof e == "function")
            return e.$$typeof === X ? null : e.displayName || e.name || null;
        if (typeof e == "string")
            return e;
        switch (e) {
        case w:
            return "Fragment";
        case Q:
            return "Profiler";
        case j:
            return "StrictMode";
        case U:
            return "Suspense";
        case se:
            return "SuspenseList";
        case ie:
            return "Activity"
        }
        if (typeof e == "object")
            switch (e.$$typeof) {
            case k:
                return "Portal";
            case R:
                return e.displayName || "Context";
            case B:
                return (e._context.displayName || "Context") + ".Consumer";
            case G:
                var t = e.render;
                return e = e.displayName,
                e || (e = t.displayName || t.name || "",
                e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
                e;
            case N:
                return t = e.displayName || null,
                t !== null ? t : ne(e.type) || "Memo";
            case K:
                t = e._payload,
                e = e._init;
                try {
                    return ne(e(t))
                } catch {}
            }
        return null
    }
    var ce = Array.isArray
      , z = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , W = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE
      , te = {
        pending: !1,
        data: null,
        method: null,
        action: null
    }
      , ue = []
      , ge = -1;
    function I(e) {
        return {
            current: e
        }
    }
    function O(e) {
        0 > ge || (e.current = ue[ge],
        ue[ge] = null,
        ge--)
    }
    function $(e, t) {
        ge++,
        ue[ge] = e.current,
        e.current = t
    }
    var Ae = I(null)
      , Ce = I(null)
      , de = I(null)
      , Me = I(null);
    function it(e, t) {
        switch ($(de, t),
        $(Ce, e),
        $(Ae, null),
        t.nodeType) {
        case 9:
        case 11:
            e = (e = t.documentElement) && (e = e.namespaceURI) ? Sd(e) : 0;
            break;
        default:
            if (e = t.tagName,
            t = t.namespaceURI)
                t = Sd(t),
                e = zd(t, e);
            else
                switch (e) {
                case "svg":
                    e = 1;
                    break;
                case "math":
                    e = 2;
                    break;
                default:
                    e = 0
                }
        }
        O(Ae),
        $(Ae, e)
    }
    function qe() {
        O(Ae),
        O(Ce),
        O(de)
    }
    function _t(e) {
        e.memoizedState !== null && $(Me, e);
        var t = Ae.current
          , a = zd(t, e.type);
        t !== a && ($(Ce, e),
        $(Ae, a))
    }
    function tn(e) {
        Ce.current === e && (O(Ae),
        O(Ce)),
        Me.current === e && (O(Me),
        Sl._currentValue = te)
    }
    var xn, ci;
    function Ht(e) {
        if (xn === void 0)
            try {
                throw Error()
            } catch (a) {
                var t = a.stack.trim().match(/\n( *(at )?)/);
                xn = t && t[1] || "",
                ci = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : ""
            }
        return `
` + xn + e + ci
    }
    var tt = !1;
    function an(e, t) {
        if (!e || tt)
            return "";
        tt = !0;
        var a = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var n = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (t) {
                            var ae = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(ae.prototype, "props", {
                                set: function() {
                                    throw Error()
                                }
                            }),
                            typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(ae, [])
                                } catch (J) {
                                    var q = J
                                }
                                Reflect.construct(e, [], ae)
                            } else {
                                try {
                                    ae.call()
                                } catch (J) {
                                    q = J
                                }
                                e.call(ae.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (J) {
                                q = J
                            }
                            (ae = e()) && typeof ae.catch == "function" && ae.catch(function() {})
                        }
                    } catch (J) {
                        if (J && q && typeof J.stack == "string")
                            return [J.stack, q.stack]
                    }
                    return [null, null]
                }
            };
            n.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var r = Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot, "name");
            r && r.configurable && Object.defineProperty(n.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var h = n.DetermineComponentFrameRoot()
              , p = h[0]
              , v = h[1];
            if (p && v) {
                var S = p.split(`
`)
                  , H = v.split(`
`);
                for (r = n = 0; n < S.length && !S[n].includes("DetermineComponentFrameRoot"); )
                    n++;
                for (; r < H.length && !H[r].includes("DetermineComponentFrameRoot"); )
                    r++;
                if (n === S.length || r === H.length)
                    for (n = S.length - 1,
                    r = H.length - 1; 1 <= n && 0 <= r && S[n] !== H[r]; )
                        r--;
                for (; 1 <= n && 0 <= r; n--,
                r--)
                    if (S[n] !== H[r]) {
                        if (n !== 1 || r !== 1)
                            do
                                if (n--,
                                r--,
                                0 > r || S[n] !== H[r]) {
                                    var P = `
` + S[n].replace(" at new ", " at ");
                                    return e.displayName && P.includes("<anonymous>") && (P = P.replace("<anonymous>", e.displayName)),
                                    P
                                }
                            while (1 <= n && 0 <= r);
                        break
                    }
            }
        } finally {
            tt = !1,
            Error.prepareStackTrace = a
        }
        return (a = e ? e.displayName || e.name : "") ? Ht(a) : ""
    }
    function he(e, t) {
        switch (e.tag) {
        case 26:
        case 27:
        case 5:
            return Ht(e.type);
        case 16:
            return Ht("Lazy");
        case 13:
            return e.child !== t && t !== null ? Ht("Suspense Fallback") : Ht("Suspense");
        case 19:
            return Ht("SuspenseList");
        case 0:
        case 15:
            return an(e.type, !1);
        case 11:
            return an(e.type.render, !1);
        case 1:
            return an(e.type, !0);
        case 31:
            return Ht("Activity");
        default:
            return ""
        }
    }
    function x(e) {
        try {
            var t = ""
              , a = null;
            do
                t += he(e, a),
                a = e,
                e = e.return;
            while (e);
            return t
        } catch (n) {
            return `
Error generating stack: ` + n.message + `
` + n.stack
        }
    }
    var F = Object.prototype.hasOwnProperty
      , le = l.unstable_scheduleCallback
      , ye = l.unstable_cancelCallback
      , xe = l.unstable_shouldYield
      , ke = l.unstable_requestPaint
      , ve = l.unstable_now
      , At = l.unstable_getCurrentPriorityLevel
      , Ie = l.unstable_ImmediatePriority
      , ht = l.unstable_UserBlockingPriority
      , we = l.unstable_NormalPriority
      , dt = l.unstable_LowPriority
      , ia = l.unstable_IdlePriority
      , La = l.log
      , Yt = l.unstable_setDisableYieldValue
      , Bt = null
      , at = null;
    function Ye(e) {
        if (typeof La == "function" && Yt(e),
        at && typeof at.setStrictMode == "function")
            try {
                at.setStrictMode(Bt, e)
            } catch {}
    }
    var Te = Math.clz32 ? Math.clz32 : sa
      , Ua = Math.log
      , nn = Math.LN2;
    function sa(e) {
        return e >>>= 0,
        e === 0 ? 32 : 31 - (Ua(e) / nn | 0) | 0
    }
    var la = 256
      , Sn = 262144
      , oo = 4194304;
    function ui(e) {
        var t = e & 42;
        if (t !== 0)
            return t;
        switch (e & -e) {
        case 1:
            return 1;
        case 2:
            return 2;
        case 4:
            return 4;
        case 8:
            return 8;
        case 16:
            return 16;
        case 32:
            return 32;
        case 64:
            return 64;
        case 128:
            return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
            return e & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return e & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return e & 62914560;
        case 67108864:
            return 67108864;
        case 134217728:
            return 134217728;
        case 268435456:
            return 268435456;
        case 536870912:
            return 536870912;
        case 1073741824:
            return 0;
        default:
            return e
        }
    }
    function ro(e, t, a) {
        var n = e.pendingLanes;
        if (n === 0)
            return 0;
        var r = 0
          , h = e.suspendedLanes
          , p = e.pingedLanes;
        e = e.warmLanes;
        var v = n & 134217727;
        return v !== 0 ? (n = v & ~h,
        n !== 0 ? r = ui(n) : (p &= v,
        p !== 0 ? r = ui(p) : a || (a = v & ~e,
        a !== 0 && (r = ui(a))))) : (v = n & ~h,
        v !== 0 ? r = ui(v) : p !== 0 ? r = ui(p) : a || (a = n & ~e,
        a !== 0 && (r = ui(a)))),
        r === 0 ? 0 : t !== 0 && t !== r && (t & h) === 0 && (h = r & -r,
        a = t & -t,
        h >= a || h === 32 && (a & 4194048) !== 0) ? t : r
    }
    function Fs(e, t) {
        return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
    }
    function $b(e, t) {
        switch (e) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
            return t + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
            return t + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
            return -1;
        default:
            return -1
        }
    }
    function uh() {
        var e = oo;
        return oo <<= 1,
        (oo & 62914560) === 0 && (oo = 4194304),
        e
    }
    function Lr(e) {
        for (var t = [], a = 0; 31 > a; a++)
            t.push(e);
        return t
    }
    function qs(e, t) {
        e.pendingLanes |= t,
        t !== 268435456 && (e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0)
    }
    function e1(e, t, a, n, r, h) {
        var p = e.pendingLanes;
        e.pendingLanes = a,
        e.suspendedLanes = 0,
        e.pingedLanes = 0,
        e.warmLanes = 0,
        e.expiredLanes &= a,
        e.entangledLanes &= a,
        e.errorRecoveryDisabledLanes &= a,
        e.shellSuspendCounter = 0;
        var v = e.entanglements
          , S = e.expirationTimes
          , H = e.hiddenUpdates;
        for (a = p & ~a; 0 < a; ) {
            var P = 31 - Te(a)
              , ae = 1 << P;
            v[P] = 0,
            S[P] = -1;
            var q = H[P];
            if (q !== null)
                for (H[P] = null,
                P = 0; P < q.length; P++) {
                    var J = q[P];
                    J !== null && (J.lane &= -536870913)
                }
            a &= ~ae
        }
        n !== 0 && Ah(e, n, 0),
        h !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= h & ~(p & ~t))
    }
    function Ah(e, t, a) {
        e.pendingLanes |= t,
        e.suspendedLanes &= ~t;
        var n = 31 - Te(t);
        e.entangledLanes |= t,
        e.entanglements[n] = e.entanglements[n] | 1073741824 | a & 261930
    }
    function hh(e, t) {
        var a = e.entangledLanes |= t;
        for (e = e.entanglements; a; ) {
            var n = 31 - Te(a)
              , r = 1 << n;
            r & t | e[n] & t && (e[n] |= t),
            a &= ~r
        }
    }
    function fh(e, t) {
        var a = t & -t;
        return a = (a & 42) !== 0 ? 1 : Ur(a),
        (a & (e.suspendedLanes | t)) !== 0 ? 0 : a
    }
    function Ur(e) {
        switch (e) {
        case 2:
            e = 1;
            break;
        case 8:
            e = 4;
            break;
        case 32:
            e = 16;
            break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
            e = 128;
            break;
        case 268435456:
            e = 134217728;
            break;
        default:
            e = 0
        }
        return e
    }
    function _r(e) {
        return e &= -e,
        2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }
    function gh() {
        var e = W.p;
        return e !== 0 ? e : (e = window.event,
        e === void 0 ? 32 : em(e.type))
    }
    function dh(e, t) {
        var a = W.p;
        try {
            return W.p = e,
            t()
        } finally {
            W.p = a
        }
    }
    var zn = Math.random().toString(36).slice(2)
      , zt = "__reactFiber$" + zn
      , Jt = "__reactProps$" + zn
      , Hi = "__reactContainer$" + zn
      , Hr = "__reactEvents$" + zn
      , t1 = "__reactListeners$" + zn
      , a1 = "__reactHandles$" + zn
      , mh = "__reactResources$" + zn
      , Ks = "__reactMarker$" + zn;
    function Or(e) {
        delete e[zt],
        delete e[Jt],
        delete e[Hr],
        delete e[t1],
        delete e[a1]
    }
    function Oi(e) {
        var t = e[zt];
        if (t)
            return t;
        for (var a = e.parentNode; a; ) {
            if (t = a[Hi] || a[zt]) {
                if (a = t.alternate,
                t.child !== null || a !== null && a.child !== null)
                    for (e = Ld(e); e !== null; ) {
                        if (a = e[zt])
                            return a;
                        e = Ld(e)
                    }
                return t
            }
            e = a,
            a = e.parentNode
        }
        return null
    }
    function Fi(e) {
        if (e = e[zt] || e[Hi]) {
            var t = e.tag;
            if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
                return e
        }
        return null
    }
    function Ys(e) {
        var t = e.tag;
        if (t === 5 || t === 26 || t === 27 || t === 6)
            return e.stateNode;
        throw Error(o(33))
    }
    function qi(e) {
        var t = e[mh];
        return t || (t = e[mh] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }),
        t
    }
    function wt(e) {
        e[Ks] = !0
    }
    var ph = new Set
      , bh = {};
    function Ai(e, t) {
        Ki(e, t),
        Ki(e + "Capture", t)
    }
    function Ki(e, t) {
        for (bh[e] = t,
        e = 0; e < t.length; e++)
            ph.add(t[e])
    }
    var n1 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$")
      , yh = {}
      , vh = {};
    function i1(e) {
        return F.call(vh, e) ? !0 : F.call(yh, e) ? !1 : n1.test(e) ? vh[e] = !0 : (yh[e] = !0,
        !1)
    }
    function co(e, t, a) {
        if (i1(t))
            if (a === null)
                e.removeAttribute(t);
            else {
                switch (typeof a) {
                case "undefined":
                case "function":
                case "symbol":
                    e.removeAttribute(t);
                    return;
                case "boolean":
                    var n = t.toLowerCase().slice(0, 5);
                    if (n !== "data-" && n !== "aria-") {
                        e.removeAttribute(t);
                        return
                    }
                }
                e.setAttribute(t, "" + a)
            }
    }
    function uo(e, t, a) {
        if (a === null)
            e.removeAttribute(t);
        else {
            switch (typeof a) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(t);
                return
            }
            e.setAttribute(t, "" + a)
        }
    }
    function sn(e, t, a, n) {
        if (n === null)
            e.removeAttribute(a);
        else {
            switch (typeof n) {
            case "undefined":
            case "function":
            case "symbol":
            case "boolean":
                e.removeAttribute(a);
                return
            }
            e.setAttributeNS(t, a, "" + n)
        }
    }
    function va(e) {
        switch (typeof e) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
            return e;
        case "object":
            return e;
        default:
            return ""
        }
    }
    function Eh(e) {
        var t = e.type;
        return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
    }
    function s1(e, t, a) {
        var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
        if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var r = n.get
              , h = n.set;
            return Object.defineProperty(e, t, {
                configurable: !0,
                get: function() {
                    return r.call(this)
                },
                set: function(p) {
                    a = "" + p,
                    h.call(this, p)
                }
            }),
            Object.defineProperty(e, t, {
                enumerable: n.enumerable
            }),
            {
                getValue: function() {
                    return a
                },
                setValue: function(p) {
                    a = "" + p
                },
                stopTracking: function() {
                    e._valueTracker = null,
                    delete e[t]
                }
            }
        }
    }
    function Fr(e) {
        if (!e._valueTracker) {
            var t = Eh(e) ? "checked" : "value";
            e._valueTracker = s1(e, t, "" + e[t])
        }
    }
    function Ch(e) {
        if (!e)
            return !1;
        var t = e._valueTracker;
        if (!t)
            return !0;
        var a = t.getValue()
          , n = "";
        return e && (n = Eh(e) ? e.checked ? "true" : "false" : e.value),
        e = n,
        e !== a ? (t.setValue(e),
        !0) : !1
    }
    function Ao(e) {
        if (e = e || (typeof document < "u" ? document : void 0),
        typeof e > "u")
            return null;
        try {
            return e.activeElement || e.body
        } catch {
            return e.body
        }
    }
    var l1 = /[\n"\\]/g;
    function Ea(e) {
        return e.replace(l1, function(t) {
            return "\\" + t.charCodeAt(0).toString(16) + " "
        })
    }
    function qr(e, t, a, n, r, h, p, v) {
        e.name = "",
        p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"),
        t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + va(t)) : e.value !== "" + va(t) && (e.value = "" + va(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"),
        t != null ? Kr(e, p, va(t)) : a != null ? Kr(e, p, va(a)) : n != null && e.removeAttribute("value"),
        r == null && h != null && (e.defaultChecked = !!h),
        r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"),
        v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.name = "" + va(v) : e.removeAttribute("name")
    }
    function Bh(e, t, a, n, r, h, p, v) {
        if (h != null && typeof h != "function" && typeof h != "symbol" && typeof h != "boolean" && (e.type = h),
        t != null || a != null) {
            if (!(h !== "submit" && h !== "reset" || t != null)) {
                Fr(e);
                return
            }
            a = a != null ? "" + va(a) : "",
            t = t != null ? "" + va(t) : a,
            v || t === e.value || (e.value = t),
            e.defaultValue = t
        }
        n = n ?? r,
        n = typeof n != "function" && typeof n != "symbol" && !!n,
        e.checked = v ? e.checked : !!n,
        e.defaultChecked = !!n,
        p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p),
        Fr(e)
    }
    function Kr(e, t, a) {
        t === "number" && Ao(e.ownerDocument) === e || e.defaultValue === "" + a || (e.defaultValue = "" + a)
    }
    function Yi(e, t, a, n) {
        if (e = e.options,
        t) {
            t = {};
            for (var r = 0; r < a.length; r++)
                t["$" + a[r]] = !0;
            for (a = 0; a < e.length; a++)
                r = t.hasOwnProperty("$" + e[a].value),
                e[a].selected !== r && (e[a].selected = r),
                r && n && (e[a].defaultSelected = !0)
        } else {
            for (a = "" + va(a),
            t = null,
            r = 0; r < e.length; r++) {
                if (e[r].value === a) {
                    e[r].selected = !0,
                    n && (e[r].defaultSelected = !0);
                    return
                }
                t !== null || e[r].disabled || (t = e[r])
            }
            t !== null && (t.selected = !0)
        }
    }
    function kh(e, t, a) {
        if (t != null && (t = "" + va(t),
        t !== e.value && (e.value = t),
        a == null)) {
            e.defaultValue !== t && (e.defaultValue = t);
            return
        }
        e.defaultValue = a != null ? "" + va(a) : ""
    }
    function Ih(e, t, a, n) {
        if (t == null) {
            if (n != null) {
                if (a != null)
                    throw Error(o(92));
                if (ce(n)) {
                    if (1 < n.length)
                        throw Error(o(93));
                    n = n[0]
                }
                a = n
            }
            a == null && (a = ""),
            t = a
        }
        a = va(t),
        e.defaultValue = a,
        n = e.textContent,
        n === a && n !== "" && n !== null && (e.value = n),
        Fr(e)
    }
    function Ji(e, t) {
        if (t) {
            var a = e.firstChild;
            if (a && a === e.lastChild && a.nodeType === 3) {
                a.nodeValue = t;
                return
            }
        }
        e.textContent = t
    }
    var o1 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
    function wh(e, t, a) {
        var n = t.indexOf("--") === 0;
        a == null || typeof a == "boolean" || a === "" ? n ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : n ? e.setProperty(t, a) : typeof a != "number" || a === 0 || o1.has(t) ? t === "float" ? e.cssFloat = a : e[t] = ("" + a).trim() : e[t] = a + "px"
    }
    function Mh(e, t, a) {
        if (t != null && typeof t != "object")
            throw Error(o(62));
        if (e = e.style,
        a != null) {
            for (var n in a)
                !a.hasOwnProperty(n) || t != null && t.hasOwnProperty(n) || (n.indexOf("--") === 0 ? e.setProperty(n, "") : n === "float" ? e.cssFloat = "" : e[n] = "");
            for (var r in t)
                n = t[r],
                t.hasOwnProperty(r) && a[r] !== n && wh(e, r, n)
        } else
            for (var h in t)
                t.hasOwnProperty(h) && wh(e, h, t[h])
    }
    function Yr(e) {
        if (e.indexOf("-") === -1)
            return !1;
        switch (e) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
            return !1;
        default:
            return !0
        }
    }
    var r1 = new Map([["acceptCharset", "accept-charset"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"], ["crossOrigin", "crossorigin"], ["accentHeight", "accent-height"], ["alignmentBaseline", "alignment-baseline"], ["arabicForm", "arabic-form"], ["baselineShift", "baseline-shift"], ["capHeight", "cap-height"], ["clipPath", "clip-path"], ["clipRule", "clip-rule"], ["colorInterpolation", "color-interpolation"], ["colorInterpolationFilters", "color-interpolation-filters"], ["colorProfile", "color-profile"], ["colorRendering", "color-rendering"], ["dominantBaseline", "dominant-baseline"], ["enableBackground", "enable-background"], ["fillOpacity", "fill-opacity"], ["fillRule", "fill-rule"], ["floodColor", "flood-color"], ["floodOpacity", "flood-opacity"], ["fontFamily", "font-family"], ["fontSize", "font-size"], ["fontSizeAdjust", "font-size-adjust"], ["fontStretch", "font-stretch"], ["fontStyle", "font-style"], ["fontVariant", "font-variant"], ["fontWeight", "font-weight"], ["glyphName", "glyph-name"], ["glyphOrientationHorizontal", "glyph-orientation-horizontal"], ["glyphOrientationVertical", "glyph-orientation-vertical"], ["horizAdvX", "horiz-adv-x"], ["horizOriginX", "horiz-origin-x"], ["imageRendering", "image-rendering"], ["letterSpacing", "letter-spacing"], ["lightingColor", "lighting-color"], ["markerEnd", "marker-end"], ["markerMid", "marker-mid"], ["markerStart", "marker-start"], ["overlinePosition", "overline-position"], ["overlineThickness", "overline-thickness"], ["paintOrder", "paint-order"], ["panose-1", "panose-1"], ["pointerEvents", "pointer-events"], ["renderingIntent", "rendering-intent"], ["shapeRendering", "shape-rendering"], ["stopColor", "stop-color"], ["stopOpacity", "stop-opacity"], ["strikethroughPosition", "strikethrough-position"], ["strikethroughThickness", "strikethrough-thickness"], ["strokeDasharray", "stroke-dasharray"], ["strokeDashoffset", "stroke-dashoffset"], ["strokeLinecap", "stroke-linecap"], ["strokeLinejoin", "stroke-linejoin"], ["strokeMiterlimit", "stroke-miterlimit"], ["strokeOpacity", "stroke-opacity"], ["strokeWidth", "stroke-width"], ["textAnchor", "text-anchor"], ["textDecoration", "text-decoration"], ["textRendering", "text-rendering"], ["transformOrigin", "transform-origin"], ["underlinePosition", "underline-position"], ["underlineThickness", "underline-thickness"], ["unicodeBidi", "unicode-bidi"], ["unicodeRange", "unicode-range"], ["unitsPerEm", "units-per-em"], ["vAlphabetic", "v-alphabetic"], ["vHanging", "v-hanging"], ["vIdeographic", "v-ideographic"], ["vMathematical", "v-mathematical"], ["vectorEffect", "vector-effect"], ["vertAdvY", "vert-adv-y"], ["vertOriginX", "vert-origin-x"], ["vertOriginY", "vert-origin-y"], ["wordSpacing", "word-spacing"], ["writingMode", "writing-mode"], ["xmlnsXlink", "xmlns:xlink"], ["xHeight", "x-height"]])
      , c1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function ho(e) {
        return c1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e
    }
    function ln() {}
    var Jr = null;
    function Vr(e) {
        return e = e.target || e.srcElement || window,
        e.correspondingUseElement && (e = e.correspondingUseElement),
        e.nodeType === 3 ? e.parentNode : e
    }
    var Vi = null
      , Xi = null;
    function Qh(e) {
        var t = Fi(e);
        if (t && (e = t.stateNode)) {
            var a = e[Jt] || null;
            e: switch (e = t.stateNode,
            t.type) {
            case "input":
                if (qr(e, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name),
                t = a.name,
                a.type === "radio" && t != null) {
                    for (a = e; a.parentNode; )
                        a = a.parentNode;
                    for (a = a.querySelectorAll('input[name="' + Ea("" + t) + '"][type="radio"]'),
                    t = 0; t < a.length; t++) {
                        var n = a[t];
                        if (n !== e && n.form === e.form) {
                            var r = n[Jt] || null;
                            if (!r)
                                throw Error(o(90));
                            qr(n, r.value, r.defaultValue, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name)
                        }
                    }
                    for (t = 0; t < a.length; t++)
                        n = a[t],
                        n.form === e.form && Ch(n)
                }
                break e;
            case "textarea":
                kh(e, a.value, a.defaultValue);
                break e;
            case "select":
                t = a.value,
                t != null && Yi(e, !!a.multiple, t, !1)
            }
        }
    }
    var Xr = !1;
    function xh(e, t, a) {
        if (Xr)
            return e(t, a);
        Xr = !0;
        try {
            var n = e(t);
            return n
        } finally {
            if (Xr = !1,
            (Vi !== null || Xi !== null) && (er(),
            Vi && (t = Vi,
            e = Xi,
            Xi = Vi = null,
            Qh(t),
            e)))
                for (t = 0; t < e.length; t++)
                    Qh(e[t])
        }
    }
    function Js(e, t) {
        var a = e.stateNode;
        if (a === null)
            return null;
        var n = a[Jt] || null;
        if (n === null)
            return null;
        a = n[t];
        e: switch (t) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
            (n = !n.disabled) || (e = e.type,
            n = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
            e = !n;
            break e;
        default:
            e = !1
        }
        if (e)
            return null;
        if (a && typeof a != "function")
            throw Error(o(231, t, typeof a));
        return a
    }
    var on = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
      , Wr = !1;
    if (on)
        try {
            var Vs = {};
            Object.defineProperty(Vs, "passive", {
                get: function() {
                    Wr = !0
                }
            }),
            window.addEventListener("test", Vs, Vs),
            window.removeEventListener("test", Vs, Vs)
        } catch {
            Wr = !1
        }
    var Tn = null
      , Pr = null
      , fo = null;
    function Sh() {
        if (fo)
            return fo;
        var e, t = Pr, a = t.length, n, r = "value" in Tn ? Tn.value : Tn.textContent, h = r.length;
        for (e = 0; e < a && t[e] === r[e]; e++)
            ;
        var p = a - e;
        for (n = 1; n <= p && t[a - n] === r[h - n]; n++)
            ;
        return fo = r.slice(e, 1 < n ? 1 - n : void 0)
    }
    function go(e) {
        var t = e.keyCode;
        return "charCode" in e ? (e = e.charCode,
        e === 0 && t === 13 && (e = 13)) : e = t,
        e === 10 && (e = 13),
        32 <= e || e === 13 ? e : 0
    }
    function mo() {
        return !0
    }
    function zh() {
        return !1
    }
    function Vt(e) {
        function t(a, n, r, h, p) {
            this._reactName = a,
            this._targetInst = r,
            this.type = n,
            this.nativeEvent = h,
            this.target = p,
            this.currentTarget = null;
            for (var v in e)
                e.hasOwnProperty(v) && (a = e[v],
                this[v] = a ? a(h) : h[v]);
            return this.isDefaultPrevented = (h.defaultPrevented != null ? h.defaultPrevented : h.returnValue === !1) ? mo : zh,
            this.isPropagationStopped = zh,
            this
        }
        return b(t.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var a = this.nativeEvent;
                a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1),
                this.isDefaultPrevented = mo)
            },
            stopPropagation: function() {
                var a = this.nativeEvent;
                a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0),
                this.isPropagationStopped = mo)
            },
            persist: function() {},
            isPersistent: mo
        }),
        t
    }
    var hi = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function(e) {
            return e.timeStamp || Date.now()
        },
        defaultPrevented: 0,
        isTrusted: 0
    }, po = Vt(hi), Xs = b({}, hi, {
        view: 0,
        detail: 0
    }), u1 = Vt(Xs), Zr, $r, Ws, bo = b({}, Xs, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: tc,
        button: 0,
        buttons: 0,
        relatedTarget: function(e) {
            return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
        },
        movementX: function(e) {
            return "movementX" in e ? e.movementX : (e !== Ws && (Ws && e.type === "mousemove" ? (Zr = e.screenX - Ws.screenX,
            $r = e.screenY - Ws.screenY) : $r = Zr = 0,
            Ws = e),
            Zr)
        },
        movementY: function(e) {
            return "movementY" in e ? e.movementY : $r
        }
    }), Th = Vt(bo), A1 = b({}, bo, {
        dataTransfer: 0
    }), h1 = Vt(A1), f1 = b({}, Xs, {
        relatedTarget: 0
    }), ec = Vt(f1), g1 = b({}, hi, {
        animationName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    }), d1 = Vt(g1), m1 = b({}, hi, {
        clipboardData: function(e) {
            return "clipboardData" in e ? e.clipboardData : window.clipboardData
        }
    }), p1 = Vt(m1), b1 = b({}, hi, {
        data: 0
    }), Dh = Vt(b1), y1 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified"
    }, v1 = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta"
    }, E1 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey"
    };
    function C1(e) {
        var t = this.nativeEvent;
        return t.getModifierState ? t.getModifierState(e) : (e = E1[e]) ? !!t[e] : !1
    }
    function tc() {
        return C1
    }
    var B1 = b({}, Xs, {
        key: function(e) {
            if (e.key) {
                var t = y1[e.key] || e.key;
                if (t !== "Unidentified")
                    return t
            }
            return e.type === "keypress" ? (e = go(e),
            e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? v1[e.keyCode] || "Unidentified" : ""
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: tc,
        charCode: function(e) {
            return e.type === "keypress" ? go(e) : 0
        },
        keyCode: function(e) {
            return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        },
        which: function(e) {
            return e.type === "keypress" ? go(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
        }
    })
      , k1 = Vt(B1)
      , I1 = b({}, bo, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0
    })
      , Rh = Vt(I1)
      , w1 = b({}, Xs, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: tc
    })
      , M1 = Vt(w1)
      , Q1 = b({}, hi, {
        propertyName: 0,
        elapsedTime: 0,
        pseudoElement: 0
    })
      , x1 = Vt(Q1)
      , S1 = b({}, bo, {
        deltaX: function(e) {
            return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0
        },
        deltaY: function(e) {
            return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0
        },
        deltaZ: 0,
        deltaMode: 0
    })
      , z1 = Vt(S1)
      , T1 = b({}, hi, {
        newState: 0,
        oldState: 0
    })
      , D1 = Vt(T1)
      , R1 = [9, 13, 27, 32]
      , ac = on && "CompositionEvent" in window
      , Ps = null;
    on && "documentMode" in document && (Ps = document.documentMode);
    var N1 = on && "TextEvent" in window && !Ps
      , Nh = on && (!ac || Ps && 8 < Ps && 11 >= Ps)
      , jh = " "
      , Gh = !1;
    function Lh(e, t) {
        switch (e) {
        case "keyup":
            return R1.indexOf(t.keyCode) !== -1;
        case "keydown":
            return t.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
            return !0;
        default:
            return !1
        }
    }
    function Uh(e) {
        return e = e.detail,
        typeof e == "object" && "data" in e ? e.data : null
    }
    var Wi = !1;
    function j1(e, t) {
        switch (e) {
        case "compositionend":
            return Uh(t);
        case "keypress":
            return t.which !== 32 ? null : (Gh = !0,
            jh);
        case "textInput":
            return e = t.data,
            e === jh && Gh ? null : e;
        default:
            return null
        }
    }
    function G1(e, t) {
        if (Wi)
            return e === "compositionend" || !ac && Lh(e, t) ? (e = Sh(),
            fo = Pr = Tn = null,
            Wi = !1,
            e) : null;
        switch (e) {
        case "paste":
            return null;
        case "keypress":
            if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                if (t.char && 1 < t.char.length)
                    return t.char;
                if (t.which)
                    return String.fromCharCode(t.which)
            }
            return null;
        case "compositionend":
            return Nh && t.locale !== "ko" ? null : t.data;
        default:
            return null
        }
    }
    var L1 = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };
    function _h(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t === "input" ? !!L1[e.type] : t === "textarea"
    }
    function Hh(e, t, a, n) {
        Vi ? Xi ? Xi.push(n) : Xi = [n] : Vi = n,
        t = or(t, "onChange"),
        0 < t.length && (a = new po("onChange","change",null,a,n),
        e.push({
            event: a,
            listeners: t
        }))
    }
    var Zs = null
      , $s = null;
    function U1(e) {
        kd(e, 0)
    }
    function yo(e) {
        var t = Ys(e);
        if (Ch(t))
            return e
    }
    function Oh(e, t) {
        if (e === "change")
            return t
    }
    var Fh = !1;
    if (on) {
        var nc;
        if (on) {
            var ic = "oninput" in document;
            if (!ic) {
                var qh = document.createElement("div");
                qh.setAttribute("oninput", "return;"),
                ic = typeof qh.oninput == "function"
            }
            nc = ic
        } else
            nc = !1;
        Fh = nc && (!document.documentMode || 9 < document.documentMode)
    }
    function Kh() {
        Zs && (Zs.detachEvent("onpropertychange", Yh),
        $s = Zs = null)
    }
    function Yh(e) {
        if (e.propertyName === "value" && yo($s)) {
            var t = [];
            Hh(t, $s, e, Vr(e)),
            xh(U1, t)
        }
    }
    function _1(e, t, a) {
        e === "focusin" ? (Kh(),
        Zs = t,
        $s = a,
        Zs.attachEvent("onpropertychange", Yh)) : e === "focusout" && Kh()
    }
    function H1(e) {
        if (e === "selectionchange" || e === "keyup" || e === "keydown")
            return yo($s)
    }
    function O1(e, t) {
        if (e === "click")
            return yo(t)
    }
    function F1(e, t) {
        if (e === "input" || e === "change")
            return yo(t)
    }
    function q1(e, t) {
        return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
    }
    var oa = typeof Object.is == "function" ? Object.is : q1;
    function el(e, t) {
        if (oa(e, t))
            return !0;
        if (typeof e != "object" || e === null || typeof t != "object" || t === null)
            return !1;
        var a = Object.keys(e)
          , n = Object.keys(t);
        if (a.length !== n.length)
            return !1;
        for (n = 0; n < a.length; n++) {
            var r = a[n];
            if (!F.call(t, r) || !oa(e[r], t[r]))
                return !1
        }
        return !0
    }
    function Jh(e) {
        for (; e && e.firstChild; )
            e = e.firstChild;
        return e
    }
    function Vh(e, t) {
        var a = Jh(e);
        e = 0;
        for (var n; a; ) {
            if (a.nodeType === 3) {
                if (n = e + a.textContent.length,
                e <= t && n >= t)
                    return {
                        node: a,
                        offset: t - e
                    };
                e = n
            }
            e: {
                for (; a; ) {
                    if (a.nextSibling) {
                        a = a.nextSibling;
                        break e
                    }
                    a = a.parentNode
                }
                a = void 0
            }
            a = Jh(a)
        }
    }
    function Xh(e, t) {
        return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Xh(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
    }
    function Wh(e) {
        e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
        for (var t = Ao(e.document); t instanceof e.HTMLIFrameElement; ) {
            try {
                var a = typeof t.contentWindow.location.href == "string"
            } catch {
                a = !1
            }
            if (a)
                e = t.contentWindow;
            else
                break;
            t = Ao(e.document)
        }
        return t
    }
    function sc(e) {
        var t = e && e.nodeName && e.nodeName.toLowerCase();
        return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
    }
    var K1 = on && "documentMode" in document && 11 >= document.documentMode
      , Pi = null
      , lc = null
      , tl = null
      , oc = !1;
    function Ph(e, t, a) {
        var n = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
        oc || Pi == null || Pi !== Ao(n) || (n = Pi,
        "selectionStart" in n && sc(n) ? n = {
            start: n.selectionStart,
            end: n.selectionEnd
        } : (n = (n.ownerDocument && n.ownerDocument.defaultView || window).getSelection(),
        n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset
        }),
        tl && el(tl, n) || (tl = n,
        n = or(lc, "onSelect"),
        0 < n.length && (t = new po("onSelect","select",null,t,a),
        e.push({
            event: t,
            listeners: n
        }),
        t.target = Pi)))
    }
    function fi(e, t) {
        var a = {};
        return a[e.toLowerCase()] = t.toLowerCase(),
        a["Webkit" + e] = "webkit" + t,
        a["Moz" + e] = "moz" + t,
        a
    }
    var Zi = {
        animationend: fi("Animation", "AnimationEnd"),
        animationiteration: fi("Animation", "AnimationIteration"),
        animationstart: fi("Animation", "AnimationStart"),
        transitionrun: fi("Transition", "TransitionRun"),
        transitionstart: fi("Transition", "TransitionStart"),
        transitioncancel: fi("Transition", "TransitionCancel"),
        transitionend: fi("Transition", "TransitionEnd")
    }
      , rc = {}
      , Zh = {};
    on && (Zh = document.createElement("div").style,
    "AnimationEvent" in window || (delete Zi.animationend.animation,
    delete Zi.animationiteration.animation,
    delete Zi.animationstart.animation),
    "TransitionEvent" in window || delete Zi.transitionend.transition);
    function gi(e) {
        if (rc[e])
            return rc[e];
        if (!Zi[e])
            return e;
        var t = Zi[e], a;
        for (a in t)
            if (t.hasOwnProperty(a) && a in Zh)
                return rc[e] = t[a];
        return e
    }
    var $h = gi("animationend")
      , ef = gi("animationiteration")
      , tf = gi("animationstart")
      , Y1 = gi("transitionrun")
      , J1 = gi("transitionstart")
      , V1 = gi("transitioncancel")
      , af = gi("transitionend")
      , nf = new Map
      , cc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    cc.push("scrollEnd");
    function _a(e, t) {
        nf.set(e, t),
        Ai(t, [e])
    }
    var vo = typeof reportError == "function" ? reportError : function(e) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var t = new window.ErrorEvent("error",{
                bubbles: !0,
                cancelable: !0,
                message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
                error: e
            });
            if (!window.dispatchEvent(t))
                return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", e);
            return
        }
        console.error(e)
    }
      , Ca = []
      , $i = 0
      , uc = 0;
    function Eo() {
        for (var e = $i, t = uc = $i = 0; t < e; ) {
            var a = Ca[t];
            Ca[t++] = null;
            var n = Ca[t];
            Ca[t++] = null;
            var r = Ca[t];
            Ca[t++] = null;
            var h = Ca[t];
            if (Ca[t++] = null,
            n !== null && r !== null) {
                var p = n.pending;
                p === null ? r.next = r : (r.next = p.next,
                p.next = r),
                n.pending = r
            }
            h !== 0 && sf(a, r, h)
        }
    }
    function Co(e, t, a, n) {
        Ca[$i++] = e,
        Ca[$i++] = t,
        Ca[$i++] = a,
        Ca[$i++] = n,
        uc |= n,
        e.lanes |= n,
        e = e.alternate,
        e !== null && (e.lanes |= n)
    }
    function Ac(e, t, a, n) {
        return Co(e, t, a, n),
        Bo(e)
    }
    function di(e, t) {
        return Co(e, null, null, t),
        Bo(e)
    }
    function sf(e, t, a) {
        e.lanes |= a;
        var n = e.alternate;
        n !== null && (n.lanes |= a);
        for (var r = !1, h = e.return; h !== null; )
            h.childLanes |= a,
            n = h.alternate,
            n !== null && (n.childLanes |= a),
            h.tag === 22 && (e = h.stateNode,
            e === null || e._visibility & 1 || (r = !0)),
            e = h,
            h = h.return;
        return e.tag === 3 ? (h = e.stateNode,
        r && t !== null && (r = 31 - Te(a),
        e = h.hiddenUpdates,
        n = e[r],
        n === null ? e[r] = [t] : n.push(t),
        t.lane = a | 536870912),
        h) : null
    }
    function Bo(e) {
        if (50 < Bl)
            throw Bl = 0,
            vu = null,
            Error(o(185));
        for (var t = e.return; t !== null; )
            e = t,
            t = e.return;
        return e.tag === 3 ? e.stateNode : null
    }
    var es = {};
    function X1(e, t, a, n) {
        this.tag = e,
        this.key = a,
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
        this.index = 0,
        this.refCleanup = this.ref = null,
        this.pendingProps = t,
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
        this.mode = n,
        this.subtreeFlags = this.flags = 0,
        this.deletions = null,
        this.childLanes = this.lanes = 0,
        this.alternate = null
    }
    function ra(e, t, a, n) {
        return new X1(e,t,a,n)
    }
    function hc(e) {
        return e = e.prototype,
        !(!e || !e.isReactComponent)
    }
    function rn(e, t) {
        var a = e.alternate;
        return a === null ? (a = ra(e.tag, t, e.key, e.mode),
        a.elementType = e.elementType,
        a.type = e.type,
        a.stateNode = e.stateNode,
        a.alternate = e,
        e.alternate = a) : (a.pendingProps = t,
        a.type = e.type,
        a.flags = 0,
        a.subtreeFlags = 0,
        a.deletions = null),
        a.flags = e.flags & 65011712,
        a.childLanes = e.childLanes,
        a.lanes = e.lanes,
        a.child = e.child,
        a.memoizedProps = e.memoizedProps,
        a.memoizedState = e.memoizedState,
        a.updateQueue = e.updateQueue,
        t = e.dependencies,
        a.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        },
        a.sibling = e.sibling,
        a.index = e.index,
        a.ref = e.ref,
        a.refCleanup = e.refCleanup,
        a
    }
    function lf(e, t) {
        e.flags &= 65011714;
        var a = e.alternate;
        return a === null ? (e.childLanes = 0,
        e.lanes = t,
        e.child = null,
        e.subtreeFlags = 0,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.updateQueue = null,
        e.dependencies = null,
        e.stateNode = null) : (e.childLanes = a.childLanes,
        e.lanes = a.lanes,
        e.child = a.child,
        e.subtreeFlags = 0,
        e.deletions = null,
        e.memoizedProps = a.memoizedProps,
        e.memoizedState = a.memoizedState,
        e.updateQueue = a.updateQueue,
        e.type = a.type,
        t = a.dependencies,
        e.dependencies = t === null ? null : {
            lanes: t.lanes,
            firstContext: t.firstContext
        }),
        e
    }
    function ko(e, t, a, n, r, h) {
        var p = 0;
        if (n = e,
        typeof e == "function")
            hc(e) && (p = 1);
        else if (typeof e == "string")
            p = ey(e, a, Ae.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
        else
            e: switch (e) {
            case ie:
                return e = ra(31, a, t, r),
                e.elementType = ie,
                e.lanes = h,
                e;
            case w:
                return mi(a.children, r, h, t);
            case j:
                p = 8,
                r |= 24;
                break;
            case Q:
                return e = ra(12, a, t, r | 2),
                e.elementType = Q,
                e.lanes = h,
                e;
            case U:
                return e = ra(13, a, t, r),
                e.elementType = U,
                e.lanes = h,
                e;
            case se:
                return e = ra(19, a, t, r),
                e.elementType = se,
                e.lanes = h,
                e;
            default:
                if (typeof e == "object" && e !== null)
                    switch (e.$$typeof) {
                    case R:
                        p = 10;
                        break e;
                    case B:
                        p = 9;
                        break e;
                    case G:
                        p = 11;
                        break e;
                    case N:
                        p = 14;
                        break e;
                    case K:
                        p = 16,
                        n = null;
                        break e
                    }
                p = 29,
                a = Error(o(130, e === null ? "null" : typeof e, "")),
                n = null
            }
        return t = ra(p, a, t, r),
        t.elementType = e,
        t.type = n,
        t.lanes = h,
        t
    }
    function mi(e, t, a, n) {
        return e = ra(7, e, n, t),
        e.lanes = a,
        e
    }
    function fc(e, t, a) {
        return e = ra(6, e, null, t),
        e.lanes = a,
        e
    }
    function of(e) {
        var t = ra(18, null, null, 0);
        return t.stateNode = e,
        t
    }
    function gc(e, t, a) {
        return t = ra(4, e.children !== null ? e.children : [], e.key, t),
        t.lanes = a,
        t.stateNode = {
            containerInfo: e.containerInfo,
            pendingChildren: null,
            implementation: e.implementation
        },
        t
    }
    var rf = new WeakMap;
    function Ba(e, t) {
        if (typeof e == "object" && e !== null) {
            var a = rf.get(e);
            return a !== void 0 ? a : (t = {
                value: e,
                source: t,
                stack: x(t)
            },
            rf.set(e, t),
            t)
        }
        return {
            value: e,
            source: t,
            stack: x(t)
        }
    }
    var ts = []
      , as = 0
      , Io = null
      , al = 0
      , ka = []
      , Ia = 0
      , Dn = null
      , Ja = 1
      , Va = "";
    function cn(e, t) {
        ts[as++] = al,
        ts[as++] = Io,
        Io = e,
        al = t
    }
    function cf(e, t, a) {
        ka[Ia++] = Ja,
        ka[Ia++] = Va,
        ka[Ia++] = Dn,
        Dn = e;
        var n = Ja;
        e = Va;
        var r = 32 - Te(n) - 1;
        n &= ~(1 << r),
        a += 1;
        var h = 32 - Te(t) + r;
        if (30 < h) {
            var p = r - r % 5;
            h = (n & (1 << p) - 1).toString(32),
            n >>= p,
            r -= p,
            Ja = 1 << 32 - Te(t) + r | a << r | n,
            Va = h + e
        } else
            Ja = 1 << h | a << r | n,
            Va = e
    }
    function dc(e) {
        e.return !== null && (cn(e, 1),
        cf(e, 1, 0))
    }
    function mc(e) {
        for (; e === Io; )
            Io = ts[--as],
            ts[as] = null,
            al = ts[--as],
            ts[as] = null;
        for (; e === Dn; )
            Dn = ka[--Ia],
            ka[Ia] = null,
            Va = ka[--Ia],
            ka[Ia] = null,
            Ja = ka[--Ia],
            ka[Ia] = null
    }
    function uf(e, t) {
        ka[Ia++] = Ja,
        ka[Ia++] = Va,
        ka[Ia++] = Dn,
        Ja = t.id,
        Va = t.overflow,
        Dn = e
    }
    var Tt = null
      , lt = null
      , He = !1
      , Rn = null
      , wa = !1
      , pc = Error(o(519));
    function Nn(e) {
        var t = Error(o(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw nl(Ba(t, e)),
        pc
    }
    function Af(e) {
        var t = e.stateNode
          , a = e.type
          , n = e.memoizedProps;
        switch (t[zt] = e,
        t[Jt] = n,
        a) {
        case "dialog":
            Ne("cancel", t),
            Ne("close", t);
            break;
        case "iframe":
        case "object":
        case "embed":
            Ne("load", t);
            break;
        case "video":
        case "audio":
            for (a = 0; a < Il.length; a++)
                Ne(Il[a], t);
            break;
        case "source":
            Ne("error", t);
            break;
        case "img":
        case "image":
        case "link":
            Ne("error", t),
            Ne("load", t);
            break;
        case "details":
            Ne("toggle", t);
            break;
        case "input":
            Ne("invalid", t),
            Bh(t, n.value, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name, !0);
            break;
        case "select":
            Ne("invalid", t);
            break;
        case "textarea":
            Ne("invalid", t),
            Ih(t, n.value, n.defaultValue, n.children)
        }
        a = n.children,
        typeof a != "string" && typeof a != "number" && typeof a != "bigint" || t.textContent === "" + a || n.suppressHydrationWarning === !0 || Qd(t.textContent, a) ? (n.popover != null && (Ne("beforetoggle", t),
        Ne("toggle", t)),
        n.onScroll != null && Ne("scroll", t),
        n.onScrollEnd != null && Ne("scrollend", t),
        n.onClick != null && (t.onclick = ln),
        t = !0) : t = !1,
        t || Nn(e, !0)
    }
    function hf(e) {
        for (Tt = e.return; Tt; )
            switch (Tt.tag) {
            case 5:
            case 31:
            case 13:
                wa = !1;
                return;
            case 27:
            case 3:
                wa = !0;
                return;
            default:
                Tt = Tt.return
            }
    }
    function ns(e) {
        if (e !== Tt)
            return !1;
        if (!He)
            return hf(e),
            He = !0,
            !1;
        var t = e.tag, a;
        if ((a = t !== 3 && t !== 27) && ((a = t === 5) && (a = e.type,
        a = !(a !== "form" && a !== "button") || Nu(e.type, e.memoizedProps)),
        a = !a),
        a && lt && Nn(e),
        hf(e),
        t === 13) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            lt = Gd(e)
        } else if (t === 31) {
            if (e = e.memoizedState,
            e = e !== null ? e.dehydrated : null,
            !e)
                throw Error(o(317));
            lt = Gd(e)
        } else
            t === 27 ? (t = lt,
            Xn(e.type) ? (e = _u,
            _u = null,
            lt = e) : lt = t) : lt = Tt ? Qa(e.stateNode.nextSibling) : null;
        return !0
    }
    function pi() {
        lt = Tt = null,
        He = !1
    }
    function bc() {
        var e = Rn;
        return e !== null && (Zt === null ? Zt = e : Zt.push.apply(Zt, e),
        Rn = null),
        e
    }
    function nl(e) {
        Rn === null ? Rn = [e] : Rn.push(e)
    }
    var yc = I(null)
      , bi = null
      , un = null;
    function jn(e, t, a) {
        $(yc, t._currentValue),
        t._currentValue = a
    }
    function An(e) {
        e._currentValue = yc.current,
        O(yc)
    }
    function vc(e, t, a) {
        for (; e !== null; ) {
            var n = e.alternate;
            if ((e.childLanes & t) !== t ? (e.childLanes |= t,
            n !== null && (n.childLanes |= t)) : n !== null && (n.childLanes & t) !== t && (n.childLanes |= t),
            e === a)
                break;
            e = e.return
        }
    }
    function Ec(e, t, a, n) {
        var r = e.child;
        for (r !== null && (r.return = e); r !== null; ) {
            var h = r.dependencies;
            if (h !== null) {
                var p = r.child;
                h = h.firstContext;
                e: for (; h !== null; ) {
                    var v = h;
                    h = r;
                    for (var S = 0; S < t.length; S++)
                        if (v.context === t[S]) {
                            h.lanes |= a,
                            v = h.alternate,
                            v !== null && (v.lanes |= a),
                            vc(h.return, a, e),
                            n || (p = null);
                            break e
                        }
                    h = v.next
                }
            } else if (r.tag === 18) {
                if (p = r.return,
                p === null)
                    throw Error(o(341));
                p.lanes |= a,
                h = p.alternate,
                h !== null && (h.lanes |= a),
                vc(p, a, e),
                p = null
            } else
                p = r.child;
            if (p !== null)
                p.return = r;
            else
                for (p = r; p !== null; ) {
                    if (p === e) {
                        p = null;
                        break
                    }
                    if (r = p.sibling,
                    r !== null) {
                        r.return = p.return,
                        p = r;
                        break
                    }
                    p = p.return
                }
            r = p
        }
    }
    function is(e, t, a, n) {
        e = null;
        for (var r = t, h = !1; r !== null; ) {
            if (!h) {
                if ((r.flags & 524288) !== 0)
                    h = !0;
                else if ((r.flags & 262144) !== 0)
                    break
            }
            if (r.tag === 10) {
                var p = r.alternate;
                if (p === null)
                    throw Error(o(387));
                if (p = p.memoizedProps,
                p !== null) {
                    var v = r.type;
                    oa(r.pendingProps.value, p.value) || (e !== null ? e.push(v) : e = [v])
                }
            } else if (r === Me.current) {
                if (p = r.alternate,
                p === null)
                    throw Error(o(387));
                p.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(Sl) : e = [Sl])
            }
            r = r.return
        }
        e !== null && Ec(t, e, a, n),
        t.flags |= 262144
    }
    function wo(e) {
        for (e = e.firstContext; e !== null; ) {
            if (!oa(e.context._currentValue, e.memoizedValue))
                return !0;
            e = e.next
        }
        return !1
    }
    function yi(e) {
        bi = e,
        un = null,
        e = e.dependencies,
        e !== null && (e.firstContext = null)
    }
    function Dt(e) {
        return ff(bi, e)
    }
    function Mo(e, t) {
        return bi === null && yi(e),
        ff(e, t)
    }
    function ff(e, t) {
        var a = t._currentValue;
        if (t = {
            context: t,
            memoizedValue: a,
            next: null
        },
        un === null) {
            if (e === null)
                throw Error(o(308));
            un = t,
            e.dependencies = {
                lanes: 0,
                firstContext: t
            },
            e.flags |= 524288
        } else
            un = un.next = t;
        return a
    }
    var W1 = typeof AbortController < "u" ? AbortController : function() {
        var e = []
          , t = this.signal = {
            aborted: !1,
            addEventListener: function(a, n) {
                e.push(n)
            }
        };
        this.abort = function() {
            t.aborted = !0,
            e.forEach(function(a) {
                return a()
            })
        }
    }
      , P1 = l.unstable_scheduleCallback
      , Z1 = l.unstable_NormalPriority
      , yt = {
        $$typeof: R,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0
    };
    function Cc() {
        return {
            controller: new W1,
            data: new Map,
            refCount: 0
        }
    }
    function il(e) {
        e.refCount--,
        e.refCount === 0 && P1(Z1, function() {
            e.controller.abort()
        })
    }
    var sl = null
      , Bc = 0
      , ss = 0
      , ls = null;
    function $1(e, t) {
        if (sl === null) {
            var a = sl = [];
            Bc = 0,
            ss = wu(),
            ls = {
                status: "pending",
                value: void 0,
                then: function(n) {
                    a.push(n)
                }
            }
        }
        return Bc++,
        t.then(gf, gf),
        t
    }
    function gf() {
        if (--Bc === 0 && sl !== null) {
            ls !== null && (ls.status = "fulfilled");
            var e = sl;
            sl = null,
            ss = 0,
            ls = null;
            for (var t = 0; t < e.length; t++)
                (0,
                e[t])()
        }
    }
    function e0(e, t) {
        var a = []
          , n = {
            status: "pending",
            value: null,
            reason: null,
            then: function(r) {
                a.push(r)
            }
        };
        return e.then(function() {
            n.status = "fulfilled",
            n.value = t;
            for (var r = 0; r < a.length; r++)
                (0,
                a[r])(t)
        }, function(r) {
            for (n.status = "rejected",
            n.reason = r,
            r = 0; r < a.length; r++)
                (0,
                a[r])(void 0)
        }),
        n
    }
    var df = z.S;
    z.S = function(e, t) {
        Zg = ve(),
        typeof t == "object" && t !== null && typeof t.then == "function" && $1(e, t),
        df !== null && df(e, t)
    }
    ;
    var vi = I(null);
    function kc() {
        var e = vi.current;
        return e !== null ? e : nt.pooledCache
    }
    function Qo(e, t) {
        t === null ? $(vi, vi.current) : $(vi, t.pool)
    }
    function mf() {
        var e = kc();
        return e === null ? null : {
            parent: yt._currentValue,
            pool: e
        }
    }
    var os = Error(o(460))
      , Ic = Error(o(474))
      , xo = Error(o(542))
      , So = {
        then: function() {}
    };
    function pf(e) {
        return e = e.status,
        e === "fulfilled" || e === "rejected"
    }
    function bf(e, t, a) {
        switch (a = e[a],
        a === void 0 ? e.push(t) : a !== t && (t.then(ln, ln),
        t = a),
        t.status) {
        case "fulfilled":
            return t.value;
        case "rejected":
            throw e = t.reason,
            vf(e),
            e;
        default:
            if (typeof t.status == "string")
                t.then(ln, ln);
            else {
                if (e = nt,
                e !== null && 100 < e.shellSuspendCounter)
                    throw Error(o(482));
                e = t,
                e.status = "pending",
                e.then(function(n) {
                    if (t.status === "pending") {
                        var r = t;
                        r.status = "fulfilled",
                        r.value = n
                    }
                }, function(n) {
                    if (t.status === "pending") {
                        var r = t;
                        r.status = "rejected",
                        r.reason = n
                    }
                })
            }
            switch (t.status) {
            case "fulfilled":
                return t.value;
            case "rejected":
                throw e = t.reason,
                vf(e),
                e
            }
            throw Ci = t,
            os
        }
    }
    function Ei(e) {
        try {
            var t = e._init;
            return t(e._payload)
        } catch (a) {
            throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Ci = a,
            os) : a
        }
    }
    var Ci = null;
    function yf() {
        if (Ci === null)
            throw Error(o(459));
        var e = Ci;
        return Ci = null,
        e
    }
    function vf(e) {
        if (e === os || e === xo)
            throw Error(o(483))
    }
    var rs = null
      , ll = 0;
    function zo(e) {
        var t = ll;
        return ll += 1,
        rs === null && (rs = []),
        bf(rs, e, t)
    }
    function ol(e, t) {
        t = t.props.ref,
        e.ref = t !== void 0 ? t : null
    }
    function To(e, t) {
        throw t.$$typeof === E ? Error(o(525)) : (e = Object.prototype.toString.call(t),
        Error(o(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)))
    }
    function Ef(e) {
        function t(L, D) {
            if (e) {
                var _ = L.deletions;
                _ === null ? (L.deletions = [D],
                L.flags |= 16) : _.push(D)
            }
        }
        function a(L, D) {
            if (!e)
                return null;
            for (; D !== null; )
                t(L, D),
                D = D.sibling;
            return null
        }
        function n(L) {
            for (var D = new Map; L !== null; )
                L.key !== null ? D.set(L.key, L) : D.set(L.index, L),
                L = L.sibling;
            return D
        }
        function r(L, D) {
            return L = rn(L, D),
            L.index = 0,
            L.sibling = null,
            L
        }
        function h(L, D, _) {
            return L.index = _,
            e ? (_ = L.alternate,
            _ !== null ? (_ = _.index,
            _ < D ? (L.flags |= 67108866,
            D) : _) : (L.flags |= 67108866,
            D)) : (L.flags |= 1048576,
            D)
        }
        function p(L) {
            return e && L.alternate === null && (L.flags |= 67108866),
            L
        }
        function v(L, D, _, ee) {
            return D === null || D.tag !== 6 ? (D = fc(_, L.mode, ee),
            D.return = L,
            D) : (D = r(D, _),
            D.return = L,
            D)
        }
        function S(L, D, _, ee) {
            var Ee = _.type;
            return Ee === w ? P(L, D, _.props.children, ee, _.key) : D !== null && (D.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === K && Ei(Ee) === D.type) ? (D = r(D, _.props),
            ol(D, _),
            D.return = L,
            D) : (D = ko(_.type, _.key, _.props, null, L.mode, ee),
            ol(D, _),
            D.return = L,
            D)
        }
        function H(L, D, _, ee) {
            return D === null || D.tag !== 4 || D.stateNode.containerInfo !== _.containerInfo || D.stateNode.implementation !== _.implementation ? (D = gc(_, L.mode, ee),
            D.return = L,
            D) : (D = r(D, _.children || []),
            D.return = L,
            D)
        }
        function P(L, D, _, ee, Ee) {
            return D === null || D.tag !== 7 ? (D = mi(_, L.mode, ee, Ee),
            D.return = L,
            D) : (D = r(D, _),
            D.return = L,
            D)
        }
        function ae(L, D, _) {
            if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
                return D = fc("" + D, L.mode, _),
                D.return = L,
                D;
            if (typeof D == "object" && D !== null) {
                switch (D.$$typeof) {
                case C:
                    return _ = ko(D.type, D.key, D.props, null, L.mode, _),
                    ol(_, D),
                    _.return = L,
                    _;
                case k:
                    return D = gc(D, L.mode, _),
                    D.return = L,
                    D;
                case K:
                    return D = Ei(D),
                    ae(L, D, _)
                }
                if (ce(D) || oe(D))
                    return D = mi(D, L.mode, _, null),
                    D.return = L,
                    D;
                if (typeof D.then == "function")
                    return ae(L, zo(D), _);
                if (D.$$typeof === R)
                    return ae(L, Mo(L, D), _);
                To(L, D)
            }
            return null
        }
        function q(L, D, _, ee) {
            var Ee = D !== null ? D.key : null;
            if (typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint")
                return Ee !== null ? null : v(L, D, "" + _, ee);
            if (typeof _ == "object" && _ !== null) {
                switch (_.$$typeof) {
                case C:
                    return _.key === Ee ? S(L, D, _, ee) : null;
                case k:
                    return _.key === Ee ? H(L, D, _, ee) : null;
                case K:
                    return _ = Ei(_),
                    q(L, D, _, ee)
                }
                if (ce(_) || oe(_))
                    return Ee !== null ? null : P(L, D, _, ee, null);
                if (typeof _.then == "function")
                    return q(L, D, zo(_), ee);
                if (_.$$typeof === R)
                    return q(L, D, Mo(L, _), ee);
                To(L, _)
            }
            return null
        }
        function J(L, D, _, ee, Ee) {
            if (typeof ee == "string" && ee !== "" || typeof ee == "number" || typeof ee == "bigint")
                return L = L.get(_) || null,
                v(D, L, "" + ee, Ee);
            if (typeof ee == "object" && ee !== null) {
                switch (ee.$$typeof) {
                case C:
                    return L = L.get(ee.key === null ? _ : ee.key) || null,
                    S(D, L, ee, Ee);
                case k:
                    return L = L.get(ee.key === null ? _ : ee.key) || null,
                    H(D, L, ee, Ee);
                case K:
                    return ee = Ei(ee),
                    J(L, D, _, ee, Ee)
                }
                if (ce(ee) || oe(ee))
                    return L = L.get(_) || null,
                    P(D, L, ee, Ee, null);
                if (typeof ee.then == "function")
                    return J(L, D, _, zo(ee), Ee);
                if (ee.$$typeof === R)
                    return J(L, D, _, Mo(D, ee), Ee);
                To(D, ee)
            }
            return null
        }
        function me(L, D, _, ee) {
            for (var Ee = null, Oe = null, be = D, ze = D = 0, Le = null; be !== null && ze < _.length; ze++) {
                be.index > ze ? (Le = be,
                be = null) : Le = be.sibling;
                var Fe = q(L, be, _[ze], ee);
                if (Fe === null) {
                    be === null && (be = Le);
                    break
                }
                e && be && Fe.alternate === null && t(L, be),
                D = h(Fe, D, ze),
                Oe === null ? Ee = Fe : Oe.sibling = Fe,
                Oe = Fe,
                be = Le
            }
            if (ze === _.length)
                return a(L, be),
                He && cn(L, ze),
                Ee;
            if (be === null) {
                for (; ze < _.length; ze++)
                    be = ae(L, _[ze], ee),
                    be !== null && (D = h(be, D, ze),
                    Oe === null ? Ee = be : Oe.sibling = be,
                    Oe = be);
                return He && cn(L, ze),
                Ee
            }
            for (be = n(be); ze < _.length; ze++)
                Le = J(be, L, ze, _[ze], ee),
                Le !== null && (e && Le.alternate !== null && be.delete(Le.key === null ? ze : Le.key),
                D = h(Le, D, ze),
                Oe === null ? Ee = Le : Oe.sibling = Le,
                Oe = Le);
            return e && be.forEach(function(ei) {
                return t(L, ei)
            }),
            He && cn(L, ze),
            Ee
        }
        function Be(L, D, _, ee) {
            if (_ == null)
                throw Error(o(151));
            for (var Ee = null, Oe = null, be = D, ze = D = 0, Le = null, Fe = _.next(); be !== null && !Fe.done; ze++,
            Fe = _.next()) {
                be.index > ze ? (Le = be,
                be = null) : Le = be.sibling;
                var ei = q(L, be, Fe.value, ee);
                if (ei === null) {
                    be === null && (be = Le);
                    break
                }
                e && be && ei.alternate === null && t(L, be),
                D = h(ei, D, ze),
                Oe === null ? Ee = ei : Oe.sibling = ei,
                Oe = ei,
                be = Le
            }
            if (Fe.done)
                return a(L, be),
                He && cn(L, ze),
                Ee;
            if (be === null) {
                for (; !Fe.done; ze++,
                Fe = _.next())
                    Fe = ae(L, Fe.value, ee),
                    Fe !== null && (D = h(Fe, D, ze),
                    Oe === null ? Ee = Fe : Oe.sibling = Fe,
                    Oe = Fe);
                return He && cn(L, ze),
                Ee
            }
            for (be = n(be); !Fe.done; ze++,
            Fe = _.next())
                Fe = J(be, L, ze, Fe.value, ee),
                Fe !== null && (e && Fe.alternate !== null && be.delete(Fe.key === null ? ze : Fe.key),
                D = h(Fe, D, ze),
                Oe === null ? Ee = Fe : Oe.sibling = Fe,
                Oe = Fe);
            return e && be.forEach(function(Ay) {
                return t(L, Ay)
            }),
            He && cn(L, ze),
            Ee
        }
        function et(L, D, _, ee) {
            if (typeof _ == "object" && _ !== null && _.type === w && _.key === null && (_ = _.props.children),
            typeof _ == "object" && _ !== null) {
                switch (_.$$typeof) {
                case C:
                    e: {
                        for (var Ee = _.key; D !== null; ) {
                            if (D.key === Ee) {
                                if (Ee = _.type,
                                Ee === w) {
                                    if (D.tag === 7) {
                                        a(L, D.sibling),
                                        ee = r(D, _.props.children),
                                        ee.return = L,
                                        L = ee;
                                        break e
                                    }
                                } else if (D.elementType === Ee || typeof Ee == "object" && Ee !== null && Ee.$$typeof === K && Ei(Ee) === D.type) {
                                    a(L, D.sibling),
                                    ee = r(D, _.props),
                                    ol(ee, _),
                                    ee.return = L,
                                    L = ee;
                                    break e
                                }
                                a(L, D);
                                break
                            } else
                                t(L, D);
                            D = D.sibling
                        }
                        _.type === w ? (ee = mi(_.props.children, L.mode, ee, _.key),
                        ee.return = L,
                        L = ee) : (ee = ko(_.type, _.key, _.props, null, L.mode, ee),
                        ol(ee, _),
                        ee.return = L,
                        L = ee)
                    }
                    return p(L);
                case k:
                    e: {
                        for (Ee = _.key; D !== null; ) {
                            if (D.key === Ee)
                                if (D.tag === 4 && D.stateNode.containerInfo === _.containerInfo && D.stateNode.implementation === _.implementation) {
                                    a(L, D.sibling),
                                    ee = r(D, _.children || []),
                                    ee.return = L,
                                    L = ee;
                                    break e
                                } else {
                                    a(L, D);
                                    break
                                }
                            else
                                t(L, D);
                            D = D.sibling
                        }
                        ee = gc(_, L.mode, ee),
                        ee.return = L,
                        L = ee
                    }
                    return p(L);
                case K:
                    return _ = Ei(_),
                    et(L, D, _, ee)
                }
                if (ce(_))
                    return me(L, D, _, ee);
                if (oe(_)) {
                    if (Ee = oe(_),
                    typeof Ee != "function")
                        throw Error(o(150));
                    return _ = Ee.call(_),
                    Be(L, D, _, ee)
                }
                if (typeof _.then == "function")
                    return et(L, D, zo(_), ee);
                if (_.$$typeof === R)
                    return et(L, D, Mo(L, _), ee);
                To(L, _)
            }
            return typeof _ == "string" && _ !== "" || typeof _ == "number" || typeof _ == "bigint" ? (_ = "" + _,
            D !== null && D.tag === 6 ? (a(L, D.sibling),
            ee = r(D, _),
            ee.return = L,
            L = ee) : (a(L, D),
            ee = fc(_, L.mode, ee),
            ee.return = L,
            L = ee),
            p(L)) : a(L, D)
        }
        return function(L, D, _, ee) {
            try {
                ll = 0;
                var Ee = et(L, D, _, ee);
                return rs = null,
                Ee
            } catch (be) {
                if (be === os || be === xo)
                    throw be;
                var Oe = ra(29, be, null, L.mode);
                return Oe.lanes = ee,
                Oe.return = L,
                Oe
            } finally {}
        }
    }
    var Bi = Ef(!0)
      , Cf = Ef(!1)
      , Gn = !1;
    function wc(e) {
        e.updateQueue = {
            baseState: e.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }
    function Mc(e, t) {
        e = e.updateQueue,
        t.updateQueue === e && (t.updateQueue = {
            baseState: e.baseState,
            firstBaseUpdate: e.firstBaseUpdate,
            lastBaseUpdate: e.lastBaseUpdate,
            shared: e.shared,
            callbacks: null
        })
    }
    function Ln(e) {
        return {
            lane: e,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }
    function Un(e, t, a) {
        var n = e.updateQueue;
        if (n === null)
            return null;
        if (n = n.shared,
        (Ke & 2) !== 0) {
            var r = n.pending;
            return r === null ? t.next = t : (t.next = r.next,
            r.next = t),
            n.pending = t,
            t = Bo(e),
            sf(e, null, a),
            t
        }
        return Co(e, n, t, a),
        Bo(e)
    }
    function rl(e, t, a) {
        if (t = t.updateQueue,
        t !== null && (t = t.shared,
        (a & 4194048) !== 0)) {
            var n = t.lanes;
            n &= e.pendingLanes,
            a |= n,
            t.lanes = a,
            hh(e, a)
        }
    }
    function Qc(e, t) {
        var a = e.updateQueue
          , n = e.alternate;
        if (n !== null && (n = n.updateQueue,
        a === n)) {
            var r = null
              , h = null;
            if (a = a.firstBaseUpdate,
            a !== null) {
                do {
                    var p = {
                        lane: a.lane,
                        tag: a.tag,
                        payload: a.payload,
                        callback: null,
                        next: null
                    };
                    h === null ? r = h = p : h = h.next = p,
                    a = a.next
                } while (a !== null);
                h === null ? r = h = t : h = h.next = t
            } else
                r = h = t;
            a = {
                baseState: n.baseState,
                firstBaseUpdate: r,
                lastBaseUpdate: h,
                shared: n.shared,
                callbacks: n.callbacks
            },
            e.updateQueue = a;
            return
        }
        e = a.lastBaseUpdate,
        e === null ? a.firstBaseUpdate = t : e.next = t,
        a.lastBaseUpdate = t
    }
    var xc = !1;
    function cl() {
        if (xc) {
            var e = ls;
            if (e !== null)
                throw e
        }
    }
    function ul(e, t, a, n) {
        xc = !1;
        var r = e.updateQueue;
        Gn = !1;
        var h = r.firstBaseUpdate
          , p = r.lastBaseUpdate
          , v = r.shared.pending;
        if (v !== null) {
            r.shared.pending = null;
            var S = v
              , H = S.next;
            S.next = null,
            p === null ? h = H : p.next = H,
            p = S;
            var P = e.alternate;
            P !== null && (P = P.updateQueue,
            v = P.lastBaseUpdate,
            v !== p && (v === null ? P.firstBaseUpdate = H : v.next = H,
            P.lastBaseUpdate = S))
        }
        if (h !== null) {
            var ae = r.baseState;
            p = 0,
            P = H = S = null,
            v = h;
            do {
                var q = v.lane & -536870913
                  , J = q !== v.lane;
                if (J ? (Ge & q) === q : (n & q) === q) {
                    q !== 0 && q === ss && (xc = !0),
                    P !== null && (P = P.next = {
                        lane: 0,
                        tag: v.tag,
                        payload: v.payload,
                        callback: null,
                        next: null
                    });
                    e: {
                        var me = e
                          , Be = v;
                        q = t;
                        var et = a;
                        switch (Be.tag) {
                        case 1:
                            if (me = Be.payload,
                            typeof me == "function") {
                                ae = me.call(et, ae, q);
                                break e
                            }
                            ae = me;
                            break e;
                        case 3:
                            me.flags = me.flags & -65537 | 128;
                        case 0:
                            if (me = Be.payload,
                            q = typeof me == "function" ? me.call(et, ae, q) : me,
                            q == null)
                                break e;
                            ae = b({}, ae, q);
                            break e;
                        case 2:
                            Gn = !0
                        }
                    }
                    q = v.callback,
                    q !== null && (e.flags |= 64,
                    J && (e.flags |= 8192),
                    J = r.callbacks,
                    J === null ? r.callbacks = [q] : J.push(q))
                } else
                    J = {
                        lane: q,
                        tag: v.tag,
                        payload: v.payload,
                        callback: v.callback,
                        next: null
                    },
                    P === null ? (H = P = J,
                    S = ae) : P = P.next = J,
                    p |= q;
                if (v = v.next,
                v === null) {
                    if (v = r.shared.pending,
                    v === null)
                        break;
                    J = v,
                    v = J.next,
                    J.next = null,
                    r.lastBaseUpdate = J,
                    r.shared.pending = null
                }
            } while (!0);
            P === null && (S = ae),
            r.baseState = S,
            r.firstBaseUpdate = H,
            r.lastBaseUpdate = P,
            h === null && (r.shared.lanes = 0),
            qn |= p,
            e.lanes = p,
            e.memoizedState = ae
        }
    }
    function Bf(e, t) {
        if (typeof e != "function")
            throw Error(o(191, e));
        e.call(t)
    }
    function kf(e, t) {
        var a = e.callbacks;
        if (a !== null)
            for (e.callbacks = null,
            e = 0; e < a.length; e++)
                Bf(a[e], t)
    }
    var cs = I(null)
      , Do = I(0);
    function If(e, t) {
        e = vn,
        $(Do, e),
        $(cs, t),
        vn = e | t.baseLanes
    }
    function Sc() {
        $(Do, vn),
        $(cs, cs.current)
    }
    function zc() {
        vn = Do.current,
        O(cs),
        O(Do)
    }
    var ca = I(null)
      , Ma = null;
    function _n(e) {
        var t = e.alternate;
        $(mt, mt.current & 1),
        $(ca, e),
        Ma === null && (t === null || cs.current !== null || t.memoizedState !== null) && (Ma = e)
    }
    function Tc(e) {
        $(mt, mt.current),
        $(ca, e),
        Ma === null && (Ma = e)
    }
    function wf(e) {
        e.tag === 22 ? ($(mt, mt.current),
        $(ca, e),
        Ma === null && (Ma = e)) : Hn()
    }
    function Hn() {
        $(mt, mt.current),
        $(ca, ca.current)
    }
    function ua(e) {
        O(ca),
        Ma === e && (Ma = null),
        O(mt)
    }
    var mt = I(0);
    function Ro(e) {
        for (var t = e; t !== null; ) {
            if (t.tag === 13) {
                var a = t.memoizedState;
                if (a !== null && (a = a.dehydrated,
                a === null || Lu(a) || Uu(a)))
                    return t
            } else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
                if ((t.flags & 128) !== 0)
                    return t
            } else if (t.child !== null) {
                t.child.return = t,
                t = t.child;
                continue
            }
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return null;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
        return null
    }
    var hn = 0
      , Se = null
      , Ze = null
      , vt = null
      , No = !1
      , us = !1
      , ki = !1
      , jo = 0
      , Al = 0
      , As = null
      , t0 = 0;
    function ft() {
        throw Error(o(321))
    }
    function Dc(e, t) {
        if (t === null)
            return !1;
        for (var a = 0; a < t.length && a < e.length; a++)
            if (!oa(e[a], t[a]))
                return !1;
        return !0
    }
    function Rc(e, t, a, n, r, h) {
        return hn = h,
        Se = t,
        t.memoizedState = null,
        t.updateQueue = null,
        t.lanes = 0,
        z.H = e === null || e.memoizedState === null ? cg : Xc,
        ki = !1,
        h = a(n, r),
        ki = !1,
        us && (h = Qf(t, a, n, r)),
        Mf(e),
        h
    }
    function Mf(e) {
        z.H = gl;
        var t = Ze !== null && Ze.next !== null;
        if (hn = 0,
        vt = Ze = Se = null,
        No = !1,
        Al = 0,
        As = null,
        t)
            throw Error(o(300));
        e === null || Et || (e = e.dependencies,
        e !== null && wo(e) && (Et = !0))
    }
    function Qf(e, t, a, n) {
        Se = e;
        var r = 0;
        do {
            if (us && (As = null),
            Al = 0,
            us = !1,
            25 <= r)
                throw Error(o(301));
            if (r += 1,
            vt = Ze = null,
            e.updateQueue != null) {
                var h = e.updateQueue;
                h.lastEffect = null,
                h.events = null,
                h.stores = null,
                h.memoCache != null && (h.memoCache.index = 0)
            }
            z.H = ug,
            h = t(a, n)
        } while (us);
        return h
    }
    function a0() {
        var e = z.H
          , t = e.useState()[0];
        return t = typeof t.then == "function" ? hl(t) : t,
        e = e.useState()[0],
        (Ze !== null ? Ze.memoizedState : null) !== e && (Se.flags |= 1024),
        t
    }
    function Nc() {
        var e = jo !== 0;
        return jo = 0,
        e
    }
    function jc(e, t, a) {
        t.updateQueue = e.updateQueue,
        t.flags &= -2053,
        e.lanes &= ~a
    }
    function Gc(e) {
        if (No) {
            for (e = e.memoizedState; e !== null; ) {
                var t = e.queue;
                t !== null && (t.pending = null),
                e = e.next
            }
            No = !1
        }
        hn = 0,
        vt = Ze = Se = null,
        us = !1,
        Al = jo = 0,
        As = null
    }
    function Ot() {
        var e = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return vt === null ? Se.memoizedState = vt = e : vt = vt.next = e,
        vt
    }
    function pt() {
        if (Ze === null) {
            var e = Se.alternate;
            e = e !== null ? e.memoizedState : null
        } else
            e = Ze.next;
        var t = vt === null ? Se.memoizedState : vt.next;
        if (t !== null)
            vt = t,
            Ze = e;
        else {
            if (e === null)
                throw Se.alternate === null ? Error(o(467)) : Error(o(310));
            Ze = e,
            e = {
                memoizedState: Ze.memoizedState,
                baseState: Ze.baseState,
                baseQueue: Ze.baseQueue,
                queue: Ze.queue,
                next: null
            },
            vt === null ? Se.memoizedState = vt = e : vt = vt.next = e
        }
        return vt
    }
    function Go() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }
    function hl(e) {
        var t = Al;
        return Al += 1,
        As === null && (As = []),
        e = bf(As, e, t),
        t = Se,
        (vt === null ? t.memoizedState : vt.next) === null && (t = t.alternate,
        z.H = t === null || t.memoizedState === null ? cg : Xc),
        e
    }
    function Lo(e) {
        if (e !== null && typeof e == "object") {
            if (typeof e.then == "function")
                return hl(e);
            if (e.$$typeof === R)
                return Dt(e)
        }
        throw Error(o(438, String(e)))
    }
    function Lc(e) {
        var t = null
          , a = Se.updateQueue;
        if (a !== null && (t = a.memoCache),
        t == null) {
            var n = Se.alternate;
            n !== null && (n = n.updateQueue,
            n !== null && (n = n.memoCache,
            n != null && (t = {
                data: n.data.map(function(r) {
                    return r.slice()
                }),
                index: 0
            })))
        }
        if (t == null && (t = {
            data: [],
            index: 0
        }),
        a === null && (a = Go(),
        Se.updateQueue = a),
        a.memoCache = t,
        a = t.data[t.index],
        a === void 0)
            for (a = t.data[t.index] = Array(e),
            n = 0; n < e; n++)
                a[n] = Y;
        return t.index++,
        a
    }
    function fn(e, t) {
        return typeof t == "function" ? t(e) : t
    }
    function Uo(e) {
        var t = pt();
        return Uc(t, Ze, e)
    }
    function Uc(e, t, a) {
        var n = e.queue;
        if (n === null)
            throw Error(o(311));
        n.lastRenderedReducer = a;
        var r = e.baseQueue
          , h = n.pending;
        if (h !== null) {
            if (r !== null) {
                var p = r.next;
                r.next = h.next,
                h.next = p
            }
            t.baseQueue = r = h,
            n.pending = null
        }
        if (h = e.baseState,
        r === null)
            e.memoizedState = h;
        else {
            t = r.next;
            var v = p = null
              , S = null
              , H = t
              , P = !1;
            do {
                var ae = H.lane & -536870913;
                if (ae !== H.lane ? (Ge & ae) === ae : (hn & ae) === ae) {
                    var q = H.revertLane;
                    if (q === 0)
                        S !== null && (S = S.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: H.action,
                            hasEagerState: H.hasEagerState,
                            eagerState: H.eagerState,
                            next: null
                        }),
                        ae === ss && (P = !0);
                    else if ((hn & q) === q) {
                        H = H.next,
                        q === ss && (P = !0);
                        continue
                    } else
                        ae = {
                            lane: 0,
                            revertLane: H.revertLane,
                            gesture: null,
                            action: H.action,
                            hasEagerState: H.hasEagerState,
                            eagerState: H.eagerState,
                            next: null
                        },
                        S === null ? (v = S = ae,
                        p = h) : S = S.next = ae,
                        Se.lanes |= q,
                        qn |= q;
                    ae = H.action,
                    ki && a(h, ae),
                    h = H.hasEagerState ? H.eagerState : a(h, ae)
                } else
                    q = {
                        lane: ae,
                        revertLane: H.revertLane,
                        gesture: H.gesture,
                        action: H.action,
                        hasEagerState: H.hasEagerState,
                        eagerState: H.eagerState,
                        next: null
                    },
                    S === null ? (v = S = q,
                    p = h) : S = S.next = q,
                    Se.lanes |= ae,
                    qn |= ae;
                H = H.next
            } while (H !== null && H !== t);
            if (S === null ? p = h : S.next = v,
            !oa(h, e.memoizedState) && (Et = !0,
            P && (a = ls,
            a !== null)))
                throw a;
            e.memoizedState = h,
            e.baseState = p,
            e.baseQueue = S,
            n.lastRenderedState = h
        }
        return r === null && (n.lanes = 0),
        [e.memoizedState, n.dispatch]
    }
    function _c(e) {
        var t = pt()
          , a = t.queue;
        if (a === null)
            throw Error(o(311));
        a.lastRenderedReducer = e;
        var n = a.dispatch
          , r = a.pending
          , h = t.memoizedState;
        if (r !== null) {
            a.pending = null;
            var p = r = r.next;
            do
                h = e(h, p.action),
                p = p.next;
            while (p !== r);
            oa(h, t.memoizedState) || (Et = !0),
            t.memoizedState = h,
            t.baseQueue === null && (t.baseState = h),
            a.lastRenderedState = h
        }
        return [h, n]
    }
    function xf(e, t, a) {
        var n = Se
          , r = pt()
          , h = He;
        if (h) {
            if (a === void 0)
                throw Error(o(407));
            a = a()
        } else
            a = t();
        var p = !oa((Ze || r).memoizedState, a);
        if (p && (r.memoizedState = a,
        Et = !0),
        r = r.queue,
        Fc(Tf.bind(null, n, r, e), [e]),
        r.getSnapshot !== t || p || vt !== null && vt.memoizedState.tag & 1) {
            if (n.flags |= 2048,
            hs(9, {
                destroy: void 0
            }, zf.bind(null, n, r, a, t), null),
            nt === null)
                throw Error(o(349));
            h || (hn & 127) !== 0 || Sf(n, t, a)
        }
        return a
    }
    function Sf(e, t, a) {
        e.flags |= 16384,
        e = {
            getSnapshot: t,
            value: a
        },
        t = Se.updateQueue,
        t === null ? (t = Go(),
        Se.updateQueue = t,
        t.stores = [e]) : (a = t.stores,
        a === null ? t.stores = [e] : a.push(e))
    }
    function zf(e, t, a, n) {
        t.value = a,
        t.getSnapshot = n,
        Df(t) && Rf(e)
    }
    function Tf(e, t, a) {
        return a(function() {
            Df(t) && Rf(e)
        })
    }
    function Df(e) {
        var t = e.getSnapshot;
        e = e.value;
        try {
            var a = t();
            return !oa(e, a)
        } catch {
            return !0
        }
    }
    function Rf(e) {
        var t = di(e, 2);
        t !== null && $t(t, e, 2)
    }
    function Hc(e) {
        var t = Ot();
        if (typeof e == "function") {
            var a = e;
            if (e = a(),
            ki) {
                Ye(!0);
                try {
                    a()
                } finally {
                    Ye(!1)
                }
            }
        }
        return t.memoizedState = t.baseState = e,
        t.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: fn,
            lastRenderedState: e
        },
        t
    }
    function Nf(e, t, a, n) {
        return e.baseState = a,
        Uc(e, Ze, typeof n == "function" ? n : fn)
    }
    function n0(e, t, a, n, r) {
        if (Oo(e))
            throw Error(o(485));
        if (e = t.action,
        e !== null) {
            var h = {
                payload: r,
                action: e,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(p) {
                    h.listeners.push(p)
                }
            };
            z.T !== null ? a(!0) : h.isTransition = !1,
            n(h),
            a = t.pending,
            a === null ? (h.next = t.pending = h,
            jf(t, h)) : (h.next = a.next,
            t.pending = a.next = h)
        }
    }
    function jf(e, t) {
        var a = t.action
          , n = t.payload
          , r = e.state;
        if (t.isTransition) {
            var h = z.T
              , p = {};
            z.T = p;
            try {
                var v = a(r, n)
                  , S = z.S;
                S !== null && S(p, v),
                Gf(e, t, v)
            } catch (H) {
                Oc(e, t, H)
            } finally {
                h !== null && p.types !== null && (h.types = p.types),
                z.T = h
            }
        } else
            try {
                h = a(r, n),
                Gf(e, t, h)
            } catch (H) {
                Oc(e, t, H)
            }
    }
    function Gf(e, t, a) {
        a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(n) {
            Lf(e, t, n)
        }, function(n) {
            return Oc(e, t, n)
        }) : Lf(e, t, a)
    }
    function Lf(e, t, a) {
        t.status = "fulfilled",
        t.value = a,
        Uf(t),
        e.state = a,
        t = e.pending,
        t !== null && (a = t.next,
        a === t ? e.pending = null : (a = a.next,
        t.next = a,
        jf(e, a)))
    }
    function Oc(e, t, a) {
        var n = e.pending;
        if (e.pending = null,
        n !== null) {
            n = n.next;
            do
                t.status = "rejected",
                t.reason = a,
                Uf(t),
                t = t.next;
            while (t !== n)
        }
        e.action = null
    }
    function Uf(e) {
        e = e.listeners;
        for (var t = 0; t < e.length; t++)
            (0,
            e[t])()
    }
    function _f(e, t) {
        return t
    }
    function Hf(e, t) {
        if (He) {
            var a = nt.formState;
            if (a !== null) {
                e: {
                    var n = Se;
                    if (He) {
                        if (lt) {
                            t: {
                                for (var r = lt, h = wa; r.nodeType !== 8; ) {
                                    if (!h) {
                                        r = null;
                                        break t
                                    }
                                    if (r = Qa(r.nextSibling),
                                    r === null) {
                                        r = null;
                                        break t
                                    }
                                }
                                h = r.data,
                                r = h === "F!" || h === "F" ? r : null
                            }
                            if (r) {
                                lt = Qa(r.nextSibling),
                                n = r.data === "F!";
                                break e
                            }
                        }
                        Nn(n)
                    }
                    n = !1
                }
                n && (t = a[0])
            }
        }
        return a = Ot(),
        a.memoizedState = a.baseState = t,
        n = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: _f,
            lastRenderedState: t
        },
        a.queue = n,
        a = lg.bind(null, Se, n),
        n.dispatch = a,
        n = Hc(!1),
        h = Vc.bind(null, Se, !1, n.queue),
        n = Ot(),
        r = {
            state: t,
            dispatch: null,
            action: e,
            pending: null
        },
        n.queue = r,
        a = n0.bind(null, Se, r, h, a),
        r.dispatch = a,
        n.memoizedState = e,
        [t, a, !1]
    }
    function Of(e) {
        var t = pt();
        return Ff(t, Ze, e)
    }
    function Ff(e, t, a) {
        if (t = Uc(e, t, _f)[0],
        e = Uo(fn)[0],
        typeof t == "object" && t !== null && typeof t.then == "function")
            try {
                var n = hl(t)
            } catch (p) {
                throw p === os ? xo : p
            }
        else
            n = t;
        t = pt();
        var r = t.queue
          , h = r.dispatch;
        return a !== t.memoizedState && (Se.flags |= 2048,
        hs(9, {
            destroy: void 0
        }, i0.bind(null, r, a), null)),
        [n, h, e]
    }
    function i0(e, t) {
        e.action = t
    }
    function qf(e) {
        var t = pt()
          , a = Ze;
        if (a !== null)
            return Ff(t, a, e);
        pt(),
        t = t.memoizedState,
        a = pt();
        var n = a.queue.dispatch;
        return a.memoizedState = e,
        [t, n, !1]
    }
    function hs(e, t, a, n) {
        return e = {
            tag: e,
            create: a,
            deps: n,
            inst: t,
            next: null
        },
        t = Se.updateQueue,
        t === null && (t = Go(),
        Se.updateQueue = t),
        a = t.lastEffect,
        a === null ? t.lastEffect = e.next = e : (n = a.next,
        a.next = e,
        e.next = n,
        t.lastEffect = e),
        e
    }
    function Kf() {
        return pt().memoizedState
    }
    function _o(e, t, a, n) {
        var r = Ot();
        Se.flags |= e,
        r.memoizedState = hs(1 | t, {
            destroy: void 0
        }, a, n === void 0 ? null : n)
    }
    function Ho(e, t, a, n) {
        var r = pt();
        n = n === void 0 ? null : n;
        var h = r.memoizedState.inst;
        Ze !== null && n !== null && Dc(n, Ze.memoizedState.deps) ? r.memoizedState = hs(t, h, a, n) : (Se.flags |= e,
        r.memoizedState = hs(1 | t, h, a, n))
    }
    function Yf(e, t) {
        _o(8390656, 8, e, t)
    }
    function Fc(e, t) {
        Ho(2048, 8, e, t)
    }
    function s0(e) {
        Se.flags |= 4;
        var t = Se.updateQueue;
        if (t === null)
            t = Go(),
            Se.updateQueue = t,
            t.events = [e];
        else {
            var a = t.events;
            a === null ? t.events = [e] : a.push(e)
        }
    }
    function Jf(e) {
        var t = pt().memoizedState;
        return s0({
            ref: t,
            nextImpl: e
        }),
        function() {
            if ((Ke & 2) !== 0)
                throw Error(o(440));
            return t.impl.apply(void 0, arguments)
        }
    }
    function Vf(e, t) {
        return Ho(4, 2, e, t)
    }
    function Xf(e, t) {
        return Ho(4, 4, e, t)
    }
    function Wf(e, t) {
        if (typeof t == "function") {
            e = e();
            var a = t(e);
            return function() {
                typeof a == "function" ? a() : t(null)
            }
        }
        if (t != null)
            return e = e(),
            t.current = e,
            function() {
                t.current = null
            }
    }
    function Pf(e, t, a) {
        a = a != null ? a.concat([e]) : null,
        Ho(4, 4, Wf.bind(null, t, e), a)
    }
    function qc() {}
    function Zf(e, t) {
        var a = pt();
        t = t === void 0 ? null : t;
        var n = a.memoizedState;
        return t !== null && Dc(t, n[1]) ? n[0] : (a.memoizedState = [e, t],
        e)
    }
    function $f(e, t) {
        var a = pt();
        t = t === void 0 ? null : t;
        var n = a.memoizedState;
        if (t !== null && Dc(t, n[1]))
            return n[0];
        if (n = e(),
        ki) {
            Ye(!0);
            try {
                e()
            } finally {
                Ye(!1)
            }
        }
        return a.memoizedState = [n, t],
        n
    }
    function Kc(e, t, a) {
        return a === void 0 || (hn & 1073741824) !== 0 && (Ge & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = a,
        e = ed(),
        Se.lanes |= e,
        qn |= e,
        a)
    }
    function eg(e, t, a, n) {
        return oa(a, t) ? a : cs.current !== null ? (e = Kc(e, a, n),
        oa(e, t) || (Et = !0),
        e) : (hn & 42) === 0 || (hn & 1073741824) !== 0 && (Ge & 261930) === 0 ? (Et = !0,
        e.memoizedState = a) : (e = ed(),
        Se.lanes |= e,
        qn |= e,
        t)
    }
    function tg(e, t, a, n, r) {
        var h = W.p;
        W.p = h !== 0 && 8 > h ? h : 8;
        var p = z.T
          , v = {};
        z.T = v,
        Vc(e, !1, t, a);
        try {
            var S = r()
              , H = z.S;
            if (H !== null && H(v, S),
            S !== null && typeof S == "object" && typeof S.then == "function") {
                var P = e0(S, n);
                fl(e, t, P, fa(e))
            } else
                fl(e, t, n, fa(e))
        } catch (ae) {
            fl(e, t, {
                then: function() {},
                status: "rejected",
                reason: ae
            }, fa())
        } finally {
            W.p = h,
            p !== null && v.types !== null && (p.types = v.types),
            z.T = p
        }
    }
    function l0() {}
    function Yc(e, t, a, n) {
        if (e.tag !== 5)
            throw Error(o(476));
        var r = ag(e).queue;
        tg(e, r, t, te, a === null ? l0 : function() {
            return ng(e),
            a(n)
        }
        )
    }
    function ag(e) {
        var t = e.memoizedState;
        if (t !== null)
            return t;
        t = {
            memoizedState: te,
            baseState: te,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: fn,
                lastRenderedState: te
            },
            next: null
        };
        var a = {};
        return t.next = {
            memoizedState: a,
            baseState: a,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: fn,
                lastRenderedState: a
            },
            next: null
        },
        e.memoizedState = t,
        e = e.alternate,
        e !== null && (e.memoizedState = t),
        t
    }
    function ng(e) {
        var t = ag(e);
        t.next === null && (t = e.alternate.memoizedState),
        fl(e, t.next.queue, {}, fa())
    }
    function Jc() {
        return Dt(Sl)
    }
    function ig() {
        return pt().memoizedState
    }
    function sg() {
        return pt().memoizedState
    }
    function o0(e) {
        for (var t = e.return; t !== null; ) {
            switch (t.tag) {
            case 24:
            case 3:
                var a = fa();
                e = Ln(a);
                var n = Un(t, e, a);
                n !== null && ($t(n, t, a),
                rl(n, t, a)),
                t = {
                    cache: Cc()
                },
                e.payload = t;
                return
            }
            t = t.return
        }
    }
    function r0(e, t, a) {
        var n = fa();
        a = {
            lane: n,
            revertLane: 0,
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Oo(e) ? og(t, a) : (a = Ac(e, t, a, n),
        a !== null && ($t(a, e, n),
        rg(a, t, n)))
    }
    function lg(e, t, a) {
        var n = fa();
        fl(e, t, a, n)
    }
    function fl(e, t, a, n) {
        var r = {
            lane: n,
            revertLane: 0,
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Oo(e))
            og(t, r);
        else {
            var h = e.alternate;
            if (e.lanes === 0 && (h === null || h.lanes === 0) && (h = t.lastRenderedReducer,
            h !== null))
                try {
                    var p = t.lastRenderedState
                      , v = h(p, a);
                    if (r.hasEagerState = !0,
                    r.eagerState = v,
                    oa(v, p))
                        return Co(e, t, r, 0),
                        nt === null && Eo(),
                        !1
                } catch {} finally {}
            if (a = Ac(e, t, r, n),
            a !== null)
                return $t(a, e, n),
                rg(a, t, n),
                !0
        }
        return !1
    }
    function Vc(e, t, a, n) {
        if (n = {
            lane: 2,
            revertLane: wu(),
            gesture: null,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        },
        Oo(e)) {
            if (t)
                throw Error(o(479))
        } else
            t = Ac(e, a, n, 2),
            t !== null && $t(t, e, 2)
    }
    function Oo(e) {
        var t = e.alternate;
        return e === Se || t !== null && t === Se
    }
    function og(e, t) {
        us = No = !0;
        var a = e.pending;
        a === null ? t.next = t : (t.next = a.next,
        a.next = t),
        e.pending = t
    }
    function rg(e, t, a) {
        if ((a & 4194048) !== 0) {
            var n = t.lanes;
            n &= e.pendingLanes,
            a |= n,
            t.lanes = a,
            hh(e, a)
        }
    }
    var gl = {
        readContext: Dt,
        use: Lo,
        useCallback: ft,
        useContext: ft,
        useEffect: ft,
        useImperativeHandle: ft,
        useLayoutEffect: ft,
        useInsertionEffect: ft,
        useMemo: ft,
        useReducer: ft,
        useRef: ft,
        useState: ft,
        useDebugValue: ft,
        useDeferredValue: ft,
        useTransition: ft,
        useSyncExternalStore: ft,
        useId: ft,
        useHostTransitionStatus: ft,
        useFormState: ft,
        useActionState: ft,
        useOptimistic: ft,
        useMemoCache: ft,
        useCacheRefresh: ft
    };
    gl.useEffectEvent = ft;
    var cg = {
        readContext: Dt,
        use: Lo,
        useCallback: function(e, t) {
            return Ot().memoizedState = [e, t === void 0 ? null : t],
            e
        },
        useContext: Dt,
        useEffect: Yf,
        useImperativeHandle: function(e, t, a) {
            a = a != null ? a.concat([e]) : null,
            _o(4194308, 4, Wf.bind(null, t, e), a)
        },
        useLayoutEffect: function(e, t) {
            return _o(4194308, 4, e, t)
        },
        useInsertionEffect: function(e, t) {
            _o(4, 2, e, t)
        },
        useMemo: function(e, t) {
            var a = Ot();
            t = t === void 0 ? null : t;
            var n = e();
            if (ki) {
                Ye(!0);
                try {
                    e()
                } finally {
                    Ye(!1)
                }
            }
            return a.memoizedState = [n, t],
            n
        },
        useReducer: function(e, t, a) {
            var n = Ot();
            if (a !== void 0) {
                var r = a(t);
                if (ki) {
                    Ye(!0);
                    try {
                        a(t)
                    } finally {
                        Ye(!1)
                    }
                }
            } else
                r = t;
            return n.memoizedState = n.baseState = r,
            e = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: e,
                lastRenderedState: r
            },
            n.queue = e,
            e = e.dispatch = r0.bind(null, Se, e),
            [n.memoizedState, e]
        },
        useRef: function(e) {
            var t = Ot();
            return e = {
                current: e
            },
            t.memoizedState = e
        },
        useState: function(e) {
            e = Hc(e);
            var t = e.queue
              , a = lg.bind(null, Se, t);
            return t.dispatch = a,
            [e.memoizedState, a]
        },
        useDebugValue: qc,
        useDeferredValue: function(e, t) {
            var a = Ot();
            return Kc(a, e, t)
        },
        useTransition: function() {
            var e = Hc(!1);
            return e = tg.bind(null, Se, e.queue, !0, !1),
            Ot().memoizedState = e,
            [!1, e]
        },
        useSyncExternalStore: function(e, t, a) {
            var n = Se
              , r = Ot();
            if (He) {
                if (a === void 0)
                    throw Error(o(407));
                a = a()
            } else {
                if (a = t(),
                nt === null)
                    throw Error(o(349));
                (Ge & 127) !== 0 || Sf(n, t, a)
            }
            r.memoizedState = a;
            var h = {
                value: a,
                getSnapshot: t
            };
            return r.queue = h,
            Yf(Tf.bind(null, n, h, e), [e]),
            n.flags |= 2048,
            hs(9, {
                destroy: void 0
            }, zf.bind(null, n, h, a, t), null),
            a
        },
        useId: function() {
            var e = Ot()
              , t = nt.identifierPrefix;
            if (He) {
                var a = Va
                  , n = Ja;
                a = (n & ~(1 << 32 - Te(n) - 1)).toString(32) + a,
                t = "_" + t + "R_" + a,
                a = jo++,
                0 < a && (t += "H" + a.toString(32)),
                t += "_"
            } else
                a = t0++,
                t = "_" + t + "r_" + a.toString(32) + "_";
            return e.memoizedState = t
        },
        useHostTransitionStatus: Jc,
        useFormState: Hf,
        useActionState: Hf,
        useOptimistic: function(e) {
            var t = Ot();
            t.memoizedState = t.baseState = e;
            var a = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: null,
                lastRenderedState: null
            };
            return t.queue = a,
            t = Vc.bind(null, Se, !0, a),
            a.dispatch = t,
            [e, t]
        },
        useMemoCache: Lc,
        useCacheRefresh: function() {
            return Ot().memoizedState = o0.bind(null, Se)
        },
        useEffectEvent: function(e) {
            var t = Ot()
              , a = {
                impl: e
            };
            return t.memoizedState = a,
            function() {
                if ((Ke & 2) !== 0)
                    throw Error(o(440));
                return a.impl.apply(void 0, arguments)
            }
        }
    }
      , Xc = {
        readContext: Dt,
        use: Lo,
        useCallback: Zf,
        useContext: Dt,
        useEffect: Fc,
        useImperativeHandle: Pf,
        useInsertionEffect: Vf,
        useLayoutEffect: Xf,
        useMemo: $f,
        useReducer: Uo,
        useRef: Kf,
        useState: function() {
            return Uo(fn)
        },
        useDebugValue: qc,
        useDeferredValue: function(e, t) {
            var a = pt();
            return eg(a, Ze.memoizedState, e, t)
        },
        useTransition: function() {
            var e = Uo(fn)[0]
              , t = pt().memoizedState;
            return [typeof e == "boolean" ? e : hl(e), t]
        },
        useSyncExternalStore: xf,
        useId: ig,
        useHostTransitionStatus: Jc,
        useFormState: Of,
        useActionState: Of,
        useOptimistic: function(e, t) {
            var a = pt();
            return Nf(a, Ze, e, t)
        },
        useMemoCache: Lc,
        useCacheRefresh: sg
    };
    Xc.useEffectEvent = Jf;
    var ug = {
        readContext: Dt,
        use: Lo,
        useCallback: Zf,
        useContext: Dt,
        useEffect: Fc,
        useImperativeHandle: Pf,
        useInsertionEffect: Vf,
        useLayoutEffect: Xf,
        useMemo: $f,
        useReducer: _c,
        useRef: Kf,
        useState: function() {
            return _c(fn)
        },
        useDebugValue: qc,
        useDeferredValue: function(e, t) {
            var a = pt();
            return Ze === null ? Kc(a, e, t) : eg(a, Ze.memoizedState, e, t)
        },
        useTransition: function() {
            var e = _c(fn)[0]
              , t = pt().memoizedState;
            return [typeof e == "boolean" ? e : hl(e), t]
        },
        useSyncExternalStore: xf,
        useId: ig,
        useHostTransitionStatus: Jc,
        useFormState: qf,
        useActionState: qf,
        useOptimistic: function(e, t) {
            var a = pt();
            return Ze !== null ? Nf(a, Ze, e, t) : (a.baseState = e,
            [e, a.queue.dispatch])
        },
        useMemoCache: Lc,
        useCacheRefresh: sg
    };
    ug.useEffectEvent = Jf;
    function Wc(e, t, a, n) {
        t = e.memoizedState,
        a = a(n, t),
        a = a == null ? t : b({}, t, a),
        e.memoizedState = a,
        e.lanes === 0 && (e.updateQueue.baseState = a)
    }
    var Pc = {
        enqueueSetState: function(e, t, a) {
            e = e._reactInternals;
            var n = fa()
              , r = Ln(n);
            r.payload = t,
            a != null && (r.callback = a),
            t = Un(e, r, n),
            t !== null && ($t(t, e, n),
            rl(t, e, n))
        },
        enqueueReplaceState: function(e, t, a) {
            e = e._reactInternals;
            var n = fa()
              , r = Ln(n);
            r.tag = 1,
            r.payload = t,
            a != null && (r.callback = a),
            t = Un(e, r, n),
            t !== null && ($t(t, e, n),
            rl(t, e, n))
        },
        enqueueForceUpdate: function(e, t) {
            e = e._reactInternals;
            var a = fa()
              , n = Ln(a);
            n.tag = 2,
            t != null && (n.callback = t),
            t = Un(e, n, a),
            t !== null && ($t(t, e, a),
            rl(t, e, a))
        }
    };
    function Ag(e, t, a, n, r, h, p) {
        return e = e.stateNode,
        typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(n, h, p) : t.prototype && t.prototype.isPureReactComponent ? !el(a, n) || !el(r, h) : !0
    }
    function hg(e, t, a, n) {
        e = t.state,
        typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(a, n),
        typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(a, n),
        t.state !== e && Pc.enqueueReplaceState(t, t.state, null)
    }
    function Ii(e, t) {
        var a = t;
        if ("ref" in t) {
            a = {};
            for (var n in t)
                n !== "ref" && (a[n] = t[n])
        }
        if (e = e.defaultProps) {
            a === t && (a = b({}, a));
            for (var r in e)
                a[r] === void 0 && (a[r] = e[r])
        }
        return a
    }
    function fg(e) {
        vo(e)
    }
    function gg(e) {
        console.error(e)
    }
    function dg(e) {
        vo(e)
    }
    function Fo(e, t) {
        try {
            var a = e.onUncaughtError;
            a(t.value, {
                componentStack: t.stack
            })
        } catch (n) {
            setTimeout(function() {
                throw n
            })
        }
    }
    function mg(e, t, a) {
        try {
            var n = e.onCaughtError;
            n(a.value, {
                componentStack: a.stack,
                errorBoundary: t.tag === 1 ? t.stateNode : null
            })
        } catch (r) {
            setTimeout(function() {
                throw r
            })
        }
    }
    function Zc(e, t, a) {
        return a = Ln(a),
        a.tag = 3,
        a.payload = {
            element: null
        },
        a.callback = function() {
            Fo(e, t)
        }
        ,
        a
    }
    function pg(e) {
        return e = Ln(e),
        e.tag = 3,
        e
    }
    function bg(e, t, a, n) {
        var r = a.type.getDerivedStateFromError;
        if (typeof r == "function") {
            var h = n.value;
            e.payload = function() {
                return r(h)
            }
            ,
            e.callback = function() {
                mg(t, a, n)
            }
        }
        var p = a.stateNode;
        p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
            mg(t, a, n),
            typeof r != "function" && (Kn === null ? Kn = new Set([this]) : Kn.add(this));
            var v = n.stack;
            this.componentDidCatch(n.value, {
                componentStack: v !== null ? v : ""
            })
        }
        )
    }
    function c0(e, t, a, n, r) {
        if (a.flags |= 32768,
        n !== null && typeof n == "object" && typeof n.then == "function") {
            if (t = a.alternate,
            t !== null && is(t, a, r, !0),
            a = ca.current,
            a !== null) {
                switch (a.tag) {
                case 31:
                case 13:
                    return Ma === null ? tr() : a.alternate === null && gt === 0 && (gt = 3),
                    a.flags &= -257,
                    a.flags |= 65536,
                    a.lanes = r,
                    n === So ? a.flags |= 16384 : (t = a.updateQueue,
                    t === null ? a.updateQueue = new Set([n]) : t.add(n),
                    Bu(e, n, r)),
                    !1;
                case 22:
                    return a.flags |= 65536,
                    n === So ? a.flags |= 16384 : (t = a.updateQueue,
                    t === null ? (t = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([n])
                    },
                    a.updateQueue = t) : (a = t.retryQueue,
                    a === null ? t.retryQueue = new Set([n]) : a.add(n)),
                    Bu(e, n, r)),
                    !1
                }
                throw Error(o(435, a.tag))
            }
            return Bu(e, n, r),
            tr(),
            !1
        }
        if (He)
            return t = ca.current,
            t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256),
            t.flags |= 65536,
            t.lanes = r,
            n !== pc && (e = Error(o(422), {
                cause: n
            }),
            nl(Ba(e, a)))) : (n !== pc && (t = Error(o(423), {
                cause: n
            }),
            nl(Ba(t, a))),
            e = e.current.alternate,
            e.flags |= 65536,
            r &= -r,
            e.lanes |= r,
            n = Ba(n, a),
            r = Zc(e.stateNode, n, r),
            Qc(e, r),
            gt !== 4 && (gt = 2)),
            !1;
        var h = Error(o(520), {
            cause: n
        });
        if (h = Ba(h, a),
        Cl === null ? Cl = [h] : Cl.push(h),
        gt !== 4 && (gt = 2),
        t === null)
            return !0;
        n = Ba(n, a),
        a = t;
        do {
            switch (a.tag) {
            case 3:
                return a.flags |= 65536,
                e = r & -r,
                a.lanes |= e,
                e = Zc(a.stateNode, n, e),
                Qc(a, e),
                !1;
            case 1:
                if (t = a.type,
                h = a.stateNode,
                (a.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (Kn === null || !Kn.has(h))))
                    return a.flags |= 65536,
                    r &= -r,
                    a.lanes |= r,
                    r = pg(r),
                    bg(r, e, a, n),
                    Qc(a, r),
                    !1
            }
            a = a.return
        } while (a !== null);
        return !1
    }
    var $c = Error(o(461))
      , Et = !1;
    function Rt(e, t, a, n) {
        t.child = e === null ? Cf(t, null, a, n) : Bi(t, e.child, a, n)
    }
    function yg(e, t, a, n, r) {
        a = a.render;
        var h = t.ref;
        if ("ref" in n) {
            var p = {};
            for (var v in n)
                v !== "ref" && (p[v] = n[v])
        } else
            p = n;
        return yi(t),
        n = Rc(e, t, a, p, h, r),
        v = Nc(),
        e !== null && !Et ? (jc(e, t, r),
        gn(e, t, r)) : (He && v && dc(t),
        t.flags |= 1,
        Rt(e, t, n, r),
        t.child)
    }
    function vg(e, t, a, n, r) {
        if (e === null) {
            var h = a.type;
            return typeof h == "function" && !hc(h) && h.defaultProps === void 0 && a.compare === null ? (t.tag = 15,
            t.type = h,
            Eg(e, t, h, n, r)) : (e = ko(a.type, null, n, t, t.mode, r),
            e.ref = t.ref,
            e.return = t,
            t.child = e)
        }
        if (h = e.child,
        !ou(e, r)) {
            var p = h.memoizedProps;
            if (a = a.compare,
            a = a !== null ? a : el,
            a(p, n) && e.ref === t.ref)
                return gn(e, t, r)
        }
        return t.flags |= 1,
        e = rn(h, n),
        e.ref = t.ref,
        e.return = t,
        t.child = e
    }
    function Eg(e, t, a, n, r) {
        if (e !== null) {
            var h = e.memoizedProps;
            if (el(h, n) && e.ref === t.ref)
                if (Et = !1,
                t.pendingProps = n = h,
                ou(e, r))
                    (e.flags & 131072) !== 0 && (Et = !0);
                else
                    return t.lanes = e.lanes,
                    gn(e, t, r)
        }
        return eu(e, t, a, n, r)
    }
    function Cg(e, t, a, n) {
        var r = n.children
          , h = e !== null ? e.memoizedState : null;
        if (e === null && t.stateNode === null && (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        n.mode === "hidden") {
            if ((t.flags & 128) !== 0) {
                if (h = h !== null ? h.baseLanes | a : a,
                e !== null) {
                    for (n = t.child = e.child,
                    r = 0; n !== null; )
                        r = r | n.lanes | n.childLanes,
                        n = n.sibling;
                    n = r & ~h
                } else
                    n = 0,
                    t.child = null;
                return Bg(e, t, h, a, n)
            }
            if ((a & 536870912) !== 0)
                t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                },
                e !== null && Qo(t, h !== null ? h.cachePool : null),
                h !== null ? If(t, h) : Sc(),
                wf(t);
            else
                return n = t.lanes = 536870912,
                Bg(e, t, h !== null ? h.baseLanes | a : a, a, n)
        } else
            h !== null ? (Qo(t, h.cachePool),
            If(t, h),
            Hn(),
            t.memoizedState = null) : (e !== null && Qo(t, null),
            Sc(),
            Hn());
        return Rt(e, t, r, a),
        t.child
    }
    function dl(e, t) {
        return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }),
        t.sibling
    }
    function Bg(e, t, a, n, r) {
        var h = kc();
        return h = h === null ? null : {
            parent: yt._currentValue,
            pool: h
        },
        t.memoizedState = {
            baseLanes: a,
            cachePool: h
        },
        e !== null && Qo(t, null),
        Sc(),
        wf(t),
        e !== null && is(e, t, n, !0),
        t.childLanes = r,
        null
    }
    function qo(e, t) {
        return t = Yo({
            mode: t.mode,
            children: t.children
        }, e.mode),
        t.ref = e.ref,
        e.child = t,
        t.return = e,
        t
    }
    function kg(e, t, a) {
        return Bi(t, e.child, null, a),
        e = qo(t, t.pendingProps),
        e.flags |= 2,
        ua(t),
        t.memoizedState = null,
        e
    }
    function u0(e, t, a) {
        var n = t.pendingProps
          , r = (t.flags & 128) !== 0;
        if (t.flags &= -129,
        e === null) {
            if (He) {
                if (n.mode === "hidden")
                    return e = qo(t, n),
                    t.lanes = 536870912,
                    dl(null, e);
                if (Tc(t),
                (e = lt) ? (e = jd(e, wa),
                e = e !== null && e.data === "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: Dn !== null ? {
                        id: Ja,
                        overflow: Va
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                a = of(e),
                a.return = t,
                t.child = a,
                Tt = t,
                lt = null)) : e = null,
                e === null)
                    throw Nn(t);
                return t.lanes = 536870912,
                null
            }
            return qo(t, n)
        }
        var h = e.memoizedState;
        if (h !== null) {
            var p = h.dehydrated;
            if (Tc(t),
            r)
                if (t.flags & 256)
                    t.flags &= -257,
                    t = kg(e, t, a);
                else if (t.memoizedState !== null)
                    t.child = e.child,
                    t.flags |= 128,
                    t = null;
                else
                    throw Error(o(558));
            else if (Et || is(e, t, a, !1),
            r = (a & e.childLanes) !== 0,
            Et || r) {
                if (n = nt,
                n !== null && (p = fh(n, a),
                p !== 0 && p !== h.retryLane))
                    throw h.retryLane = p,
                    di(e, p),
                    $t(n, e, p),
                    $c;
                tr(),
                t = kg(e, t, a)
            } else
                e = h.treeContext,
                lt = Qa(p.nextSibling),
                Tt = t,
                He = !0,
                Rn = null,
                wa = !1,
                e !== null && uf(t, e),
                t = qo(t, n),
                t.flags |= 4096;
            return t
        }
        return e = rn(e.child, {
            mode: n.mode,
            children: n.children
        }),
        e.ref = t.ref,
        t.child = e,
        e.return = t,
        e
    }
    function Ko(e, t) {
        var a = t.ref;
        if (a === null)
            e !== null && e.ref !== null && (t.flags |= 4194816);
        else {
            if (typeof a != "function" && typeof a != "object")
                throw Error(o(284));
            (e === null || e.ref !== a) && (t.flags |= 4194816)
        }
    }
    function eu(e, t, a, n, r) {
        return yi(t),
        a = Rc(e, t, a, n, void 0, r),
        n = Nc(),
        e !== null && !Et ? (jc(e, t, r),
        gn(e, t, r)) : (He && n && dc(t),
        t.flags |= 1,
        Rt(e, t, a, r),
        t.child)
    }
    function Ig(e, t, a, n, r, h) {
        return yi(t),
        t.updateQueue = null,
        a = Qf(t, n, a, r),
        Mf(e),
        n = Nc(),
        e !== null && !Et ? (jc(e, t, h),
        gn(e, t, h)) : (He && n && dc(t),
        t.flags |= 1,
        Rt(e, t, a, h),
        t.child)
    }
    function wg(e, t, a, n, r) {
        if (yi(t),
        t.stateNode === null) {
            var h = es
              , p = a.contextType;
            typeof p == "object" && p !== null && (h = Dt(p)),
            h = new a(n,h),
            t.memoizedState = h.state !== null && h.state !== void 0 ? h.state : null,
            h.updater = Pc,
            t.stateNode = h,
            h._reactInternals = t,
            h = t.stateNode,
            h.props = n,
            h.state = t.memoizedState,
            h.refs = {},
            wc(t),
            p = a.contextType,
            h.context = typeof p == "object" && p !== null ? Dt(p) : es,
            h.state = t.memoizedState,
            p = a.getDerivedStateFromProps,
            typeof p == "function" && (Wc(t, a, p, n),
            h.state = t.memoizedState),
            typeof a.getDerivedStateFromProps == "function" || typeof h.getSnapshotBeforeUpdate == "function" || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (p = h.state,
            typeof h.componentWillMount == "function" && h.componentWillMount(),
            typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount(),
            p !== h.state && Pc.enqueueReplaceState(h, h.state, null),
            ul(t, n, h, r),
            cl(),
            h.state = t.memoizedState),
            typeof h.componentDidMount == "function" && (t.flags |= 4194308),
            n = !0
        } else if (e === null) {
            h = t.stateNode;
            var v = t.memoizedProps
              , S = Ii(a, v);
            h.props = S;
            var H = h.context
              , P = a.contextType;
            p = es,
            typeof P == "object" && P !== null && (p = Dt(P));
            var ae = a.getDerivedStateFromProps;
            P = typeof ae == "function" || typeof h.getSnapshotBeforeUpdate == "function",
            v = t.pendingProps !== v,
            P || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (v || H !== p) && hg(t, h, n, p),
            Gn = !1;
            var q = t.memoizedState;
            h.state = q,
            ul(t, n, h, r),
            cl(),
            H = t.memoizedState,
            v || q !== H || Gn ? (typeof ae == "function" && (Wc(t, a, ae, n),
            H = t.memoizedState),
            (S = Gn || Ag(t, a, S, n, q, H, p)) ? (P || typeof h.UNSAFE_componentWillMount != "function" && typeof h.componentWillMount != "function" || (typeof h.componentWillMount == "function" && h.componentWillMount(),
            typeof h.UNSAFE_componentWillMount == "function" && h.UNSAFE_componentWillMount()),
            typeof h.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308),
            t.memoizedProps = n,
            t.memoizedState = H),
            h.props = n,
            h.state = H,
            h.context = p,
            n = S) : (typeof h.componentDidMount == "function" && (t.flags |= 4194308),
            n = !1)
        } else {
            h = t.stateNode,
            Mc(e, t),
            p = t.memoizedProps,
            P = Ii(a, p),
            h.props = P,
            ae = t.pendingProps,
            q = h.context,
            H = a.contextType,
            S = es,
            typeof H == "object" && H !== null && (S = Dt(H)),
            v = a.getDerivedStateFromProps,
            (H = typeof v == "function" || typeof h.getSnapshotBeforeUpdate == "function") || typeof h.UNSAFE_componentWillReceiveProps != "function" && typeof h.componentWillReceiveProps != "function" || (p !== ae || q !== S) && hg(t, h, n, S),
            Gn = !1,
            q = t.memoizedState,
            h.state = q,
            ul(t, n, h, r),
            cl();
            var J = t.memoizedState;
            p !== ae || q !== J || Gn || e !== null && e.dependencies !== null && wo(e.dependencies) ? (typeof v == "function" && (Wc(t, a, v, n),
            J = t.memoizedState),
            (P = Gn || Ag(t, a, P, n, q, J, S) || e !== null && e.dependencies !== null && wo(e.dependencies)) ? (H || typeof h.UNSAFE_componentWillUpdate != "function" && typeof h.componentWillUpdate != "function" || (typeof h.componentWillUpdate == "function" && h.componentWillUpdate(n, J, S),
            typeof h.UNSAFE_componentWillUpdate == "function" && h.UNSAFE_componentWillUpdate(n, J, S)),
            typeof h.componentDidUpdate == "function" && (t.flags |= 4),
            typeof h.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof h.componentDidUpdate != "function" || p === e.memoizedProps && q === e.memoizedState || (t.flags |= 4),
            typeof h.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && q === e.memoizedState || (t.flags |= 1024),
            t.memoizedProps = n,
            t.memoizedState = J),
            h.props = n,
            h.state = J,
            h.context = S,
            n = P) : (typeof h.componentDidUpdate != "function" || p === e.memoizedProps && q === e.memoizedState || (t.flags |= 4),
            typeof h.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && q === e.memoizedState || (t.flags |= 1024),
            n = !1)
        }
        return h = n,
        Ko(e, t),
        n = (t.flags & 128) !== 0,
        h || n ? (h = t.stateNode,
        a = n && typeof a.getDerivedStateFromError != "function" ? null : h.render(),
        t.flags |= 1,
        e !== null && n ? (t.child = Bi(t, e.child, null, r),
        t.child = Bi(t, null, a, r)) : Rt(e, t, a, r),
        t.memoizedState = h.state,
        e = t.child) : e = gn(e, t, r),
        e
    }
    function Mg(e, t, a, n) {
        return pi(),
        t.flags |= 256,
        Rt(e, t, a, n),
        t.child
    }
    var tu = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };
    function au(e) {
        return {
            baseLanes: e,
            cachePool: mf()
        }
    }
    function nu(e, t, a) {
        return e = e !== null ? e.childLanes & ~a : 0,
        t && (e |= ha),
        e
    }
    function Qg(e, t, a) {
        var n = t.pendingProps, r = !1, h = (t.flags & 128) !== 0, p;
        if ((p = h) || (p = e !== null && e.memoizedState === null ? !1 : (mt.current & 2) !== 0),
        p && (r = !0,
        t.flags &= -129),
        p = (t.flags & 32) !== 0,
        t.flags &= -33,
        e === null) {
            if (He) {
                if (r ? _n(t) : Hn(),
                (e = lt) ? (e = jd(e, wa),
                e = e !== null && e.data !== "&" ? e : null,
                e !== null && (t.memoizedState = {
                    dehydrated: e,
                    treeContext: Dn !== null ? {
                        id: Ja,
                        overflow: Va
                    } : null,
                    retryLane: 536870912,
                    hydrationErrors: null
                },
                a = of(e),
                a.return = t,
                t.child = a,
                Tt = t,
                lt = null)) : e = null,
                e === null)
                    throw Nn(t);
                return Uu(e) ? t.lanes = 32 : t.lanes = 536870912,
                null
            }
            var v = n.children;
            return n = n.fallback,
            r ? (Hn(),
            r = t.mode,
            v = Yo({
                mode: "hidden",
                children: v
            }, r),
            n = mi(n, r, a, null),
            v.return = t,
            n.return = t,
            v.sibling = n,
            t.child = v,
            n = t.child,
            n.memoizedState = au(a),
            n.childLanes = nu(e, p, a),
            t.memoizedState = tu,
            dl(null, n)) : (_n(t),
            iu(t, v))
        }
        var S = e.memoizedState;
        if (S !== null && (v = S.dehydrated,
        v !== null)) {
            if (h)
                t.flags & 256 ? (_n(t),
                t.flags &= -257,
                t = su(e, t, a)) : t.memoizedState !== null ? (Hn(),
                t.child = e.child,
                t.flags |= 128,
                t = null) : (Hn(),
                v = n.fallback,
                r = t.mode,
                n = Yo({
                    mode: "visible",
                    children: n.children
                }, r),
                v = mi(v, r, a, null),
                v.flags |= 2,
                n.return = t,
                v.return = t,
                n.sibling = v,
                t.child = n,
                Bi(t, e.child, null, a),
                n = t.child,
                n.memoizedState = au(a),
                n.childLanes = nu(e, p, a),
                t.memoizedState = tu,
                t = dl(null, n));
            else if (_n(t),
            Uu(v)) {
                if (p = v.nextSibling && v.nextSibling.dataset,
                p)
                    var H = p.dgst;
                p = H,
                n = Error(o(419)),
                n.stack = "",
                n.digest = p,
                nl({
                    value: n,
                    source: null,
                    stack: null
                }),
                t = su(e, t, a)
            } else if (Et || is(e, t, a, !1),
            p = (a & e.childLanes) !== 0,
            Et || p) {
                if (p = nt,
                p !== null && (n = fh(p, a),
                n !== 0 && n !== S.retryLane))
                    throw S.retryLane = n,
                    di(e, n),
                    $t(p, e, n),
                    $c;
                Lu(v) || tr(),
                t = su(e, t, a)
            } else
                Lu(v) ? (t.flags |= 192,
                t.child = e.child,
                t = null) : (e = S.treeContext,
                lt = Qa(v.nextSibling),
                Tt = t,
                He = !0,
                Rn = null,
                wa = !1,
                e !== null && uf(t, e),
                t = iu(t, n.children),
                t.flags |= 4096);
            return t
        }
        return r ? (Hn(),
        v = n.fallback,
        r = t.mode,
        S = e.child,
        H = S.sibling,
        n = rn(S, {
            mode: "hidden",
            children: n.children
        }),
        n.subtreeFlags = S.subtreeFlags & 65011712,
        H !== null ? v = rn(H, v) : (v = mi(v, r, a, null),
        v.flags |= 2),
        v.return = t,
        n.return = t,
        n.sibling = v,
        t.child = n,
        dl(null, n),
        n = t.child,
        v = e.child.memoizedState,
        v === null ? v = au(a) : (r = v.cachePool,
        r !== null ? (S = yt._currentValue,
        r = r.parent !== S ? {
            parent: S,
            pool: S
        } : r) : r = mf(),
        v = {
            baseLanes: v.baseLanes | a,
            cachePool: r
        }),
        n.memoizedState = v,
        n.childLanes = nu(e, p, a),
        t.memoizedState = tu,
        dl(e.child, n)) : (_n(t),
        a = e.child,
        e = a.sibling,
        a = rn(a, {
            mode: "visible",
            children: n.children
        }),
        a.return = t,
        a.sibling = null,
        e !== null && (p = t.deletions,
        p === null ? (t.deletions = [e],
        t.flags |= 16) : p.push(e)),
        t.child = a,
        t.memoizedState = null,
        a)
    }
    function iu(e, t) {
        return t = Yo({
            mode: "visible",
            children: t
        }, e.mode),
        t.return = e,
        e.child = t
    }
    function Yo(e, t) {
        return e = ra(22, e, null, t),
        e.lanes = 0,
        e
    }
    function su(e, t, a) {
        return Bi(t, e.child, null, a),
        e = iu(t, t.pendingProps.children),
        e.flags |= 2,
        t.memoizedState = null,
        e
    }
    function xg(e, t, a) {
        e.lanes |= t;
        var n = e.alternate;
        n !== null && (n.lanes |= t),
        vc(e.return, t, a)
    }
    function lu(e, t, a, n, r, h) {
        var p = e.memoizedState;
        p === null ? e.memoizedState = {
            isBackwards: t,
            rendering: null,
            renderingStartTime: 0,
            last: n,
            tail: a,
            tailMode: r,
            treeForkCount: h
        } : (p.isBackwards = t,
        p.rendering = null,
        p.renderingStartTime = 0,
        p.last = n,
        p.tail = a,
        p.tailMode = r,
        p.treeForkCount = h)
    }
    function Sg(e, t, a) {
        var n = t.pendingProps
          , r = n.revealOrder
          , h = n.tail;
        n = n.children;
        var p = mt.current
          , v = (p & 2) !== 0;
        if (v ? (p = p & 1 | 2,
        t.flags |= 128) : p &= 1,
        $(mt, p),
        Rt(e, t, n, a),
        n = He ? al : 0,
        !v && e !== null && (e.flags & 128) !== 0)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && xg(e, a, t);
                else if (e.tag === 19)
                    xg(e, a, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        switch (r) {
        case "forwards":
            for (a = t.child,
            r = null; a !== null; )
                e = a.alternate,
                e !== null && Ro(e) === null && (r = a),
                a = a.sibling;
            a = r,
            a === null ? (r = t.child,
            t.child = null) : (r = a.sibling,
            a.sibling = null),
            lu(t, !1, r, a, h, n);
            break;
        case "backwards":
        case "unstable_legacy-backwards":
            for (a = null,
            r = t.child,
            t.child = null; r !== null; ) {
                if (e = r.alternate,
                e !== null && Ro(e) === null) {
                    t.child = r;
                    break
                }
                e = r.sibling,
                r.sibling = a,
                a = r,
                r = e
            }
            lu(t, !0, a, null, h, n);
            break;
        case "together":
            lu(t, !1, null, null, void 0, n);
            break;
        default:
            t.memoizedState = null
        }
        return t.child
    }
    function gn(e, t, a) {
        if (e !== null && (t.dependencies = e.dependencies),
        qn |= t.lanes,
        (a & t.childLanes) === 0)
            if (e !== null) {
                if (is(e, t, a, !1),
                (a & t.childLanes) === 0)
                    return null
            } else
                return null;
        if (e !== null && t.child !== e.child)
            throw Error(o(153));
        if (t.child !== null) {
            for (e = t.child,
            a = rn(e, e.pendingProps),
            t.child = a,
            a.return = t; e.sibling !== null; )
                e = e.sibling,
                a = a.sibling = rn(e, e.pendingProps),
                a.return = t;
            a.sibling = null
        }
        return t.child
    }
    function ou(e, t) {
        return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies,
        !!(e !== null && wo(e)))
    }
    function A0(e, t, a) {
        switch (t.tag) {
        case 3:
            it(t, t.stateNode.containerInfo),
            jn(t, yt, e.memoizedState.cache),
            pi();
            break;
        case 27:
        case 5:
            _t(t);
            break;
        case 4:
            it(t, t.stateNode.containerInfo);
            break;
        case 10:
            jn(t, t.type, t.memoizedProps.value);
            break;
        case 31:
            if (t.memoizedState !== null)
                return t.flags |= 128,
                Tc(t),
                null;
            break;
        case 13:
            var n = t.memoizedState;
            if (n !== null)
                return n.dehydrated !== null ? (_n(t),
                t.flags |= 128,
                null) : (a & t.child.childLanes) !== 0 ? Qg(e, t, a) : (_n(t),
                e = gn(e, t, a),
                e !== null ? e.sibling : null);
            _n(t);
            break;
        case 19:
            var r = (e.flags & 128) !== 0;
            if (n = (a & t.childLanes) !== 0,
            n || (is(e, t, a, !1),
            n = (a & t.childLanes) !== 0),
            r) {
                if (n)
                    return Sg(e, t, a);
                t.flags |= 128
            }
            if (r = t.memoizedState,
            r !== null && (r.rendering = null,
            r.tail = null,
            r.lastEffect = null),
            $(mt, mt.current),
            n)
                break;
            return null;
        case 22:
            return t.lanes = 0,
            Cg(e, t, a, t.pendingProps);
        case 24:
            jn(t, yt, e.memoizedState.cache)
        }
        return gn(e, t, a)
    }
    function zg(e, t, a) {
        if (e !== null)
            if (e.memoizedProps !== t.pendingProps)
                Et = !0;
            else {
                if (!ou(e, a) && (t.flags & 128) === 0)
                    return Et = !1,
                    A0(e, t, a);
                Et = (e.flags & 131072) !== 0
            }
        else
            Et = !1,
            He && (t.flags & 1048576) !== 0 && cf(t, al, t.index);
        switch (t.lanes = 0,
        t.tag) {
        case 16:
            e: {
                var n = t.pendingProps;
                if (e = Ei(t.elementType),
                t.type = e,
                typeof e == "function")
                    hc(e) ? (n = Ii(e, n),
                    t.tag = 1,
                    t = wg(null, t, e, n, a)) : (t.tag = 0,
                    t = eu(null, t, e, n, a));
                else {
                    if (e != null) {
                        var r = e.$$typeof;
                        if (r === G) {
                            t.tag = 11,
                            t = yg(null, t, e, n, a);
                            break e
                        } else if (r === N) {
                            t.tag = 14,
                            t = vg(null, t, e, n, a);
                            break e
                        }
                    }
                    throw t = ne(e) || e,
                    Error(o(306, t, ""))
                }
            }
            return t;
        case 0:
            return eu(e, t, t.type, t.pendingProps, a);
        case 1:
            return n = t.type,
            r = Ii(n, t.pendingProps),
            wg(e, t, n, r, a);
        case 3:
            e: {
                if (it(t, t.stateNode.containerInfo),
                e === null)
                    throw Error(o(387));
                n = t.pendingProps;
                var h = t.memoizedState;
                r = h.element,
                Mc(e, t),
                ul(t, n, null, a);
                var p = t.memoizedState;
                if (n = p.cache,
                jn(t, yt, n),
                n !== h.cache && Ec(t, [yt], a, !0),
                cl(),
                n = p.element,
                h.isDehydrated)
                    if (h = {
                        element: n,
                        isDehydrated: !1,
                        cache: p.cache
                    },
                    t.updateQueue.baseState = h,
                    t.memoizedState = h,
                    t.flags & 256) {
                        t = Mg(e, t, n, a);
                        break e
                    } else if (n !== r) {
                        r = Ba(Error(o(424)), t),
                        nl(r),
                        t = Mg(e, t, n, a);
                        break e
                    } else {
                        switch (e = t.stateNode.containerInfo,
                        e.nodeType) {
                        case 9:
                            e = e.body;
                            break;
                        default:
                            e = e.nodeName === "HTML" ? e.ownerDocument.body : e
                        }
                        for (lt = Qa(e.firstChild),
                        Tt = t,
                        He = !0,
                        Rn = null,
                        wa = !0,
                        a = Cf(t, null, n, a),
                        t.child = a; a; )
                            a.flags = a.flags & -3 | 4096,
                            a = a.sibling
                    }
                else {
                    if (pi(),
                    n === r) {
                        t = gn(e, t, a);
                        break e
                    }
                    Rt(e, t, n, a)
                }
                t = t.child
            }
            return t;
        case 26:
            return Ko(e, t),
            e === null ? (a = Od(t.type, null, t.pendingProps, null)) ? t.memoizedState = a : He || (a = t.type,
            e = t.pendingProps,
            n = rr(de.current).createElement(a),
            n[zt] = t,
            n[Jt] = e,
            Nt(n, a, e),
            wt(n),
            t.stateNode = n) : t.memoizedState = Od(t.type, e.memoizedProps, t.pendingProps, e.memoizedState),
            null;
        case 27:
            return _t(t),
            e === null && He && (n = t.stateNode = Ud(t.type, t.pendingProps, de.current),
            Tt = t,
            wa = !0,
            r = lt,
            Xn(t.type) ? (_u = r,
            lt = Qa(n.firstChild)) : lt = r),
            Rt(e, t, t.pendingProps.children, a),
            Ko(e, t),
            e === null && (t.flags |= 4194304),
            t.child;
        case 5:
            return e === null && He && ((r = n = lt) && (n = H0(n, t.type, t.pendingProps, wa),
            n !== null ? (t.stateNode = n,
            Tt = t,
            lt = Qa(n.firstChild),
            wa = !1,
            r = !0) : r = !1),
            r || Nn(t)),
            _t(t),
            r = t.type,
            h = t.pendingProps,
            p = e !== null ? e.memoizedProps : null,
            n = h.children,
            Nu(r, h) ? n = null : p !== null && Nu(r, p) && (t.flags |= 32),
            t.memoizedState !== null && (r = Rc(e, t, a0, null, null, a),
            Sl._currentValue = r),
            Ko(e, t),
            Rt(e, t, n, a),
            t.child;
        case 6:
            return e === null && He && ((e = a = lt) && (a = O0(a, t.pendingProps, wa),
            a !== null ? (t.stateNode = a,
            Tt = t,
            lt = null,
            e = !0) : e = !1),
            e || Nn(t)),
            null;
        case 13:
            return Qg(e, t, a);
        case 4:
            return it(t, t.stateNode.containerInfo),
            n = t.pendingProps,
            e === null ? t.child = Bi(t, null, n, a) : Rt(e, t, n, a),
            t.child;
        case 11:
            return yg(e, t, t.type, t.pendingProps, a);
        case 7:
            return Rt(e, t, t.pendingProps, a),
            t.child;
        case 8:
            return Rt(e, t, t.pendingProps.children, a),
            t.child;
        case 12:
            return Rt(e, t, t.pendingProps.children, a),
            t.child;
        case 10:
            return n = t.pendingProps,
            jn(t, t.type, n.value),
            Rt(e, t, n.children, a),
            t.child;
        case 9:
            return r = t.type._context,
            n = t.pendingProps.children,
            yi(t),
            r = Dt(r),
            n = n(r),
            t.flags |= 1,
            Rt(e, t, n, a),
            t.child;
        case 14:
            return vg(e, t, t.type, t.pendingProps, a);
        case 15:
            return Eg(e, t, t.type, t.pendingProps, a);
        case 19:
            return Sg(e, t, a);
        case 31:
            return u0(e, t, a);
        case 22:
            return Cg(e, t, a, t.pendingProps);
        case 24:
            return yi(t),
            n = Dt(yt),
            e === null ? (r = kc(),
            r === null && (r = nt,
            h = Cc(),
            r.pooledCache = h,
            h.refCount++,
            h !== null && (r.pooledCacheLanes |= a),
            r = h),
            t.memoizedState = {
                parent: n,
                cache: r
            },
            wc(t),
            jn(t, yt, r)) : ((e.lanes & a) !== 0 && (Mc(e, t),
            ul(t, null, null, a),
            cl()),
            r = e.memoizedState,
            h = t.memoizedState,
            r.parent !== n ? (r = {
                parent: n,
                cache: n
            },
            t.memoizedState = r,
            t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r),
            jn(t, yt, n)) : (n = h.cache,
            jn(t, yt, n),
            n !== r.cache && Ec(t, [yt], a, !0))),
            Rt(e, t, t.pendingProps.children, a),
            t.child;
        case 29:
            throw t.pendingProps
        }
        throw Error(o(156, t.tag))
    }
    function dn(e) {
        e.flags |= 4
    }
    function ru(e, t, a, n, r) {
        if ((t = (e.mode & 32) !== 0) && (t = !1),
        t) {
            if (e.flags |= 16777216,
            (r & 335544128) === r)
                if (e.stateNode.complete)
                    e.flags |= 8192;
                else if (id())
                    e.flags |= 8192;
                else
                    throw Ci = So,
                    Ic
        } else
            e.flags &= -16777217
    }
    function Tg(e, t) {
        if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
            e.flags &= -16777217;
        else if (e.flags |= 16777216,
        !Jd(t))
            if (id())
                e.flags |= 8192;
            else
                throw Ci = So,
                Ic
    }
    function Jo(e, t) {
        t !== null && (e.flags |= 4),
        e.flags & 16384 && (t = e.tag !== 22 ? uh() : 536870912,
        e.lanes |= t,
        ms |= t)
    }
    function ml(e, t) {
        if (!He)
            switch (e.tailMode) {
            case "hidden":
                t = e.tail;
                for (var a = null; t !== null; )
                    t.alternate !== null && (a = t),
                    t = t.sibling;
                a === null ? e.tail = null : a.sibling = null;
                break;
            case "collapsed":
                a = e.tail;
                for (var n = null; a !== null; )
                    a.alternate !== null && (n = a),
                    a = a.sibling;
                n === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : n.sibling = null
            }
    }
    function ot(e) {
        var t = e.alternate !== null && e.alternate.child === e.child
          , a = 0
          , n = 0;
        if (t)
            for (var r = e.child; r !== null; )
                a |= r.lanes | r.childLanes,
                n |= r.subtreeFlags & 65011712,
                n |= r.flags & 65011712,
                r.return = e,
                r = r.sibling;
        else
            for (r = e.child; r !== null; )
                a |= r.lanes | r.childLanes,
                n |= r.subtreeFlags,
                n |= r.flags,
                r.return = e,
                r = r.sibling;
        return e.subtreeFlags |= n,
        e.childLanes = a,
        t
    }
    function h0(e, t, a) {
        var n = t.pendingProps;
        switch (mc(t),
        t.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
            return ot(t),
            null;
        case 1:
            return ot(t),
            null;
        case 3:
            return a = t.stateNode,
            n = null,
            e !== null && (n = e.memoizedState.cache),
            t.memoizedState.cache !== n && (t.flags |= 2048),
            An(yt),
            qe(),
            a.pendingContext && (a.context = a.pendingContext,
            a.pendingContext = null),
            (e === null || e.child === null) && (ns(t) ? dn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024,
            bc())),
            ot(t),
            null;
        case 26:
            var r = t.type
              , h = t.memoizedState;
            return e === null ? (dn(t),
            h !== null ? (ot(t),
            Tg(t, h)) : (ot(t),
            ru(t, r, null, n, a))) : h ? h !== e.memoizedState ? (dn(t),
            ot(t),
            Tg(t, h)) : (ot(t),
            t.flags &= -16777217) : (e = e.memoizedProps,
            e !== n && dn(t),
            ot(t),
            ru(t, r, e, n, a)),
            null;
        case 27:
            if (tn(t),
            a = de.current,
            r = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== n && dn(t);
            else {
                if (!n) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return ot(t),
                    null
                }
                e = Ae.current,
                ns(t) ? Af(t) : (e = Ud(r, n, a),
                t.stateNode = e,
                dn(t))
            }
            return ot(t),
            null;
        case 5:
            if (tn(t),
            r = t.type,
            e !== null && t.stateNode != null)
                e.memoizedProps !== n && dn(t);
            else {
                if (!n) {
                    if (t.stateNode === null)
                        throw Error(o(166));
                    return ot(t),
                    null
                }
                if (h = Ae.current,
                ns(t))
                    Af(t);
                else {
                    var p = rr(de.current);
                    switch (h) {
                    case 1:
                        h = p.createElementNS("http://www.w3.org/2000/svg", r);
                        break;
                    case 2:
                        h = p.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                        break;
                    default:
                        switch (r) {
                        case "svg":
                            h = p.createElementNS("http://www.w3.org/2000/svg", r);
                            break;
                        case "math":
                            h = p.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                            break;
                        case "script":
                            h = p.createElement("div"),
                            h.innerHTML = "<script><\/script>",
                            h = h.removeChild(h.firstChild);
                            break;
                        case "select":
                            h = typeof n.is == "string" ? p.createElement("select", {
                                is: n.is
                            }) : p.createElement("select"),
                            n.multiple ? h.multiple = !0 : n.size && (h.size = n.size);
                            break;
                        default:
                            h = typeof n.is == "string" ? p.createElement(r, {
                                is: n.is
                            }) : p.createElement(r)
                        }
                    }
                    h[zt] = t,
                    h[Jt] = n;
                    e: for (p = t.child; p !== null; ) {
                        if (p.tag === 5 || p.tag === 6)
                            h.appendChild(p.stateNode);
                        else if (p.tag !== 4 && p.tag !== 27 && p.child !== null) {
                            p.child.return = p,
                            p = p.child;
                            continue
                        }
                        if (p === t)
                            break e;
                        for (; p.sibling === null; ) {
                            if (p.return === null || p.return === t)
                                break e;
                            p = p.return
                        }
                        p.sibling.return = p.return,
                        p = p.sibling
                    }
                    t.stateNode = h;
                    e: switch (Nt(h, r, n),
                    r) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        n = !!n.autoFocus;
                        break e;
                    case "img":
                        n = !0;
                        break e;
                    default:
                        n = !1
                    }
                    n && dn(t)
                }
            }
            return ot(t),
            ru(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, a),
            null;
        case 6:
            if (e && t.stateNode != null)
                e.memoizedProps !== n && dn(t);
            else {
                if (typeof n != "string" && t.stateNode === null)
                    throw Error(o(166));
                if (e = de.current,
                ns(t)) {
                    if (e = t.stateNode,
                    a = t.memoizedProps,
                    n = null,
                    r = Tt,
                    r !== null)
                        switch (r.tag) {
                        case 27:
                        case 5:
                            n = r.memoizedProps
                        }
                    e[zt] = t,
                    e = !!(e.nodeValue === a || n !== null && n.suppressHydrationWarning === !0 || Qd(e.nodeValue, a)),
                    e || Nn(t, !0)
                } else
                    e = rr(e).createTextNode(n),
                    e[zt] = t,
                    t.stateNode = e
            }
            return ot(t),
            null;
        case 31:
            if (a = t.memoizedState,
            e === null || e.memoizedState !== null) {
                if (n = ns(t),
                a !== null) {
                    if (e === null) {
                        if (!n)
                            throw Error(o(318));
                        if (e = t.memoizedState,
                        e = e !== null ? e.dehydrated : null,
                        !e)
                            throw Error(o(557));
                        e[zt] = t
                    } else
                        pi(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    ot(t),
                    e = !1
                } else
                    a = bc(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = a),
                    e = !0;
                if (!e)
                    return t.flags & 256 ? (ua(t),
                    t) : (ua(t),
                    null);
                if ((t.flags & 128) !== 0)
                    throw Error(o(558))
            }
            return ot(t),
            null;
        case 13:
            if (n = t.memoizedState,
            e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                if (r = ns(t),
                n !== null && n.dehydrated !== null) {
                    if (e === null) {
                        if (!r)
                            throw Error(o(318));
                        if (r = t.memoizedState,
                        r = r !== null ? r.dehydrated : null,
                        !r)
                            throw Error(o(317));
                        r[zt] = t
                    } else
                        pi(),
                        (t.flags & 128) === 0 && (t.memoizedState = null),
                        t.flags |= 4;
                    ot(t),
                    r = !1
                } else
                    r = bc(),
                    e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r),
                    r = !0;
                if (!r)
                    return t.flags & 256 ? (ua(t),
                    t) : (ua(t),
                    null)
            }
            return ua(t),
            (t.flags & 128) !== 0 ? (t.lanes = a,
            t) : (a = n !== null,
            e = e !== null && e.memoizedState !== null,
            a && (n = t.child,
            r = null,
            n.alternate !== null && n.alternate.memoizedState !== null && n.alternate.memoizedState.cachePool !== null && (r = n.alternate.memoizedState.cachePool.pool),
            h = null,
            n.memoizedState !== null && n.memoizedState.cachePool !== null && (h = n.memoizedState.cachePool.pool),
            h !== r && (n.flags |= 2048)),
            a !== e && a && (t.child.flags |= 8192),
            Jo(t, t.updateQueue),
            ot(t),
            null);
        case 4:
            return qe(),
            e === null && Su(t.stateNode.containerInfo),
            ot(t),
            null;
        case 10:
            return An(t.type),
            ot(t),
            null;
        case 19:
            if (O(mt),
            n = t.memoizedState,
            n === null)
                return ot(t),
                null;
            if (r = (t.flags & 128) !== 0,
            h = n.rendering,
            h === null)
                if (r)
                    ml(n, !1);
                else {
                    if (gt !== 0 || e !== null && (e.flags & 128) !== 0)
                        for (e = t.child; e !== null; ) {
                            if (h = Ro(e),
                            h !== null) {
                                for (t.flags |= 128,
                                ml(n, !1),
                                e = h.updateQueue,
                                t.updateQueue = e,
                                Jo(t, e),
                                t.subtreeFlags = 0,
                                e = a,
                                a = t.child; a !== null; )
                                    lf(a, e),
                                    a = a.sibling;
                                return $(mt, mt.current & 1 | 2),
                                He && cn(t, n.treeForkCount),
                                t.child
                            }
                            e = e.sibling
                        }
                    n.tail !== null && ve() > Zo && (t.flags |= 128,
                    r = !0,
                    ml(n, !1),
                    t.lanes = 4194304)
                }
            else {
                if (!r)
                    if (e = Ro(h),
                    e !== null) {
                        if (t.flags |= 128,
                        r = !0,
                        e = e.updateQueue,
                        t.updateQueue = e,
                        Jo(t, e),
                        ml(n, !0),
                        n.tail === null && n.tailMode === "hidden" && !h.alternate && !He)
                            return ot(t),
                            null
                    } else
                        2 * ve() - n.renderingStartTime > Zo && a !== 536870912 && (t.flags |= 128,
                        r = !0,
                        ml(n, !1),
                        t.lanes = 4194304);
                n.isBackwards ? (h.sibling = t.child,
                t.child = h) : (e = n.last,
                e !== null ? e.sibling = h : t.child = h,
                n.last = h)
            }
            return n.tail !== null ? (e = n.tail,
            n.rendering = e,
            n.tail = e.sibling,
            n.renderingStartTime = ve(),
            e.sibling = null,
            a = mt.current,
            $(mt, r ? a & 1 | 2 : a & 1),
            He && cn(t, n.treeForkCount),
            e) : (ot(t),
            null);
        case 22:
        case 23:
            return ua(t),
            zc(),
            n = t.memoizedState !== null,
            e !== null ? e.memoizedState !== null !== n && (t.flags |= 8192) : n && (t.flags |= 8192),
            n ? (a & 536870912) !== 0 && (t.flags & 128) === 0 && (ot(t),
            t.subtreeFlags & 6 && (t.flags |= 8192)) : ot(t),
            a = t.updateQueue,
            a !== null && Jo(t, a.retryQueue),
            a = null,
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool),
            n = null,
            t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool),
            n !== a && (t.flags |= 2048),
            e !== null && O(vi),
            null;
        case 24:
            return a = null,
            e !== null && (a = e.memoizedState.cache),
            t.memoizedState.cache !== a && (t.flags |= 2048),
            An(yt),
            ot(t),
            null;
        case 25:
            return null;
        case 30:
            return null
        }
        throw Error(o(156, t.tag))
    }
    function f0(e, t) {
        switch (mc(t),
        t.tag) {
        case 1:
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 3:
            return An(yt),
            qe(),
            e = t.flags,
            (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 26:
        case 27:
        case 5:
            return tn(t),
            null;
        case 31:
            if (t.memoizedState !== null) {
                if (ua(t),
                t.alternate === null)
                    throw Error(o(340));
                pi()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 13:
            if (ua(t),
            e = t.memoizedState,
            e !== null && e.dehydrated !== null) {
                if (t.alternate === null)
                    throw Error(o(340));
                pi()
            }
            return e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 19:
            return O(mt),
            null;
        case 4:
            return qe(),
            null;
        case 10:
            return An(t.type),
            null;
        case 22:
        case 23:
            return ua(t),
            zc(),
            e !== null && O(vi),
            e = t.flags,
            e & 65536 ? (t.flags = e & -65537 | 128,
            t) : null;
        case 24:
            return An(yt),
            null;
        case 25:
            return null;
        default:
            return null
        }
    }
    function Dg(e, t) {
        switch (mc(t),
        t.tag) {
        case 3:
            An(yt),
            qe();
            break;
        case 26:
        case 27:
        case 5:
            tn(t);
            break;
        case 4:
            qe();
            break;
        case 31:
            t.memoizedState !== null && ua(t);
            break;
        case 13:
            ua(t);
            break;
        case 19:
            O(mt);
            break;
        case 10:
            An(t.type);
            break;
        case 22:
        case 23:
            ua(t),
            zc(),
            e !== null && O(vi);
            break;
        case 24:
            An(yt)
        }
    }
    function pl(e, t) {
        try {
            var a = t.updateQueue
              , n = a !== null ? a.lastEffect : null;
            if (n !== null) {
                var r = n.next;
                a = r;
                do {
                    if ((a.tag & e) === e) {
                        n = void 0;
                        var h = a.create
                          , p = a.inst;
                        n = h(),
                        p.destroy = n
                    }
                    a = a.next
                } while (a !== r)
            }
        } catch (v) {
            Pe(t, t.return, v)
        }
    }
    function On(e, t, a) {
        try {
            var n = t.updateQueue
              , r = n !== null ? n.lastEffect : null;
            if (r !== null) {
                var h = r.next;
                n = h;
                do {
                    if ((n.tag & e) === e) {
                        var p = n.inst
                          , v = p.destroy;
                        if (v !== void 0) {
                            p.destroy = void 0,
                            r = t;
                            var S = a
                              , H = v;
                            try {
                                H()
                            } catch (P) {
                                Pe(r, S, P)
                            }
                        }
                    }
                    n = n.next
                } while (n !== h)
            }
        } catch (P) {
            Pe(t, t.return, P)
        }
    }
    function Rg(e) {
        var t = e.updateQueue;
        if (t !== null) {
            var a = e.stateNode;
            try {
                kf(t, a)
            } catch (n) {
                Pe(e, e.return, n)
            }
        }
    }
    function Ng(e, t, a) {
        a.props = Ii(e.type, e.memoizedProps),
        a.state = e.memoizedState;
        try {
            a.componentWillUnmount()
        } catch (n) {
            Pe(e, t, n)
        }
    }
    function bl(e, t) {
        try {
            var a = e.ref;
            if (a !== null) {
                switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    var n = e.stateNode;
                    break;
                case 30:
                    n = e.stateNode;
                    break;
                default:
                    n = e.stateNode
                }
                typeof a == "function" ? e.refCleanup = a(n) : a.current = n
            }
        } catch (r) {
            Pe(e, t, r)
        }
    }
    function Xa(e, t) {
        var a = e.ref
          , n = e.refCleanup;
        if (a !== null)
            if (typeof n == "function")
                try {
                    n()
                } catch (r) {
                    Pe(e, t, r)
                } finally {
                    e.refCleanup = null,
                    e = e.alternate,
                    e != null && (e.refCleanup = null)
                }
            else if (typeof a == "function")
                try {
                    a(null)
                } catch (r) {
                    Pe(e, t, r)
                }
            else
                a.current = null
    }
    function jg(e) {
        var t = e.type
          , a = e.memoizedProps
          , n = e.stateNode;
        try {
            e: switch (t) {
            case "button":
            case "input":
            case "select":
            case "textarea":
                a.autoFocus && n.focus();
                break e;
            case "img":
                a.src ? n.src = a.src : a.srcSet && (n.srcset = a.srcSet)
            }
        } catch (r) {
            Pe(e, e.return, r)
        }
    }
    function cu(e, t, a) {
        try {
            var n = e.stateNode;
            N0(n, e.type, a, t),
            n[Jt] = t
        } catch (r) {
            Pe(e, e.return, r)
        }
    }
    function Gg(e) {
        return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Xn(e.type) || e.tag === 4
    }
    function uu(e) {
        e: for (; ; ) {
            for (; e.sibling === null; ) {
                if (e.return === null || Gg(e.return))
                    return null;
                e = e.return
            }
            for (e.sibling.return = e.return,
            e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
                if (e.tag === 27 && Xn(e.type) || e.flags & 2 || e.child === null || e.tag === 4)
                    continue e;
                e.child.return = e,
                e = e.child
            }
            if (!(e.flags & 2))
                return e.stateNode
        }
    }
    function Au(e, t, a) {
        var n = e.tag;
        if (n === 5 || n === 6)
            e = e.stateNode,
            t ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(e, t) : (t = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a,
            t.appendChild(e),
            a = a._reactRootContainer,
            a != null || t.onclick !== null || (t.onclick = ln));
        else if (n !== 4 && (n === 27 && Xn(e.type) && (a = e.stateNode,
        t = null),
        e = e.child,
        e !== null))
            for (Au(e, t, a),
            e = e.sibling; e !== null; )
                Au(e, t, a),
                e = e.sibling
    }
    function Vo(e, t, a) {
        var n = e.tag;
        if (n === 5 || n === 6)
            e = e.stateNode,
            t ? a.insertBefore(e, t) : a.appendChild(e);
        else if (n !== 4 && (n === 27 && Xn(e.type) && (a = e.stateNode),
        e = e.child,
        e !== null))
            for (Vo(e, t, a),
            e = e.sibling; e !== null; )
                Vo(e, t, a),
                e = e.sibling
    }
    function Lg(e) {
        var t = e.stateNode
          , a = e.memoizedProps;
        try {
            for (var n = e.type, r = t.attributes; r.length; )
                t.removeAttributeNode(r[0]);
            Nt(t, n, a),
            t[zt] = e,
            t[Jt] = a
        } catch (h) {
            Pe(e, e.return, h)
        }
    }
    var mn = !1
      , Ct = !1
      , hu = !1
      , Ug = typeof WeakSet == "function" ? WeakSet : Set
      , Mt = null;
    function g0(e, t) {
        if (e = e.containerInfo,
        Du = dr,
        e = Wh(e),
        sc(e)) {
            if ("selectionStart" in e)
                var a = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
            else
                e: {
                    a = (a = e.ownerDocument) && a.defaultView || window;
                    var n = a.getSelection && a.getSelection();
                    if (n && n.rangeCount !== 0) {
                        a = n.anchorNode;
                        var r = n.anchorOffset
                          , h = n.focusNode;
                        n = n.focusOffset;
                        try {
                            a.nodeType,
                            h.nodeType
                        } catch {
                            a = null;
                            break e
                        }
                        var p = 0
                          , v = -1
                          , S = -1
                          , H = 0
                          , P = 0
                          , ae = e
                          , q = null;
                        t: for (; ; ) {
                            for (var J; ae !== a || r !== 0 && ae.nodeType !== 3 || (v = p + r),
                            ae !== h || n !== 0 && ae.nodeType !== 3 || (S = p + n),
                            ae.nodeType === 3 && (p += ae.nodeValue.length),
                            (J = ae.firstChild) !== null; )
                                q = ae,
                                ae = J;
                            for (; ; ) {
                                if (ae === e)
                                    break t;
                                if (q === a && ++H === r && (v = p),
                                q === h && ++P === n && (S = p),
                                (J = ae.nextSibling) !== null)
                                    break;
                                ae = q,
                                q = ae.parentNode
                            }
                            ae = J
                        }
                        a = v === -1 || S === -1 ? null : {
                            start: v,
                            end: S
                        }
                    } else
                        a = null
                }
            a = a || {
                start: 0,
                end: 0
            }
        } else
            a = null;
        for (Ru = {
            focusedElem: e,
            selectionRange: a
        },
        dr = !1,
        Mt = t; Mt !== null; )
            if (t = Mt,
            e = t.child,
            (t.subtreeFlags & 1028) !== 0 && e !== null)
                e.return = t,
                Mt = e;
            else
                for (; Mt !== null; ) {
                    switch (t = Mt,
                    h = t.alternate,
                    e = t.flags,
                    t.tag) {
                    case 0:
                        if ((e & 4) !== 0 && (e = t.updateQueue,
                        e = e !== null ? e.events : null,
                        e !== null))
                            for (a = 0; a < e.length; a++)
                                r = e[a],
                                r.ref.impl = r.nextImpl;
                        break;
                    case 11:
                    case 15:
                        break;
                    case 1:
                        if ((e & 1024) !== 0 && h !== null) {
                            e = void 0,
                            a = t,
                            r = h.memoizedProps,
                            h = h.memoizedState,
                            n = a.stateNode;
                            try {
                                var me = Ii(a.type, r);
                                e = n.getSnapshotBeforeUpdate(me, h),
                                n.__reactInternalSnapshotBeforeUpdate = e
                            } catch (Be) {
                                Pe(a, a.return, Be)
                            }
                        }
                        break;
                    case 3:
                        if ((e & 1024) !== 0) {
                            if (e = t.stateNode.containerInfo,
                            a = e.nodeType,
                            a === 9)
                                Gu(e);
                            else if (a === 1)
                                switch (e.nodeName) {
                                case "HEAD":
                                case "HTML":
                                case "BODY":
                                    Gu(e);
                                    break;
                                default:
                                    e.textContent = ""
                                }
                        }
                        break;
                    case 5:
                    case 26:
                    case 27:
                    case 6:
                    case 4:
                    case 17:
                        break;
                    default:
                        if ((e & 1024) !== 0)
                            throw Error(o(163))
                    }
                    if (e = t.sibling,
                    e !== null) {
                        e.return = t.return,
                        Mt = e;
                        break
                    }
                    Mt = t.return
                }
    }
    function _g(e, t, a) {
        var n = a.flags;
        switch (a.tag) {
        case 0:
        case 11:
        case 15:
            bn(e, a),
            n & 4 && pl(5, a);
            break;
        case 1:
            if (bn(e, a),
            n & 4)
                if (e = a.stateNode,
                t === null)
                    try {
                        e.componentDidMount()
                    } catch (p) {
                        Pe(a, a.return, p)
                    }
                else {
                    var r = Ii(a.type, t.memoizedProps);
                    t = t.memoizedState;
                    try {
                        e.componentDidUpdate(r, t, e.__reactInternalSnapshotBeforeUpdate)
                    } catch (p) {
                        Pe(a, a.return, p)
                    }
                }
            n & 64 && Rg(a),
            n & 512 && bl(a, a.return);
            break;
        case 3:
            if (bn(e, a),
            n & 64 && (e = a.updateQueue,
            e !== null)) {
                if (t = null,
                a.child !== null)
                    switch (a.child.tag) {
                    case 27:
                    case 5:
                        t = a.child.stateNode;
                        break;
                    case 1:
                        t = a.child.stateNode
                    }
                try {
                    kf(e, t)
                } catch (p) {
                    Pe(a, a.return, p)
                }
            }
            break;
        case 27:
            t === null && n & 4 && Lg(a);
        case 26:
        case 5:
            bn(e, a),
            t === null && n & 4 && jg(a),
            n & 512 && bl(a, a.return);
            break;
        case 12:
            bn(e, a);
            break;
        case 31:
            bn(e, a),
            n & 4 && Fg(e, a);
            break;
        case 13:
            bn(e, a),
            n & 4 && qg(e, a),
            n & 64 && (e = a.memoizedState,
            e !== null && (e = e.dehydrated,
            e !== null && (a = B0.bind(null, a),
            F0(e, a))));
            break;
        case 22:
            if (n = a.memoizedState !== null || mn,
            !n) {
                t = t !== null && t.memoizedState !== null || Ct,
                r = mn;
                var h = Ct;
                mn = n,
                (Ct = t) && !h ? yn(e, a, (a.subtreeFlags & 8772) !== 0) : bn(e, a),
                mn = r,
                Ct = h
            }
            break;
        case 30:
            break;
        default:
            bn(e, a)
        }
    }
    function Hg(e) {
        var t = e.alternate;
        t !== null && (e.alternate = null,
        Hg(t)),
        e.child = null,
        e.deletions = null,
        e.sibling = null,
        e.tag === 5 && (t = e.stateNode,
        t !== null && Or(t)),
        e.stateNode = null,
        e.return = null,
        e.dependencies = null,
        e.memoizedProps = null,
        e.memoizedState = null,
        e.pendingProps = null,
        e.stateNode = null,
        e.updateQueue = null
    }
    var rt = null
      , Xt = !1;
    function pn(e, t, a) {
        for (a = a.child; a !== null; )
            Og(e, t, a),
            a = a.sibling
    }
    function Og(e, t, a) {
        if (at && typeof at.onCommitFiberUnmount == "function")
            try {
                at.onCommitFiberUnmount(Bt, a)
            } catch {}
        switch (a.tag) {
        case 26:
            Ct || Xa(a, t),
            pn(e, t, a),
            a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode,
            a.parentNode.removeChild(a));
            break;
        case 27:
            Ct || Xa(a, t);
            var n = rt
              , r = Xt;
            Xn(a.type) && (rt = a.stateNode,
            Xt = !1),
            pn(e, t, a),
            Ml(a.stateNode),
            rt = n,
            Xt = r;
            break;
        case 5:
            Ct || Xa(a, t);
        case 6:
            if (n = rt,
            r = Xt,
            rt = null,
            pn(e, t, a),
            rt = n,
            Xt = r,
            rt !== null)
                if (Xt)
                    try {
                        (rt.nodeType === 9 ? rt.body : rt.nodeName === "HTML" ? rt.ownerDocument.body : rt).removeChild(a.stateNode)
                    } catch (h) {
                        Pe(a, t, h)
                    }
                else
                    try {
                        rt.removeChild(a.stateNode)
                    } catch (h) {
                        Pe(a, t, h)
                    }
            break;
        case 18:
            rt !== null && (Xt ? (e = rt,
            Rd(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, a.stateNode),
            ks(e)) : Rd(rt, a.stateNode));
            break;
        case 4:
            n = rt,
            r = Xt,
            rt = a.stateNode.containerInfo,
            Xt = !0,
            pn(e, t, a),
            rt = n,
            Xt = r;
            break;
        case 0:
        case 11:
        case 14:
        case 15:
            On(2, a, t),
            Ct || On(4, a, t),
            pn(e, t, a);
            break;
        case 1:
            Ct || (Xa(a, t),
            n = a.stateNode,
            typeof n.componentWillUnmount == "function" && Ng(a, t, n)),
            pn(e, t, a);
            break;
        case 21:
            pn(e, t, a);
            break;
        case 22:
            Ct = (n = Ct) || a.memoizedState !== null,
            pn(e, t, a),
            Ct = n;
            break;
        default:
            pn(e, t, a)
        }
    }
    function Fg(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null))) {
            e = e.dehydrated;
            try {
                ks(e)
            } catch (a) {
                Pe(t, t.return, a)
            }
        }
    }
    function qg(e, t) {
        if (t.memoizedState === null && (e = t.alternate,
        e !== null && (e = e.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null))))
            try {
                ks(e)
            } catch (a) {
                Pe(t, t.return, a)
            }
    }
    function d0(e) {
        switch (e.tag) {
        case 31:
        case 13:
        case 19:
            var t = e.stateNode;
            return t === null && (t = e.stateNode = new Ug),
            t;
        case 22:
            return e = e.stateNode,
            t = e._retryCache,
            t === null && (t = e._retryCache = new Ug),
            t;
        default:
            throw Error(o(435, e.tag))
        }
    }
    function Xo(e, t) {
        var a = d0(e);
        t.forEach(function(n) {
            if (!a.has(n)) {
                a.add(n);
                var r = k0.bind(null, e, n);
                n.then(r, r)
            }
        })
    }
    function Wt(e, t) {
        var a = t.deletions;
        if (a !== null)
            for (var n = 0; n < a.length; n++) {
                var r = a[n]
                  , h = e
                  , p = t
                  , v = p;
                e: for (; v !== null; ) {
                    switch (v.tag) {
                    case 27:
                        if (Xn(v.type)) {
                            rt = v.stateNode,
                            Xt = !1;
                            break e
                        }
                        break;
                    case 5:
                        rt = v.stateNode,
                        Xt = !1;
                        break e;
                    case 3:
                    case 4:
                        rt = v.stateNode.containerInfo,
                        Xt = !0;
                        break e
                    }
                    v = v.return
                }
                if (rt === null)
                    throw Error(o(160));
                Og(h, p, r),
                rt = null,
                Xt = !1,
                h = r.alternate,
                h !== null && (h.return = null),
                r.return = null
            }
        if (t.subtreeFlags & 13886)
            for (t = t.child; t !== null; )
                Kg(t, e),
                t = t.sibling
    }
    var Ha = null;
    function Kg(e, t) {
        var a = e.alternate
          , n = e.flags;
        switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
            Wt(t, e),
            Pt(e),
            n & 4 && (On(3, e, e.return),
            pl(3, e),
            On(5, e, e.return));
            break;
        case 1:
            Wt(t, e),
            Pt(e),
            n & 512 && (Ct || a === null || Xa(a, a.return)),
            n & 64 && mn && (e = e.updateQueue,
            e !== null && (n = e.callbacks,
            n !== null && (a = e.shared.hiddenCallbacks,
            e.shared.hiddenCallbacks = a === null ? n : a.concat(n))));
            break;
        case 26:
            var r = Ha;
            if (Wt(t, e),
            Pt(e),
            n & 512 && (Ct || a === null || Xa(a, a.return)),
            n & 4) {
                var h = a !== null ? a.memoizedState : null;
                if (n = e.memoizedState,
                a === null)
                    if (n === null)
                        if (e.stateNode === null) {
                            e: {
                                n = e.type,
                                a = e.memoizedProps,
                                r = r.ownerDocument || r;
                                t: switch (n) {
                                case "title":
                                    h = r.getElementsByTagName("title")[0],
                                    (!h || h[Ks] || h[zt] || h.namespaceURI === "http://www.w3.org/2000/svg" || h.hasAttribute("itemprop")) && (h = r.createElement(n),
                                    r.head.insertBefore(h, r.querySelector("head > title"))),
                                    Nt(h, n, a),
                                    h[zt] = e,
                                    wt(h),
                                    n = h;
                                    break e;
                                case "link":
                                    var p = Kd("link", "href", r).get(n + (a.href || ""));
                                    if (p) {
                                        for (var v = 0; v < p.length; v++)
                                            if (h = p[v],
                                            h.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && h.getAttribute("rel") === (a.rel == null ? null : a.rel) && h.getAttribute("title") === (a.title == null ? null : a.title) && h.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                                                p.splice(v, 1);
                                                break t
                                            }
                                    }
                                    h = r.createElement(n),
                                    Nt(h, n, a),
                                    r.head.appendChild(h);
                                    break;
                                case "meta":
                                    if (p = Kd("meta", "content", r).get(n + (a.content || ""))) {
                                        for (v = 0; v < p.length; v++)
                                            if (h = p[v],
                                            h.getAttribute("content") === (a.content == null ? null : "" + a.content) && h.getAttribute("name") === (a.name == null ? null : a.name) && h.getAttribute("property") === (a.property == null ? null : a.property) && h.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && h.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                                                p.splice(v, 1);
                                                break t
                                            }
                                    }
                                    h = r.createElement(n),
                                    Nt(h, n, a),
                                    r.head.appendChild(h);
                                    break;
                                default:
                                    throw Error(o(468, n))
                                }
                                h[zt] = e,
                                wt(h),
                                n = h
                            }
                            e.stateNode = n
                        } else
                            Yd(r, e.type, e.stateNode);
                    else
                        e.stateNode = qd(r, n, e.memoizedProps);
                else
                    h !== n ? (h === null ? a.stateNode !== null && (a = a.stateNode,
                    a.parentNode.removeChild(a)) : h.count--,
                    n === null ? Yd(r, e.type, e.stateNode) : qd(r, n, e.memoizedProps)) : n === null && e.stateNode !== null && cu(e, e.memoizedProps, a.memoizedProps)
            }
            break;
        case 27:
            Wt(t, e),
            Pt(e),
            n & 512 && (Ct || a === null || Xa(a, a.return)),
            a !== null && n & 4 && cu(e, e.memoizedProps, a.memoizedProps);
            break;
        case 5:
            if (Wt(t, e),
            Pt(e),
            n & 512 && (Ct || a === null || Xa(a, a.return)),
            e.flags & 32) {
                r = e.stateNode;
                try {
                    Ji(r, "")
                } catch (me) {
                    Pe(e, e.return, me)
                }
            }
            n & 4 && e.stateNode != null && (r = e.memoizedProps,
            cu(e, r, a !== null ? a.memoizedProps : r)),
            n & 1024 && (hu = !0);
            break;
        case 6:
            if (Wt(t, e),
            Pt(e),
            n & 4) {
                if (e.stateNode === null)
                    throw Error(o(162));
                n = e.memoizedProps,
                a = e.stateNode;
                try {
                    a.nodeValue = n
                } catch (me) {
                    Pe(e, e.return, me)
                }
            }
            break;
        case 3:
            if (Ar = null,
            r = Ha,
            Ha = cr(t.containerInfo),
            Wt(t, e),
            Ha = r,
            Pt(e),
            n & 4 && a !== null && a.memoizedState.isDehydrated)
                try {
                    ks(t.containerInfo)
                } catch (me) {
                    Pe(e, e.return, me)
                }
            hu && (hu = !1,
            Yg(e));
            break;
        case 4:
            n = Ha,
            Ha = cr(e.stateNode.containerInfo),
            Wt(t, e),
            Pt(e),
            Ha = n;
            break;
        case 12:
            Wt(t, e),
            Pt(e);
            break;
        case 31:
            Wt(t, e),
            Pt(e),
            n & 4 && (n = e.updateQueue,
            n !== null && (e.updateQueue = null,
            Xo(e, n)));
            break;
        case 13:
            Wt(t, e),
            Pt(e),
            e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Po = ve()),
            n & 4 && (n = e.updateQueue,
            n !== null && (e.updateQueue = null,
            Xo(e, n)));
            break;
        case 22:
            r = e.memoizedState !== null;
            var S = a !== null && a.memoizedState !== null
              , H = mn
              , P = Ct;
            if (mn = H || r,
            Ct = P || S,
            Wt(t, e),
            Ct = P,
            mn = H,
            Pt(e),
            n & 8192)
                e: for (t = e.stateNode,
                t._visibility = r ? t._visibility & -2 : t._visibility | 1,
                r && (a === null || S || mn || Ct || wi(e)),
                a = null,
                t = e; ; ) {
                    if (t.tag === 5 || t.tag === 26) {
                        if (a === null) {
                            S = a = t;
                            try {
                                if (h = S.stateNode,
                                r)
                                    p = h.style,
                                    typeof p.setProperty == "function" ? p.setProperty("display", "none", "important") : p.display = "none";
                                else {
                                    v = S.stateNode;
                                    var ae = S.memoizedProps.style
                                      , q = ae != null && ae.hasOwnProperty("display") ? ae.display : null;
                                    v.style.display = q == null || typeof q == "boolean" ? "" : ("" + q).trim()
                                }
                            } catch (me) {
                                Pe(S, S.return, me)
                            }
                        }
                    } else if (t.tag === 6) {
                        if (a === null) {
                            S = t;
                            try {
                                S.stateNode.nodeValue = r ? "" : S.memoizedProps
                            } catch (me) {
                                Pe(S, S.return, me)
                            }
                        }
                    } else if (t.tag === 18) {
                        if (a === null) {
                            S = t;
                            try {
                                var J = S.stateNode;
                                r ? Nd(J, !0) : Nd(S.stateNode, !1)
                            } catch (me) {
                                Pe(S, S.return, me)
                            }
                        }
                    } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                        t.child.return = t,
                        t = t.child;
                        continue
                    }
                    if (t === e)
                        break e;
                    for (; t.sibling === null; ) {
                        if (t.return === null || t.return === e)
                            break e;
                        a === t && (a = null),
                        t = t.return
                    }
                    a === t && (a = null),
                    t.sibling.return = t.return,
                    t = t.sibling
                }
            n & 4 && (n = e.updateQueue,
            n !== null && (a = n.retryQueue,
            a !== null && (n.retryQueue = null,
            Xo(e, a))));
            break;
        case 19:
            Wt(t, e),
            Pt(e),
            n & 4 && (n = e.updateQueue,
            n !== null && (e.updateQueue = null,
            Xo(e, n)));
            break;
        case 30:
            break;
        case 21:
            break;
        default:
            Wt(t, e),
            Pt(e)
        }
    }
    function Pt(e) {
        var t = e.flags;
        if (t & 2) {
            try {
                for (var a, n = e.return; n !== null; ) {
                    if (Gg(n)) {
                        a = n;
                        break
                    }
                    n = n.return
                }
                if (a == null)
                    throw Error(o(160));
                switch (a.tag) {
                case 27:
                    var r = a.stateNode
                      , h = uu(e);
                    Vo(e, h, r);
                    break;
                case 5:
                    var p = a.stateNode;
                    a.flags & 32 && (Ji(p, ""),
                    a.flags &= -33);
                    var v = uu(e);
                    Vo(e, v, p);
                    break;
                case 3:
                case 4:
                    var S = a.stateNode.containerInfo
                      , H = uu(e);
                    Au(e, H, S);
                    break;
                default:
                    throw Error(o(161))
                }
            } catch (P) {
                Pe(e, e.return, P)
            }
            e.flags &= -3
        }
        t & 4096 && (e.flags &= -4097)
    }
    function Yg(e) {
        if (e.subtreeFlags & 1024)
            for (e = e.child; e !== null; ) {
                var t = e;
                Yg(t),
                t.tag === 5 && t.flags & 1024 && t.stateNode.reset(),
                e = e.sibling
            }
    }
    function bn(e, t) {
        if (t.subtreeFlags & 8772)
            for (t = t.child; t !== null; )
                _g(e, t.alternate, t),
                t = t.sibling
    }
    function wi(e) {
        for (e = e.child; e !== null; ) {
            var t = e;
            switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                On(4, t, t.return),
                wi(t);
                break;
            case 1:
                Xa(t, t.return);
                var a = t.stateNode;
                typeof a.componentWillUnmount == "function" && Ng(t, t.return, a),
                wi(t);
                break;
            case 27:
                Ml(t.stateNode);
            case 26:
            case 5:
                Xa(t, t.return),
                wi(t);
                break;
            case 22:
                t.memoizedState === null && wi(t);
                break;
            case 30:
                wi(t);
                break;
            default:
                wi(t)
            }
            e = e.sibling
        }
    }
    function yn(e, t, a) {
        for (a = a && (t.subtreeFlags & 8772) !== 0,
        t = t.child; t !== null; ) {
            var n = t.alternate
              , r = e
              , h = t
              , p = h.flags;
            switch (h.tag) {
            case 0:
            case 11:
            case 15:
                yn(r, h, a),
                pl(4, h);
                break;
            case 1:
                if (yn(r, h, a),
                n = h,
                r = n.stateNode,
                typeof r.componentDidMount == "function")
                    try {
                        r.componentDidMount()
                    } catch (H) {
                        Pe(n, n.return, H)
                    }
                if (n = h,
                r = n.updateQueue,
                r !== null) {
                    var v = n.stateNode;
                    try {
                        var S = r.shared.hiddenCallbacks;
                        if (S !== null)
                            for (r.shared.hiddenCallbacks = null,
                            r = 0; r < S.length; r++)
                                Bf(S[r], v)
                    } catch (H) {
                        Pe(n, n.return, H)
                    }
                }
                a && p & 64 && Rg(h),
                bl(h, h.return);
                break;
            case 27:
                Lg(h);
            case 26:
            case 5:
                yn(r, h, a),
                a && n === null && p & 4 && jg(h),
                bl(h, h.return);
                break;
            case 12:
                yn(r, h, a);
                break;
            case 31:
                yn(r, h, a),
                a && p & 4 && Fg(r, h);
                break;
            case 13:
                yn(r, h, a),
                a && p & 4 && qg(r, h);
                break;
            case 22:
                h.memoizedState === null && yn(r, h, a),
                bl(h, h.return);
                break;
            case 30:
                break;
            default:
                yn(r, h, a)
            }
            t = t.sibling
        }
    }
    function fu(e, t) {
        var a = null;
        e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (a = e.memoizedState.cachePool.pool),
        e = null,
        t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool),
        e !== a && (e != null && e.refCount++,
        a != null && il(a))
    }
    function gu(e, t) {
        e = null,
        t.alternate !== null && (e = t.alternate.memoizedState.cache),
        t = t.memoizedState.cache,
        t !== e && (t.refCount++,
        e != null && il(e))
    }
    function Oa(e, t, a, n) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; )
                Jg(e, t, a, n),
                t = t.sibling
    }
    function Jg(e, t, a, n) {
        var r = t.flags;
        switch (t.tag) {
        case 0:
        case 11:
        case 15:
            Oa(e, t, a, n),
            r & 2048 && pl(9, t);
            break;
        case 1:
            Oa(e, t, a, n);
            break;
        case 3:
            Oa(e, t, a, n),
            r & 2048 && (e = null,
            t.alternate !== null && (e = t.alternate.memoizedState.cache),
            t = t.memoizedState.cache,
            t !== e && (t.refCount++,
            e != null && il(e)));
            break;
        case 12:
            if (r & 2048) {
                Oa(e, t, a, n),
                e = t.stateNode;
                try {
                    var h = t.memoizedProps
                      , p = h.id
                      , v = h.onPostCommit;
                    typeof v == "function" && v(p, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0)
                } catch (S) {
                    Pe(t, t.return, S)
                }
            } else
                Oa(e, t, a, n);
            break;
        case 31:
            Oa(e, t, a, n);
            break;
        case 13:
            Oa(e, t, a, n);
            break;
        case 23:
            break;
        case 22:
            h = t.stateNode,
            p = t.alternate,
            t.memoizedState !== null ? h._visibility & 2 ? Oa(e, t, a, n) : yl(e, t) : h._visibility & 2 ? Oa(e, t, a, n) : (h._visibility |= 2,
            fs(e, t, a, n, (t.subtreeFlags & 10256) !== 0 || !1)),
            r & 2048 && fu(p, t);
            break;
        case 24:
            Oa(e, t, a, n),
            r & 2048 && gu(t.alternate, t);
            break;
        default:
            Oa(e, t, a, n)
        }
    }
    function fs(e, t, a, n, r) {
        for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1),
        t = t.child; t !== null; ) {
            var h = e
              , p = t
              , v = a
              , S = n
              , H = p.flags;
            switch (p.tag) {
            case 0:
            case 11:
            case 15:
                fs(h, p, v, S, r),
                pl(8, p);
                break;
            case 23:
                break;
            case 22:
                var P = p.stateNode;
                p.memoizedState !== null ? P._visibility & 2 ? fs(h, p, v, S, r) : yl(h, p) : (P._visibility |= 2,
                fs(h, p, v, S, r)),
                r && H & 2048 && fu(p.alternate, p);
                break;
            case 24:
                fs(h, p, v, S, r),
                r && H & 2048 && gu(p.alternate, p);
                break;
            default:
                fs(h, p, v, S, r)
            }
            t = t.sibling
        }
    }
    function yl(e, t) {
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null; ) {
                var a = e
                  , n = t
                  , r = n.flags;
                switch (n.tag) {
                case 22:
                    yl(a, n),
                    r & 2048 && fu(n.alternate, n);
                    break;
                case 24:
                    yl(a, n),
                    r & 2048 && gu(n.alternate, n);
                    break;
                default:
                    yl(a, n)
                }
                t = t.sibling
            }
    }
    var vl = 8192;
    function gs(e, t, a) {
        if (e.subtreeFlags & vl)
            for (e = e.child; e !== null; )
                Vg(e, t, a),
                e = e.sibling
    }
    function Vg(e, t, a) {
        switch (e.tag) {
        case 26:
            gs(e, t, a),
            e.flags & vl && e.memoizedState !== null && ty(a, Ha, e.memoizedState, e.memoizedProps);
            break;
        case 5:
            gs(e, t, a);
            break;
        case 3:
        case 4:
            var n = Ha;
            Ha = cr(e.stateNode.containerInfo),
            gs(e, t, a),
            Ha = n;
            break;
        case 22:
            e.memoizedState === null && (n = e.alternate,
            n !== null && n.memoizedState !== null ? (n = vl,
            vl = 16777216,
            gs(e, t, a),
            vl = n) : gs(e, t, a));
            break;
        default:
            gs(e, t, a)
        }
    }
    function Xg(e) {
        var t = e.alternate;
        if (t !== null && (e = t.child,
        e !== null)) {
            t.child = null;
            do
                t = e.sibling,
                e.sibling = null,
                e = t;
            while (e !== null)
        }
    }
    function El(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    Mt = n,
                    Pg(n, e)
                }
            Xg(e)
        }
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null; )
                Wg(e),
                e = e.sibling
    }
    function Wg(e) {
        switch (e.tag) {
        case 0:
        case 11:
        case 15:
            El(e),
            e.flags & 2048 && On(9, e, e.return);
            break;
        case 3:
            El(e);
            break;
        case 12:
            El(e);
            break;
        case 22:
            var t = e.stateNode;
            e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3,
            Wo(e)) : El(e);
            break;
        default:
            El(e)
        }
    }
    function Wo(e) {
        var t = e.deletions;
        if ((e.flags & 16) !== 0) {
            if (t !== null)
                for (var a = 0; a < t.length; a++) {
                    var n = t[a];
                    Mt = n,
                    Pg(n, e)
                }
            Xg(e)
        }
        for (e = e.child; e !== null; ) {
            switch (t = e,
            t.tag) {
            case 0:
            case 11:
            case 15:
                On(8, t, t.return),
                Wo(t);
                break;
            case 22:
                a = t.stateNode,
                a._visibility & 2 && (a._visibility &= -3,
                Wo(t));
                break;
            default:
                Wo(t)
            }
            e = e.sibling
        }
    }
    function Pg(e, t) {
        for (; Mt !== null; ) {
            var a = Mt;
            switch (a.tag) {
            case 0:
            case 11:
            case 15:
                On(8, a, t);
                break;
            case 23:
            case 22:
                if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
                    var n = a.memoizedState.cachePool.pool;
                    n != null && n.refCount++
                }
                break;
            case 24:
                il(a.memoizedState.cache)
            }
            if (n = a.child,
            n !== null)
                n.return = a,
                Mt = n;
            else
                e: for (a = e; Mt !== null; ) {
                    n = Mt;
                    var r = n.sibling
                      , h = n.return;
                    if (Hg(n),
                    n === a) {
                        Mt = null;
                        break e
                    }
                    if (r !== null) {
                        r.return = h,
                        Mt = r;
                        break e
                    }
                    Mt = h
                }
        }
    }
    var m0 = {
        getCacheForType: function(e) {
            var t = Dt(yt)
              , a = t.data.get(e);
            return a === void 0 && (a = e(),
            t.data.set(e, a)),
            a
        },
        cacheSignal: function() {
            return Dt(yt).controller.signal
        }
    }
      , p0 = typeof WeakMap == "function" ? WeakMap : Map
      , Ke = 0
      , nt = null
      , Re = null
      , Ge = 0
      , We = 0
      , Aa = null
      , Fn = !1
      , ds = !1
      , du = !1
      , vn = 0
      , gt = 0
      , qn = 0
      , Mi = 0
      , mu = 0
      , ha = 0
      , ms = 0
      , Cl = null
      , Zt = null
      , pu = !1
      , Po = 0
      , Zg = 0
      , Zo = 1 / 0
      , $o = null
      , Kn = null
      , kt = 0
      , Yn = null
      , ps = null
      , En = 0
      , bu = 0
      , yu = null
      , $g = null
      , Bl = 0
      , vu = null;
    function fa() {
        return (Ke & 2) !== 0 && Ge !== 0 ? Ge & -Ge : z.T !== null ? wu() : gh()
    }
    function ed() {
        if (ha === 0)
            if ((Ge & 536870912) === 0 || He) {
                var e = Sn;
                Sn <<= 1,
                (Sn & 3932160) === 0 && (Sn = 262144),
                ha = e
            } else
                ha = 536870912;
        return e = ca.current,
        e !== null && (e.flags |= 32),
        ha
    }
    function $t(e, t, a) {
        (e === nt && (We === 2 || We === 9) || e.cancelPendingCommit !== null) && (bs(e, 0),
        Jn(e, Ge, ha, !1)),
        qs(e, a),
        ((Ke & 2) === 0 || e !== nt) && (e === nt && ((Ke & 2) === 0 && (Mi |= a),
        gt === 4 && Jn(e, Ge, ha, !1)),
        Wa(e))
    }
    function td(e, t, a) {
        if ((Ke & 6) !== 0)
            throw Error(o(327));
        var n = !a && (t & 127) === 0 && (t & e.expiredLanes) === 0 || Fs(e, t)
          , r = n ? v0(e, t) : Cu(e, t, !0)
          , h = n;
        do {
            if (r === 0) {
                ds && !n && Jn(e, t, 0, !1);
                break
            } else {
                if (a = e.current.alternate,
                h && !b0(a)) {
                    r = Cu(e, t, !1),
                    h = !1;
                    continue
                }
                if (r === 2) {
                    if (h = t,
                    e.errorRecoveryDisabledLanes & h)
                        var p = 0;
                    else
                        p = e.pendingLanes & -536870913,
                        p = p !== 0 ? p : p & 536870912 ? 536870912 : 0;
                    if (p !== 0) {
                        t = p;
                        e: {
                            var v = e;
                            r = Cl;
                            var S = v.current.memoizedState.isDehydrated;
                            if (S && (bs(v, p).flags |= 256),
                            p = Cu(v, p, !1),
                            p !== 2) {
                                if (du && !S) {
                                    v.errorRecoveryDisabledLanes |= h,
                                    Mi |= h,
                                    r = 4;
                                    break e
                                }
                                h = Zt,
                                Zt = r,
                                h !== null && (Zt === null ? Zt = h : Zt.push.apply(Zt, h))
                            }
                            r = p
                        }
                        if (h = !1,
                        r !== 2)
                            continue
                    }
                }
                if (r === 1) {
                    bs(e, 0),
                    Jn(e, t, 0, !0);
                    break
                }
                e: {
                    switch (n = e,
                    h = r,
                    h) {
                    case 0:
                    case 1:
                        throw Error(o(345));
                    case 4:
                        if ((t & 4194048) !== t)
                            break;
                    case 6:
                        Jn(n, t, ha, !Fn);
                        break e;
                    case 2:
                        Zt = null;
                        break;
                    case 3:
                    case 5:
                        break;
                    default:
                        throw Error(o(329))
                    }
                    if ((t & 62914560) === t && (r = Po + 300 - ve(),
                    10 < r)) {
                        if (Jn(n, t, ha, !Fn),
                        ro(n, 0, !0) !== 0)
                            break e;
                        En = t,
                        n.timeoutHandle = Td(ad.bind(null, n, a, Zt, $o, pu, t, ha, Mi, ms, Fn, h, "Throttled", -0, 0), r);
                        break e
                    }
                    ad(n, a, Zt, $o, pu, t, ha, Mi, ms, Fn, h, null, -0, 0)
                }
            }
            break
        } while (!0);
        Wa(e)
    }
    function ad(e, t, a, n, r, h, p, v, S, H, P, ae, q, J) {
        if (e.timeoutHandle = -1,
        ae = t.subtreeFlags,
        ae & 8192 || (ae & 16785408) === 16785408) {
            ae = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: ln
            },
            Vg(t, h, ae);
            var me = (h & 62914560) === h ? Po - ve() : (h & 4194048) === h ? Zg - ve() : 0;
            if (me = ay(ae, me),
            me !== null) {
                En = h,
                e.cancelPendingCommit = me(ud.bind(null, e, t, h, a, n, r, p, v, S, P, ae, null, q, J)),
                Jn(e, h, p, !H);
                return
            }
        }
        ud(e, t, h, a, n, r, p, v, S)
    }
    function b0(e) {
        for (var t = e; ; ) {
            var a = t.tag;
            if ((a === 0 || a === 11 || a === 15) && t.flags & 16384 && (a = t.updateQueue,
            a !== null && (a = a.stores,
            a !== null)))
                for (var n = 0; n < a.length; n++) {
                    var r = a[n]
                      , h = r.getSnapshot;
                    r = r.value;
                    try {
                        if (!oa(h(), r))
                            return !1
                    } catch {
                        return !1
                    }
                }
            if (a = t.child,
            t.subtreeFlags & 16384 && a !== null)
                a.return = t,
                t = a;
            else {
                if (t === e)
                    break;
                for (; t.sibling === null; ) {
                    if (t.return === null || t.return === e)
                        return !0;
                    t = t.return
                }
                t.sibling.return = t.return,
                t = t.sibling
            }
        }
        return !0
    }
    function Jn(e, t, a, n) {
        t &= ~mu,
        t &= ~Mi,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        n && (e.warmLanes |= t),
        n = e.expirationTimes;
        for (var r = t; 0 < r; ) {
            var h = 31 - Te(r)
              , p = 1 << h;
            n[h] = -1,
            r &= ~p
        }
        a !== 0 && Ah(e, a, t)
    }
    function er() {
        return (Ke & 6) === 0 ? (kl(0),
        !1) : !0
    }
    function Eu() {
        if (Re !== null) {
            if (We === 0)
                var e = Re.return;
            else
                e = Re,
                un = bi = null,
                Gc(e),
                rs = null,
                ll = 0,
                e = Re;
            for (; e !== null; )
                Dg(e.alternate, e),
                e = e.return;
            Re = null
        }
    }
    function bs(e, t) {
        var a = e.timeoutHandle;
        a !== -1 && (e.timeoutHandle = -1,
        L0(a)),
        a = e.cancelPendingCommit,
        a !== null && (e.cancelPendingCommit = null,
        a()),
        En = 0,
        Eu(),
        nt = e,
        Re = a = rn(e.current, null),
        Ge = t,
        We = 0,
        Aa = null,
        Fn = !1,
        ds = Fs(e, t),
        du = !1,
        ms = ha = mu = Mi = qn = gt = 0,
        Zt = Cl = null,
        pu = !1,
        (t & 8) !== 0 && (t |= t & 32);
        var n = e.entangledLanes;
        if (n !== 0)
            for (e = e.entanglements,
            n &= t; 0 < n; ) {
                var r = 31 - Te(n)
                  , h = 1 << r;
                t |= e[r],
                n &= ~h
            }
        return vn = t,
        Eo(),
        a
    }
    function nd(e, t) {
        Se = null,
        z.H = gl,
        t === os || t === xo ? (t = yf(),
        We = 3) : t === Ic ? (t = yf(),
        We = 4) : We = t === $c ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1,
        Aa = t,
        Re === null && (gt = 1,
        Fo(e, Ba(t, e.current)))
    }
    function id() {
        var e = ca.current;
        return e === null ? !0 : (Ge & 4194048) === Ge ? Ma === null : (Ge & 62914560) === Ge || (Ge & 536870912) !== 0 ? e === Ma : !1
    }
    function sd() {
        var e = z.H;
        return z.H = gl,
        e === null ? gl : e
    }
    function ld() {
        var e = z.A;
        return z.A = m0,
        e
    }
    function tr() {
        gt = 4,
        Fn || (Ge & 4194048) !== Ge && ca.current !== null || (ds = !0),
        (qn & 134217727) === 0 && (Mi & 134217727) === 0 || nt === null || Jn(nt, Ge, ha, !1)
    }
    function Cu(e, t, a) {
        var n = Ke;
        Ke |= 2;
        var r = sd()
          , h = ld();
        (nt !== e || Ge !== t) && ($o = null,
        bs(e, t)),
        t = !1;
        var p = gt;
        e: do
            try {
                if (We !== 0 && Re !== null) {
                    var v = Re
                      , S = Aa;
                    switch (We) {
                    case 8:
                        Eu(),
                        p = 6;
                        break e;
                    case 3:
                    case 2:
                    case 9:
                    case 6:
                        ca.current === null && (t = !0);
                        var H = We;
                        if (We = 0,
                        Aa = null,
                        ys(e, v, S, H),
                        a && ds) {
                            p = 0;
                            break e
                        }
                        break;
                    default:
                        H = We,
                        We = 0,
                        Aa = null,
                        ys(e, v, S, H)
                    }
                }
                y0(),
                p = gt;
                break
            } catch (P) {
                nd(e, P)
            }
        while (!0);
        return t && e.shellSuspendCounter++,
        un = bi = null,
        Ke = n,
        z.H = r,
        z.A = h,
        Re === null && (nt = null,
        Ge = 0,
        Eo()),
        p
    }
    function y0() {
        for (; Re !== null; )
            od(Re)
    }
    function v0(e, t) {
        var a = Ke;
        Ke |= 2;
        var n = sd()
          , r = ld();
        nt !== e || Ge !== t ? ($o = null,
        Zo = ve() + 500,
        bs(e, t)) : ds = Fs(e, t);
        e: do
            try {
                if (We !== 0 && Re !== null) {
                    t = Re;
                    var h = Aa;
                    t: switch (We) {
                    case 1:
                        We = 0,
                        Aa = null,
                        ys(e, t, h, 1);
                        break;
                    case 2:
                    case 9:
                        if (pf(h)) {
                            We = 0,
                            Aa = null,
                            rd(t);
                            break
                        }
                        t = function() {
                            We !== 2 && We !== 9 || nt !== e || (We = 7),
                            Wa(e)
                        }
                        ,
                        h.then(t, t);
                        break e;
                    case 3:
                        We = 7;
                        break e;
                    case 4:
                        We = 5;
                        break e;
                    case 7:
                        pf(h) ? (We = 0,
                        Aa = null,
                        rd(t)) : (We = 0,
                        Aa = null,
                        ys(e, t, h, 7));
                        break;
                    case 5:
                        var p = null;
                        switch (Re.tag) {
                        case 26:
                            p = Re.memoizedState;
                        case 5:
                        case 27:
                            var v = Re;
                            if (p ? Jd(p) : v.stateNode.complete) {
                                We = 0,
                                Aa = null;
                                var S = v.sibling;
                                if (S !== null)
                                    Re = S;
                                else {
                                    var H = v.return;
                                    H !== null ? (Re = H,
                                    ar(H)) : Re = null
                                }
                                break t
                            }
                        }
                        We = 0,
                        Aa = null,
                        ys(e, t, h, 5);
                        break;
                    case 6:
                        We = 0,
                        Aa = null,
                        ys(e, t, h, 6);
                        break;
                    case 8:
                        Eu(),
                        gt = 6;
                        break e;
                    default:
                        throw Error(o(462))
                    }
                }
                E0();
                break
            } catch (P) {
                nd(e, P)
            }
        while (!0);
        return un = bi = null,
        z.H = n,
        z.A = r,
        Ke = a,
        Re !== null ? 0 : (nt = null,
        Ge = 0,
        Eo(),
        gt)
    }
    function E0() {
        for (; Re !== null && !xe(); )
            od(Re)
    }
    function od(e) {
        var t = zg(e.alternate, e, vn);
        e.memoizedProps = e.pendingProps,
        t === null ? ar(e) : Re = t
    }
    function rd(e) {
        var t = e
          , a = t.alternate;
        switch (t.tag) {
        case 15:
        case 0:
            t = Ig(a, t, t.pendingProps, t.type, void 0, Ge);
            break;
        case 11:
            t = Ig(a, t, t.pendingProps, t.type.render, t.ref, Ge);
            break;
        case 5:
            Gc(t);
        default:
            Dg(a, t),
            t = Re = lf(t, vn),
            t = zg(a, t, vn)
        }
        e.memoizedProps = e.pendingProps,
        t === null ? ar(e) : Re = t
    }
    function ys(e, t, a, n) {
        un = bi = null,
        Gc(t),
        rs = null,
        ll = 0;
        var r = t.return;
        try {
            if (c0(e, r, t, a, Ge)) {
                gt = 1,
                Fo(e, Ba(a, e.current)),
                Re = null;
                return
            }
        } catch (h) {
            if (r !== null)
                throw Re = r,
                h;
            gt = 1,
            Fo(e, Ba(a, e.current)),
            Re = null;
            return
        }
        t.flags & 32768 ? (He || n === 1 ? e = !0 : ds || (Ge & 536870912) !== 0 ? e = !1 : (Fn = e = !0,
        (n === 2 || n === 9 || n === 3 || n === 6) && (n = ca.current,
        n !== null && n.tag === 13 && (n.flags |= 16384))),
        cd(t, e)) : ar(t)
    }
    function ar(e) {
        var t = e;
        do {
            if ((t.flags & 32768) !== 0) {
                cd(t, Fn);
                return
            }
            e = t.return;
            var a = h0(t.alternate, t, vn);
            if (a !== null) {
                Re = a;
                return
            }
            if (t = t.sibling,
            t !== null) {
                Re = t;
                return
            }
            Re = t = e
        } while (t !== null);
        gt === 0 && (gt = 5)
    }
    function cd(e, t) {
        do {
            var a = f0(e.alternate, e);
            if (a !== null) {
                a.flags &= 32767,
                Re = a;
                return
            }
            if (a = e.return,
            a !== null && (a.flags |= 32768,
            a.subtreeFlags = 0,
            a.deletions = null),
            !t && (e = e.sibling,
            e !== null)) {
                Re = e;
                return
            }
            Re = e = a
        } while (e !== null);
        gt = 6,
        Re = null
    }
    function ud(e, t, a, n, r, h, p, v, S) {
        e.cancelPendingCommit = null;
        do
            nr();
        while (kt !== 0);
        if ((Ke & 6) !== 0)
            throw Error(o(327));
        if (t !== null) {
            if (t === e.current)
                throw Error(o(177));
            if (h = t.lanes | t.childLanes,
            h |= uc,
            e1(e, a, h, p, v, S),
            e === nt && (Re = nt = null,
            Ge = 0),
            ps = t,
            Yn = e,
            En = a,
            bu = h,
            yu = r,
            $g = n,
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? (e.callbackNode = null,
            e.callbackPriority = 0,
            I0(we, function() {
                return dd(),
                null
            })) : (e.callbackNode = null,
            e.callbackPriority = 0),
            n = (t.flags & 13878) !== 0,
            (t.subtreeFlags & 13878) !== 0 || n) {
                n = z.T,
                z.T = null,
                r = W.p,
                W.p = 2,
                p = Ke,
                Ke |= 4;
                try {
                    g0(e, t, a)
                } finally {
                    Ke = p,
                    W.p = r,
                    z.T = n
                }
            }
            kt = 1,
            Ad(),
            hd(),
            fd()
        }
    }
    function Ad() {
        if (kt === 1) {
            kt = 0;
            var e = Yn
              , t = ps
              , a = (t.flags & 13878) !== 0;
            if ((t.subtreeFlags & 13878) !== 0 || a) {
                a = z.T,
                z.T = null;
                var n = W.p;
                W.p = 2;
                var r = Ke;
                Ke |= 4;
                try {
                    Kg(t, e);
                    var h = Ru
                      , p = Wh(e.containerInfo)
                      , v = h.focusedElem
                      , S = h.selectionRange;
                    if (p !== v && v && v.ownerDocument && Xh(v.ownerDocument.documentElement, v)) {
                        if (S !== null && sc(v)) {
                            var H = S.start
                              , P = S.end;
                            if (P === void 0 && (P = H),
                            "selectionStart" in v)
                                v.selectionStart = H,
                                v.selectionEnd = Math.min(P, v.value.length);
                            else {
                                var ae = v.ownerDocument || document
                                  , q = ae && ae.defaultView || window;
                                if (q.getSelection) {
                                    var J = q.getSelection()
                                      , me = v.textContent.length
                                      , Be = Math.min(S.start, me)
                                      , et = S.end === void 0 ? Be : Math.min(S.end, me);
                                    !J.extend && Be > et && (p = et,
                                    et = Be,
                                    Be = p);
                                    var L = Vh(v, Be)
                                      , D = Vh(v, et);
                                    if (L && D && (J.rangeCount !== 1 || J.anchorNode !== L.node || J.anchorOffset !== L.offset || J.focusNode !== D.node || J.focusOffset !== D.offset)) {
                                        var _ = ae.createRange();
                                        _.setStart(L.node, L.offset),
                                        J.removeAllRanges(),
                                        Be > et ? (J.addRange(_),
                                        J.extend(D.node, D.offset)) : (_.setEnd(D.node, D.offset),
                                        J.addRange(_))
                                    }
                                }
                            }
                        }
                        for (ae = [],
                        J = v; J = J.parentNode; )
                            J.nodeType === 1 && ae.push({
                                element: J,
                                left: J.scrollLeft,
                                top: J.scrollTop
                            });
                        for (typeof v.focus == "function" && v.focus(),
                        v = 0; v < ae.length; v++) {
                            var ee = ae[v];
                            ee.element.scrollLeft = ee.left,
                            ee.element.scrollTop = ee.top
                        }
                    }
                    dr = !!Du,
                    Ru = Du = null
                } finally {
                    Ke = r,
                    W.p = n,
                    z.T = a
                }
            }
            e.current = t,
            kt = 2
        }
    }
    function hd() {
        if (kt === 2) {
            kt = 0;
            var e = Yn
              , t = ps
              , a = (t.flags & 8772) !== 0;
            if ((t.subtreeFlags & 8772) !== 0 || a) {
                a = z.T,
                z.T = null;
                var n = W.p;
                W.p = 2;
                var r = Ke;
                Ke |= 4;
                try {
                    _g(e, t.alternate, t)
                } finally {
                    Ke = r,
                    W.p = n,
                    z.T = a
                }
            }
            kt = 3
        }
    }
    function fd() {
        if (kt === 4 || kt === 3) {
            kt = 0,
            ke();
            var e = Yn
              , t = ps
              , a = En
              , n = $g;
            (t.subtreeFlags & 10256) !== 0 || (t.flags & 10256) !== 0 ? kt = 5 : (kt = 0,
            ps = Yn = null,
            gd(e, e.pendingLanes));
            var r = e.pendingLanes;
            if (r === 0 && (Kn = null),
            _r(a),
            t = t.stateNode,
            at && typeof at.onCommitFiberRoot == "function")
                try {
                    at.onCommitFiberRoot(Bt, t, void 0, (t.current.flags & 128) === 128)
                } catch {}
            if (n !== null) {
                t = z.T,
                r = W.p,
                W.p = 2,
                z.T = null;
                try {
                    for (var h = e.onRecoverableError, p = 0; p < n.length; p++) {
                        var v = n[p];
                        h(v.value, {
                            componentStack: v.stack
                        })
                    }
                } finally {
                    z.T = t,
                    W.p = r
                }
            }
            (En & 3) !== 0 && nr(),
            Wa(e),
            r = e.pendingLanes,
            (a & 261930) !== 0 && (r & 42) !== 0 ? e === vu ? Bl++ : (Bl = 0,
            vu = e) : Bl = 0,
            kl(0)
        }
    }
    function gd(e, t) {
        (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache,
        t != null && (e.pooledCache = null,
        il(t)))
    }
    function nr() {
        return Ad(),
        hd(),
        fd(),
        dd()
    }
    function dd() {
        if (kt !== 5)
            return !1;
        var e = Yn
          , t = bu;
        bu = 0;
        var a = _r(En)
          , n = z.T
          , r = W.p;
        try {
            W.p = 32 > a ? 32 : a,
            z.T = null,
            a = yu,
            yu = null;
            var h = Yn
              , p = En;
            if (kt = 0,
            ps = Yn = null,
            En = 0,
            (Ke & 6) !== 0)
                throw Error(o(331));
            var v = Ke;
            if (Ke |= 4,
            Wg(h.current),
            Jg(h, h.current, p, a),
            Ke = v,
            kl(0, !1),
            at && typeof at.onPostCommitFiberRoot == "function")
                try {
                    at.onPostCommitFiberRoot(Bt, h)
                } catch {}
            return !0
        } finally {
            W.p = r,
            z.T = n,
            gd(e, t)
        }
    }
    function md(e, t, a) {
        t = Ba(a, t),
        t = Zc(e.stateNode, t, 2),
        e = Un(e, t, 2),
        e !== null && (qs(e, 2),
        Wa(e))
    }
    function Pe(e, t, a) {
        if (e.tag === 3)
            md(e, e, a);
        else
            for (; t !== null; ) {
                if (t.tag === 3) {
                    md(t, e, a);
                    break
                } else if (t.tag === 1) {
                    var n = t.stateNode;
                    if (typeof t.type.getDerivedStateFromError == "function" || typeof n.componentDidCatch == "function" && (Kn === null || !Kn.has(n))) {
                        e = Ba(a, e),
                        a = pg(2),
                        n = Un(t, a, 2),
                        n !== null && (bg(a, n, t, e),
                        qs(n, 2),
                        Wa(n));
                        break
                    }
                }
                t = t.return
            }
    }
    function Bu(e, t, a) {
        var n = e.pingCache;
        if (n === null) {
            n = e.pingCache = new p0;
            var r = new Set;
            n.set(t, r)
        } else
            r = n.get(t),
            r === void 0 && (r = new Set,
            n.set(t, r));
        r.has(a) || (du = !0,
        r.add(a),
        e = C0.bind(null, e, t, a),
        t.then(e, e))
    }
    function C0(e, t, a) {
        var n = e.pingCache;
        n !== null && n.delete(t),
        e.pingedLanes |= e.suspendedLanes & a,
        e.warmLanes &= ~a,
        nt === e && (Ge & a) === a && (gt === 4 || gt === 3 && (Ge & 62914560) === Ge && 300 > ve() - Po ? (Ke & 2) === 0 && bs(e, 0) : mu |= a,
        ms === Ge && (ms = 0)),
        Wa(e)
    }
    function pd(e, t) {
        t === 0 && (t = uh()),
        e = di(e, t),
        e !== null && (qs(e, t),
        Wa(e))
    }
    function B0(e) {
        var t = e.memoizedState
          , a = 0;
        t !== null && (a = t.retryLane),
        pd(e, a)
    }
    function k0(e, t) {
        var a = 0;
        switch (e.tag) {
        case 31:
        case 13:
            var n = e.stateNode
              , r = e.memoizedState;
            r !== null && (a = r.retryLane);
            break;
        case 19:
            n = e.stateNode;
            break;
        case 22:
            n = e.stateNode._retryCache;
            break;
        default:
            throw Error(o(314))
        }
        n !== null && n.delete(t),
        pd(e, a)
    }
    function I0(e, t) {
        return le(e, t)
    }
    var ir = null
      , vs = null
      , ku = !1
      , sr = !1
      , Iu = !1
      , Vn = 0;
    function Wa(e) {
        e !== vs && e.next === null && (vs === null ? ir = vs = e : vs = vs.next = e),
        sr = !0,
        ku || (ku = !0,
        M0())
    }
    function kl(e, t) {
        if (!Iu && sr) {
            Iu = !0;
            do
                for (var a = !1, n = ir; n !== null; ) {
                    if (e !== 0) {
                        var r = n.pendingLanes;
                        if (r === 0)
                            var h = 0;
                        else {
                            var p = n.suspendedLanes
                              , v = n.pingedLanes;
                            h = (1 << 31 - Te(42 | e) + 1) - 1,
                            h &= r & ~(p & ~v),
                            h = h & 201326741 ? h & 201326741 | 1 : h ? h | 2 : 0
                        }
                        h !== 0 && (a = !0,
                        Ed(n, h))
                    } else
                        h = Ge,
                        h = ro(n, n === nt ? h : 0, n.cancelPendingCommit !== null || n.timeoutHandle !== -1),
                        (h & 3) === 0 || Fs(n, h) || (a = !0,
                        Ed(n, h));
                    n = n.next
                }
            while (a);
            Iu = !1
        }
    }
    function w0() {
        bd()
    }
    function bd() {
        sr = ku = !1;
        var e = 0;
        Vn !== 0 && G0() && (e = Vn);
        for (var t = ve(), a = null, n = ir; n !== null; ) {
            var r = n.next
              , h = yd(n, t);
            h === 0 ? (n.next = null,
            a === null ? ir = r : a.next = r,
            r === null && (vs = a)) : (a = n,
            (e !== 0 || (h & 3) !== 0) && (sr = !0)),
            n = r
        }
        kt !== 0 && kt !== 5 || kl(e),
        Vn !== 0 && (Vn = 0)
    }
    function yd(e, t) {
        for (var a = e.suspendedLanes, n = e.pingedLanes, r = e.expirationTimes, h = e.pendingLanes & -62914561; 0 < h; ) {
            var p = 31 - Te(h)
              , v = 1 << p
              , S = r[p];
            S === -1 ? ((v & a) === 0 || (v & n) !== 0) && (r[p] = $b(v, t)) : S <= t && (e.expiredLanes |= v),
            h &= ~v
        }
        if (t = nt,
        a = Ge,
        a = ro(e, e === t ? a : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        n = e.callbackNode,
        a === 0 || e === t && (We === 2 || We === 9) || e.cancelPendingCommit !== null)
            return n !== null && n !== null && ye(n),
            e.callbackNode = null,
            e.callbackPriority = 0;
        if ((a & 3) === 0 || Fs(e, a)) {
            if (t = a & -a,
            t === e.callbackPriority)
                return t;
            switch (n !== null && ye(n),
            _r(a)) {
            case 2:
            case 8:
                a = ht;
                break;
            case 32:
                a = we;
                break;
            case 268435456:
                a = ia;
                break;
            default:
                a = we
            }
            return n = vd.bind(null, e),
            a = le(a, n),
            e.callbackPriority = t,
            e.callbackNode = a,
            t
        }
        return n !== null && n !== null && ye(n),
        e.callbackPriority = 2,
        e.callbackNode = null,
        2
    }
    function vd(e, t) {
        if (kt !== 0 && kt !== 5)
            return e.callbackNode = null,
            e.callbackPriority = 0,
            null;
        var a = e.callbackNode;
        if (nr() && e.callbackNode !== a)
            return null;
        var n = Ge;
        return n = ro(e, e === nt ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1),
        n === 0 ? null : (td(e, n, t),
        yd(e, ve()),
        e.callbackNode != null && e.callbackNode === a ? vd.bind(null, e) : null)
    }
    function Ed(e, t) {
        if (nr())
            return null;
        td(e, t, !0)
    }
    function M0() {
        U0(function() {
            (Ke & 6) !== 0 ? le(Ie, w0) : bd()
        })
    }
    function wu() {
        if (Vn === 0) {
            var e = ss;
            e === 0 && (e = la,
            la <<= 1,
            (la & 261888) === 0 && (la = 256)),
            Vn = e
        }
        return Vn
    }
    function Cd(e) {
        return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ho("" + e)
    }
    function Bd(e, t) {
        var a = t.ownerDocument.createElement("input");
        return a.name = t.name,
        a.value = t.value,
        e.id && a.setAttribute("form", e.id),
        t.parentNode.insertBefore(a, t),
        e = new FormData(e),
        a.parentNode.removeChild(a),
        e
    }
    function Q0(e, t, a, n, r) {
        if (t === "submit" && a && a.stateNode === r) {
            var h = Cd((r[Jt] || null).action)
              , p = n.submitter;
            p && (t = (t = p[Jt] || null) ? Cd(t.formAction) : p.getAttribute("formAction"),
            t !== null && (h = t,
            p = null));
            var v = new po("action","action",null,n,r);
            e.push({
                event: v,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (n.defaultPrevented) {
                            if (Vn !== 0) {
                                var S = p ? Bd(r, p) : new FormData(r);
                                Yc(a, {
                                    pending: !0,
                                    data: S,
                                    method: r.method,
                                    action: h
                                }, null, S)
                            }
                        } else
                            typeof h == "function" && (v.preventDefault(),
                            S = p ? Bd(r, p) : new FormData(r),
                            Yc(a, {
                                pending: !0,
                                data: S,
                                method: r.method,
                                action: h
                            }, h, S))
                    },
                    currentTarget: r
                }]
            })
        }
    }
    for (var Mu = 0; Mu < cc.length; Mu++) {
        var Qu = cc[Mu]
          , x0 = Qu.toLowerCase()
          , S0 = Qu[0].toUpperCase() + Qu.slice(1);
        _a(x0, "on" + S0)
    }
    _a($h, "onAnimationEnd"),
    _a(ef, "onAnimationIteration"),
    _a(tf, "onAnimationStart"),
    _a("dblclick", "onDoubleClick"),
    _a("focusin", "onFocus"),
    _a("focusout", "onBlur"),
    _a(Y1, "onTransitionRun"),
    _a(J1, "onTransitionStart"),
    _a(V1, "onTransitionCancel"),
    _a(af, "onTransitionEnd"),
    Ki("onMouseEnter", ["mouseout", "mouseover"]),
    Ki("onMouseLeave", ["mouseout", "mouseover"]),
    Ki("onPointerEnter", ["pointerout", "pointerover"]),
    Ki("onPointerLeave", ["pointerout", "pointerover"]),
    Ai("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")),
    Ai("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),
    Ai("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Ai("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")),
    Ai("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")),
    Ai("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var Il = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
      , z0 = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Il));
    function kd(e, t) {
        t = (t & 4) !== 0;
        for (var a = 0; a < e.length; a++) {
            var n = e[a]
              , r = n.event;
            n = n.listeners;
            e: {
                var h = void 0;
                if (t)
                    for (var p = n.length - 1; 0 <= p; p--) {
                        var v = n[p]
                          , S = v.instance
                          , H = v.currentTarget;
                        if (v = v.listener,
                        S !== h && r.isPropagationStopped())
                            break e;
                        h = v,
                        r.currentTarget = H;
                        try {
                            h(r)
                        } catch (P) {
                            vo(P)
                        }
                        r.currentTarget = null,
                        h = S
                    }
                else
                    for (p = 0; p < n.length; p++) {
                        if (v = n[p],
                        S = v.instance,
                        H = v.currentTarget,
                        v = v.listener,
                        S !== h && r.isPropagationStopped())
                            break e;
                        h = v,
                        r.currentTarget = H;
                        try {
                            h(r)
                        } catch (P) {
                            vo(P)
                        }
                        r.currentTarget = null,
                        h = S
                    }
            }
        }
    }
    function Ne(e, t) {
        var a = t[Hr];
        a === void 0 && (a = t[Hr] = new Set);
        var n = e + "__bubble";
        a.has(n) || (Id(t, e, 2, !1),
        a.add(n))
    }
    function xu(e, t, a) {
        var n = 0;
        t && (n |= 4),
        Id(a, e, n, t)
    }
    var lr = "_reactListening" + Math.random().toString(36).slice(2);
    function Su(e) {
        if (!e[lr]) {
            e[lr] = !0,
            ph.forEach(function(a) {
                a !== "selectionchange" && (z0.has(a) || xu(a, !1, e),
                xu(a, !0, e))
            });
            var t = e.nodeType === 9 ? e : e.ownerDocument;
            t === null || t[lr] || (t[lr] = !0,
            xu("selectionchange", !1, t))
        }
    }
    function Id(e, t, a, n) {
        switch (em(t)) {
        case 2:
            var r = sy;
            break;
        case 8:
            r = ly;
            break;
        default:
            r = Ku
        }
        a = r.bind(null, t, a, e),
        r = void 0,
        !Wr || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0),
        n ? r !== void 0 ? e.addEventListener(t, a, {
            capture: !0,
            passive: r
        }) : e.addEventListener(t, a, !0) : r !== void 0 ? e.addEventListener(t, a, {
            passive: r
        }) : e.addEventListener(t, a, !1)
    }
    function zu(e, t, a, n, r) {
        var h = n;
        if ((t & 1) === 0 && (t & 2) === 0 && n !== null)
            e: for (; ; ) {
                if (n === null)
                    return;
                var p = n.tag;
                if (p === 3 || p === 4) {
                    var v = n.stateNode.containerInfo;
                    if (v === r)
                        break;
                    if (p === 4)
                        for (p = n.return; p !== null; ) {
                            var S = p.tag;
                            if ((S === 3 || S === 4) && p.stateNode.containerInfo === r)
                                return;
                            p = p.return
                        }
                    for (; v !== null; ) {
                        if (p = Oi(v),
                        p === null)
                            return;
                        if (S = p.tag,
                        S === 5 || S === 6 || S === 26 || S === 27) {
                            n = h = p;
                            continue e
                        }
                        v = v.parentNode
                    }
                }
                n = n.return
            }
        xh(function() {
            var H = h
              , P = Vr(a)
              , ae = [];
            e: {
                var q = nf.get(e);
                if (q !== void 0) {
                    var J = po
                      , me = e;
                    switch (e) {
                    case "keypress":
                        if (go(a) === 0)
                            break e;
                    case "keydown":
                    case "keyup":
                        J = k1;
                        break;
                    case "focusin":
                        me = "focus",
                        J = ec;
                        break;
                    case "focusout":
                        me = "blur",
                        J = ec;
                        break;
                    case "beforeblur":
                    case "afterblur":
                        J = ec;
                        break;
                    case "click":
                        if (a.button === 2)
                            break e;
                    case "auxclick":
                    case "dblclick":
                    case "mousedown":
                    case "mousemove":
                    case "mouseup":
                    case "mouseout":
                    case "mouseover":
                    case "contextmenu":
                        J = Th;
                        break;
                    case "drag":
                    case "dragend":
                    case "dragenter":
                    case "dragexit":
                    case "dragleave":
                    case "dragover":
                    case "dragstart":
                    case "drop":
                        J = h1;
                        break;
                    case "touchcancel":
                    case "touchend":
                    case "touchmove":
                    case "touchstart":
                        J = M1;
                        break;
                    case $h:
                    case ef:
                    case tf:
                        J = d1;
                        break;
                    case af:
                        J = x1;
                        break;
                    case "scroll":
                    case "scrollend":
                        J = u1;
                        break;
                    case "wheel":
                        J = z1;
                        break;
                    case "copy":
                    case "cut":
                    case "paste":
                        J = p1;
                        break;
                    case "gotpointercapture":
                    case "lostpointercapture":
                    case "pointercancel":
                    case "pointerdown":
                    case "pointermove":
                    case "pointerout":
                    case "pointerover":
                    case "pointerup":
                        J = Rh;
                        break;
                    case "toggle":
                    case "beforetoggle":
                        J = D1
                    }
                    var Be = (t & 4) !== 0
                      , et = !Be && (e === "scroll" || e === "scrollend")
                      , L = Be ? q !== null ? q + "Capture" : null : q;
                    Be = [];
                    for (var D = H, _; D !== null; ) {
                        var ee = D;
                        if (_ = ee.stateNode,
                        ee = ee.tag,
                        ee !== 5 && ee !== 26 && ee !== 27 || _ === null || L === null || (ee = Js(D, L),
                        ee != null && Be.push(wl(D, ee, _))),
                        et)
                            break;
                        D = D.return
                    }
                    0 < Be.length && (q = new J(q,me,null,a,P),
                    ae.push({
                        event: q,
                        listeners: Be
                    }))
                }
            }
            if ((t & 7) === 0) {
                e: {
                    if (q = e === "mouseover" || e === "pointerover",
                    J = e === "mouseout" || e === "pointerout",
                    q && a !== Jr && (me = a.relatedTarget || a.fromElement) && (Oi(me) || me[Hi]))
                        break e;
                    if ((J || q) && (q = P.window === P ? P : (q = P.ownerDocument) ? q.defaultView || q.parentWindow : window,
                    J ? (me = a.relatedTarget || a.toElement,
                    J = H,
                    me = me ? Oi(me) : null,
                    me !== null && (et = u(me),
                    Be = me.tag,
                    me !== et || Be !== 5 && Be !== 27 && Be !== 6) && (me = null)) : (J = null,
                    me = H),
                    J !== me)) {
                        if (Be = Th,
                        ee = "onMouseLeave",
                        L = "onMouseEnter",
                        D = "mouse",
                        (e === "pointerout" || e === "pointerover") && (Be = Rh,
                        ee = "onPointerLeave",
                        L = "onPointerEnter",
                        D = "pointer"),
                        et = J == null ? q : Ys(J),
                        _ = me == null ? q : Ys(me),
                        q = new Be(ee,D + "leave",J,a,P),
                        q.target = et,
                        q.relatedTarget = _,
                        ee = null,
                        Oi(P) === H && (Be = new Be(L,D + "enter",me,a,P),
                        Be.target = _,
                        Be.relatedTarget = et,
                        ee = Be),
                        et = ee,
                        J && me)
                            t: {
                                for (Be = T0,
                                L = J,
                                D = me,
                                _ = 0,
                                ee = L; ee; ee = Be(ee))
                                    _++;
                                ee = 0;
                                for (var Ee = D; Ee; Ee = Be(Ee))
                                    ee++;
                                for (; 0 < _ - ee; )
                                    L = Be(L),
                                    _--;
                                for (; 0 < ee - _; )
                                    D = Be(D),
                                    ee--;
                                for (; _--; ) {
                                    if (L === D || D !== null && L === D.alternate) {
                                        Be = L;
                                        break t
                                    }
                                    L = Be(L),
                                    D = Be(D)
                                }
                                Be = null
                            }
                        else
                            Be = null;
                        J !== null && wd(ae, q, J, Be, !1),
                        me !== null && et !== null && wd(ae, et, me, Be, !0)
                    }
                }
                e: {
                    if (q = H ? Ys(H) : window,
                    J = q.nodeName && q.nodeName.toLowerCase(),
                    J === "select" || J === "input" && q.type === "file")
                        var Oe = Oh;
                    else if (_h(q))
                        if (Fh)
                            Oe = F1;
                        else {
                            Oe = H1;
                            var be = _1
                        }
                    else
                        J = q.nodeName,
                        !J || J.toLowerCase() !== "input" || q.type !== "checkbox" && q.type !== "radio" ? H && Yr(H.elementType) && (Oe = Oh) : Oe = O1;
                    if (Oe && (Oe = Oe(e, H))) {
                        Hh(ae, Oe, a, P);
                        break e
                    }
                    be && be(e, q, H),
                    e === "focusout" && H && q.type === "number" && H.memoizedProps.value != null && Kr(q, "number", q.value)
                }
                switch (be = H ? Ys(H) : window,
                e) {
                case "focusin":
                    (_h(be) || be.contentEditable === "true") && (Pi = be,
                    lc = H,
                    tl = null);
                    break;
                case "focusout":
                    tl = lc = Pi = null;
                    break;
                case "mousedown":
                    oc = !0;
                    break;
                case "contextmenu":
                case "mouseup":
                case "dragend":
                    oc = !1,
                    Ph(ae, a, P);
                    break;
                case "selectionchange":
                    if (K1)
                        break;
                case "keydown":
                case "keyup":
                    Ph(ae, a, P)
                }
                var ze;
                if (ac)
                    e: {
                        switch (e) {
                        case "compositionstart":
                            var Le = "onCompositionStart";
                            break e;
                        case "compositionend":
                            Le = "onCompositionEnd";
                            break e;
                        case "compositionupdate":
                            Le = "onCompositionUpdate";
                            break e
                        }
                        Le = void 0
                    }
                else
                    Wi ? Lh(e, a) && (Le = "onCompositionEnd") : e === "keydown" && a.keyCode === 229 && (Le = "onCompositionStart");
                Le && (Nh && a.locale !== "ko" && (Wi || Le !== "onCompositionStart" ? Le === "onCompositionEnd" && Wi && (ze = Sh()) : (Tn = P,
                Pr = "value" in Tn ? Tn.value : Tn.textContent,
                Wi = !0)),
                be = or(H, Le),
                0 < be.length && (Le = new Dh(Le,e,null,a,P),
                ae.push({
                    event: Le,
                    listeners: be
                }),
                ze ? Le.data = ze : (ze = Uh(a),
                ze !== null && (Le.data = ze)))),
                (ze = N1 ? j1(e, a) : G1(e, a)) && (Le = or(H, "onBeforeInput"),
                0 < Le.length && (be = new Dh("onBeforeInput","beforeinput",null,a,P),
                ae.push({
                    event: be,
                    listeners: Le
                }),
                be.data = ze)),
                Q0(ae, e, H, a, P)
            }
            kd(ae, t)
        })
    }
    function wl(e, t, a) {
        return {
            instance: e,
            listener: t,
            currentTarget: a
        }
    }
    function or(e, t) {
        for (var a = t + "Capture", n = []; e !== null; ) {
            var r = e
              , h = r.stateNode;
            if (r = r.tag,
            r !== 5 && r !== 26 && r !== 27 || h === null || (r = Js(e, a),
            r != null && n.unshift(wl(e, r, h)),
            r = Js(e, t),
            r != null && n.push(wl(e, r, h))),
            e.tag === 3)
                return n;
            e = e.return
        }
        return []
    }
    function T0(e) {
        if (e === null)
            return null;
        do
            e = e.return;
        while (e && e.tag !== 5 && e.tag !== 27);
        return e || null
    }
    function wd(e, t, a, n, r) {
        for (var h = t._reactName, p = []; a !== null && a !== n; ) {
            var v = a
              , S = v.alternate
              , H = v.stateNode;
            if (v = v.tag,
            S !== null && S === n)
                break;
            v !== 5 && v !== 26 && v !== 27 || H === null || (S = H,
            r ? (H = Js(a, h),
            H != null && p.unshift(wl(a, H, S))) : r || (H = Js(a, h),
            H != null && p.push(wl(a, H, S)))),
            a = a.return
        }
        p.length !== 0 && e.push({
            event: t,
            listeners: p
        })
    }
    var D0 = /\r\n?/g
      , R0 = /\u0000|\uFFFD/g;
    function Md(e) {
        return (typeof e == "string" ? e : "" + e).replace(D0, `
`).replace(R0, "")
    }
    function Qd(e, t) {
        return t = Md(t),
        Md(e) === t
    }
    function $e(e, t, a, n, r, h) {
        switch (a) {
        case "children":
            typeof n == "string" ? t === "body" || t === "textarea" && n === "" || Ji(e, n) : (typeof n == "number" || typeof n == "bigint") && t !== "body" && Ji(e, "" + n);
            break;
        case "className":
            uo(e, "class", n);
            break;
        case "tabIndex":
            uo(e, "tabindex", n);
            break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
            uo(e, a, n);
            break;
        case "style":
            Mh(e, n, h);
            break;
        case "data":
            if (t !== "object") {
                uo(e, "data", n);
                break
            }
        case "src":
        case "href":
            if (n === "" && (t !== "a" || a !== "href")) {
                e.removeAttribute(a);
                break
            }
            if (n == null || typeof n == "function" || typeof n == "symbol" || typeof n == "boolean") {
                e.removeAttribute(a);
                break
            }
            n = ho("" + n),
            e.setAttribute(a, n);
            break;
        case "action":
        case "formAction":
            if (typeof n == "function") {
                e.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                break
            } else
                typeof h == "function" && (a === "formAction" ? (t !== "input" && $e(e, t, "name", r.name, r, null),
                $e(e, t, "formEncType", r.formEncType, r, null),
                $e(e, t, "formMethod", r.formMethod, r, null),
                $e(e, t, "formTarget", r.formTarget, r, null)) : ($e(e, t, "encType", r.encType, r, null),
                $e(e, t, "method", r.method, r, null),
                $e(e, t, "target", r.target, r, null)));
            if (n == null || typeof n == "symbol" || typeof n == "boolean") {
                e.removeAttribute(a);
                break
            }
            n = ho("" + n),
            e.setAttribute(a, n);
            break;
        case "onClick":
            n != null && (e.onclick = ln);
            break;
        case "onScroll":
            n != null && Ne("scroll", e);
            break;
        case "onScrollEnd":
            n != null && Ne("scrollend", e);
            break;
        case "dangerouslySetInnerHTML":
            if (n != null) {
                if (typeof n != "object" || !("__html" in n))
                    throw Error(o(61));
                if (a = n.__html,
                a != null) {
                    if (r.children != null)
                        throw Error(o(60));
                    e.innerHTML = a
                }
            }
            break;
        case "multiple":
            e.multiple = n && typeof n != "function" && typeof n != "symbol";
            break;
        case "muted":
            e.muted = n && typeof n != "function" && typeof n != "symbol";
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
            break;
        case "autoFocus":
            break;
        case "xlinkHref":
            if (n == null || typeof n == "function" || typeof n == "boolean" || typeof n == "symbol") {
                e.removeAttribute("xlink:href");
                break
            }
            a = ho("" + n),
            e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
            break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
            n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, "" + n) : e.removeAttribute(a);
            break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
            n && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, "") : e.removeAttribute(a);
            break;
        case "capture":
        case "download":
            n === !0 ? e.setAttribute(a, "") : n !== !1 && n != null && typeof n != "function" && typeof n != "symbol" ? e.setAttribute(a, n) : e.removeAttribute(a);
            break;
        case "cols":
        case "rows":
        case "size":
        case "span":
            n != null && typeof n != "function" && typeof n != "symbol" && !isNaN(n) && 1 <= n ? e.setAttribute(a, n) : e.removeAttribute(a);
            break;
        case "rowSpan":
        case "start":
            n == null || typeof n == "function" || typeof n == "symbol" || isNaN(n) ? e.removeAttribute(a) : e.setAttribute(a, n);
            break;
        case "popover":
            Ne("beforetoggle", e),
            Ne("toggle", e),
            co(e, "popover", n);
            break;
        case "xlinkActuate":
            sn(e, "http://www.w3.org/1999/xlink", "xlink:actuate", n);
            break;
        case "xlinkArcrole":
            sn(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", n);
            break;
        case "xlinkRole":
            sn(e, "http://www.w3.org/1999/xlink", "xlink:role", n);
            break;
        case "xlinkShow":
            sn(e, "http://www.w3.org/1999/xlink", "xlink:show", n);
            break;
        case "xlinkTitle":
            sn(e, "http://www.w3.org/1999/xlink", "xlink:title", n);
            break;
        case "xlinkType":
            sn(e, "http://www.w3.org/1999/xlink", "xlink:type", n);
            break;
        case "xmlBase":
            sn(e, "http://www.w3.org/XML/1998/namespace", "xml:base", n);
            break;
        case "xmlLang":
            sn(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", n);
            break;
        case "xmlSpace":
            sn(e, "http://www.w3.org/XML/1998/namespace", "xml:space", n);
            break;
        case "is":
            co(e, "is", n);
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = r1.get(a) || a,
            co(e, a, n))
        }
    }
    function Tu(e, t, a, n, r, h) {
        switch (a) {
        case "style":
            Mh(e, n, h);
            break;
        case "dangerouslySetInnerHTML":
            if (n != null) {
                if (typeof n != "object" || !("__html" in n))
                    throw Error(o(61));
                if (a = n.__html,
                a != null) {
                    if (r.children != null)
                        throw Error(o(60));
                    e.innerHTML = a
                }
            }
            break;
        case "children":
            typeof n == "string" ? Ji(e, n) : (typeof n == "number" || typeof n == "bigint") && Ji(e, "" + n);
            break;
        case "onScroll":
            n != null && Ne("scroll", e);
            break;
        case "onScrollEnd":
            n != null && Ne("scrollend", e);
            break;
        case "onClick":
            n != null && (e.onclick = ln);
            break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
            break;
        case "innerText":
        case "textContent":
            break;
        default:
            if (!bh.hasOwnProperty(a))
                e: {
                    if (a[0] === "o" && a[1] === "n" && (r = a.endsWith("Capture"),
                    t = a.slice(2, r ? a.length - 7 : void 0),
                    h = e[Jt] || null,
                    h = h != null ? h[a] : null,
                    typeof h == "function" && e.removeEventListener(t, h, r),
                    typeof n == "function")) {
                        typeof h != "function" && h !== null && (a in e ? e[a] = null : e.hasAttribute(a) && e.removeAttribute(a)),
                        e.addEventListener(t, n, r);
                        break e
                    }
                    a in e ? e[a] = n : n === !0 ? e.setAttribute(a, "") : co(e, a, n)
                }
        }
    }
    function Nt(e, t, a) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "img":
            Ne("error", e),
            Ne("load", e);
            var n = !1, r = !1, h;
            for (h in a)
                if (a.hasOwnProperty(h)) {
                    var p = a[h];
                    if (p != null)
                        switch (h) {
                        case "src":
                            n = !0;
                            break;
                        case "srcSet":
                            r = !0;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(o(137, t));
                        default:
                            $e(e, t, h, p, a, null)
                        }
                }
            r && $e(e, t, "srcSet", a.srcSet, a, null),
            n && $e(e, t, "src", a.src, a, null);
            return;
        case "input":
            Ne("invalid", e);
            var v = h = p = r = null
              , S = null
              , H = null;
            for (n in a)
                if (a.hasOwnProperty(n)) {
                    var P = a[n];
                    if (P != null)
                        switch (n) {
                        case "name":
                            r = P;
                            break;
                        case "type":
                            p = P;
                            break;
                        case "checked":
                            S = P;
                            break;
                        case "defaultChecked":
                            H = P;
                            break;
                        case "value":
                            h = P;
                            break;
                        case "defaultValue":
                            v = P;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (P != null)
                                throw Error(o(137, t));
                            break;
                        default:
                            $e(e, t, n, P, a, null)
                        }
                }
            Bh(e, h, v, S, H, p, r, !1);
            return;
        case "select":
            Ne("invalid", e),
            n = p = h = null;
            for (r in a)
                if (a.hasOwnProperty(r) && (v = a[r],
                v != null))
                    switch (r) {
                    case "value":
                        h = v;
                        break;
                    case "defaultValue":
                        p = v;
                        break;
                    case "multiple":
                        n = v;
                    default:
                        $e(e, t, r, v, a, null)
                    }
            t = h,
            a = p,
            e.multiple = !!n,
            t != null ? Yi(e, !!n, t, !1) : a != null && Yi(e, !!n, a, !0);
            return;
        case "textarea":
            Ne("invalid", e),
            h = r = n = null;
            for (p in a)
                if (a.hasOwnProperty(p) && (v = a[p],
                v != null))
                    switch (p) {
                    case "value":
                        n = v;
                        break;
                    case "defaultValue":
                        r = v;
                        break;
                    case "children":
                        h = v;
                        break;
                    case "dangerouslySetInnerHTML":
                        if (v != null)
                            throw Error(o(91));
                        break;
                    default:
                        $e(e, t, p, v, a, null)
                    }
            Ih(e, n, r, h);
            return;
        case "option":
            for (S in a)
                if (a.hasOwnProperty(S) && (n = a[S],
                n != null))
                    switch (S) {
                    case "selected":
                        e.selected = n && typeof n != "function" && typeof n != "symbol";
                        break;
                    default:
                        $e(e, t, S, n, a, null)
                    }
            return;
        case "dialog":
            Ne("beforetoggle", e),
            Ne("toggle", e),
            Ne("cancel", e),
            Ne("close", e);
            break;
        case "iframe":
        case "object":
            Ne("load", e);
            break;
        case "video":
        case "audio":
            for (n = 0; n < Il.length; n++)
                Ne(Il[n], e);
            break;
        case "image":
            Ne("error", e),
            Ne("load", e);
            break;
        case "details":
            Ne("toggle", e);
            break;
        case "embed":
        case "source":
        case "link":
            Ne("error", e),
            Ne("load", e);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
            for (H in a)
                if (a.hasOwnProperty(H) && (n = a[H],
                n != null))
                    switch (H) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        throw Error(o(137, t));
                    default:
                        $e(e, t, H, n, a, null)
                    }
            return;
        default:
            if (Yr(t)) {
                for (P in a)
                    a.hasOwnProperty(P) && (n = a[P],
                    n !== void 0 && Tu(e, t, P, n, a, void 0));
                return
            }
        }
        for (v in a)
            a.hasOwnProperty(v) && (n = a[v],
            n != null && $e(e, t, v, n, a, null))
    }
    function N0(e, t, a, n) {
        switch (t) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
            break;
        case "input":
            var r = null
              , h = null
              , p = null
              , v = null
              , S = null
              , H = null
              , P = null;
            for (J in a) {
                var ae = a[J];
                if (a.hasOwnProperty(J) && ae != null)
                    switch (J) {
                    case "checked":
                        break;
                    case "value":
                        break;
                    case "defaultValue":
                        S = ae;
                    default:
                        n.hasOwnProperty(J) || $e(e, t, J, null, n, ae)
                    }
            }
            for (var q in n) {
                var J = n[q];
                if (ae = a[q],
                n.hasOwnProperty(q) && (J != null || ae != null))
                    switch (q) {
                    case "type":
                        h = J;
                        break;
                    case "name":
                        r = J;
                        break;
                    case "checked":
                        H = J;
                        break;
                    case "defaultChecked":
                        P = J;
                        break;
                    case "value":
                        p = J;
                        break;
                    case "defaultValue":
                        v = J;
                        break;
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (J != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        J !== ae && $e(e, t, q, J, n, ae)
                    }
            }
            qr(e, p, v, S, H, P, h, r);
            return;
        case "select":
            J = p = v = q = null;
            for (h in a)
                if (S = a[h],
                a.hasOwnProperty(h) && S != null)
                    switch (h) {
                    case "value":
                        break;
                    case "multiple":
                        J = S;
                    default:
                        n.hasOwnProperty(h) || $e(e, t, h, null, n, S)
                    }
            for (r in n)
                if (h = n[r],
                S = a[r],
                n.hasOwnProperty(r) && (h != null || S != null))
                    switch (r) {
                    case "value":
                        q = h;
                        break;
                    case "defaultValue":
                        v = h;
                        break;
                    case "multiple":
                        p = h;
                    default:
                        h !== S && $e(e, t, r, h, n, S)
                    }
            t = v,
            a = p,
            n = J,
            q != null ? Yi(e, !!a, q, !1) : !!n != !!a && (t != null ? Yi(e, !!a, t, !0) : Yi(e, !!a, a ? [] : "", !1));
            return;
        case "textarea":
            J = q = null;
            for (v in a)
                if (r = a[v],
                a.hasOwnProperty(v) && r != null && !n.hasOwnProperty(v))
                    switch (v) {
                    case "value":
                        break;
                    case "children":
                        break;
                    default:
                        $e(e, t, v, null, n, r)
                    }
            for (p in n)
                if (r = n[p],
                h = a[p],
                n.hasOwnProperty(p) && (r != null || h != null))
                    switch (p) {
                    case "value":
                        q = r;
                        break;
                    case "defaultValue":
                        J = r;
                        break;
                    case "children":
                        break;
                    case "dangerouslySetInnerHTML":
                        if (r != null)
                            throw Error(o(91));
                        break;
                    default:
                        r !== h && $e(e, t, p, r, n, h)
                    }
            kh(e, q, J);
            return;
        case "option":
            for (var me in a)
                if (q = a[me],
                a.hasOwnProperty(me) && q != null && !n.hasOwnProperty(me))
                    switch (me) {
                    case "selected":
                        e.selected = !1;
                        break;
                    default:
                        $e(e, t, me, null, n, q)
                    }
            for (S in n)
                if (q = n[S],
                J = a[S],
                n.hasOwnProperty(S) && q !== J && (q != null || J != null))
                    switch (S) {
                    case "selected":
                        e.selected = q && typeof q != "function" && typeof q != "symbol";
                        break;
                    default:
                        $e(e, t, S, q, n, J)
                    }
            return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
            for (var Be in a)
                q = a[Be],
                a.hasOwnProperty(Be) && q != null && !n.hasOwnProperty(Be) && $e(e, t, Be, null, n, q);
            for (H in n)
                if (q = n[H],
                J = a[H],
                n.hasOwnProperty(H) && q !== J && (q != null || J != null))
                    switch (H) {
                    case "children":
                    case "dangerouslySetInnerHTML":
                        if (q != null)
                            throw Error(o(137, t));
                        break;
                    default:
                        $e(e, t, H, q, n, J)
                    }
            return;
        default:
            if (Yr(t)) {
                for (var et in a)
                    q = a[et],
                    a.hasOwnProperty(et) && q !== void 0 && !n.hasOwnProperty(et) && Tu(e, t, et, void 0, n, q);
                for (P in n)
                    q = n[P],
                    J = a[P],
                    !n.hasOwnProperty(P) || q === J || q === void 0 && J === void 0 || Tu(e, t, P, q, n, J);
                return
            }
        }
        for (var L in a)
            q = a[L],
            a.hasOwnProperty(L) && q != null && !n.hasOwnProperty(L) && $e(e, t, L, null, n, q);
        for (ae in n)
            q = n[ae],
            J = a[ae],
            !n.hasOwnProperty(ae) || q === J || q == null && J == null || $e(e, t, ae, q, n, J)
    }
    function xd(e) {
        switch (e) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
            return !0;
        default:
            return !1
        }
    }
    function j0() {
        if (typeof performance.getEntriesByType == "function") {
            for (var e = 0, t = 0, a = performance.getEntriesByType("resource"), n = 0; n < a.length; n++) {
                var r = a[n]
                  , h = r.transferSize
                  , p = r.initiatorType
                  , v = r.duration;
                if (h && v && xd(p)) {
                    for (p = 0,
                    v = r.responseEnd,
                    n += 1; n < a.length; n++) {
                        var S = a[n]
                          , H = S.startTime;
                        if (H > v)
                            break;
                        var P = S.transferSize
                          , ae = S.initiatorType;
                        P && xd(ae) && (S = S.responseEnd,
                        p += P * (S < v ? 1 : (v - H) / (S - H)))
                    }
                    if (--n,
                    t += 8 * (h + p) / (r.duration / 1e3),
                    e++,
                    10 < e)
                        break
                }
            }
            if (0 < e)
                return t / e / 1e6
        }
        return navigator.connection && (e = navigator.connection.downlink,
        typeof e == "number") ? e : 5
    }
    var Du = null
      , Ru = null;
    function rr(e) {
        return e.nodeType === 9 ? e : e.ownerDocument
    }
    function Sd(e) {
        switch (e) {
        case "http://www.w3.org/2000/svg":
            return 1;
        case "http://www.w3.org/1998/Math/MathML":
            return 2;
        default:
            return 0
        }
    }
    function zd(e, t) {
        if (e === 0)
            switch (t) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
            }
        return e === 1 && t === "foreignObject" ? 0 : e
    }
    function Nu(e, t) {
        return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
    }
    var ju = null;
    function G0() {
        var e = window.event;
        return e && e.type === "popstate" ? e === ju ? !1 : (ju = e,
        !0) : (ju = null,
        !1)
    }
    var Td = typeof setTimeout == "function" ? setTimeout : void 0
      , L0 = typeof clearTimeout == "function" ? clearTimeout : void 0
      , Dd = typeof Promise == "function" ? Promise : void 0
      , U0 = typeof queueMicrotask == "function" ? queueMicrotask : typeof Dd < "u" ? function(e) {
        return Dd.resolve(null).then(e).catch(_0)
    }
    : Td;
    function _0(e) {
        setTimeout(function() {
            throw e
        })
    }
    function Xn(e) {
        return e === "head"
    }
    function Rd(e, t) {
        var a = t
          , n = 0;
        do {
            var r = a.nextSibling;
            if (e.removeChild(a),
            r && r.nodeType === 8)
                if (a = r.data,
                a === "/$" || a === "/&") {
                    if (n === 0) {
                        e.removeChild(r),
                        ks(t);
                        return
                    }
                    n--
                } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&")
                    n++;
                else if (a === "html")
                    Ml(e.ownerDocument.documentElement);
                else if (a === "head") {
                    a = e.ownerDocument.head,
                    Ml(a);
                    for (var h = a.firstChild; h; ) {
                        var p = h.nextSibling
                          , v = h.nodeName;
                        h[Ks] || v === "SCRIPT" || v === "STYLE" || v === "LINK" && h.rel.toLowerCase() === "stylesheet" || a.removeChild(h),
                        h = p
                    }
                } else
                    a === "body" && Ml(e.ownerDocument.body);
            a = r
        } while (a);
        ks(t)
    }
    function Nd(e, t) {
        var a = e;
        e = 0;
        do {
            var n = a.nextSibling;
            if (a.nodeType === 1 ? t ? (a._stashedDisplay = a.style.display,
            a.style.display = "none") : (a.style.display = a._stashedDisplay || "",
            a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (t ? (a._stashedText = a.nodeValue,
            a.nodeValue = "") : a.nodeValue = a._stashedText || ""),
            n && n.nodeType === 8)
                if (a = n.data,
                a === "/$") {
                    if (e === 0)
                        break;
                    e--
                } else
                    a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || e++;
            a = n
        } while (a)
    }
    function Gu(e) {
        var t = e.firstChild;
        for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
            var a = t;
            switch (t = t.nextSibling,
            a.nodeName) {
            case "HTML":
            case "HEAD":
            case "BODY":
                Gu(a),
                Or(a);
                continue;
            case "SCRIPT":
            case "STYLE":
                continue;
            case "LINK":
                if (a.rel.toLowerCase() === "stylesheet")
                    continue
            }
            e.removeChild(a)
        }
    }
    function H0(e, t, a, n) {
        for (; e.nodeType === 1; ) {
            var r = a;
            if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                if (!n && (e.nodeName !== "INPUT" || e.type !== "hidden"))
                    break
            } else if (n) {
                if (!e[Ks])
                    switch (t) {
                    case "meta":
                        if (!e.hasAttribute("itemprop"))
                            break;
                        return e;
                    case "link":
                        if (h = e.getAttribute("rel"),
                        h === "stylesheet" && e.hasAttribute("data-precedence"))
                            break;
                        if (h !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                            break;
                        return e;
                    case "style":
                        if (e.hasAttribute("data-precedence"))
                            break;
                        return e;
                    case "script":
                        if (h = e.getAttribute("src"),
                        (h !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && h && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                            break;
                        return e;
                    default:
                        return e
                    }
            } else if (t === "input" && e.type === "hidden") {
                var h = r.name == null ? null : "" + r.name;
                if (r.type === "hidden" && e.getAttribute("name") === h)
                    return e
            } else
                return e;
            if (e = Qa(e.nextSibling),
            e === null)
                break
        }
        return null
    }
    function O0(e, t, a) {
        if (t === "")
            return null;
        for (; e.nodeType !== 3; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !a || (e = Qa(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function jd(e, t) {
        for (; e.nodeType !== 8; )
            if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = Qa(e.nextSibling),
            e === null))
                return null;
        return e
    }
    function Lu(e) {
        return e.data === "$?" || e.data === "$~"
    }
    function Uu(e) {
        return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading"
    }
    function F0(e, t) {
        var a = e.ownerDocument;
        if (e.data === "$~")
            e._reactRetry = t;
        else if (e.data !== "$?" || a.readyState !== "loading")
            t();
        else {
            var n = function() {
                t(),
                a.removeEventListener("DOMContentLoaded", n)
            };
            a.addEventListener("DOMContentLoaded", n),
            e._reactRetry = n
        }
    }
    function Qa(e) {
        for (; e != null; e = e.nextSibling) {
            var t = e.nodeType;
            if (t === 1 || t === 3)
                break;
            if (t === 8) {
                if (t = e.data,
                t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
                    break;
                if (t === "/$" || t === "/&")
                    return null
            }
        }
        return e
    }
    var _u = null;
    function Gd(e) {
        e = e.nextSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var a = e.data;
                if (a === "/$" || a === "/&") {
                    if (t === 0)
                        return Qa(e.nextSibling);
                    t--
                } else
                    a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || t++
            }
            e = e.nextSibling
        }
        return null
    }
    function Ld(e) {
        e = e.previousSibling;
        for (var t = 0; e; ) {
            if (e.nodeType === 8) {
                var a = e.data;
                if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
                    if (t === 0)
                        return e;
                    t--
                } else
                    a !== "/$" && a !== "/&" || t++
            }
            e = e.previousSibling
        }
        return null
    }
    function Ud(e, t, a) {
        switch (t = rr(a),
        e) {
        case "html":
            if (e = t.documentElement,
            !e)
                throw Error(o(452));
            return e;
        case "head":
            if (e = t.head,
            !e)
                throw Error(o(453));
            return e;
        case "body":
            if (e = t.body,
            !e)
                throw Error(o(454));
            return e;
        default:
            throw Error(o(451))
        }
    }
    function Ml(e) {
        for (var t = e.attributes; t.length; )
            e.removeAttributeNode(t[0]);
        Or(e)
    }
    var xa = new Map
      , _d = new Set;
    function cr(e) {
        return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
    }
    var Cn = W.d;
    W.d = {
        f: q0,
        r: K0,
        D: Y0,
        C: J0,
        L: V0,
        m: X0,
        X: P0,
        S: W0,
        M: Z0
    };
    function q0() {
        var e = Cn.f()
          , t = er();
        return e || t
    }
    function K0(e) {
        var t = Fi(e);
        t !== null && t.tag === 5 && t.type === "form" ? ng(t) : Cn.r(e)
    }
    var Es = typeof document > "u" ? null : document;
    function Hd(e, t, a) {
        var n = Es;
        if (n && typeof t == "string" && t) {
            var r = Ea(t);
            r = 'link[rel="' + e + '"][href="' + r + '"]',
            typeof a == "string" && (r += '[crossorigin="' + a + '"]'),
            _d.has(r) || (_d.add(r),
            e = {
                rel: e,
                crossOrigin: a,
                href: t
            },
            n.querySelector(r) === null && (t = n.createElement("link"),
            Nt(t, "link", e),
            wt(t),
            n.head.appendChild(t)))
        }
    }
    function Y0(e) {
        Cn.D(e),
        Hd("dns-prefetch", e, null)
    }
    function J0(e, t) {
        Cn.C(e, t),
        Hd("preconnect", e, t)
    }
    function V0(e, t, a) {
        Cn.L(e, t, a);
        var n = Es;
        if (n && e && t) {
            var r = 'link[rel="preload"][as="' + Ea(t) + '"]';
            t === "image" && a && a.imageSrcSet ? (r += '[imagesrcset="' + Ea(a.imageSrcSet) + '"]',
            typeof a.imageSizes == "string" && (r += '[imagesizes="' + Ea(a.imageSizes) + '"]')) : r += '[href="' + Ea(e) + '"]';
            var h = r;
            switch (t) {
            case "style":
                h = Cs(e);
                break;
            case "script":
                h = Bs(e)
            }
            xa.has(h) || (e = b({
                rel: "preload",
                href: t === "image" && a && a.imageSrcSet ? void 0 : e,
                as: t
            }, a),
            xa.set(h, e),
            n.querySelector(r) !== null || t === "style" && n.querySelector(Ql(h)) || t === "script" && n.querySelector(xl(h)) || (t = n.createElement("link"),
            Nt(t, "link", e),
            wt(t),
            n.head.appendChild(t)))
        }
    }
    function X0(e, t) {
        Cn.m(e, t);
        var a = Es;
        if (a && e) {
            var n = t && typeof t.as == "string" ? t.as : "script"
              , r = 'link[rel="modulepreload"][as="' + Ea(n) + '"][href="' + Ea(e) + '"]'
              , h = r;
            switch (n) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
                h = Bs(e)
            }
            if (!xa.has(h) && (e = b({
                rel: "modulepreload",
                href: e
            }, t),
            xa.set(h, e),
            a.querySelector(r) === null)) {
                switch (n) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    if (a.querySelector(xl(h)))
                        return
                }
                n = a.createElement("link"),
                Nt(n, "link", e),
                wt(n),
                a.head.appendChild(n)
            }
        }
    }
    function W0(e, t, a) {
        Cn.S(e, t, a);
        var n = Es;
        if (n && e) {
            var r = qi(n).hoistableStyles
              , h = Cs(e);
            t = t || "default";
            var p = r.get(h);
            if (!p) {
                var v = {
                    loading: 0,
                    preload: null
                };
                if (p = n.querySelector(Ql(h)))
                    v.loading = 5;
                else {
                    e = b({
                        rel: "stylesheet",
                        href: e,
                        "data-precedence": t
                    }, a),
                    (a = xa.get(h)) && Hu(e, a);
                    var S = p = n.createElement("link");
                    wt(S),
                    Nt(S, "link", e),
                    S._p = new Promise(function(H, P) {
                        S.onload = H,
                        S.onerror = P
                    }
                    ),
                    S.addEventListener("load", function() {
                        v.loading |= 1
                    }),
                    S.addEventListener("error", function() {
                        v.loading |= 2
                    }),
                    v.loading |= 4,
                    ur(p, t, n)
                }
                p = {
                    type: "stylesheet",
                    instance: p,
                    count: 1,
                    state: v
                },
                r.set(h, p)
            }
        }
    }
    function P0(e, t) {
        Cn.X(e, t);
        var a = Es;
        if (a && e) {
            var n = qi(a).hoistableScripts
              , r = Bs(e)
              , h = n.get(r);
            h || (h = a.querySelector(xl(r)),
            h || (e = b({
                src: e,
                async: !0
            }, t),
            (t = xa.get(r)) && Ou(e, t),
            h = a.createElement("script"),
            wt(h),
            Nt(h, "link", e),
            a.head.appendChild(h)),
            h = {
                type: "script",
                instance: h,
                count: 1,
                state: null
            },
            n.set(r, h))
        }
    }
    function Z0(e, t) {
        Cn.M(e, t);
        var a = Es;
        if (a && e) {
            var n = qi(a).hoistableScripts
              , r = Bs(e)
              , h = n.get(r);
            h || (h = a.querySelector(xl(r)),
            h || (e = b({
                src: e,
                async: !0,
                type: "module"
            }, t),
            (t = xa.get(r)) && Ou(e, t),
            h = a.createElement("script"),
            wt(h),
            Nt(h, "link", e),
            a.head.appendChild(h)),
            h = {
                type: "script",
                instance: h,
                count: 1,
                state: null
            },
            n.set(r, h))
        }
    }
    function Od(e, t, a, n) {
        var r = (r = de.current) ? cr(r) : null;
        if (!r)
            throw Error(o(446));
        switch (e) {
        case "meta":
        case "title":
            return null;
        case "style":
            return typeof a.precedence == "string" && typeof a.href == "string" ? (t = Cs(a.href),
            a = qi(r).hoistableStyles,
            n = a.get(t),
            n || (n = {
                type: "style",
                instance: null,
                count: 0,
                state: null
            },
            a.set(t, n)),
            n) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        case "link":
            if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
                e = Cs(a.href);
                var h = qi(r).hoistableStyles
                  , p = h.get(e);
                if (p || (r = r.ownerDocument || r,
                p = {
                    type: "stylesheet",
                    instance: null,
                    count: 0,
                    state: {
                        loading: 0,
                        preload: null
                    }
                },
                h.set(e, p),
                (h = r.querySelector(Ql(e))) && !h._p && (p.instance = h,
                p.state.loading = 5),
                xa.has(e) || (a = {
                    rel: "preload",
                    as: "style",
                    href: a.href,
                    crossOrigin: a.crossOrigin,
                    integrity: a.integrity,
                    media: a.media,
                    hrefLang: a.hrefLang,
                    referrerPolicy: a.referrerPolicy
                },
                xa.set(e, a),
                h || $0(r, e, a, p.state))),
                t && n === null)
                    throw Error(o(528, ""));
                return p
            }
            if (t && n !== null)
                throw Error(o(529, ""));
            return null;
        case "script":
            return t = a.async,
            a = a.src,
            typeof a == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Bs(a),
            a = qi(r).hoistableScripts,
            n = a.get(t),
            n || (n = {
                type: "script",
                instance: null,
                count: 0,
                state: null
            },
            a.set(t, n)),
            n) : {
                type: "void",
                instance: null,
                count: 0,
                state: null
            };
        default:
            throw Error(o(444, e))
        }
    }
    function Cs(e) {
        return 'href="' + Ea(e) + '"'
    }
    function Ql(e) {
        return 'link[rel="stylesheet"][' + e + "]"
    }
    function Fd(e) {
        return b({}, e, {
            "data-precedence": e.precedence,
            precedence: null
        })
    }
    function $0(e, t, a, n) {
        e.querySelector('link[rel="preload"][as="style"][' + t + "]") ? n.loading = 1 : (t = e.createElement("link"),
        n.preload = t,
        t.addEventListener("load", function() {
            return n.loading |= 1
        }),
        t.addEventListener("error", function() {
            return n.loading |= 2
        }),
        Nt(t, "link", a),
        wt(t),
        e.head.appendChild(t))
    }
    function Bs(e) {
        return '[src="' + Ea(e) + '"]'
    }
    function xl(e) {
        return "script[async]" + e
    }
    function qd(e, t, a) {
        if (t.count++,
        t.instance === null)
            switch (t.type) {
            case "style":
                var n = e.querySelector('style[data-href~="' + Ea(a.href) + '"]');
                if (n)
                    return t.instance = n,
                    wt(n),
                    n;
                var r = b({}, a, {
                    "data-href": a.href,
                    "data-precedence": a.precedence,
                    href: null,
                    precedence: null
                });
                return n = (e.ownerDocument || e).createElement("style"),
                wt(n),
                Nt(n, "style", r),
                ur(n, a.precedence, e),
                t.instance = n;
            case "stylesheet":
                r = Cs(a.href);
                var h = e.querySelector(Ql(r));
                if (h)
                    return t.state.loading |= 4,
                    t.instance = h,
                    wt(h),
                    h;
                n = Fd(a),
                (r = xa.get(r)) && Hu(n, r),
                h = (e.ownerDocument || e).createElement("link"),
                wt(h);
                var p = h;
                return p._p = new Promise(function(v, S) {
                    p.onload = v,
                    p.onerror = S
                }
                ),
                Nt(h, "link", n),
                t.state.loading |= 4,
                ur(h, a.precedence, e),
                t.instance = h;
            case "script":
                return h = Bs(a.src),
                (r = e.querySelector(xl(h))) ? (t.instance = r,
                wt(r),
                r) : (n = a,
                (r = xa.get(h)) && (n = b({}, a),
                Ou(n, r)),
                e = e.ownerDocument || e,
                r = e.createElement("script"),
                wt(r),
                Nt(r, "link", n),
                e.head.appendChild(r),
                t.instance = r);
            case "void":
                return null;
            default:
                throw Error(o(443, t.type))
            }
        else
            t.type === "stylesheet" && (t.state.loading & 4) === 0 && (n = t.instance,
            t.state.loading |= 4,
            ur(n, a.precedence, e));
        return t.instance
    }
    function ur(e, t, a) {
        for (var n = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), r = n.length ? n[n.length - 1] : null, h = r, p = 0; p < n.length; p++) {
            var v = n[p];
            if (v.dataset.precedence === t)
                h = v;
            else if (h !== r)
                break
        }
        h ? h.parentNode.insertBefore(e, h.nextSibling) : (t = a.nodeType === 9 ? a.head : a,
        t.insertBefore(e, t.firstChild))
    }
    function Hu(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.title == null && (e.title = t.title)
    }
    function Ou(e, t) {
        e.crossOrigin == null && (e.crossOrigin = t.crossOrigin),
        e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy),
        e.integrity == null && (e.integrity = t.integrity)
    }
    var Ar = null;
    function Kd(e, t, a) {
        if (Ar === null) {
            var n = new Map
              , r = Ar = new Map;
            r.set(a, n)
        } else
            r = Ar,
            n = r.get(a),
            n || (n = new Map,
            r.set(a, n));
        if (n.has(e))
            return n;
        for (n.set(e, null),
        a = a.getElementsByTagName(e),
        r = 0; r < a.length; r++) {
            var h = a[r];
            if (!(h[Ks] || h[zt] || e === "link" && h.getAttribute("rel") === "stylesheet") && h.namespaceURI !== "http://www.w3.org/2000/svg") {
                var p = h.getAttribute(t) || "";
                p = e + p;
                var v = n.get(p);
                v ? v.push(h) : n.set(p, [h])
            }
        }
        return n
    }
    function Yd(e, t, a) {
        e = e.ownerDocument || e,
        e.head.insertBefore(a, t === "title" ? e.querySelector("head > title") : null)
    }
    function ey(e, t, a) {
        if (a === 1 || t.itemProp != null)
            return !1;
        switch (e) {
        case "meta":
        case "title":
            return !0;
        case "style":
            if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
                break;
            return !0;
        case "link":
            if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
                break;
            switch (t.rel) {
            case "stylesheet":
                return e = t.disabled,
                typeof t.precedence == "string" && e == null;
            default:
                return !0
            }
        case "script":
            if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
                return !0
        }
        return !1
    }
    function Jd(e) {
        return !(e.type === "stylesheet" && (e.state.loading & 3) === 0)
    }
    function ty(e, t, a, n) {
        if (a.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (a.state.loading & 4) === 0) {
            if (a.instance === null) {
                var r = Cs(n.href)
                  , h = t.querySelector(Ql(r));
                if (h) {
                    t = h._p,
                    t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++,
                    e = hr.bind(e),
                    t.then(e, e)),
                    a.state.loading |= 4,
                    a.instance = h,
                    wt(h);
                    return
                }
                h = t.ownerDocument || t,
                n = Fd(n),
                (r = xa.get(r)) && Hu(n, r),
                h = h.createElement("link"),
                wt(h);
                var p = h;
                p._p = new Promise(function(v, S) {
                    p.onload = v,
                    p.onerror = S
                }
                ),
                Nt(h, "link", n),
                a.instance = h
            }
            e.stylesheets === null && (e.stylesheets = new Map),
            e.stylesheets.set(a, t),
            (t = a.state.preload) && (a.state.loading & 3) === 0 && (e.count++,
            a = hr.bind(e),
            t.addEventListener("load", a),
            t.addEventListener("error", a))
        }
    }
    var Fu = 0;
    function ay(e, t) {
        return e.stylesheets && e.count === 0 && gr(e, e.stylesheets),
        0 < e.count || 0 < e.imgCount ? function(a) {
            var n = setTimeout(function() {
                if (e.stylesheets && gr(e, e.stylesheets),
                e.unsuspend) {
                    var h = e.unsuspend;
                    e.unsuspend = null,
                    h()
                }
            }, 6e4 + t);
            0 < e.imgBytes && Fu === 0 && (Fu = 62500 * j0());
            var r = setTimeout(function() {
                if (e.waitingForImages = !1,
                e.count === 0 && (e.stylesheets && gr(e, e.stylesheets),
                e.unsuspend)) {
                    var h = e.unsuspend;
                    e.unsuspend = null,
                    h()
                }
            }, (e.imgBytes > Fu ? 50 : 800) + t);
            return e.unsuspend = a,
            function() {
                e.unsuspend = null,
                clearTimeout(n),
                clearTimeout(r)
            }
        }
        : null
    }
    function hr() {
        if (this.count--,
        this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets)
                gr(this, this.stylesheets);
            else if (this.unsuspend) {
                var e = this.unsuspend;
                this.unsuspend = null,
                e()
            }
        }
    }
    var fr = null;
    function gr(e, t) {
        e.stylesheets = null,
        e.unsuspend !== null && (e.count++,
        fr = new Map,
        t.forEach(ny, e),
        fr = null,
        hr.call(e))
    }
    function ny(e, t) {
        if (!(t.state.loading & 4)) {
            var a = fr.get(e);
            if (a)
                var n = a.get(null);
            else {
                a = new Map,
                fr.set(e, a);
                for (var r = e.querySelectorAll("link[data-precedence],style[data-precedence]"), h = 0; h < r.length; h++) {
                    var p = r[h];
                    (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (a.set(p.dataset.precedence, p),
                    n = p)
                }
                n && a.set(null, n)
            }
            r = t.instance,
            p = r.getAttribute("data-precedence"),
            h = a.get(p) || n,
            h === n && a.set(null, r),
            a.set(p, r),
            this.count++,
            n = hr.bind(this),
            r.addEventListener("load", n),
            r.addEventListener("error", n),
            h ? h.parentNode.insertBefore(r, h.nextSibling) : (e = e.nodeType === 9 ? e.head : e,
            e.insertBefore(r, e.firstChild)),
            t.state.loading |= 4
        }
    }
    var Sl = {
        $$typeof: R,
        Provider: null,
        Consumer: null,
        _currentValue: te,
        _currentValue2: te,
        _threadCount: 0
    };
    function iy(e, t, a, n, r, h, p, v, S) {
        this.tag = 1,
        this.containerInfo = e,
        this.pingCache = this.current = this.pendingChildren = null,
        this.timeoutHandle = -1,
        this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null,
        this.callbackPriority = 0,
        this.expirationTimes = Lr(-1),
        this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
        this.entanglements = Lr(0),
        this.hiddenUpdates = Lr(null),
        this.identifierPrefix = n,
        this.onUncaughtError = r,
        this.onCaughtError = h,
        this.onRecoverableError = p,
        this.pooledCache = null,
        this.pooledCacheLanes = 0,
        this.formState = S,
        this.incompleteTransitions = new Map
    }
    function Vd(e, t, a, n, r, h, p, v, S, H, P, ae) {
        return e = new iy(e,t,a,p,S,H,P,ae,v),
        t = 1,
        h === !0 && (t |= 24),
        h = ra(3, null, null, t),
        e.current = h,
        h.stateNode = e,
        t = Cc(),
        t.refCount++,
        e.pooledCache = t,
        t.refCount++,
        h.memoizedState = {
            element: n,
            isDehydrated: a,
            cache: t
        },
        wc(h),
        e
    }
    function Xd(e) {
        return e ? (e = es,
        e) : es
    }
    function Wd(e, t, a, n, r, h) {
        r = Xd(r),
        n.context === null ? n.context = r : n.pendingContext = r,
        n = Ln(t),
        n.payload = {
            element: a
        },
        h = h === void 0 ? null : h,
        h !== null && (n.callback = h),
        a = Un(e, n, t),
        a !== null && ($t(a, e, t),
        rl(a, e, t))
    }
    function Pd(e, t) {
        if (e = e.memoizedState,
        e !== null && e.dehydrated !== null) {
            var a = e.retryLane;
            e.retryLane = a !== 0 && a < t ? a : t
        }
    }
    function qu(e, t) {
        Pd(e, t),
        (e = e.alternate) && Pd(e, t)
    }
    function Zd(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = di(e, 67108864);
            t !== null && $t(t, e, 67108864),
            qu(e, 67108864)
        }
    }
    function $d(e) {
        if (e.tag === 13 || e.tag === 31) {
            var t = fa();
            t = Ur(t);
            var a = di(e, t);
            a !== null && $t(a, e, t),
            qu(e, t)
        }
    }
    var dr = !0;
    function sy(e, t, a, n) {
        var r = z.T;
        z.T = null;
        var h = W.p;
        try {
            W.p = 2,
            Ku(e, t, a, n)
        } finally {
            W.p = h,
            z.T = r
        }
    }
    function ly(e, t, a, n) {
        var r = z.T;
        z.T = null;
        var h = W.p;
        try {
            W.p = 8,
            Ku(e, t, a, n)
        } finally {
            W.p = h,
            z.T = r
        }
    }
    function Ku(e, t, a, n) {
        if (dr) {
            var r = Yu(n);
            if (r === null)
                zu(e, t, n, mr, a),
                tm(e, n);
            else if (ry(r, e, t, a, n))
                n.stopPropagation();
            else if (tm(e, n),
            t & 4 && -1 < oy.indexOf(e)) {
                for (; r !== null; ) {
                    var h = Fi(r);
                    if (h !== null)
                        switch (h.tag) {
                        case 3:
                            if (h = h.stateNode,
                            h.current.memoizedState.isDehydrated) {
                                var p = ui(h.pendingLanes);
                                if (p !== 0) {
                                    var v = h;
                                    for (v.pendingLanes |= 2,
                                    v.entangledLanes |= 2; p; ) {
                                        var S = 1 << 31 - Te(p);
                                        v.entanglements[1] |= S,
                                        p &= ~S
                                    }
                                    Wa(h),
                                    (Ke & 6) === 0 && (Zo = ve() + 500,
                                    kl(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            v = di(h, 2),
                            v !== null && $t(v, h, 2),
                            er(),
                            qu(h, 2)
                        }
                    if (h = Yu(n),
                    h === null && zu(e, t, n, mr, a),
                    h === r)
                        break;
                    r = h
                }
                r !== null && n.stopPropagation()
            } else
                zu(e, t, n, null, a)
        }
    }
    function Yu(e) {
        return e = Vr(e),
        Ju(e)
    }
    var mr = null;
    function Ju(e) {
        if (mr = null,
        e = Oi(e),
        e !== null) {
            var t = u(e);
            if (t === null)
                e = null;
            else {
                var a = t.tag;
                if (a === 13) {
                    if (e = A(t),
                    e !== null)
                        return e;
                    e = null
                } else if (a === 31) {
                    if (e = f(t),
                    e !== null)
                        return e;
                    e = null
                } else if (a === 3) {
                    if (t.stateNode.current.memoizedState.isDehydrated)
                        return t.tag === 3 ? t.stateNode.containerInfo : null;
                    e = null
                } else
                    t !== e && (e = null)
            }
        }
        return mr = e,
        null
    }
    function em(e) {
        switch (e) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
            return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
            return 8;
        case "message":
            switch (At()) {
            case Ie:
                return 2;
            case ht:
                return 8;
            case we:
            case dt:
                return 32;
            case ia:
                return 268435456;
            default:
                return 32
            }
        default:
            return 32
        }
    }
    var Vu = !1
      , Wn = null
      , Pn = null
      , Zn = null
      , zl = new Map
      , Tl = new Map
      , $n = []
      , oy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
    function tm(e, t) {
        switch (e) {
        case "focusin":
        case "focusout":
            Wn = null;
            break;
        case "dragenter":
        case "dragleave":
            Pn = null;
            break;
        case "mouseover":
        case "mouseout":
            Zn = null;
            break;
        case "pointerover":
        case "pointerout":
            zl.delete(t.pointerId);
            break;
        case "gotpointercapture":
        case "lostpointercapture":
            Tl.delete(t.pointerId)
        }
    }
    function Dl(e, t, a, n, r, h) {
        return e === null || e.nativeEvent !== h ? (e = {
            blockedOn: t,
            domEventName: a,
            eventSystemFlags: n,
            nativeEvent: h,
            targetContainers: [r]
        },
        t !== null && (t = Fi(t),
        t !== null && Zd(t)),
        e) : (e.eventSystemFlags |= n,
        t = e.targetContainers,
        r !== null && t.indexOf(r) === -1 && t.push(r),
        e)
    }
    function ry(e, t, a, n, r) {
        switch (t) {
        case "focusin":
            return Wn = Dl(Wn, e, t, a, n, r),
            !0;
        case "dragenter":
            return Pn = Dl(Pn, e, t, a, n, r),
            !0;
        case "mouseover":
            return Zn = Dl(Zn, e, t, a, n, r),
            !0;
        case "pointerover":
            var h = r.pointerId;
            return zl.set(h, Dl(zl.get(h) || null, e, t, a, n, r)),
            !0;
        case "gotpointercapture":
            return h = r.pointerId,
            Tl.set(h, Dl(Tl.get(h) || null, e, t, a, n, r)),
            !0
        }
        return !1
    }
    function am(e) {
        var t = Oi(e.target);
        if (t !== null) {
            var a = u(t);
            if (a !== null) {
                if (t = a.tag,
                t === 13) {
                    if (t = A(a),
                    t !== null) {
                        e.blockedOn = t,
                        dh(e.priority, function() {
                            $d(a)
                        });
                        return
                    }
                } else if (t === 31) {
                    if (t = f(a),
                    t !== null) {
                        e.blockedOn = t,
                        dh(e.priority, function() {
                            $d(a)
                        });
                        return
                    }
                } else if (t === 3 && a.stateNode.current.memoizedState.isDehydrated) {
                    e.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
                    return
                }
            }
        }
        e.blockedOn = null
    }
    function pr(e) {
        if (e.blockedOn !== null)
            return !1;
        for (var t = e.targetContainers; 0 < t.length; ) {
            var a = Yu(e.nativeEvent);
            if (a === null) {
                a = e.nativeEvent;
                var n = new a.constructor(a.type,a);
                Jr = n,
                a.target.dispatchEvent(n),
                Jr = null
            } else
                return t = Fi(a),
                t !== null && Zd(t),
                e.blockedOn = a,
                !1;
            t.shift()
        }
        return !0
    }
    function nm(e, t, a) {
        pr(e) && a.delete(t)
    }
    function cy() {
        Vu = !1,
        Wn !== null && pr(Wn) && (Wn = null),
        Pn !== null && pr(Pn) && (Pn = null),
        Zn !== null && pr(Zn) && (Zn = null),
        zl.forEach(nm),
        Tl.forEach(nm)
    }
    function br(e, t) {
        e.blockedOn === t && (e.blockedOn = null,
        Vu || (Vu = !0,
        l.unstable_scheduleCallback(l.unstable_NormalPriority, cy)))
    }
    var yr = null;
    function im(e) {
        yr !== e && (yr = e,
        l.unstable_scheduleCallback(l.unstable_NormalPriority, function() {
            yr === e && (yr = null);
            for (var t = 0; t < e.length; t += 3) {
                var a = e[t]
                  , n = e[t + 1]
                  , r = e[t + 2];
                if (typeof n != "function") {
                    if (Ju(n || a) === null)
                        continue;
                    break
                }
                var h = Fi(a);
                h !== null && (e.splice(t, 3),
                t -= 3,
                Yc(h, {
                    pending: !0,
                    data: r,
                    method: a.method,
                    action: n
                }, n, r))
            }
        }))
    }
    function ks(e) {
        function t(S) {
            return br(S, e)
        }
        Wn !== null && br(Wn, e),
        Pn !== null && br(Pn, e),
        Zn !== null && br(Zn, e),
        zl.forEach(t),
        Tl.forEach(t);
        for (var a = 0; a < $n.length; a++) {
            var n = $n[a];
            n.blockedOn === e && (n.blockedOn = null)
        }
        for (; 0 < $n.length && (a = $n[0],
        a.blockedOn === null); )
            am(a),
            a.blockedOn === null && $n.shift();
        if (a = (e.ownerDocument || e).$$reactFormReplay,
        a != null)
            for (n = 0; n < a.length; n += 3) {
                var r = a[n]
                  , h = a[n + 1]
                  , p = r[Jt] || null;
                if (typeof h == "function")
                    p || im(a);
                else if (p) {
                    var v = null;
                    if (h && h.hasAttribute("formAction")) {
                        if (r = h,
                        p = h[Jt] || null)
                            v = p.formAction;
                        else if (Ju(r) !== null)
                            continue
                    } else
                        v = p.action;
                    typeof v == "function" ? a[n + 1] = v : (a.splice(n, 3),
                    n -= 3),
                    im(a)
                }
            }
    }
    function sm() {
        function e(h) {
            h.canIntercept && h.info === "react-transition" && h.intercept({
                handler: function() {
                    return new Promise(function(p) {
                        return r = p
                    }
                    )
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }
        function t() {
            r !== null && (r(),
            r = null),
            n || setTimeout(a, 20)
        }
        function a() {
            if (!n && !navigation.transition) {
                var h = navigation.currentEntry;
                h && h.url != null && navigation.navigate(h.url, {
                    state: h.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var n = !1
              , r = null;
            return navigation.addEventListener("navigate", e),
            navigation.addEventListener("navigatesuccess", t),
            navigation.addEventListener("navigateerror", t),
            setTimeout(a, 100),
            function() {
                n = !0,
                navigation.removeEventListener("navigate", e),
                navigation.removeEventListener("navigatesuccess", t),
                navigation.removeEventListener("navigateerror", t),
                r !== null && (r(),
                r = null)
            }
        }
    }
    function Xu(e) {
        this._internalRoot = e
    }
    vr.prototype.render = Xu.prototype.render = function(e) {
        var t = this._internalRoot;
        if (t === null)
            throw Error(o(409));
        var a = t.current
          , n = fa();
        Wd(a, n, e, t, null, null)
    }
    ,
    vr.prototype.unmount = Xu.prototype.unmount = function() {
        var e = this._internalRoot;
        if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            Wd(e.current, 2, null, e, null, null),
            er(),
            t[Hi] = null
        }
    }
    ;
    function vr(e) {
        this._internalRoot = e
    }
    vr.prototype.unstable_scheduleHydration = function(e) {
        if (e) {
            var t = gh();
            e = {
                blockedOn: null,
                target: e,
                priority: t
            };
            for (var a = 0; a < $n.length && t !== 0 && t < $n[a].priority; a++)
                ;
            $n.splice(a, 0, e),
            a === 0 && am(e)
        }
    }
    ;
    var lm = i.version;
    if (lm !== "19.2.0")
        throw Error(o(527, lm, "19.2.0"));
    W.findDOMNode = function(e) {
        var t = e._reactInternals;
        if (t === void 0)
            throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","),
            Error(o(268, e)));
        return e = g(t),
        e = e !== null ? y(e) : null,
        e = e === null ? null : e.stateNode,
        e
    }
    ;
    var uy = {
        bundleType: 0,
        version: "19.2.0",
        rendererPackageName: "react-dom",
        currentDispatcherRef: z,
        reconcilerVersion: "19.2.0"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var Er = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!Er.isDisabled && Er.supportsFiber)
            try {
                Bt = Er.inject(uy),
                at = Er
            } catch {}
    }
    return Nl.createRoot = function(e, t) {
        if (!c(e))
            throw Error(o(299));
        var a = !1
          , n = ""
          , r = fg
          , h = gg
          , p = dg;
        return t != null && (t.unstable_strictMode === !0 && (a = !0),
        t.identifierPrefix !== void 0 && (n = t.identifierPrefix),
        t.onUncaughtError !== void 0 && (r = t.onUncaughtError),
        t.onCaughtError !== void 0 && (h = t.onCaughtError),
        t.onRecoverableError !== void 0 && (p = t.onRecoverableError)),
        t = Vd(e, 1, !1, null, null, a, n, null, r, h, p, sm),
        e[Hi] = t.current,
        Su(e),
        new Xu(t)
    }
    ,
    Nl.hydrateRoot = function(e, t, a) {
        if (!c(e))
            throw Error(o(299));
        var n = !1
          , r = ""
          , h = fg
          , p = gg
          , v = dg
          , S = null;
        return a != null && (a.unstable_strictMode === !0 && (n = !0),
        a.identifierPrefix !== void 0 && (r = a.identifierPrefix),
        a.onUncaughtError !== void 0 && (h = a.onUncaughtError),
        a.onCaughtError !== void 0 && (p = a.onCaughtError),
        a.onRecoverableError !== void 0 && (v = a.onRecoverableError),
        a.formState !== void 0 && (S = a.formState)),
        t = Vd(e, 1, !0, t, a ?? null, n, r, S, h, p, v, sm),
        t.context = Xd(null),
        a = t.current,
        n = fa(),
        n = Ur(n),
        r = Ln(n),
        r.callback = null,
        Un(a, r, n),
        a = n,
        t.current.lanes = a,
        qs(t, a),
        Wa(t),
        e[Hi] = t.current,
        Su(e),
        new vr(t)
    }
    ,
    Nl.version = "19.2.0",
    Nl
}
var wm;
function dv() {
    if (wm)
        return eA.exports;
    wm = 1;
    function l() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
            try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)
            } catch (i) {
                console.error(i)
            }
    }
    return l(),
    eA.exports = gv(),
    eA.exports
}
var mv = dv()
  , T = ZA();
const Nr = "/"
  , na = new URLSearchParams(typeof location > "u" ? "" : location.search)
  , kn = ( () => {
    if (typeof window > "u")
        return !1;
    try {
        return window.self !== window.top
    } catch {
        return !0
    }
}
)()
  , pv = l => typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia(l).matches
  , jr = pv("(prefers-reduced-motion: reduce)")
  , ma = na.has("qa")
  , xs = ma && na.get("at") || ""
  , bv = ma && na.get("still") === "1"
  , Ga = ma && na.has("autopilot")
  , yv = ma && na.has("skip")
  , Tp = kn || ma && (!!xs || na.has("done"))
  , vv = /^\/?(assets|gifts|media)\//;
function aa(l, i=Nr) {
    return !l || /^(https?:)?\/\//i.test(l) || /^(data|blob):/i.test(l) || i !== "/" && l.startsWith(i) || l.startsWith("/") && !vv.test(l) ? l : i + l.replace(/^\/+/, "")
}
const Ev = /^(https?:\/\/|\/|gifts\/|assets\/|media\/|blob:|data:image\/)/i;
function Gs(l) {
    return typeof l == "string" && Ev.test(l.trim()) ? l.trim() : ""
}
function Li(l) {
    return !l || /-thumb\.\w+(\?.*)?$/i.test(l) || !/(^|\/)(gifts\/[^?]*\/foto\d+|assets\/demo\/foto-\d+)\.(jpe?g|png|webp)(\?.*)?$/i.test(l) ? l : l.replace(/\.(jpe?g|png|webp)(\?.*)?$/i, "-thumb.$1$2")
}
const Cv = ["book-open", "chime", "chime2", "click-metal", "cloth1", "cloth2", "coins", "confirm", "confirm2", "drop", "error", "latch", "page", "pluck", "question", "rise", "thud", "tick", "ui-back", "ui-select"];
class Bv {
    constructor() {
        V(this, "ctx", null);
        V(this, "master", null);
        V(this, "music", null);
        V(this, "fx", null);
        V(this, "muted", ( () => {
            try {
                return localStorage.getItem("christmasparcel:v1:mute") === "1"
            } catch {
                return !1
            }
        }
        )());
        V(this, "decks", []);
        V(this, "live", 0);
        V(this, "buffers", new Map);
        V(this, "ducks", new Set);
        V(this, "subs", new Set);
        V(this, "current", null);
        V(this, "paused", !1)
    }
    unlock() {
        if (!this.ctx) {
            const i = window.AudioContext || window.webkitAudioContext;
            if (!i)
                return;
            const s = new i;
            this.ctx = s,
            this.master = s.createGain(),
            this.master.gain.value = this.muted ? 0 : 1,
            this.master.connect(s.destination),
            this.music = s.createGain(),
            this.music.gain.value = .9,
            this.music.connect(this.master),
            this.fx = s.createGain(),
            this.fx.gain.value = .55,
            this.fx.connect(this.master);
            for (let o = 0; o < 2; o++) {
                const c = new window.Audio;
                c.crossOrigin = "anonymous",
                c.preload = "auto",
                c.loop = !0,
                c.playsInline = !0;
                let u = null;
                try {
                    const A = s.createMediaElementSource(c);
                    u = s.createGain(),
                    u.gain.value = 0,
                    A.connect(u).connect(this.music)
                } catch {}
                c.addEventListener("play", () => this.emit()),
                c.addEventListener("pause", () => this.emit()),
                this.decks.push({
                    el: c,
                    gain: u,
                    song: null
                })
            }
            Cv.forEach(o => this.load(o)),
            document.addEventListener("visibilitychange", () => {
                var o, c;
                document.hidden ? (o = this.ctx) == null || o.suspend().catch( () => {}
                ) : (c = this.ctx) == null || c.resume().catch( () => {}
                )
            }
            )
        }
        this.ctx.resume().catch( () => {}
        )
    }
    async load(i) {
        if (!(!this.ctx || this.buffers.has(i)))
            try {
                const s = await fetch(aa(`media/sfx/${i}.mp3`))
                  , o = await this.ctx.decodeAudioData(await s.arrayBuffer());
                this.buffers.set(i, o)
            } catch {}
    }
    sfx(i, s=1, o=1) {
        const c = this.ctx
          , u = this.buffers.get(i);
        if (!c || !u || !this.fx)
            return;
        const A = c.createBufferSource();
        A.buffer = u,
        A.playbackRate.value = o;
        const f = c.createGain();
        f.gain.value = s,
        A.connect(f).connect(this.fx),
        A.start()
    }
    struck(i, s, o, c, u) {
        const A = this.ctx;
        if (!A || !this.fx)
            return;
        const f = A.currentTime + Math.max(0, c)
          , d = A.createGain();
        d.gain.value = o,
        d.connect(this.fx);
        for (const [g,y,b] of s) {
            const E = A.createOscillator();
            E.type = "sine",
            E.frequency.value = i * g;
            const C = A.createGain();
            C.gain.setValueAtTime(1e-4, f),
            C.gain.exponentialRampToValueAtTime(y, f + .005),
            C.gain.exponentialRampToValueAtTime(1e-4, f + b),
            E.connect(C).connect(d),
            E.start(f),
            E.stop(f + b + .05)
        }
        if (u > 0) {
            const g = Math.floor(A.sampleRate * .03)
              , y = A.createBuffer(1, g, A.sampleRate)
              , b = y.getChannelData(0);
            for (let w = 0; w < g; w++)
                b[w] = (Math.random() * 2 - 1) * (1 - w / g) ** 3;
            const E = A.createBufferSource();
            E.buffer = y;
            const C = A.createBiquadFilter();
            C.type = "bandpass",
            C.frequency.value = i * 4,
            C.Q.value = 2;
            const k = A.createGain();
            k.gain.value = u,
            E.connect(C).connect(k).connect(d),
            E.start(f)
        }
    }
    bell(i, s=.5, o=0) {
        this.struck(i, [[1, 1, 2.4], [2, .18, 1.1], [3, .42, 1.5], [4.16, .16, .6], [5.43, .1, .4], [6.79, .05, .25]], s, o, .35)
    }
    towerBell(i=.8, s=0) {
        this.struck(196, [[.5, .55, 6.5], [1, .8, 5.5], [1.2, .5, 4.2], [1.5, .3, 3.2], [2, .55, 3.6], [2.5, .18, 2.2], [3, .14, 1.6], [4.2, .08, 1]], i, s, .25)
    }
    play(i, s=1.2) {
        var d;
        if (!this.ctx)
            return;
        const o = this.ctx.currentTime
          , c = this.decks[this.live];
        if (i && ((d = c == null ? void 0 : c.song) == null ? void 0 : d.src) === i.src) {
            this.current = i,
            c.el.paused && !this.paused && c.el.play().catch( () => {}
            ),
            this.emit();
            return
        }
        this.paused = !1;
        const u = c
          , A = i ? 1 - this.live : this.live
          , f = this.decks[A];
        if (u != null && u.song) {
            u.gain && (u.gain.gain.cancelScheduledValues(o),
            u.gain.gain.setValueAtTime(u.gain.gain.value, o),
            u.gain.gain.linearRampToValueAtTime(0, o + s));
            const g = u.el
              , y = u.song;
            setTimeout( () => {
                u.song === y && (g.pause(),
                u.song = null)
            }
            , s * 1e3 + 80)
        }
        this.current = i,
        i && f && (f.song = i,
        f.el.src = aa(i.src),
        f.el.currentTime = 0,
        f.gain ? (f.gain.gain.cancelScheduledValues(o),
        f.gain.gain.setValueAtTime(0, o),
        f.gain.gain.linearRampToValueAtTime(1, o + s)) : f.el.volume = 1,
        f.el.play().catch( () => {}
        ),
        this.live = A),
        this.emit()
    }
    get playing() {
        const i = this.decks[this.live];
        return !!(i != null && i.song) && !i.el.paused
    }
    toggleSong() {
        const i = this.decks[this.live];
        i != null && i.song && (i.el.paused ? (this.paused = !1,
        i.el.play().catch( () => {}
        )) : (this.paused = !0,
        i.el.pause()),
        this.emit())
    }
    duck(i, s) {
        if (i ? this.ducks.add(s) : this.ducks.delete(s),
        !this.ctx || !this.music)
            return;
        const o = this.ctx.currentTime
          , c = this.ducks.has("video") ? 0 : this.ducks.size ? .45 : .9;
        this.music.gain.cancelScheduledValues(o),
        this.music.gain.setValueAtTime(this.music.gain.value, o),
        this.music.gain.linearRampToValueAtTime(c, o + .5)
    }
    setMuted(i, s=!0) {
        if (this.muted = i,
        s)
            try {
                localStorage.setItem("christmasparcel:v1:mute", i ? "1" : "0")
            } catch {}
        if (this.ctx && this.master) {
            const o = this.ctx.currentTime;
            this.master.gain.cancelScheduledValues(o),
            this.master.gain.setValueAtTime(this.master.gain.value, o),
            this.master.gain.linearRampToValueAtTime(i ? 0 : 1, o + .25)
        }
        this.emit()
    }
    subscribe(i) {
        return this.subs.add(i),
        () => {
            this.subs.delete(i)
        }
    }
    emit() {
        this.subs.forEach(i => i())
    }
}
const re = new Bv;
function $A() {
    const [,l] = T.useReducer(i => i + 1, 0);
    return T.useEffect( () => re.subscribe(l), []),
    re
}
const St = l => {
    var i;
    try {
        (i = navigator.vibrate) == null || i.call(navigator, l)
    } catch {}
}
  , kv = 864e5
  , Iv = l => l % 4 === 0 && l % 100 !== 0 || l % 400 === 0
  , Dp = (l, i) => [31, Iv(l) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i - 1];
function io(l) {
    if (typeof l != "string")
        return null;
    const i = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(l.trim());
    if (!i)
        return null;
    const [s,o,c] = [+i[1], +i[2], +i[3]];
    return s < 1900 || s > 2200 || o < 1 || o > 12 || c < 1 || c > Dp(s, o) ? null : {
        y: s,
        m: o,
        d: c
    }
}
const eh = ({y: l, m: i, d: s}) => `${l}-${String(i).padStart(2, "0")}-${String(s).padStart(2, "0")}`
  , wv = l => {
    const i = io(l);
    return i ? eh(i) : ""
}
  , so = (l=new Date) => ({
    y: l.getFullYear(),
    m: l.getMonth() + 1,
    d: l.getDate()
})
  , Mm = ({y: l, m: i, d: s}) => Math.round(Date.UTC(l, i - 1, s) / kv)
  , Gr = (l, i) => Mm(i) - Mm(l);
function Mv(l, i=new Date) {
    const s = io(l);
    return s && Gr(s, so(i)) >= 0 ? eh(s) : ""
}
function Qv(l, i=new Date) {
    const s = io(l);
    if (!s)
        return null;
    const o = so(i)
      , c = Gr(s, o);
    if (c < 0)
        return null;
    let u = o.y - s.y
      , A = o.m - s.m
      , f = o.d - s.d;
    if (f < 0) {
        A -= 1;
        const d = o.m === 1 ? 12 : o.m - 1
          , g = Dp(o.m === 1 ? o.y - 1 : o.y, d);
        f = o.d + g - Math.min(s.d, g)
    }
    return A < 0 && (u -= 1,
    A += 12),
    {
        years: u,
        months: A,
        days: f,
        hours: i.getHours(),
        minutes: i.getMinutes(),
        seconds: i.getSeconds(),
        totalDays: c
    }
}
const xv = (l=new Date) => {
    const i = so(l);
    return Gr({
        y: i.y,
        m: 1,
        d: 1
    }, i) + 1
}
  , Sv = {
    id: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
};
function Ui(l, i) {
    const s = io(l);
    return s ? `${s.d} ${Sv[i][s.m - 1]} ${s.y}` : ""
}
const zv = {
    penerima: "recipient",
    recipient: "recipient",
    panggilan: "nickname",
    nickname: "nickname",
    pengirim: "sender",
    sender: "sender",
    sejak: "since",
    since: "since",
    tahun: "year",
    year: "year"
};
function th(l, i, s) {
    if (!l || l.indexOf("{") < 0)
        return xm(l);
    const o = l.replace(/\{([a-zA-Z]+)\}/g, (c, u) => {
        if (s && u in s)
            return String(s[u]);
        const A = zv[u.toLowerCase()];
        return A ? A === "year" ? String(new Date().getFullYear()) : A === "since" ? Ui(i.since, i.lang) : i[A] : c
    }
    );
    return xm(o)
}
const Tv = /[\u{1FAE0}-\u{1FAFF}][\u{1F3FB}-\u{1F3FF}]?/gu;
let Qm;
function Dv(l) {
    try {
        const i = document.createElement("canvas");
        i.width = i.height = 24;
        const s = i.getContext("2d", {
            willReadFrequently: !0
        });
        if (!s)
            return !0;
        s.textBaseline = "top",
        s.font = '18px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
        s.fillText(l, 0, 0);
        const o = s.getImageData(0, 0, 24, 24).data;
        for (let c = 0; c < o.length; c += 4)
            if (o[c + 3] > 40 && (Math.abs(o[c] - o[c + 1]) > 12 || Math.abs(o[c + 1] - o[c + 2]) > 12))
                return !0;
        return !1
    } catch {
        return !0
    }
}
function xm(l) {
    return typeof document > "u" || !/[\u{1FAE0}-\u{1FAFF}]/u.test(l) ? l : (Qm ?? (Qm = Dv("🫰")),
    Qm ? l : l.replace(Tv, "💕"))
}
const Rv = ["id", "en"]
  , Nv = ["basic", "premium"]
  , jv = ["pasangan", "sahabat", "keluarga", "orangtua", "anak", "rekan", "lainnya"]
  , ah = {
    pasangan: "romantis",
    sahabat: "ceria",
    anak: "ceria",
    keluarga: "hangat",
    lainnya: "hangat",
    orangtua: "sopan",
    rekan: "sopan"
}
  , Na = ["postOffice", "bellTower", "icePond", "stable", "workshop", "bakery", "square"]
  , Rp = ["game1", "game2", "quizBonus"]
  , Gv = ["m", "f"]
  , oi = {
    m: ["m1", "m2", "m3", "m4", "m5", "m6"],
    f: ["f1", "f2", "f3", "f4", "f5", "f6"]
}
  , lo = [...oi.m, ...oi.f]
  , Ls = l => l[0] === "f" ? "f" : "m"
  , fe = {
    recipient: 24,
    nickname: 16,
    castName: 16,
    sender: 32,
    senderSign: 40,
    sinceLabel: 40,
    tag: 60,
    santaLine: 160,
    santaLines: 3,
    stationName: 24,
    albumTitle: 40,
    albumStory: 400,
    albumPlace: 40,
    memoryPhotos: 6,
    quizMin: 3,
    quizMax: 10,
    quizQuestion: 120,
    quizOption: 60,
    quizOptionsMin: 2,
    quizOptionsMax: 4,
    quizFeedback: 120,
    couponTitle: 32,
    couponDesc: 120,
    appreciation: 140,
    appreciations: 12,
    appreciationsMin: 3,
    messageFrom: 24,
    messageText: 140,
    letterGreeting: 60,
    letterBody: 2e3,
    letterSignature: 60,
    caption: 60,
    trackTitle: 60,
    trackArtist: 60,
    endingTitle: 48,
    endingMessage: 280,
    replyText: 120
}
  , HA = {
    basic: {
        photos: 12,
        videos: 1,
        tracks: 3,
        album: 6,
        messages: 0
    },
    premium: {
        photos: 24,
        videos: 3,
        tracks: 7,
        album: 12,
        messages: 12
    }
}
  , Lv = {
    "app.loading": "Santa is setting the table…",
    "app.error": "The gift couldn't be read. Check your connection, then reload the page.",
    "app.noWebgl": "This browser can't show 3D yet. Please open the link in the latest Chrome or Safari.",
    "app.inApp": "For the best experience, open this link in Chrome or Safari.",
    "ritual.kicker": "A Christmas gift for",
    "ritual.from": "from {sender}",
    "ritual.open": "Open your gift",
    "ritual.hint": "or pull the ribbon's end",
    "ritual.sound": "Turn your sound on. There is music.",
    "tag.to": "To",
    "tag.from": "from",
    "title.kicker": "Merry Christmas",
    "welcome.kicker": "Welcome back",
    "welcome.title": "Your little village is still aglow",
    "welcome.go": "Return to the village",
    "hud.progress": "{n} of {total} places visited",
    "cover.title": "Santa's Christmas Parcel",
    "cover.tag": "A parcel from Santa",
    "cover.start": "Begin",
    "cover.hint": "Best enjoyed with the sound on",
    "hud.next": "Next",
    "hud.lit": "places visited",
    "hud.allLit": "The whole village glows",
    "hud.overview": "See the whole village",
    "hud.coupons": "Coupons",
    "hud.locked": "{tempat} is still dark. Visit {berikutnya} first.",
    "hud.galleryLocked": "The gallery opens once the whole village is aglow.",
    "menu.title": "Christmas Village",
    "menu.stocking": "Coupon Stocking",
    "menu.gallery": "Memory Gallery",
    "menu.galleryNote": "opens at the end",
    "menu.restart": "Start over",
    "menu.restartConfirm": "Start over? The village lights go out again, but the coupons you've earned stay yours.",
    "menu.close": "Close",
    "sheet.back": "Back to the village",
    "dialog.santa": "Santa",
    "dialog.skip": "Skip",
    "dialog.next": "Tap to continue",
    "dialog.close": "Tap to close",
    "cast.kicker": "A Christmas journey",
    "cast.title": "Choose Your Character",
    "cast.titleSender": "The Sender's Character",
    "cast.lead": "{teman} is waiting in the village. Which one are you?",
    "cast.leadAlone": "Santa will guide you around the village. Which one are you?",
    "cast.leadSender": "Who is walking with you? Choose a character for {teman}.",
    "cast.you": "You",
    "cast.them": "Sender",
    "cast.men": "Men",
    "cast.women": "Women",
    "cast.look": "Character {n}",
    "cast.go": "That's Me!",
    "cast.goSender": "Choose",
    "menu.cast": "Change character",
    "cast.hello": {
        base: "Hi, {nickname}! I came into the village too, so I can walk around it with you.",
        romantis: "Hi, {nickname}. I came into this little village too. Tonight I want to be with you in every corner of it.",
        ceria: "Hi, {nickname}! I'm coming too. Let's explore the village together!",
        hangat: "Hi, {nickname}. I'm walking with you tonight. It feels like coming home together.",
        sopan: "Hi, {nickname}! I'm joining you around the village. Think of it as a relaxed stroll after work.",
        orangtua: "Merry Christmas. Tonight I'm walking around this little village with you."
    },
    "cast.letsGo": "Let's go, Santa!",
    "cast.done.postOffice": "The first corner is lit. Six more to go, come on!",
    "cast.done.bellTower": "A whole song, and every note was right!",
    "cast.done.icePond": "What a memory you have!",
    "cast.done.stable": "The reindeer are ready to fly!",
    "cast.done.workshop": "All the toys are tidy. You're good at this!",
    "cast.done.bakery": "My cookie's done! Pretty, isn't it?",
    "cast.star.r": "The star is shining!",
    "cast.star.s": {
        base: "Merry Christmas, {nickname}. Thank you for walking all the way here with me.",
        romantis: "Merry Christmas, {nickname}. I'm so glad I got to light up this village with you.",
        ceria: "Yay! Merry Christmas, {nickname}! We did it!",
        orangtua: "Merry Christmas. Thank you for everything, all these years."
    },
    "station.postOffice.name": "Santa's Post Office",
    "station.postOffice.feature": "Memory Album",
    "station.bellTower.name": "The Bell Tower",
    "station.bellTower.feature": "The Singing Bells",
    "station.bellTower.featureNoDate": "The Singing Bells",
    "bt.plaque.title": {
        base: "Since We First Met",
        romantis: "Since Our First Day",
        rekan: "Since We Started Working Together"
    },
    "station.icePond.name": "The Frozen Pond",
    "station.icePond.feature": "Frozen Memories",
    "station.stable.name": "Santa's Reindeer Stable",
    "station.stable.feature": "How Well Do You Know Me?",
    "station.stable.featureTrivia": "Christmas Riddles",
    "station.workshop.name": "Santa's Toy Workshop",
    "station.workshop.feature": "Catch the Gifts",
    "station.bakery.name": "The Gingerbread Bakery",
    "station.bakery.feature": "Decorate a Gingerbread",
    "station.square.name": "Christmas Tree Square",
    "station.square.feature": "Christmas Eve",
    "santa.prolog": {
        base: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. This year I'm carrying a very special delivery for you, from {sender}.", "I've hidden it in seven corners of this little village. Every corner you visit will light up.", "Let's start at the Post Office. Follow me!"],
        romantis: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. This year I'm carrying a very special delivery for you, from someone who loves you dearly: {sender}.", "I've hidden it in seven corners of this little village. Every corner you visit will light up.", "Let's start at the Post Office. Follow me!"],
        sahabat: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. Your friend {sender} asked me to deliver something. They said you'd love it!", "I've hidden it in seven corners of this little village. Every corner you visit will light up.", "Let's start at the Post Office. Follow me!"],
        anak: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. {sender} asked me to bring this gift to a wonderful kid like you!", "I've hidden it in seven corners of this little village. Every corner you visit will light up.", "Let's start at the Post Office. Follow me!"],
        keluarga: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. Your family, {sender}, sent this gift, with their love wrapped up neatly inside.", "I've hidden it in seven corners of this little village. Every corner you visit will light up.", "Let's start at the Post Office. Follow me!"],
        orangtua: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. {sender} sent this gift, so very grateful to have you, {nickname}.", "I've hidden it in seven corners of this little village. Every corner we visit will light up.", "Let's start at the Post Office. Please, come along."],
        rekan: ["Ho ho ho… Merry Christmas Eve, {nickname}!", "I'm Santa. {sender} sent this gift as a thank-you for a year of warm teamwork.", "I've hidden it in seven corners of this little village. Every corner you visit will light up.", "Let's start at the Post Office. Follow me!"]
    },
    "santa.welcomeBack": "Ho ho ho, you're back! The village has been waiting for you.",
    "santa.postOffice": ["This is my Post Office. Every year, thousands of letters arrive here.", "But these postcards are special: {sender} sent every one of them, just for you."],
    "santa.postOffice.done": ["All the postcards have arrived. Look, the Post Office lights are on!", "One corner of the village is alive. On to the Bell Tower."],
    "santa.bellTower": {
        base: ["The little bells in this tower can sing.", "I'll play the tune, you play it back. Line by line, until we have a whole Christmas song.", "Then the big bell rings for the good news: {sender} has known you for quite a while."],
        romantis: ["The little bells in this tower can sing.", "I'll play the tune, you play it back. Line by line, until we have a whole Christmas song.", "Then the big bell rings for the good news: you two have been together for quite a while."],
        orangtua: ["The little bells in this tower can sing.", "I'll play the tune, you play it back. Line by line, until we have a whole Christmas song.", "Then the big bell rings for the good news: {nickname} has loved {sender} for so long."],
        anak: ["The little bells in this tower can sing.", "I'll play the tune, you play it back. Line by line, until we have a whole Christmas song.", "Then the big bell rings for the good news: you've been brightening {sender}'s days for so long."],
        rekan: ["The little bells in this tower can sing.", "I'll play the tune, you play it back. Line by line, until we have a whole Christmas song.", "Then the big bell rings for the good news: you've been working together for quite a while."]
    },
    "santa.bellTower.noDate": ["The little bells in this tower can sing.", "I'll play the tune, you play it back. Line by line, until we have a whole Christmas song.", "Then the big bell rings for a year that's almost done, and for every good day you've lived through."],
    "santa.bellTower.done": ["How lovely! The whole village is singing along.", "The Bell Tower is glowing. Next, the Frozen Pond!"],
    "santa.icePond": ["This pond freezes memories so they are never lost.", "Find the matching cards. Match them all and there's a gift from {sender}!"],
    "santa.icePond.done": ["Wonderful! Every memory has found its match.", "And here is your gift. Keep it in your stocking."],
    "santa.stable": ["This is my reindeer stable. Tonight they pull my sleigh, but their bell collars aren't on yet.", "{sender} left a few questions for you. Every right answer puts a bell collar on one reindeer."],
    "santa.stable.trivia": ["This is my reindeer stable. Tonight they pull my sleigh, but their bell collars aren't on yet.", "I have a few Christmas riddles. Every right answer puts a bell collar on one reindeer."],
    "santa.stable.done": ["Hear their bells! My reindeer are ready to fly tonight.", "This corner is glowing. On to the Toy Workshop."],
    "santa.stable.bonus": "Answer them all correctly and there's a bonus coupon from {sender}!",
    "santa.workshop": ["The Toy Workshop is busier than ever! My sleigh is dropping parcels from the sky.", "Catch the gifts with the sack, but watch out for the coal!"],
    "santa.workshop.done": ["Ho ho ho! You're Santa's best helper this year.", "Here is a gift from {sender}, just for you."],
    "santa.bakery": {
        base: ["Mmm… smell that? This is the Gingerbread Bakery.", "Today you're the decorator. Pick a cutter, bake it, then decorate it.", "Every sweet you press on opens one thing {sender} is thankful for about you."],
        orangtua: ["Mmm… smell that? This is the Gingerbread Bakery.", "Today {nickname} is the decorator. Pick a cutter, bake it, then decorate it.", "Every sweet pressed on opens one thing {sender} is thankful for about {nickname}."]
    },
    "santa.bakery.done": {
        base: ["What a beautiful cookie, and every message on it is about you.", "Just one corner left: the village square."],
        orangtua: ["What a beautiful cookie, and every message on it is about {nickname}.", "Just one corner left: the village square."]
    },
    "santa.square": ["This is the village square. Every corner is glowing, thanks to you.", "But this Christmas tree has no star yet. Will you put it on top, {nickname}?"],
    "santa.star.lit": "Look! The whole village is shining, and my reindeer are celebrating up in the sky.",
    "santa.messages": {
        base: "A few more people sent you their wishes. I hung them all on the tree.",
        rekan: "Your teammates sent their wishes too. I hung them all on the tree."
    },
    "santa.letter": "And the last delivery… a letter from {sender}. Read it slowly.",
    "santa.video": "{sender} kept one more thing for you: memories in a single video.",
    "santa.tamat": "My work tonight is done. Merry Christmas, {nickname}. Ho ho ho!",
    "coupon.kicker": "A gift for you",
    "coupon.revealTitle": "You got a coupon!",
    "coupon.revealNote": "It is kept in your Coupon Stocking. Redeem it whenever you like.",
    "coupon.keep": "Keep it in the stocking",
    "coupon.sheetTitle": "Coupon Stocking",
    "coupon.sheetKicker": "Gifts from the village",
    "coupon.close": "Close the stocking",
    "coupon.slot.game1": "Frozen Pond Coupon",
    "coupon.slot.game2": "Toy Workshop Coupon",
    "coupon.slot.quizBonus": "Bonus Coupon",
    "coupon.unlimited": "never expires",
    "coupon.once": "one-time",
    "coupon.claim": "Redeem now",
    "coupon.claimAgain": "Redeem again",
    "coupon.used": "Redeemed {n}×",
    "coupon.stamp": "Redeemed",
    "coupon.locked": "Still sealed",
    "coupon.lockedFrom": "Earn it at {tempat}.",
    "coupon.lockedBonus": "A bonus for a perfect score at {tempat}.",
    "coupon.waNote": "Tapping Redeem opens WhatsApp with a message for {sender}.",
    "coupon.noWa": "Show this coupon to {sender} in person.",
    "coupon.waMsg": 'Hi {sender}! I would like to redeem my Christmas coupon: "{kupon}" 🎄',
    "menu.sound.on": "Turn sound on",
    "menu.sound.off": "Turn sound off",
    "menu.fullscreen": "Full screen",
    "menu.cancel": "Cancel",
    "menu.restartGo": "Start again",
    "menu.overview": "See the whole village",
    "hud.goTo": "To {tempat}",
    "hud.music.pause": "Pause song",
    "hud.music.play": "Play song",
    "hud.marker.done": "(aglow)",
    "hud.marker.locked": "(still dark)",
    "brand.madeWith": "Made with",
    "brand.by": "by",
    "station.finish": "Done",
    "station.wip": "Santa is still preparing this part.",
    "finale.kicker": "The Square · Christmas Eve",
    "finale.starTitle": "Place the star",
    "finale.starHold": "Hold to place the star",
    "finale.starHoldShort": "Hold to place",
    "finale.starMic": "Blow the snow off the star",
    "finale.starMicHint": "Blow gently into the microphone…",
    "finale.micDenied": "The microphone can't be used. Just hold the button.",
    "finale.readMessages": "Read the wishes on the tree",
    "finale.openLetter": "Open the letter from {sender}",
    "finale.openLetterShort": "Open the letter",
    "finale.tapSeal": "Tap the seal to open it",
    "finale.watchVideo": "Play the memories video",
    "finale.toEnding": "Continue",
    "finale.micListening": "Keep blowing…",
    "finale.messagesTitle": "Wishes on the tree",
    "finale.envelopeKicker": "The last delivery",
    "finale.envelopeTo": "To {recipient}",
    "finale.replay": "Play the video again",
    "card.kicker": "MERRY CHRISTMAS",
    "card.title": "Christmas card",
    "card.file": "christmas-card",
    "card.saving": "Preparing the card…",
    "ending.complete": "Christmas journey complete",
    "ending.stat.places": "Places visited",
    "ending.stat.coupons": "Coupons collected",
    "ending.stat.memories": "Memories",
    "ending.replyShort": "Reply",
    "ending.kicker": "The whole village is aglow",
    "ending.saveCard": "Save Christmas card",
    "ending.stocking": "Coupon Stocking",
    "ending.gallery": "Memory Gallery",
    "ending.reply": "Reply to {sender}",
    "ending.explore": "Explore the village",
    "ending.restart": "Start over",
    "nav.prev": "Previous",
    "nav.next": "Next",
    "nav.skip": "Skip to the end",
    "nav.count": "{i} of {n}",
    "po.intro.kicker": "Santa's mailbag",
    "po.intro.title": "Postcards for you",
    "po.intro.text": "There are {n} postcards from {sender}. Swipe or tap the arrows to read them one by one.",
    "po.intro.open": "Open the mailbag",
    "po.intro.openShort": "Open the bag",
    "po.to": "To",
    "po.from": "From",
    "po.postmark": "SANTA'S POST OFFICE",
    "po.zoom": "Enlarge photo",
    "po.end.kicker": "The last postcard",
    "po.end.title": "Every postcard has arrived",
    "po.end.text": {
        base: "So many beautiful stories are still waiting to be written next year.",
        romantis: "There are still so many empty pages. I want to fill them with you, one day at a time.",
        ceria: "That's only part of it. We'll write the next fun stories together!",
        orangtua: "Every one of these memories is a gift from you, {nickname}. Thank you.",
        rekan: "Thank you for a whole year of good stories. See you next year."
    },
    "po.done": "Done reading",
    "bt.unit.years": "Years",
    "bt.unit.months": "Months",
    "bt.unit.days": "Days",
    "bt.unit.hours": "Hours",
    "bt.unit.minutes": "Minutes",
    "bt.unit.seconds": "Seconds",
    "bt.since": "since {tanggal}",
    "bt.fact.days": "{n} days. That is {n} mornings waking up in the same world.",
    "bt.fact.xmas": "This is Christmas number {n} since that day.",
    "bt.fact.xmasFirst": "This is the first Christmas since that day. May it be the first of many.",
    "bt.fact.next": "Day {m} falls on {tanggal}. Mark the calendar.",
    "bt.year.title": "This Year With You",
    "bt.year.days": "days in {year}",
    "bt.year.fact1": "This Christmas is day {n} of {year}. Every one of those days had a story.",
    "bt.year.fact2": "{d} days until the new year. May all your good wishes cross over with you.",
    "bt.listen": "Listen to Santa…",
    "bt.turn": "Your turn! Play the same notes.",
    "bt.oops": "Oops, a wrong note. Listen once more.",
    "bt.hint": "Follow the shining bell.",
    "bt.good": ["Lovely!", "Spot on!", "Wonderful!", "Beautiful!"],
    "bt.replay": "Hear it again",
    "bt.round": "Line {i} of {n}",
    "bt.song": "The song is complete! Listen to your song.",
    "bt.ringBig": "Ring the big bell",
    "bt.u.year": "{n} year",
    "bt.u.years": "{n} years",
    "bt.u.month": "{n} month",
    "bt.u.months": "{n} months",
    "bt.u.day": "{n} day",
    "bt.u.days": "{n} days",
    "bt.plaque.counting": "and counting",
    "bt.ring": "Ring the bell",
    "bt.rung": "The good news has reached the whole village.",
    "bt.done": "Continue",
    "ip.pairs": "Pairs",
    "ip.moves": "Moves",
    "ip.hint": "Match two identical cards. There is no time limit.",
    "ip.hintMatch": "Every pair you match melts a little ice.",
    "ip.card": "Memory card",
    "ip.cardBack": "Face-down card",
    "ip.win.title": "Every memory found its match!",
    "ip.win.moves": "Done in {n} moves.",
    "ip.win.3": "What a memory!",
    "ip.win.2": "Almost perfect, well done!",
    "ip.win.1": "What matters is that you found them all.",
    "ip.claim": "Claim your gift",
    "ip.again": "Play again",
    "ot.count": "Question {i} of {n}",
    "ot.right": "Right!",
    "ot.wrong": "Hmm, not quite. Try again!",
    "ot.next": "Next question",
    "ot.result": "See the result",
    "ot.end.kicker": "Quiz result",
    "ot.end.level": "Level: {tingkat}",
    "ot.bonus": "Get everything right on the first try and there's a bonus coupon from {sender}. You can try again anytime.",
    "ot.done": "Ready the sleigh",
    "ot.tier": {
        base: ["The Heart That Knows|Perfect! You truly pay attention.", "Knows Me So Well|Almost perfect. Brilliant!", "Knows Me Well|You know a lot; the rest is a story for another time.", "Let's Talk More Often|That's okay. It means there's so much more to share."],
        romantis: ["Soulmate|Perfect! You know me better than I know myself.", "Understands Me Best|Almost perfect. We will learn the rest together.", "More Stories Ahead|It means there are so many memories still to make.", "Let's Get to Know Each Other|Ha, I think we should talk more often."],
        ceria: ["North Pole Best Friend|Perfect! You really know it all.", "Best Teammate|Almost perfect, awesome!", "Pretty Close, But…|A few slipped by. Hang out again soon?", "We Need to Catch Up!|Ha, a sign we should meet more often."],
        sopan: ["Remarkably Attentive|Perfect! Nothing slipped by.", "Very Observant|Almost perfect. Well done!", "Knows Quite a Lot|Most of them were right.", "Still Some Surprises|That is fine, there is plenty more to share."]
    },
    "ot.tier.trivia": ["Christmas Expert|Perfect! A true Christmas expert.", "Christmas Pro|Almost perfect!", "Christmas Fan|You know quite a lot.", "Elf in Training|No worries, now you know."],
    "ws.how": "Slide the sack left and right (or use the arrow keys). Collect {target} points in {detik} seconds!",
    "ws.legend.gift": "Gift +1",
    "ws.legend.star": "Star +3",
    "ws.legend.cane": "Candy cane: +1 life",
    "ws.legend.coal": "Coal: lose a life",
    "ws.start": "Start",
    "ws.score": "Gifts",
    "ws.time": "Time",
    "ws.lives": "Lives",
    "ws.lose.title": "So close!",
    "ws.lose.text": "You scored {n} of {target}. So close! One more try?",
    "ws.relax": "Play in Relaxed Mode",
    "ws.relax.note": "Relaxed Mode: more time and less coal.",
    "ws.retry": "Try again",
    "ws.win.title": "The sack is full!",
    "ws.win.text": "{n} points! Santa has never had a quicker helper.",
    "ws.claim": "Claim your gift",
    "ws.pause.title": "A little break",
    "ws.pause.text": "The game is paused. Carry on when you are ready.",
    "ws.resume": "Continue",
    "ws.lose.lives": "That coal was sneaky!",
    "bk.title": {
        base: "{sender} is thankful for these things about you",
        orangtua: "{sender} is thankful for these things about {nickname}"
    },
    "bk.pick": "Choose your cookie cutter",
    "bk.pickHint": "It goes straight into the oven, then you decorate it.",
    "bk.shape.man": "Gingerbread man",
    "bk.shape.girl": "Gingerbread girl",
    "bk.shape.tree": "Tree",
    "bk.shape.star": "Star",
    "bk.shape.heart": "Heart",
    "bk.shape.bauble": "Bauble",
    "bk.baking": "Baking… smells good, right?",
    "bk.canvas": "The gingerbread on the board",
    "bk.tool.icing": "Icing",
    "bk.tool.candy": "Sweets",
    "bk.undo": "Undo",
    "bk.count": "{n} of {total} messages opened",
    "bk.allRead": "Every message is open. Decorate it any way you like!",
    "bk.hint.icing": "Draw on the cookie with your finger. Icing only sticks to the cookie.",
    "bk.hint.candy": "Pick a sweet, then tap the cookie. Every sweet opens one message.",
    "bk.hint.free": "Add sweets or icing until the cookie is just right.",
    "bk.finish": "Box it up",
    "bk.more": "Keep decorating",
    "bk.last": "Finish the cookie",
    "bk.done.title": "Your gingerbread",
    "bk.done.text": {
        base: "Every decoration on this cookie is one reason to be thankful.",
        romantis: "Every decoration on this cookie is one reason I love you.",
        orangtua: "Every decoration on this cookie is one reason I'm thankful for {nickname}."
    },
    "bk.savePic": "Save the picture",
    "bk.next": "Continue",
    "bk.again": "Decorate a new cookie",
    "bk.file": "gingerbread",
    "candy.gumdrop-red": "Red gumdrop|joy",
    "candy.gumdrop-green": "Green gumdrop|hope",
    "candy.pearl-gold": "Gold pearl|precious",
    "candy.pearl-white": "Sugar pearl|sincerity",
    "candy.peppermint": "Peppermint|fresh every day",
    "candy.cane": "Candy cane|simple sweetness",
    "candy.heart": "Heart|love",
    "candy.star": "Star|a guiding light",
    "candy.holly": "Holly|evergreen",
    "candy.cherry": "Cherry|the best on top",
    "candy.snowflake": "Snowflake|one of a kind",
    "candy.choco": "Chocolate button|warm at heart",
    "default.sinceLabel": {
        base: "Known each other for",
        pasangan: "Together for",
        sahabat: "Friends for",
        orangtua: "Loving me for",
        anak: "Brightening my days for",
        rekan: "Working together for"
    },
    "default.ending.title": "Merry Christmas, {recipient}",
    "default.ending.message": {
        base: "May the peace and joy of Christmas stay in your home all year long.",
        romantis: "Thank you for being the light in every season of mine. Merry Christmas, my love.",
        ceria: "May your Christmas be as fun as you are. Merry Christmas!",
        anak: "You are the most wonderful gift. Merry Christmas, {nickname}!",
        sopan: "May this Christmas bring you peace, and the new year plenty of success.",
        orangtua: "Thank you for a love that never stops. Merry Christmas, {nickname}."
    },
    "default.letter.greeting": {
        base: "Dear {nickname},",
        romantis: "To {nickname}, my love,",
        ceria: "Hey {nickname}!",
        anak: "To my dearest {nickname},",
        sopan: "Dear {nickname},",
        orangtua: "To my beloved {nickname},"
    },
    "default.letter.body": {
        base: ["Merry Christmas. Of all the gifts under the tree, I hope this one feels closest to your heart.", "Thank you for every kindness and every bit of warmth you shared this year. The little things you do often become big things to me.", "May the peace of Christmas be with you, and may the new year bring health, joy and fresh hope."],
        romantis: ["Merry Christmas. This year I wanted to give you something you could open slowly, the way you opened my heart: patiently and warmly.", "Thank you for being the light in my days. Even on the coldest day, you are the reason I come home smiling.", "May this Christmas bring peace to your heart, and may next year give us even more stories to remember together.", "I love you, today and always."],
        ceria: ["Merry Christmas! I asked Santa to deliver this one personally, so you can't say I forgot.", "This year was fun because you were in it: the silly jokes, the long talks, and all the moments that turned ordinary days into great ones.", "May your Christmas be full of laughter, good food and good people. Next year, let's make even better stories!"],
        anak: ["Merry Christmas, sweetheart. Santa brought you this gift because you have been so wonderful this year.", "Every day with you is a gift. Your laughter makes our home feel warm, even on the coldest day.", "Keep growing into someone kind, brave and full of love. I am always proud of you."],
        sopan: ["Merry Christmas. Thank you for the teamwork, the patience and the energy you brought all year.", "We achieved many good things together, and I am grateful to have done it alongside a colleague like you.", "May this Christmas give you a warm rest with the people you love, and may next year bring even more success."],
        orangtua: ["Merry Christmas. This year I wanted to say thank you in a slightly different way.", "Thank you for every prayer, every hug and every sacrifice that so often goes unseen. Everything good in me grew from your love, {nickname}.", "May this Christmas bring you peace, health and joy. I love you, {nickname}, more than I could ever fit in this letter."]
    },
    "default.letter.signature": {
        base: "With love, {sender}",
        romantis: "Warm hugs, {sender}",
        ceria: "Cheers, {sender}",
        anak: "With all my love, {sender}",
        sopan: "Warm regards, {sender}",
        orangtua: "Your child, {sender}"
    },
    "default.appreciation": {
        base: ["Your kindness that never picks and chooses.", "Your warmth that makes everyone feel at home.", "The way you care about the little things.", "Your quiet prayers that hold others up.", "Your smile at every get-together.", "You are always a place to come home to."],
        romantis: ["The way you smile, which always makes my day lighter.", "Your patience when I'm not doing okay.", "Your hugs, which always feel like coming home.", "The way you listen, even to stories that do not matter.", "Your spirit, which makes me want to be better.", "You, just as you are."],
        ceria: ["Your laugh: the loudest and most contagious one I know.", "You're always there, even at the most random hours.", "Your wild ideas that somehow always turn out fun.", "You're honest, even when it stings a little.", "You're my favourite person to talk to.", "You turn ordinary days into adventures."],
        anak: ["Your laughter, which makes our home feel warm.", "Your curiosity that never runs out.", "Your little hugs in the morning.", "Your courage to try new things.", "Your kind heart for everyone.", "You, exactly as you are."],
        sopan: ["Your attention to detail that keeps the work neat.", "Your energy that spreads to the whole team.", "Your willingness to help without being asked.", "The way you stay calm when deadlines get close.", "Your ideas that open new paths.", "Your teamwork that can always be relied on."],
        orangtua: ["The prayers for me that never stop.", "The hugs that always calm me down.", "The sacrifices I so often did not see.", "The advice I only understand now.", "Home cooking like nobody else makes.", "A love that has never had conditions."]
    }
}
  , Uv = {
    "app.loading": "Santa sedang menata meja…",
    "app.error": "Kado belum bisa dibaca. Periksa koneksi, lalu muat ulang halaman.",
    "app.noWebgl": "Browser ini belum bisa menampilkan 3D. Buka lewat Chrome atau Safari terbaru, ya.",
    "app.inApp": "Untuk pengalaman terbaik, buka lewat Chrome atau Safari.",
    "ritual.kicker": "Sebuah kado Natal untuk",
    "ritual.from": "dari {pengirim}",
    "ritual.open": "Buka kadonya",
    "ritual.hint": "atau tarik ujung pitanya",
    "ritual.sound": "Nyalakan suara, ya. Ada musiknya.",
    "tag.to": "Untuk",
    "tag.from": "dari",
    "title.kicker": "Selamat Natal",
    "welcome.kicker": "Selamat datang kembali",
    "welcome.title": "Desa kecilmu masih menyala",
    "welcome.go": "Masuk ke desa",
    "hud.progress": "{n} dari {total} tempat dikunjungi",
    "cover.title": "Santa's Christmas Parcel",
    "cover.tag": "Titipan dari Santa",
    "cover.start": "Mulai",
    "cover.hint": "Nyalakan suara untuk pengalaman terbaik",
    "hud.next": "Berikutnya",
    "hud.lit": "tempat dikunjungi",
    "hud.allLit": "Seluruh desa menyala",
    "hud.overview": "Lihat seluruh desa",
    "hud.coupons": "Kupon",
    "hud.locked": "{tempat} masih gelap. Kunjungi {berikutnya} dulu, ya.",
    "hud.galleryLocked": "Galeri terbuka setelah seluruh desa menyala.",
    "menu.title": "Desa Natal",
    "menu.stocking": "Kaus Kaki Kupon",
    "menu.gallery": "Galeri Kenangan",
    "menu.galleryNote": "terbuka di akhir",
    "menu.restart": "Mulai dari awal",
    "menu.restartConfirm": "Mulai dari awal? Lampu desa padam lagi, tapi kupon yang sudah kamu dapat tetap tersimpan.",
    "menu.close": "Tutup",
    "sheet.back": "Kembali ke desa",
    "dialog.santa": "Santa",
    "dialog.skip": "Lewati",
    "dialog.next": "Ketuk untuk lanjut",
    "dialog.close": "Ketuk untuk menutup",
    "cast.kicker": "Perjalanan Natal",
    "cast.title": {
        base: "Pilih Tokohmu",
        orangtua: "Pilih Tokoh"
    },
    "cast.titleSender": "Tokoh Pengirim",
    "cast.lead": {
        base: "{teman} sudah menunggu di desa. Kamu yang mana?",
        orangtua: "{teman} sudah menunggu di desa. Pilih tokoh yang paling mirip."
    },
    "cast.leadAlone": {
        base: "Santa akan memandumu keliling desa. Kamu yang mana?",
        orangtua: "Santa akan memandu keliling desa. Pilih tokoh yang paling mirip."
    },
    "cast.leadSender": "Siapa yang ikut menemani? Pilih tokoh untuk {teman}.",
    "cast.you": "Kamu",
    "cast.them": "Pengirim",
    "cast.men": "Laki-laki",
    "cast.women": "Perempuan",
    "cast.look": "Tokoh {n}",
    "cast.go": "Ini Aku!",
    "cast.goSender": "Pilih",
    "menu.cast": "Ganti tokoh",
    "cast.hello": {
        base: "Hai, {panggilan}! Aku ikut masuk ke desa ini, supaya bisa menemanimu berkeliling.",
        romantis: "Hai, {panggilan}. Aku ikut masuk ke desa kecil ini. Malam ini aku mau menemanimu di setiap sudutnya.",
        ceria: "Hai, {panggilan}! Aku ikut juga, dong. Ayo kita jelajahi desanya bareng!",
        hangat: "Hai, {panggilan}. Malam ini aku ikut menemanimu. Rasanya seperti pulang bersama.",
        sopan: "Hai, {panggilan}! Aku ikut menemanimu keliling desa. Anggap saja jalan-jalan santai sepulang kerja.",
        orangtua: "Selamat Natal. Malam ini aku ikut menemani berkeliling desa kecil ini."
    },
    "cast.letsGo": "Ayo, Santa!",
    "cast.done.postOffice": "Sudut pertama menyala. Masih ada enam lagi, ayo!",
    "cast.done.bellTower": "Satu lagu utuh, dan semua nadanya pas!",
    "cast.done.icePond": {
        base: "Ingatanmu tajam juga, ya!",
        orangtua: "Ingatannya tajam sekali!"
    },
    "cast.done.stable": "Rusa-rusanya sudah siap terbang!",
    "cast.done.workshop": {
        base: "Mainannya rapi semua. Kamu jago!",
        orangtua: "Mainannya rapi semua. Hebat!"
    },
    "cast.done.bakery": "Kuenya jadi! Cantik, kan?",
    "cast.star.r": "Bintangnya menyala!",
    "cast.star.s": {
        base: "Selamat Natal, {panggilan}. Terima kasih sudah berjalan sampai sini bersamaku.",
        romantis: "Selamat Natal, {panggilan}. Aku senang sekali bisa menyalakan desa ini bersamamu.",
        ceria: "Yeay! Selamat Natal, {panggilan}! Kita berhasil!",
        orangtua: "Selamat Natal. Terima kasih untuk semuanya, selama ini."
    },
    "station.postOffice.name": "Kantor Pos Santa",
    "station.postOffice.feature": "Album Kenangan",
    "station.bellTower.name": "Menara Lonceng",
    "station.bellTower.feature": "Lonceng Bernyanyi",
    "station.bellTower.featureNoDate": "Lonceng Bernyanyi",
    "bt.plaque.title": {
        base: "Sejak Pertama Kenal",
        romantis: "Sejak Hari Pertama Kita",
        rekan: "Sejak Bekerja Bersama"
    },
    "station.icePond.name": "Kolam Es",
    "station.icePond.feature": "Kenangan Beku",
    "station.stable.name": "Kandang Rusa Santa",
    "station.stable.feature": "Seberapa Kenal Kamu?",
    "station.stable.featureTrivia": "Teka-teki Natal",
    "station.workshop.name": "Bengkel Mainan Santa",
    "station.workshop.feature": "Tangkap Kado",
    "station.bakery.name": "Toko Roti Jahe",
    "station.bakery.feature": "Hias Kue Jahe",
    "station.square.name": "Alun-alun Pohon Natal",
    "station.square.feature": "Malam Natal",
    "santa.prolog": {
        base: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. Tahun ini ada titipan istimewa untukmu dari {pengirim}.", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang kamu kunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Ikuti aku!"],
        romantis: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. Tahun ini ada titipan istimewa untukmu, dari seseorang yang sangat menyayangimu: {pengirim}.", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang kamu kunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Ikuti aku!"],
        sahabat: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. Sahabatmu, {pengirim}, menitipkan sesuatu untukmu. Katanya kamu pasti heboh!", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang kamu kunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Ikuti aku!"],
        anak: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. {pengirim} menitipkan kado ini untuk anak hebat sepertimu!", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang kamu kunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Ikuti aku!"],
        keluarga: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. Keluargamu, {pengirim}, menitipkan kado ini dengan rindu yang dibungkus rapi.", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang kamu kunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Ikuti aku!"],
        orangtua: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. {pengirim} menitipkan kado ini, dengan rasa syukur yang besar karena memiliki {panggilan}.", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang dikunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Mari ikut aku."],
        rekan: ["Ho ho ho… Selamat malam Natal, {panggilan}!", "Aku Santa. {pengirim} menitipkan kado ini sebagai terima kasih atas kerja sama yang hangat sepanjang tahun.", "Isinya kusebar di tujuh sudut desa kecil ini. Setiap sudut yang kamu kunjungi akan menyala.", "Kita mulai dari Kantor Pos, ya. Ikuti aku!"]
    },
    "santa.welcomeBack": "Ho ho ho, kamu kembali! Desanya sudah menunggumu.",
    "santa.postOffice": ["Ini Kantor Pos-ku. Setiap tahun, ribuan surat sampai di sini.", "Tapi kartu pos yang ini istimewa: semuanya dititipkan {pengirim}, khusus untukmu."],
    "santa.postOffice.done": ["Semua kartu posnya sudah sampai. Lihat, lampu Kantor Pos menyala!", "Satu sudut desa sudah hidup. Ayo ke Menara Lonceng."],
    "santa.bellTower": {
        base: ["Lonceng-lonceng kecil di menara ini bisa bernyanyi.", "Aku mainkan nadanya, kamu ulangi. Bait demi bait, sampai satu lagu Natal utuh.", "Setelah itu lonceng besar berdentang untuk kabar gembira: sudah sekian lama {pengirim} mengenalmu."],
        romantis: ["Lonceng-lonceng kecil di menara ini bisa bernyanyi.", "Aku mainkan nadanya, kamu ulangi. Bait demi bait, sampai satu lagu Natal utuh.", "Setelah itu lonceng besar berdentang untuk kabar gembira: sudah sekian lama kalian berdua bersama."],
        orangtua: ["Lonceng-lonceng kecil di menara ini bisa bernyanyi.", "Aku mainkan nadanya, kamu ulangi. Bait demi bait, sampai satu lagu Natal utuh.", "Setelah itu lonceng besar berdentang untuk kabar gembira: sudah sekian lama {panggilan} menyayangi {pengirim}."],
        anak: ["Lonceng-lonceng kecil di menara ini bisa bernyanyi.", "Aku mainkan nadanya, kamu ulangi. Bait demi bait, sampai satu lagu Natal utuh.", "Setelah itu lonceng besar berdentang untuk kabar gembira: sudah sekian lama kamu membuat hari-hari {pengirim} cerah."],
        rekan: ["Lonceng-lonceng kecil di menara ini bisa bernyanyi.", "Aku mainkan nadanya, kamu ulangi. Bait demi bait, sampai satu lagu Natal utuh.", "Setelah itu lonceng besar berdentang untuk kabar gembira: sudah sekian lama kalian bekerja bersama."]
    },
    "santa.bellTower.noDate": ["Lonceng-lonceng kecil di menara ini bisa bernyanyi.", "Aku mainkan nadanya, kamu ulangi. Bait demi bait, sampai satu lagu Natal utuh.", "Setelah itu lonceng besar berdentang untuk tahun yang hampir selesai, dan untuk semua hari baik yang sudah kamu lewati."],
    "santa.bellTower.done": ["Merdu sekali! Seluruh desa ikut bernyanyi.", "Menara Lonceng menyala. Berikutnya, Kolam Es!"],
    "santa.icePond": ["Kolam ini membekukan kenangan supaya tidak pernah hilang.", "Temukan pasangan kartu yang sama. Kalau semuanya cocok, ada hadiah dari {pengirim}!"],
    "santa.icePond.done": ["Hebat! Semua kenangan sudah bertemu pasangannya.", "Dan ini hadiahnya. Simpan di kaus kakimu, ya."],
    "santa.stable": ["Ini kandang rusa-rusaku. Malam ini mereka menarik keretaku, tapi kalung loncengnya belum terpasang.", "{pengirim} menitipkan beberapa pertanyaan. Setiap jawaban benar memasang kalung lonceng pada satu rusa."],
    "santa.stable.trivia": ["Ini kandang rusa-rusaku. Malam ini mereka menarik keretaku, tapi kalung loncengnya belum terpasang.", "Aku punya beberapa teka-teki Natal. Setiap jawaban benar memasang kalung lonceng pada satu rusa."],
    "santa.stable.done": ["Dengar lonceng mereka! Rusa-rusaku siap terbang malam ini.", "Sudut ini menyala. Ayo ke Bengkel Mainan."],
    "santa.stable.bonus": "Jawab semuanya dengan benar, ada kupon bonus dari {pengirim}!",
    "santa.workshop": ["Bengkel Mainan sedang sibuk sekali! Kereta kadoku menjatuhkan bingkisan dari langit.", "Tangkap kadonya dengan karung, tapi hati-hati dengan arang, ya!"],
    "santa.workshop.done": ["Ho ho ho! Kamu pembantu Santa terbaik tahun ini.", "Ini hadiah dari {pengirim} untukmu."],
    "santa.bakery": {
        base: ["Hmm… cium aromanya? Ini Toko Roti Jahe.", "Hari ini kamu juru hiasnya. Pilih cetakan, panggang, lalu hias kuenya.", "Setiap hiasan yang kamu tempel membuka satu hal yang disyukuri {pengirim} tentang kamu."],
        orangtua: ["Hmm… cium aromanya? Ini Toko Roti Jahe.", "Hari ini {panggilan} juru hiasnya. Pilih cetakan, panggang, lalu hias kuenya.", "Setiap hiasan yang ditempel membuka satu hal yang disyukuri {pengirim} tentang {panggilan}."]
    },
    "santa.bakery.done": {
        base: ["Kuenya cantik sekali, dan semua pesannya tentang kamu.", "Tinggal satu sudut lagi: alun-alun desa."],
        orangtua: ["Kuenya cantik sekali, dan semua pesannya tentang {panggilan}.", "Tinggal satu sudut lagi: alun-alun desa."]
    },
    "santa.square": ["Inilah alun-alun desa. Semua sudut sudah menyala, berkat kamu.", "Tapi pohon Natal ini belum punya bintang. Maukah kamu memasangnya, {panggilan}?"],
    "santa.star.lit": "Lihat! Seluruh desa bersinar, dan rusa-rusaku ikut merayakannya di langit.",
    "santa.messages": {
        base: "Beberapa orang juga menitipkan ucapan untukmu. Kugantung semuanya di pohon.",
        rekan: "Teman-temanmu juga menitipkan ucapan. Kugantung semuanya di pohon."
    },
    "santa.letter": "Dan titipan terakhir… surat dari {pengirim}. Bacalah pelan-pelan.",
    "santa.video": "Satu lagi. {pengirim} menyimpan kenangan dalam satu video.",
    "santa.tamat": "Tugasku malam ini selesai. Selamat Natal, {panggilan}. Ho ho ho!",
    "coupon.kicker": "Hadiah untukmu",
    "coupon.revealTitle": "Kamu dapat kupon!",
    "coupon.revealNote": "Kupon ini tersimpan di Kaus Kaki Kupon. Klaim kapan saja kamu mau.",
    "coupon.keep": "Simpan di kaus kaki",
    "coupon.sheetTitle": "Kaus Kaki Kupon",
    "coupon.sheetKicker": "Hadiah dari desa",
    "coupon.close": "Tutup kaus kaki",
    "coupon.slot.game1": "Kupon Kolam Es",
    "coupon.slot.game2": "Kupon Bengkel Mainan",
    "coupon.slot.quizBonus": "Kupon Bonus",
    "coupon.unlimited": "berlaku selamanya",
    "coupon.once": "sekali pakai",
    "coupon.claim": "Klaim sekarang",
    "coupon.claimAgain": "Klaim lagi",
    "coupon.used": "Sudah diklaim {n}×",
    "coupon.stamp": "Diklaim",
    "coupon.locked": "Masih tersegel",
    "coupon.lockedFrom": "Dapatkan di {tempat}.",
    "coupon.lockedBonus": "Hadiah bonus untuk kuis dengan nilai sempurna di {tempat}.",
    "coupon.waNote": "Menekan Klaim akan membuka WhatsApp dengan pesan untuk {pengirim}.",
    "coupon.noWa": "Tunjukkan kupon ini langsung ke {pengirim}, ya.",
    "coupon.waMsg": 'Hai {pengirim}! Aku mau klaim kupon Natal: "{kupon}" 🎄',
    "menu.sound.on": "Nyalakan suara",
    "menu.sound.off": "Matikan suara",
    "menu.fullscreen": "Layar penuh",
    "menu.cancel": "Batal",
    "menu.restartGo": "Mulai lagi",
    "menu.overview": "Lihat seluruh desa",
    "hud.goTo": "Ke {tempat}",
    "hud.music.pause": "Jeda lagu",
    "hud.music.play": "Putar lagu",
    "hud.marker.done": "(sudah menyala)",
    "hud.marker.locked": "(masih gelap)",
    "brand.madeWith": "Dibuat dengan",
    "brand.by": "oleh",
    "station.finish": "Selesai",
    "station.wip": "Bagian ini sedang disiapkan Santa.",
    "finale.kicker": "Alun-alun · Malam Natal",
    "finale.starTitle": "Pasang bintangnya",
    "finale.starHold": "Tahan untuk memasang bintang",
    "finale.starHoldShort": "Tahan untuk memasang",
    "finale.starMic": "Tiup salju dari bintang",
    "finale.starMicHint": "Tiup pelan ke mikrofon…",
    "finale.micDenied": "Mikrofon tidak bisa dipakai. Tahan tombolnya saja, ya.",
    "finale.readMessages": "Baca ucapan di pohon",
    "finale.openLetter": "Buka surat dari {pengirim}",
    "finale.openLetterShort": "Buka suratnya",
    "finale.tapSeal": "Ketuk segelnya untuk membuka",
    "finale.watchVideo": "Putar video kenangan",
    "finale.toEnding": "Lanjut",
    "finale.micListening": "Tiup terus…",
    "finale.messagesTitle": "Ucapan di pohon",
    "finale.envelopeKicker": "Titipan terakhir",
    "finale.envelopeTo": "Untuk {penerima}",
    "finale.replay": "Putar ulang videonya",
    "card.kicker": "SELAMAT NATAL",
    "card.title": "Kartu Natal",
    "card.file": "kartu-natal",
    "card.saving": "Menyiapkan kartu…",
    "ending.complete": "Perjalanan Natal selesai",
    "ending.stat.places": "Tempat dikunjungi",
    "ending.stat.coupons": "Kupon terkumpul",
    "ending.stat.memories": "Kenangan",
    "ending.replyShort": "Balas",
    "ending.kicker": "Seluruh desa sudah menyala",
    "ending.saveCard": "Simpan kartu Natal",
    "ending.stocking": "Kaus Kaki Kupon",
    "ending.gallery": "Galeri Kenangan",
    "ending.reply": "Balas ke {pengirim}",
    "ending.explore": "Jelajahi desa lagi",
    "ending.restart": "Mulai dari awal",
    "nav.prev": "Sebelumnya",
    "nav.next": "Berikutnya",
    "nav.skip": "Lewati ke akhir",
    "nav.count": "{i} dari {n}",
    "po.intro.kicker": "Kantong surat Santa",
    "po.intro.title": "Kartu pos untukmu",
    "po.intro.text": "Ada {n} kartu pos dari {pengirim}. Geser atau ketuk panah untuk membaca satu per satu.",
    "po.intro.open": "Buka kantong surat",
    "po.intro.openShort": "Buka kantongnya",
    "po.to": "Untuk",
    "po.from": "Dari",
    "po.postmark": "KANTOR POS SANTA",
    "po.zoom": "Perbesar foto",
    "po.end.kicker": "Kartu pos terakhir",
    "po.end.title": "Semua kartu pos sudah sampai",
    "po.end.text": {
        base: "Masih banyak cerita indah yang menunggu ditulis tahun depan.",
        romantis: "Masih banyak halaman kosong. Aku mau mengisinya bersamamu, satu hari demi satu hari.",
        ceria: "Ini baru sebagian. Cerita seru berikutnya kita tulis bareng, ya!",
        orangtua: "Setiap kenangan ini adalah hadiah dari {panggilan}. Terima kasih.",
        rekan: "Terima kasih untuk setahun penuh cerita baik. Sampai jumpa di tahun berikutnya."
    },
    "po.done": "Selesai membaca",
    "bt.unit.years": "Tahun",
    "bt.unit.months": "Bulan",
    "bt.unit.days": "Hari",
    "bt.unit.hours": "Jam",
    "bt.unit.minutes": "Menit",
    "bt.unit.seconds": "Detik",
    "bt.since": "sejak {tanggal}",
    "bt.fact.days": "{n} hari. Artinya {n} kali kita bangun di dunia yang sama.",
    "bt.fact.xmas": "Natal ini adalah Natal ke-{n} sejak hari itu.",
    "bt.fact.xmasFirst": "Ini Natal pertama sejak hari itu. Semoga jadi yang pertama dari banyak Natal.",
    "bt.fact.next": "Hari ke-{m} jatuh pada {tanggal}. Tandai kalendernya, ya.",
    "bt.year.title": "Tahun Ini Bersamamu",
    "bt.year.days": "hari di tahun {tahun}",
    "bt.year.fact1": "Natal ini adalah hari ke-{n} di tahun {tahun}. Setiap harinya punya cerita.",
    "bt.year.fact2": "{d} hari lagi menuju tahun baru. Semoga semua harapan baikmu ikut menyeberang.",
    "bt.listen": "Dengarkan Santa…",
    "bt.turn": "Giliranmu! Mainkan nada yang sama.",
    "bt.oops": "Ups, nadanya meleset. Dengarkan sekali lagi.",
    "bt.hint": "Ikuti lonceng yang berkilau.",
    "bt.good": ["Merdu!", "Pas sekali!", "Hebat!", "Indah sekali!"],
    "bt.replay": "Dengar lagi",
    "bt.round": "Bait {i} dari {n}",
    "bt.song": "Lagunya lengkap! Dengarkan lagu kalian.",
    "bt.ringBig": "Bunyikan lonceng besar",
    "bt.u.year": "{n} tahun",
    "bt.u.years": "{n} tahun",
    "bt.u.month": "{n} bulan",
    "bt.u.months": "{n} bulan",
    "bt.u.day": "{n} hari",
    "bt.u.days": "{n} hari",
    "bt.plaque.counting": "dan terus bertambah",
    "bt.ring": "Bunyikan lonceng",
    "bt.rung": "Kabar gembiranya sudah sampai ke seluruh desa.",
    "bt.done": "Lanjut",
    "ip.pairs": "Pasangan",
    "ip.moves": "Langkah",
    "ip.hint": "Cocokkan dua kartu yang sama. Tidak ada batas waktu.",
    "ip.hintMatch": "Setiap pasangan yang cocok mencairkan sedikit es.",
    "ip.card": "Kartu kenangan",
    "ip.cardBack": "Kartu tertutup",
    "ip.win.title": "Semua kenangan bertemu pasangannya!",
    "ip.win.moves": "Selesai dalam {n} langkah.",
    "ip.win.3": "Ingatanmu luar biasa!",
    "ip.win.2": "Hampir sempurna, hebat!",
    "ip.win.1": "Yang penting semuanya ketemu.",
    "ip.claim": "Ambil hadiahnya",
    "ip.again": "Main lagi",
    "ot.count": "Pertanyaan {i} dari {n}",
    "ot.right": "Betul!",
    "ot.wrong": "Hmm, belum tepat. Coba lagi!",
    "ot.next": "Pertanyaan berikutnya",
    "ot.result": "Lihat hasil",
    "ot.end.kicker": "Hasil kuis",
    "ot.end.level": "Tingkat: {tingkat}",
    "ot.bonus": "Kalau semuanya benar di tebakan pertama, ada kupon bonus dari {pengirim}. Kamu bisa coba lagi kapan saja.",
    "ot.done": "Siapkan keretanya",
    "ot.tier": {
        base: ["Hati yang Paling Paham|Sempurna! Kamu benar-benar memperhatikan.", "Sangat Mengenal|Hampir sempurna. Hebat!", "Kenal Baik|Banyak yang kamu tahu, sisanya cerita untuk lain kali.", "Ayo Lebih Sering Bercerita|Tidak apa-apa. Berarti masih banyak yang bisa diceritakan."],
        romantis: ["Belahan Jiwa|Sempurna! Kamu kenal aku lebih dari aku kenal diriku sendiri.", "Paling Mengerti Aku|Hampir sempurna. Sisanya kita pelajari bersama, ya.", "Masih Banyak Cerita untuk Kita|Berarti masih banyak kenangan yang bisa kita buat.", "Ayo Kenalan Lebih Dalam|Hehe, sepertinya kita harus lebih sering mengobrol."],
        ceria: ["Sahabat Sejati Kutub Utara|Sempurna! Kamu memang paling tahu.", "Teman Paling Kompak|Hampir sempurna, keren!", "Lumayan Kenal, Tapi…|Masih ada yang terlewat. Nongkrong lagi, yuk!", "Kita Perlu Ngobrol Lagi!|Hehe, ini tanda kita harus lebih sering ketemu."],
        sopan: ["Luar Biasa Teliti|Sempurna! Tidak ada yang terlewat.", "Sangat Memperhatikan|Hampir sempurna. Hebat!", "Cukup Mengenal|Sebagian besar tepat.", "Masih Ada Kejutan|Tidak apa-apa, masih banyak yang bisa diceritakan."]
    },
    "ot.tier.trivia": ["Ahli Natal|Sempurna! Kamu pakar Natal sejati.", "Pakar Natal|Hampir sempurna!", "Penggemar Natal|Lumayan banyak yang kamu tahu.", "Peri Pemula|Tidak apa-apa, sekarang kamu jadi tahu."],
    "ws.how": "Geser karung ke kiri dan kanan (atau pakai panah). Kumpulkan {target} poin dalam {detik} detik!",
    "ws.legend.gift": "Kado +1",
    "ws.legend.star": "Bintang +3",
    "ws.legend.cane": "Tongkat permen: nyawa +1",
    "ws.legend.coal": "Arang: nyawa berkurang",
    "ws.start": "Mulai",
    "ws.score": "Kado",
    "ws.time": "Waktu",
    "ws.lives": "Nyawa",
    "ws.lose.title": "Hampir!",
    "ws.lose.text": "Poinmu {n} dari {target}. Sedikit lagi! Coba sekali lagi?",
    "ws.relax": "Main Mode Santai",
    "ws.relax.note": "Mode Santai: waktu lebih lama dan arang lebih jarang.",
    "ws.retry": "Coba lagi",
    "ws.win.title": "Karungnya penuh!",
    "ws.win.text": "{n} poin! Kamu pembantu Santa paling cekatan.",
    "ws.claim": "Ambil hadiahnya",
    "ws.pause.title": "Istirahat sebentar",
    "ws.pause.text": "Permainannya dijeda dulu. Lanjut kalau sudah siap, ya.",
    "ws.resume": "Lanjut",
    "ws.lose.lives": "Arangnya nakal sekali!",
    "bk.title": {
        base: "Hal-hal yang disyukuri {pengirim} tentang kamu",
        orangtua: "Hal-hal yang disyukuri {pengirim} tentang {panggilan}"
    },
    "bk.pick": "Pilih cetakan kuemu",
    "bk.pickHint": "Kuenya langsung dipanggang, lalu kamu yang menghiasnya.",
    "bk.shape.man": "Orang jahe",
    "bk.shape.girl": "Gadis jahe",
    "bk.shape.tree": "Pohon",
    "bk.shape.star": "Bintang",
    "bk.shape.heart": "Hati",
    "bk.shape.bauble": "Bola hias",
    "bk.baking": "Sedang dipanggang… harum, ya?",
    "bk.canvas": "Kue jahe di atas papan",
    "bk.tool.icing": "Icing",
    "bk.tool.candy": "Hiasan",
    "bk.undo": "Batal",
    "bk.count": "{n} dari {total} pesan terbuka",
    "bk.allRead": "Semua pesan sudah terbuka. Hias sesukamu!",
    "bk.hint.icing": "Gambar dengan jari di atas kue. Icing hanya menempel di kue.",
    "bk.hint.candy": "Pilih hiasan, lalu ketuk kuenya. Setiap hiasan membuka satu pesan.",
    "bk.hint.free": "Tambah hiasan atau icing sampai kuenya sempurna.",
    "bk.finish": "Kemas kuenya",
    "bk.more": "Lanjut menghias",
    "bk.last": "Selesaikan kuenya",
    "bk.done.title": "Kue jahe buatanmu",
    "bk.done.text": {
        base: "Setiap hiasan di kue ini adalah satu alasan untuk bersyukur.",
        romantis: "Setiap hiasan di kue ini adalah satu alasan aku sayang kamu.",
        orangtua: "Setiap hiasan di kue ini adalah satu alasan aku bersyukur punya {panggilan}."
    },
    "bk.savePic": "Simpan gambar",
    "bk.next": "Lanjut",
    "bk.again": "Hias kue baru",
    "bk.file": "kue-jahe",
    "candy.gumdrop-red": "Permen jeli merah|keceriaan",
    "candy.gumdrop-green": "Permen jeli hijau|harapan",
    "candy.pearl-gold": "Mutiara emas|berharga",
    "candy.pearl-white": "Mutiara gula|ketulusan",
    "candy.peppermint": "Permen mint|segar setiap hari",
    "candy.cane": "Tongkat permen|manis yang sederhana",
    "candy.heart": "Hati|kasih",
    "candy.star": "Bintang|penunjuk arah",
    "candy.holly": "Holly|selalu hijau",
    "candy.cherry": "Ceri|yang terbaik di atas",
    "candy.snowflake": "Kepingan salju|satu-satunya",
    "candy.choco": "Kancing cokelat|hangat di hati",
    "default.sinceLabel": {
        base: "Sudah saling mengenal selama",
        pasangan: "Sudah bersama selama",
        sahabat: "Sudah bersahabat selama",
        orangtua: "Sudah menyayangiku selama",
        anak: "Sudah membuat hariku cerah selama",
        rekan: "Sudah bekerja bersama selama"
    },
    "default.ending.title": "Selamat Natal, {penerima}",
    "default.ending.message": {
        base: "Semoga damai dan sukacita Natal tinggal di rumahmu sepanjang tahun.",
        romantis: "Terima kasih sudah menjadi terang di setiap musimku. Selamat Natal, sayang.",
        ceria: "Semoga Natalmu seseru kamu. Selamat Natal!",
        anak: "Kamu adalah kado terindah. Selamat Natal, {panggilan}!",
        sopan: "Semoga Natal ini membawa damai, dan tahun depan penuh keberhasilan.",
        orangtua: "Terima kasih untuk kasih yang tidak pernah berhenti. Selamat Natal, {panggilan}."
    },
    "default.letter.greeting": {
        base: "Untuk {panggilan} yang terkasih,",
        romantis: "Untuk {panggilan}, sayangku,",
        ceria: "Hai {panggilan}!",
        anak: "Untuk {panggilan} tersayang,",
        sopan: "Untuk {panggilan},",
        orangtua: "Untuk {panggilan} tercinta,"
    },
    "default.letter.body": {
        base: ["Selamat Natal. Di antara semua kado di bawah pohon, aku harap yang satu ini terasa paling dekat di hati.", "Terima kasih untuk setiap kebaikan dan kehangatan yang kamu bagikan sepanjang tahun ini. Hal-hal kecil darimu sering menjadi hal besar bagiku.", "Semoga damai Natal menyertaimu, dan tahun yang baru membawa kesehatan, sukacita, dan harapan yang baru."],
        romantis: ["Selamat Natal. Tahun ini aku ingin memberimu sesuatu yang bisa kamu buka pelan-pelan, seperti caramu membuka hatiku: dengan sabar dan hangat.", "Terima kasih sudah menjadi terang di hari-hariku. Di hari yang paling dingin sekalipun, kamu selalu jadi alasanku pulang dengan senyum.", "Semoga Natal ini membawa damai di hatimu, dan tahun depan memberi kita lebih banyak cerita untuk dikenang bersama.", "Aku sayang kamu, hari ini dan seterusnya."],
        ceria: ["Selamat Natal! Kado ini sengaja kutitipkan ke Santa, biar sampainya pas dan kamu nggak bisa bilang aku lupa.", "Tahun ini seru karena ada kamu: tawa yang receh, cerita yang panjang, dan semua momen yang bikin hari biasa jadi luar biasa.", "Semoga Natalmu penuh tawa, makanan enak, dan orang-orang baik. Tahun depan, kita bikin cerita yang lebih seru lagi!"],
        anak: ["Selamat Natal, Nak. Santa membawakan kado ini karena kamu sudah melewati tahun ini dengan begitu hebat.", "Setiap hari bersamamu adalah hadiah. Tawamu membuat rumah terasa hangat, bahkan di hari yang paling dingin.", "Teruslah tumbuh menjadi anak yang baik, berani, dan penuh kasih. Aku selalu bangga padamu."],
        sopan: ["Selamat Natal. Terima kasih atas kerja sama, kesabaran, dan semangat yang kamu bawa sepanjang tahun ini.", "Banyak hal baik yang kita capai bersama, dan aku bersyukur bisa melewatinya dengan rekan sepertimu.", "Semoga Natal ini memberi waktu istirahat yang hangat bersama orang-orang tersayang, dan tahun depan membawa lebih banyak keberhasilan."],
        orangtua: ["Selamat Natal. Tahun ini aku ingin mengucapkan terima kasih dengan cara yang sedikit berbeda.", "Terima kasih untuk setiap doa, setiap pelukan, dan setiap pengorbanan yang sering tidak terlihat. Semua kebaikan dalam diriku tumbuh dari kasih {panggilan}.", "Semoga Natal ini membawa damai, kesehatan, dan sukacita untuk {panggilan}. Aku sayang {panggilan}, lebih dari yang bisa kutulis di surat ini."]
    },
    "default.letter.signature": {
        base: "Dengan kasih, {pengirim}",
        romantis: "Peluk hangat, {pengirim}",
        ceria: "Salam hangat, {pengirim}",
        anak: "Dengan sayang, {pengirim}",
        sopan: "Salam hangat, {pengirim}",
        orangtua: "Anakmu, {pengirim}"
    },
    "default.appreciation": {
        base: ["Kebaikanmu yang tidak pernah pilih-pilih.", "Kehangatanmu yang membuat semua orang betah.", "Caramu peduli pada hal-hal kecil.", "Doa-doamu yang diam-diam menguatkan.", "Senyummu di setiap kumpul bersama.", "Kamu selalu jadi tempat pulang."],
        romantis: ["Caramu tersenyum yang selalu membuat hariku lebih ringan.", "Kesabaranmu saat aku sedang tidak baik-baik saja.", "Pelukanmu yang selalu terasa seperti pulang.", "Caramu mendengarkan, bahkan cerita yang tidak penting.", "Semangatmu yang membuatku ingin jadi lebih baik.", "Kamu, apa adanya."],
        ceria: ["Tawamu yang paling berisik dan paling menular.", "Kamu selalu ada, bahkan di jam-jam paling random.", "Ide-ide gilamu yang ternyata selalu seru.", "Kamu jujur, walau kadang pedas.", "Kamu teman cerita terbaik.", "Kamu bikin hari biasa jadi petualangan."],
        anak: ["Tawamu yang membuat rumah terasa hangat.", "Rasa ingin tahumu yang tidak pernah habis.", "Pelukan kecilmu di pagi hari.", "Keberanianmu mencoba hal baru.", "Hatimu yang baik pada semua orang.", "Kamu, persis seperti dirimu."],
        sopan: ["Ketelitianmu yang membuat pekerjaan jadi rapi.", "Semangatmu yang menular ke seluruh tim.", "Kesediaanmu membantu tanpa diminta.", "Caramu tetap tenang saat tenggat mendekat.", "Ide-idemu yang membuka jalan baru.", "Kerja samamu yang selalu bisa diandalkan."],
        orangtua: ["Doa-doa yang tidak pernah putus untukku.", "Pelukan yang selalu menenangkan.", "Pengorbanan yang sering tidak kulihat.", "Nasihat yang baru kumengerti sekarang.", "Masakan rumah yang tidak ada duanya.", "Kasih yang tidak pernah bersyarat."]
    }
}
  , Sm = {
    id: Uv,
    en: Lv
};
let Us = {
    lang: "id",
    rel: "lainnya",
    recipient: "",
    nickname: "",
    sender: "",
    since: ""
};
const _v = l => {
    Us = l
}
;
function zm(l, i) {
    if (l === void 0)
        return;
    if (typeof l == "string" || Array.isArray(l))
        return l;
    const s = l;
    return s[i] ?? s[ah[i]] ?? s.base
}
function _s(l, i=Us.lang, s=Us.rel) {
    return zm(Sm[i][l], s) ?? zm(Sm.id[l], s)
}
const Hv = l => "";
function M(l, i) {
    const s = _s(l);
    return s === void 0 ? Hv() : th(typeof s == "string" ? s : s.join(" "), Us, i)
}
function Cr(l, i) {
    const s = _s(l);
    return s === void 0 ? [] : (typeof s == "string" ? [s] : [...s]).map(o => th(o, Us, i))
}
const Ve = (l, i) => th(l, Us, i)
  , Np = (l, i, s) => {
    const o = _s(l, i, s);
    return o === void 0 ? [] : typeof o == "string" ? [o] : [...o]
}
  , Rs = (l, i, s) => Np(l, i, s).join(`

`)
  , Ov = {
    id: [{
        title: "Salju Pertama",
        story: "Ada hari-hari yang terasa hangat walau di luar dingin. Semoga hari-harimu selalu begitu.",
        place: "Desa Natal"
    }, {
        title: "Cahaya di Jendela",
        story: "Seperti lampu yang dinyalakan untuk menyambut tamu, semoga selalu ada yang menunggumu pulang.",
        place: "Jalan Lonceng"
    }, {
        title: "Meja yang Penuh",
        story: "Natal paling indah adalah yang dirayakan bersama orang-orang tersayang.",
        place: "Ruang Makan"
    }, {
        title: "Harapan Baru",
        story: "Tahun depan, semoga semua yang kamu doakan menemukan jalannya.",
        place: "Alun-alun"
    }],
    en: [{
        title: "First Snow",
        story: "Some days feel warm even when it is cold outside. May all your days be like that.",
        place: "Christmas Village"
    }, {
        title: "A Light in the Window",
        story: "Like a lamp lit to welcome a guest, may someone always be waiting for you to come home.",
        place: "Bell Lane"
    }, {
        title: "A Full Table",
        story: "The most beautiful Christmas is the one we share with the people we love.",
        place: "The Dining Room"
    }, {
        title: "New Hope",
        story: "Next year, may everything you have prayed for find its way to you.",
        place: "The Square"
    }]
}
  , Fv = l => Ov[l].map( (i, s) => ({
    ...i,
    photo: `assets/px/postcard-${s + 1}.png`,
    date: ""
}))
  , qv = {
    id: [{
        q: "Apa yang biasanya dipasang di puncak pohon Natal?",
        options: ["Lonceng", "Bintang", "Kaus kaki", "Permen"],
        answer: 1,
        right: "Betul! Bintang itu penunjuk arah, dan nanti kamu sendiri yang memasangnya.",
        wrong: "Hampir! Jawabannya bintang. Nanti kamu sendiri yang memasangnya."
    }, {
        q: "Kue berbentuk orang yang identik dengan Natal dibuat dengan bumbu…",
        options: ["Kayu manis", "Pandan", "Jahe", "Vanili"],
        answer: 2,
        right: "Tepat, jahe! Nanti kita mampir ke tokonya.",
        wrong: "Jawabannya jahe. Nanti kita mampir ke tokonya."
    }, {
        q: "Tanaman berdaun hijau mengilap dengan buah merah yang sering jadi hiasan Natal adalah…",
        options: ["Holly", "Melati", "Anggrek", "Mawar"],
        answer: 0,
        right: "Betul! Holly tetap hijau di musim dingin, tanda harapan yang tidak pudar.",
        wrong: "Jawabannya holly: tetap hijau di musim dingin, tanda harapan yang tidak pudar."
    }, {
        q: "Lagu 'Malam Kudus' pertama kali dinyanyikan di negara…",
        options: ["Italia", "Inggris", "Prancis", "Austria"],
        answer: 3,
        right: "Betul! 'Stille Nacht' pertama dinyanyikan di Austria pada tahun 1818.",
        wrong: "Jawabannya Austria, pada malam Natal tahun 1818."
    }, {
        q: "Di belahan bumi utara, Natal jatuh pada musim…",
        options: ["Semi", "Dingin", "Panas", "Gugur"],
        answer: 1,
        right: "Tepat! Itulah kenapa Natal identik dengan salju.",
        wrong: "Musim dingin. Itulah kenapa Natal identik dengan salju."
    }],
    en: [{
        q: "What usually goes on top of a Christmas tree?",
        options: ["A bell", "A star", "A stocking", "A candy cane"],
        answer: 1,
        right: "Right! A star shows the way, and soon you'll place one yourself.",
        wrong: "Almost! It's a star, and soon you'll place one yourself."
    }, {
        q: "The little cookie people of Christmas are flavoured with…",
        options: ["Cinnamon", "Pandan", "Ginger", "Vanilla"],
        answer: 2,
        right: "Exactly, ginger! We'll visit the bakery later.",
        wrong: "It's ginger. We'll visit the bakery later."
    }, {
        q: "Which glossy evergreen with red berries decorates so many Christmas homes?",
        options: ["Holly", "Jasmine", "Orchid", "Rose"],
        answer: 0,
        right: "Right! Holly stays green all winter, a sign of hope that never fades.",
        wrong: "It is holly: green all winter, a sign of hope that never fades."
    }, {
        q: "'Silent Night' was first sung in which country?",
        options: ["Italy", "England", "France", "Austria"],
        answer: 3,
        right: "Right! 'Stille Nacht' was first sung in Austria in 1818.",
        wrong: "It was Austria, on Christmas Eve 1818."
    }, {
        q: "In the northern hemisphere, Christmas falls in which season?",
        options: ["Spring", "Winter", "Summer", "Autumn"],
        answer: 1,
        right: "Exactly! That's why Christmas means snow.",
        wrong: "Winter. That's why Christmas means snow."
    }]
}
  , Kv = l => qv[l].map(i => ({
    ...i,
    options: [...i.options]
}))
  , Ue = (l, i, s=!1) => ({
    title: l,
    desc: i,
    unlimited: s
})
  , Yv = {
    id: {
        base: {
            game1: Ue("Cokelat Panas Bersama", "Secangkir cokelat panas dan obrolan panjang, kapan pun kamu mau."),
            game2: Ue("Bantuan Kapan Saja", "Butuh bantuan? Tukarkan kupon ini.", !0),
            quizBonus: Ue("Kejutan Kecil", "Satu kejutan kecil yang akan datang tanpa kamu duga.")
        },
        romantis: {
            game1: Ue("Satu Kencan Malam", "Makan malam berdua, kamu yang pilih tempatnya."),
            game2: Ue("Pelukan Tanpa Batas", "Tukarkan kapan saja kamu butuh dipeluk.", !0),
            quizBonus: Ue("Kejutan Kecil", "Satu kejutan kecil yang akan datang tanpa kamu duga.")
        },
        ceria: {
            game1: Ue("Traktir Jajan", "Satu kali traktiran jajan pilihanmu."),
            game2: Ue("Satu Permintaan", "Satu permintaan (yang wajar) pasti kukabulkan."),
            quizBonus: Ue("Kejutan Kecil", "Satu kejutan kecil yang akan datang tanpa kamu duga.")
        },
        anak: {
            game1: Ue("Hari Main Bersama", "Satu hari penuh bermain, kamu yang atur acaranya."),
            game2: Ue("Satu Permintaan", "Satu permintaan (yang wajar) pasti dikabulkan."),
            quizBonus: Ue("Kejutan Kecil", "Satu kejutan kecil yang akan datang tanpa kamu duga.")
        },
        sopan: {
            game1: Ue("Traktir Kopi", "Satu cangkir kopi atau teh pilihanmu, dariku."),
            game2: Ue("Satu Bantuan", "Satu bantuan pekerjaan, tanpa banyak tanya."),
            quizBonus: Ue("Kejutan Kecil", "Satu kejutan kecil yang akan datang tanpa diduga.")
        },
        orangtua: {
            game1: Ue("Sehari Bersama", "Satu hari penuh untuk menemani {panggilan}, ke mana pun."),
            game2: Ue("Pijat Bahu", "Pijatan bahu kapan saja {panggilan} mau.", !0),
            quizBonus: Ue("Masakan Spesial", "Satu kali aku yang memasak untuk {panggilan}.")
        }
    },
    en: {
        base: {
            game1: Ue("Hot Cocoa Together", "A cup of hot cocoa and a long chat, whenever you like."),
            game2: Ue("Help, Anytime", "Need a hand? Redeem this coupon.", !0),
            quizBonus: Ue("A Little Surprise", "One small surprise that will arrive when you least expect it.")
        },
        romantis: {
            game1: Ue("One Date Night", "Dinner for two, you choose the place."),
            game2: Ue("Unlimited Hugs", "Redeem whenever you need a hug.", !0),
            quizBonus: Ue("A Little Surprise", "One small surprise that will arrive when you least expect it.")
        },
        ceria: {
            game1: Ue("Snacks on Me", "One round of snacks of your choice, my treat."),
            game2: Ue("One Wish", "One (reasonable) wish, granted for sure."),
            quizBonus: Ue("A Little Surprise", "One small surprise that will arrive when you least expect it.")
        },
        anak: {
            game1: Ue("A Day of Play", "A whole day of play, and you plan it."),
            game2: Ue("One Wish", "One (reasonable) wish, granted for sure."),
            quizBonus: Ue("A Little Surprise", "One small surprise that will arrive when you least expect it.")
        },
        sopan: {
            game1: Ue("Coffee on Me", "One coffee or tea of your choice, from me."),
            game2: Ue("One Favour", "One work favour, no questions asked."),
            quizBonus: Ue("A Little Surprise", "One small surprise that will arrive when least expected.")
        },
        orangtua: {
            game1: Ue("A Day Together", "A whole day to spend with {nickname}, anywhere."),
            game2: Ue("Shoulder Rub", "A shoulder rub whenever {nickname} wants one.", !0),
            quizBonus: Ue("A Special Meal", "One meal that I cook for {nickname}.")
        }
    }
};
function Jv(l, i) {
    const s = Yv[l]
      , o = s[i] ?? s[ah[i]] ?? s.base;
    return {
        game1: {
            ...o.game1
        },
        game2: {
            ...o.game2
        },
        quizBonus: {
            ...o.quizBonus
        }
    }
}
const Vv = {
    id: {
        recipient: "Kamu",
        nickname: "kamu",
        sender: "Seseorang Spesial"
    },
    en: {
        recipient: "You",
        nickname: "you",
        sender: "Someone Special"
    }
}
  , Xv = l => Vv[l]
  , Wv = (l, i) => ({
    greeting: Rs("default.letter.greeting", l, i),
    body: Rs("default.letter.body", l, i),
    signature: Rs("default.letter.signature", l, i)
})
  , Pv = (l, i) => Np("default.appreciation", l, i)
  , Zv = (l, i) => ({
    title: Rs("default.ending.title", l, i),
    message: Rs("default.ending.message", l, i)
})
  , $v = (l, i) => Rs("default.sinceLabel", l, i)
  , xt = l => `assets/demo/foto-${String(l).padStart(2, "0")}.webp`
  , jp = {
    tier: "premium",
    relationship: "pasangan",
    recipient: "Li Fang Na",
    nickname: "Li Fang Na",
    sender: "Xuan Yu",
    cast: {
        sender: {
            gender: "m",
            look: "m1"
        },
        recipient: {
            gender: "f"
        }
    },
    since: "2021-12-24",
    album: [{
        photo: xt(1),
        date: "2021-12-24",
        title: "Malam Natal Pertama",
        place: "Toko roti di ujung jalan",
        story: "Malam itu hujan, kita berteduh di depan toko roti. Kamu bilang aroma kayu manis selalu mengingatkanmu pada rumah. Sejak itu, aku ingin jadi rumah itu."
    }, {
        photo: xt(2),
        date: "2022-04-10",
        title: "Pasar Bunga Pagi",
        place: "Pasar bunga",
        story: "Kamu menawar seikat bunga matahari sampai penjualnya tertawa. Bunganya layu seminggu kemudian, tapi tawamu masih kuingat sampai sekarang."
    }, {
        photo: xt(3),
        date: "2022-08-17",
        title: "Kereta ke Pantai",
        place: "Kereta pagi",
        story: "Empat jam perjalanan, dan kamu tertidur di bahuku sejak stasiun kedua. Aku tidak bergerak sedikit pun, takut kamu bangun."
    }, {
        photo: xt(4),
        date: "2023-02-14",
        title: "Kue Gosong Pertama",
        place: "Dapur kecil kita",
        story: "Kita mencoba resep kue dari internet. Hasilnya gosong di bawah, mentah di atas. Kita tetap menghabiskannya sambil tertawa."
    }, {
        photo: xt(5),
        date: "2024-06-01",
        title: "Hujan di Taman Kota",
        place: "Taman kota",
        story: "Payungnya cuma satu, dan kamu bersikeras aku yang memakainya. Akhirnya kita berdua basah, dan itu jadi sore terbaik bulan itu."
    }, {
        photo: xt(6),
        date: "2025-12-20",
        title: "Lampu-lampu Kota",
        place: "Jalan utama",
        story: "Kita berjalan di bawah lampu Natal kota, menghitung jendela yang menyala. Kamu bilang, tahun depan jendela kita juga harus menyala. Aku setuju."
    }],
    memoryPhotos: [xt(1), xt(2), xt(3), xt(4), xt(5), xt(6)],
    quiz: [{
        q: "Di mana kita pertama kali bertemu?",
        options: ["Kafe dekat kampus", "Toko roti di ujung jalan", "Stasiun kereta", "Perpustakaan kota"],
        answer: 1,
        right: "Betul! Aroma kayu manisnya masih kuingat.",
        wrong: "Di toko roti di ujung jalan, malam Natal yang hujan itu."
    }, {
        q: "Minuman favoritku saat hujan?",
        options: ["Kopi susu", "Teh melati", "Cokelat panas", "Wedang jahe"],
        answer: 2,
        right: "Tepat! Dengan marshmallow, tentu saja.",
        wrong: "Cokelat panas, dengan marshmallow."
    }, {
        q: "Musik yang selalu kuputar di mobil bulan Desember?",
        options: ["Jazz", "Pop Indonesia", "Lagu Natal", "Lo-fi"],
        answer: 2,
        right: "Betul! Mulai tanggal satu, tanpa absen.",
        wrong: "Lagu Natal, mulai tanggal satu Desember."
    }, {
        q: "Apa yang paling kutakuti?",
        options: ["Kecoa terbang", "Gelap", "Ketinggian", "Badut"],
        answer: 0,
        right: "Haha, betul. Jangan bilang siapa-siapa.",
        wrong: "Kecoa terbang. Jangan bilang siapa-siapa."
    }, {
        q: "Apa yang kita janjikan di bawah lampu kota tahun lalu?",
        options: ["Liburan ke Bali", "Jendela kita menyala", "Belajar masak", "Pelihara kucing"],
        answer: 1,
        right: "Iya. Dan aku menepatinya.",
        wrong: "Bahwa tahun depan jendela kita juga menyala."
    }],
    coupons: {
        game1: {
            title: "Makan Malam di Toko Roti Itu",
            desc: "Kembali ke tempat semuanya dimulai. Aku yang traktir."
        },
        game2: {
            title: "Pelukan Tanpa Batas",
            desc: "Tukarkan kapan saja kamu butuh dipeluk.",
            unlimited: !0
        },
        quizBonus: {
            title: "Satu Lagu Kunyanyikan",
            desc: "Lagu apa pun yang kamu minta, kunyanyikan (sebisaku)."
        }
    },
    appreciation: ["Caramu tertawa sampai matamu menyipit.", "Kamu selalu ingat hal-hal kecil yang kuceritakan.", "Kesabaranmu saat aku keras kepala.", "Masakanmu, bahkan yang gosong.", "Caramu memeluk ibuku seperti ibumu sendiri.", "Semangatmu setiap Senin pagi.", "Kamu tidak pernah membiarkanku makan sendirian.", "Kamu, di setiap musim."],
    messages: [{
        from: "Ibu",
        text: "Selamat Natal, Li Fang Na. Terima kasih sudah membuat Bayu jadi lelaki yang lebih baik."
    }, {
        from: "Dita",
        text: "Selamat Natal, sahabatku! Tahun depan kita liburan bareng, janji ya."
    }, {
        from: "Om Hendra",
        text: "Damai Natal untukmu dan keluarga. Tuhan memberkati."
    }, {
        from: "Teman kantor",
        text: "Selamat Natal, Alethea! Kantor sepi tanpa tawamu."
    }],
    letter: {
        greeting: "Untuk Alethea, sayangku,",
        body: `Selamat Natal. Empat tahun lalu, di depan sebuah toko roti yang hangat, aku bertemu orang yang kemudian mengajariku arti pulang.

Terima kasih untuk semua hari biasa yang kamu ubah jadi istimewa. Untuk kopi yang kamu buatkan saat aku lembur, untuk tawa yang kamu bagi saat aku lelah, dan untuk kesabaranmu saat aku sulit dimengerti.

Tahun depan, aku ingin menyalakan lebih banyak jendela bersamamu. Jendela kita sendiri.

Selamat Natal, Alethea. Aku sayang kamu.`,
        signature: "Selalu milikmu, Bayu"
    },
    ending: {
        message: "Terima kasih sudah menjadi terang di setiap musimku. Sampai jumpa di Natal berikutnya, dan berikutnya lagi."
    },
    reply: {
        whatsapp: "",
        text: "Bayu, kadonya sudah kubuka semua. Terima kasih!"
    }
}
  , eE = {
    ...jp,
    album: [{
        photo: xt(1),
        date: "2021-12-24",
        title: "Our First Christmas Eve",
        place: "The bakery at the end of the street",
        story: "It was raining, and we sheltered in front of a bakery. You said the smell of cinnamon always reminded you of home. Since then, I have wanted to be that home."
    }, {
        photo: xt(2),
        date: "2022-04-10",
        title: "The Morning Flower Market",
        place: "Flower market",
        story: "You bargained for a bunch of sunflowers until the seller laughed. The flowers wilted a week later, but I still remember your laugh."
    }, {
        photo: xt(3),
        date: "2022-08-17",
        title: "The Train to the Beach",
        place: "Morning train",
        story: "Four hours on the train, and you fell asleep on my shoulder after the second station. I did not move an inch, afraid to wake you."
    }, {
        photo: xt(4),
        date: "2023-02-14",
        title: "Our First Burnt Cake",
        place: "Our little kitchen",
        story: "We tried a cake recipe from the internet. It came out burnt underneath and raw on top. We ate it all anyway, laughing."
    }, {
        photo: xt(5),
        date: "2024-06-01",
        title: "Rain in the Park",
        place: "City park",
        story: "We had one umbrella, and you insisted I take it. We both got soaked, and it became the best afternoon of the month."
    }, {
        photo: xt(6),
        date: "2025-12-20",
        title: "City Lights",
        place: "Main street",
        story: "We walked under the Christmas lights, counting lit windows. You said next year our window should glow too. I agreed."
    }],
    quiz: [{
        q: "Where did we first meet?",
        options: ["A café near campus", "The bakery at the end of the street", "The train station", "The city library"],
        answer: 1,
        right: "Right! I still remember the smell of cinnamon.",
        wrong: "At the bakery at the end of the street, that rainy Christmas Eve."
    }, {
        q: "My favourite drink on a rainy day?",
        options: ["Iced coffee", "Jasmine tea", "Hot cocoa", "Ginger tea"],
        answer: 2,
        right: "Exactly! With marshmallows, of course.",
        wrong: "Hot cocoa, with marshmallows."
    }, {
        q: "What music do I always play in the car in December?",
        options: ["Jazz", "Pop", "Christmas songs", "Lo-fi"],
        answer: 2,
        right: "Right! From the first of December, no exceptions.",
        wrong: "Christmas songs, from the first of December."
    }, {
        q: "What am I most afraid of?",
        options: ["Flying cockroaches", "The dark", "Heights", "Clowns"],
        answer: 0,
        right: "Ha, right. Don't tell anyone.",
        wrong: "Flying cockroaches. Don't tell anyone."
    }, {
        q: "What did we promise under the city lights last year?",
        options: ["A trip to Bali", "Our own lit window", "Cooking lessons", "Adopting a cat"],
        answer: 1,
        right: "Yes. And I kept that promise.",
        wrong: "That next year our own window would glow too."
    }],
    coupons: {
        game1: {
            title: "Dinner at That Bakery",
            desc: "Back to where it all began. My treat."
        },
        game2: {
            title: "Unlimited Hugs",
            desc: "Redeem whenever you need a hug.",
            unlimited: !0
        },
        quizBonus: {
            title: "A Song, Sung by Me",
            desc: "Any song you ask for, sung (as well as I can)."
        }
    },
    appreciation: ["The way you laugh until your eyes crinkle.", "You always remember the little things I tell you.", "Your patience when I am being stubborn.", "Your cooking, even the burnt ones.", "The way you hug my mother like your own.", "Your energy every Monday morning.", "You never let me eat alone.", "You, in every season."],
    messages: [{
        from: "Mum",
        text: "Merry Christmas, Li Fang Na. Thank you for making Bayu a better man."
    }, {
        from: "Dita",
        text: "Merry Christmas, my friend! Next year we travel together, promise."
    }, {
        from: "Uncle Hendra",
        text: "Peace of Christmas to you and your family. God bless."
    }, {
        from: "The office",
        text: "Merry Christmas, Alethea! The office is too quiet without your laugh."
    }],
    letter: {
        greeting: "To Janice, my love,",
        body: `Merry Christmas. Four years ago, in front of a warm little bakery, I met the person who would teach me what coming home means.

Thank you for all the ordinary days you turned into special ones. For the coffee you made when I worked late, for the laughter you shared when I was tired, and for your patience when I was hard to understand.

Next year, I want to light many more windows with you. Our own window.

Merry Christmas, Janice. I love you.`,
        signature: "Always yours, Bayu"
    },
    ending: {
        message: "Thank you for being the light in every season of mine. See you next Christmas, and the one after that."
    },
    reply: {
        whatsapp: "6281939617915",
        text: "Aria, I opened everything. Thank you!"
    }
}
  , tE = l => JSON.parse(JSON.stringify(l === "en" ? eE : jp))
  , Tm = typeof Intl < "u" && "Segmenter" in Intl ? new Intl.Segmenter(void 0,{
    granularity: "grapheme"
}) : null;
function aE(l) {
    return Tm ? Array.from(Tm.segment(l), i => i.segment) : Array.from(l)
}
function Gp(l, i) {
    const s = aE(l);
    return s.length <= i ? l : s.slice(0, i).join("")
}
function st(l, i) {
    return typeof l != "string" && typeof l != "number" ? "" : Gp(String(l).replace(/\s+/g, " ").trim(), i).trim()
}
function Dr(l, i) {
    if (typeof l != "string")
        return "";
    const s = l.replace(/\r\n?/g, `
`).replace(/[ \t]+\n/g, `
`).replace(/\n{3,}/g, `

`).trim();
    return Gp(s, i).trim()
}
const nE = l => l.split(/\n\s*\n/).map(i => i.trim()).filter(Boolean)
  , Dm = l => l.split(/\s+/).filter(Boolean);
function iE(l) {
    let i = 5381;
    for (let s = 0; s < l.length; s++)
        i = (i * 33 ^ l.charCodeAt(s)) >>> 0;
    return i.toString(36)
}
const sE = 8
  , lE = 15;
function Lp(l) {
    let i = String(l ?? "").replace(/\D/g, "");
    return i.startsWith("0") && (i = `62${i.slice(1)}`),
    i.length >= sE && i.length <= lE ? i : null
}
function Up(l, i="") {
    const s = Lp(l);
    return s ? `https://wa.me/${s}${i ? `?text=${encodeURIComponent(i)}` : ""}` : null
}
const Ra = l => l !== null && typeof l == "object" && !Array.isArray(l)
  , Pl = l => Array.isArray(l) ? l : []
  , Ut = l => Ra(l) ? l : {}
  , _p = l => JSON.parse(JSON.stringify(l));
function Hp(l, i) {
    if (!Ra(i))
        return l;
    for (const s of Object.keys(i)) {
        const o = i[s];
        o != null && (Ra(o) && Ra(l[s]) ? Hp(l[s], o) : l[s] = o)
    }
    return l
}
const sA = (l, i, s) => typeof l == "string" && i.includes(l) ? l : s;
function Op(l, i, s) {
    const o = typeof l == "string" && l.trim() !== "" ? Number(l) : l;
    return typeof o == "number" && Number.isInteger(o) && o >= i && o <= s ? o : null
}
const jl = (l, i, s) => Pl(l).map(i).filter(o => o !== null).slice(0, s);
function oE(l) {
    const i = Ut(l)
      , s = Gs(i.photo)
      , o = st(i.title, fe.albumTitle)
      , c = Dr(i.story, fe.albumStory);
    return !s && !o && !c ? null : {
        photo: s,
        date: wv(i.date),
        title: o,
        story: c,
        place: st(i.place, fe.albumPlace)
    }
}
function rE(l) {
    const i = Ut(l)
      , s = st(i.q, fe.quizQuestion)
      , o = Pl(i.options).map(c => st(c, fe.quizOption)).filter(Boolean).slice(0, fe.quizOptionsMax);
    return !s || o.length < fe.quizOptionsMin ? null : {
        q: s,
        options: o,
        answer: Op(i.answer, 0, o.length - 1) ?? 0,
        right: st(i.right, fe.quizFeedback),
        wrong: st(i.wrong, fe.quizFeedback)
    }
}
function cE(l, i) {
    const s = Ut(l);
    if (l === !1 || s.off === !0)
        return null;
    const o = st(s.title, fe.couponTitle)
      , c = st(s.desc, fe.couponDesc);
    return !o && !c ? {
        ...i
    } : {
        title: o || i.title,
        desc: c,
        unlimited: s.unlimited === !0
    }
}
function uE(l) {
    const i = typeof l == "string" ? {
        text: l
    } : Ut(l)
      , s = Dr(i.text, fe.messageText);
    return s ? {
        from: st(i.from, fe.messageFrom),
        text: s
    } : null
}
function Rm(l) {
    const i = typeof l == "string" ? {
        src: l
    } : Ut(l)
      , s = Gs(i.src);
    return s ? {
        src: s,
        poster: Gs(i.poster),
        caption: st(i.caption, fe.caption)
    } : null
}
function AE(l) {
    const i = Ut(l)
      , s = Gs(i.src);
    return s ? {
        src: s,
        title: st(i.title, fe.trackTitle),
        artist: st(i.artist, fe.trackArtist),
        builtin: !1
    } : null
}
const hE = l => l.demo === !0 || Object.keys(l).every(i => i === "schema");
function Fp(l, i, s=new Date) {
    const o = Ra(l) ? l : {}
      , c = sA(o.language, Rv, "id")
      , u = hE(o)
      , A = Hp(u ? tE(c) : {}, _p(o))
      , f = sA(A.tier, Nv, "basic")
      , d = f === "premium"
      , g = HA[f]
      , y = sA(A.relationship, jv, "lainnya")
      , b = Xv(c)
      , E = Ut(A.intro)
      , C = Ut(A.coupons)
      , k = Ut(A.letter)
      , w = Ut(A.music)
      , j = Ut(A.ending)
      , Q = Ut(A.reply)
      , B = Ut(A.features)
      , R = Ut(A.stationNames);
    R.ornamentTree !== void 0 && R.stable === void 0 && (R.stable = R.ornamentTree);
    const G = st(A.recipient, fe.recipient)
      , U = st(A.nickname, fe.nickname) || (G ? Dm(G)[0] : b.nickname)
      , se = st(A.sender, fe.sender) || b.sender
      , N = jl(A.album, oE, g.album)
      , K = N.map(de => de.photo).filter(Boolean)
      , ie = [];
    for (const de of [...Pl(A.memoryPhotos).map(Gs), ...K])
        de && !ie.includes(de) && ie.length < fe.memoryPhotos && ie.push(de);
    const Y = jl(A.quiz, rE, fe.quizMax)
      , Z = Y.length < fe.quizMin
      , oe = Jv(c, y)
      , X = Object.fromEntries(Rp.map(de => [de, cE(C[de], oe[de])]))
      , ne = Pl(A.appreciation).map(de => st(de, fe.appreciation)).filter(Boolean).slice(0, fe.appreciations)
      , ce = Wv(c, y)
      , z = Zv(c, y)
      , W = Rm(A.video)
      , te = d ? jl(A.videos, Rm, g.videos - (W ? 1 : 0)) : []
      , ue = jl(A.tracks, AE, g.tracks)
      , ge = de => {
        const Me = Op(de, 0, ue.length - 1);
        return Me === null ? -1 : Me
    }
      , I = {};
    if (d)
        for (const de of Na) {
            const Me = st(R[de], fe.stationName);
            Me && (I[de] = Me)
        }
    const O = [];
    for (const de of [...K, ...ie])
        de && !O.includes(de) && O.length < g.photos && O.push(de);
    const $ = {
        schema: 1,
        demo: u,
        language: c,
        tier: f,
        relationship: y,
        tone: ah[y],
        recipient: G || b.recipient,
        nickname: U,
        sender: se,
        senderSign: st(A.senderSign, fe.senderSign) || se,
        since: Mv(A.since, s),
        sinceLabel: st(A.sinceLabel, fe.sinceLabel) || $v(c, y),
        intro: {
            tag: st(E.tag, fe.tag),
            santa: d ? Pl(E.santa).map(de => st(de, fe.santaLine)).filter(Boolean).slice(0, fe.santaLines) : []
        },
        stationNames: I,
        album: N.length ? N : Fv(c),
        albumIsDefault: !N.length,
        memoryPhotos: ie,
        quiz: Z ? Kv(c) : Y,
        quizIsDefault: Z,
        coupons: X,
        appreciation: ne.length >= fe.appreciationsMin ? ne : Pv(c, y),
        messages: d ? jl(A.messages, uE, g.messages) : [],
        letter: {
            greeting: st(k.greeting, fe.letterGreeting) || ce.greeting,
            body: Dr(k.body, fe.letterBody) || ce.body,
            signature: st(k.signature, fe.letterSignature) || ce.signature
        },
        video: W,
        videos: te,
        photos: O,
        tracks: ue,
        music: {
            village: ge(w.village),
            finale: ge(w.finale),
            letter: ge(w.letter),
            autoplay: w.autoplay !== !1
        },
        ending: {
            title: d && st(j.title, fe.endingTitle) || z.title,
            message: Dr(j.message, fe.endingMessage) || z.message
        },
        reply: {
            whatsapp: Lp(Q.whatsapp) ?? "",
            text: st(Q.text, fe.replyText)
        },
        features: {
            watermark: B.watermark === !0,
            micBlow: B.micBlow !== !1,
            haptics: B.haptics !== !1,
            snowfall: B.snowfall !== !1
        },
        cast: {
            sender: {
                gender: null,
                look: null,
                name: "",
                art: ""
            },
            recipient: {
                gender: null,
                look: null,
                name: "",
                art: ""
            }
        }
    }
      , Ae = Ut(A.cast)
      , Ce = (de, Me) => {
        const it = Ut(de)
          , qe = lo.includes(it.look) ? it.look : null
          , _t = Gv.includes(it.gender) ? it.gender : qe ? Ls(qe) : null;
        return {
            gender: _t,
            look: qe && Ls(qe) === _t ? qe : null,
            name: st(it.name, fe.castName) || Dm(Me).slice(0, 2).join(" ").slice(0, fe.castName),
            art: Gs(it.art)
        }
    }
    ;
    return $.cast = {
        sender: Ce(Ae.sender, $.sender),
        recipient: Ce(Ae.recipient, $.nickname)
    },
    fE($, i)
}
function fE(l, i) {
    const s = c => c && aa(c, i);
    l.album = l.album.map(c => ({
        ...c,
        photo: s(c.photo)
    })),
    l.memoryPhotos = l.memoryPhotos.map(s),
    l.photos = l.photos.map(s);
    const o = c => ({
        ...c,
        src: s(c.src),
        poster: s(c.poster)
    });
    if (l.video = l.video ? o(l.video) : null,
    l.videos = l.videos.map(o),
    l.tracks = l.tracks.map(c => ({
        ...c,
        src: s(c.src)
    })),
    l.cast)
        for (const c of [l.cast.sender, l.cast.recipient])
            c.art = s(c.art);
    return l
}
let Pa = Fp({}, Nr)
  , qp = 0;
const OA = new Set
  , ga = {
    get: () => Pa,
    version: () => qp,
    subscribe(l) {
        return OA.add(l),
        () => void OA.delete(l)
    }
};
function gE() {
    const l = (s, o="Natal") => Array.from({
        length: Math.ceil(s / (o.length + 1))
    }, () => o).join(" ").slice(0, s)
      , i = s => `assets/demo/foto-${String(s % 6 + 1).padStart(2, "0")}.webp`;
    return {
        schema: 1,
        demo: !1,
        tier: "premium",
        relationship: "keluarga",
        recipient: l(fe.recipient, "Li Fang Na"),
        nickname: l(fe.nickname, "Li Fang Na"),
        sender: l(fe.sender, "Keluarga"),
        since: "2001-01-01",
        sinceLabel: l(fe.sinceLabel),
        intro: {
            tag: l(fe.tag),
            santa: Array.from({
                length: fe.santaLines
            }, () => l(fe.santaLine))
        },
        stationNames: Object.fromEntries(Na.map(s => [s, l(fe.stationName)])),
        album: Array.from({
            length: HA.premium.album
        }, (s, o) => ({
            photo: i(o),
            date: "2020-12-24",
            title: l(fe.albumTitle),
            story: l(fe.albumStory),
            place: l(fe.albumPlace)
        })),
        quiz: Array.from({
            length: fe.quizMax
        }, () => ({
            q: l(fe.quizQuestion),
            options: Array.from({
                length: 4
            }, () => l(fe.quizOption)),
            answer: 3,
            right: l(fe.quizFeedback),
            wrong: l(fe.quizFeedback)
        })),
        coupons: {
            game1: {
                title: l(fe.couponTitle),
                desc: l(fe.couponDesc)
            },
            game2: {
                title: l(fe.couponTitle),
                desc: l(fe.couponDesc),
                unlimited: !0
            },
            quizBonus: {
                title: l(fe.couponTitle),
                desc: l(fe.couponDesc)
            }
        },
        appreciation: Array.from({
            length: fe.appreciations
        }, () => l(fe.appreciation)),
        messages: Array.from({
            length: HA.premium.messages
        }, () => ({
            from: l(fe.messageFrom),
            text: l(fe.messageText)
        })),
        letter: {
            greeting: l(fe.letterGreeting),
            body: l(fe.letterBody),
            signature: l(fe.letterSignature)
        },
        ending: {
            title: l(fe.endingTitle),
            message: l(fe.endingMessage)
        },
        reply: {
            whatsapp: "081234567890",
            text: l(fe.replyText)
        }
    }
}
function dE(l) {
    if (!ma)
        return l;
    const i = na.get("isi");
    let s = i === "kosong" ? {
        schema: 1,
        demo: !1
    } : i === "demo" ? {
        schema: 1,
        demo: !0
    } : i === "penuh" ? gE() : _p(l);
    const o = u => na.get(u);
    return ["lang", "rel", "tier", "to", "from", "nick", "since"].some(u => na.has(u)) && (s.demo === !0 || Object.keys(s).every(u => u === "schema")) && (s = {
        ...s,
        demo: !0
    }),
    o("lang") && (s.language = o("lang")),
    o("rel") && (s.relationship = o("rel")),
    o("tier") && (s.tier = o("tier")),
    o("to") && (s.recipient = o("to")),
    o("from") && (s.sender = o("from")),
    o("nick") && (s.nickname = o("nick")),
    o("since") && (s.since = o("since")),
    s
}
function xr(l) {
    return Pa = Fp(dE(Ra(l) ? l : {}), Nr),
    _v({
        lang: Pa.language,
        rel: Pa.relationship,
        recipient: Pa.recipient,
        nickname: Pa.nickname,
        sender: Pa.sender,
        since: Pa.since
    }),
    document.documentElement.lang = Pa.language,
    qp++,
    OA.forEach(i => i()),
    Pa
}
function applyCustomNames(rName, sName) {
    let changed = !1;
    const next = {
        ...Pa,
        cast: {
            sender: {
                ...Pa.cast.sender
            },
            recipient: {
                ...Pa.cast.recipient
            }
        }
    };
    if (rName && rName.trim()) {
        const rn = rName.trim().slice(0, fe.recipient);
        next.recipient = rn,
        next.nickname = rn.slice(0, fe.nickname),
        next.cast.recipient.name = rn.slice(0, fe.castName),
        changed = !0
    }
    if (sName && sName.trim()) {
        const sn = sName.trim().slice(0, fe.sender);
        next.sender = sn,
        next.senderSign = sn.slice(0, fe.senderSign),
        next.cast.sender.name = sn.slice(0, fe.castName),
        changed = !0
    }
    return changed ? (Pa = next,
    _v({
        lang: Pa.language,
        rel: Pa.relationship,
        recipient: Pa.recipient,
        nickname: Pa.nickname,
        sender: Pa.sender,
        since: Pa.since
    }),
    qp++,
    OA.forEach(i => i()),
    Pa) : Pa
}
async function mE(l=`${Nr}gifts/demo/config.json`) {
    for (let i = 0; i < 2; i++) {
        try {
            const s = await fetch(l, {
                cache: "no-store"
            })
              , o = s.headers.get("content-type") || "";
            if (s.status === 404 || s.ok && !o.includes("json"))
                return xr({}),
                "missing";
            if (s.ok)
                return xr(await s.json()),
                "ok"
        } catch {}
        i === 0 && await new Promise(s => setTimeout(s, 900))
    }
    return xr({}),
    "failed"
}
const Zl = [{
    id: "postOffice",
    icon: "envelope",
    jump: "postoffice",
    kind: "sheet"
}, {
    id: "bellTower",
    icon: "bell",
    jump: "belltower",
    kind: "sheet"
}, {
    id: "icePond",
    icon: "skate",
    jump: "icepond",
    kind: "sheet",
    reward: "game1"
}, {
    id: "stable",
    icon: "stable",
    jump: "stable",
    kind: "sheet",
    reward: "quizBonus"
}, {
    id: "workshop",
    icon: "rockinghorse",
    jump: "workshop",
    kind: "sheet",
    reward: "game2"
}, {
    id: "bakery",
    icon: "cookie",
    jump: "bakery",
    kind: "sheet"
}, {
    id: "square",
    icon: "star",
    jump: "square",
    kind: "finale"
}]
  , Nm = l => Zl.find(i => i.id === l)
  , Hs = (l, i) => l.stationNames[i] || M(`station.${i}.name`);
function nh(l, i) {
    return i === "bellTower" && !l.since ? M("station.bellTower.featureNoDate") : i === "stable" && l.quizIsDefault ? M("station.stable.featureTrivia") : M(`station.${i}.feature`)
}
function pE(l, i) {
    return i === "bellTower" && !l.since ? "santa.bellTower.noDate" : i === "stable" && l.quizIsDefault ? "santa.stable.trivia" : `santa.${i}`
}
const $l = () => ({
    v: 1,
    opened: !1,
    prolog: !1,
    done: [],
    coupons: [],
    claimed: [],
    uses: {},
    quizBest: -1,
    read: [],
    cookie: null,
    ended: !1,
    look: null,
    senderLook: null,
    recipientName: null,
    senderName: null
})
  , lA = l => `christmasparcel:v1:${iE(`${typeof location > "u" ? "" : location.host + location.pathname}|${l.recipient}|${l.sender}`)}`;
function bE() {
    if (!ma || !na.has("done"))
        return null;
    const l = $l()
      , i = Math.max(0, Math.min(Na.length, Number(na.get("done")) || 0));
    return l.done = Na.slice(0, i),
    l.opened = !0,
    l.prolog = !0,
    l.coupons = [...i >= 3 ? ["game1"] : [], ...i >= 5 ? ["game2"] : []],
    l.ended = i >= Na.length,
    l
}
function jm(l) {
    const i = bE();
    if (i)
        return i;
    if (Tp)
        return $l();
    try {
        const s = localStorage.getItem(l);
        if (s) {
            const o = {
                ...$l(),
                ...JSON.parse(s)
            };
            o.done = o.done.map(u => u === "ornamentTree" ? "stable" : u).filter(u => Na.includes(u));
            const c = u => lo.includes(u) ? u : null;
            return o.look = c(o.look),
            o.senderLook = c(o.senderLook),
            o.recipientName = typeof o.recipientName == "string" && o.recipientName.trim() ? o.recipientName.trim().slice(0, fe.recipient) : null,
            o.senderName = typeof o.senderName == "string" && o.senderName.trim() ? o.senderName.trim().slice(0, fe.sender) : null,
            o
        }
    } catch {}
    return $l()
}
function yE(l, i) {
    if (!Tp)
        try {
            localStorage.setItem(l, JSON.stringify(i))
        } catch {}
}
const vE = l => ({
    ...$l(),
    coupons: l.coupons,
    claimed: l.claimed,
    uses: l.uses,
    look: l.look ?? null,
    senderLook: l.senderLook ?? null,
    recipientName: l.recipientName ?? null,
    senderName: l.senderName ?? null
})
  , Qi = l => Na.find(i => !l.done.includes(i)) ?? null;
function EE(l, i) {
    if (document.documentElement.classList.toggle("wm", l),
    !l || kn || window.__heytmlWm || document.querySelector("script[data-heytml-watermark]"))
        return;
    const o = document.createElement("script");
    o.src = aa("heytml-watermark.js"),
    o.async = !0,
    o.setAttribute("data-heytml-watermark", "1"),
    o.setAttribute("data-desain", "christmasparcel"),
    o.setAttribute("data-bahasa", i === "en" ? "en" : "id"),
    document.body.appendChild(o)
}
var CE = zp();
const BE = {
    star: "M9 0h2v1h-2zM8 1h4v1h-4zM8 2h4v1h-4zM7 3h6v1h-6zM7 4h6v1h-6zM5 5h10v1h-10zM0 6h20v1h-20zM0 7h20v1h-20zM1 8h18v1h-18zM3 9h14v1h-14zM3 10h14v1h-14zM4 11h12v1h-12zM4 12h12v1h-12zM3 13h14v1h-14zM3 14h6v1h-6zM11 14h6v1h-6zM2 15h5v1h-5zM13 15h5v1h-5zM2 16h5v1h-5zM13 16h5v1h-5zM2 17h3v1h-3zM15 17h3v1h-3zM2 18h3v1h-3zM15 18h3v1h-3zM2 19h2v1h-2zM16 19h2v1h-2z",
    check: "M18 2h2v1h-2zM17 3h3v1h-3zM17 4h3v1h-3zM15 5h4v1h-4zM15 6h4v1h-4zM13 7h4v1h-4zM2 8h2v1h-2zM13 8h4v1h-4zM2 9h3v1h-3zM11 9h4v1h-4zM2 10h3v1h-3zM11 10h4v1h-4zM3 11h4v1h-4zM9 11h4v1h-4zM3 12h10v1h-10zM5 13h6v1h-6zM5 14h6v1h-6zM7 15h2v1h-2z",
    music: "M7 0h12v1h-12zM6 1h14v1h-14zM6 2h14v1h-14zM6 3h14v1h-14zM6 4h5v1h-5zM17 4h3v1h-3zM6 5h3v1h-3zM18 5h2v1h-2zM6 6h3v1h-3zM18 6h2v1h-2zM6 7h2v1h-2zM18 7h2v1h-2zM6 8h2v1h-2zM18 8h2v1h-2zM6 9h2v1h-2zM18 9h2v1h-2zM6 10h2v1h-2zM18 10h2v1h-2zM5 11h3v1h-3zM17 11h3v1h-3zM3 12h5v1h-5zM15 12h5v1h-5zM1 13h7v1h-7zM13 13h7v1h-7zM1 14h7v1h-7zM13 14h7v1h-7zM0 15h8v1h-8zM12 15h8v1h-8zM0 16h8v1h-8zM12 16h8v1h-8zM1 17h6v1h-6zM13 17h6v1h-6zM1 18h6v1h-6zM13 18h6v1h-6zM3 19h2v1h-2zM15 19h2v1h-2z",
    mute: "M9 0h2v1h-2zM8 1h5v1h-5zM8 2h5v1h-5zM8 3h7v1h-7zM8 4h2v1h-2zM12 4h3v1h-3zM8 5h2v1h-2zM13 5h3v1h-3zM8 6h2v1h-2zM13 6h3v1h-3zM8 7h2v1h-2zM14 7h2v1h-2zM8 8h2v1h-2zM7 9h3v1h-3zM5 10h5v1h-5zM12 10h2v1h-2zM18 10h2v1h-2zM3 11h7v1h-7zM12 11h3v1h-3zM17 11h3v1h-3zM3 12h7v1h-7zM13 12h1v1h-1zM15 12h2v1h-2zM18 12h1v1h-1zM2 13h8v1h-8zM14 13h4v1h-4zM2 14h8v1h-8zM14 14h4v1h-4zM3 15h6v1h-6zM13 15h1v1h-1zM15 15h2v1h-2zM18 15h1v1h-1zM3 16h6v1h-6zM12 16h3v1h-3zM17 16h3v1h-3zM5 17h2v1h-2zM12 17h2v1h-2zM18 17h2v1h-2z",
    menu: "M1 2h18v1h-18zM0 3h20v1h-20zM0 4h20v1h-20zM1 5h18v1h-18zM1 8h18v1h-18zM0 9h20v1h-20zM0 10h20v1h-20zM1 11h18v1h-18zM1 14h18v1h-18zM0 15h20v1h-20zM0 16h20v1h-20zM1 17h18v1h-18z",
    map: "M7 0h6v1h-6zM5 1h10v1h-10zM5 2h10v1h-10zM3 3h14v1h-14zM3 4h6v1h-6zM11 4h6v1h-6zM2 5h5v1h-5zM13 5h5v1h-5zM2 6h4v1h-4zM14 6h4v1h-4zM2 7h4v1h-4zM14 7h4v1h-4zM2 8h5v1h-5zM13 8h5v1h-5zM3 9h6v1h-6zM11 9h6v1h-6zM3 10h14v1h-14zM5 11h10v1h-10zM5 12h10v1h-10zM7 13h6v1h-6zM7 14h6v1h-6zM8 15h4v1h-4zM8 16h4v1h-4zM7 17h6v1h-6zM6 18h8v1h-8zM6 19h8v1h-8z",
    stocking: "M3 0h10v1h-10zM2 1h12v1h-12zM2 2h12v1h-12zM3 3h10v1h-10zM3 4h10v1h-10zM4 5h8v1h-8zM4 6h8v1h-8zM4 7h8v1h-8zM4 8h8v1h-8zM4 9h9v1h-9zM4 10h9v1h-9zM4 11h11v1h-11zM4 12h13v1h-13zM4 13h15v1h-15zM4 14h15v1h-15zM5 15h15v1h-15zM5 16h15v1h-15zM7 17h12v1h-12zM7 18h10v1h-10zM9 19h6v1h-6z",
    back: "M13 0h3v1h-3zM11 1h5v1h-5zM11 2h4v1h-4zM9 3h4v1h-4zM9 4h4v1h-4zM7 5h4v1h-4zM7 6h4v1h-4zM5 7h4v1h-4zM5 8h4v1h-4zM4 9h4v1h-4zM4 10h4v1h-4zM5 11h4v1h-4zM5 12h4v1h-4zM7 13h4v1h-4zM7 14h4v1h-4zM9 15h4v1h-4zM9 16h4v1h-4zM11 17h4v1h-4zM11 18h5v1h-5zM13 19h3v1h-3z",
    next: "M4 0h3v1h-3zM4 1h5v1h-5zM5 2h4v1h-4zM7 3h4v1h-4zM7 4h4v1h-4zM9 5h4v1h-4zM9 6h4v1h-4zM11 7h4v1h-4zM11 8h4v1h-4zM12 9h4v1h-4zM12 10h4v1h-4zM11 11h4v1h-4zM11 12h4v1h-4zM9 13h4v1h-4zM9 14h4v1h-4zM7 15h4v1h-4zM7 16h4v1h-4zM5 17h4v1h-4zM4 18h5v1h-5zM4 19h3v1h-3z",
    close: "M3 0h2v1h-2zM15 0h2v1h-2zM2 1h5v1h-5zM13 1h5v1h-5zM2 2h5v1h-5zM13 2h5v1h-5zM3 3h6v1h-6zM11 3h6v1h-6zM3 4h14v1h-14zM5 5h10v1h-10zM5 6h10v1h-10zM6 7h8v1h-8zM6 8h8v1h-8zM5 9h10v1h-10zM5 10h10v1h-10zM3 11h14v1h-14zM3 12h6v1h-6zM11 12h6v1h-6zM2 13h5v1h-5zM13 13h5v1h-5zM2 14h5v1h-5zM13 14h5v1h-5zM3 15h2v1h-2zM15 15h2v1h-2z",
    lock: "M7 0h6v1h-6zM5 1h10v1h-10zM5 2h4v1h-4zM11 2h4v1h-4zM4 3h3v1h-3zM13 3h3v1h-3zM4 4h3v1h-3zM13 4h3v1h-3zM4 5h2v1h-2zM14 5h2v1h-2zM4 6h2v1h-2zM14 6h2v1h-2zM3 7h4v1h-4zM13 7h4v1h-4zM3 8h14v1h-14zM2 9h16v1h-16zM2 10h7v1h-7zM11 10h7v1h-7zM2 11h6v1h-6zM12 11h6v1h-6zM2 12h6v1h-6zM12 12h6v1h-6zM2 13h7v1h-7zM12 13h6v1h-6zM2 14h7v1h-7zM12 14h6v1h-6zM2 15h8v1h-8zM12 15h6v1h-6zM2 16h16v1h-16zM3 17h14v1h-14z",
    envelope: "M1 2h18v1h-18zM0 3h20v1h-20zM0 4h6v1h-6zM14 4h6v1h-6zM0 5h6v1h-6zM14 5h6v1h-6zM0 6h2v1h-2zM4 6h3v1h-3zM13 6h3v1h-3zM18 6h2v1h-2zM0 7h2v1h-2zM5 7h4v1h-4zM11 7h4v1h-4zM18 7h2v1h-2zM0 8h2v1h-2zM5 8h10v1h-10zM18 8h2v1h-2zM0 9h2v1h-2zM7 9h6v1h-6zM18 9h2v1h-2zM0 10h2v1h-2zM7 10h6v1h-6zM18 10h2v1h-2zM0 11h2v1h-2zM9 11h2v1h-2zM18 11h2v1h-2zM0 12h2v1h-2zM18 12h2v1h-2zM0 13h2v1h-2zM18 13h2v1h-2zM0 14h2v1h-2zM18 14h2v1h-2zM0 15h3v1h-3zM17 15h3v1h-3zM0 16h20v1h-20zM1 17h18v1h-18z",
    bell: "M9 0h2v1h-2zM7 1h6v1h-6zM7 2h6v1h-6zM5 3h10v1h-10zM5 4h10v1h-10zM4 5h12v1h-12zM4 6h12v1h-12zM4 7h12v1h-12zM4 8h12v1h-12zM3 9h14v1h-14zM3 10h14v1h-14zM2 11h16v1h-16zM2 12h16v1h-16zM1 13h18v1h-18zM0 14h20v1h-20zM0 15h20v1h-20zM7 16h6v1h-6zM8 17h3v1h-3zM8 18h3v1h-3zM8 19h2v1h-2z",
    snowflake: "M9 0h2v1h-2zM8 1h4v1h-4zM2 2h2v1h-2zM8 2h4v1h-4zM16 2h2v1h-2zM2 3h3v1h-3zM8 3h4v1h-4zM15 3h3v1h-3zM3 4h3v1h-3zM8 4h4v1h-4zM14 4h3v1h-3zM4 5h2v1h-2zM8 5h4v1h-4zM14 5h2v1h-2zM7 6h6v1h-6zM6 7h8v1h-8zM1 8h18v1h-18zM0 9h20v1h-20zM0 10h20v1h-20zM1 11h18v1h-18zM6 12h8v1h-8zM7 13h6v1h-6zM4 14h2v1h-2zM8 14h4v1h-4zM14 14h2v1h-2zM3 15h3v1h-3zM8 15h4v1h-4zM14 15h3v1h-3zM2 16h3v1h-3zM8 16h4v1h-4zM15 16h3v1h-3zM2 17h2v1h-2zM8 17h4v1h-4zM16 17h2v1h-2zM8 18h4v1h-4zM9 19h2v1h-2z",
    ornament: "M8 0h4v1h-4zM7 1h6v1h-6zM6 2h2v1h-2zM12 2h2v1h-2zM5 3h3v1h-3zM12 3h3v1h-3zM5 4h10v1h-10zM3 5h14v1h-14zM3 6h5v1h-5zM12 6h5v1h-5zM1 7h6v1h-6zM13 7h6v1h-6zM1 8h3v1h-3zM9 8h2v1h-2zM16 8h3v1h-3zM0 9h4v1h-4zM8 9h4v1h-4zM16 9h4v1h-4zM0 10h20v1h-20zM0 11h20v1h-20zM0 12h4v1h-4zM8 12h4v1h-4zM16 12h4v1h-4zM1 13h3v1h-3zM9 13h2v1h-2zM16 13h3v1h-3zM1 14h6v1h-6zM13 14h6v1h-6zM3 15h5v1h-5zM12 15h5v1h-5zM3 16h14v1h-14zM5 17h10v1h-10zM5 18h10v1h-10zM7 19h6v1h-6z",
    gift: "M4 0h3v1h-3zM13 0h3v1h-3zM4 1h4v1h-4zM12 1h4v1h-4zM6 2h2v1h-2zM12 2h2v1h-2zM6 3h3v1h-3zM11 3h3v1h-3zM1 4h18v1h-18zM0 5h20v1h-20zM0 6h20v1h-20zM0 7h20v1h-20zM0 8h10v1h-10zM12 8h8v1h-8zM1 9h9v1h-9zM13 9h6v1h-6zM8 10h2v1h-2zM8 11h2v1h-2zM3 12h7v1h-7zM13 12h4v1h-4zM2 13h8v1h-8zM12 13h6v1h-6zM2 14h8v1h-8zM12 14h6v1h-6zM2 15h8v1h-8zM12 15h6v1h-6zM2 16h8v1h-8zM12 16h6v1h-6zM2 17h8v1h-8zM12 17h6v1h-6zM2 18h16v1h-16zM3 19h14v1h-14z",
    cookie: "M7 0h6v1h-6zM6 1h8v1h-8zM6 2h8v1h-8zM7 3h6v1h-6zM8 4h4v1h-4zM8 5h4v1h-4zM3 6h14v1h-14zM1 7h18v1h-18zM0 8h4v1h-4zM6 8h8v1h-8zM16 8h4v1h-4zM0 9h3v1h-3zM6 9h8v1h-8zM17 9h3v1h-3zM6 10h8v1h-8zM6 11h8v1h-8zM6 12h8v1h-8zM5 13h10v1h-10zM5 14h4v1h-4zM11 14h4v1h-4zM3 15h4v1h-4zM13 15h4v1h-4zM3 16h4v1h-4zM13 16h4v1h-4zM2 17h4v1h-4zM14 17h4v1h-4zM2 18h4v1h-4zM14 18h4v1h-4zM3 19h2v1h-2zM15 19h2v1h-2z",
    tree: "M9 0h2v1h-2zM7 1h6v1h-6zM7 2h6v1h-6zM5 3h10v1h-10zM4 4h12v1h-12zM4 5h12v1h-12zM6 6h8v1h-8zM6 7h8v1h-8zM5 8h10v1h-10zM3 9h14v1h-14zM2 10h16v1h-16zM2 11h16v1h-16zM4 12h12v1h-12zM4 13h12v1h-12zM3 14h14v1h-14zM1 15h18v1h-18zM0 16h20v1h-20zM0 17h20v1h-20zM7 18h6v1h-6zM9 19h2v1h-2z",
    gallery: "M1 0h18v1h-18zM0 1h20v1h-20zM0 2h3v1h-3zM17 2h3v1h-3zM0 3h2v1h-2zM18 3h2v1h-2zM0 4h2v1h-2zM14 4h2v1h-2zM18 4h2v1h-2zM0 5h2v1h-2zM14 5h2v1h-2zM18 5h2v1h-2zM0 6h2v1h-2zM18 6h2v1h-2zM0 7h2v1h-2zM18 7h2v1h-2zM0 8h2v1h-2zM8 8h2v1h-2zM18 8h2v1h-2zM0 9h2v1h-2zM7 9h4v1h-4zM18 9h2v1h-2zM0 10h2v1h-2zM7 10h4v1h-4zM18 10h2v1h-2zM0 11h2v1h-2zM5 11h8v1h-8zM17 11h3v1h-3zM0 12h2v1h-2zM5 12h8v1h-8zM17 12h3v1h-3zM0 13h2v1h-2zM4 13h10v1h-10zM16 13h3v1h-3zM0 14h18v1h-18zM0 15h18v1h-18zM0 16h20v1h-20zM1 17h19v1h-19z",
    restart: "M7 0h6v1h-6zM5 1h10v1h-10zM5 2h4v1h-4zM11 2h4v1h-4zM3 3h4v1h-4zM13 3h3v1h-3zM3 4h4v1h-4zM13 4h3v1h-3zM2 5h3v1h-3zM14 5h2v1h-2zM2 6h3v1h-3zM2 7h2v1h-2zM2 8h2v1h-2zM12 8h5v1h-5zM2 9h2v1h-2zM12 9h6v1h-6zM2 10h2v1h-2zM14 10h4v1h-4zM2 11h3v1h-3zM15 11h3v1h-3zM2 12h3v1h-3zM12 12h2v1h-2zM16 12h2v1h-2zM3 13h4v1h-4zM12 13h2v1h-2zM16 13h2v1h-2zM3 14h4v1h-4zM12 14h5v1h-5zM5 15h4v1h-4zM11 15h5v1h-5zM5 16h10v1h-10zM7 17h6v1h-6z",
    expand: "M1 0h5v1h-5zM14 0h5v1h-5zM0 1h6v1h-6zM14 1h6v1h-6zM0 2h4v1h-4zM16 2h4v1h-4zM0 3h3v1h-3zM17 3h3v1h-3zM0 4h2v1h-2zM4 4h2v1h-2zM14 4h2v1h-2zM18 4h2v1h-2zM0 5h2v1h-2zM4 5h2v1h-2zM14 5h2v1h-2zM18 5h2v1h-2zM0 14h2v1h-2zM4 14h2v1h-2zM14 14h2v1h-2zM18 14h2v1h-2zM0 15h2v1h-2zM4 15h2v1h-2zM14 15h2v1h-2zM18 15h2v1h-2zM0 16h3v1h-3zM17 16h3v1h-3zM0 17h4v1h-4zM16 17h4v1h-4zM0 18h6v1h-6zM14 18h6v1h-6zM1 19h5v1h-5zM14 19h5v1h-5z",
    reindeer: "M0 0h2v1h-2zM4 0h2v1h-2zM14 0h2v1h-2zM18 0h2v1h-2zM0 1h2v1h-2zM4 1h2v1h-2zM14 1h2v1h-2zM18 1h2v1h-2zM1 2h5v1h-5zM14 2h5v1h-5zM2 3h4v1h-4zM14 3h4v1h-4zM4 4h2v1h-2zM14 4h2v1h-2zM4 5h3v1h-3zM13 5h3v1h-3zM3 6h14v1h-14zM1 7h18v1h-18zM0 8h4v1h-4zM6 8h8v1h-8zM16 8h4v1h-4zM0 9h3v1h-3zM7 9h6v1h-6zM17 9h3v1h-3zM3 10h3v1h-3zM8 10h4v1h-4zM14 10h3v1h-3zM4 11h2v1h-2zM8 11h4v1h-4zM14 11h2v1h-2zM4 12h12v1h-12zM5 13h10v1h-10zM5 14h10v1h-10zM6 15h8v1h-8zM6 16h8v1h-8zM7 17h6v1h-6zM7 18h6v1h-6zM9 19h2v1h-2z",
    person: "M7 0h6v1h-6zM5 1h10v1h-10zM5 2h10v1h-10zM4 3h12v1h-12zM4 4h12v1h-12zM4 5h12v1h-12zM4 6h12v1h-12zM5 7h10v1h-10zM5 8h10v1h-10zM7 9h6v1h-6zM3 12h14v1h-14zM1 13h18v1h-18zM1 14h18v1h-18zM0 15h20v1h-20zM0 16h20v1h-20zM0 17h20v1h-20zM0 18h20v1h-20zM1 19h18v1h-18z"
}
  , kE = {
    star: "M4 0h2v1h-2zM4 1h2v1h-2zM3 2h4v1h-4zM0 3h10v1h-10zM1 4h8v1h-8zM2 5h6v1h-6zM2 6h6v1h-6zM1 7h3v1h-3zM6 7h3v1h-3zM1 8h2v1h-2zM7 8h2v1h-2zM1 9h1v1h-1zM8 9h1v1h-1z",
    check: "M9 1h1v1h-1zM8 2h2v1h-2zM7 3h2v1h-2zM1 4h1v1h-1zM6 4h2v1h-2zM1 5h2v1h-2zM5 5h2v1h-2zM2 6h4v1h-4zM3 7h2v1h-2z",
    music: "M3 0h7v1h-7zM3 1h7v1h-7zM3 2h2v1h-2zM9 2h1v1h-1zM3 3h1v1h-1zM9 3h1v1h-1zM3 4h1v1h-1zM9 4h1v1h-1zM3 5h1v1h-1zM9 5h1v1h-1zM1 6h3v1h-3zM7 6h3v1h-3zM0 7h4v1h-4zM6 7h4v1h-4zM0 8h4v1h-4zM6 8h4v1h-4zM1 9h2v1h-2zM7 9h2v1h-2z",
    mute: "M4 0h2v1h-2zM4 1h3v1h-3zM4 2h1v1h-1zM6 2h2v1h-2zM4 3h1v1h-1zM7 3h1v1h-1zM4 4h1v1h-1zM2 5h3v1h-3zM6 5h1v1h-1zM9 5h1v1h-1zM1 6h4v1h-4zM7 6h2v1h-2zM1 7h4v1h-4zM7 7h2v1h-2zM2 8h2v1h-2zM6 8h1v1h-1zM9 8h1v1h-1z",
    menu: "M0 1h10v1h-10zM0 2h10v1h-10zM0 4h10v1h-10zM0 5h10v1h-10zM0 7h10v1h-10zM0 8h10v1h-10z",
    map: "M3 0h4v1h-4zM2 1h6v1h-6zM1 2h3v1h-3zM6 2h3v1h-3zM1 3h2v1h-2zM7 3h2v1h-2zM1 4h3v1h-3zM6 4h3v1h-3zM2 5h6v1h-6zM3 6h4v1h-4zM4 7h2v1h-2zM4 8h2v1h-2zM3 9h4v1h-4z",
    stocking: "M1 0h6v1h-6zM1 1h6v1h-6zM2 2h4v1h-4zM2 3h4v1h-4zM2 4h4v1h-4zM2 5h5v1h-5zM2 6h7v1h-7zM2 7h8v1h-8zM3 8h7v1h-7zM4 9h4v1h-4z",
    back: "M6 0h2v1h-2zM5 1h2v1h-2zM4 2h2v1h-2zM3 3h2v1h-2zM2 4h2v1h-2zM2 5h2v1h-2zM3 6h2v1h-2zM4 7h2v1h-2zM5 8h2v1h-2zM6 9h2v1h-2z",
    next: "M2 0h2v1h-2zM3 1h2v1h-2zM4 2h2v1h-2zM5 3h2v1h-2zM6 4h2v1h-2zM6 5h2v1h-2zM5 6h2v1h-2zM4 7h2v1h-2zM3 8h2v1h-2zM2 9h2v1h-2z",
    close: "M1 0h2v1h-2zM7 0h2v1h-2zM1 1h3v1h-3zM6 1h3v1h-3zM2 2h6v1h-6zM3 3h4v1h-4zM3 4h4v1h-4zM2 5h6v1h-6zM1 6h3v1h-3zM6 6h3v1h-3zM1 7h2v1h-2zM7 7h2v1h-2z",
    lock: "M3 0h4v1h-4zM2 1h2v1h-2zM6 1h2v1h-2zM2 2h1v1h-1zM7 2h1v1h-1zM2 3h1v1h-1zM7 3h1v1h-1zM1 4h8v1h-8zM1 5h3v1h-3zM6 5h3v1h-3zM1 6h3v1h-3zM6 6h3v1h-3zM1 7h4v1h-4zM6 7h3v1h-3zM1 8h8v1h-8z",
    envelope: "M0 1h10v1h-10zM0 2h3v1h-3zM7 2h3v1h-3zM0 3h1v1h-1zM2 3h2v1h-2zM6 3h2v1h-2zM9 3h1v1h-1zM0 4h1v1h-1zM3 4h4v1h-4zM9 4h1v1h-1zM0 5h1v1h-1zM4 5h2v1h-2zM9 5h1v1h-1zM0 6h1v1h-1zM9 6h1v1h-1zM0 7h1v1h-1zM9 7h1v1h-1zM0 8h10v1h-10z",
    bell: "M4 0h2v1h-2zM3 1h4v1h-4zM2 2h6v1h-6zM2 3h6v1h-6zM2 4h6v1h-6zM1 5h8v1h-8zM1 6h8v1h-8zM0 7h10v1h-10zM4 8h2v1h-2zM4 9h1v1h-1z",
    snowflake: "M4 0h2v1h-2zM1 1h1v1h-1zM4 1h2v1h-2zM8 1h1v1h-1zM2 2h1v1h-1zM4 2h2v1h-2zM7 2h1v1h-1zM3 3h4v1h-4zM0 4h10v1h-10zM0 5h10v1h-10zM3 6h4v1h-4zM2 7h1v1h-1zM4 7h2v1h-2zM7 7h1v1h-1zM1 8h1v1h-1zM4 8h2v1h-2zM8 8h1v1h-1zM4 9h2v1h-2z",
    ornament: "M4 0h2v1h-2zM3 1h1v1h-1zM6 1h1v1h-1zM2 2h6v1h-6zM1 3h3v1h-3zM6 3h3v1h-3zM0 4h2v1h-2zM4 4h2v1h-2zM8 4h2v1h-2zM0 5h10v1h-10zM0 6h2v1h-2zM4 6h2v1h-2zM8 6h2v1h-2zM1 7h3v1h-3zM6 7h3v1h-3zM2 8h6v1h-6zM3 9h4v1h-4z",
    gift: "M2 0h2v1h-2zM6 0h2v1h-2zM3 1h1v1h-1zM6 1h1v1h-1zM0 2h10v1h-10zM0 3h10v1h-10zM0 4h5v1h-5zM6 4h4v1h-4zM4 5h1v1h-1zM1 6h4v1h-4zM6 6h3v1h-3zM1 7h4v1h-4zM6 7h3v1h-3zM1 8h4v1h-4zM6 8h3v1h-3zM1 9h8v1h-8z",
    cookie: "M3 0h4v1h-4zM3 1h4v1h-4zM4 2h2v1h-2zM1 3h8v1h-8zM0 4h2v1h-2zM3 4h4v1h-4zM8 4h2v1h-2zM3 5h4v1h-4zM3 6h4v1h-4zM2 7h2v1h-2zM6 7h2v1h-2zM1 8h2v1h-2zM7 8h2v1h-2zM1 9h2v1h-2zM7 9h2v1h-2z",
    tree: "M4 0h2v1h-2zM3 1h4v1h-4zM2 2h6v1h-6zM3 3h4v1h-4zM2 4h6v1h-6zM1 5h8v1h-8zM2 6h6v1h-6zM1 7h8v1h-8zM0 8h10v1h-10zM4 9h2v1h-2z",
    gallery: "M0 0h10v1h-10zM0 1h1v1h-1zM9 1h1v1h-1zM0 2h1v1h-1zM7 2h1v1h-1zM9 2h1v1h-1zM0 3h1v1h-1zM9 3h1v1h-1zM0 4h1v1h-1zM4 4h1v1h-1zM9 4h1v1h-1zM0 5h1v1h-1zM3 5h3v1h-3zM9 5h1v1h-1zM0 6h1v1h-1zM2 6h5v1h-5zM8 6h2v1h-2zM0 7h9v1h-9zM0 8h10v1h-10z",
    restart: "M3 0h4v1h-4zM2 1h2v1h-2zM6 1h2v1h-2zM1 2h2v1h-2zM7 2h1v1h-1zM1 3h1v1h-1zM1 4h1v1h-1zM6 4h3v1h-3zM1 5h1v1h-1zM7 5h2v1h-2zM1 6h2v1h-2zM6 6h1v1h-1zM8 6h1v1h-1zM2 7h2v1h-2zM6 7h2v1h-2zM3 8h4v1h-4z",
    expand: "M0 0h3v1h-3zM7 0h3v1h-3zM0 1h2v1h-2zM8 1h2v1h-2zM0 2h1v1h-1zM2 2h1v1h-1zM7 2h1v1h-1zM9 2h1v1h-1zM0 7h1v1h-1zM2 7h1v1h-1zM7 7h1v1h-1zM9 7h1v1h-1zM0 8h2v1h-2zM8 8h2v1h-2zM0 9h3v1h-3zM7 9h3v1h-3z",
    reindeer: "M0 0h1v1h-1zM2 0h1v1h-1zM7 0h1v1h-1zM9 0h1v1h-1zM1 1h2v1h-2zM7 1h2v1h-2zM2 2h1v1h-1zM7 2h1v1h-1zM1 3h8v1h-8zM0 4h2v1h-2zM3 4h4v1h-4zM8 4h2v1h-2zM2 5h1v1h-1zM4 5h2v1h-2zM7 5h1v1h-1zM2 6h6v1h-6zM3 7h4v1h-4zM3 8h4v1h-4zM4 9h2v1h-2z",
    person: "M3 0h4v1h-4zM2 1h6v1h-6zM2 2h6v1h-6zM2 3h6v1h-6zM3 4h4v1h-4zM1 6h8v1h-8zM0 7h10v1h-10zM0 8h10v1h-10zM0 9h10v1h-10z"
};
function pa({name: l, className: i="", size: s, small: o=!1, emboss: c=!1}) {
    o || (o = s !== void 0 && s <= 16);
    const u = o ? kE[l] : BE[l]
      , A = o ? 10 : 20;
    return m.jsxs("svg", {
        className: `ico ${o ? "sm" : ""} ${i}`,
        viewBox: `0 0 ${A} ${c ? A + 1 : A}`,
        "aria-hidden": "true",
        focusable: "false",
        shapeRendering: "crispEdges",
        style: {
            aspectRatio: c ? `${A} / ${A + 1}` : "1"
        },
        children: [c && m.jsx("path", {
            d: u,
            transform: "translate(0 1)",
            className: "ico-shade"
        }), m.jsx("path", {
            d: u,
            fill: "currentColor"
        })]
    })
}
const Gm = {
    postOffice: "envelope",
    bellTower: "bell",
    icePond: "snowflake",
    stable: "reindeer",
    workshop: "gift",
    bakery: "cookie",
    square: "tree"
};
function Os({name: l}) {
    return m.jsx(pa, {
        name: l,
        emboss: !0,
        className: "gbtn-ico"
    })
}
const en = l => aa(`assets/px/${l}.png`)
  , ao = (l="px") => i => {
    const s = i.currentTarget
      , o = l === "px" ? "var(--px)" : l === "sm" ? "var(--px-sm)" : `var(--${l}, var(--px))`;
    s.style.width = `calc(${o} * ${s.naturalWidth})`,
    s.style.height = "auto",
    s.style.visibility = "visible"
}
;
function De({name: l, alt: i="", className: s="", style: o, native: c}) {
    const [u,A] = T.useState(!0);
    if (!u)
        return null;
    const f = c ? {
        visibility: "hidden",
        maxWidth: "none",
        ...o
    } : o;
    return m.jsx("img", {
        className: `art ${c ? "native" : ""} ${s}`,
        src: en(l),
        alt: i,
        draggable: !1,
        onError: () => A(!1),
        onLoad: c ? ao(c === !0 ? "px" : c) : void 0,
        style: f
    })
}
function ih(l, i, s) {
    const [o,c] = T.useState(0);
    return T.useLayoutEffect( () => {
        var E;
        const u = l.current;
        if (!u)
            return;
        let A = 0
          , f = 0;
        c(0);
        const d = () => {
            f = 0;
            const C = l.current;
            !C || !C.clientWidth || C.scrollWidth > C.clientWidth + 1 && (A === 0 || A === 1 && i) && c(++A)
        }
          , g = () => f || (f = requestAnimationFrame(d))
          , y = new ResizeObserver(g);
        y.observe(u),
        u.parentElement && y.observe(u.parentElement);
        const b = () => {
            A = 0,
            c(0),
            g()
        }
        ;
        return addEventListener("resize", b),
        (E = document.fonts) == null || E.ready.then(g),
        g(),
        () => {
            y.disconnect(),
            cancelAnimationFrame(f),
            removeEventListener("resize", b)
        }
    }
    , [l, i, s]),
    o
}
function Xe({kind: l="primary", children: i, onClick: s, disabled: o, className: c="", sfx: u="ui-select", short: A}) {
    const f = T.useRef(null)
      , d = ih(f, A !== void 0, typeof i == "string" || typeof i == "number" ? i : "node");
    return m.jsx("button", {
        type: "button",
        className: `btn btn-${l} ${d ? "fit-s" : ""} ${c}`,
        disabled: o,
        onClick: () => {
            u && re.sfx(u, .7),
            s == null || s()
        }
        ,
        children: m.jsx("span", {
            ref: f,
            children: d === 2 && A !== void 0 ? A : i
        })
    })
}
const IE = {
    back: "back",
    close: "close",
    music: "music",
    mute: "mute",
    menu: "menu",
    base: "star"
};
function wE({icon: l, label: i, onClick: s, className: o="", children: c}) {
    return m.jsxs("button", {
        type: "button",
        className: `ibtn on-paper ${o}`,
        "aria-label": i,
        title: i,
        onPointerEnter: u => u.pointerType === "mouse" && re.sfx("tick", .15, 1.3),
        onClick: () => {
            re.sfx(l === "back" || l === "close" ? "ui-back" : "ui-select", .6),
            s == null || s()
        }
        ,
        children: [m.jsx(Os, {
            name: IE[l]
        }), c]
    })
}
function Kp(l) {
    T.useEffect( () => {
        const i = l.current;
        if (!i)
            return;
        const s = () => {
            i.classList.toggle("fade-up", i.scrollTop > 1),
            i.classList.toggle("fade-down", i.scrollTop + i.clientHeight < i.scrollHeight - 1)
        }
        ;
        s(),
        i.addEventListener("scroll", s, {
            passive: !0
        });
        const o = new ResizeObserver(s);
        o.observe(i);
        const c = new MutationObserver( () => {
            o.disconnect(),
            o.observe(i);
            for (const u of i.children)
                o.observe(u);
            s()
        }
        );
        c.observe(i, {
            childList: !0,
            subtree: !0
        });
        for (const u of i.children)
            o.observe(u);
        return () => {
            i.removeEventListener("scroll", s),
            o.disconnect(),
            c.disconnect()
        }
    }
    , [l])
}
function sh({title: l, kicker: i, onClose: s, onSkip: sk, children: o, className: c="", closeLabel: u=M("sheet.back"), footer: A}) {
    const f = T.useRef(null);
    return T.useEffect( () => {
        var d;
        (d = f.current) == null || d.scrollTo(0, 0)
    }
    , [l]),
    Kp(f),
    m.jsx("div", {
        className: `sheet ${c}`,
        role: "dialog",
        "aria-modal": "true",
        children: m.jsxs("div", {
            className: "sheet-card",
            children: [m.jsxs("header", {
                className: "sheet-head",
                children: [sk && m.jsx("button", {
                    type: "button",
                    className: "sheet-skip",
                    onClick: () => {
                        re.sfx("ui-select", .45),
                        sk()
                    },
                    children: M("dialog.skip")
                }), s && m.jsx(wE, {
                    icon: "back",
                    label: u,
                    onClick: s,
                    className: "sheet-back"
                }), m.jsxs("div", {
                    className: "sheet-titles",
                    children: [i && m.jsx("div", {
                        className: "kicker",
                        children: i
                    }), m.jsx("h2", {
                        className: `sheet-title ${typeof l == "string" && l.length > 12 ? "long" : ""}`,
                        children: l
                    })]
                })]
            }), m.jsx("div", {
                className: "sheet-body",
                ref: f,
                children: o
            }), A && m.jsx("footer", {
                className: "sheet-foot",
                children: A
            })]
        })
    })
}
function Yp({src: l, onClose: i}) {
    const s = T.useRef(i);
    s.current = i,
    T.useEffect( () => {
        re.sfx("ui-select", .5);
        const u = () => {
            re.sfx("ui-back", .5),
            s.current()
        }
          , A = f => {
            f.key === "Escape" && (f.stopPropagation(),
            u())
        }
        ;
        return window.addEventListener("keydown", A, !0),
        () => window.removeEventListener("keydown", A, !0)
    }
    , []);
    const o = () => {
        re.sfx("ui-back", .5),
        i()
    }
      , c = u => u.stopPropagation();
    return CE.createPortal(m.jsxs("div", {
        className: "lightbox",
        role: "dialog",
        "aria-modal": "true",
        onClick: o,
        onPointerDown: c,
        onPointerUp: c,
        children: [m.jsx("figure", {
            className: "lb-print",
            children: m.jsx("img", {
                src: l,
                alt: "",
                draggable: !1
            })
        }), m.jsx("button", {
            type: "button",
            className: "ibtn lb-close",
            "aria-label": M("menu.close"),
            title: M("menu.close"),
            onPointerEnter: u => u.pointerType === "mouse" && re.sfx("tick", .15, 1.3),
            onClick: u => {
                u.stopPropagation(),
                o()
            }
            ,
            children: m.jsx(Os, {
                name: "close"
            })
        })]
    }), document.body)
}
function Jp({v: l, autoPlay: i=!1, onEnded: s}) {
    const [o,c] = T.useState(null);
    return T.useEffect( () => {
        if (!l.poster)
            return;
        let u = !0;
        const A = new Image;
        return A.onload = () => u && A.naturalHeight && c(f => f ?? A.naturalWidth / A.naturalHeight),
        A.src = l.poster,
        () => {
            u = !1
        }
    }
    , [l.poster]),
    m.jsx("div", {
        className: "vid-frame",
        style: {
            "--ar": String(o ?? 16 / 9)
        },
        children: m.jsx("video", {
            src: l.src,
            poster: l.poster || void 0,
            controls: !0,
            playsInline: !0,
            autoPlay: i,
            preload: i ? "auto" : "none",
            onLoadedMetadata: u => {
                const A = u.currentTarget;
                A.videoWidth && A.videoHeight && c(A.videoWidth / A.videoHeight)
            }
            ,
            onPlay: () => re.duck(!0, "video"),
            onPause: () => re.duck(!1, "video"),
            onEnded: () => {
                re.duck(!1, "video"),
                s == null || s()
            }
        })
    })
}
function ME(l, i=420, s=200, o=!0) {
    const [c,u] = T.useState(0);
    return T.useEffect( () => {
        if (!o)
            return;
        u(0);
        let A = 0
          , f = window.setTimeout(function d() {
            A++,
            u(A),
            A < l && (f = window.setTimeout(d, i))
        }, s);
        return () => clearTimeout(f)
    }
    , [l, i, s, o]),
    c
}
function Lm(l, i) {
    if (l <= Math.min(4, i))
        return Math.max(1, l);
    let s = i
      , o = -1;
    for (let c = i; c >= 3; c--) {
        if (l % c === 0)
            return c;
        const u = l % c / c;
        u > o && (o = u,
        s = c)
    }
    return s
}
function QE({gift: l, onStart: i}) {
    const [s,o] = T.useState(!1)
      , c = () => {
        s || (o(!0),
        re.sfx("chime", .5),
        setTimeout(i, 620))
    }
    ;
    return T.useEffect( () => {
        if (!Ga)
            return;
        const u = setTimeout(c, 700);
        return () => clearTimeout(u)
    }
    , []),
    m.jsx("div", {
        className: `cover ${s ? "out" : ""}`,
        role: "dialog",
        "aria-label": M("cover.title"),
        children: m.jsxs("div", {
            className: "cover-inner",
            children: [m.jsx(De, {
                name: "cover-crest",
                className: "cover-crest",
                native: !0
            }), m.jsxs("h1", {
                className: "cover-title",
                children: [m.jsx("span", {
                    className: "cover-santa",
                    children: "Santa’s"
                }), m.jsx("span", {
                    className: "cover-name",
                    children: "Christmas Parcel"
                })]
            }), m.jsx("p", {
                className: "cover-tag",
                children: M("cover.tag")
            }), m.jsx(Xe, {
                className: "cover-go",
                sfx: null,
                onClick: c,
                children: M("cover.start")
            }), m.jsx("p", {
                className: "cover-hint",
                children: M("cover.hint")
            })]
        })
    })
}
const Di = l => aa(`assets/px/${l}.png`)
  , xE = ["m5", "f6"]
  , Vp = l => {
    const i = ma ? na.get(l) : null;
    return i && lo.includes(i) ? i : null
}
  , Xp = l => l ? oi[l] : lo;
function Um(l, i) {
    return l.art ? {
        name: l.name,
        gender: l.gender ?? Ls(i),
        look: null,
        idle: `${l.art}-idle.png`,
        cheer: `${l.art}-cheer.png`,
        face: `${l.art}-face.png`,
        fig: `${l.art}-fig.webp`,
        height: 4.9
    } : {
        name: l.name,
        gender: Ls(i),
        look: i,
        idle: Di(`cast-${i}-idle`),
        cheer: Di(`cast-${i}-cheer`),
        face: Di(`cast-${i}-face`),
        fig: aa(`assets/3d/cast/${i}.webp`),
        height: xE.includes(i) ? 3.9 : i[0] === "f" ? 4.7 : 4.95
    }
}
const lh = (l, i) => l.cast.sender.art ? null : Vp("slook") ?? l.cast.sender.look ?? i.senderLook ?? null
  , Wp = (l, i) => l.cast.recipient.art ? null : Vp("look") ?? l.cast.recipient.look ?? i.look ?? null;
function Sr(l, i) {
    const s = [];
    return !l.cast.recipient.art && !Wp(l, i) && s.push("r"),
    !l.cast.sender.art && !lh(l, i) && s.push("s"),
    s
}
function _m(l, i) {
    const s = l.cast.sender.gender ?? "m"
      , o = lh(l, i) ?? oi[s][0]
      , c = l.cast.recipient.gender ?? (Ls(o) === "m" ? "f" : "m")
      , u = Wp(l, i) ?? oi[c][0];
    return {
        s: Um(l.cast.sender, o),
        r: Um(l.cast.recipient, u)
    }
}
function SE(l, i) {
    const s = Sr(l, i);
    if (!s.length)
        return;
    const o = s[0] === "r" ? Xp(l.cast.recipient.gender) : lo;
    for (const u of o)
        new Image().src = Di(`cast-${u}-idle`);
    new Image().src = Di(`cast-${o[0]}-cheer`);
    const c = lh(l, i);
    c && (new Image().src = Di(`cast-${c}-idle`)),
    new Image().src = Di("title-banner")
}
const oA = l => aa(`assets/px/${l}.png`);
function rA({src: l, scale: i, className: s=""}) {
    return m.jsx("img", {
        className: `cp-sprite ${s}`,
        src: l,
        alt: "",
        draggable: !1,
        onLoad: ao(i),
        style: {
            visibility: "hidden",
            maxWidth: "none"
        }
    }, l)
}
function zE({step: l, gender: i, name: s, partner: o, initial: c, onPick: u}) {
    const [A,f] = T.useState(i ?? (c ? Ls(c) : (o == null ? void 0 : o.gender) === "m" ? "f" : "m"))
      , d = i ? oi[i] : oi[A]
      , [g,y] = T.useState(c && d.includes(c) ? c : d[0])
      , [nm,setNm] = T.useState(s || "")
      , [b,E] = T.useState(!1)
      , C = T.useRef([]);
    T.useEffect( () => {
        for (const B of Xp(i))
            for (const R of ["idle", "cheer"])
                new Image().src = oA(`cast-${B}-${R}`)
    }
    , [i]);
    const k = (B, R=!1) => {
        var G;
        B !== g && (y(B),
        re.sfx("tick", .45),
        R && ((G = C.current[d.indexOf(B)]) == null || G.focus()))
    }
      , w = B => {
        B !== A && (f(B),
        y(oi[B][0]),
        re.sfx("page", .4))
    }
      , j = () => {
        b || (E(!0),
        re.sfx("confirm", .6),
        setTimeout( () => u(g, nm.trim()), 520))
    }
    ;
    T.useEffect( () => {
        const B = R => {
            if (R.target && (R.target.tagName === "INPUT" || R.target.tagName === "TEXTAREA"))
                return;
            const G = d.indexOf(g)
              , U = 3
              , se = N => {
                R.preventDefault(),
                k(d[(N + d.length) % d.length], !0)
            }
            ;
            R.key === "ArrowRight" ? se(G + 1) : R.key === "ArrowLeft" ? se(G - 1) : R.key === "ArrowDown" ? se(G + U) : R.key === "ArrowUp" && se(G - U)
        }
        ;
        return window.addEventListener("keydown", B),
        () => window.removeEventListener("keydown", B)
    }
    ),
    T.useEffect( () => {
        if (!Ga)
            return;
        const B = setTimeout(j, 900);
        return () => clearTimeout(B)
    }
    , []);
    const Q = l === "r" ? o ? M("cast.lead", {
        teman: o.name
    }) : M("cast.leadAlone") : M("cast.leadSender", {
        teman: nm.trim() || s
    });
    return m.jsx("div", {
        className: `cp ${b ? "out" : ""}`,
        role: "dialog",
        "aria-modal": "true",
        "aria-label": M(l === "r" ? "cast.title" : "cast.titleSender"),
        children: m.jsxs("div", {
            className: "cp-inner",
            children: [m.jsxs("header", {
                className: "cp-head",
                children: [m.jsx("div", {
                    className: "kicker cp-kicker",
                    children: M("cast.kicker")
                }), m.jsx("h2", {
                    className: "sheet-title cp-title",
                    children: M(l === "r" ? "cast.title" : "cast.titleSender")
                }), m.jsx("p", {
                    className: "cp-lead",
                    children: Q
                }), m.jsxs("label", {
                    className: "cp-name-wrap",
                    children: [m.jsx("span", {
                        className: "cp-name-label",
                        children: l === "r" ? Pa.language === "en" ? "Recipient Name" : "Nama Penerima" : Pa.language === "en" ? "Sender Name" : "Nama Pengirim"
                    }), m.jsx("input", {
                        type: "text",
                        className: "cp-name-input",
                        value: nm,
                        maxLength: l === "r" ? fe.recipient : fe.sender,
                        placeholder: l === "r" ? Pa.language === "en" ? "Enter name..." : "Tulis nama penerima..." : Pa.language === "en" ? "Enter sender name..." : "Tulis nama pengirim...",
                        onChange: R => setNm(R.target.value),
                        onKeyDown: R => {
                            R.key === "Enter" && (R.preventDefault(),
                            j())
                        }
                    })]
                })]
            }), m.jsxs("div", {
                className: "cp-stage",
                "aria-hidden": "true",
                children: [o && m.jsxs("figure", {
                    className: "cp-who cp-partner",
                    children: [m.jsx(rA, {
                        src: o.idle,
                        scale: "cpb"
                    }), m.jsx("figcaption", {
                        className: "cp-plate",
                        children: o.name
                    })]
                }), m.jsxs("figure", {
                    className: "cp-who cp-me",
                    children: [m.jsx(rA, {
                        src: oA(`cast-${g}-cheer`),
                        scale: "cpb"
                    }), m.jsx("figcaption", {
                        className: "cp-plate gold",
                        children: nm.trim() || s || M(l === "r" ? "cast.you" : "cast.them")
                    })]
                }, g)]
            }), !i && m.jsx("div", {
                className: "cp-tabs",
                role: "tablist",
                children: ["m", "f"].map(B => m.jsx("button", {
                    type: "button",
                    role: "tab",
                    "aria-selected": A === B,
                    className: `cp-tab ${A === B ? "on" : ""}`,
                    onClick: () => w(B),
                    children: M(B === "m" ? "cast.men" : "cast.women")
                }, B))
            }), m.jsx("div", {
                className: "cp-grid",
                role: "radiogroup",
                "aria-label": M(l === "r" ? "cast.title" : "cast.titleSender"),
                children: d.map( (B, R) => m.jsx("button", {
                    ref: G => {
                        C.current[R] = G
                    }
                    ,
                    type: "button",
                    role: "radio",
                    "aria-checked": g === B,
                    "aria-label": M("cast.look", {
                        n: R + 1
                    }),
                    className: `cp-tile ${g === B ? "on" : ""}`,
                    onClick: () => k(B),
                    children: m.jsx(rA, {
                        src: oA(`cast-${B}-idle`),
                        scale: "cpt"
                    })
                }, B))
            }), m.jsx(Xe, {
                className: "cp-go",
                sfx: null,
                onClick: j,
                children: M(l === "r" ? "cast.go" : "cast.goSender")
            })]
        })
    })
}
const In = document
  , TE = () => matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches || navigator.standalone === !0
  , DE = () => !!(In.fullscreenEnabled || In.webkitFullscreenEnabled)
  , Pp = () => !!(In.fullscreenElement || In.webkitFullscreenElement) || TE();
function Zp() {
    var i;
    if (Pp() || !DE())
        return;
    const l = document.documentElement;
    try {
        l.requestFullscreen ? l.requestFullscreen({
            navigationUI: "hide"
        }).catch( () => {}
        ) : (i = l.webkitRequestFullscreen) == null || i.call(l)
    } catch {}
}
function RE() {
    var l;
    try {
        In.fullscreenElement ? In.exitFullscreen().catch( () => {}
        ) : (l = In.webkitExitFullscreen) == null || l.call(In)
    } catch {}
}
function NE(l, i, s=!1) {
    if (l === i)
        return !0;
    try {
        const o = new URL(l);
        return o.protocol === "https:" && (o.hostname === "heytml.com" || o.hostname.endsWith(".heytml.com")) ? !0 : s && ["localhost", "127.0.0.1"].includes(o.hostname)
    } catch {
        return !1
    }
}
function jE(l, i=!1) {
    let s, o = "", c = "";
    const u = (f, d={}) => {
        if (window.parent !== window)
            try {
                window.parent.postMessage({
                    type: f,
                    ...d
                }, s ?? "*")
            } catch {}
    }
      , A = f => {
        if (f.source !== window.parent || !NE(f.origin, location.origin, i))
            return;
        const d = f.data;
        if (!(!d || typeof d != "object"))
            if (s = f.origin,
            d.type === "HEYTML_STUDIO_UPDATE" && d.payload && typeof d.payload == "object") {
                let g;
                try {
                    g = JSON.stringify(d.payload)
                } catch {
                    return
                }
                if (g === o)
                    return;
                o = g,
                l.update(d.payload)
            } else
                d.type === "HEYTML_PREVIEW_MUTE" && typeof d.muted == "boolean" ? l.mute(d.muted) : d.type === "HEYTML_CHRISTMASPARCEL_JUMP" && typeof d.to == "string" && l.jump(d.to)
    }
    ;
    return window.addEventListener("message", A),
    u("HEYTML_PREVIEW_READY"),
    {
        stage(f) {
            f !== c && (c = f,
            u("HEYTML_CHRISTMASPARCEL_STAGE", {
                stage: f
            }))
        },
        dispose() {
            window.removeEventListener("message", A)
        }
    }
}
const GE = l => typeof l.schema == "number" || "recipient" in l && typeof l.recipient == "string"
  , Hm = l => {
    if (typeof l == "string")
        return l;
    if (Ra(l) && typeof l.name == "string")
        return l.name
}
;
function LE(l) {
    if (Array.isArray(l))
        return l.filter(Ra).map(i => ({
            src: i.src ?? i.file ?? i.url ?? "",
            title: i.title ?? "",
            artist: i.artist ?? ""
        }))
}
function UE(l) {
    if (!Ra(l))
        return {};
    if (GE(l))
        return l;
    const s = {
        schema: 1,
        ...Ra(l.christmasparcel) ? {
            ...l.christmasparcel
        } : {}
    };
    typeof l.language == "string" && s.language === void 0 && (s.language = l.language);
    const o = Hm(l.recipient)
      , c = Hm(l.sender);
    o !== void 0 && s.recipient === void 0 && (s.recipient = o),
    c !== void 0 && s.sender === void 0 && (s.sender = c);
    const u = LE(l.playlist);
    u && s.tracks === void 0 && (s.tracks = u);
    const A = Ra(l.features) ? l.features : {};
    return typeof A.noWatermark == "boolean" && (s.features = {
        ...Ra(s.features) ? s.features : {},
        watermark: !A.noWatermark
    }),
    s.demo = !1,
    s
}
const _E = ["ritual", "cast", "opening", "hub", "prolog", "postoffice", "belltower", "icepond", "stable", "workshop", "bakery", "square", "treecards", "letter", "video", "ending", "stocking", "gallery"]
  , HE = l => typeof l == "string" && _E.includes(l)
  , OE = {
    ornament: "stable"
}
  , Br = l => HE(l) ? l : typeof l == "string" ? OE[l] ?? null : null
  , FE = "modulepreload"
  , qE = function(l) {
    return "/" + l
}
  , Om = {}
  , KE = function(i, s, o) {
    let c = Promise.resolve();
    if (s && s.length > 0) {
        let d = function(g) {
            return Promise.all(g.map(y => Promise.resolve(y).then(b => ({
                status: "fulfilled",
                value: b
            }), b => ({
                status: "rejected",
                reason: b
            }))))
        };
        document.getElementsByTagName("link");
        const A = document.querySelector("meta[property=csp-nonce]")
          , f = (A == null ? void 0 : A.nonce) || (A == null ? void 0 : A.getAttribute("nonce"));
        c = d(s.map(g => {
            if (g = qE(g),
            g in Om)
                return;
            Om[g] = !0;
            const y = g.endsWith(".css")
              , b = y ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${g}"]${b}`))
                return;
            const E = document.createElement("link");
            if (E.rel = y ? "stylesheet" : FE,
            y || (E.as = "script"),
            E.crossOrigin = "",
            E.href = g,
            f && E.setAttribute("nonce", f),
            document.head.appendChild(E),
            y)
                return new Promise( (C, k) => {
                    E.addEventListener("load", C),
                    E.addEventListener("error", () => k(new Error(`Unable to preload CSS for ${g}`)))
                }
                )
        }
        ))
    }
    function u(A) {
        const f = new Event("vite:preloadError",{
            cancelable: !0
        });
        if (f.payload = A,
        window.dispatchEvent(f),
        !f.defaultPrevented)
            throw A
    }
    return c.then(A => {
        for (const f of A || [])
            f.status === "rejected" && u(f.reason);
        return i().catch(u)
    }
    )
};
function $p(l, i=!1) {
    const s = l[0].index !== null
      , o = new Set(Object.keys(l[0].attributes))
      , c = new Set(Object.keys(l[0].morphAttributes))
      , u = {}
      , A = {}
      , f = l[0].morphTargetsRelative
      , d = new _i;
    let g = 0;
    for (let y = 0; y < l.length; ++y) {
        const b = l[y];
        let E = 0;
        if (s !== (b.index !== null))
            return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + y + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),
            null;
        for (const C in b.attributes) {
            if (!o.has(C))
                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + y + '. All geometries must have compatible attributes; make sure "' + C + '" attribute exists among all geometries, or in none of them.'),
                null;
            u[C] === void 0 && (u[C] = []),
            u[C].push(b.attributes[C]),
            E++
        }
        if (E !== o.size)
            return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + y + ". Make sure all geometries have the same number of attributes."),
            null;
        if (f !== b.morphTargetsRelative)
            return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + y + ". .morphTargetsRelative must be consistent throughout all geometries."),
            null;
        for (const C in b.morphAttributes) {
            if (!c.has(C))
                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + y + ".  .morphAttributes must be consistent throughout all geometries."),
                null;
            A[C] === void 0 && (A[C] = []),
            A[C].push(b.morphAttributes[C])
        }
        if (i) {
            let C;
            if (s)
                C = b.index.count;
            else if (b.attributes.position !== void 0)
                C = b.attributes.position.count;
            else
                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + y + ". The geometry must have either an index or a position attribute"),
                null;
            d.addGroup(g, C, y),
            g += C
        }
    }
    if (s) {
        let y = 0;
        const b = [];
        for (let E = 0; E < l.length; ++E) {
            const C = l[E].index;
            for (let k = 0; k < C.count; ++k)
                b.push(C.getX(k) + y);
            y += l[E].attributes.position.count
        }
        d.setIndex(b)
    }
    for (const y in u) {
        const b = Fm(u[y]);
        if (!b)
            return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + y + " attribute."),
            null;
        d.setAttribute(y, b)
    }
    for (const y in A) {
        const b = A[y][0].length;
        if (b === 0)
            break;
        d.morphAttributes = d.morphAttributes || {},
        d.morphAttributes[y] = [];
        for (let E = 0; E < b; ++E) {
            const C = [];
            for (let w = 0; w < A[y].length; ++w)
                C.push(A[y][w][E]);
            const k = Fm(C);
            if (!k)
                return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + y + " morphAttribute."),
                null;
            d.morphAttributes[y].push(k)
        }
    }
    return d
}
function Fm(l) {
    let i, s, o, c = -1, u = 0;
    for (let g = 0; g < l.length; ++g) {
        const y = l[g];
        if (i === void 0 && (i = y.array.constructor),
        i !== y.array.constructor)
            return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),
            null;
        if (s === void 0 && (s = y.itemSize),
        s !== y.itemSize)
            return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),
            null;
        if (o === void 0 && (o = y.normalized),
        o !== y.normalized)
            return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),
            null;
        if (c === -1 && (c = y.gpuType),
        c !== y.gpuType)
            return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),
            null;
        u += y.count * s
    }
    const A = new i(u)
      , f = new Ri(A,s,o);
    let d = 0;
    for (let g = 0; g < l.length; ++g) {
        const y = l[g];
        if (y.isInterleavedBufferAttribute) {
            const b = d / s;
            for (let E = 0, C = y.count; E < C; E++)
                for (let k = 0; k < s; k++) {
                    const w = y.getComponent(E, k);
                    f.setComponent(E + b, k, w)
                }
        } else
            A.set(y.array, d);
        d += y.count * s
    }
    return c !== void 0 && (f.gpuType = c),
    f
}
function q2(l, i=1e-4) {
    i = Math.max(i, Number.EPSILON);
    const s = {}
      , o = l.getIndex()
      , c = l.getAttribute("position")
      , u = o ? o.count : c.count;
    let A = 0;
    const f = Object.keys(l.attributes)
      , d = {}
      , g = {}
      , y = []
      , b = ["getX", "getY", "getZ", "getW"]
      , E = ["setX", "setY", "setZ", "setW"];
    for (let B = 0, R = f.length; B < R; B++) {
        const G = f[B]
          , U = l.attributes[G];
        d[G] = new U.constructor(new U.array.constructor(U.count * U.itemSize),U.itemSize,U.normalized);
        const se = l.morphAttributes[G];
        se && (g[G] || (g[G] = []),
        se.forEach( (N, K) => {
            const ie = new N.array.constructor(N.count * N.itemSize);
            g[G][K] = new N.constructor(ie,N.itemSize,N.normalized)
        }
        ))
    }
    const C = i * .5
      , k = Math.log10(1 / i)
      , w = Math.pow(10, k)
      , j = C * w;
    for (let B = 0; B < u; B++) {
        const R = o ? o.getX(B) : B;
        let G = "";
        for (let U = 0, se = f.length; U < se; U++) {
            const N = f[U]
              , K = l.getAttribute(N)
              , ie = K.itemSize;
            for (let Y = 0; Y < ie; Y++)
                G += `${~~(K[b[Y]](R) * w + j)},`
        }
        if (G in s)
            y.push(s[G]);
        else {
            for (let U = 0, se = f.length; U < se; U++) {
                const N = f[U]
                  , K = l.getAttribute(N)
                  , ie = l.morphAttributes[N]
                  , Y = K.itemSize
                  , Z = d[N]
                  , oe = g[N];
                for (let X = 0; X < Y; X++) {
                    const ne = b[X]
                      , ce = E[X];
                    if (Z[ce](A, K[ne](R)),
                    ie)
                        for (let z = 0, W = ie.length; z < W; z++)
                            oe[z][ce](A, ie[z][ne](R))
                }
            }
            s[G] = A,
            y.push(A),
            A++
        }
    }
    const Q = l.clone();
    for (const B in l.attributes) {
        const R = d[B];
        if (Q.setAttribute(B, new R.constructor(R.array.slice(0, A * R.itemSize),R.itemSize,R.normalized)),
        B in g)
            for (let G = 0; G < g[B].length; G++) {
                const U = g[B][G];
                Q.morphAttributes[B][G] = new U.constructor(U.array.slice(0, A * U.itemSize),U.itemSize,U.normalized)
            }
    }
    return Q.setIndex(y),
    Q
}
function qm(l, i) {
    if (i === gy)
        return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),
        l;
    if (i === DA || i === gp) {
        let s = l.getIndex();
        if (s === null) {
            const A = []
              , f = l.getAttribute("position");
            if (f !== void 0) {
                for (let d = 0; d < f.count; d++)
                    A.push(d);
                l.setIndex(A),
                s = l.getIndex()
            } else
                return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),
                l
        }
        const o = s.count - 2
          , c = [];
        if (i === DA)
            for (let A = 1; A <= o; A++)
                c.push(s.getX(0)),
                c.push(s.getX(A)),
                c.push(s.getX(A + 1));
        else
            for (let A = 0; A < o; A++)
                A % 2 === 0 ? (c.push(s.getX(A)),
                c.push(s.getX(A + 1)),
                c.push(s.getX(A + 2))) : (c.push(s.getX(A + 2)),
                c.push(s.getX(A + 1)),
                c.push(s.getX(A)));
        c.length / 3 !== o && console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");
        const u = l.clone();
        return u.setIndex(c),
        u.clearGroups(),
        u
    } else
        return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:", i),
        l
}
class YE extends dp {
    constructor(i) {
        super(i),
        this.dracoLoader = null,
        this.ktx2Loader = null,
        this.meshoptDecoder = null,
        this.pluginCallbacks = [],
        this.register(function(s) {
            return new PE(s)
        }),
        this.register(function(s) {
            return new ZE(s)
        }),
        this.register(function(s) {
            return new oC(s)
        }),
        this.register(function(s) {
            return new rC(s)
        }),
        this.register(function(s) {
            return new cC(s)
        }),
        this.register(function(s) {
            return new eC(s)
        }),
        this.register(function(s) {
            return new tC(s)
        }),
        this.register(function(s) {
            return new aC(s)
        }),
        this.register(function(s) {
            return new nC(s)
        }),
        this.register(function(s) {
            return new WE(s)
        }),
        this.register(function(s) {
            return new iC(s)
        }),
        this.register(function(s) {
            return new $E(s)
        }),
        this.register(function(s) {
            return new lC(s)
        }),
        this.register(function(s) {
            return new sC(s)
        }),
        this.register(function(s) {
            return new VE(s)
        }),
        this.register(function(s) {
            return new uC(s)
        }),
        this.register(function(s) {
            return new AC(s)
        })
    }
    load(i, s, o, c) {
        const u = this;
        let A;
        if (this.resourcePath !== "")
            A = this.resourcePath;
        else if (this.path !== "") {
            const g = Xl.extractUrlBase(i);
            A = Xl.resolveURL(g, this.path)
        } else
            A = Xl.extractUrlBase(i);
        this.manager.itemStart(i);
        const f = function(g) {
            c ? c(g) : console.error(g),
            u.manager.itemError(i),
            u.manager.itemEnd(i)
        }
          , d = new Wl(this.manager);
        d.setPath(this.path),
        d.setResponseType("arraybuffer"),
        d.setRequestHeader(this.requestHeader),
        d.setWithCredentials(this.withCredentials),
        d.load(i, function(g) {
            try {
                u.parse(g, A, function(y) {
                    s(y),
                    u.manager.itemEnd(i)
                }, f)
            } catch (y) {
                f(y)
            }
        }, o, f)
    }
    setDRACOLoader(i) {
        return this.dracoLoader = i,
        this
    }
    setKTX2Loader(i) {
        return this.ktx2Loader = i,
        this
    }
    setMeshoptDecoder(i) {
        return this.meshoptDecoder = i,
        this
    }
    register(i) {
        return this.pluginCallbacks.indexOf(i) === -1 && this.pluginCallbacks.push(i),
        this
    }
    unregister(i) {
        return this.pluginCallbacks.indexOf(i) !== -1 && this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(i), 1),
        this
    }
    parse(i, s, o, c) {
        let u;
        const A = {}
          , f = {}
          , d = new TextDecoder;
        if (typeof i == "string")
            u = JSON.parse(i);
        else if (i instanceof ArrayBuffer)
            if (d.decode(new Uint8Array(i,0,4)) === eb) {
                try {
                    A[je.KHR_BINARY_GLTF] = new hC(i)
                } catch (b) {
                    c && c(b);
                    return
                }
                u = JSON.parse(A[je.KHR_BINARY_GLTF].content)
            } else
                u = JSON.parse(d.decode(i));
        else
            u = i;
        if (u.asset === void 0 || u.asset.version[0] < 2) {
            c && c(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));
            return
        }
        const g = new IC(u,{
            path: s || this.resourcePath || "",
            crossOrigin: this.crossOrigin,
            requestHeader: this.requestHeader,
            manager: this.manager,
            ktx2Loader: this.ktx2Loader,
            meshoptDecoder: this.meshoptDecoder
        });
        g.fileLoader.setRequestHeader(this.requestHeader);
        for (let y = 0; y < this.pluginCallbacks.length; y++) {
            const b = this.pluginCallbacks[y](g);
            b.name || console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),
            f[b.name] = b,
            A[b.name] = !0
        }
        if (u.extensionsUsed)
            for (let y = 0; y < u.extensionsUsed.length; ++y) {
                const b = u.extensionsUsed[y]
                  , E = u.extensionsRequired || [];
                switch (b) {
                case je.KHR_MATERIALS_UNLIT:
                    A[b] = new XE;
                    break;
                case je.KHR_DRACO_MESH_COMPRESSION:
                    A[b] = new fC(u,this.dracoLoader);
                    break;
                case je.KHR_TEXTURE_TRANSFORM:
                    A[b] = new gC;
                    break;
                case je.KHR_MESH_QUANTIZATION:
                    A[b] = new dC;
                    break;
                default:
                    E.indexOf(b) >= 0 && f[b] === void 0 && console.warn('THREE.GLTFLoader: Unknown extension "' + b + '".')
                }
            }
        g.setExtensions(A),
        g.setPlugins(f),
        g.parse(o, c)
    }
    parseAsync(i, s) {
        const o = this;
        return new Promise(function(c, u) {
            o.parse(i, s, c, u)
        }
        )
    }
}
function JE() {
    let l = {};
    return {
        get: function(i) {
            return l[i]
        },
        add: function(i, s) {
            l[i] = s
        },
        remove: function(i) {
            delete l[i]
        },
        removeAll: function() {
            l = {}
        }
    }
}
const je = {
    KHR_BINARY_GLTF: "KHR_binary_glTF",
    KHR_DRACO_MESH_COMPRESSION: "KHR_draco_mesh_compression",
    KHR_LIGHTS_PUNCTUAL: "KHR_lights_punctual",
    KHR_MATERIALS_CLEARCOAT: "KHR_materials_clearcoat",
    KHR_MATERIALS_DISPERSION: "KHR_materials_dispersion",
    KHR_MATERIALS_IOR: "KHR_materials_ior",
    KHR_MATERIALS_SHEEN: "KHR_materials_sheen",
    KHR_MATERIALS_SPECULAR: "KHR_materials_specular",
    KHR_MATERIALS_TRANSMISSION: "KHR_materials_transmission",
    KHR_MATERIALS_IRIDESCENCE: "KHR_materials_iridescence",
    KHR_MATERIALS_ANISOTROPY: "KHR_materials_anisotropy",
    KHR_MATERIALS_UNLIT: "KHR_materials_unlit",
    KHR_MATERIALS_VOLUME: "KHR_materials_volume",
    KHR_TEXTURE_BASISU: "KHR_texture_basisu",
    KHR_TEXTURE_TRANSFORM: "KHR_texture_transform",
    KHR_MESH_QUANTIZATION: "KHR_mesh_quantization",
    KHR_MATERIALS_EMISSIVE_STRENGTH: "KHR_materials_emissive_strength",
    EXT_MATERIALS_BUMP: "EXT_materials_bump",
    EXT_TEXTURE_WEBP: "EXT_texture_webp",
    EXT_TEXTURE_AVIF: "EXT_texture_avif",
    EXT_MESHOPT_COMPRESSION: "EXT_meshopt_compression",
    EXT_MESH_GPU_INSTANCING: "EXT_mesh_gpu_instancing"
};
class VE {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_LIGHTS_PUNCTUAL,
        this.cache = {
            refs: {},
            uses: {}
        }
    }
    _markDefs() {
        const i = this.parser
          , s = this.parser.json.nodes || [];
        for (let o = 0, c = s.length; o < c; o++) {
            const u = s[o];
            u.extensions && u.extensions[this.name] && u.extensions[this.name].light !== void 0 && i._addNodeRef(this.cache, u.extensions[this.name].light)
        }
    }
    _loadLight(i) {
        const s = this.parser
          , o = "light:" + i;
        let c = s.cache.get(o);
        if (c)
            return c;
        const u = s.json
          , d = ((u.extensions && u.extensions[this.name] || {}).lights || [])[i];
        let g;
        const y = new bt(16777215);
        d.color !== void 0 && y.setRGB(d.color[0], d.color[1], d.color[2], ja);
        const b = d.range !== void 0 ? d.range : 0;
        switch (d.type) {
        case "directional":
            g = new mp(y),
            g.target.position.set(0, 0, -1),
            g.add(g.target);
            break;
        case "point":
            g = new my(y),
            g.distance = b;
            break;
        case "spot":
            g = new dy(y),
            g.distance = b,
            d.spot = d.spot || {},
            d.spot.innerConeAngle = d.spot.innerConeAngle !== void 0 ? d.spot.innerConeAngle : 0,
            d.spot.outerConeAngle = d.spot.outerConeAngle !== void 0 ? d.spot.outerConeAngle : Math.PI / 4,
            g.angle = d.spot.outerConeAngle,
            g.penumbra = 1 - d.spot.innerConeAngle / d.spot.outerConeAngle,
            g.target.position.set(0, 0, -1),
            g.add(g.target);
            break;
        default:
            throw new Error("THREE.GLTFLoader: Unexpected light type: " + d.type)
        }
        return g.position.set(0, 0, 0),
        Za(g, d),
        d.intensity !== void 0 && (g.intensity = d.intensity),
        g.name = s.createUniqueName(d.name || "light_" + i),
        c = Promise.resolve(g),
        s.cache.add(o, c),
        c
    }
    getDependency(i, s) {
        if (i === "light")
            return this._loadLight(s)
    }
    createNodeAttachment(i) {
        const s = this
          , o = this.parser
          , u = o.json.nodes[i]
          , f = (u.extensions && u.extensions[this.name] || {}).light;
        return f === void 0 ? null : this._loadLight(f).then(function(d) {
            return o._getNodeRef(s.cache, f, d)
        })
    }
}
class XE {
    constructor() {
        this.name = je.KHR_MATERIALS_UNLIT
    }
    getMaterialType() {
        return si
    }
    extendParams(i, s, o) {
        const c = [];
        i.color = new bt(1,1,1),
        i.opacity = 1;
        const u = s.pbrMetallicRoughness;
        if (u) {
            if (Array.isArray(u.baseColorFactor)) {
                const A = u.baseColorFactor;
                i.color.setRGB(A[0], A[1], A[2], ja),
                i.opacity = A[3]
            }
            u.baseColorTexture !== void 0 && c.push(o.assignTexture(i, "map", u.baseColorTexture, ba))
        }
        return Promise.all(c)
    }
}
class WE {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_EMISSIVE_STRENGTH
    }
    extendMaterialParams(i, s) {
        const c = this.parser.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = c.extensions[this.name].emissiveStrength;
        return u !== void 0 && (s.emissiveIntensity = u),
        Promise.resolve()
    }
}
class PE {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_CLEARCOAT
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        if (A.clearcoatFactor !== void 0 && (s.clearcoat = A.clearcoatFactor),
        A.clearcoatTexture !== void 0 && u.push(o.assignTexture(s, "clearcoatMap", A.clearcoatTexture)),
        A.clearcoatRoughnessFactor !== void 0 && (s.clearcoatRoughness = A.clearcoatRoughnessFactor),
        A.clearcoatRoughnessTexture !== void 0 && u.push(o.assignTexture(s, "clearcoatRoughnessMap", A.clearcoatRoughnessTexture)),
        A.clearcoatNormalTexture !== void 0 && (u.push(o.assignTexture(s, "clearcoatNormalMap", A.clearcoatNormalTexture)),
        A.clearcoatNormalTexture.scale !== void 0)) {
            const f = A.clearcoatNormalTexture.scale;
            s.clearcoatNormalScale = new js(f,f)
        }
        return Promise.all(u)
    }
}
class ZE {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_DISPERSION
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const c = this.parser.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = c.extensions[this.name];
        return s.dispersion = u.dispersion !== void 0 ? u.dispersion : 0,
        Promise.resolve()
    }
}
class $E {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_IRIDESCENCE
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        return A.iridescenceFactor !== void 0 && (s.iridescence = A.iridescenceFactor),
        A.iridescenceTexture !== void 0 && u.push(o.assignTexture(s, "iridescenceMap", A.iridescenceTexture)),
        A.iridescenceIor !== void 0 && (s.iridescenceIOR = A.iridescenceIor),
        s.iridescenceThicknessRange === void 0 && (s.iridescenceThicknessRange = [100, 400]),
        A.iridescenceThicknessMinimum !== void 0 && (s.iridescenceThicknessRange[0] = A.iridescenceThicknessMinimum),
        A.iridescenceThicknessMaximum !== void 0 && (s.iridescenceThicknessRange[1] = A.iridescenceThicknessMaximum),
        A.iridescenceThicknessTexture !== void 0 && u.push(o.assignTexture(s, "iridescenceThicknessMap", A.iridescenceThicknessTexture)),
        Promise.all(u)
    }
}
class eC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_SHEEN
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = [];
        s.sheenColor = new bt(0,0,0),
        s.sheenRoughness = 0,
        s.sheen = 1;
        const A = c.extensions[this.name];
        if (A.sheenColorFactor !== void 0) {
            const f = A.sheenColorFactor;
            s.sheenColor.setRGB(f[0], f[1], f[2], ja)
        }
        return A.sheenRoughnessFactor !== void 0 && (s.sheenRoughness = A.sheenRoughnessFactor),
        A.sheenColorTexture !== void 0 && u.push(o.assignTexture(s, "sheenColorMap", A.sheenColorTexture, ba)),
        A.sheenRoughnessTexture !== void 0 && u.push(o.assignTexture(s, "sheenRoughnessMap", A.sheenRoughnessTexture)),
        Promise.all(u)
    }
}
class tC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_TRANSMISSION
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        return A.transmissionFactor !== void 0 && (s.transmission = A.transmissionFactor),
        A.transmissionTexture !== void 0 && u.push(o.assignTexture(s, "transmissionMap", A.transmissionTexture)),
        Promise.all(u)
    }
}
class aC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_VOLUME
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        s.thickness = A.thicknessFactor !== void 0 ? A.thicknessFactor : 0,
        A.thicknessTexture !== void 0 && u.push(o.assignTexture(s, "thicknessMap", A.thicknessTexture)),
        s.attenuationDistance = A.attenuationDistance || 1 / 0;
        const f = A.attenuationColor || [1, 1, 1];
        return s.attenuationColor = new bt().setRGB(f[0], f[1], f[2], ja),
        Promise.all(u)
    }
}
class nC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_IOR
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const c = this.parser.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = c.extensions[this.name];
        return s.ior = u.ior !== void 0 ? u.ior : 1.5,
        Promise.resolve()
    }
}
class iC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_SPECULAR
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        s.specularIntensity = A.specularFactor !== void 0 ? A.specularFactor : 1,
        A.specularTexture !== void 0 && u.push(o.assignTexture(s, "specularIntensityMap", A.specularTexture));
        const f = A.specularColorFactor || [1, 1, 1];
        return s.specularColor = new bt().setRGB(f[0], f[1], f[2], ja),
        A.specularColorTexture !== void 0 && u.push(o.assignTexture(s, "specularColorMap", A.specularColorTexture, ba)),
        Promise.all(u)
    }
}
class sC {
    constructor(i) {
        this.parser = i,
        this.name = je.EXT_MATERIALS_BUMP
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        return s.bumpScale = A.bumpFactor !== void 0 ? A.bumpFactor : 1,
        A.bumpTexture !== void 0 && u.push(o.assignTexture(s, "bumpMap", A.bumpTexture)),
        Promise.all(u)
    }
}
class lC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_MATERIALS_ANISOTROPY
    }
    getMaterialType(i) {
        const o = this.parser.json.materials[i];
        return !o.extensions || !o.extensions[this.name] ? null : Ya
    }
    extendMaterialParams(i, s) {
        const o = this.parser
          , c = o.json.materials[i];
        if (!c.extensions || !c.extensions[this.name])
            return Promise.resolve();
        const u = []
          , A = c.extensions[this.name];
        return A.anisotropyStrength !== void 0 && (s.anisotropy = A.anisotropyStrength),
        A.anisotropyRotation !== void 0 && (s.anisotropyRotation = A.anisotropyRotation),
        A.anisotropyTexture !== void 0 && u.push(o.assignTexture(s, "anisotropyMap", A.anisotropyTexture)),
        Promise.all(u)
    }
}
class oC {
    constructor(i) {
        this.parser = i,
        this.name = je.KHR_TEXTURE_BASISU
    }
    loadTexture(i) {
        const s = this.parser
          , o = s.json
          , c = o.textures[i];
        if (!c.extensions || !c.extensions[this.name])
            return null;
        const u = c.extensions[this.name]
          , A = s.options.ktx2Loader;
        if (!A) {
            if (o.extensionsRequired && o.extensionsRequired.indexOf(this.name) >= 0)
                throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");
            return null
        }
        return s.loadTextureImage(i, u.source, A)
    }
}
class rC {
    constructor(i) {
        this.parser = i,
        this.name = je.EXT_TEXTURE_WEBP
    }
    loadTexture(i) {
        const s = this.name
          , o = this.parser
          , c = o.json
          , u = c.textures[i];
        if (!u.extensions || !u.extensions[s])
            return null;
        const A = u.extensions[s]
          , f = c.images[A.source];
        let d = o.textureLoader;
        if (f.uri) {
            const g = o.options.manager.getHandler(f.uri);
            g !== null && (d = g)
        }
        return o.loadTextureImage(i, A.source, d)
    }
}
class cC {
    constructor(i) {
        this.parser = i,
        this.name = je.EXT_TEXTURE_AVIF
    }
    loadTexture(i) {
        const s = this.name
          , o = this.parser
          , c = o.json
          , u = c.textures[i];
        if (!u.extensions || !u.extensions[s])
            return null;
        const A = u.extensions[s]
          , f = c.images[A.source];
        let d = o.textureLoader;
        if (f.uri) {
            const g = o.options.manager.getHandler(f.uri);
            g !== null && (d = g)
        }
        return o.loadTextureImage(i, A.source, d)
    }
}
class uC {
    constructor(i) {
        this.name = je.EXT_MESHOPT_COMPRESSION,
        this.parser = i
    }
    loadBufferView(i) {
        const s = this.parser.json
          , o = s.bufferViews[i];
        if (o.extensions && o.extensions[this.name]) {
            const c = o.extensions[this.name]
              , u = this.parser.getDependency("buffer", c.buffer)
              , A = this.parser.options.meshoptDecoder;
            if (!A || !A.supported) {
                if (s.extensionsRequired && s.extensionsRequired.indexOf(this.name) >= 0)
                    throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");
                return null
            }
            return u.then(function(f) {
                const d = c.byteOffset || 0
                  , g = c.byteLength || 0
                  , y = c.count
                  , b = c.byteStride
                  , E = new Uint8Array(f,d,g);
                return A.decodeGltfBufferAsync ? A.decodeGltfBufferAsync(y, b, E, c.mode, c.filter).then(function(C) {
                    return C.buffer
                }) : A.ready.then(function() {
                    const C = new ArrayBuffer(y * b);
                    return A.decodeGltfBuffer(new Uint8Array(C), y, b, E, c.mode, c.filter),
                    C
                })
            })
        } else
            return null
    }
}
class AC {
    constructor(i) {
        this.name = je.EXT_MESH_GPU_INSTANCING,
        this.parser = i
    }
    createNodeMesh(i) {
        const s = this.parser.json
          , o = s.nodes[i];
        if (!o.extensions || !o.extensions[this.name] || o.mesh === void 0)
            return null;
        const c = s.meshes[o.mesh];
        for (const g of c.primitives)
            if (g.mode !== Ta.TRIANGLES && g.mode !== Ta.TRIANGLE_STRIP && g.mode !== Ta.TRIANGLE_FAN && g.mode !== void 0)
                return null;
        const A = o.extensions[this.name].attributes
          , f = []
          , d = {};
        for (const g in A)
            f.push(this.parser.getDependency("accessor", A[g]).then(y => (d[g] = y,
            d[g])));
        return f.length < 1 ? null : (f.push(this.parser.createNodeMesh(i)),
        Promise.all(f).then(g => {
            const y = g.pop()
              , b = y.isGroup ? y.children : [y]
              , E = g[0].count
              , C = [];
            for (const k of b) {
                const w = new Gi
                  , j = new pe
                  , Q = new XA
                  , B = new pe(1,1,1)
                  , R = new pp(k.geometry,k.material,E);
                for (let G = 0; G < E; G++)
                    d.TRANSLATION && j.fromBufferAttribute(d.TRANSLATION, G),
                    d.ROTATION && Q.fromBufferAttribute(d.ROTATION, G),
                    d.SCALE && B.fromBufferAttribute(d.SCALE, G),
                    R.setMatrixAt(G, w.compose(j, Q, B));
                for (const G in d)
                    if (G === "_COLOR_0") {
                        const U = d[G];
                        R.instanceColor = new RA(U.array,U.itemSize,U.normalized)
                    } else
                        G !== "TRANSLATION" && G !== "ROTATION" && G !== "SCALE" && k.geometry.setAttribute(G, d[G]);
                bp.prototype.copy.call(R, k),
                this.parser.assignFinalMaterial(R),
                C.push(R)
            }
            return y.isGroup ? (y.clear(),
            y.add(...C),
            y) : C[0]
        }
        ))
    }
}
const eb = "glTF"
  , Gl = 12
  , Km = {
    JSON: 1313821514,
    BIN: 5130562
};
class hC {
    constructor(i) {
        this.name = je.KHR_BINARY_GLTF,
        this.content = null,
        this.body = null;
        const s = new DataView(i,0,Gl)
          , o = new TextDecoder;
        if (this.header = {
            magic: o.decode(new Uint8Array(i.slice(0, 4))),
            version: s.getUint32(4, !0),
            length: s.getUint32(8, !0)
        },
        this.header.magic !== eb)
            throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");
        if (this.header.version < 2)
            throw new Error("THREE.GLTFLoader: Legacy binary file detected.");
        const c = this.header.length - Gl
          , u = new DataView(i,Gl);
        let A = 0;
        for (; A < c; ) {
            const f = u.getUint32(A, !0);
            A += 4;
            const d = u.getUint32(A, !0);
            if (A += 4,
            d === Km.JSON) {
                const g = new Uint8Array(i,Gl + A,f);
                this.content = o.decode(g)
            } else if (d === Km.BIN) {
                const g = Gl + A;
                this.body = i.slice(g, g + f)
            }
            A += f
        }
        if (this.content === null)
            throw new Error("THREE.GLTFLoader: JSON content not found.")
    }
}
class fC {
    constructor(i, s) {
        if (!s)
            throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");
        this.name = je.KHR_DRACO_MESH_COMPRESSION,
        this.json = i,
        this.dracoLoader = s,
        this.dracoLoader.preload()
    }
    decodePrimitive(i, s) {
        const o = this.json
          , c = this.dracoLoader
          , u = i.extensions[this.name].bufferView
          , A = i.extensions[this.name].attributes
          , f = {}
          , d = {}
          , g = {};
        for (const y in A) {
            const b = FA[y] || y.toLowerCase();
            f[b] = A[y]
        }
        for (const y in i.attributes) {
            const b = FA[y] || y.toLowerCase();
            if (A[y] !== void 0) {
                const E = o.accessors[i.attributes[y]]
                  , C = Ns[E.componentType];
                g[b] = C.name,
                d[b] = E.normalized === !0
            }
        }
        return s.getDependency("bufferView", u).then(function(y) {
            return new Promise(function(b, E) {
                c.decodeDracoFile(y, function(C) {
                    for (const k in C.attributes) {
                        const w = C.attributes[k]
                          , j = d[k];
                        j !== void 0 && (w.normalized = j)
                    }
                    b(C)
                }, f, g, ja, E)
            }
            )
        })
    }
}
class gC {
    constructor() {
        this.name = je.KHR_TEXTURE_TRANSFORM
    }
    extendTexture(i, s) {
        return (s.texCoord === void 0 || s.texCoord === i.channel) && s.offset === void 0 && s.rotation === void 0 && s.scale === void 0 || (i = i.clone(),
        s.texCoord !== void 0 && (i.channel = s.texCoord),
        s.offset !== void 0 && i.offset.fromArray(s.offset),
        s.rotation !== void 0 && (i.rotation = s.rotation),
        s.scale !== void 0 && i.repeat.fromArray(s.scale),
        i.needsUpdate = !0),
        i
    }
}
class dC {
    constructor() {
        this.name = je.KHR_MESH_QUANTIZATION
    }
}
class tb extends Ny {
    constructor(i, s, o, c) {
        super(i, s, o, c)
    }
    copySampleValue_(i) {
        const s = this.resultBuffer
          , o = this.sampleValues
          , c = this.valueSize
          , u = i * c * 3 + c;
        for (let A = 0; A !== c; A++)
            s[A] = o[u + A];
        return s
    }
    interpolate_(i, s, o, c) {
        const u = this.resultBuffer
          , A = this.sampleValues
          , f = this.valueSize
          , d = f * 2
          , g = f * 3
          , y = c - s
          , b = (o - s) / y
          , E = b * b
          , C = E * b
          , k = i * g
          , w = k - g
          , j = -2 * C + 3 * E
          , Q = C - E
          , B = 1 - j
          , R = Q - E + b;
        for (let G = 0; G !== f; G++) {
            const U = A[w + G + f]
              , se = A[w + G + d] * y
              , N = A[k + G + f]
              , K = A[k + G] * y;
            u[G] = B * U + R * se + j * N + Q * K
        }
        return u
    }
}
const mC = new XA;
class pC extends tb {
    interpolate_(i, s, o, c) {
        const u = super.interpolate_(i, s, o, c);
        return mC.fromArray(u).normalize().toArray(u),
        u
    }
}
const Ta = {
    POINTS: 0,
    LINES: 1,
    LINE_LOOP: 2,
    LINE_STRIP: 3,
    TRIANGLES: 4,
    TRIANGLE_STRIP: 5,
    TRIANGLE_FAN: 6
}
  , Ns = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array
}
  , Ym = {
    9728: Tr,
    9729: ya,
    9984: vp,
    9985: vy,
    9986: yy,
    9987: no
}
  , Jm = {
    33071: WA,
    33648: Ey,
    10497: eo
}
  , cA = {
    SCALAR: 1,
    VEC2: 2,
    VEC3: 3,
    VEC4: 4,
    MAT2: 4,
    MAT3: 9,
    MAT4: 16
}
  , FA = {
    POSITION: "position",
    NORMAL: "normal",
    TANGENT: "tangent",
    TEXCOORD_0: "uv",
    TEXCOORD_1: "uv1",
    TEXCOORD_2: "uv2",
    TEXCOORD_3: "uv3",
    COLOR_0: "color",
    WEIGHTS_0: "skinWeight",
    JOINTS_0: "skinIndex"
}
  , ti = {
    scale: "scale",
    translation: "position",
    rotation: "quaternion",
    weights: "morphTargetInfluences"
}
  , bC = {
    CUBICSPLINE: void 0,
    LINEAR: kp,
    STEP: Ty
}
  , uA = {
    OPAQUE: "OPAQUE",
    MASK: "MASK",
    BLEND: "BLEND"
};
function yC(l) {
    return l.DefaultMaterial === void 0 && (l.DefaultMaterial = new Fa({
        color: 16777215,
        emissive: 0,
        metalness: 1,
        roughness: 1,
        transparent: !1,
        depthTest: !0,
        side: Ry
    })),
    l.DefaultMaterial
}
function xi(l, i, s) {
    for (const o in s.extensions)
        l[o] === void 0 && (i.userData.gltfExtensions = i.userData.gltfExtensions || {},
        i.userData.gltfExtensions[o] = s.extensions[o])
}
function Za(l, i) {
    i.extras !== void 0 && (typeof i.extras == "object" ? Object.assign(l.userData, i.extras) : console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, " + i.extras))
}
function vC(l, i, s) {
    let o = !1
      , c = !1
      , u = !1;
    for (let g = 0, y = i.length; g < y; g++) {
        const b = i[g];
        if (b.POSITION !== void 0 && (o = !0),
        b.NORMAL !== void 0 && (c = !0),
        b.COLOR_0 !== void 0 && (u = !0),
        o && c && u)
            break
    }
    if (!o && !c && !u)
        return Promise.resolve(l);
    const A = []
      , f = []
      , d = [];
    for (let g = 0, y = i.length; g < y; g++) {
        const b = i[g];
        if (o) {
            const E = b.POSITION !== void 0 ? s.getDependency("accessor", b.POSITION) : l.attributes.position;
            A.push(E)
        }
        if (c) {
            const E = b.NORMAL !== void 0 ? s.getDependency("accessor", b.NORMAL) : l.attributes.normal;
            f.push(E)
        }
        if (u) {
            const E = b.COLOR_0 !== void 0 ? s.getDependency("accessor", b.COLOR_0) : l.attributes.color;
            d.push(E)
        }
    }
    return Promise.all([Promise.all(A), Promise.all(f), Promise.all(d)]).then(function(g) {
        const y = g[0]
          , b = g[1]
          , E = g[2];
        return o && (l.morphAttributes.position = y),
        c && (l.morphAttributes.normal = b),
        u && (l.morphAttributes.color = E),
        l.morphTargetsRelative = !0,
        l
    })
}
function EC(l, i) {
    if (l.updateMorphTargets(),
    i.weights !== void 0)
        for (let s = 0, o = i.weights.length; s < o; s++)
            l.morphTargetInfluences[s] = i.weights[s];
    if (i.extras && Array.isArray(i.extras.targetNames)) {
        const s = i.extras.targetNames;
        if (l.morphTargetInfluences.length === s.length) {
            l.morphTargetDictionary = {};
            for (let o = 0, c = s.length; o < c; o++)
                l.morphTargetDictionary[s[o]] = o
        } else
            console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")
    }
}
function CC(l) {
    let i;
    const s = l.extensions && l.extensions[je.KHR_DRACO_MESH_COMPRESSION];
    if (s ? i = "draco:" + s.bufferView + ":" + s.indices + ":" + AA(s.attributes) : i = l.indices + ":" + AA(l.attributes) + ":" + l.mode,
    l.targets !== void 0)
        for (let o = 0, c = l.targets.length; o < c; o++)
            i += ":" + AA(l.targets[o]);
    return i
}
function AA(l) {
    let i = "";
    const s = Object.keys(l).sort();
    for (let o = 0, c = s.length; o < c; o++)
        i += s[o] + ":" + l[s[o]] + ";";
    return i
}
function qA(l) {
    switch (l) {
    case Int8Array:
        return 1 / 127;
    case Uint8Array:
        return 1 / 255;
    case Int16Array:
        return 1 / 32767;
    case Uint16Array:
        return 1 / 65535;
    default:
        throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")
    }
}
function BC(l) {
    return l.search(/\.jpe?g($|\?)/i) > 0 || l.search(/^data\:image\/jpeg/) === 0 ? "image/jpeg" : l.search(/\.webp($|\?)/i) > 0 || l.search(/^data\:image\/webp/) === 0 ? "image/webp" : l.search(/\.ktx2($|\?)/i) > 0 || l.search(/^data\:image\/ktx2/) === 0 ? "image/ktx2" : "image/png"
}
const kC = new Gi;
class IC {
    constructor(i={}, s={}) {
        this.json = i,
        this.extensions = {},
        this.plugins = {},
        this.options = s,
        this.cache = new JE,
        this.associations = new Map,
        this.primitiveCache = {},
        this.nodeCache = {},
        this.meshCache = {
            refs: {},
            uses: {}
        },
        this.cameraCache = {
            refs: {},
            uses: {}
        },
        this.lightCache = {
            refs: {},
            uses: {}
        },
        this.sourceCache = {},
        this.textureCache = {},
        this.nodeNamesUsed = {};
        let o = !1
          , c = -1
          , u = !1
          , A = -1;
        if (typeof navigator < "u") {
            const f = navigator.userAgent;
            o = /^((?!chrome|android).)*safari/i.test(f) === !0;
            const d = f.match(/Version\/(\d+)/);
            c = o && d ? parseInt(d[1], 10) : -1,
            u = f.indexOf("Firefox") > -1,
            A = u ? f.match(/Firefox\/([0-9]+)\./)[1] : -1
        }
        typeof createImageBitmap > "u" || o && c < 17 || u && A < 98 ? this.textureLoader = new yp(this.options.manager) : this.textureLoader = new py(this.options.manager),
        this.textureLoader.setCrossOrigin(this.options.crossOrigin),
        this.textureLoader.setRequestHeader(this.options.requestHeader),
        this.fileLoader = new Wl(this.options.manager),
        this.fileLoader.setResponseType("arraybuffer"),
        this.options.crossOrigin === "use-credentials" && this.fileLoader.setWithCredentials(!0)
    }
    setExtensions(i) {
        this.extensions = i
    }
    setPlugins(i) {
        this.plugins = i
    }
    parse(i, s) {
        const o = this
          , c = this.json
          , u = this.extensions;
        this.cache.removeAll(),
        this.nodeCache = {},
        this._invokeAll(function(A) {
            return A._markDefs && A._markDefs()
        }),
        Promise.all(this._invokeAll(function(A) {
            return A.beforeRoot && A.beforeRoot()
        })).then(function() {
            return Promise.all([o.getDependencies("scene"), o.getDependencies("animation"), o.getDependencies("camera")])
        }).then(function(A) {
            const f = {
                scene: A[0][c.scene || 0],
                scenes: A[0],
                animations: A[1],
                cameras: A[2],
                asset: c.asset,
                parser: o,
                userData: {}
            };
            return xi(u, f, c),
            Za(f, c),
            Promise.all(o._invokeAll(function(d) {
                return d.afterRoot && d.afterRoot(f)
            })).then(function() {
                for (const d of f.scenes)
                    d.updateMatrixWorld();
                i(f)
            })
        }).catch(s)
    }
    _markDefs() {
        const i = this.json.nodes || []
          , s = this.json.skins || []
          , o = this.json.meshes || [];
        for (let c = 0, u = s.length; c < u; c++) {
            const A = s[c].joints;
            for (let f = 0, d = A.length; f < d; f++)
                i[A[f]].isBone = !0
        }
        for (let c = 0, u = i.length; c < u; c++) {
            const A = i[c];
            A.mesh !== void 0 && (this._addNodeRef(this.meshCache, A.mesh),
            A.skin !== void 0 && (o[A.mesh].isSkinnedMesh = !0)),
            A.camera !== void 0 && this._addNodeRef(this.cameraCache, A.camera)
        }
    }
    _addNodeRef(i, s) {
        s !== void 0 && (i.refs[s] === void 0 && (i.refs[s] = i.uses[s] = 0),
        i.refs[s]++)
    }
    _getNodeRef(i, s, o) {
        if (i.refs[s] <= 1)
            return o;
        const c = o.clone()
          , u = (A, f) => {
            const d = this.associations.get(A);
            d != null && this.associations.set(f, d);
            for (const [g,y] of A.children.entries())
                u(y, f.children[g])
        }
        ;
        return u(o, c),
        c.name += "_instance_" + i.uses[s]++,
        c
    }
    _invokeOne(i) {
        const s = Object.values(this.plugins);
        s.push(this);
        for (let o = 0; o < s.length; o++) {
            const c = i(s[o]);
            if (c)
                return c
        }
        return null
    }
    _invokeAll(i) {
        const s = Object.values(this.plugins);
        s.unshift(this);
        const o = [];
        for (let c = 0; c < s.length; c++) {
            const u = i(s[c]);
            u && o.push(u)
        }
        return o
    }
    getDependency(i, s) {
        const o = i + ":" + s;
        let c = this.cache.get(o);
        if (!c) {
            switch (i) {
            case "scene":
                c = this.loadScene(s);
                break;
            case "node":
                c = this._invokeOne(function(u) {
                    return u.loadNode && u.loadNode(s)
                });
                break;
            case "mesh":
                c = this._invokeOne(function(u) {
                    return u.loadMesh && u.loadMesh(s)
                });
                break;
            case "accessor":
                c = this.loadAccessor(s);
                break;
            case "bufferView":
                c = this._invokeOne(function(u) {
                    return u.loadBufferView && u.loadBufferView(s)
                });
                break;
            case "buffer":
                c = this.loadBuffer(s);
                break;
            case "material":
                c = this._invokeOne(function(u) {
                    return u.loadMaterial && u.loadMaterial(s)
                });
                break;
            case "texture":
                c = this._invokeOne(function(u) {
                    return u.loadTexture && u.loadTexture(s)
                });
                break;
            case "skin":
                c = this.loadSkin(s);
                break;
            case "animation":
                c = this._invokeOne(function(u) {
                    return u.loadAnimation && u.loadAnimation(s)
                });
                break;
            case "camera":
                c = this.loadCamera(s);
                break;
            default:
                if (c = this._invokeOne(function(u) {
                    return u != this && u.getDependency && u.getDependency(i, s)
                }),
                !c)
                    throw new Error("Unknown type: " + i);
                break
            }
            this.cache.add(o, c)
        }
        return c
    }
    getDependencies(i) {
        let s = this.cache.get(i);
        if (!s) {
            const o = this
              , c = this.json[i + (i === "mesh" ? "es" : "s")] || [];
            s = Promise.all(c.map(function(u, A) {
                return o.getDependency(i, A)
            })),
            this.cache.add(i, s)
        }
        return s
    }
    loadBuffer(i) {
        const s = this.json.buffers[i]
          , o = this.fileLoader;
        if (s.type && s.type !== "arraybuffer")
            throw new Error("THREE.GLTFLoader: " + s.type + " buffer type is not supported.");
        if (s.uri === void 0 && i === 0)
            return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);
        const c = this.options;
        return new Promise(function(u, A) {
            o.load(Xl.resolveURL(s.uri, c.path), u, void 0, function() {
                A(new Error('THREE.GLTFLoader: Failed to load buffer "' + s.uri + '".'))
            })
        }
        )
    }
    loadBufferView(i) {
        const s = this.json.bufferViews[i];
        return this.getDependency("buffer", s.buffer).then(function(o) {
            const c = s.byteLength || 0
              , u = s.byteOffset || 0;
            return o.slice(u, u + c)
        })
    }
    loadAccessor(i) {
        const s = this
          , o = this.json
          , c = this.json.accessors[i];
        if (c.bufferView === void 0 && c.sparse === void 0) {
            const A = cA[c.type]
              , f = Ns[c.componentType]
              , d = c.normalized === !0
              , g = new f(c.count * A);
            return Promise.resolve(new Ri(g,A,d))
        }
        const u = [];
        return c.bufferView !== void 0 ? u.push(this.getDependency("bufferView", c.bufferView)) : u.push(null),
        c.sparse !== void 0 && (u.push(this.getDependency("bufferView", c.sparse.indices.bufferView)),
        u.push(this.getDependency("bufferView", c.sparse.values.bufferView))),
        Promise.all(u).then(function(A) {
            const f = A[0]
              , d = cA[c.type]
              , g = Ns[c.componentType]
              , y = g.BYTES_PER_ELEMENT
              , b = y * d
              , E = c.byteOffset || 0
              , C = c.bufferView !== void 0 ? o.bufferViews[c.bufferView].byteStride : void 0
              , k = c.normalized === !0;
            let w, j;
            if (C && C !== b) {
                const Q = Math.floor(E / C)
                  , B = "InterleavedBuffer:" + c.bufferView + ":" + c.componentType + ":" + Q + ":" + c.count;
                let R = s.cache.get(B);
                R || (w = new g(f,Q * C,c.count * C / y),
                R = new by(w,C / y),
                s.cache.add(B, R)),
                j = new Dy(R,d,E % C / y,k)
            } else
                f === null ? w = new g(c.count * d) : w = new g(f,E,c.count * d),
                j = new Ri(w,d,k);
            if (c.sparse !== void 0) {
                const Q = cA.SCALAR
                  , B = Ns[c.sparse.indices.componentType]
                  , R = c.sparse.indices.byteOffset || 0
                  , G = c.sparse.values.byteOffset || 0
                  , U = new B(A[1],R,c.sparse.count * Q)
                  , se = new g(A[2],G,c.sparse.count * d);
                f !== null && (j = new Ri(j.array.slice(),j.itemSize,j.normalized)),
                j.normalized = !1;
                for (let N = 0, K = U.length; N < K; N++) {
                    const ie = U[N];
                    if (j.setX(ie, se[N * d]),
                    d >= 2 && j.setY(ie, se[N * d + 1]),
                    d >= 3 && j.setZ(ie, se[N * d + 2]),
                    d >= 4 && j.setW(ie, se[N * d + 3]),
                    d >= 5)
                        throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")
                }
                j.normalized = k
            }
            return j
        })
    }
    loadTexture(i) {
        const s = this.json
          , o = this.options
          , u = s.textures[i].source
          , A = s.images[u];
        let f = this.textureLoader;
        if (A.uri) {
            const d = o.manager.getHandler(A.uri);
            d !== null && (f = d)
        }
        return this.loadTextureImage(i, u, f)
    }
    loadTextureImage(i, s, o) {
        const c = this
          , u = this.json
          , A = u.textures[i]
          , f = u.images[s]
          , d = (f.uri || f.bufferView) + ":" + A.sampler;
        if (this.textureCache[d])
            return this.textureCache[d];
        const g = this.loadImageSource(s, o).then(function(y) {
            y.flipY = !1,
            y.name = A.name || f.name || "",
            y.name === "" && typeof f.uri == "string" && f.uri.startsWith("data:image/") === !1 && (y.name = f.uri);
            const E = (u.samplers || {})[A.sampler] || {};
            return y.magFilter = Ym[E.magFilter] || ya,
            y.minFilter = Ym[E.minFilter] || no,
            y.wrapS = Jm[E.wrapS] || eo,
            y.wrapT = Jm[E.wrapT] || eo,
            y.generateMipmaps = !y.isCompressedTexture && y.minFilter !== Tr && y.minFilter !== ya,
            c.associations.set(y, {
                textures: i
            }),
            y
        }).catch(function() {
            return null
        });
        return this.textureCache[d] = g,
        g
    }
    loadImageSource(i, s) {
        const o = this
          , c = this.json
          , u = this.options;
        if (this.sourceCache[i] !== void 0)
            return this.sourceCache[i].then(b => b.clone());
        const A = c.images[i]
          , f = self.URL || self.webkitURL;
        let d = A.uri || ""
          , g = !1;
        if (A.bufferView !== void 0)
            d = o.getDependency("bufferView", A.bufferView).then(function(b) {
                g = !0;
                const E = new Blob([b],{
                    type: A.mimeType
                });
                return d = f.createObjectURL(E),
                d
            });
        else if (A.uri === void 0)
            throw new Error("THREE.GLTFLoader: Image " + i + " is missing URI and bufferView");
        const y = Promise.resolve(d).then(function(b) {
            return new Promise(function(E, C) {
                let k = E;
                s.isImageBitmapLoader === !0 && (k = function(w) {
                    const j = new om(w);
                    j.needsUpdate = !0,
                    E(j)
                }
                ),
                s.load(Xl.resolveURL(b, u.path), k, void 0, C)
            }
            )
        }).then(function(b) {
            return g === !0 && f.revokeObjectURL(d),
            Za(b, A),
            b.userData.mimeType = A.mimeType || BC(A.uri),
            b
        }).catch(function(b) {
            throw console.error("THREE.GLTFLoader: Couldn't load texture", d),
            b
        });
        return this.sourceCache[i] = y,
        y
    }
    assignTexture(i, s, o, c) {
        const u = this;
        return this.getDependency("texture", o.index).then(function(A) {
            if (!A)
                return null;
            if (o.texCoord !== void 0 && o.texCoord > 0 && (A = A.clone(),
            A.channel = o.texCoord),
            u.extensions[je.KHR_TEXTURE_TRANSFORM]) {
                const f = o.extensions !== void 0 ? o.extensions[je.KHR_TEXTURE_TRANSFORM] : void 0;
                if (f) {
                    const d = u.associations.get(A);
                    A = u.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(A, f),
                    u.associations.set(A, d)
                }
            }
            return c !== void 0 && (A.colorSpace = c),
            i[s] = A,
            A
        })
    }
    assignFinalMaterial(i) {
        const s = i.geometry;
        let o = i.material;
        const c = s.attributes.tangent === void 0
          , u = s.attributes.color !== void 0
          , A = s.attributes.normal === void 0;
        if (i.isPoints) {
            const f = "PointsMaterial:" + o.uuid;
            let d = this.cache.get(f);
            d || (d = new Cy,
            Wu.prototype.copy.call(d, o),
            d.color.copy(o.color),
            d.map = o.map,
            d.sizeAttenuation = !1,
            this.cache.add(f, d)),
            o = d
        } else if (i.isLine) {
            const f = "LineBasicMaterial:" + o.uuid;
            let d = this.cache.get(f);
            d || (d = new By,
            Wu.prototype.copy.call(d, o),
            d.color.copy(o.color),
            d.map = o.map,
            this.cache.add(f, d)),
            o = d
        }
        if (c || u || A) {
            let f = "ClonedMaterial:" + o.uuid + ":";
            c && (f += "derivative-tangents:"),
            u && (f += "vertex-colors:"),
            A && (f += "flat-shading:");
            let d = this.cache.get(f);
            d || (d = o.clone(),
            u && (d.vertexColors = !0),
            A && (d.flatShading = !0),
            c && (d.normalScale && (d.normalScale.y *= -1),
            d.clearcoatNormalScale && (d.clearcoatNormalScale.y *= -1)),
            this.cache.add(f, d),
            this.associations.set(d, this.associations.get(o))),
            o = d
        }
        i.material = o
    }
    getMaterialType() {
        return Fa
    }
    loadMaterial(i) {
        const s = this
          , o = this.json
          , c = this.extensions
          , u = o.materials[i];
        let A;
        const f = {}
          , d = u.extensions || {}
          , g = [];
        if (d[je.KHR_MATERIALS_UNLIT]) {
            const b = c[je.KHR_MATERIALS_UNLIT];
            A = b.getMaterialType(),
            g.push(b.extendParams(f, u, s))
        } else {
            const b = u.pbrMetallicRoughness || {};
            if (f.color = new bt(1,1,1),
            f.opacity = 1,
            Array.isArray(b.baseColorFactor)) {
                const E = b.baseColorFactor;
                f.color.setRGB(E[0], E[1], E[2], ja),
                f.opacity = E[3]
            }
            b.baseColorTexture !== void 0 && g.push(s.assignTexture(f, "map", b.baseColorTexture, ba)),
            f.metalness = b.metallicFactor !== void 0 ? b.metallicFactor : 1,
            f.roughness = b.roughnessFactor !== void 0 ? b.roughnessFactor : 1,
            b.metallicRoughnessTexture !== void 0 && (g.push(s.assignTexture(f, "metalnessMap", b.metallicRoughnessTexture)),
            g.push(s.assignTexture(f, "roughnessMap", b.metallicRoughnessTexture))),
            A = this._invokeOne(function(E) {
                return E.getMaterialType && E.getMaterialType(i)
            }),
            g.push(Promise.all(this._invokeAll(function(E) {
                return E.extendMaterialParams && E.extendMaterialParams(i, f)
            })))
        }
        u.doubleSided === !0 && (f.side = Ts);
        const y = u.alphaMode || uA.OPAQUE;
        if (y === uA.BLEND ? (f.transparent = !0,
        f.depthWrite = !1) : (f.transparent = !1,
        y === uA.MASK && (f.alphaTest = u.alphaCutoff !== void 0 ? u.alphaCutoff : .5)),
        u.normalTexture !== void 0 && A !== si && (g.push(s.assignTexture(f, "normalMap", u.normalTexture)),
        f.normalScale = new js(1,1),
        u.normalTexture.scale !== void 0)) {
            const b = u.normalTexture.scale;
            f.normalScale.set(b, b)
        }
        if (u.occlusionTexture !== void 0 && A !== si && (g.push(s.assignTexture(f, "aoMap", u.occlusionTexture)),
        u.occlusionTexture.strength !== void 0 && (f.aoMapIntensity = u.occlusionTexture.strength)),
        u.emissiveFactor !== void 0 && A !== si) {
            const b = u.emissiveFactor;
            f.emissive = new bt().setRGB(b[0], b[1], b[2], ja)
        }
        return u.emissiveTexture !== void 0 && A !== si && g.push(s.assignTexture(f, "emissiveMap", u.emissiveTexture, ba)),
        Promise.all(g).then(function() {
            const b = new A(f);
            return u.name && (b.name = u.name),
            Za(b, u),
            s.associations.set(b, {
                materials: i
            }),
            u.extensions && xi(c, b, u),
            b
        })
    }
    createUniqueName(i) {
        const s = ky.sanitizeNodeName(i || "");
        return s in this.nodeNamesUsed ? s + "_" + ++this.nodeNamesUsed[s] : (this.nodeNamesUsed[s] = 0,
        s)
    }
    loadGeometries(i) {
        const s = this
          , o = this.extensions
          , c = this.primitiveCache;
        function u(f) {
            return o[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(f, s).then(function(d) {
                return Vm(d, f, s)
            })
        }
        const A = [];
        for (let f = 0, d = i.length; f < d; f++) {
            const g = i[f]
              , y = CC(g)
              , b = c[y];
            if (b)
                A.push(b.promise);
            else {
                let E;
                g.extensions && g.extensions[je.KHR_DRACO_MESH_COMPRESSION] ? E = u(g) : E = Vm(new _i, g, s),
                c[y] = {
                    primitive: g,
                    promise: E
                },
                A.push(E)
            }
        }
        return Promise.all(A)
    }
    loadMesh(i) {
        const s = this
          , o = this.json
          , c = this.extensions
          , u = o.meshes[i]
          , A = u.primitives
          , f = [];
        for (let d = 0, g = A.length; d < g; d++) {
            const y = A[d].material === void 0 ? yC(this.cache) : this.getDependency("material", A[d].material);
            f.push(y)
        }
        return f.push(s.loadGeometries(A)),
        Promise.all(f).then(function(d) {
            const g = d.slice(0, d.length - 1)
              , y = d[d.length - 1]
              , b = [];
            for (let C = 0, k = y.length; C < k; C++) {
                const w = y[C]
                  , j = A[C];
                let Q;
                const B = g[C];
                if (j.mode === Ta.TRIANGLES || j.mode === Ta.TRIANGLE_STRIP || j.mode === Ta.TRIANGLE_FAN || j.mode === void 0)
                    Q = u.isSkinnedMesh === !0 ? new Iy(w,B) : new ut(w,B),
                    Q.isSkinnedMesh === !0 && Q.normalizeSkinWeights(),
                    j.mode === Ta.TRIANGLE_STRIP ? Q.geometry = qm(Q.geometry, gp) : j.mode === Ta.TRIANGLE_FAN && (Q.geometry = qm(Q.geometry, DA));
                else if (j.mode === Ta.LINES)
                    Q = new wy(w,B);
                else if (j.mode === Ta.LINE_STRIP)
                    Q = new My(w,B);
                else if (j.mode === Ta.LINE_LOOP)
                    Q = new Qy(w,B);
                else if (j.mode === Ta.POINTS)
                    Q = new Ep(w,B);
                else
                    throw new Error("THREE.GLTFLoader: Primitive mode unsupported: " + j.mode);
                Object.keys(Q.geometry.morphAttributes).length > 0 && EC(Q, u),
                Q.name = s.createUniqueName(u.name || "mesh_" + i),
                Za(Q, u),
                j.extensions && xi(c, Q, j),
                s.assignFinalMaterial(Q),
                b.push(Q)
            }
            for (let C = 0, k = b.length; C < k; C++)
                s.associations.set(b[C], {
                    meshes: i,
                    primitives: C
                });
            if (b.length === 1)
                return u.extensions && xi(c, b[0], u),
                b[0];
            const E = new da;
            u.extensions && xi(c, E, u),
            s.associations.set(E, {
                meshes: i
            });
            for (let C = 0, k = b.length; C < k; C++)
                E.add(b[C]);
            return E
        })
    }
    loadCamera(i) {
        let s;
        const o = this.json.cameras[i]
          , c = o[o.type];
        if (!c) {
            console.warn("THREE.GLTFLoader: Missing camera parameters.");
            return
        }
        return o.type === "perspective" ? s = new Cp(Qt.radToDeg(c.yfov),c.aspectRatio || 1,c.znear || 1,c.zfar || 2e6) : o.type === "orthographic" && (s = new Bp(-c.xmag,c.xmag,c.ymag,-c.ymag,c.znear,c.zfar)),
        o.name && (s.name = this.createUniqueName(o.name)),
        Za(s, o),
        Promise.resolve(s)
    }
    loadSkin(i) {
        const s = this.json.skins[i]
          , o = [];
        for (let c = 0, u = s.joints.length; c < u; c++)
            o.push(this._loadNodeShallow(s.joints[c]));
        return s.inverseBindMatrices !== void 0 ? o.push(this.getDependency("accessor", s.inverseBindMatrices)) : o.push(null),
        Promise.all(o).then(function(c) {
            const u = c.pop()
              , A = c
              , f = []
              , d = [];
            for (let g = 0, y = A.length; g < y; g++) {
                const b = A[g];
                if (b) {
                    f.push(b);
                    const E = new Gi;
                    u !== null && E.fromArray(u.array, g * 16),
                    d.push(E)
                } else
                    console.warn('THREE.GLTFLoader: Joint "%s" could not be found.', s.joints[g])
            }
            return new xy(f,d)
        })
    }
    loadAnimation(i) {
        const s = this.json
          , o = this
          , c = s.animations[i]
          , u = c.name ? c.name : "animation_" + i
          , A = []
          , f = []
          , d = []
          , g = []
          , y = [];
        for (let b = 0, E = c.channels.length; b < E; b++) {
            const C = c.channels[b]
              , k = c.samplers[C.sampler]
              , w = C.target
              , j = w.node
              , Q = c.parameters !== void 0 ? c.parameters[k.input] : k.input
              , B = c.parameters !== void 0 ? c.parameters[k.output] : k.output;
            w.node !== void 0 && (A.push(this.getDependency("node", j)),
            f.push(this.getDependency("accessor", Q)),
            d.push(this.getDependency("accessor", B)),
            g.push(k),
            y.push(w))
        }
        return Promise.all([Promise.all(A), Promise.all(f), Promise.all(d), Promise.all(g), Promise.all(y)]).then(function(b) {
            const E = b[0]
              , C = b[1]
              , k = b[2]
              , w = b[3]
              , j = b[4]
              , Q = [];
            for (let R = 0, G = E.length; R < G; R++) {
                const U = E[R]
                  , se = C[R]
                  , N = k[R]
                  , K = w[R]
                  , ie = j[R];
                if (U === void 0)
                    continue;
                U.updateMatrix && U.updateMatrix();
                const Y = o._createAnimationTracks(U, se, N, K, ie);
                if (Y)
                    for (let Z = 0; Z < Y.length; Z++)
                        Q.push(Y[Z])
            }
            const B = new Sy(u,void 0,Q);
            return Za(B, c),
            B
        })
    }
    createNodeMesh(i) {
        const s = this.json
          , o = this
          , c = s.nodes[i];
        return c.mesh === void 0 ? null : o.getDependency("mesh", c.mesh).then(function(u) {
            const A = o._getNodeRef(o.meshCache, c.mesh, u);
            return c.weights !== void 0 && A.traverse(function(f) {
                if (f.isMesh)
                    for (let d = 0, g = c.weights.length; d < g; d++)
                        f.morphTargetInfluences[d] = c.weights[d]
            }),
            A
        })
    }
    loadNode(i) {
        const s = this.json
          , o = this
          , c = s.nodes[i]
          , u = o._loadNodeShallow(i)
          , A = []
          , f = c.children || [];
        for (let g = 0, y = f.length; g < y; g++)
            A.push(o.getDependency("node", f[g]));
        const d = c.skin === void 0 ? Promise.resolve(null) : o.getDependency("skin", c.skin);
        return Promise.all([u, Promise.all(A), d]).then(function(g) {
            const y = g[0]
              , b = g[1]
              , E = g[2];
            E !== null && y.traverse(function(C) {
                C.isSkinnedMesh && C.bind(E, kC)
            });
            for (let C = 0, k = b.length; C < k; C++)
                y.add(b[C]);
            return y
        })
    }
    _loadNodeShallow(i) {
        const s = this.json
          , o = this.extensions
          , c = this;
        if (this.nodeCache[i] !== void 0)
            return this.nodeCache[i];
        const u = s.nodes[i]
          , A = u.name ? c.createUniqueName(u.name) : ""
          , f = []
          , d = c._invokeOne(function(g) {
            return g.createNodeMesh && g.createNodeMesh(i)
        });
        return d && f.push(d),
        u.camera !== void 0 && f.push(c.getDependency("camera", u.camera).then(function(g) {
            return c._getNodeRef(c.cameraCache, u.camera, g)
        })),
        c._invokeAll(function(g) {
            return g.createNodeAttachment && g.createNodeAttachment(i)
        }).forEach(function(g) {
            f.push(g)
        }),
        this.nodeCache[i] = Promise.all(f).then(function(g) {
            let y;
            if (u.isBone === !0 ? y = new zy : g.length > 1 ? y = new da : g.length === 1 ? y = g[0] : y = new bp,
            y !== g[0])
                for (let b = 0, E = g.length; b < E; b++)
                    y.add(g[b]);
            if (u.name && (y.userData.name = u.name,
            y.name = A),
            Za(y, u),
            u.extensions && xi(o, y, u),
            u.matrix !== void 0) {
                const b = new Gi;
                b.fromArray(u.matrix),
                y.applyMatrix4(b)
            } else
                u.translation !== void 0 && y.position.fromArray(u.translation),
                u.rotation !== void 0 && y.quaternion.fromArray(u.rotation),
                u.scale !== void 0 && y.scale.fromArray(u.scale);
            if (!c.associations.has(y))
                c.associations.set(y, {});
            else if (u.mesh !== void 0 && c.meshCache.refs[u.mesh] > 1) {
                const b = c.associations.get(y);
                c.associations.set(y, {
                    ...b
                })
            }
            return c.associations.get(y).nodes = i,
            y
        }),
        this.nodeCache[i]
    }
    loadScene(i) {
        const s = this.extensions
          , o = this.json.scenes[i]
          , c = this
          , u = new da;
        o.name && (u.name = c.createUniqueName(o.name)),
        Za(u, o),
        o.extensions && xi(s, u, o);
        const A = o.nodes || []
          , f = [];
        for (let d = 0, g = A.length; d < g; d++)
            f.push(c.getDependency("node", A[d]));
        return Promise.all(f).then(function(d) {
            for (let y = 0, b = d.length; y < b; y++)
                u.add(d[y]);
            const g = y => {
                const b = new Map;
                for (const [E,C] of c.associations)
                    (E instanceof Wu || E instanceof om) && b.set(E, C);
                return y.traverse(E => {
                    const C = c.associations.get(E);
                    C != null && b.set(E, C)
                }
                ),
                b
            }
            ;
            return c.associations = g(u),
            u
        })
    }
    _createAnimationTracks(i, s, o, c, u) {
        const A = []
          , f = i.name ? i.name : i.uuid
          , d = [];
        ti[u.path] === ti.weights ? i.traverse(function(E) {
            E.morphTargetInfluences && d.push(E.name ? E.name : E.uuid)
        }) : d.push(f);
        let g;
        switch (ti[u.path]) {
        case ti.weights:
            g = cm;
            break;
        case ti.rotation:
            g = um;
            break;
        case ti.translation:
        case ti.scale:
            g = rm;
            break;
        default:
            switch (o.itemSize) {
            case 1:
                g = cm;
                break;
            case 2:
            case 3:
            default:
                g = rm;
                break
            }
            break
        }
        const y = c.interpolation !== void 0 ? bC[c.interpolation] : kp
          , b = this._getArrayFromAccessor(o);
        for (let E = 0, C = d.length; E < C; E++) {
            const k = new g(d[E] + "." + ti[u.path],s.array,b,y);
            c.interpolation === "CUBICSPLINE" && this._createCubicSplineTrackInterpolant(k),
            A.push(k)
        }
        return A
    }
    _getArrayFromAccessor(i) {
        let s = i.array;
        if (i.normalized) {
            const o = qA(s.constructor)
              , c = new Float32Array(s.length);
            for (let u = 0, A = s.length; u < A; u++)
                c[u] = s[u] * o;
            s = c
        }
        return s
    }
    _createCubicSplineTrackInterpolant(i) {
        i.createInterpolant = function(o) {
            const c = this instanceof um ? pC : tb;
            return new c(this.times,this.values,this.getValueSize() / 3,o)
        }
        ,
        i.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline = !0
    }
}
function wC(l, i, s) {
    const o = i.attributes
      , c = new jy;
    if (o.POSITION !== void 0) {
        const f = s.json.accessors[o.POSITION]
          , d = f.min
          , g = f.max;
        if (d !== void 0 && g !== void 0) {
            if (c.set(new pe(d[0],d[1],d[2]), new pe(g[0],g[1],g[2])),
            f.normalized) {
                const y = qA(Ns[f.componentType]);
                c.min.multiplyScalar(y),
                c.max.multiplyScalar(y)
            }
        } else {
            console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");
            return
        }
    } else
        return;
    const u = i.targets;
    if (u !== void 0) {
        const f = new pe
          , d = new pe;
        for (let g = 0, y = u.length; g < y; g++) {
            const b = u[g];
            if (b.POSITION !== void 0) {
                const E = s.json.accessors[b.POSITION]
                  , C = E.min
                  , k = E.max;
                if (C !== void 0 && k !== void 0) {
                    if (d.setX(Math.max(Math.abs(C[0]), Math.abs(k[0]))),
                    d.setY(Math.max(Math.abs(C[1]), Math.abs(k[1]))),
                    d.setZ(Math.max(Math.abs(C[2]), Math.abs(k[2]))),
                    E.normalized) {
                        const w = qA(Ns[E.componentType]);
                        d.multiplyScalar(w)
                    }
                    f.max(d)
                } else
                    console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")
            }
        }
        c.expandByVector(f)
    }
    l.boundingBox = c;
    const A = new Ip;
    c.getCenter(A.center),
    A.radius = c.min.distanceTo(c.max) / 2,
    l.boundingSphere = A
}
function Vm(l, i, s) {
    const o = i.attributes
      , c = [];
    function u(A, f) {
        return s.getDependency("accessor", A).then(function(d) {
            l.setAttribute(f, d)
        })
    }
    for (const A in o) {
        const f = FA[A] || A.toLowerCase();
        f in l.attributes || c.push(u(o[A], f))
    }
    if (i.indices !== void 0 && !l.index) {
        const A = s.getDependency("accessor", i.indices).then(function(f) {
            l.setIndex(f)
        });
        c.push(A)
    }
    return NA.workingColorSpace !== ja && "COLOR_0" in o && console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${NA.workingColorSpace}" not supported.`),
    Za(l, i),
    wC(l, i, s),
    Promise.all(c).then(function() {
        return i.targets !== void 0 ? vC(l, i.targets, s) : l
    })
}
class MC extends Gy {
    constructor(i) {
        super(i),
        this.type = Kt
    }
    parse(i) {
        const A = function(K, ie) {
            switch (K) {
            case 1:
                throw new Error("THREE.HDRLoader: Read Error: " + (ie || ""));
            case 2:
                throw new Error("THREE.HDRLoader: Write Error: " + (ie || ""));
            case 3:
                throw new Error("THREE.HDRLoader: Bad File Format: " + (ie || ""));
            default:
            case 4:
                throw new Error("THREE.HDRLoader: Memory Error: " + (ie || ""))
            }
        }
          , b = function(K, ie, Y) {
            ie = ie || 1024;
            let oe = K.pos
              , X = -1
              , ne = 0
              , ce = ""
              , z = String.fromCharCode.apply(null, new Uint16Array(K.subarray(oe, oe + 128)));
            for (; 0 > (X = z.indexOf(`
`)) && ne < ie && oe < K.byteLength; )
                ce += z,
                ne += z.length,
                oe += 128,
                z += String.fromCharCode.apply(null, new Uint16Array(K.subarray(oe, oe + 128)));
            return -1 < X ? (K.pos += ne + X + 1,
            ce + z.slice(0, X)) : !1
        }
          , E = function(K) {
            const ie = /^#\?(\S+)/
              , Y = /^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/
              , Z = /^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/
              , oe = /^\s*FORMAT=(\S+)\s*$/
              , X = /^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/
              , ne = {
                valid: 0,
                string: "",
                comments: "",
                programtype: "RGBE",
                format: "",
                gamma: 1,
                exposure: 1,
                width: 0,
                height: 0
            };
            let ce, z;
            for ((K.pos >= K.byteLength || !(ce = b(K))) && A(1, "no header found"),
            (z = ce.match(ie)) || A(3, "bad initial token"),
            ne.valid |= 1,
            ne.programtype = z[1],
            ne.string += ce + `
`; ce = b(K),
            ce !== !1; ) {
                if (ne.string += ce + `
`,
                ce.charAt(0) === "#") {
                    ne.comments += ce + `
`;
                    continue
                }
                if ((z = ce.match(Y)) && (ne.gamma = parseFloat(z[1])),
                (z = ce.match(Z)) && (ne.exposure = parseFloat(z[1])),
                (z = ce.match(oe)) && (ne.valid |= 2,
                ne.format = z[1]),
                (z = ce.match(X)) && (ne.valid |= 4,
                ne.height = parseInt(z[1], 10),
                ne.width = parseInt(z[2], 10)),
                ne.valid & 2 && ne.valid & 4)
                    break
            }
            return ne.valid & 2 || A(3, "missing format specifier"),
            ne.valid & 4 || A(3, "missing image size specifier"),
            ne
        }
          , C = function(K, ie, Y) {
            const Z = ie;
            if (Z < 8 || Z > 32767 || K[0] !== 2 || K[1] !== 2 || K[2] & 128)
                return new Uint8Array(K);
            Z !== (K[2] << 8 | K[3]) && A(3, "wrong scanline width");
            const oe = new Uint8Array(4 * ie * Y);
            oe.length || A(4, "unable to allocate buffer space");
            let X = 0
              , ne = 0;
            const ce = 4 * Z
              , z = new Uint8Array(4)
              , W = new Uint8Array(ce);
            let te = Y;
            for (; te > 0 && ne < K.byteLength; ) {
                ne + 4 > K.byteLength && A(1),
                z[0] = K[ne++],
                z[1] = K[ne++],
                z[2] = K[ne++],
                z[3] = K[ne++],
                (z[0] != 2 || z[1] != 2 || (z[2] << 8 | z[3]) != Z) && A(3, "bad rgbe scanline format");
                let ue = 0, ge;
                for (; ue < ce && ne < K.byteLength; ) {
                    ge = K[ne++];
                    const O = ge > 128;
                    if (O && (ge -= 128),
                    (ge === 0 || ue + ge > ce) && A(3, "bad scanline data"),
                    O) {
                        const $ = K[ne++];
                        for (let Ae = 0; Ae < ge; Ae++)
                            W[ue++] = $
                    } else
                        W.set(K.subarray(ne, ne + ge), ue),
                        ue += ge,
                        ne += ge
                }
                const I = Z;
                for (let O = 0; O < I; O++) {
                    let $ = 0;
                    oe[X] = W[O + $],
                    $ += Z,
                    oe[X + 1] = W[O + $],
                    $ += Z,
                    oe[X + 2] = W[O + $],
                    $ += Z,
                    oe[X + 3] = W[O + $],
                    X += 4
                }
                te--
            }
            return oe
        }
          , k = function(K, ie, Y, Z) {
            const oe = K[ie + 3]
              , X = Math.pow(2, oe - 128) / 255;
            Y[Z + 0] = K[ie + 0] * X,
            Y[Z + 1] = K[ie + 1] * X,
            Y[Z + 2] = K[ie + 2] * X,
            Y[Z + 3] = 1
        }
          , w = function(K, ie, Y, Z) {
            const oe = K[ie + 3]
              , X = Math.pow(2, oe - 128) / 255;
            Y[Z + 0] = Kl.toHalfFloat(Math.min(K[ie + 0] * X, 65504)),
            Y[Z + 1] = Kl.toHalfFloat(Math.min(K[ie + 1] * X, 65504)),
            Y[Z + 2] = Kl.toHalfFloat(Math.min(K[ie + 2] * X, 65504)),
            Y[Z + 3] = Kl.toHalfFloat(1)
        }
          , j = new Uint8Array(i);
        j.pos = 0;
        const Q = E(j)
          , B = Q.width
          , R = Q.height
          , G = C(j.subarray(j.pos), B, R);
        let U, se, N;
        switch (this.type) {
        case li:
            N = G.length / 4;
            const K = new Float32Array(N * 4);
            for (let Y = 0; Y < N; Y++)
                k(G, Y * 4, K, Y * 4);
            U = K,
            se = li;
            break;
        case Kt:
            N = G.length / 4;
            const ie = new Uint16Array(N * 4);
            for (let Y = 0; Y < N; Y++)
                w(G, Y * 4, ie, Y * 4);
            U = ie,
            se = Kt;
            break;
        default:
            throw new Error("THREE.HDRLoader: Unsupported type: " + this.type)
        }
        return {
            width: B,
            height: R,
            data: U,
            header: Q.string,
            gamma: Q.gamma,
            exposure: Q.exposure,
            type: se
        }
    }
    setDataType(i) {
        return this.type = i,
        this
    }
    load(i, s, o, c) {
        function u(A, f) {
            switch (A.type) {
            case li:
            case Kt:
                A.colorSpace = ja,
                A.minFilter = ya,
                A.magFilter = ya,
                A.generateMipmaps = !1,
                A.flipY = !0;
                break
            }
            s && s(A, f)
        }
        return super.load(i, u, o, c)
    }
}
class QC {
    constructor(i=4) {
        this.pool = i,
        this.queue = [],
        this.workers = [],
        this.workersResolve = [],
        this.workerStatus = 0,
        this.workerCreator = null
    }
    _initWorker(i) {
        if (!this.workers[i]) {
            const s = this.workerCreator();
            s.addEventListener("message", this._onMessage.bind(this, i)),
            this.workers[i] = s
        }
    }
    _getIdleWorker() {
        for (let i = 0; i < this.pool; i++)
            if (!(this.workerStatus & 1 << i))
                return i;
        return -1
    }
    _onMessage(i, s) {
        const o = this.workersResolve[i];
        if (o && o(s),
        this.queue.length) {
            const {resolve: c, msg: u, transfer: A} = this.queue.shift();
            this.workersResolve[i] = c,
            this.workers[i].postMessage(u, A)
        } else
            this.workerStatus ^= 1 << i
    }
    setWorkerCreator(i) {
        this.workerCreator = i
    }
    setWorkerLimit(i) {
        this.pool = i
    }
    postMessage(i, s) {
        return new Promise(o => {
            const c = this._getIdleWorker();
            c !== -1 ? (this._initWorker(c),
            this.workerStatus |= 1 << c,
            this.workersResolve[c] = o,
            this.workers[c].postMessage(i, s)) : this.queue.push({
                resolve: o,
                msg: i,
                transfer: s
            })
        }
        )
    }
    dispose() {
        this.workers.forEach(i => i.terminate()),
        this.workersResolve.length = 0,
        this.workers.length = 0,
        this.queue.length = 0,
        this.workerStatus = 0
    }
}
const xC = 0
  , Xm = 2
  , SC = 1
  , Wm = 2
  , zC = 0
  , TC = 1
  , DC = 10
  , RC = 0
  , ab = 9
  , nb = 15
  , ib = 16
  , sb = 22
  , lb = 37
  , ob = 43
  , rb = 76
  , cb = 83
  , ub = 97
  , Ab = 100
  , hb = 103
  , fb = 109
  , gb = 122
  , db = 123
  , mb = 131
  , pb = 132
  , bb = 133
  , yb = 134
  , vb = 137
  , Eb = 138
  , Cb = 139
  , Bb = 140
  , kb = 141
  , Ib = 142
  , wb = 145
  , Mb = 146
  , Qb = 148
  , xb = 152
  , Sb = 157
  , zb = 158
  , Tb = 165
  , Db = 166
  , Rb = 1000054e3
  , Nb = 1000054001
  , jb = 1000054004
  , Gb = 1000054005
  , oh = 1000066e3
  , Lb = 1000066004;
class Ll {
    constructor(i, s, o, c) {
        this._dataView = void 0,
        this._littleEndian = void 0,
        this._offset = void 0,
        this._dataView = new DataView(i.buffer,i.byteOffset + s,o),
        this._littleEndian = c,
        this._offset = 0
    }
    _nextUint8() {
        const i = this._dataView.getUint8(this._offset);
        return this._offset += 1,
        i
    }
    _nextUint16() {
        const i = this._dataView.getUint16(this._offset, this._littleEndian);
        return this._offset += 2,
        i
    }
    _nextUint32() {
        const i = this._dataView.getUint32(this._offset, this._littleEndian);
        return this._offset += 4,
        i
    }
    _nextUint64() {
        const i = this._dataView.getUint32(this._offset, this._littleEndian) + 4294967296 * this._dataView.getUint32(this._offset + 4, this._littleEndian);
        return this._offset += 8,
        i
    }
    _nextInt32() {
        const i = this._dataView.getInt32(this._offset, this._littleEndian);
        return this._offset += 4,
        i
    }
    _nextUint8Array(i) {
        const s = new Uint8Array(this._dataView.buffer,this._dataView.byteOffset + this._offset,i);
        return this._offset += i,
        s
    }
    _skip(i) {
        return this._offset += i,
        this
    }
    _scan(i, s=0) {
        const o = this._offset;
        let c = 0;
        for (; this._dataView.getUint8(this._offset) !== s && c < i; )
            c++,
            this._offset++;
        return c < i && this._offset++,
        new Uint8Array(this._dataView.buffer,this._dataView.byteOffset + o,c)
    }
}
const Ft = [171, 75, 84, 88, 32, 50, 48, 187, 13, 10, 26, 10];
function Pm(l) {
    return new TextDecoder().decode(l)
}
function NC(l) {
    const i = new Uint8Array(l.buffer,l.byteOffset,Ft.length);
    if (i[0] !== Ft[0] || i[1] !== Ft[1] || i[2] !== Ft[2] || i[3] !== Ft[3] || i[4] !== Ft[4] || i[5] !== Ft[5] || i[6] !== Ft[6] || i[7] !== Ft[7] || i[8] !== Ft[8] || i[9] !== Ft[9] || i[10] !== Ft[10] || i[11] !== Ft[11])
        throw new Error("Missing KTX 2.0 identifier.");
    const s = {
        vkFormat: 0,
        typeSize: 1,
        pixelWidth: 0,
        pixelHeight: 0,
        pixelDepth: 0,
        layerCount: 0,
        faceCount: 1,
        levelCount: 0,
        supercompressionScheme: 0,
        levels: [],
        dataFormatDescriptor: [{
            vendorId: 0,
            descriptorType: 0,
            versionNumber: 2,
            colorModel: 0,
            colorPrimaries: 1,
            transferFunction: 2,
            flags: 0,
            texelBlockDimension: [0, 0, 0, 0],
            bytesPlane: [0, 0, 0, 0, 0, 0, 0, 0],
            samples: []
        }],
        keyValue: {},
        globalData: null
    }
      , o = 17 * Uint32Array.BYTES_PER_ELEMENT
      , c = new Ll(l,Ft.length,o,!0);
    s.vkFormat = c._nextUint32(),
    s.typeSize = c._nextUint32(),
    s.pixelWidth = c._nextUint32(),
    s.pixelHeight = c._nextUint32(),
    s.pixelDepth = c._nextUint32(),
    s.layerCount = c._nextUint32(),
    s.faceCount = c._nextUint32(),
    s.levelCount = c._nextUint32(),
    s.supercompressionScheme = c._nextUint32();
    const u = c._nextUint32()
      , A = c._nextUint32()
      , f = c._nextUint32()
      , d = c._nextUint32()
      , g = c._nextUint64()
      , y = c._nextUint64()
      , b = 3 * Math.max(s.levelCount, 1) * 8
      , E = new Ll(l,Ft.length + o,b,!0);
    for (let I = 0, O = Math.max(s.levelCount, 1); I < O; I++)
        s.levels.push({
            levelData: new Uint8Array(l.buffer,l.byteOffset + E._nextUint64(),E._nextUint64()),
            uncompressedByteLength: E._nextUint64()
        });
    const C = new Ll(l,u,A,!0);
    C._skip(4);
    const k = C._nextUint16()
      , w = C._nextUint16()
      , j = C._nextUint16()
      , Q = C._nextUint16()
      , B = {
        vendorId: k,
        descriptorType: w,
        versionNumber: j,
        colorModel: C._nextUint8(),
        colorPrimaries: C._nextUint8(),
        transferFunction: C._nextUint8(),
        flags: C._nextUint8(),
        texelBlockDimension: [C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8()],
        bytesPlane: [C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8()],
        samples: []
    }
      , R = (Q / 4 - 6) / 4;
    for (let I = 0; I < R; I++) {
        const O = {
            bitOffset: C._nextUint16(),
            bitLength: C._nextUint8(),
            channelType: C._nextUint8(),
            samplePosition: [C._nextUint8(), C._nextUint8(), C._nextUint8(), C._nextUint8()],
            sampleLower: Number.NEGATIVE_INFINITY,
            sampleUpper: Number.POSITIVE_INFINITY
        };
        64 & O.channelType ? (O.sampleLower = C._nextInt32(),
        O.sampleUpper = C._nextInt32()) : (O.sampleLower = C._nextUint32(),
        O.sampleUpper = C._nextUint32()),
        B.samples[I] = O
    }
    s.dataFormatDescriptor.length = 0,
    s.dataFormatDescriptor.push(B);
    const G = new Ll(l,f,d,!0);
    for (; G._offset < d; ) {
        const I = G._nextUint32()
          , O = G._scan(I)
          , $ = Pm(O);
        if (s.keyValue[$] = G._nextUint8Array(I - O.byteLength - 1),
        $.match(/^ktx/i)) {
            const Ae = Pm(s.keyValue[$]);
            s.keyValue[$] = Ae.substring(0, Ae.lastIndexOf("\0"))
        }
        G._skip(I % 4 ? 4 - I % 4 : 0)
    }
    if (y <= 0)
        return s;
    const U = new Ll(l,g,y,!0)
      , se = U._nextUint16()
      , N = U._nextUint16()
      , K = U._nextUint32()
      , ie = U._nextUint32()
      , Y = U._nextUint32()
      , Z = U._nextUint32()
      , oe = [];
    for (let I = 0, O = Math.max(s.levelCount, 1); I < O; I++)
        oe.push({
            imageFlags: U._nextUint32(),
            rgbSliceByteOffset: U._nextUint32(),
            rgbSliceByteLength: U._nextUint32(),
            alphaSliceByteOffset: U._nextUint32(),
            alphaSliceByteLength: U._nextUint32()
        });
    const X = g + U._offset
      , ne = X + K
      , ce = ne + ie
      , z = ce + Y
      , W = new Uint8Array(l.buffer,l.byteOffset + X,K)
      , te = new Uint8Array(l.buffer,l.byteOffset + ne,ie)
      , ue = new Uint8Array(l.buffer,l.byteOffset + ce,Y)
      , ge = new Uint8Array(l.buffer,l.byteOffset + z,Z);
    return s.globalData = {
        endpointCount: se,
        selectorCount: N,
        imageDescs: oe,
        endpointsData: W,
        selectorsData: te,
        tablesData: ue,
        extendedData: ge
    },
    s
}
let hA, Bn, KA;
const fA = {
    env: {
        emscripten_notify_memory_growth: function(l) {
            KA = new Uint8Array(Bn.exports.memory.buffer)
        }
    }
};
class jC {
    init() {
        return hA || (hA = typeof fetch < "u" ? fetch("data:application/wasm;base64," + Zm).then(i => i.arrayBuffer()).then(i => WebAssembly.instantiate(i, fA)).then(this._init) : WebAssembly.instantiate(Buffer.from(Zm, "base64"), fA).then(this._init),
        hA)
    }
    _init(i) {
        Bn = i.instance,
        fA.env.emscripten_notify_memory_growth(0)
    }
    decode(i, s=0) {
        if (!Bn)
            throw new Error("ZSTDDecoder: Await .init() before decoding.");
        const o = i.byteLength
          , c = Bn.exports.malloc(o);
        KA.set(i, c),
        s = s || Number(Bn.exports.ZSTD_findDecompressedSize(c, o));
        const u = Bn.exports.malloc(s)
          , A = Bn.exports.ZSTD_decompress(u, s, c, o)
          , f = KA.slice(u, u + A);
        return Bn.exports.free(c),
        Bn.exports.free(u),
        f
    }
}
const Zm = "AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ"
  , GC = "display-p3"
  , LC = "display-p3-linear";
({
    ...NA.spaces[ba]
});
const gA = new WeakMap;
let dA = 0, mA;
class Da extends dp {
    constructor(i) {
        super(i),
        this.transcoderPath = "",
        this.transcoderBinary = null,
        this.transcoderPending = null,
        this.workerPool = new QC,
        this.workerSourceURL = "",
        this.workerConfig = null,
        typeof MSC_TRANSCODER < "u" && console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')
    }
    setTranscoderPath(i) {
        return this.transcoderPath = i,
        this
    }
    setWorkerLimit(i) {
        return this.workerPool.setWorkerLimit(i),
        this
    }
    async detectSupportAsync(i) {
        return this.workerConfig = {
            astcSupported: await i.hasFeatureAsync("texture-compression-astc"),
            astcHDRSupported: !1,
            etc1Supported: await i.hasFeatureAsync("texture-compression-etc2"),
            etc2Supported: await i.hasFeatureAsync("texture-compression-etc2"),
            dxtSupported: await i.hasFeatureAsync("texture-compression-bc"),
            bptcSupported: await i.hasFeatureAsync("texture-compression-bc"),
            pvrtcSupported: await i.hasFeatureAsync("texture-compression-pvrtc")
        },
        this
    }
    detectSupport(i) {
        return i.isWebGPURenderer === !0 ? this.workerConfig = {
            astcSupported: i.hasFeature("texture-compression-astc"),
            astcHDRSupported: !1,
            etc1Supported: i.hasFeature("texture-compression-etc2"),
            etc2Supported: i.hasFeature("texture-compression-etc2"),
            dxtSupported: i.hasFeature("texture-compression-bc"),
            bptcSupported: i.hasFeature("texture-compression-bc"),
            pvrtcSupported: i.hasFeature("texture-compression-pvrtc")
        } : this.workerConfig = {
            astcSupported: i.extensions.has("WEBGL_compressed_texture_astc"),
            astcHDRSupported: i.extensions.has("WEBGL_compressed_texture_astc") && i.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),
            etc1Supported: i.extensions.has("WEBGL_compressed_texture_etc1"),
            etc2Supported: i.extensions.has("WEBGL_compressed_texture_etc"),
            dxtSupported: i.extensions.has("WEBGL_compressed_texture_s3tc"),
            bptcSupported: i.extensions.has("EXT_texture_compression_bptc"),
            pvrtcSupported: i.extensions.has("WEBGL_compressed_texture_pvrtc") || i.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")
        },
        this
    }
    init() {
        if (!this.transcoderPending) {
            const i = new Wl(this.manager);
            i.setPath(this.transcoderPath),
            i.setWithCredentials(this.withCredentials);
            const s = i.loadAsync("basis_transcoder.js")
              , o = new Wl(this.manager);
            o.setPath(this.transcoderPath),
            o.setResponseType("arraybuffer"),
            o.setWithCredentials(this.withCredentials);
            const c = o.loadAsync("basis_transcoder.wasm");
            this.transcoderPending = Promise.all([s, c]).then( ([u,A]) => {
                const f = Da.BasisWorker.toString()
                  , d = ["/* constants */", "let _EngineFormat = " + JSON.stringify(Da.EngineFormat), "let _EngineType = " + JSON.stringify(Da.EngineType), "let _TranscoderFormat = " + JSON.stringify(Da.TranscoderFormat), "let _BasisFormat = " + JSON.stringify(Da.BasisFormat), "/* basis_transcoder.js */", u, "/* worker */", f.substring(f.indexOf("{") + 1, f.lastIndexOf("}"))].join(`
`);
                this.workerSourceURL = URL.createObjectURL(new Blob([d])),
                this.transcoderBinary = A,
                this.workerPool.setWorkerCreator( () => {
                    const g = new Worker(this.workerSourceURL)
                      , y = this.transcoderBinary.slice(0);
                    return g.postMessage({
                        type: "init",
                        config: this.workerConfig,
                        transcoderBinary: y
                    }, [y]),
                    g
                }
                )
            }
            ),
            dA > 0 && console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),
            dA++
        }
        return this.transcoderPending
    }
    load(i, s, o, c) {
        if (this.workerConfig === null)
            throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
        const u = new Wl(this.manager);
        u.setPath(this.path),
        u.setCrossOrigin(this.crossOrigin),
        u.setWithCredentials(this.withCredentials),
        u.setResponseType("arraybuffer"),
        u.load(i, A => {
            this.parse(A, s, c)
        }
        , o, c)
    }
    parse(i, s, o) {
        if (this.workerConfig === null)
            throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");
        if (gA.has(i))
            return gA.get(i).promise.then(s).catch(o);
        this._createTexture(i).then(c => s ? s(c) : null).catch(o)
    }
    _createTextureFrom(i, s) {
        const {type: o, error: c, data: {faces: u, width: A, height: f, format: d, type: g, dfdFlags: y}} = i;
        if (o === "error")
            return Promise.reject(c);
        let b;
        if (s.faceCount === 6)
            b = new Ly(u,d,g);
        else {
            const E = u[0].mipmaps;
            b = s.layerCount > 1 ? new Uy(E,A,f,s.layerCount,d,g) : new wp(E,A,f,d,g)
        }
        return b.minFilter = u[0].mipmaps.length === 1 ? ya : no,
        b.magFilter = ya,
        b.generateMipmaps = !1,
        b.needsUpdate = !0,
        b.colorSpace = Ub(s),
        b.premultiplyAlpha = !!(y & SC),
        b
    }
    async _createTexture(i, s={}) {
        const o = NC(new Uint8Array(i))
          , c = o.vkFormat === oh && o.dataFormatDescriptor[0].colorModel === 167;
        if (!(o.vkFormat === RC || c && !this.workerConfig.astcHDRSupported))
            return _C(o);
        const A = s
          , f = this.init().then( () => this.workerPool.postMessage({
            type: "transcode",
            buffer: i,
            taskConfig: A
        }, [i])).then(d => this._createTextureFrom(d.data, o));
        return gA.set(i, {
            promise: f
        }),
        f
    }
    dispose() {
        this.workerPool.dispose(),
        this.workerSourceURL && URL.revokeObjectURL(this.workerSourceURL),
        dA--
    }
}
Da.BasisFormat = {
    ETC1S: 0,
    UASTC: 1,
    UASTC_HDR: 2
};
Da.TranscoderFormat = {
    ETC1: 0,
    ETC2: 1,
    BC1: 2,
    BC3: 3,
    BC4: 4,
    BC5: 5,
    BC7_M6_OPAQUE_ONLY: 6,
    BC7_M5: 7,
    PVRTC1_4_RGB: 8,
    PVRTC1_4_RGBA: 9,
    ASTC_4x4: 10,
    ATC_RGB: 11,
    ATC_RGBA_INTERPOLATED_ALPHA: 12,
    RGBA32: 13,
    RGB565: 14,
    BGR565: 15,
    RGBA4444: 16,
    BC6H: 22,
    RGB_HALF: 24,
    RGBA_HALF: 25
};
Da.EngineFormat = {
    RGBAFormat: Mn,
    RGBA_ASTC_4x4_Format: Mr,
    RGB_BPTC_UNSIGNED_Format: Vy,
    RGBA_BPTC_Format: GA,
    RGBA_ETC2_EAC_Format: Qp,
    RGBA_PVRTC_4BPPV1_Format: jA,
    RGBA_S3TC_DXT5_Format: Jy,
    RGB_ETC1_Format: Yy,
    RGB_ETC2_Format: Mp,
    RGB_PVRTC_4BPPV1_Format: Ky,
    RGBA_S3TC_DXT1_Format: LA
};
Da.EngineType = {
    UnsignedByteType: Je,
    HalfFloatType: Kt,
    FloatType: li
};
Da.BasisWorker = function() {
    let l, i, s;
    const o = _EngineFormat
      , c = _EngineType
      , u = _TranscoderFormat
      , A = _BasisFormat;
    self.addEventListener("message", function(k) {
        const w = k.data;
        switch (w.type) {
        case "init":
            l = w.config,
            f(w.transcoderBinary);
            break;
        case "transcode":
            i.then( () => {
                try {
                    const {faces: j, buffers: Q, width: B, height: R, hasAlpha: G, format: U, type: se, dfdFlags: N} = d(w.buffer);
                    self.postMessage({
                        type: "transcode",
                        id: w.id,
                        data: {
                            faces: j,
                            width: B,
                            height: R,
                            hasAlpha: G,
                            format: U,
                            type: se,
                            dfdFlags: N
                        }
                    }, Q)
                } catch (j) {
                    console.error(j),
                    self.postMessage({
                        type: "error",
                        id: w.id,
                        error: j.message
                    })
                }
            }
            );
            break
        }
    });
    function f(k) {
        i = new Promise(w => {
            s = {
                wasmBinary: k,
                onRuntimeInitialized: w
            },
            BASIS(s)
        }
        ).then( () => {
            s.initializeBasis(),
            s.KTX2File === void 0 && console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")
        }
        )
    }
    function d(k) {
        const w = new s.KTX2File(new Uint8Array(k));
        function j() {
            w.close(),
            w.delete()
        }
        if (!w.isValid())
            throw j(),
            new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");
        let Q;
        if (w.isUASTC())
            Q = A.UASTC;
        else if (w.isETC1S())
            Q = A.ETC1S;
        else if (w.isHDR())
            Q = A.UASTC_HDR;
        else
            throw new Error("THREE.KTX2Loader: Unknown Basis encoding");
        const B = w.getWidth()
          , R = w.getHeight()
          , G = w.getLayers() || 1
          , U = w.getLevels()
          , se = w.getFaces()
          , N = w.getHasAlpha()
          , K = w.getDFDFlags()
          , {transcoderFormat: ie, engineFormat: Y, engineType: Z} = b(Q, B, R, N);
        if (!B || !R || !U)
            throw j(),
            new Error("THREE.KTX2Loader:	Invalid texture");
        if (!w.startTranscoding())
            throw j(),
            new Error("THREE.KTX2Loader: .startTranscoding failed");
        const oe = []
          , X = [];
        for (let ne = 0; ne < se; ne++) {
            const ce = [];
            for (let z = 0; z < U; z++) {
                const W = [];
                let te, ue;
                for (let I = 0; I < G; I++) {
                    const O = w.getImageLevelInfo(z, I, ne);
                    ne === 0 && z === 0 && I === 0 && (O.origWidth % 4 !== 0 || O.origHeight % 4 !== 0) && console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),
                    U > 1 ? (te = O.origWidth,
                    ue = O.origHeight) : (te = O.width,
                    ue = O.height);
                    let $ = new Uint8Array(w.getImageTranscodedSizeInBytes(z, I, 0, ie));
                    const Ae = w.transcodeImage($, z, I, ne, ie, 0, -1, -1);
                    if (Z === c.HalfFloatType && ($ = new Uint16Array($.buffer,$.byteOffset,$.byteLength / Uint16Array.BYTES_PER_ELEMENT)),
                    !Ae)
                        throw j(),
                        new Error("THREE.KTX2Loader: .transcodeImage failed.");
                    W.push($)
                }
                const ge = C(W);
                ce.push({
                    data: ge,
                    width: te,
                    height: ue
                }),
                X.push(ge.buffer)
            }
            oe.push({
                mipmaps: ce,
                width: B,
                height: R,
                format: Y,
                type: Z
            })
        }
        return j(),
        {
            faces: oe,
            buffers: X,
            width: B,
            height: R,
            hasAlpha: N,
            dfdFlags: K,
            format: Y,
            type: Z
        }
    }
    const g = [{
        if: "astcSupported",
        basisFormat: [A.UASTC],
        transcoderFormat: [u.ASTC_4x4, u.ASTC_4x4],
        engineFormat: [o.RGBA_ASTC_4x4_Format, o.RGBA_ASTC_4x4_Format],
        engineType: [c.UnsignedByteType],
        priorityETC1S: 1 / 0,
        priorityUASTC: 1,
        needsPowerOfTwo: !1
    }, {
        if: "bptcSupported",
        basisFormat: [A.ETC1S, A.UASTC],
        transcoderFormat: [u.BC7_M5, u.BC7_M5],
        engineFormat: [o.RGBA_BPTC_Format, o.RGBA_BPTC_Format],
        engineType: [c.UnsignedByteType],
        priorityETC1S: 3,
        priorityUASTC: 2,
        needsPowerOfTwo: !1
    }, {
        if: "dxtSupported",
        basisFormat: [A.ETC1S, A.UASTC],
        transcoderFormat: [u.BC1, u.BC3],
        engineFormat: [o.RGBA_S3TC_DXT1_Format, o.RGBA_S3TC_DXT5_Format],
        engineType: [c.UnsignedByteType],
        priorityETC1S: 4,
        priorityUASTC: 5,
        needsPowerOfTwo: !1
    }, {
        if: "etc2Supported",
        basisFormat: [A.ETC1S, A.UASTC],
        transcoderFormat: [u.ETC1, u.ETC2],
        engineFormat: [o.RGB_ETC2_Format, o.RGBA_ETC2_EAC_Format],
        engineType: [c.UnsignedByteType],
        priorityETC1S: 1,
        priorityUASTC: 3,
        needsPowerOfTwo: !1
    }, {
        if: "etc1Supported",
        basisFormat: [A.ETC1S, A.UASTC],
        transcoderFormat: [u.ETC1],
        engineFormat: [o.RGB_ETC1_Format],
        engineType: [c.UnsignedByteType],
        priorityETC1S: 2,
        priorityUASTC: 4,
        needsPowerOfTwo: !1
    }, {
        if: "pvrtcSupported",
        basisFormat: [A.ETC1S, A.UASTC],
        transcoderFormat: [u.PVRTC1_4_RGB, u.PVRTC1_4_RGBA],
        engineFormat: [o.RGB_PVRTC_4BPPV1_Format, o.RGBA_PVRTC_4BPPV1_Format],
        engineType: [c.UnsignedByteType],
        priorityETC1S: 5,
        priorityUASTC: 6,
        needsPowerOfTwo: !0
    }, {
        if: "bptcSupported",
        basisFormat: [A.UASTC_HDR],
        transcoderFormat: [u.BC6H],
        engineFormat: [o.RGB_BPTC_UNSIGNED_Format],
        engineType: [c.HalfFloatType],
        priorityHDR: 1,
        needsPowerOfTwo: !1
    }, {
        basisFormat: [A.ETC1S, A.UASTC],
        transcoderFormat: [u.RGBA32, u.RGBA32],
        engineFormat: [o.RGBAFormat, o.RGBAFormat],
        engineType: [c.UnsignedByteType, c.UnsignedByteType],
        priorityETC1S: 100,
        priorityUASTC: 100,
        needsPowerOfTwo: !1
    }, {
        basisFormat: [A.UASTC_HDR],
        transcoderFormat: [u.RGBA_HALF],
        engineFormat: [o.RGBAFormat],
        engineType: [c.HalfFloatType],
        priorityHDR: 100,
        needsPowerOfTwo: !1
    }]
      , y = {
        [A.ETC1S]: g.filter(k => k.basisFormat.includes(A.ETC1S)).sort( (k, w) => k.priorityUASTC - w.priorityUASTC),
        [A.UASTC]: g.filter(k => k.basisFormat.includes(A.UASTC)).sort( (k, w) => k.priorityUASTC - w.priorityUASTC),
        [A.UASTC_HDR]: g.filter(k => k.basisFormat.includes(A.UASTC_HDR)).sort( (k, w) => k.priorityHDR - w.priorityHDR)
    };
    function b(k, w, j, Q) {
        const B = y[k];
        for (let R = 0; R < B.length; R++) {
            const G = B[R];
            if (G.if && !l[G.if] || !G.basisFormat.includes(k) || Q && G.transcoderFormat.length < 2 || G.needsPowerOfTwo && !(E(w) && E(j)))
                continue;
            const U = G.transcoderFormat[Q ? 1 : 0]
              , se = G.engineFormat[Q ? 1 : 0]
              , N = G.engineType[0];
            return {
                transcoderFormat: U,
                engineFormat: se,
                engineType: N
            }
        }
        throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")
    }
    function E(k) {
        return k <= 2 ? !0 : (k & k - 1) === 0 && k !== 0
    }
    function C(k) {
        if (k.length === 1)
            return k[0];
        let w = 0;
        for (let B = 0; B < k.length; B++) {
            const R = k[B];
            w += R.byteLength
        }
        const j = new Uint8Array(w);
        let Q = 0;
        for (let B = 0; B < k.length; B++) {
            const R = k[B];
            j.set(R, Q),
            Q += R.byteLength
        }
        return j
    }
}
;
const UC = new Set([Mn, UA, Jl, Yl])
  , pA = {
    [fb]: Mn,
    [hb]: Jl,
    [Ab]: Yl,
    [ub]: Mn,
    [cb]: Jl,
    [rb]: Yl,
    [ob]: Mn,
    [lb]: Mn,
    [sb]: Jl,
    [ib]: Jl,
    [nb]: Yl,
    [ab]: Yl,
    [db]: UA,
    [gb]: UA,
    [xb]: Qp,
    [Qb]: Mp,
    [oh]: Mr,
    [zb]: Mr,
    [Sb]: Mr,
    [Lb]: Pu,
    [Db]: Pu,
    [Tb]: Pu,
    [yb]: LA,
    [bb]: LA,
    [pb]: fm,
    [mb]: fm,
    [Eb]: hm,
    [vb]: hm,
    [Bb]: Fy,
    [Cb]: Oy,
    [Ib]: Hy,
    [kb]: _y,
    [Mb]: GA,
    [wb]: GA,
    [Gb]: jA,
    [Nb]: jA,
    [jb]: Am,
    [Rb]: Am
}
  , Is = {
    [fb]: li,
    [hb]: li,
    [Ab]: li,
    [ub]: Kt,
    [cb]: Kt,
    [rb]: Kt,
    [ob]: Je,
    [lb]: Je,
    [sb]: Je,
    [ib]: Je,
    [nb]: Je,
    [ab]: Je,
    [db]: Sp,
    [gb]: xp,
    [xb]: Je,
    [Qb]: Je,
    [oh]: Kt,
    [zb]: Je,
    [Sb]: Je,
    [Lb]: Kt,
    [Db]: Je,
    [Tb]: Je,
    [yb]: Je,
    [bb]: Je,
    [pb]: Je,
    [mb]: Je,
    [Eb]: Je,
    [vb]: Je,
    [Bb]: Je,
    [Cb]: Je,
    [Ib]: Je,
    [kb]: Je,
    [Mb]: Je,
    [wb]: Je,
    [Gb]: Je,
    [Nb]: Je,
    [jb]: Je,
    [Rb]: Je
};
async function _C(l) {
    const {vkFormat: i} = l;
    if (pA[i] === void 0)
        throw new Error("THREE.KTX2Loader: Unsupported vkFormat: " + i);
    Is[i] === void 0 && console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: ' + i);
    let s;
    l.supercompressionScheme === Xm && (mA || (mA = new Promise(async A => {
        const f = new jC;
        await f.init(),
        A(f)
    }
    )),
    s = await mA);
    const o = [];
    for (let A = 0; A < l.levels.length; A++) {
        const f = Math.max(1, l.pixelWidth >> A)
          , d = Math.max(1, l.pixelHeight >> A)
          , g = l.pixelDepth ? Math.max(1, l.pixelDepth >> A) : 0
          , y = l.levels[A];
        let b;
        if (l.supercompressionScheme === xC)
            b = y.levelData;
        else if (l.supercompressionScheme === Xm)
            b = s.decode(y.levelData, y.uncompressedByteLength);
        else
            throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");
        let E;
        Is[i] === li ? E = new Float32Array(b.buffer,b.byteOffset,b.byteLength / Float32Array.BYTES_PER_ELEMENT) : Is[i] === Kt ? E = new Uint16Array(b.buffer,b.byteOffset,b.byteLength / Uint16Array.BYTES_PER_ELEMENT) : Is[i] === Sp || Is[i] === xp ? E = new Uint32Array(b.buffer,b.byteOffset,b.byteLength / Uint32Array.BYTES_PER_ELEMENT) : E = b,
        o.push({
            data: E,
            width: f,
            height: d,
            depth: g
        })
    }
    const c = l.levelCount === 0 || o.length > 1;
    let u;
    if (UC.has(pA[i]))
        u = l.pixelDepth === 0 ? new ri(o[0].data,l.pixelWidth,l.pixelHeight) : new qy(o[0].data,l.pixelWidth,l.pixelHeight,l.pixelDepth),
        u.minFilter = c ? vp : Tr,
        u.magFilter = Tr,
        u.generateMipmaps = l.levelCount === 0;
    else {
        if (l.pixelDepth > 0)
            throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");
        u = new wp(o,l.pixelWidth,l.pixelHeight),
        u.minFilter = c ? no : ya,
        u.magFilter = ya
    }
    return u.mipmaps = o,
    u.type = Is[i],
    u.format = pA[i],
    u.colorSpace = Ub(l),
    u.needsUpdate = !0,
    Promise.resolve(u)
}
function Ub(l) {
    const i = l.dataFormatDescriptor[0];
    return i.colorPrimaries === TC ? i.transferFunction === Wm ? ba : ja : i.colorPrimaries === DC ? i.transferFunction === Wm ? GC : LC : i.colorPrimaries === zC ? to : (console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${i.colorPrimaries}"`),
    to)
}
var HC = (function() {
    var l = "b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb"
      , i = "b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb"
      , s = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 3, 2, 0, 0, 5, 3, 1, 0, 1, 12, 1, 0, 10, 22, 2, 12, 0, 65, 0, 65, 0, 65, 0, 252, 10, 0, 0, 11, 7, 0, 65, 0, 253, 15, 26, 11])
      , o = new Uint8Array([32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16, 19, 54, 20, 9, 27, 255, 113, 17, 42, 67, 24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21, 25, 63, 75, 136, 108, 28, 118, 29, 73, 115]);
    if (typeof WebAssembly != "object")
        return {
            supported: !1
        };
    var c = WebAssembly.validate(s) ? f(i) : f(l), u, A = WebAssembly.instantiate(c, {}).then(function(Q) {
        u = Q.instance,
        u.exports.__wasm_call_ctors()
    });
    function f(Q) {
        for (var B = new Uint8Array(Q.length), R = 0; R < Q.length; ++R) {
            var G = Q.charCodeAt(R);
            B[R] = G > 96 ? G - 97 : G > 64 ? G - 39 : G + 4
        }
        for (var U = 0, R = 0; R < Q.length; ++R)
            B[U++] = B[R] < 60 ? o[B[R]] : (B[R] - 60) * 64 + B[++R];
        return B.buffer.slice(0, U)
    }
    function d(Q, B, R, G, U, se, N) {
        var K = Q.exports.sbrk
          , ie = G + 3 & -4
          , Y = K(ie * U)
          , Z = K(se.length)
          , oe = new Uint8Array(Q.exports.memory.buffer);
        oe.set(se, Z);
        var X = B(Y, G, U, Z, se.length);
        if (X == 0 && N && N(Y, ie, U),
        R.set(oe.subarray(Y, Y + G * U)),
        K(Y - K(0)),
        X != 0)
            throw new Error("Malformed buffer data: " + X)
    }
    var g = {
        NONE: "",
        OCTAHEDRAL: "meshopt_decodeFilterOct",
        QUATERNION: "meshopt_decodeFilterQuat",
        EXPONENTIAL: "meshopt_decodeFilterExp"
    }
      , y = {
        ATTRIBUTES: "meshopt_decodeVertexBuffer",
        TRIANGLES: "meshopt_decodeIndexBuffer",
        INDICES: "meshopt_decodeIndexSequence"
    }
      , b = []
      , E = 0;
    function C(Q) {
        var B = {
            object: new Worker(Q),
            pending: 0,
            requests: {}
        };
        return B.object.onmessage = function(R) {
            var G = R.data;
            B.pending -= G.count,
            B.requests[G.id][G.action](G.value),
            delete B.requests[G.id]
        }
        ,
        B
    }
    function k(Q) {
        for (var B = "self.ready = WebAssembly.instantiate(new Uint8Array([" + new Uint8Array(c) + "]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = " + j.name + ";" + d.toString() + j.toString(), R = new Blob([B],{
            type: "text/javascript"
        }), G = URL.createObjectURL(R), U = b.length; U < Q; ++U)
            b[U] = C(G);
        for (var U = Q; U < b.length; ++U)
            b[U].object.postMessage({});
        b.length = Q,
        URL.revokeObjectURL(G)
    }
    function w(Q, B, R, G, U) {
        for (var se = b[0], N = 1; N < b.length; ++N)
            b[N].pending < se.pending && (se = b[N]);
        return new Promise(function(K, ie) {
            var Y = new Uint8Array(R)
              , Z = ++E;
            se.pending += Q,
            se.requests[Z] = {
                resolve: K,
                reject: ie
            },
            se.object.postMessage({
                id: Z,
                count: Q,
                size: B,
                source: Y,
                mode: G,
                filter: U
            }, [Y.buffer])
        }
        )
    }
    function j(Q) {
        var B = Q.data;
        if (!B.id)
            return self.close();
        self.ready.then(function(R) {
            try {
                var G = new Uint8Array(B.count * B.size);
                d(R, R.exports[B.mode], G, B.count, B.size, B.source, R.exports[B.filter]),
                self.postMessage({
                    id: B.id,
                    count: B.count,
                    action: "resolve",
                    value: G
                }, [G.buffer])
            } catch (U) {
                self.postMessage({
                    id: B.id,
                    count: B.count,
                    action: "reject",
                    value: U
                })
            }
        })
    }
    return {
        ready: A,
        supported: !0,
        useWorkers: function(Q) {
            k(Q)
        },
        decodeVertexBuffer: function(Q, B, R, G, U) {
            d(u, u.exports.meshopt_decodeVertexBuffer, Q, B, R, G, u.exports[g[U]])
        },
        decodeIndexBuffer: function(Q, B, R, G) {
            d(u, u.exports.meshopt_decodeIndexBuffer, Q, B, R, G)
        },
        decodeIndexSequence: function(Q, B, R, G) {
            d(u, u.exports.meshopt_decodeIndexSequence, Q, B, R, G)
        },
        decodeGltfBuffer: function(Q, B, R, G, U, se) {
            d(u, u.exports[y[U]], Q, B, R, G, u.exports[g[se]])
        },
        decodeGltfBufferAsync: function(Q, B, R, G, U) {
            return b.length > 0 ? w(Q, B, R, y[G], g[U]) : A.then(function() {
                var se = new Uint8Array(Q * B);
                return d(u, u.exports[y[G]], se, Q, B, R, u.exports[g[U]]),
                se
            })
        }
    }
}
)();
class OC {
    constructor(i) {
        V(this, "ktx");
        V(this, "gltf");
        V(this, "cache", new Map);
        V(this, "gpuBytes", 0);
        V(this, "deferring", !1);
        V(this, "open");
        V(this, "gate", new Promise(i => this.open = i));
        V(this, "first", []);
        V(this, "pmrem", null);
        V(this, "envTarget", null);
        V(this, "envWidth", 0);
        this.renderer = i,
        this.ktx = new Da().setTranscoderPath(aa("assets/3d/basis/")).detectSupport(i),
        this.gltf = new YE().setKTX2Loader(this.ktx).setMeshoptDecoder(HC)
    }
    later(i) {
        const s = this.deferring;
        this.deferring = !0;
        try {
            return i()
        } finally {
            this.deferring = s
        }
    }
    release() {
        var i;
        (i = performance.mark) == null || i.call(performance, "first-look"),
        this.open()
    }
    afterFirstLook() {
        return this.gate
    }
    firstLook(i=8e3) {
        return Promise.race([Promise.all(this.first).then( () => {}
        ), new Promise(s => setTimeout(s, i))])
    }
    start(i) {
        if (this.deferring)
            return this.gate.then(i);
        const s = i();
        return this.first.push(s.catch( () => null)),
        s
    }
    tex(i, s={}) {
        const o = `${i}|${s.srgb ? 1 : 0}`;
        let c = this.cache.get(o);
        return c || (c = this.start( () => this.ktx.loadAsync(aa(`assets/3d/tex/${i}.ktx2`))).then(u => {
            u.colorSpace = s.srgb ? ba : to,
            u.wrapS = u.wrapT = eo,
            u.anisotropy = Math.min(s.anisotropy ?? 4, this.renderer.capabilities.getMaxAnisotropy());
            const A = u.image;
            return this.gpuBytes += Math.round(A.width * A.height * 1.33),
            u
        }
        ).catch( () => null),
        this.cache.set(o, c)),
        c.then(u => {
            if (!u || !s.repeat)
                return u;
            const A = u.clone();
            return A.repeat.set(...Array.isArray(s.repeat) ? s.repeat : [s.repeat, s.repeat]),
            A.needsUpdate = !0,
            A
        }
        )
    }
    image(i, s=!0) {
        return this.start( () => new yp().loadAsync(aa(i))).then(o => {
            o.colorSpace = s ? ba : to,
            o.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
            const c = o.image;
            return this.gpuBytes += Math.round(c.width * c.height * 4 * 1.33),
            o
        }
        ).catch( () => null)
    }
    model(i) {
        return this.start( () => this.gltf.loadAsync(aa(i))).catch( () => null)
    }
    envPlaceholder(i=512) {
        if (this.envTarget)
            return this.envTarget.texture;
        const s = A => Kl.toHalfFloat(A)
          , o = new Uint16Array(i * 4);
        for (let A = 0; A < i; A++)
            o.set([s(.42), s(.33), s(.24), s(1)], A * 4);
        const c = new ri(o,i,1,Mn,Kt);
        c.mapping = gm,
        c.minFilter = c.magFilter = ya,
        c.needsUpdate = !0,
        this.pmrem = new dm(this.renderer),
        this.envTarget = this.pmrem.fromEquirectangular(c),
        this.envWidth = i,
        c.dispose();
        const u = i / 4;
        return this.gpuBytes += u * u * 6 * 8 * 1.5,
        this.envTarget.texture
    }
    async env(i) {
        var s, o;
        try {
            let c = await new MC().setDataType(Kt).loadAsync(aa(i));
            const u = c.image;
            if (this.envWidth && u.width * 2 === this.envWidth) {
                const y = u.width * 2
                  , b = u.height * 2
                  , E = new Uint16Array(y * b * 4);
                for (let C = 0; C < b; C++)
                    for (let k = 0; k < y; k++) {
                        const w = ((C >> 1) * u.width + (k >> 1)) * 4 | 0
                          , j = (C * y + k) * 4;
                        E[j] = u.data[w],
                        E[j + 1] = u.data[w + 1],
                        E[j + 2] = u.data[w + 2],
                        E[j + 3] = u.data[w + 3]
                    }
                c.dispose(),
                c = new ri(E,y,b,Mn,Kt),
                c.colorSpace = ja,
                c.minFilter = c.magFilter = ya,
                c.generateMipmaps = !1,
                c.flipY = !0,
                c.needsUpdate = !0
            }
            c.mapping = gm;
            const A = c.image.width
              , f = this.envTarget && A === this.envWidth
              , d = this.pmrem ?? new dm(this.renderer)
              , g = d.fromEquirectangular(c, f ? this.envTarget : null);
            return c.dispose(),
            d.dispose(),
            this.pmrem = null,
            f || (this.envTarget = g,
            this.gpuBytes += (A / 4) ** 2 * 6 * 8 * 1.5),
            g.texture
        } catch {
            return (s = this.pmrem) == null || s.dispose(),
            this.pmrem = null,
            ((o = this.envTarget) == null ? void 0 : o.texture) ?? null
        }
    }
}
const bA = (l, i, s, o) => {
    const c = new ri(new Uint8Array([l, i, s, 255]),1,1);
    return c.colorSpace = o ? ba : to,
    c.wrapS = c.wrapT = eo,
    c.needsUpdate = !0,
    c
}
  , Ka = {
    white: bA(255, 255, 255, !0),
    normal: bA(128, 128, 255, !1),
    orm: bA(255, 255, 0, !1)
};
function Ss(l, i, s, o) {
    s.then(c => {
        if (!c)
            return;
        const u = o ? c.clone() : c;
        o && (u.repeat.set(o[0], o[1]),
        u.needsUpdate = !0),
        l[i] = u
    }
    )
}
const FC = "varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }"
  , qC = `
uniform sampler2D tSrc; uniform vec2 texel; varying vec2 vUv;
void main(){
  // dual-kawase downsample (5 taps), with a soft clamp so a single hot pixel cannot flicker the bloom
  vec3 c = texture2D(tSrc, vUv).rgb * 4.0;
  c += texture2D(tSrc, vUv + texel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2( 1.0, -1.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2(-1.0,  1.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2( 1.0,  1.0)).rgb;
  c /= 8.0;
  gl_FragColor = vec4(min(c, vec3(64.0)), 1.0);
}`
  , KC = `
uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 texel; varying vec2 vUv;
void main(){
  // dual-kawase upsample (8 taps, tent) + the level below
  vec3 c = vec3(0.0);
  c += texture2D(tSrc, vUv + texel * vec2(-2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2( 2.0, 0.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2( 0.0,-2.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2( 0.0, 2.0)).rgb;
  c += texture2D(tSrc, vUv + texel * vec2(-1.0,-1.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + texel * vec2( 1.0,-1.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + texel * vec2(-1.0, 1.0)).rgb * 2.0;
  c += texture2D(tSrc, vUv + texel * vec2( 1.0, 1.0)).rgb * 2.0;
  gl_FragColor = vec4(c / 12.0 + texture2D(tAdd, vUv).rgb, 1.0);
}`
  , YC = `
uniform sampler2D tScene; uniform sampler2D tBloom; uniform sampler2D tBlurA; uniform sampler2D tBlurB;
uniform float bloom; uniform float levels; uniform float vignette; uniform vec3 tilt; uniform float time;
varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233)) + time) * 43758.5453); }
void main(){
  vec3 c = texture2D(tScene, vUv).rgb;
  // miniature tilt-shift: sharp band around tilt.x (screen height), blur grows above/below
  float k = tilt.z * smoothstep(tilt.y, tilt.y + 0.28, abs(vUv.y - tilt.x));
  if (k > 0.001) {
    vec3 b = mix(texture2D(tBlurA, vUv).rgb, texture2D(tBlurB, vUv).rgb, clamp(k * 1.4 - 0.4, 0.0, 1.0));
    c = mix(c, b, clamp(k, 0.0, 1.0));
  }
  c += texture2D(tBloom, vUv).rgb / levels * bloom;
  vec2 d = vUv - 0.5;
  c *= 1.0 - vignette * smoothstep(0.25, 0.95, dot(d, d) * 2.2);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.rgb += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
}`;
class JC {
    constructor(i, s, o) {
        V(this, "params", {
            bloom: .06,
            vignette: .35,
            tiltCenter: .5,
            tiltWidth: .16,
            tilt: 0
        });
        V(this, "scene");
        V(this, "down", []);
        V(this, "up", []);
        V(this, "cam", new Bp(-1,1,1,-1,0,1));
        V(this, "quad");
        V(this, "mDown");
        V(this, "mUp");
        V(this, "mComp");
        V(this, "black");
        this.renderer = i,
        this.levels = s;
        const c = i.extensions
          , A = {
            type: c.has("EXT_color_buffer_half_float") || c.has("EXT_color_buffer_float") ? Kt : Je,
            format: Mn,
            depthBuffer: !1,
            stencilBuffer: !1,
            minFilter: ya,
            magFilter: ya,
            generateMipmaps: !1
        };
        this.scene = new Qr(1,1,{
            ...A,
            depthBuffer: !0,
            samples: o
        });
        for (let g = 0; g < s; g++)
            this.down.push(new Qr(1,1,A)),
            this.up.push(new Qr(1,1,A));
        const f = new _i;
        f.setAttribute("position", new Qn([-1, -1, 0, 3, -1, 0, -1, 3, 0],3));
        const d = {
            vertexShader: FC,
            depthTest: !1,
            depthWrite: !1
        };
        this.mDown = new Ni({
            ...d,
            fragmentShader: qC,
            uniforms: {
                tSrc: {
                    value: null
                },
                texel: {
                    value: new js
                }
            },
            toneMapped: !1
        }),
        this.mUp = new Ni({
            ...d,
            fragmentShader: KC,
            uniforms: {
                tSrc: {
                    value: null
                },
                tAdd: {
                    value: null
                },
                texel: {
                    value: new js
                }
            },
            toneMapped: !1
        }),
        this.black = new ri(new Uint8Array([0, 0, 0, 255]),1,1),
        this.black.needsUpdate = !0,
        this.mComp = new Ni({
            ...d,
            fragmentShader: YC,
            uniforms: {
                tScene: {
                    value: this.scene.texture
                },
                tBloom: {
                    value: null
                },
                tBlurA: {
                    value: null
                },
                tBlurB: {
                    value: null
                },
                bloom: {
                    value: 0
                },
                levels: {
                    value: s
                },
                vignette: {
                    value: 0
                },
                tilt: {
                    value: new pe(.5,.16,0)
                },
                time: {
                    value: 0
                }
            },
            toneMapped: !0
        }),
        this.quad = new ut(f,this.mDown),
        this.quad.frustumCulled = !1
    }
    get sceneTarget() {
        return this.scene
    }
    setSize(i, s) {
        this.scene.setSize(i, s);
        let o = i
          , c = s;
        for (let u = 0; u < this.levels; u++)
            o = Math.max(1, Math.floor(o / 2)),
            c = Math.max(1, Math.floor(c / 2)),
            this.down[u].setSize(o, c),
            this.up[u].setSize(o, c)
    }
    bytes() {
        const i = s => s.width * s.height * 8;
        return i(this.scene) * (this.scene.samples > 1 ? this.scene.samples + 1 : 1) + this.down.reduce( (s, o, c) => s + i(o) + i(this.up[c]), 0)
    }
    pass(i, s) {
        this.quad.material = i,
        this.renderer.setRenderTarget(s),
        this.renderer.render(this.quad, this.cam)
    }
    render(i, s, o) {
        const c = this.renderer;
        c.setRenderTarget(this.scene),
        c.render(i, s);
        let u = this.scene.texture;
        for (let d = 0; d < this.levels; d++)
            this.mDown.uniforms.tSrc.value = u,
            this.mDown.uniforms.texel.value.set(.5 / this.down[d].width, .5 / this.down[d].height),
            this.pass(this.mDown, this.down[d]),
            u = this.down[d].texture;
        for (let d = this.levels - 2; d >= 0; d--) {
            const g = d === this.levels - 2 ? this.down[d + 1].texture : this.up[d + 1].texture;
            this.mUp.uniforms.tSrc.value = g,
            this.mUp.uniforms.tAdd.value = this.down[d].texture,
            this.mUp.uniforms.texel.value.set(.5 / this.down[d].width, .5 / this.down[d].height),
            this.pass(this.mUp, this.up[d])
        }
        const A = this.mComp.uniforms
          , f = this.params;
        A.tBloom.value = this.levels > 1 ? this.up[0].texture : this.black,
        A.tBlurA.value = this.down[Math.min(1, this.levels - 1)].texture,
        A.tBlurB.value = this.down[Math.min(2, this.levels - 1)].texture,
        A.bloom.value = f.bloom,
        A.vignette.value = f.vignette,
        A.tilt.value.set(f.tiltCenter, f.tiltWidth, f.tilt),
        A.time.value = o % 100,
        this.pass(this.mComp, null)
    }
    dispose() {
        [this.scene, ...this.down, ...this.up].forEach(i => i.dispose()),
        [this.mDown, this.mUp, this.mComp].forEach(i => i.dispose()),
        this.quad.geometry.dispose(),
        this.black.dispose()
    }
}
const VC = {
    low: {
        calls: 60,
        tris: 15e4,
        programs: 44,
        gpuMB: 60
    },
    mid: {
        calls: 90,
        tris: 3e5,
        programs: 58,
        gpuMB: 100
    },
    high: {
        calls: 120,
        tris: 6e5,
        programs: 58,
        gpuMB: 160
    }
}
  , Si = {
    low: {
        tier: "low",
        dprMax: 1,
        dprMin: .7,
        pixels: 9e5,
        post: !1,
        msaa: 0,
        shadows: !1,
        shadowSize: 0,
        snow: 600,
        sheen: !1,
        interior: !1,
        bloomLevels: 0,
        dof: !1
    },
    mid: {
        tier: "mid",
        dprMax: 1.3,
        dprMin: .75,
        pixels: 12e5,
        post: !0,
        msaa: 0,
        shadows: !0,
        shadowSize: 1024,
        snow: 1500,
        sheen: !0,
        interior: !0,
        bloomLevels: 3,
        dof: !1
    },
    high: {
        tier: "high",
        dprMax: 2,
        dprMin: .9,
        pixels: 26e5,
        post: !0,
        msaa: 4,
        shadows: !0,
        shadowSize: 2048,
        snow: 3e3,
        sheen: !0,
        interior: !0,
        bloomLevels: 5,
        dof: !0
    }
};
function $m(l) {
    var f;
    if (l && l in Si)
        return {
            ...Si[l]
        };
    const i = navigator
      , s = i.deviceMemory ?? 4
      , o = i.hardwareConcurrency ?? 4
      , c = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || matchMedia("(pointer: coarse)").matches;
    let u = "";
    try {
        const g = document.createElement("canvas").getContext("webgl2")
          , y = g == null ? void 0 : g.getExtension("WEBGL_debug_renderer_info");
        u = y && g ? String(g.getParameter(y.UNMASKED_RENDERER_WEBGL)) : "",
        (f = g == null ? void 0 : g.getExtension("WEBGL_lose_context")) == null || f.loseContext()
    } catch {}
    if (/Mali-4|Mali-T|Mali-G(31|51|52|57)|Adreno \(TM\) [1-5]\d\d|PowerVR|SwiftShader|llvmpipe|Intel\(R\) HD Graphics [2-5]/i.test(u) || s <= 2 || o <= 2)
        return {
            ...Si.low
        };
    if (c) {
        const d = /Apple GPU/i.test(u) || /iPhone|iPad/.test(navigator.userAgent);
        return {
            ...Si[d || s >= 6 && o >= 8 ? "mid" : s <= 3 ? "low" : "mid"]
        }
    }
    return /Intel\(R\) (HD|UHD) Graphics/i.test(u) ? {
        ...Si.mid,
        pixels: 95e4,
        dprMax: 1.1
    } : /Intel|Radeon\(TM\) (Vega|Graphics)|AMD Radeon Graphics|Microsoft Basic/i.test(u) ? {
        ...Si.mid
    } : {
        ...Si.high
    }
}
class XC {
    constructor() {
        V(this, "el", document.createElement("pre"));
        V(this, "times", []);
        V(this, "acc", 0);
        Object.assign(this.el.style, {
            position: "fixed",
            left: "6px",
            bottom: "6px",
            zIndex: "9999",
            margin: "0",
            padding: "6px 8px",
            borderRadius: "6px",
            background: "rgba(10,14,24,0.78)",
            color: "#e8f2e0",
            font: "11px/1.35 ui-monospace,Consolas,monospace",
            pointerEvents: "none",
            whiteSpace: "pre"
        }),
        document.body.appendChild(this.el)
    }
    frame(i, s, o, c, u, A) {
        var k;
        if (this.times.push(i),
        this.times.length > 240 && this.times.shift(),
        this.acc += i,
        this.acc < .5)
            return;
        this.acc = 0;
        const f = [...this.times].sort( (w, j) => j - w)
          , d = this.times.reduce( (w, j) => w + j, 0) / this.times.length
          , g = f[Math.max(0, Math.floor(f.length * .01) - 0)] || d
          , y = VC[c]
          , b = o.info
          , E = (w, j) => w > j ? " ✗" : ""
          , C = ((k = b.programs) == null ? void 0 : k.length) ?? 0;
        this.el.textContent = [`${c}  dpr ${u.toFixed(2)}  ${o.domElement.width}×${o.domElement.height}`, `fps ${(1 / d).toFixed(0)}  1%low ${(1 / g).toFixed(0)}  js ${s.toFixed(1)}ms`, `calls ${b.render.calls}/${y.calls}${E(b.render.calls, y.calls)}  tris ${(b.render.triangles / 1e3).toFixed(0)}k/${y.tris / 1e3}k${E(b.render.triangles, y.tris)}`, `prog ${C}/${y.programs}${E(C, y.programs)}  gpu ${A.toFixed(0)}/${y.gpuMB}MB${E(A, y.gpuMB)}`].join(`
`),
        this.el.style.color = this.el.textContent.includes("✗") ? "#ffb4a8" : "#e8f2e0"
    }
}
const WC = `
attribute vec3 aSeed; // x = speed, y = phase, z = size
uniform float uTime; uniform float uHeight; uniform float uPx; uniform float uMax; uniform float uAmount;
varying float vFade; varying float vSoft;
void main(){
  vec3 p = position;
  float fall = mod(uTime * aSeed.x + aSeed.y * uHeight, uHeight);
  p.y = uHeight - fall;
  p.x += sin(uTime * 0.7 + aSeed.y * 31.0) * 1.2 + sin(uTime * 1.9 + aSeed.y * 7.0) * 0.4;
  p.z += cos(uTime * 0.6 + aSeed.y * 17.0) * 1.2;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = aSeed.z * uPx / max(-mv.z, 1.0);
  vSoft = clamp((size - 6.0) / 18.0, 0.0, 1.0);        // big (near) flakes become soft bokeh
  gl_PointSize = min(size, uMax);
  vFade = smoothstep(0.0, 0.12, p.y / uHeight) * (1.0 - smoothstep(0.85, 1.0, p.y / uHeight)) * step(fract(aSeed.y * 13.7), uAmount);
}`
  , PC = `
varying float vFade; varying float vSoft;
void main(){
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  float a = mix(1.0 - smoothstep(0.55, 1.0, r), (1.0 - r) * 0.3, vSoft) * vFade * 0.85;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vec3(1.25, 1.27, 1.32) * a, a);
}`;
class ZC {
    constructor(i, s, o=70) {
        V(this, "points");
        V(this, "u", {
            uTime: {
                value: 0
            },
            uHeight: {
                value: 70
            },
            uPx: {
                value: 300
            },
            uMax: {
                value: 28
            },
            uAmount: {
                value: 0
            }
        });
        V(this, "amount", 0);
        V(this, "target", 0);
        this.u.uHeight.value = o;
        const c = new Float32Array(i * 3)
          , u = new Float32Array(i * 3);
        let A = 5;
        const f = () => (A = A * 16807 % 2147483647) / 2147483647;
        for (let y = 0; y < i; y++)
            c.set([(f() * 2 - 1) * s, 0, (f() * 2 - 1) * s], y * 3),
            u.set([3 + f() * 5, f(), .09 + f() * .15], y * 3);
        const d = new _i;
        d.setAttribute("position", new Ri(c,3)),
        d.setAttribute("aSeed", new Ri(u,3)),
        d.boundingSphere = new Ip(new pe(0,o / 2,0),Math.hypot(s * 1.5, o));
        const g = new Ni({
            uniforms: this.u,
            vertexShader: WC,
            fragmentShader: PC,
            transparent: !0,
            depthWrite: !1,
            blending: Xy,
            premultipliedAlpha: !0,
            toneMapped: !0
        });
        this.points = new Ep(d,g),
        this.points.renderOrder = 4
    }
    setFalling(i, s=!1) {
        this.target = i ? 1 : 0,
        s && (this.amount = this.target)
    }
    update(i, s, o) {
        this.amount += (this.target - this.amount) * Math.min(1, s * .6),
        this.u.uTime.value = i,
        this.u.uAmount.value = this.amount,
        this.u.uPx.value = o * .9,
        this.u.uMax.value = Math.max(8, o * .018),
        this.points.visible = this.amount > .01
    }
}
const Ul = new pe;
function Sa(l, i, s, o, c, u) {
    const A = 2 * Math.PI * c / 4
      , f = Math.max(u - 2 * c, 0)
      , d = Math.PI / 4;
    Ul.copy(i),
    Ul[o] = 0,
    Ul.normalize();
    const g = .5 * A / (A + f)
      , y = 1 - Ul.angleTo(l) / d;
    return Math.sign(Ul[s]) === 1 ? y * g : f / (A + f) + g + g * (1 - y)
}
class zs extends Wy {
    constructor(i=1, s=1, o=1, c=2, u=.1) {
        const A = c * 2 + 1;
        if (u = Math.min(i / 2, s / 2, o / 2, u),
        super(1, 1, 1, A, A, A),
        this.type = "RoundedBoxGeometry",
        this.parameters = {
            width: i,
            height: s,
            depth: o,
            segments: c,
            radius: u
        },
        A === 1)
            return;
        const f = this.toNonIndexed();
        this.index = null,
        this.attributes.position = f.attributes.position,
        this.attributes.normal = f.attributes.normal,
        this.attributes.uv = f.attributes.uv;
        const d = new pe
          , g = new pe
          , y = new pe(i,s,o).divideScalar(2).subScalar(u)
          , b = this.attributes.position.array
          , E = this.attributes.normal.array
          , C = this.attributes.uv.array
          , k = b.length / 6
          , w = new pe
          , j = .5 / A;
        for (let Q = 0, B = 0; Q < b.length; Q += 3,
        B += 2)
            switch (d.fromArray(b, Q),
            g.copy(d),
            g.x -= Math.sign(g.x) * j,
            g.y -= Math.sign(g.y) * j,
            g.z -= Math.sign(g.z) * j,
            g.normalize(),
            b[Q + 0] = y.x * Math.sign(d.x) + g.x * u,
            b[Q + 1] = y.y * Math.sign(d.y) + g.y * u,
            b[Q + 2] = y.z * Math.sign(d.z) + g.z * u,
            E[Q + 0] = g.x,
            E[Q + 1] = g.y,
            E[Q + 2] = g.z,
            Math.floor(Q / k)) {
            case 0:
                w.set(1, 0, 0),
                C[B + 0] = Sa(w, g, "z", "y", u, o),
                C[B + 1] = 1 - Sa(w, g, "y", "z", u, s);
                break;
            case 1:
                w.set(-1, 0, 0),
                C[B + 0] = 1 - Sa(w, g, "z", "y", u, o),
                C[B + 1] = 1 - Sa(w, g, "y", "z", u, s);
                break;
            case 2:
                w.set(0, 1, 0),
                C[B + 0] = 1 - Sa(w, g, "x", "z", u, i),
                C[B + 1] = Sa(w, g, "z", "x", u, o);
                break;
            case 3:
                w.set(0, -1, 0),
                C[B + 0] = 1 - Sa(w, g, "x", "z", u, i),
                C[B + 1] = 1 - Sa(w, g, "z", "x", u, o);
                break;
            case 4:
                w.set(0, 0, 1),
                C[B + 0] = 1 - Sa(w, g, "x", "y", u, i),
                C[B + 1] = 1 - Sa(w, g, "y", "x", u, s);
                break;
            case 5:
                w.set(0, 0, -1),
                C[B + 0] = Sa(w, g, "x", "y", u, i),
                C[B + 1] = 1 - Sa(w, g, "y", "x", u, s);
                break
            }
    }
    static fromJSON(i) {
        return new zs(i.width,i.height,i.depth,i.segments,i.radius)
    }
}
const ji = {
    half: 31,
    height: 16,
    wall: .9,
    lidH: 5,
    lidOver: .8,
    rib: 5.4
}
  , ws = {
    x: 92,
    z: 2,
    ry: .14
}
  , yA = 1.32
  , $C = 1.25
  , eB = ji.half - ji.wall
  , $a = .9
  , tB = l => l <= 0 ? 0 : l >= 1 ? 1 : l * l * (3 - 2 * l)
  , ai = (l, i, s) => tB((l - i) / (s - i))
  , aB = l => (l = Math.min(1, Math.max(0, l)),
1 + (1.4 + 1) * Math.pow(l - 1, 3) + 1.4 * Math.pow(l - 1, 2));
function kr(l, i, s, o=48, c=0, u=4) {
    const A = new Rr(l,!1,"centripetal")
      , f = []
      , d = []
      , g = []
      , y = new pe(0,1,0);
    for (let E = 0; E <= o; E++) {
        const C = E / o
          , k = A.getPointAt(C)
          , w = A.getTangentAt(C);
        let j = s ? s.clone() : new pe().crossVectors(w, y);
        if (j.lengthSq() < 1e-6 && (j = new pe(1,0,0)),
        j.normalize(),
        c && j.applyAxisAngle(w, Math.sin(C * Math.PI) * c),
        j.multiplyScalar(i / 2),
        f.push(k.x - j.x, k.y - j.y, k.z - j.z, k.x + j.x, k.y + j.y, k.z + j.z),
        d.push(0, C * u, 1, C * u),
        E < o) {
            const Q = E * 2;
            g.push(Q, Q + 1, Q + 2, Q + 1, Q + 3, Q + 2)
        }
    }
    const b = new _i;
    return b.setAttribute("position", new Qn(f,3)),
    b.setAttribute("uv", new Qn(d,2)),
    b.setIndex(g),
    b.computeVertexNormals(),
    b
}
function nB() {
    const l = document.createElement("canvas");
    l.width = l.height = 64;
    const i = l.getContext("2d")
      , s = i.createRadialGradient(32, 32, 8, 32, 32, 32);
    return s.addColorStop(0, "rgba(0,0,0,0.8)"),
    s.addColorStop(.6, "rgba(0,0,0,0.45)"),
    s.addColorStop(1, "rgba(0,0,0,0)"),
    i.fillStyle = s,
    i.fillRect(0, 0, 64, 64),
    new PA(l)
}
function ep(l, i, s, o) {
    const A = document.createElement("canvas");
    A.width = 512,
    A.height = 768;
    const f = A.getContext("2d");
    l ? f.drawImage(l, 0, 0, 512, 768) : (f.fillStyle = "#b88a57",
    f.beginPath(),
    f.moveTo(60, 150),
    f.lineTo(160, 60),
    f.lineTo(352, 60),
    f.lineTo(452, 150),
    f.lineTo(452, 740),
    f.lineTo(60, 740),
    f.closePath(),
    f.fill()),
    f.textAlign = "center",
    f.fillStyle = "rgba(58, 34, 20, 0.92)",
    f.font = '600 34px "Inter", system-ui, sans-serif',
    f.fillText(i, 512 / 2, 360);
    let d = 128;
    for (f.font = `${d}px "Great Vibes", cursive`; f.measureText(s).width > 512 * .72 && d > 52; )
        f.font = `${d -= 6}px "Great Vibes", cursive`;
    f.fillStyle = "rgba(120, 20, 28, 0.95)",
    f.fillText(s, 512 / 2, 360 + d * .95),
    f.fillStyle = "rgba(58, 34, 20, 0.92)";
    let g = 40;
    for (f.font = `600 ${g}px "Inter", system-ui, sans-serif`; f.measureText(o).width > 512 * .76 && g > 22; )
        f.font = `600 ${g -= 2}px "Inter", system-ui, sans-serif`;
    f.fillText(o, 512 / 2, 360 + d * .95 + 90);
    const y = new PA(A);
    return y.colorSpace = ba,
    y.anisotropy = 4,
    y
}
class iB {
    constructor(i, s) {
        V(this, "root", new da);
        V(this, "lid", new da);
        V(this, "walls", []);
        V(this, "lidShadow");
        V(this, "bands", new da);
        V(this, "bow", new da);
        V(this, "tag", new da);
        V(this, "tagMesh");
        V(this, "tagImg", null);
        V(this, "tagText", ["", "", ""]);
        V(this, "paper");
        V(this, "velvet");
        V(this, "lining");
        V(this, "pull", 0);
        V(this, "nudge", 0);
        V(this, "time", 0);
        V(this, "settled", !1);
        const o = ji;
        this.paper = new Fa({
            color: "#ffffff",
            map: Ka.white,
            roughness: .62,
            metalness: 0,
            envMapIntensity: .55
        }),
        this.paper.color.set("#8e1b24"),
        i.tex("wrap_albedo", {
            srgb: !0
        }).then(Y => {
            Y && (this.paper.map = Y,
            this.paper.color.set("#ffffff"))
        }
        ),
        this.velvet = s ? new Ya({
            color: "#ffffff",
            map: Ka.white,
            roughness: .78,
            sheen: .8,
            sheenRoughness: .45,
            sheenColor: new bt("#7fb08f"),
            side: Ts,
            envMapIntensity: .4
        }) : new Fa({
            color: "#ffffff",
            map: Ka.white,
            roughness: .8,
            side: Ts,
            envMapIntensity: .4
        }),
        this.velvet.color.set("#1f3d2e"),
        i.tex("velvet_albedo", {
            srgb: !0
        }).then(Y => {
            Y && (this.velvet.map = Y,
            this.velvet.color.set("#ffffff"))
        }
        ),
        this.lining = new Fa({
            color: "#ffffff",
            map: Ka.white,
            roughness: .8
        });
        const c = {
            value: 0
        };
        this.lining.onBeforeCompile = Y => {
            Y.uniforms.uPrint = c,
            Y.fragmentShader = Y.fragmentShader.replace("#include <common>", `#include <common>
uniform float uPrint;`).replace("#include <map_fragment>", `#include <map_fragment>
{
  float gold = smoothstep(0.07, 0.24, diffuseColor.g) * uPrint;   // the wrap's gold motifs, its cranberry ground = 0
  vec3 cream = vec3(0.86, 0.79, 0.62);                            // linear #efe4ca
  diffuseColor.rgb = mix(cream, vec3(0.62, 0.42, 0.14), gold);   // linear antique gold
}`)
        }
        ,
        this.lining.customProgramCacheKey = () => "gift-lining",
        Ss(this.lining, "map", i.tex("wrap_albedo", {
            srgb: !0
        }), [3, 1]),
        i.tex("wrap_albedo", {
            srgb: !0
        }).then(Y => Y && (c.value = 1)),
        new Fa({
            color: "#d6b46a",
            metalness: 1,
            roughness: .28
        });
        const u = [o.half * 2, o.half * 2 - o.wall * 2].map(Y => {
            const Z = new zs(Y,o.height,o.wall,2,.25);
            return Z.translate(0, o.height / 2, -.9 / 2),
            Z
        }
        )
          , A = new Ds(o.half * 2 - o.wall * 2,o.height - .3);
        A.translate(0, o.height / 2, 0);
        for (let Y = 0; Y < 4; Y++) {
            const Z = new da
              , oe = new ut(u[Y % 2],this.paper);
            oe.castShadow = oe.receiveShadow = !0;
            const X = new ut(A,this.lining);
            X.rotation.y = Math.PI,
            X.position.z = -.9 - .02,
            X.receiveShadow = !0,
            Z.add(oe, X);
            const ne = Y * Math.PI / 2;
            Z.rotation.y = ne;
            const ce = Y % 2 ? o.half - o.wall : o.half;
            Z.position.set(Math.sin(ne) * ce, 0, Math.cos(ne) * ce);
            const z = new da;
            z.position.copy(Z.position),
            z.rotation.y = ne,
            Z.position.set(0, 0, 0),
            Z.rotation.set(0, 0, 0),
            z.add(Z),
            this.walls.push(z),
            this.root.add(z)
        }
        const f = new ut(new zs(o.half * 2,$a,o.half * 2,2,.2),this.paper);
        f.position.y = $a / 2,
        f.receiveShadow = !0,
        this.root.add(f);
        const d = o.half + o.lidOver
          , g = new ut(new zs(d * 2,.8,d * 2,3,.35),this.paper);
        g.position.y = o.lidH - .4,
        g.castShadow = g.receiveShadow = !0,
        this.lid.add(g);
        for (let Y = 0; Y < 4; Y++) {
            const Z = Y * Math.PI / 2
              , oe = new ut(new zs(d * 2,o.lidH,.6,2,.2),this.paper);
            oe.position.set(Math.sin(Z) * (d - .3), o.lidH / 2 - .4, Math.cos(Z) * (d - .3)),
            oe.rotation.y = Z,
            oe.castShadow = !0,
            this.lid.add(oe)
        }
        const y = o.rib
          , b = o.lidH + .05
          , E = kr([new pe(-d - .05,-.4,0), new pe(-d - .05,b,0), new pe(0,b + .05,0), new pe(d + .05,b,0), new pe(d + .05,-.4,0)], y, new pe(0,0,1), 64, 0, 8)
          , C = E.clone().rotateY(Math.PI / 2);
        this.lid.add(new ut(E,this.velvet), new ut(C,this.velvet)),
        this.lid.position.y = o.height - o.lidH + .4,
        this.root.add(this.lid);
        const k = new Ds(1,1);
        k.rotateX(-Math.PI / 2),
        this.lidShadow = new ut(k,new si({
            map: nB(),
            color: "#1a120c",
            transparent: !0,
            opacity: 0,
            depthWrite: !1,
            polygonOffset: !0,
            polygonOffsetFactor: -2
        })),
        this.lidShadow.scale.set(d * 2 + 9, 1, d * 2 + 9),
        this.lidShadow.position.set(ws.x, .09, ws.z),
        this.lidShadow.rotation.y = ws.ry,
        this.lidShadow.renderOrder = 1,
        this.root.add(this.lidShadow);
        const w = o.height - o.lidH + .4
          , j = o.half + .06
          , Q = (Y, Z, oe, X) => kr([new pe(Y,.05,Z), new pe(Y,w * .5,Z), new pe(Y,w,Z)], y, new pe(X,0,-oe).normalize(), 6, 0, 2);
        [Q(0, j, 0, 1), Q(0, -j, 0, -1), Q(j, 0, 1, 0), Q(-j, 0, -1, 0)].forEach(Y => {
            const Z = new ut(Y,this.velvet);
            Z.castShadow = !0,
            this.bands.add(Z)
        }
        ),
        this.root.add(this.bands);
        const B = 0
          , R = Y => kr([new pe(0,B,0), new pe(Y * 4,B + 4.5,-1.2), new pe(Y * 9.5,B + 3.6,0), new pe(Y * 8,B + .6,1.4), new pe(Y * 3,B + .4,.4), new pe(0,B + .2,0)], 3.6, null, 72, .35, 3)
          , G = Y => kr([new pe(0,B,0), new pe(Y * 3,B - .2,4), new pe(Y * 6.5,B - .5,9), new pe(Y * 8.5,B - .7,13.5)], 3.4, null, 40, .5, 3);
        [R(1), R(-1), G(1), G(-.6)].forEach(Y => {
            const Z = new ut(Y,this.velvet);
            Z.castShadow = !0,
            this.bow.add(Z)
        }
        );
        const U = new ut(new _A(1.7,20,14),this.velvet);
        U.scale.set(1.2, .75, 1),
        U.position.y = B + .4,
        this.bow.add(U);
        const se = new ut(new _A(.55,12,10),new Fa({
            color: "#a3121f",
            roughness: .25
        }));
        se.position.set(1.6, B + .9, 1.6);
        const N = se.clone();
        N.position.set(2.4, B + .8, 1.1),
        this.bow.add(se, N),
        this.root.add(this.bow);
        const K = new Ds(9.6,14.4);
        this.tagMesh = new ut(K,new Fa({
            map: ep(null, "", "", ""),
            transparent: !0,
            alphaTest: .4,
            roughness: .9,
            side: Ts
        })),
        this.tagMesh.castShadow = !0,
        this.tagMesh.position.y = -7.2;
        const ie = new ut(new Py(new Rr([new pe(0,.2,0), new pe(.3,-.6,.1), new pe(0,-1.2,0)]),12,.09,5,!1),new Fa({
            color: "#b79a6c",
            roughness: .95
        }));
        this.tag.add(this.tagMesh, ie),
        this.tag.position.set(o.half * .48, o.height + .4, o.half + o.lidOver + .6),
        this.tag.rotation.set(-.08, -.25, .06, "YXZ"),
        this.tag.scale.setScalar($C),
        this.root.add(this.tag),
        i.image("assets/art/gift-tag.webp").then(Y => {
            Y && (this.tagImg = Y.image,
            this.redrawTag())
        }
        )
    }
    setTag(i, s, o) {
        this.tagText = [i, s, o],
        (document.fonts ? Promise.all([document.fonts.load('80px "Great Vibes"'), document.fonts.load('600 34px "Inter"')]) : Promise.resolve()).catch( () => null).then( () => this.redrawTag())
    }
    redrawTag() {
        var s;
        const i = this.tagMesh.material;
        (s = i.map) == null || s.dispose(),
        i.map = ep(this.tagImg, ...this.tagText)
    }
    ribbonEnd(i=new pe) {
        return i.set(8.5 * yA, ji.height + .45, 13.5 * yA).applyMatrix4(this.root.matrixWorld)
    }
    touch() {
        this.nudge = 1
    }
    settle() {
        this.settled = !0,
        this.root.updateMatrixWorld(!0);
        const i = new Gi().copy(this.root.matrixWorld).invert()
          , s = new Map
          , o = A => {
            for (let f = A; f && f !== this.root; f = f.parent)
                if (!f.visible)
                    return !1;
            return !0
        }
          , c = [];
        this.root.traverse(A => {
            const f = A;
            if (!f.isMesh || Array.isArray(f.material) || !o(f))
                return;
            for (let y = f; y; y = y.parent)
                if (y === this.tag)
                    return;
            const d = f.geometry.index ? f.geometry.toNonIndexed() : f.geometry.clone();
            for (const y of Object.keys(d.attributes))
                ["position", "normal", "uv"].includes(y) || d.deleteAttribute(y);
            d.attributes.normal || d.computeVertexNormals(),
            d.attributes.uv || d.setAttribute("uv", new Qn(new Float32Array(d.attributes.position.count * 2),2)),
            d.applyMatrix4(new Gi().multiplyMatrices(i, f.matrixWorld));
            const g = s.get(f.material) ?? [];
            g.push(d),
            s.set(f.material, g),
            c.push(f)
        }
        );
        const u = [];
        for (const [A,f] of s) {
            const d = $p(f, !1);
            if (f.forEach(y => y.dispose()),
            !d)
                return;
            const g = new ut(d,A);
            g.castShadow = g.receiveShadow = !A.transparent,
            u.push(g)
        }
        c.forEach(A => A.visible = !1),
        this.root.add(...u)
    }
    update(i, s) {
        if (this.settled)
            return;
        this.time += i,
        this.nudge = Math.max(0, this.nudge - i * 2.2);
        const o = ji
          , u = s < 0 ? 0 : s
          , A = Math.sin(this.time * 1.3) * .035 + Math.sin(this.time * 7) * .12 * this.nudge
          , f = Math.max(this.pull, ai(u, 0, .9));
        this.bow.position.set(0, o.height + .45 + f * 3 + ai(u, .5, 1.4) * 36, ai(u, .5, 1.4) * -8),
        this.bow.rotation.set(f * .25, f * .6, f * .15);
        const d = 1 - ai(u, .9, 1.4) * .6;
        this.bow.scale.setScalar(d * yA),
        this.bow.visible = u < 1.4;
        const g = ai(u, .3, 1.5)
          , y = o.half + o.height + 4
          , b = Math.sin(g * Math.PI) * 3;
        this.tag.position.set(o.half * .48 + g * 5, o.height + .4 + b - g * (o.height + .4 - .09), o.half + o.lidOver + .6 + g * (y - o.half - o.lidOver - .6)),
        this.tag.rotation.set(-.08 - g * (Math.PI / 2 - .08) + A * (1 - g), -.25 + g * .45, .06 + A * .3 * (1 - g), "YXZ");
        const E = ai(u, .6, 1.6);
        this.bands.position.y = -E * 2,
        this.bands.scale.y = 1 - E,
        this.bands.visible = E < 1;
        const C = ai(u, 1.2, 2.1)
          , k = ai(u, 1.9, 3.2)
          , w = Math.sin(k * Math.PI) * 14;
        this.lid.position.set(k * ws.x, o.height - o.lidH + .4 + C * 18 + w - k * (o.height - o.lidH + 18), k * ws.z),
        this.lidShadow.material.opacity = .5 * Math.max(0, k * 2 - 1),
        this.lid.rotation.set(-C * .25 + k * .25, k * ws.ry, C * .12 - k * .12),
        this.walls.forEach( (j, Q) => {
            const B = Math.min(1, Math.max(0, (u - 2.6 - Q * .06) / 1.2));
            j.children[0].rotation.x = u < 2.6 ? 0 : Math.PI / 2 * aB(B) * .997
        }
        ),
        u >= 4.3 && this.settle()
    }
}
const K2 = 29.4
  , Y2 = {
    inner: 28.3,
    outer: 30.05,
    h: 2.7
}
  , _b = 27.2
  , tp = 33
  , _e = (l, i, s) => new pe(l,i,s)
  , Vl = {
    postOffice: {
        id: "postOffice",
        pos: _e(-18.6, 0, 14.8),
        stop: _e(-11.2, 0, 12.6),
        marker: _e(-18.6, 11.5, 14.8),
        face: -.35,
        dist: 30,
        look: 4
    },
    bellTower: {
        id: "bellTower",
        pos: _e(-19.5, 0, -4),
        stop: _e(-13.4, 0, -2.4),
        marker: _e(-19.5, 21, -4),
        face: -.6,
        dist: 38,
        look: 8
    },
    icePond: {
        id: "icePond",
        pos: _e(-2.5, 0, 3.5),
        stop: _e(-3, 0, 11.6),
        marker: _e(-2.5, 4.5, 3.5),
        face: .05,
        dist: 32,
        look: 1.5
    },
    stable: {
        id: "stable",
        pos: _e(16.4, 0, 19.2),
        stop: _e(9.4, 0, 13.4),
        marker: _e(18.3, 9.6, 15.9),
        face: .3,
        dist: 36,
        look: 3.5
    },
    workshop: {
        id: "workshop",
        pos: _e(20, 0, 0),
        stop: _e(13.4, 0, 1.8),
        marker: _e(20, 13, 0),
        face: .7,
        dist: 34,
        look: 5
    },
    bakery: {
        id: "bakery",
        pos: _e(15.2, 0, -16.8),
        stop: _e(10.8, 0, -12.4),
        marker: _e(15.2, 12, -16.8),
        face: .5,
        dist: 36,
        look: 5
    },
    square: {
        id: "square",
        pos: _e(-3.5, 0, -17),
        stop: _e(-3.2, 0, -8.4),
        marker: _e(-3.5, 19, -17),
        face: 0,
        dist: 54,
        look: 11
    }
}
  , Hb = [_e(-4.6, 0, 29.6), _e(-6.8, 0, 20.6), _e(-11.2, 0, 12.6), _e(-14.6, 0, 5.2), _e(-13.4, 0, -2.4), _e(-11.4, 0, 7.4), _e(-3, 0, 11.6), _e(3.8, 0, 12.6), _e(9.4, 0, 13.4), _e(14.4, 0, 8), _e(13.4, 0, 1.8), _e(12.6, 0, -5.6), _e(10.8, 0, -12.4), _e(4.6, 0, -8.6), _e(-3.2, 0, -8.4)]
  , Ob = 3.2
  , sB = {
    postOffice: {
        ry: .35,
        w: 8.5,
        d: 6,
        h: 6.2
    },
    workshop: {
        ry: -Math.PI / 2 + .15,
        w: 9,
        d: 6.5,
        h: 6.4
    },
    bakery: {
        ry: -.5,
        w: 7.5,
        d: 6,
        h: 5.6
    }
}
  , lB = {
    ry: .5,
    base: 5.2
}
  , oB = {
    rx: 7.2,
    rz: 5
}
  , rB = {
    h: 24,
    r: 7.2,
    ring: [10, 8]
}
  , ap = {
    x: 18.3,
    z: 15.9,
    ry: 0,
    w: 7.2,
    d: 3.6
}
  , cB = .8
  , vA = {
    sleigh: {
        x: 12.4,
        z: 21,
        ry: 0
    },
    deer: [{
        x: 16.3,
        z: 19.9
    }, {
        x: 16.3,
        z: 22.1
    }, {
        x: 19.6,
        z: 19.9
    }, {
        x: 19.6,
        z: 22.1
    }]
}
  , uB = [{
    kind: "snowman",
    x: 8.6,
    z: 3,
    ry: -.35,
    s: .85
}, {
    kind: "snowman",
    x: -18.4,
    z: 21.8,
    ry: .3,
    s: .7
}, {
    kind: "reindeer",
    x: -12.8,
    z: -16.4,
    ry: .35,
    s: .8
}]
  , EA = {
    reindeer: 1.45,
    snowman: 1,
    sleigh: 2.3
}
  , AB = [{
    x: -24.2,
    z: -14.6,
    ry: Math.PI / 2,
    w: 6,
    d: 4.6,
    h: 5.5,
    facade: "cream",
    roof: "terracotta"
}, {
    x: 5.4,
    z: 22.2,
    ry: .1,
    w: 5,
    d: 4.6,
    h: 4.6,
    facade: "pine",
    roof: "terracotta"
}, {
    x: -24.6,
    z: 6.4,
    ry: 1.45,
    w: 4.8,
    d: 4.6,
    h: 4.4,
    facade: "stone",
    roof: "shakes"
}, {
    x: 7.6,
    z: -24.4,
    ry: 0,
    w: 5.2,
    d: 4.6,
    h: 5.2,
    facade: "gingerbread",
    roof: "gingerbread"
}]
  , YA = .46
  , hB = []
  , Fb = [{
    x: -25.2,
    z: -25,
    h: 8.6,
    w: .72
}, {
    x: -19.4,
    z: -25,
    h: 9,
    w: .72
}, {
    x: -13.8,
    z: -25.4,
    h: 7,
    w: .72
}, {
    x: -22.6,
    z: -20.6,
    h: 6.4,
    w: .72
}, {
    x: -17,
    z: -20.8,
    h: 5.6,
    w: .72
}, {
    x: 24.6,
    z: -24.8,
    h: 7.6,
    w: .72
}, {
    x: 20.2,
    z: -25.4,
    h: 6,
    w: .72
}, {
    x: 25,
    z: -19.6,
    h: 5.2,
    w: .72
}, {
    x: -25.4,
    z: -1.6,
    h: 5.6,
    w: .8
}, {
    x: -25.6,
    z: -5.6,
    h: 4.6,
    w: .8
}, {
    x: -12.4,
    z: 24.6,
    h: 3.6
}, {
    x: -1.2,
    z: 24.4,
    h: 3.4
}, {
    x: -15.6,
    z: 24.2,
    h: 3.3
}, {
    x: 23.6,
    z: 24,
    h: 3
}, {
    x: -24.8,
    z: 24.6,
    h: 3.2
}, {
    x: -1.4,
    z: 17.4,
    h: 3
}, {
    x: -7.4,
    z: -4.2,
    h: 3.2
}, {
    x: 24.6,
    z: 11.4,
    h: 5.5,
    w: .8
}, {
    x: -4.8,
    z: -26.2,
    h: 4.2,
    w: .8
}]
  , np = (l, i, s, o) => Math.atan2(s - l, o - i)
  , Ms = {
    x: -3.5,
    z: -17
}
  , fB = [{
    id: "mail",
    kind: "mailbox",
    x: -12.2,
    z: 18.4,
    ry: .5
}, {
    kind: "crate",
    x: -24.6,
    z: 17.2,
    ry: .3
}, {
    kind: "crate",
    x: -24.6,
    z: 20.2,
    ry: -.2,
    s: .85
}, {
    kind: "giftStack",
    x: -22,
    z: 22.6,
    ry: .4,
    v: 0
}, {
    id: "sign",
    kind: "signpost",
    x: -9.8,
    z: 22.8,
    ry: .35
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "mail",
    p: 0
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "sign",
    p: 0,
    v: 0
}, {
    id: "btBench",
    kind: "bench",
    x: -18.4,
    z: 1.4,
    ry: np(-18.4, 1.4, -13.4, 4)
}, {
    kind: "lantern",
    x: -16,
    z: -8.8
}, {
    kind: "twigs",
    x: -21.6,
    z: -9.6
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "btBench",
    p: 0
}, {
    id: "pondBench",
    kind: "bench",
    x: -2.5,
    z: -4.6,
    ry: 0
}, {
    kind: "sled",
    x: 6.8,
    z: -2.8,
    ry: .7
}, {
    kind: "twigs",
    x: 5.8,
    z: 8.2
}, {
    kind: "berryBush",
    x: -10.2,
    z: -1.8,
    s: .9
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "pondBench",
    p: 1
}, {
    kind: "robin",
    x: 5.2,
    z: -5.4,
    ry: 2.2,
    v: 1
}, {
    kind: "giftStack",
    x: 23.4,
    z: 19.2,
    ry: -.4,
    v: 1,
    s: .85
}, {
    kind: "sled",
    x: 16.8,
    z: -7.6,
    ry: .25,
    v: 1
}, {
    id: "cart",
    kind: "cart",
    x: 23.8,
    z: 7.4,
    ry: -.4,
    v: 0
}, {
    kind: "barrel",
    x: 18,
    z: 7.8
}, {
    kind: "barrel",
    x: 19.4,
    z: 8.6,
    s: .9
}, {
    kind: "crate",
    x: 21.2,
    z: -7.4,
    ry: .2
}, {
    id: "wood",
    kind: "firewood",
    x: 26,
    z: -1.2,
    ry: -Math.PI / 2
}, {
    kind: "stump",
    x: 24.8,
    z: -6.2
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "cart",
    p: 0
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "wood",
    p: 0,
    v: 1
}, {
    kind: "barrel",
    x: 22.4,
    z: -12.6,
    v: 1
}, {
    kind: "barrel",
    x: 23.6,
    z: -14.2,
    s: .85,
    v: 1
}, {
    kind: "crate",
    x: 22.6,
    z: -10.2,
    ry: .4
}, {
    kind: "lantern",
    x: 14.4,
    z: -10.6
}, {
    id: "bird",
    kind: "birdhouse",
    x: 13.2,
    z: -24.6
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "bird",
    p: 0
}, {
    id: "sqBenchL",
    kind: "bench",
    x: -15.2,
    z: -12.4,
    ry: np(-15.2, -12.4, Ms.x, Ms.z)
}, {
    kind: "giftStack",
    x: Ms.x + 6.8,
    z: Ms.z + 5.6,
    ry: -.6,
    v: 0
}, {
    kind: "giftStack",
    x: Ms.x - 6.8,
    z: Ms.z + 5.6,
    ry: .5,
    v: 2
}, {
    kind: "lantern",
    x: -13.4,
    z: -10.6
}, {
    kind: "lantern",
    x: 6,
    z: -20.4
}, {
    id: "well",
    kind: "well",
    x: 1.6,
    z: -26
}, {
    kind: "signpost",
    x: 1.8,
    z: -4.4,
    ry: -.3
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "sqBenchL",
    p: 0
}, {
    kind: "robin",
    x: 0,
    z: 0,
    on: "well",
    p: 0
}, {
    kind: "robin",
    x: -9.6,
    z: -6.4,
    ry: .6,
    v: 1
}, {
    kind: "nutcracker",
    x: 11.2,
    z: 6.2,
    ry: -.5
}, {
    kind: "teddy",
    x: 17,
    z: 10.6,
    ry: -.3
}, {
    kind: "pottedTree",
    x: 5.6,
    z: -12.6
}, {
    kind: "berryBush",
    x: 24.2,
    z: 15.8,
    s: .9
}, {
    kind: "rock",
    x: -25.6,
    z: -8.2,
    v: 0,
    s: .8
}, {
    kind: "twigs",
    x: -19.8,
    z: 24.2
}, {
    kind: "twigs",
    x: 18.6,
    z: 24.4
}, {
    kind: "stump",
    x: -8.8,
    z: -25
}, {
    kind: "berryBush",
    x: -13.6,
    z: 20.8,
    s: .85
}]
  , gB = []
  , ip = {
    inset: 26.9,
    from: -26.4,
    to: 26.4,
    gate: [-7.6, -1.6],
    sideTo: 14
};
function dB(l) {
    let i = l >>> 0;
    return () => (i = i * 1664525 + 1013904223 >>> 0) / 4294967296
}
function qb(l) {
    const i = []
      , s = Vl;
    for (const o of ["postOffice", "workshop", "bakery"]) {
        const c = sB[o];
        i.push({
            x: s[o].pos.x,
            z: s[o].pos.z,
            r: Math.hypot(c.w, c.d) / 2 + .4
        })
    }
    i.push({
        x: s.bellTower.pos.x,
        z: s.bellTower.pos.z,
        r: lB.base * .72
    }),
    i.push({
        x: s.icePond.pos.x,
        z: s.icePond.pos.z,
        r: oB.rx + .6
    }),
    i.push({
        x: s.square.pos.x,
        z: s.square.pos.z,
        r: rB.r + .6
    });
    for (const o of [-1.9, 1.9])
        i.push({
            x: ap.x + o,
            z: ap.z,
            r: 2.25
        });
    i.push({
        x: vA.sleigh.x,
        z: vA.sleigh.z,
        r: EA.sleigh
    });
    for (const o of vA.deer)
        i.push({
            x: o.x,
            z: o.z,
            r: EA.reindeer * .75
        });
    for (const o of uB)
        i.push({
            x: o.x,
            z: o.z,
            r: EA[o.kind] * o.s / cB * .9
        });
    for (const o of AB)
        i.push({
            x: o.x,
            z: o.z,
            r: Math.hypot(o.w, o.d) / 2 + .4
        });
    for (const o of fB)
        o.on || i.push({
            x: o.x,
            z: o.z,
            r: l(o.kind) * (o.s ?? 1)
        });
    for (const o of gB)
        i.push({
            x: o.x,
            z: o.z,
            r: o.h * .3
        });
    return i
}
function mB(l=160) {
    return new Rr(Hb,!1,"centripetal").getSpacedPoints(l)
}
function J2(l) {
    const i = [...qb(l), ...pB(l).map(u => ({
        ...u,
        r: .5
    }))]
      , s = mB()
      , o = [...Fb]
      , c = (u, A, f) => Math.max(Math.abs(u), Math.abs(A)) + f * .8 < _b + .6 && !(A > ip.sideTo - 1 && Math.abs(Math.abs(u) - ip.inset) < f + .5) && i.every(d => Math.hypot(d.x - u, d.z - A) > d.r + f * .9) && s.every(d => Math.hypot(d.x - u, d.z - A) > Ob / 2 + f * .8) && o.every(d => Math.hypot(d.x - u, d.z - A) > .95 * (d.h * YA * (d.w ?? 1) + f));
    for (const u of hB) {
        const A = dB(u.seed * 97 + 13);
        let f = 0;
        for (let d = 0; f < u.n && d < 400; d++) {
            const g = A() * Math.PI * 2
              , y = Math.sqrt(A()) * u.r
              , b = u.x + Math.cos(g) * y
              , E = u.z + Math.sin(g) * y
              , C = Qt.clamp((-E + u.z + u.r) / (2 * u.r), 0, 1)
              , k = u.h[0] + (u.h[1] - u.h[0]) * (.35 * A() + .65 * C);
            c(b, E, k * YA * u.w) && (o.push({
                x: b,
                z: E,
                h: k,
                w: u.w
            }),
            f++)
        }
    }
    return o
}
function pB(l) {
    const i = new Rr(Hb,!1,"centripetal")
      , s = [...qb(l), ...Fb.map(A => ({
        x: A.x,
        z: A.z,
        r: A.h * YA * (A.w ?? 1)
    }))]
      , o = []
      , c = Ob / 2 + .7
      , u = Math.round(i.getLength() / 11);
    for (let A = 0; A < u; A++) {
        const f = (A + .5) / u
          , d = i.getPointAt(f)
          , g = i.getTangentAt(f);
        for (const y of A % 2 ? [1, -1] : [-1, 1]) {
            const b = d.x - g.z * c * y
              , E = d.z + g.x * c * y;
            if (!(Math.max(Math.abs(b), Math.abs(E)) > _b - .5) && s.every(C => Math.hypot(C.x - b, C.z - E) > C.r + .5)) {
                o.push({
                    x: b,
                    z: E
                });
                break
            }
        }
    }
    return o
}
const qa = {
    span: 200,
    el0: -8,
    el1: 56,
    day: {
        scale: .80167,
        sun: [-.4812, .7417, .4672]
    },
    sunset: {
        scale: 1.89688,
        sun: [-.3741, .0364, -.9267]
    },
    lawn: [.087, .09141, .03894]
}
  , ni = {
    x: 38,
    y: 10,
    z: 0,
    r: 104
}
  , wn = .55
  , ta = {
    uSunDir: {
        value: new pe(...qa.day.sun)
    },
    uSunCol: {
        value: new bt(3,2.9,2.75)
    },
    uSkyAmb: {
        value: new bt(.32,.38,.5)
    },
    uGndAmb: {
        value: new bt(.07,.09,.04)
    },
    uFar: {
        value: new bt(...qa.lawn)
    },
    uTod: {
        value: 0
    },
    uTime: {
        value: 0
    }
}
  , Kb = `
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSkyAmb; uniform vec3 uGndAmb; uniform vec3 uFar;
uniform float uTod; uniform float uTime;
float gSdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float gSdSeg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0); return length(pa - ba * h); }
// 1 = in the sun, 0 = in the table's shadow (g = lawn point, world xz)
float gTableLight(vec2 g){
  vec2 k = uSunDir.xz / max(uSunDir.y, 0.06);
  float sh = 0.0;
  for (int i = 0; i < 4; i++) {
    float h = mix(46.0, 76.0, float(i) / 3.0);
    float soft = 1.5 + h * 0.035;
    sh = max(sh, 1.0 - smoothstep(-soft, soft, gSdBox(g + k * h, vec2(153.0, 78.0)) - 2.0));
  }
  for (int i = 0; i < 4; i++) {
    vec2 L = vec2(i < 2 ? -138.0 : 138.0, (i == 0 || i == 2) ? -63.0 : 63.0);
    sh = max(sh, 1.0 - smoothstep(2.2, 4.6, gSdSeg(g, L, L - k * 46.0)));
  }
  return 1.0 - sh;
}
// the sky hidden by the table: the lawn under it only sees the sky sideways
float gTableSky(vec2 g){ return 1.0 - 0.62 * smoothstep(20.0, -55.0, gSdBox(g, vec2(150.0, 75.0))); }
`
  , Yb = `
float gHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float gNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(gHash(i), gHash(i + vec2(1, 0)), f.x), mix(gHash(i + vec2(0, 1)), gHash(i + vec2(1, 1)), f.x), f.y); }
float gFbm(vec2 p){ return 0.5 * gNoise(p) + 0.3 * gNoise(p * 2.03 + 7.1) + 0.2 * gNoise(p * 4.11 + 1.7); }
// the far lawn's colour graded like the sky picture's landscape (garden/sky.ts): warmer and darker at dusk, night-dark
vec3 gFar(){
  float kd = smoothstep(0.1, ${wn.toFixed(2)}, uTod), kn = smoothstep(${wn.toFixed(2)}, 0.97, uTod);
  return mix(uFar * mix(vec3(1.0), vec3(0.36, 0.27, 0.24), kd), vec3(0.005, 0.008, 0.014), kn);
}`
  , bB = `
varying vec3 vW;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`
  , yB = `
uniform sampler2D uAlb; uniform sampler2D uNor; uniform sampler2D uOrm;
${Kb}
${Yb}
varying vec3 vW;
void main(){
  vec2 g = vW.xz;
  float r = length(g);
  vec2 u1 = g / 92.0;
  vec2 u2 = mat2(0.8, -0.6, 0.6, 0.8) * g / 241.0 + 0.37;
  float m = smoothstep(0.32, 0.68, gFbm(g / 380.0));
  vec3 alb = mix(texture2D(uAlb, u1).rgb, texture2D(uAlb, u2).rgb, 0.25 + 0.5 * m);
  // broad patches (metres): a little lighter and drier, or deep and lush
  float p = gFbm(g / 210.0 + 3.1);
  alb *= mix(vec3(0.84, 0.9, 0.86), vec3(1.14, 1.1, 0.88), smoothstep(0.25, 0.75, p));
  vec3 nt = texture2D(uNor, u1).xyz * 2.0 - 1.0;
  vec3 N = normalize(vec3(nt.x * 0.8, max(nt.z, 0.2), -nt.y * 0.8));
  float ao = mix(1.0, texture2D(uOrm, u1).r, 0.8);
  float lit = gTableLight(g);
  float sky = gTableSky(g);
  vec3 col = alb * (uSunCol * max(dot(N, uSunDir), 0.0) * lit / 3.14159 + (uSkyAmb * (0.6 + 0.4 * N.y) + uGndAmb * 0.4) * sky * ao);
  // further out: the far lawn of the picture (it carries on to the horizon), then fade into it
  col = mix(col, gFar(), smoothstep(700.0, 2200.0, r) * 0.9);
  gl_FragColor = vec4(col, 1.0 - smoothstep(1900.0, 2650.0, r));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
  , vB = `
attribute vec3 aCard; // u, v (0 root .. 1 top), atlas cell
attribute vec3 aTint; attribute float aCell;
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying float vT; varying vec3 vTint; varying vec2 vRoot; varying float vDist;
uniform float uTime;
void main(){
  vec4 root = modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
  float t = aCard.y;
  // wind: slow waves running across the lawn, each tuft a little out of step; the tops sway, the roots stay
  float wave = sin(uTime * 1.25 - dot(root.xz, vec2(0.011, 0.006))) * 0.6 + sin(uTime * 2.6 + root.x * 0.043 + root.z * 0.031) * 0.25;
  float bend = (0.45 + wave) * t * t * (w.y - root.y) * 0.18;
  w.xz += vec2(0.83, -0.55) * bend;
  vW = w.xyz;
  vRoot = root.xz;
  vT = t;
  vTint = aTint;
  float cell = aCard.z + aCell;
  vUv = vec2((aCard.x + mod(cell, 2.0)) * 0.5, (t + floor(cell / 2.0)) * 0.5);
  vN = normalize(mat3(modelMatrix * instanceMatrix) * normal);
  vDist = length(w.xyz - cameraPosition);
  gl_Position = projectionMatrix * viewMatrix * w;
}`
  , EB = `
uniform sampler2D uCards;
${Kb}
${Yb}
varying vec3 vW; varying vec3 vN; varying vec2 vUv; varying float vT; varying vec3 vTint; varying vec2 vRoot; varying float vDist;
void main(){
  vec4 tex = texture2D(uCards, vUv);
  // far tufts: their thin blades average out in the smaller mip levels; lift the alpha so they stay full
  if (tex.a * (1.0 + vDist / 450.0) < 0.5) discard;
  vec3 N = normalize(gl_FrontFacing ? vN : -vN);
  N = normalize(N * 0.45 + vec3(0.0, 1.0, 0.0)); // a soft sward, never flat cards
  vec3 V = normalize(cameraPosition - vW);
  vec3 alb = tex.rgb * vTint;
  float lit = gTableLight(vRoot);
  float sky = gTableSky(vRoot);
  float ndl = max(dot(N, uSunDir), 0.0) * 0.6 + 0.2;
  // the sun through the blades when it is behind them (thin leaves glow), strongest near the tips
  float through = pow(max(dot(-V, uSunDir), 0.0), 3.0) * vT * 0.6;
  // the blades shade each other: darker down at the roots (the lawn floor between the tufts is in their shade too)
  float self = 0.55 + 0.45 * vT;
  vec3 col = alb * self * (uSunCol * (ndl + through) * lit / 3.14159 + uSkyAmb * sky * (0.3 + 0.7 * vT) + uGndAmb * 0.5);
  col = mix(col, gFar(), smoothstep(700.0, 2200.0, length(vW.xz)) * 0.9);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function CB() {
    const l = []
      , i = []
      , s = []
      , o = [];
    for (let u = 0; u < 3; u++) {
        const A = u * Math.PI / 3
          , f = Math.cos(A) * .5
          , d = Math.sin(A) * .5
          , g = -Math.sin(A)
          , y = Math.cos(A)
          , b = l.length / 3;
        for (const [E,C] of [[0, 0], [1, 0], [1, 1], [0, 1]])
            l.push(-f + 2 * f * E, C, -d + 2 * d * E),
            i.push(g, .35, y),
            s.push(E, C, 0);
        o.push(b, b + 1, b + 2, b, b + 2, b + 3)
    }
    const c = new _i;
    return c.setAttribute("position", new Qn(l,3)),
    c.setAttribute("normal", new Qn(i,3)),
    c.setAttribute("aCard", new Qn(s,3)),
    c.setIndex(o),
    c
}
function BB(l, i) {
    const s = Math.abs(l);
    return i < -78 ? Math.exp(-Math.max(0, -i - 90) / 380) * Math.exp(-Math.max(0, s - 320) / 260) : i > 240 ? 0 : s > 151 ? .6 * Math.exp(-(s - 151) / 240) * (i > 120 ? 1 - (i - 120) / 120 : 1) : .32
}
class kB {
    constructor(i, s) {
        V(this, "root", new da);
        V(this, "lawnMat");
        const o = new ri(new Uint8Array([70, 98, 38, 255]),1,1);
        o.colorSpace = ba,
        o.needsUpdate = !0;
        const c = {
            uAlb: {
                value: o
            },
            uNor: {
                value: Ka.normal
            },
            uOrm: {
                value: Ka.orm
            },
            ...ta
        };
        this.lawnMat = new Ni({
            uniforms: c,
            vertexShader: bB,
            fragmentShader: yB,
            transparent: !0
        }),
        i.tex("grass_albedo", {
            srgb: !0,
            anisotropy: 8
        }).then(U => U && (c.uAlb.value = U)),
        i.later( () => {
            i.tex("grass_normal", {
                anisotropy: 8
            }).then(U => U && (c.uNor.value = U)),
            i.tex("grass_orm").then(U => U && (c.uOrm.value = U))
        }
        );
        const u = new Ds(5600,5600,8,8);
        u.rotateX(-Math.PI / 2);
        const A = new ut(u,this.lawnMat);
        A.position.y = -76,
        A.renderOrder = -5,
        this.root.add(A);
        const f = {
            low: 600,
            mid: 2400,
            high: 4600
        }[s]
          , d = CB()
          , g = new ri(new Uint8Array([0, 0, 0, 0]),1,1);
        g.needsUpdate = !0;
        const y = {
            uCards: {
                value: g
            },
            ...ta
        }
          , b = new Ni({
            uniforms: y,
            vertexShader: vB,
            fragmentShader: EB,
            side: Ts
        });
        i.later( () => i.tex("grass_cards", {
            srgb: !0,
            anisotropy: 4
        }).then(U => {
            U && (U.wrapS = U.wrapT = WA,
            y.uCards.value = U)
        }
        ));
        let E = 1234567;
        const C = () => ((E = E * 16807 % 2147483647) - 1) / 2147483646
          , k = [];
        for (let U = 0; k.length < f && U < f * 40; U++) {
            const se = -820 + C() * 1640
              , N = -1e3 + C() * 1240
              , K = BB(se, N);
            C() < K && k.push({
                x: se,
                z: N,
                k: .55 + .45 * Math.sqrt(K)
            })
        }
        const w = new pp(d,b,k.length)
          , j = new Float32Array(k.length * 3)
          , Q = new Float32Array(k.length)
          , B = new Gi
          , R = new XA
          , G = new pe(0,1,0);
        k.forEach( (U, se) => {
            const N = U.k
              , K = (6.5 + C() * 5.5) * N
              , ie = (13 + C() * 9) * N;
            R.setFromAxisAngle(G, C() * Math.PI * 2),
            B.compose(new pe(U.x,-76,U.z), R, new pe(ie,K,ie)),
            w.setMatrixAt(se, B);
            const Y = C()
              , Z = Y < .1 ? [1.15, 1.1, .85] : Y < .6 ? [1, 1.02, .96] : [.84, .9, .88]
              , oe = .9 + C() * .2;
            j.set([Z[0] * oe, Z[1] * oe, Z[2] * oe], se * 3),
            Q[se] = Math.floor(C() * 4)
        }
        ),
        d.setAttribute("aTint", new RA(j,3)),
        d.setAttribute("aCell", new RA(Q,1)),
        w.instanceMatrix.needsUpdate = !0,
        w.frustumCulled = !1,
        this.root.add(w)
    }
}
const IB = `
varying vec3 vDir;
void main(){
  vDir = position; // the dome follows the camera: its own position is the view direction
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // at infinity, behind everything
}`
  , wB = `
uniform sampler2D uDay; uniform sampler2D uDusk; uniform sampler2D uMask;
uniform vec4 uWin; // span, el0, el1 (radians), sunset (time of day)
uniform vec4 uK; // day scale, dusk scale, day loaded, dusk loaded
uniform vec3 uDuskSun;
uniform vec3 uFar; uniform float uTod; uniform float uTime;
varying vec3 vDir;
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main(){
  vec3 d = normalize(vDir);
  float rel = atan(d.x, -d.z);
  float el = asin(clamp(d.y, -1.0, 1.0));
  vec2 uv = clamp(vec2(rel / uWin.x + 0.5, (el - uWin.y) / (uWin.z - uWin.y)), vec2(0.0005), vec2(0.9995));
  float up = clamp(d.y, 0.0, 1.0);
  // before the picture arrives: a plain clear sky and the lawn colour (never a white or black void)
  vec3 clear = mix(vec3(0.24, 0.31, 0.42), vec3(0.06, 0.12, 0.3), pow(up, 0.55));
  vec3 dayL = uK.z > 0.5 ? texture2D(uDay, uv).rgb * uK.x : (d.y < 0.0 ? uFar : clear);
  float land = uK.z > 0.5 ? texture2D(uMask, uv).r : step(d.y, 0.0);
  vec3 duskL = uK.w > 0.5 ? texture2D(uDusk, uv).rgb * uK.y : dayL * vec3(1.0, 0.62, 0.48) * 0.55;
  float kd = smoothstep(0.1, uWin.w, uTod);
  float kn = smoothstep(uWin.w, 0.97, uTod);
  vec3 sky = mix(dayL, duskL, kd);
  // night: a deep blue that darkens upwards, the afterglow on the horizon where the sun set, stars
  vec3 night = mix(vec3(0.02, 0.034, 0.07), vec3(0.004, 0.008, 0.022), pow(up, 0.45));
  vec2 hz = normalize(d.xz + 1e-5), sz = normalize(uDuskSun.xz + 1e-5);
  float glow = pow(max(dot(hz, sz), 0.0), 5.0) * exp(-up * 10.0);
  night += vec3(0.16, 0.06, 0.025) * glow * (1.0 - smoothstep(0.72, 1.0, uTod));
  vec3 stars = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float sc = 170.0 + float(i) * 150.0;
    float r = h3(floor(d * sc) + float(i) * 7.1);
    float star = step(0.9966 - float(i) * 0.0009, r);
    float tw = 0.55 + 0.45 * sin(uTime * (1.4 + r * 4.0) + r * 60.0);
    stars += vec3(1.0, 0.95, 0.88) * star * tw * (1.5 - float(i) * 0.4);
  }
  stars *= smoothstep(0.02, 0.18, up);
  sky = mix(sky, night + stars * kn, kn);
  // the trees and the far lawn: warmer and darker at dusk (a silhouette against the bright horizon), black-blue at night
  vec3 landC = dayL * mix(vec3(1.0), vec3(0.36, 0.27, 0.24), kd);
  landC = mix(landC, vec3(0.005, 0.008, 0.014), kn);
  gl_FragColor = vec4(mix(sky, landC, land), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
class MB {
    constructor(i, s) {
        V(this, "root", new da);
        V(this, "dome");
        V(this, "u", {
            uDay: {
                value: null
            },
            uDusk: {
                value: null
            },
            uMask: {
                value: null
            },
            uWin: {
                value: new mm(Qt.degToRad(qa.span),Qt.degToRad(qa.el0),Qt.degToRad(qa.el1),wn)
            },
            uK: {
                value: new mm(qa.day.scale,qa.sunset.scale,0,0)
            },
            uDuskSun: {
                value: new pe(...qa.sunset.sun)
            },
            uFar: ta.uFar,
            uTod: ta.uTod,
            uTime: ta.uTime
        });
        V(this, "moon");
        const o = new ri(new Uint8Array([0, 0, 0, 0]),1,1);
        o.needsUpdate = !0,
        this.u.uDay.value = o,
        this.u.uDusk.value = o,
        this.u.uMask.value = o,
        this.dome = new ut(new _A(100,48,24),new Ni({
            uniforms: this.u,
            vertexShader: IB,
            fragmentShader: wB,
            side: Zy,
            depthWrite: !1
        })),
        this.dome.renderOrder = -10,
        this.dome.frustumCulled = !1,
        this.root.add(this.dome);
        const c = A => (A.wrapS = A.wrapT = WA,
        A.minFilter = no,
        A.generateMipmaps = !0,
        A.needsUpdate = !0,
        A);
        Promise.all([i.image(`assets/3d/sky/day-${s ? "4k" : "2k"}.webp`), i.image(`assets/3d/sky/day-mask${s ? "" : "-1k"}.webp`, !1)]).then( ([A,f]) => {
            !A || !f || (this.u.uDay.value = c(A),
            this.u.uMask.value = c(f),
            this.u.uK.value.z = 1)
        }
        ),
        i.later( () => i.image(`assets/3d/sky/sunset-${s ? "4k" : "2k"}.webp`).then(A => {
            A && (this.u.uDusk.value = c(A),
            this.u.uK.value.w = 1)
        }
        ));
        const u = new si({
            transparent: !0,
            depthWrite: !1,
            opacity: 0,
            toneMapped: !0
        });
        this.moon = new ut(new Ds(70,70),u),
        this.moon.position.set(95, 88, -600),
        this.moon.renderOrder = -8,
        this.moon.visible = !1,
        this.root.add(this.moon),
        i.later( () => i.image("assets/art/moon.webp").then(A => {
            A && (u.map = A,
            u.needsUpdate = !0)
        }
        ))
    }
    update(i, s) {
        this.dome.position.copy(s.position);
        const o = Qt.smoothstep(ta.uTod.value, wn + .15, 1)
          , c = this.moon.material;
        c.opacity = o,
        this.moon.visible = o > .01,
        this.moon.lookAt(s.position)
    }
}
const QB = {
    w: 300,
    d: 150
}
  , xB = {
    drop: 30,
    corner: 6,
    roll: 1.4,
    tile: 22
};
function SB() {
    const l = document.createElement("canvas");
    l.width = l.height = 64;
    const i = l.getContext("2d")
      , s = i.createRadialGradient(32, 32, 0, 32, 32, 32);
    return s.addColorStop(0, "rgba(0,0,0,0.75)"),
    s.addColorStop(.5, "rgba(0,0,0,0.35)"),
    s.addColorStop(1, "rgba(0,0,0,0)"),
    i.fillStyle = s,
    i.fillRect(0, 0, 64, 64),
    new PA(l)
}
function zB() {
    const {w: l, d: i} = QB
      , {drop: s, corner: o, roll: c, tile: u} = xB
      , A = l / 2
      , f = i / 2
      , d = l - 2 * o
      , g = i - 2 * o
      , y = Math.PI / 2 * o
      , b = 2 * (d + g) + 4 * y
      , E = Math.round(b / 2.4)
      , C = []
      , k = []
      , w = (X, ne, ce, z, W, te) => ue => ({
        x: X + (ce - X) * ue,
        z: ne + (z - ne) * ue,
        nx: W,
        nz: te,
        c: 0
    })
      , j = (X, ne, ce) => z => {
        const W = ce - z * Math.PI / 2;
        return {
            x: X + Math.cos(W) * o,
            z: ne + Math.sin(W) * o,
            nx: Math.cos(W),
            nz: Math.sin(W),
            c: Math.sin(z * Math.PI)
        }
    }
    ;
    k.push([d, w(-A + o, f, A - o, f, 0, 1)]),
    k.push([y, j(A - o, f - o, Math.PI / 2)]),
    k.push([g, w(A, f - o, A, -f + o, 1, 0)]),
    k.push([y, j(A - o, -f + o, 0)]),
    k.push([d, w(A - o, -f, -A + o, -f, 0, -1)]),
    k.push([y, j(-A + o, -f + o, -Math.PI / 2)]),
    k.push([g, w(-A, -f + o, -A, f - o, -1, 0)]),
    k.push([y, j(-A + o, f - o, -Math.PI)]);
    for (let X = 0; X < E; X++) {
        const ne = X / E * b;
        let ce = 0
          , z = 0;
        for (; z < k.length - 1 && ne > ce + k[z][0]; )
            ce += k[z++][0];
        const [W,te] = k[z]
          , ue = te(Math.min(1, (ne - ce) / W));
        C.push({
            x: ue.x,
            z: ue.z,
            nx: ue.nx,
            nz: ue.nz,
            s: ne,
            cornerK: ue.c
        })
    }
    const Q = []
      , B = 5;
    for (let X = 0; X <= B; X++) {
        const ne = X / B * (Math.PI / 2);
        Q.push({
            out: Math.sin(ne) * c,
            y: -(1 - Math.cos(ne)) * c,
            v: ne * c,
            depth: 0
        })
    }
    const R = 10;
    for (let X = 1; X <= R; X++) {
        const ne = X / R;
        Q.push({
            out: c,
            y: -c - ne * (s - c),
            v: Math.PI / 2 * c + ne * (s - c),
            depth: ne
        })
    }
    const G = []
      , U = []
      , se = []
      , N = E + 1;
    Q.forEach(X => {
        for (let ne = 0; ne <= E; ne++) {
            const ce = C[ne % E]
              , z = X.depth ** 1.25 * (1.25 * Math.sin(ce.s / 13 * Math.PI * 2 + .7) + .45 * Math.sin(ce.s / 5.3 * Math.PI * 2 + 2.1))
              , W = X.depth ** 2 * ce.cornerK * 3.2
              , te = X.out + z * .9 + W;
            G.push(ce.x + ce.nx * te, X.y - ce.cornerK * X.depth * 2.2, ce.z + ce.nz * te),
            U.push(ne / E * (b / u), -X.v / u)
        }
    }
    );
    for (let X = 0; X < Q.length - 1; X++)
        for (let ne = 0; ne < E; ne++) {
            const ce = X * N + ne
              , z = ce + 1
              , W = ce + N
              , te = W + 1;
            se.push(ce, W, z, z, W, te)
        }
    const K = new _i;
    K.setAttribute("position", new Qn(G,3)),
    K.setAttribute("uv", new Qn(U,2)),
    K.setIndex(se),
    K.computeVertexNormals();
    const ie = new $y;
    C.forEach( (X, ne) => ne ? ie.lineTo(X.x, -X.z) : ie.moveTo(X.x, -X.z)),
    ie.closePath();
    const Y = new ev(ie,1);
    Y.rotateX(-Math.PI / 2);
    const Z = Y.attributes.position
      , oe = new Float32Array(Z.count * 2);
    for (let X = 0; X < Z.count; X++)
        oe.set([Z.getX(X) / u, Z.getZ(X) / u], X * 2);
    return Y.setAttribute("uv", new Ri(oe,2)),
    {
        top: Y,
        skirt: K
    }
}
function TB() {
    const i = [[.01, 0], [2.7, 0], [3.1, .8], [3.1, 1.6], [2.5, 3.2], [2.4, 5], [2.75, 8], [3.25, 26], [3.45, 31], [3.95, 32.6], [3.95, 33.8], [3.2, 35.4], [3.4, 40], [3.95, 41.4], [4.3, 42.6], [4.3, 73], [.01, 73]].map( ([u,A]) => new js(u,A))
      , s = new tv(i,18)
      , o = [];
    for (const [u,A] of [[-138, -63], [138, -63], [-138, 63], [138, 63]])
        o.push(s.clone().translate(u, -76, A));
    const c = $p(o);
    return s.dispose(),
    c
}
class DB {
    constructor(i, s) {
        V(this, "root", new da);
        V(this, "linen");
        const o = this.root
          , c = new Fa({
            normalMap: Ka.normal,
            roughnessMap: Ka.orm,
            roughness: 1,
            color: "#eeedeb",
            envMapIntensity: .04,
            side: Ts
        });
        Ss(c, "normalMap", i.tex("linen_normal"), [1, 1]),
        Ss(c, "roughnessMap", i.tex("linen_orm"), [1, 1]),
        c.normalScale.set(.6, .6),
        this.linen = c;
        const {top: u, skirt: A} = zB()
          , f = new ut(u,c);
        f.position.y = .02,
        f.receiveShadow = !0;
        const d = new ut(A,c);
        d.position.y = .02,
        d.receiveShadow = !0,
        o.add(f, d);
        const g = new Fa({
            map: Ka.white,
            normalMap: Ka.normal,
            roughnessMap: Ka.orm,
            color: "#5c3a24",
            roughness: 1
        });
        i.later( () => {
            const C = i.tex("walnut_albedo", {
                srgb: !0
            });
            Ss(g, "map", C, [1, 3]),
            C.then(k => k && g.color.set("#ffffff")),
            Ss(g, "normalMap", i.tex("walnut_normal"), [1, 3]),
            Ss(g, "roughnessMap", i.tex("walnut_orm"), [1, 3])
        }
        );
        const y = new ut(TB(),g);
        y.castShadow = !0,
        o.add(y);
        const b = new Ds(2,2);
        b.rotateX(-Math.PI / 2);
        const E = new ut(b,new si({
            map: SB(),
            color: "#000000",
            transparent: !0,
            depthWrite: !1,
            opacity: .6,
            polygonOffset: !0,
            polygonOffsetFactor: -2,
            toneMapped: !1
        }));
        E.scale.set(ji.half + 13, 1, ji.half + 13),
        E.position.y = .1,
        E.renderOrder = 1,
        o.add(E)
    }
    setEnvironment(i) {
        this.linen.envMap = i,
        this.linen.envMapIntensity = .8
    }
    setSkyLight(i) {
        this.linen.envMapIntensity = i * 1.45
    }
    update(i, s) {}
}
const It = (l, i, s) => Math.max(i, Math.min(s, l))
  , _l = l => l * l * (3 - 2 * l)
  , RB = new pe(-.45,.72,-.53).normalize()
  , CA = [new bt(1,.955,.9), new bt(1,.56,.3), new bt(.55,.66,1)]
  , BA = [new bt(.3,.37,.5), new bt(.2,.16,.19), new bt(.018,.026,.055)]
  , kA = [new bt(.06,.08,.035), new bt(.05,.034,.024), new bt(.003,.004,.007)]
  , sp = "gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );";
Zu.tonemapping_fragment.includes("uSatBoost") || (Zu.tonemapping_fragment = Zu.tonemapping_fragment.replace(sp, `${sp}
	/* uSatBoost */ gl_FragColor.rgb = max(mix(vec3(dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722))), gl_FragColor.rgb, 1.16), 0.0);`));
class NB {
    constructor(i) {
        V(this, "renderer");
        V(this, "scene", new av);
        V(this, "camera", new Cp(42,1,.8,3e3));
        V(this, "q");
        V(this, "assets");
        V(this, "post", null);
        V(this, "gift");
        V(this, "table");
        V(this, "ground");
        V(this, "sky");
        V(this, "village");
        V(this, "villageLoad");
        V(this, "photos", null);
        V(this, "cast", null);
        V(this, "snow");
        V(this, "hemi");
        V(this, "sun");
        V(this, "ready");
        V(this, "onRibbonPull", null);
        V(this, "ribbonEnabled", !1);
        V(this, "shiftY", 0);
        V(this, "shiftX", 0);
        V(this, "shiftCur", 0);
        V(this, "shiftXCur", 0);
        V(this, "cur", {
            target: new pe(0,8,0),
            theta: 0,
            phi: 1.1,
            radius: 220
        });
        V(this, "goal", {
            target: new pe(0,8,0),
            theta: 0,
            phi: 1.1,
            radius: 220
        });
        V(this, "follow", 2.2);
        V(this, "mode", "gate");
        V(this, "limits", {
            theta: [-.7, .9],
            phi: [.3, 1.3],
            radius: [20, 300]
        });
        V(this, "swayDir", 1);
        V(this, "requested", {
            target: new pe(0,8,0),
            theta: 0,
            phi: 1.1,
            radius: 220
        });
        V(this, "touring", !1);
        V(this, "tourT", 0);
        V(this, "userTook", !1);
        V(this, "sp", new pe);
        V(this, "spPrev", new pe);
        V(this, "spVel", new pe);
        V(this, "lead", new pe);
        V(this, "shiftBeforeTour", 0);
        V(this, "followTarget", 0);
        V(this, "inside", 0);
        V(this, "insideGoal", 0);
        V(this, "done", 0);
        V(this, "next", -1);
        V(this, "night", 0);
        V(this, "nightGoal", 0);
        V(this, "openT", -1);
        V(this, "onOpened", null);
        V(this, "markerEls", []);
        V(this, "last", performance.now());
        V(this, "running", !1);
        V(this, "dim", !1);
        V(this, "frameN", 0);
        V(this, "skip", 0);
        V(this, "slow", 0);
        V(this, "fast", 0);
        V(this, "dpr");
        V(this, "stats", ma && na.get("stats") === "1" ? new XC : null);
        V(this, "dprTop");
        V(this, "canvas");
        V(this, "shadowDirty", 3);
        V(this, "time", 0);
        V(this, "idle", 0);
        V(this, "starPlaced", !1);
        V(this, "ray", new ov);
        V(this, "skip2", !1);
        V(this, "shadowsWarm", !1);
        V(this, "sunPrev", new pe);
        V(this, "wasFlying", !1);
        V(this, "tmpDir", new pe);
        V(this, "mv", new pe);
        V(this, "labelHalf", []);
        var u;
        this.canvas = i;
        const s = $m(na.get("kualitas"));
        kn && s.tier === "high" && Object.assign(s, $m("mid")),
        kn && (s.pixels = Math.min(s.pixels, 8e5)),
        this.q = s;
        const o = new nv({
            canvas: i,
            antialias: !s.post,
            powerPreference: "high-performance",
            alpha: !1,
            stencil: !1
        });
        if (o.outputColorSpace = ba,
        o.toneMapping = iv,
        o.toneMappingExposure = 1.15,
        o.shadowMap.enabled = s.shadows,
        o.shadowMap.type = sv,
        o.shadowMap.autoUpdate = !1,
        o.info.autoReset = !1,
        o.shadowMap.needsUpdate = !0,
        this.dpr = this.dprTop = Math.min(window.devicePixelRatio || 1, s.dprMax),
        o.setPixelRatio(this.dpr),
        this.renderer = o,
        this.assets = new OC(o),
        s.post && (this.post = new JC(o,s.bloomLevels,s.msaa)),
        this.hemi = new lv("#9fb8dc","#4a5a2c",.15),
        this.sun = new mp("#fff4e6",3),
        this.sun.target.position.set(ni.x, ni.y, ni.z),
        this.sun.castShadow = s.shadows,
        s.shadows) {
            this.sun.shadow.mapSize.set(s.shadowSize, s.shadowSize);
            const A = this.sun.shadow.camera;
            A.left = -104,
            A.right = ni.r,
            A.top = ni.r,
            A.bottom = -104,
            A.near = 150,
            A.far = 650,
            this.sun.shadow.bias = -4e-4,
            this.sun.shadow.normalBias = .6,
            this.sun.shadow.radius = 2.5
        }
        this.scene.add(this.hemi, this.sun, this.sun.target),
        this.sky = new MB(this.assets,s.tier !== "low"),
        this.ground = new kB(this.assets,s.tier),
        this.table = new DB(this.assets,s.sheen),
        this.gift = new iB(this.assets,s.sheen),
        this.scene.add(this.sky.root, this.ground.root, this.table.root, this.gift.root),
        this.assets.tex("santa_atlas", {
            srgb: !0
        }),
        this.villageLoad = KE(async () => {
            const {Village: A} = await import("./village-BiCsfc7J.js");
            return {
                Village: A
            }
        }
        , __vite__mapDeps([0, 1])).then( ({Village: A}) => {
            this.village = this.assets.later( () => new A(this.assets,s)),
            this.village.root.position.y = $a,
            this.village.root.visible = !1,
            this.scene.add(this.village.root),
            this.photos && this.village.setPhotos(this.photos),
            this.cast && this.village.setCast(this.cast)
        }
        ),
        this.snow = new ZC(Math.round(s.snow * .75),eB,80),
        this.snow.points.position.y = $a,
        this.scene.add(this.snow.points),
        this.scene.environment = this.assets.envPlaceholder(512),
        this.scene.environmentIntensity = 1,
        this.table.setEnvironment(this.scene.environment),
        this.scene.background = null;
        const c = this.assets.env("assets/3d/env/garden.hdr").then(A => {
            A && A !== this.scene.environment && (this.scene.environment = A,
            this.table.setEnvironment(A))
        }
        );
        this.ready = Promise.all([c, this.assets.firstLook(), this.villageLoad]).then( () => this.assets.release()),
        this.input(),
        this.resize(),
        window.addEventListener("resize", () => this.resize()),
        (u = window.visualViewport) == null || u.addEventListener("resize", () => this.resize()),
        this.skyView(!0)
    }
    fitRadius(i) {
        const s = Qt.degToRad(this.camera.fov)
          , o = 2 * Math.atan(Math.tan(s / 2) * this.camera.aspect);
        return i / Math.sin(Math.min(s, o) / 2)
    }
    portrait() {
        return this.camera.aspect < .8
    }
    gateView(i=!1) {
        this.mode = "gate";
        const s = this.portrait()
          , o = !s && this.camera.aspect > 1.3;
        this.shiftY = s ? .2 : 0,
        this.shiftX = o ? window.innerHeight < 560 ? .2 : .17 : 0;
        const c = this.fitRadius(s ? 44 : o ? 64 : 56);
        this.limits = {
            theta: [-.55, .75],
            phi: [1, 1.46],
            radius: [c * .72, c * 1.25]
        },
        this.setGoal({
            target: new pe(0,15,4),
            theta: .16,
            phi: s ? 1.4 : 1.36,
            radius: c
        }, i)
    }
    skyView(i=!1) {
        this.mode = "gate",
        this.shiftX = 0,
        this.shiftY = 0,
        this.limits = {
            theta: [-.3, .4],
            phi: [1.5, 1.75],
            radius: [300, 480]
        },
        this.setGoal({
            target: new pe(0,72,-160),
            theta: .1,
            phi: 1.64,
            radius: 395
        }, i)
    }
    overview(i=!1) {
        this.mode = "hub",
        this.shiftY = 0,
        this.shiftX = 0;
        const s = this.portrait()
          , o = this.overviewRadius();
        this.limits = {
            theta: [-.78, .78],
            phi: [.38, 1.2],
            radius: [o * .42, o * 1.22]
        },
        this.setGoal({
            target: new pe(0,$a + 3,s ? 3 : 0),
            theta: 0,
            phi: s ? .6 : .88,
            radius: o
        }, i)
    }
    overviewRadius() {
        return this.fitRadius(this.portrait() ? tp * .78 : tp)
    }
    focus(i, s=1, o=!1) {
        const c = Vl[i];
        this.mode = "focus",
        this.shiftY = 0,
        this.shiftX = 0;
        const u = c.pos.clone().lerp(c.stop, .3);
        u.y = $a + c.look;
        const A = this.portrait()
          , f = c.dist * s * (A ? 1.25 : 1);
        this.limits = {
            theta: [Math.max(-1.05, c.face - .55), Math.min(1.05, c.face + .55)],
            phi: [.45, 1.25],
            radius: [f * .5, f * 1.6]
        };
        const d = A ? this.santaShot(i, u, s) : null;
        d ? (this.shiftY = .08,
        this.limits.radius = [d.radius * .5, d.radius * 1.6],
        this.setGoal(d, o)) : this.setGoal({
            target: u,
            theta: c.face,
            phi: A ? .9 : 1.04,
            radius: f
        }, o)
    }
    santaShot(i, s, o) {
        if (!this.village)
            return null;
        const c = Vl[i]
          , u = this.village.santaWaitPosition(new pe);
        if (Math.hypot(u.x - c.stop.x, u.z - c.stop.z) > 6)
            return null;
        u.y += $a + 2.8;
        const A = Math.atan2(u.x - s.x, u.z - s.z)
          , f = Math.atan2(Math.sin(A - c.face), Math.cos(A - c.face))
          , d = c.face + It(f * .6, -.45, .45)
          , g = s.clone().lerp(u, .55)
          , y = new pe(Math.cos(d),0,-Math.sin(d))
          , b = Math.max(Math.abs(s.clone().sub(g).dot(y)) + 3, Math.abs(u.clone().sub(g).dot(y)) + 2.5)
          , E = Math.tan(Qt.degToRad(this.camera.fov) / 2) * this.camera.aspect
          , C = It(b / (E * .85), 33 * (o / 1.25), 44);
        return {
            target: g,
            theta: d,
            phi: .98,
            radius: C
        }
    }
    santaReady() {
        const i = this.villageLoad.then( () => this.village.santaReady);
        return Promise.race([i, new Promise(s => setTimeout(s, 6e3))])
    }
    finaleView(i, s=!1) {
        this.mode = "finale";
        const o = this.portrait();
        this.shiftX = 0,
        this.shiftY = o ? .18 : .06,
        this.nightGoal = Math.max(this.nightGoal, .55);
        const c = Vl.square.pos
          , u = this.fitRadius(o ? 25 : 30);
        this.limits = {
            theta: [-.45, .45],
            phi: [1.18, 1.5],
            radius: [u * .7, u * 1.2]
        },
        this.setGoal({
            target: new pe(c.x * .6,$a + 15,c.z * .6),
            theta: .05,
            phi: o ? 1.36 : 1.42,
            radius: u
        }, s)
    }
    setGoal(i, s=!1) {
        this.requested = {
            target: i.target.clone(),
            theta: i.theta,
            phi: i.phi,
            radius: i.radius
        },
        this.goal = {
            target: i.target.clone(),
            theta: i.theta,
            phi: i.phi,
            radius: i.radius
        },
        s && (this.cur = {
            target: i.target.clone(),
            theta: i.theta,
            phi: i.phi,
            radius: i.radius
        })
    }
    setProgress(i, s, o=!1) {
        this.village ? this.village.setProgress(i, s, o) : this.villageLoad.then( () => this.village.setProgress(i, s, o)),
        this.done = i.length,
        this.next = s ? Na.indexOf(s) : -1,
        this.shadowDirty = 2
    }
    open() {
        return this.village ? (this.mode = "opening",
        this.ribbonEnabled = !1,
        this.shiftY = 0,
        this.shiftX = 0,
        this.openT = 0,
        this.village.root.visible = !1,
        this.village.grow.scale.set(.92, .001, .92),
        new Promise(i => this.onOpened = i)) : this.villageLoad.then( () => this.open())
    }
    setOpened() {
        this.openT = 99,
        this.gift.update(0, 99);
        const i = () => {
            this.village.root.visible = !0,
            this.village.grow.scale.set(1, 1, 1)
        }
        ;
        this.village ? i() : this.villageLoad.then(i),
        this.inside = this.insideGoal = 1,
        this.snow.setFalling(!0, !0),
        this.ribbonEnabled = !1,
        this.shadowDirty = 2
    }
    openSequence(i) {
        var f;
        if (this.openT < 0 || this.openT > 20)
            return;
        const s = this.openT;
        this.openT += i;
        const o = this.openT
          , c = d => s < d && o >= d;
        c(.05) && this.setGoal({
            target: new pe(0,12,0),
            theta: .12,
            phi: .98,
            radius: this.fitRadius(this.portrait() ? 48 : 54)
        }),
        c(2.2) && (this.snow.setFalling(!0),
        this.insideGoal = 1);
        const u = It((o - 2.9) / 1.7, 0, 1);
        u > 0 && (this.village.root.visible = !0);
        const A = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
        this.village.grow.scale.set(.92 + .08 * _l(u), Math.max(.001, u >= 1 ? 1 : A), .92 + .08 * _l(u)),
        c(3.6) && (this.follow = 1.4,
        this.overview()),
        o > 1 && o < 5 && (this.shadowDirty = 1),
        c(5.8) && (this.follow = 2.2,
        this.shadowDirty = 2,
        (f = this.onOpened) == null || f.call(this),
        this.onOpened = null)
    }
    finale(i) {
        var s;
        i || (this.nightGoal = 0,
        (s = this.village) == null || s.setStar(0))
    }
    setStar(i) {
        var s;
        (s = this.village) == null || s.setStar(i),
        i >= 1 && !this.starPlaced && (this.starPlaced = !0,
        this.shadowDirty = 2,
        this.nightGoal = 1,
        setTimeout( () => {
            var o;
            return (o = this.village) == null ? void 0 : o.figures.fly()
        }
        , 2600)),
        i < 1 && (this.starPlaced = !1)
    }
    input() {
        const i = this.canvas
          , s = new Map;
        let o = 0
          , c = -1;
        const u = (f, d) => (this.ray.setFromCamera(new js(f / window.innerWidth * 2 - 1,-(d / window.innerHeight) * 2 + 1), this.camera),
        this.ray.intersectObject(this.gift.root, !0).length > 0);
        i.addEventListener("pointerdown", f => {
            var d;
            this.touring && (this.userTook = !0),
            s.set(f.pointerId, {
                x: f.clientX,
                y: f.clientY,
                x0: f.clientX,
                y0: f.clientY
            }),
            (d = i.setPointerCapture) == null || d.call(i, f.pointerId),
            this.idle = 0,
            this.mode === "gate" && this.ribbonEnabled && s.size === 1 && u(f.clientX, f.clientY) && (c = f.pointerId,
            this.gift.touch())
        }
        ),
        i.addEventListener("pointermove", f => {
            var b;
            const d = s.get(f.pointerId);
            if (!d)
                return;
            const g = f.clientX - d.x
              , y = f.clientY - d.y;
            if (d.x = f.clientX,
            d.y = f.clientY,
            this.mode !== "opening") {
                if (c === f.pointerId) {
                    const E = Math.min(window.innerWidth, window.innerHeight) * .3;
                    this.gift.pull = It(Math.hypot(f.clientX - d.x0, f.clientY - d.y0) / E, 0, 1),
                    this.gift.pull >= .62 && (c = -1,
                    (b = this.onRibbonPull) == null || b.call(this));
                    return
                }
                if (s.size === 1) {
                    const E = 4.2 / Math.max(320, Math.min(window.innerWidth, window.innerHeight));
                    this.goal.theta = It(this.goal.theta - g * E, this.limits.theta[0], this.limits.theta[1]),
                    this.goal.phi = It(this.goal.phi - y * E * .8, this.limits.phi[0], this.limits.phi[1])
                } else if (s.size === 2) {
                    const [E,C] = [...s.values()]
                      , k = Math.hypot(E.x - C.x, E.y - C.y);
                    o && (this.goal.radius = It(this.goal.radius * (o / k), this.limits.radius[0], this.limits.radius[1])),
                    o = k
                }
                this.idle = 0
            }
        }
        );
        const A = f => {
            s.delete(f.pointerId),
            c === f.pointerId && (c = -1),
            s.size < 2 && (o = 0)
        }
        ;
        i.addEventListener("pointerup", A),
        i.addEventListener("pointercancel", A),
        i.addEventListener("wheel", f => {
            this.mode !== "opening" && (this.goal.radius = It(this.goal.radius * (1 + Math.sign(f.deltaY) * .08), this.limits.radius[0], this.limits.radius[1]),
            this.idle = 0)
        }
        , {
            passive: !0
        })
    }
    setPhotos(i) {
        var s;
        this.photos = i,
        (s = this.village) == null || s.setPhotos(i)
    }
    setCast(i) {
        var s;
        this.cast = i,
        (s = this.village) == null || s.setCast(i)
    }
    setTag(i, s, o) {
        this.gift.setTag(i, s, o)
    }
    resize() {
        var c;
        const i = window.innerWidth
          , s = window.innerHeight
          , o = Math.max(.6, Math.min(this.dpr, Math.sqrt(this.q.pixels / (i * s))));
        this.renderer.setPixelRatio(o),
        this.renderer.setSize(i, s, !1),
        (c = this.post) == null || c.setSize(Math.round(i * o), Math.round(s * o)),
        this.camera.aspect = i / s,
        this.camera.fov = i / s < .8 ? 50 : 40,
        this.camera.updateProjectionMatrix()
    }
    setDim(i) {
        this.dim = i
    }
    start() {
        if (this.running)
            return;
        this.running = !0;
        const i = () => {
            if (!this.running || (requestAnimationFrame(i),
            document.hidden) || (this.skip = (this.skip + 1) % 3,
            this.dim && this.skip))
                return;
            const s = this.quiet();
            if (s && (this.skip2 = !this.skip2))
                return;
            const o = performance.now()
              , c = (o - this.last) / 1e3
              , u = Math.min(.05, c);
            this.last = o,
            this.frame(u),
            this.adapt(s ? c / 2 : c)
        }
        ;
        this.last = performance.now(),
        requestAnimationFrame(i)
    }
    stop() {
        this.running = !1
    }
    quiet() {
        var o;
        if (this.idle < 2 || this.mode === "opening" || this.mode === "finale" || this.openT >= 0 && this.openT < 20 || (o = this.village) != null && o.root.visible && this.village.santaWalking)
            return !1;
        const i = this.cur
          , s = this.goal;
        return Math.abs(s.radius - i.radius) < .4 && i.target.distanceTo(s.target) < .15 && Math.abs(s.phi - i.phi) < .01 && Math.abs(s.theta - i.theta) < .03
    }
    adapt(i) {
        this.dim || (i > .03 ? this.slow += i : this.slow = Math.max(0, this.slow - i * .5),
        this.fast = i < .019 ? this.fast + i : 0,
        this.slow > 2 && this.dpr > this.q.dprMin + .05 ? (this.slow = 0,
        this.dpr = Math.max(this.q.dprMin, this.dpr - .15),
        this.resize()) : this.fast > 8 && this.dpr < this.dprTop - .05 && (this.fast = 0,
        this.dpr = Math.min(this.dprTop, this.dpr + .1),
        this.resize()))
    }
    async warm() {
        await this.villageLoad;
        const i = this.village.root
          , s = i.visible
          , o = this.village.grow.scale.clone();
        i.visible = !0,
        this.village.grow.scale.set(1, 1, 1);
        const c = this.snow.points.visible;
        this.snow.points.visible = !0;
        let u = Promise.resolve();
        const A = this.renderer.getRenderTarget();
        this.post && this.renderer.setRenderTarget(this.post.sceneTarget);
        try {
            u = this.renderer.compileAsync(this.scene, this.camera)
        } catch {}
        this.renderer.setRenderTarget(A),
        i.visible = s,
        this.village.grow.scale.copy(o),
        this.snow.points.visible = c,
        await u.catch( () => null),
        this.warmShadows()
    }
    warmShadows() {
        if (!this.village || !this.q.shadows || this.shadowsWarm)
            return;
        this.shadowsWarm = !0;
        const i = this.village.root
          , s = i.visible
          , o = this.village.grow.scale.clone();
        i.visible = !0,
        this.village.grow.scale.set(1, 1, 1);
        const c = new Qr(1,1)
          , u = this.renderer.getRenderTarget();
        this.renderer.shadowMap.needsUpdate = !0,
        this.renderer.setRenderTarget(c),
        this.renderer.render(this.scene, this.camera),
        this.renderer.setRenderTarget(u),
        c.dispose(),
        i.visible = s,
        this.village.grow.scale.copy(o),
        this.shadowDirty = Math.max(this.shadowDirty, 2)
    }
    daylight(i) {
        var d;
        const s = _l(It((i - .1) / (wn - .1), 0, 1))
          , o = _l(It((i - wn) / (.97 - wn), 0, 1))
          , c = this.tmpDir.set(...qa.day.sun)
          , u = new pe(qa.sunset.sun[0],.13,qa.sunset.sun[2]).normalize();
        c.lerp(u, s).normalize(),
        c.lerp(RB, o).normalize(),
        ta.uSunDir.value.copy(c),
        ta.uTod.value = i,
        ta.uTime.value = this.time;
        const A = Qt.lerp(Qt.lerp(3, 1.7, s), .14, o)
          , f = CA[0].clone().lerp(CA[1], s).lerp(CA[2], o);
        if (this.sun.color.copy(f),
        this.sun.intensity = A,
        ta.uSunCol.value.copy(f).multiplyScalar(A),
        ta.uSkyAmb.value.copy(BA[0]).lerp(BA[1], s).lerp(BA[2], o),
        ta.uGndAmb.value.copy(kA[0]).lerp(kA[1], s).lerp(kA[2], o),
        this.hemi.color.copy(ta.uSkyAmb.value),
        this.hemi.groundColor.copy(ta.uGndAmb.value),
        this.hemi.intensity = Qt.lerp(Qt.lerp(.25, .8, s), 1.3, o),
        this.scene.environmentIntensity = Qt.lerp(Qt.lerp(.55, .3, s), .04, o),
        this.renderer.toneMappingExposure = Qt.lerp(Qt.lerp(.9, 1.15, s), 1.2, o),
        this.table.setSkyLight(this.scene.environmentIntensity),
        this.sun.position.set(ni.x + c.x * 400, ni.y + c.y * 400, ni.z + c.z * 400),
        this.q.shadows) {
            const g = this.sunPrev.angleTo(c);
            (Math.abs(this.nightGoal - i) < 1e-4 && g > 1e-4 || this.sunPrev.lengthSq() === 0) && (this.sunPrev.copy(c),
            this.shadowDirty = Math.max(this.shadowDirty, 1))
        }
        (d = this.village) == null || d.setDaylight(1 - o, s)
    }
    frame(i) {
        var E, C, k, w;
        const s = performance.now();
        if (this.renderer.info.reset(),
        this.time += i,
        this.frameN++,
        this.idle += i,
        this.openSequence(i),
        this.gift.update(i, this.openT < 0 ? -1 : this.openT),
        this.openT < 0 && !this.ribbonEnabled && (this.gift.pull *= .9),
        this.inside += It(this.insideGoal - this.inside, -i / 2.2, i / 2.2),
        this.night += It(this.nightGoal - this.night, -i / 12, i / 12),
        this.daylight(this.night),
        this.sky.update(i, this.camera),
        this.table.update(this.time, 1),
        !!((E = this.village) != null && E.root.visible) && this.village.santaWalking && (this.mode === "hub" || this.mode === "focus") && !this.userTook) {
            this.village.santaPosition(this.sp),
            this.touring || (this.touring = !0,
            this.tourT = 0,
            this.shiftBeforeTour = this.shiftY,
            this.spPrev.copy(this.sp),
            this.lead.set(0, 0, 0)),
            this.tourT += i,
            this.spVel.subVectors(this.sp, this.spPrev).divideScalar(Math.max(i, 1 / 120)),
            this.spPrev.copy(this.sp),
            this.lead.lerp(this.spVel.multiplyScalar(.33).clampLength(0, 3), Math.min(1, i * 4));
            const j = this.portrait();
            this.goal.target.set(this.sp.x + this.lead.x, this.sp.y + $a + (j ? 2.8 : 3.2), this.sp.z + this.lead.z),
            this.goal.radius = j ? It(this.requested.radius * .7, 24, 30) : It(this.requested.radius * .8, 24, 40),
            this.goal.phi = .96,
            this.goal.theta = this.requested.theta + .14 * Math.sin(Math.min(1, this.tourT / 3) * Math.PI),
            this.follow = 2.8,
            this.followTarget = j ? 7 : 4.5,
            j && (this.shiftY = .1)
        } else
            this.touring && (this.touring = !1,
            this.follow = 2.2,
            this.followTarget = 0,
            this.shiftY = this.shiftBeforeTour,
            !this.userTook && this.mode === "focus" && this.next >= 0 ? this.focus(Na[this.next], 1.25) : this.userTook || (this.goal = {
                target: this.requested.target.clone(),
                theta: this.requested.theta,
                phi: this.requested.phi,
                radius: this.requested.radius
            }));
        if (this.village && !this.village.santaWalking && (this.userTook = !1),
        this.idle > 6 && (this.mode === "hub" || this.mode === "gate")) {
            const [j,Q] = this.limits.theta
              , B = Math.min(.5, (Q - j) * .3);
            this.goal.theta > Q - B ? this.swayDir = -1 : this.goal.theta < j + B && (this.swayDir = 1),
            this.goal.theta += i * .03 * this.swayDir
        }
        const c = 1 - Math.exp(-this.follow * i);
        this.cur.target.lerp(this.goal.target, this.followTarget ? 1 - Math.exp(-this.followTarget * i) : c),
        this.cur.theta += (this.goal.theta - this.cur.theta) * c,
        this.cur.phi += (this.goal.phi - this.cur.phi) * c,
        this.cur.radius += (this.goal.radius - this.cur.radius) * c;
        const {target: u, theta: A, phi: f, radius: d} = this.cur;
        this.camera.position.set(u.x + Math.sin(A) * Math.sin(f) * d, u.y + Math.cos(f) * d, u.z + Math.cos(A) * Math.sin(f) * d),
        this.camera.lookAt(u),
        this.shiftCur += (this.shiftY - this.shiftCur) * Math.min(1, i * 2.5),
        this.shiftXCur += (this.shiftX - this.shiftXCur) * Math.min(1, i * 2.5);
        const g = window.innerWidth
          , y = window.innerHeight;
        Math.abs(this.shiftCur) > .002 || Math.abs(this.shiftXCur) > .002 ? this.camera.setViewOffset(g, y, g * this.shiftXCur, y * this.shiftCur, g, y) : this.camera.view && this.camera.clearViewOffset();
        const b = !!((C = this.village) != null && C.figures.flying);
        if (this.wasFlying && !b && (this.shadowDirty = Math.max(this.shadowDirty, 1)),
        this.wasFlying = b,
        this.q.shadows && this.shadowDirty > 0 && (this.renderer.shadowMap.needsUpdate = !0,
        (this.openT < 0 || this.openT > 6) && this.shadowDirty--),
        (k = this.village) != null && k.root.visible) {
            const j = Qt.smoothstep(this.cur.radius / this.overviewRadius(), .5, .78)
              , Q = 1 - Qt.smoothstep(this.cur.phi, .42, .66);
            this.village.spotNear += ((1 - j) * (1 - Q) - this.village.spotNear) * Math.min(1, i * 3),
            this.village.update(i)
        }
        if (this.snow.update(this.time, i, this.renderer.domElement.height),
        this.post) {
            const j = this.post.params
              , Q = It(this.inside, 0, 1);
            j.tilt = .25 + .5 * Q,
            j.tiltCenter = this.mode === "gate" ? .5 + this.shiftCur * .5 : .48,
            j.tiltWidth = this.mode === "gate" ? .22 : .15,
            j.bloom = .035 + .02 * this.night + .04 * _l(It((this.night - wn) / (1 - wn), 0, 1)),
            j.vignette = .38 + .22 * this.night,
            this.post.render(this.scene, this.camera, this.time)
        } else
            this.renderer.render(this.scene, this.camera);
        this.markers(),
        (w = this.stats) == null || w.frame(i, performance.now() - s, this.renderer, this.q.tier, this.dpr, this.gpuMB())
    }
    gpuMB() {
        var i;
        return (this.assets.gpuBytes + (((i = this.post) == null ? void 0 : i.bytes()) ?? 0)) / 1048576
    }
    markers() {
        const i = this.mv
          , s = window.innerWidth
          , o = window.innerHeight
          , c = this.cur.radius < this.overviewRadius() * .72;
        (this.frameN % 30 === 1 || !this.labelHalf.length) && (this.labelHalf = this.markerEls.map(u => {
            var A;
            return (((A = u == null ? void 0 : u.querySelector(".marker-label")) == null ? void 0 : A.offsetWidth) ?? 0) / 2
        }
        )),
        Na.forEach( (u, A) => {
            const f = this.markerEls[A];
            if (!f)
                return;
            i.copy(Vl[u].marker),
            i.y += $a,
            i.project(this.camera);
            const d = i.z < 1 && this.inside > .95 && (this.mode === "hub" || this.mode === "focus");
            let g = (i.x * .5 + .5) * s
              , y = (-i.y * .5 + .5) * o;
            const b = A === this.next;
            b && (g = It(g, 104, s - 104),
            y = It(y, 260, o - 96));
            const E = this.labelHalf[A] ?? 0
              , C = E && E * 2 < s - 12 ? It(g, E + 6, s - E - 6) - g : 0;
            f.style.transform = `translate3d(${g.toFixed(1)}px, ${y.toFixed(1)}px, 0)`,
            f.style.setProperty("--lx", `${C.toFixed(0)}px`),
            f.classList.toggle("near", c);
            const k = y > 96 && y < o - 92 && g > -40 && g < s + 40;
            f.style.visibility = d && (b || k) ? "visible" : "hidden"
        }
        )
    }
}
function jB(l) {
    const i = /^@([sr]):/.exec(l);
    return i ? {
        who: i[1],
        text: l.slice(3)
    } : {
        who: null,
        text: l
    }
}
function GB(l, i) {
    return /^ho ho ho/i.test(l) ? 1 : /^(lihat|look|wow|hebat|wonderful)/i.test(l) ? 3 : /(surat|letter|terima kasih|thank you|sayang|love)/i.test(l) ? 4 : /\?$/.test(l) ? 5 : i % 3 === 2 ? 2 : 0
}
function LB({mood: l}) {
    const [i,s] = T.useState(!0)
      , [o,c] = T.useState(!0);
    return T.useEffect( () => s(!0), [l]),
    m.jsxs("div", {
        className: "dl-portrait",
        "aria-hidden": "true",
        children: [m.jsx("span", {
            className: "dl-disc",
            children: i ? m.jsx("img", {
                src: en(`santa-face-${l}`),
                alt: "",
                draggable: !1,
                onError: () => s(!1)
            }) : m.jsx("span", {
                className: "dl-mono",
                children: "S"
            })
        }), o ? m.jsx("img", {
            className: "dl-frame",
            src: en("dl-frame"),
            alt: "",
            draggable: !1,
            onError: () => c(!1)
        }) : m.jsx("span", {
            className: "dl-frame-css"
        })]
    })
}
function UB({src: l, who: i}) {
    const [s,o] = T.useState(!0)
      , [c,u] = T.useState(!0);
    return T.useEffect( () => o(!0), [l]),
    m.jsxs("div", {
        className: "dl-portrait",
        "aria-hidden": "true",
        children: [m.jsx("span", {
            className: `dl-disc cast ${i}`,
            children: s ? m.jsx("img", {
                src: l,
                alt: "",
                draggable: !1,
                style: {
                    visibility: "hidden"
                },
                onError: () => o(!1),
                onLoad: A => {
                    const f = A.currentTarget;
                    f.style.setProperty("--fw", String(f.naturalWidth)),
                    f.style.setProperty("--fl", String(Math.round(30 - f.naturalWidth / 2))),
                    f.style.visibility = "visible"
                }
            }, l) : null
        }), c ? m.jsx("img", {
            className: "dl-frame",
            src: en("dl-frame"),
            alt: "",
            draggable: !1,
            onError: () => u(!1)
        }) : m.jsx("span", {
            className: "dl-frame-css"
        })]
    })
}
function _B({lines: l, onDone: i, cast: s}) {
    const [o,c] = T.useState(0)
      , [u,A] = T.useState(0)
      , f = jB(l[o] ?? "")
      , d = f.who && s ? s[f.who] : null
      , g = f.text
      , y = u < g.length
      , b = T.useRef(!1);
    T.useEffect( () => {
        if (A(0),
        o >= l.length)
            return;
        if (re.sfx("pluck", .2, .85),
        jr) {
            A(g.length);
            return
        }
        let k = 0;
        const w = setInterval( () => {
            k += 2,
            A(k),
            k >= g.length && clearInterval(w)
        }
        , 24);
        return () => clearInterval(w)
    }
    , [o, l.length, g.length]),
    T.useEffect( () => {
        o >= l.length && !b.current && (b.current = !0,
        i())
    }
    , [o, l.length, i]);
    const E = () => {
        if (!(o >= l.length)) {
            if (y)
                return A(g.length);
            re.sfx("ui-select", .3),
            c(k => k + 1)
        }
    }
    ;
    if (T.useEffect( () => {
        const k = w => {
            (w.key === "Enter" || w.key === " ") && (w.preventDefault(),
            E())
        }
        ;
        return window.addEventListener("keydown", k),
        () => window.removeEventListener("keydown", k)
    }
    ),
    o >= l.length)
        return null;
    const C = o + 1 >= l.length;
    return m.jsxs("div", {
        className: `dl-layer ${d ? `by-${f.who}` : ""}`,
        onClick: E,
        role: "dialog",
        "aria-label": d ? d.name : M("dialog.santa"),
        children: [m.jsx("div", {
            className: "dl-scrim",
            "aria-hidden": "true"
        }), m.jsx("button", {
            type: "button",
            className: "dl-skip",
            onClick: k => {
                k.stopPropagation(),
                re.sfx("ui-back", .35),
                c(l.length)
            }
            ,
            children: M("dialog.skip")
        }), m.jsxs("div", {
            className: "dl-panel",
            children: [d ? m.jsx(UB, {
                src: d.face,
                who: f.who
            }) : m.jsx(LB, {
                mood: GB(g, o)
            }), m.jsx("div", {
                className: "dl-name",
                children: m.jsx("span", {
                    children: d ? d.name : M("dialog.santa")
                })
            }, `n-${d ? f.who : "santa"}`), m.jsxs("p", {
                className: "dl-text",
                "aria-live": "polite",
                children: [m.jsx("span", {
                    children: g.slice(0, u)
                }), m.jsx("span", {
                    className: "dl-ghost",
                    "aria-hidden": "true",
                    children: g.slice(u)
                })]
            }, `t-${o}`), m.jsxs("div", {
                className: "dl-foot",
                children: [m.jsx("div", {
                    className: "dl-dots",
                    "aria-hidden": "true",
                    children: l.map( (k, w) => m.jsx("span", {
                        className: w < o ? "seen" : w === o ? "now" : ""
                    }, w))
                }), m.jsxs("div", {
                    className: `dl-hint ${y ? "wait" : ""}`,
                    "aria-hidden": "true",
                    children: [M(C ? "dialog.close" : "dialog.next"), m.jsx("span", {
                        className: "dl-chev",
                        children: "›"
                    })]
                })]
            })]
        })]
    })
}
async function HB(l, i) {
    const s = await navigator.mediaDevices.getUserMedia({
        audio: {
            echoCancellation: !0,
            noiseSuppression: !1,
            autoGainControl: !1
        }
    })
      , o = window.AudioContext || window.webkitAudioContext
      , c = new o
      , u = c.createMediaStreamSource(s)
      , A = c.createAnalyser();
    A.fftSize = 1024,
    A.smoothingTimeConstant = .3,
    u.connect(A);
    const f = new Float32Array(A.frequencyBinCount)
      , d = c.sampleRate / A.fftSize
      , g = Math.floor(400 / d)
      , y = Math.floor(4e3 / d);
    let b = 0
      , E = performance.now()
      , C = 0
      , k = !1;
    const w = () => {
        const j = performance.now()
          , Q = Math.min(.1, (j - E) / 1e3);
        E = j,
        A.getFloatFrequencyData(f);
        let B = 0
          , R = -200;
        for (let se = g; se < y; se++)
            B += f[se],
            R = Math.max(R, f[se]);
        const G = B / (y - g);
        b = G > -58 && R - G < 26 ? b + Q : Math.max(0, b - Q * .5),
        l(Math.min(1, b / .45)),
        b >= .45 && !k && (k = !0,
        i()),
        C = requestAnimationFrame(w)
    }
    ;
    return C = requestAnimationFrame(w),
    {
        stop() {
            cancelAnimationFrame(C),
            s.getTracks().forEach(j => j.stop()),
            c.close().catch( () => null)
        }
    }
}
const OB = "#7334F1"
  , FB = 1.2
  , qB = "M2 4h4v4H2zM4 2h4v4H4z"
  , Lt = {
    height: 28,
    logo: 18,
    gap: 8,
    padLeft: 7,
    padRight: 12,
    font: 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
    size: 14,
    fill: "rgba(17, 17, 24, 0.46)",
    border: "rgba(255, 255, 255, 0.14)",
    text: "rgba(255, 255, 255, 0.92)",
    opacity: .72
}
  , IA = l => new Promise(i => {
    const s = new Image;
    s.crossOrigin = "anonymous",
    s.onload = () => i(s),
    s.onerror = () => i(null),
    s.src = l
}
);
function KB(l, i, s, o, c, u, A=4) {
    const f = i.split(/\s+/)
      , d = [];
    let g = "";
    for (const b of f)
        l.measureText(g + b).width > c && g && (d.push(g.trim()),
        g = ""),
        g += b + " ";
    d.push(g.trim());
    const y = d.slice(0, A);
    return d.length > A && (y[A - 1] = y[A - 1].replace(/\s*\S*$/, "…")),
    y.forEach( (b, E) => l.fillText(b, s, o + E * u)),
    o + y.length * u
}
function Jb(l, i, s, o) {
    const c = Lt.height * o
      , u = Lt.logo * o;
    l.save(),
    l.font = `700 ${Lt.size * o}px ${Lt.font}`;
    const A = l.measureText("HeyTML").width
      , f = (Lt.padLeft + Lt.logo + Lt.gap + Lt.padRight) * o + A
      , d = s - c / 2;
    l.globalAlpha = Lt.opacity,
    l.beginPath(),
    l.roundRect(i, d, f, c, c / 2),
    l.fillStyle = Lt.fill,
    l.fill(),
    l.lineWidth = o,
    l.strokeStyle = Lt.border,
    l.beginPath(),
    l.roundRect(i + o / 2, d + o / 2, f - o, c - o, (c - o) / 2),
    l.stroke(),
    l.save(),
    l.translate(i + Lt.padLeft * o, s - u / 2),
    l.scale(u / 10, u / 10),
    l.beginPath(),
    l.roundRect(0, 0, 10, 10, FB),
    l.fillStyle = OB,
    l.fill(),
    l.fillStyle = "#ffffff",
    l.fill(new Path2D(qB), "evenodd"),
    l.restore(),
    l.textAlign = "left",
    l.textBaseline = "middle",
    l.fillStyle = Lt.text,
    l.fillText("HeyTML", i + (Lt.padLeft + Lt.logo + Lt.gap) * o, s + o * .5),
    l.restore()
}
const qt = 3
  , ii = 360
  , Hl = 450
  , wA = '"Pixelify Sans", "Inter", system-ui, sans-serif'
  , MA = l => `${(l * qt * 11.17).toFixed(1)}px`;
function QA(l, i, s, o, c, u, A, f=!0) {
    const d = i.naturalWidth
      , g = i.naturalHeight
      , y = [[0, s, o, s], [s, d - 2 * s, o + s, u - 2 * s], [d - s, s, o + u - s, s]];
    [[0, s, c, s], [s, g - 2 * s, c + s, A - 2 * s], [g - s, s, c + A - s, s]].forEach( ([E,C,k,w], j) => y.forEach( ([Q,B,R,G], U) => {
        !f && j === 1 && U === 1 || B > 0 && C > 0 && G > 0 && w > 0 && l.drawImage(i, Q, E, B, C, R, k, G, w)
    }
    ))
}
async function YB(l, i) {
    var B;
    const s = R => IA(aa(`assets/px/${R}.png`))
      , [o,c,u,A,f,d] = await Promise.all([s("ending-lg"), s("ending-frame"), s("letter"), s("title-banner"), i ? IA(i.s) : null, i ? IA(i.r) : null, (B = document.fonts) == null ? void 0 : B.ready])
      , g = document.createElement("canvas");
    g.width = ii,
    g.height = Hl;
    const y = g.getContext("2d");
    y.imageSmoothingEnabled = !1,
    y.fillStyle = "#0a1022",
    y.fillRect(0, 0, ii, Hl),
    o && y.drawImage(o, Math.round((ii - o.naturalWidth) / 2), 12),
    c && QA(y, c, 28, 0, 0, ii, Hl, !1);
    const b = {
        x: 28,
        y: 300,
        w: ii - 56,
        h: 132
    };
    u && QA(y, u, 24, b.x, b.y, b.w, b.h),
    f && y.drawImage(f, 34, b.y + 6 - f.naturalHeight),
    d && y.drawImage(d, ii - 34 - d.naturalWidth, b.y + 6 - d.naturalHeight);
    const E = {
        w: 240,
        h: 32
    };
    A && QA(y, A, 26, Math.round((ii - E.w) / 2), 4, E.w, E.h);
    const C = document.createElement("canvas");
    C.width = ii * qt,
    C.height = Hl * qt;
    const k = C.getContext("2d");
    k.imageSmoothingEnabled = !1,
    k.drawImage(g, 0, 0, C.width, C.height),
    k.textAlign = "center",
    k.font = `700 ${MA(1)} ${wA}`,
    k.fillStyle = "#3a0a10",
    k.fillText(M("card.kicker"), 540, 4 * qt + 19 * qt + qt),
    k.fillStyle = "#fff0b8",
    k.fillText(M("card.kicker"), 540, 4 * qt + 19 * qt);
    let w = 2;
    for (k.font = `700 ${MA(w)} ${wA}`; k.measureText(l.recipient).width > (b.w - 32) * qt && w > 1; )
        k.font = `700 ${MA(w -= 1)} ${wA}`;
    k.fillStyle = "#8e1b24",
    k.fillText(l.recipient, 540, (b.y + 34) * qt),
    k.fillStyle = "#2a1810",
    k.font = '500 34px "Inter", system-ui, sans-serif';
    const j = KB(k, Ve(l.ending.message), 540, (b.y + 56) * qt, (b.w - 36) * qt, 14 * qt, 3);
    k.fillStyle = "#8e1b24",
    k.font = '50px "Great Vibes", cursive',
    k.fillText("— " + Ve(l.senderSign), 540, Math.min((b.y + b.h - 12) * qt, j + 30)),
    l.features.watermark && Jb(k, 96, Hl * qt - 24, 1.5);
    const Q = await new Promise( (R, G) => C.toBlob(U => U ? R(U) : G(new Error("blob")), "image/png"));
    await Xb(Q, `${M("card.file")}-${Vb(l.recipient)}.png`, M("card.title"))
}
const Vb = l => l.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "kado";
async function Xb(l, i, s) {
    var A;
    const o = new File([l],i,{
        type: "image/png"
    })
      , c = navigator;
    if ((A = c.canShare) != null && A.call(c, {
        files: [o]
    }))
        try {
            await c.share({
                files: [o],
                title: s
            });
            return
        } catch {}
    const u = document.createElement("a");
    u.href = URL.createObjectURL(l),
    u.download = o.name,
    u.click(),
    setTimeout( () => URL.revokeObjectURL(u.href), 4e3)
}
function JB({label: l, short: i, ms: s=1200, onDone: o, onProgress: c}) {
    const u = T.useRef(null)
      , A = ih(u, i !== void 0, l)
      , [f,d] = T.useState(0)
      , g = T.useRef(0)
      , y = T.useRef(0)
      , b = T.useRef(!1)
      , E = () => {
        cancelAnimationFrame(g.current),
        b.current || (d(0),
        c == null || c(0))
    }
      , C = () => {
        y.current = performance.now(),
        re.sfx("rise", .35);
        const k = () => {
            const w = Math.min(1, (performance.now() - y.current) / s);
            if (d(w),
            c == null || c(w * .92),
            w >= 1 && !b.current) {
                b.current = !0,
                St(60),
                o();
                return
            }
            g.current = requestAnimationFrame(k)
        }
        ;
        g.current = requestAnimationFrame(k)
    }
    ;
    return T.useEffect( () => () => cancelAnimationFrame(g.current), []),
    T.useEffect( () => {
        if (!Ga)
            return;
        const k = setTimeout( () => !b.current && (b.current = !0,
        c == null || c(1),
        o()), 500);
        return () => clearTimeout(k)
    }
    , [o, c]),
    m.jsxs("button", {
        type: "button",
        className: `btn btn-primary hold-btn ${A ? "fit-s" : ""}`,
        style: {
            "--p": f
        },
        onPointerDown: C,
        onPointerUp: E,
        onPointerLeave: E,
        onPointerCancel: E,
        onContextMenu: k => k.preventDefault(),
        children: [m.jsx("span", {
            ref: u,
            children: A === 2 && i ? i : l
        }), m.jsx("i", {
            className: "hold-fill",
            "aria-hidden": "true"
        })]
    })
}
function VB({gift: l, onStar: i, onPlaced: s}) {
    const [o,c] = T.useState("off")
      , [u,A] = T.useState(0)
      , f = T.useRef(null)
      , d = T.useRef(!1)
      , g = () => {
        var b;
        d.current || (d.current = !0,
        (b = f.current) == null || b.stop(),
        i(1),
        s())
    }
    ;
    T.useEffect( () => () => {
        var b;
        return (b = f.current) == null ? void 0 : b.stop()
    }
    , []),
    T.useEffect( () => {
        for (const b of ["letter", "seal", "seal-broken", "ending"])
            new Image().src = en(b)
    }
    , []);
    const y = async () => {
        try {
            f.current = await HB(b => {
                A(b),
                i(b * .92)
            }
            , g),
            c("on")
        } catch {
            c("denied")
        }
    }
    ;
    return m.jsxs("div", {
        className: "finale-card",
        children: [m.jsx(De, {
            name: "santa-lantern",
            className: "fn-santa",
            native: "px-lo"
        }), m.jsx("div", {
            className: "kicker",
            children: M("finale.kicker")
        }), m.jsx("h2", {
            className: "finale-title",
            children: M("finale.starTitle")
        }), m.jsx(JB, {
            label: M("finale.starHold"),
            short: M("finale.starHoldShort"),
            ms: 1600,
            onProgress: i,
            onDone: g
        }), l.features.micBlow && o !== "denied" && m.jsx("button", {
            type: "button",
            className: "fn-mic",
            onClick: o === "off" ? y : void 0,
            style: {
                "--l": u
            },
            children: M(o === "on" ? "finale.micListening" : "finale.starMic")
        }), o === "denied" && m.jsx("p", {
            className: "fn-note",
            children: M("finale.micDenied")
        })]
    })
}
function XB({gift: l, onNext: i}) {
    const s = T.useRef(null);
    Kp(s);
    const o = ["cream", "kraft", "white"];
    return m.jsxs("div", {
        className: "finale-card tall wishes",
        children: [m.jsx("h2", {
            className: "sheet-title wishes-title",
            children: M("finale.messagesTitle")
        }), m.jsxs("div", {
            className: "wish-board",
            children: [m.jsx(De, {
                name: "garland-swag",
                className: "wish-garland",
                native: !0
            }), m.jsx("div", {
                className: "fn-tags",
                ref: s,
                children: l.messages.map( (c, u) => m.jsxs("figure", {
                    className: `wish-tag k-${o[u % 3]}`,
                    style: {
                        "--i": u
                    },
                    children: [m.jsx("blockquote", {
                        children: Ve(c.text)
                    }), c.from && m.jsx("figcaption", {
                        children: Ve(c.from)
                    })]
                }, u))
            })]
        }), m.jsx(Xe, {
            onClick: i,
            short: M("finale.openLetterShort"),
            children: M("finale.openLetter")
        })]
    })
}
function WB({gift: l, onNext: i}) {
    const [s,o] = T.useState(!1)
      , c = nE(Ve(l.letter.body))
      , u = ME(c.length + 2, jr ? 0 : 520, 300, s)
      , A = T.useRef(null)
      , f = M("finale.envelopeTo")
      , d = ih(A, !0, f);
    return T.useEffect( () => (re.duck(!0, "letter"),
    () => re.duck(!1, "letter")), []),
    T.useEffect( () => {
        if (!Ga)
            return;
        const g = setTimeout( () => s ? i() : o(!0), 700);
        return () => clearTimeout(g)
    }
    , [s]),
    s ? m.jsx("div", {
        className: "letter-layer",
        children: m.jsxs("div", {
            className: "letter-wrap",
            children: [m.jsxs("div", {
                className: "letter-env",
                "aria-hidden": "true",
                children: [m.jsx(De, {
                    name: "letter-envelope",
                    native: !0
                }), m.jsx(De, {
                    name: "seal-broken",
                    className: "fn-seal-broken",
                    native: !0
                })]
            }), m.jsxs("article", {
                className: "letter",
                children: [m.jsx(De, {
                    name: "letter-decor",
                    className: "letter-decor",
                    native: !0
                }), m.jsx("p", {
                    className: `letter-greet rv ${u > 0 ? "on" : ""}`,
                    children: Ve(l.letter.greeting)
                }), c.map( (g, y) => m.jsx("p", {
                    className: `rv ${u > y + 1 ? "on" : ""}`,
                    children: g
                }, y)), m.jsx("p", {
                    className: `letter-sign script rv ${u > c.length ? "on" : ""}`,
                    children: Ve(l.letter.signature)
                })]
            }), m.jsx("div", {
                className: `letter-next rv ${u > c.length + 1 ? "on" : ""}`,
                children: m.jsx(Xe, {
                    onClick: i,
                    children: l.video ? M("finale.watchVideo") : M("finale.toEnding")
                })
            })]
        })
    }) : m.jsx("div", {
        className: "letter-layer",
        children: m.jsxs("button", {
            type: "button",
            className: "fn-envelope",
            onClick: () => {
                re.sfx("click-metal", .7),
                setTimeout( () => re.sfx("book-open", .6), 260),
                St(30),
                o(!0)
            }
            ,
            "aria-label": M("finale.tapSeal"),
            children: [m.jsx("span", {
                className: "fn-env-kicker",
                children: M("finale.envelopeKicker")
            }), m.jsxs("span", {
                className: "fn-env-art",
                "aria-hidden": "true",
                children: [m.jsx(De, {
                    name: "envelope-closed",
                    className: "fn-env-img",
                    native: "epx"
                }), m.jsx(De, {
                    name: "seal",
                    className: "fn-seal",
                    native: "epx"
                }), m.jsx("span", {
                    ref: A,
                    className: `fn-env-to ${d ? "fit-s" : ""} ${d === 2 ? "wrap" : ""}`,
                    children: f
                })]
            }), m.jsx("span", {
                className: "fn-env-hint",
                children: M("finale.tapSeal")
            })]
        })
    })
}
function PB({gift: l, step: i, onStep: s, onStar: o, onDone: c}) {
    var u;
    return i === "star" ? m.jsx(VB, {
        gift: l,
        onStar: o,
        onPlaced: () => s(l.messages.length ? "messages" : "letter")
    }) : i === "messages" ? m.jsx(XB, {
        gift: l,
        onNext: () => s("letter")
    }) : i === "letter" ? m.jsx(WB, {
        gift: l,
        onNext: () => l.video ? s("video") : c()
    }) : m.jsxs("div", {
        className: "video-layer",
        children: [l.video && m.jsx(Jp, {
            v: l.video,
            autoPlay: !0,
            onEnded: c
        }), ((u = l.video) == null ? void 0 : u.caption) && m.jsx("p", {
            className: "fn-caption",
            children: Ve(l.video.caption)
        }), m.jsx(Xe, {
            onClick: () => (re.duck(!1, "video"),
            c()),
            children: M("finale.toEnding")
        })]
    })
}
function ZB({gift: l, stats: i, cast: s, onStocking: o, onGallery: c, onExplore: u, onRestart: A}) {
    const f = Up(l.reply.whatsapp, Ve(l.reply.text))
      , [d,g] = T.useState(!1)
      , y = (b, E, C) => m.jsxs("button", {
        type: "button",
        className: "fin-tile",
        onPointerEnter: k => k.pointerType === "mouse" && re.sfx("tick", .15, 1.3),
        onClick: () => (re.sfx("ui-select", .5),
        C()),
        children: [m.jsx("span", {
            className: "ibtn fin-tile-ico",
            "aria-hidden": "true",
            children: m.jsx(Os, {
                name: b
            })
        }), m.jsx("span", {
            children: E
        })]
    });
    return m.jsx("div", {
        className: "ending fin",
        children: m.jsxs("div", {
            className: "fin-stage",
            children: [m.jsxs("figure", {
                className: "fin-art",
                "aria-hidden": "true",
                children: [m.jsx("span", {
                    className: "fin-glow"
                }), m.jsx(De, {
                    name: "ending",
                    className: "fin-paint"
                }), m.jsx(De, {
                    name: "ending-frame",
                    className: "fin-frame"
                }), s && m.jsxs(m.Fragment, {
                    children: [m.jsx("img", {
                        className: "fin-cast s",
                        src: s.s.cheer,
                        alt: "",
                        draggable: !1,
                        onLoad: ao("px-lo"),
                        style: {
                            visibility: "hidden",
                            maxWidth: "none"
                        }
                    }), m.jsx("img", {
                        className: "fin-cast r",
                        src: s.r.cheer,
                        alt: "",
                        draggable: !1,
                        onLoad: ao("px-lo"),
                        style: {
                            visibility: "hidden",
                            maxWidth: "none"
                        }
                    })]
                })]
            }), m.jsxs("div", {
                className: "fin-panel",
                children: [m.jsxs("p", {
                    className: "fin-badge",
                    children: [m.jsx(pa, {
                        name: "star",
                        size: 13,
                        fill: !0
                    }), " ", M("ending.complete")]
                }), m.jsx("div", {
                    className: "kicker fin-kicker",
                    children: M("ending.kicker")
                }), m.jsx("h1", {
                    className: "fin-title",
                    children: Ve(l.ending.title)
                }), m.jsx(De, {
                    name: "laurel",
                    className: "fin-laurel",
                    native: !0
                }), m.jsx("p", {
                    className: "fin-msg",
                    children: Ve(l.ending.message)
                }), m.jsxs("ul", {
                    className: "fin-stats",
                    children: [m.jsxs("li", {
                        children: [m.jsx(De, {
                            name: "medal-village",
                            native: !0
                        }), m.jsxs("b", {
                            children: [i.places, "/", i.places]
                        }), m.jsx("span", {
                            children: M("ending.stat.places")
                        })]
                    }), m.jsxs("li", {
                        children: [m.jsx(De, {
                            name: "medal-stocking",
                            native: !0
                        }), m.jsx("b", {
                            children: i.couponSlots ? `${i.coupons}/${i.couponSlots}` : i.coupons
                        }), m.jsx("span", {
                            children: M("ending.stat.coupons")
                        })]
                    }), i.memories > 0 && m.jsxs("li", {
                        children: [m.jsx(De, {
                            name: "medal-memory",
                            native: !0
                        }), m.jsx("b", {
                            children: i.memories
                        }), m.jsx("span", {
                            children: M("ending.stat.memories")
                        })]
                    })]
                }), m.jsx(Xe, {
                    className: "fin-save",
                    disabled: d,
                    onClick: async () => {
                        g(!0);
                        try {
                            await YB(l, s ? {
                                s: s.s.cheer,
                                r: s.r.cheer
                            } : void 0)
                        } finally {
                            g(!1)
                        }
                    }
                    ,
                    children: M(d ? "card.saving" : "ending.saveCard")
                }), m.jsxs("div", {
                    className: "fin-tiles",
                    children: [y("stocking", M("ending.stocking"), o), y("gallery", M("ending.gallery"), c), f && y("envelope", M("ending.replyShort"), () => window.open(f, "_blank", "noopener")), y("map", M("ending.explore"), u)]
                }), m.jsx("button", {
                    type: "button",
                    className: "link-btn fin-restart",
                    onClick: A,
                    children: M("ending.restart")
                })]
            })]
        })
    })
}
function $B({gift: l, onClose: i}) {
    const [s,o] = T.useState(null)
      , c = $A()
      , u = [l.video, ...l.videos].filter(Boolean);
    return m.jsxs(sh, {
        title: M("menu.gallery"),
        kicker: M("menu.title"),
        onClose: i,
        className: "gallery-sheet",
        children: [m.jsx("div", {
            className: "gal-grid",
            style: {
                "--cm": Lm(l.photos.length, 3),
                "--cd": Lm(l.photos.length, 4)
            },
            children: l.photos.map(A => m.jsx("button", {
                type: "button",
                className: "gal-ph",
                onClick: () => o(A),
                children: m.jsx("img", {
                    src: Li(A),
                    alt: "",
                    loading: "lazy",
                    onError: f => f.target.src = A
                })
            }, A))
        }), u.map(A => m.jsxs("figure", {
            className: "gal-video",
            children: [m.jsx(Jp, {
                v: A
            }), A.caption && m.jsx("figcaption", {
                children: Ve(A.caption)
            })]
        }, A.src)), l.tracks.length > 0 && m.jsx("ul", {
            className: "gal-songs",
            children: l.tracks.map(A => {
                var f;
                return m.jsx("li", {
                    children: m.jsxs("button", {
                        type: "button",
                        className: ((f = c.current) == null ? void 0 : f.src) === A.src ? "on" : "",
                        onClick: () => re.play({
                            title: A.title,
                            artist: A.artist,
                            src: A.src
                        }),
                        children: [m.jsx("b", {
                            children: A.title || "♪"
                        }), " ", A.artist && m.jsxs("small", {
                            children: ["· ", A.artist]
                        })]
                    })
                }, A.src)
            }
            )
        }), s && m.jsx(Yp, {
            src: s,
            onClose: () => o(null)
        })]
    })
}
const lp = ["red", "gold", "green", "blue", "ivory", "silver"];
function e2() {
    var c;
    const l = $A()
      , i = ((c = l.current) == null ? void 0 : c.src) ?? ""
      , [s,o] = T.useState(!1);
    return T.useEffect( () => {
        if (!i)
            return;
        o(!0);
        const u = setTimeout( () => o(!1), 3400);
        return () => clearTimeout(u)
    }
    , [i]),
    l.current ? m.jsxs("div", {
        className: `now-playing ${s ? "on" : ""}`,
        "aria-live": "polite",
        children: [m.jsx(pa, {
            name: "music",
            size: 15
        }), m.jsx("span", {
            className: "np-t",
            children: l.current.title
        }), l.current.artist && m.jsx("span", {
            className: "np-a",
            children: l.current.artist
        })]
    }) : null
}
function Ol({icon: l, label: i, onClick: s, badge: o, className: c=""}) {
    return m.jsxs("button", {
        type: "button",
        className: `ibtn ${c}`,
        "aria-label": i,
        title: i,
        onPointerEnter: u => u.pointerType === "mouse" && re.sfx("tick", .18, 1.3),
        onClick: () => {
            re.sfx("ui-select", .45),
            s()
        }
        ,
        children: [m.jsx(Os, {
            name: l
        }), o ? m.jsx("span", {
            className: "ibtn-badge",
            children: o
        }) : null]
    })
}
function t2({gift: l, save: i, next: s, markerRef: o, hidden: c, onPlace: u, onOverview: A, onCoupons: f, onGallery: d, onRestart: g, onCast: y}) {
    const [b,E] = T.useState(!1)
      , [C,k] = T.useState(!1)
      , w = $A()
      , j = Zl.length
      , Q = i.done.length;
    return m.jsxs(m.Fragment, {
        children: [m.jsx("div", {
            className: `markers ${c ? "off" : ""}`,
            children: Zl.map( (B, R) => {
                const G = i.done.includes(B.id)
                  , U = B.id === s
                  , se = Hs(l, B.id);
                return m.jsxs("button", {
                    type: "button",
                    ref: N => o(R, N),
                    className: `marker ${G ? "done" : ""} ${U ? "next" : ""} ${!G && !U ? "locked" : ""}`,
                    onPointerEnter: N => N.pointerType === "mouse" && re.sfx("tick", .15, 1.4),
                    onClick: () => u(B.id),
                    "aria-label": `${se}: ${nh(l, B.id)} ${G ? M("hud.marker.done") : U ? "" : M("hud.marker.locked")}`,
                    children: [m.jsx("span", {
                        className: "marker-pin",
                        children: m.jsx(pa, {
                            name: G ? "check" : U ? Gm[B.id] : "lock",
                            size: U ? 22 : 14
                        })
                    }), m.jsx("span", {
                        className: "marker-label",
                        children: se
                    })]
                }, B.id)
            }
            )
        }), m.jsxs("div", {
            className: `hud ${c ? "off" : ""}`,
            children: [m.jsxs("div", {
                className: "hud-top",
                children: [m.jsx("div", {
                    className: "quest",
                    "aria-label": M("hud.progress", {
                        n: Q,
                        total: j
                    }),
                    children: m.jsxs("div", {
                        className: "quest-plaque",
                        children: [m.jsx("em", {
                            className: "quest-label",
                            children: M("hud.lit")
                        }), m.jsxs("span", {
                            className: "quest-row",
                            children: [m.jsxs("span", {
                                className: "quest-count",
                                children: [m.jsx("b", {
                                    children: Q
                                }), m.jsxs("span", {
                                    children: ["/", j]
                                })]
                            }), m.jsx("span", {
                                className: "quest-bar",
                                "aria-hidden": "true",
                                children: Zl.map( (B, R) => m.jsx(De, {
                                    name: `bauble-${lp[R % lp.length]}`,
                                    className: `${i.done.includes(B.id) ? "on" : ""} ${B.id === s ? "next" : ""}`
                                }, B.id))
                            })]
                        })]
                    })
                }), m.jsxs("div", {
                    className: "hud-right",
                    children: [m.jsx(Ol, {
                        icon: w.muted ? "mute" : "music",
                        label: w.muted ? M("menu.sound.on") : M("menu.sound.off"),
                        onClick: () => w.setMuted(!w.muted)
                    }), m.jsx(Ol, {
                        icon: "menu",
                        label: M("menu.title"),
                        onClick: () => E(!0)
                    })]
                })]
            }), m.jsx(e2, {}), m.jsxs("div", {
                className: "hud-bottom",
                children: [m.jsx(Ol, {
                    icon: "map",
                    label: M("hud.overview"),
                    onClick: A,
                    className: "hud-side"
                }), s ? m.jsxs("button", {
                    type: "button",
                    className: "quest-card",
                    onPointerEnter: B => B.pointerType === "mouse" && re.sfx("tick", .18, 1.2),
                    onClick: () => {
                        re.sfx("ui-select", .5),
                        u(s)
                    }
                    ,
                    children: [m.jsx("span", {
                        className: "qc-ico",
                        children: m.jsx(pa, {
                            name: Gm[s],
                            size: 22
                        })
                    }), m.jsxs("span", {
                        className: "qc-text",
                        children: [m.jsx("small", {
                            children: M("hud.next")
                        }), m.jsx("b", {
                            children: Hs(l, s)
                        })]
                    }), m.jsx(pa, {
                        name: "next",
                        size: 18,
                        className: "qc-go"
                    })]
                }) : m.jsxs("span", {
                    className: "quest-card is-done",
                    children: [m.jsx("span", {
                        className: "qc-ico",
                        children: m.jsx(pa, {
                            name: "star",
                            size: 20,
                            fill: !0
                        })
                    }), m.jsxs("span", {
                        className: "qc-text",
                        children: [m.jsx("small", {
                            children: M("hud.allLit")
                        }), m.jsx("b", {
                            children: M("menu.title")
                        })]
                    })]
                }), m.jsx(Ol, {
                    icon: "stocking",
                    label: M("hud.coupons"),
                    onClick: f,
                    badge: i.coupons.length,
                    className: "hud-side"
                })]
            })]
        }), b && m.jsx("div", {
            className: "menu-layer",
            onClick: () => E(!1),
            children: m.jsxs("div", {
                className: "menu-card",
                onClick: B => B.stopPropagation(),
                children: [m.jsxs("div", {
                    className: "menu-head",
                    children: [m.jsxs("div", {
                        children: [m.jsx("div", {
                            className: "kicker",
                            children: M("menu.title")
                        }), m.jsx("div", {
                            className: "menu-name",
                            children: l.recipient
                        })]
                    }), m.jsx(Ol, {
                        icon: "close",
                        label: M("menu.close"),
                        onClick: () => E(!1),
                        className: "on-paper"
                    })]
                }), C ? m.jsxs("div", {
                    className: "menu-confirm",
                    children: [m.jsx("p", {
                        children: M("menu.restartConfirm")
                    }), m.jsxs("div", {
                        className: "row",
                        children: [m.jsx(Xe, {
                            kind: "secondary",
                            onClick: () => k(!1),
                            children: M("menu.cancel")
                        }), m.jsx(Xe, {
                            onClick: () => {
                                k(!1),
                                E(!1),
                                g()
                            }
                            ,
                            children: M("menu.restartGo")
                        })]
                    })]
                }) : m.jsxs("div", {
                    className: "menu-list",
                    children: [m.jsx(zi, {
                        icon: "map",
                        label: M("menu.overview"),
                        onClick: () => (E(!1),
                        A())
                    }), m.jsx(zi, {
                        icon: "stocking",
                        label: M("menu.stocking"),
                        onClick: () => (E(!1),
                        f())
                    }), m.jsx(zi, {
                        icon: "gallery",
                        label: M("menu.gallery"),
                        note: i.ended ? void 0 : M("menu.galleryNote"),
                        onClick: () => (E(!1),
                        d())
                    }), y && m.jsx(zi, {
                        icon: "person",
                        label: M("menu.cast"),
                        onClick: () => (E(!1),
                        y())
                    }), m.jsx(zi, {
                        icon: w.muted ? "music" : "mute",
                        label: w.muted ? M("menu.sound.on") : M("menu.sound.off"),
                        onClick: () => w.setMuted(!w.muted)
                    }), m.jsx(zi, {
                        icon: "expand",
                        label: M("menu.fullscreen"),
                        onClick: () => Pp() ? RE() : Zp()
                    }), m.jsx(zi, {
                        icon: "restart",
                        label: M("menu.restart"),
                        danger: !0,
                        onClick: () => k(!0)
                    })]
                })]
            })
        })]
    })
}
function zi({icon: l, label: i, note: s, danger: o, onClick: c}) {
    return m.jsxs("button", {
        type: "button",
        className: `menu-item ${o ? "danger" : ""}`,
        onPointerEnter: u => u.pointerType === "mouse" && re.sfx("tick", .15, 1.3),
        onClick: () => {
            re.sfx("ui-select", .45),
            c()
        }
        ,
        children: [m.jsx(pa, {
            name: l,
            size: 20
        }), m.jsxs("span", {
            children: [i, s && m.jsx("small", {
                children: s
            })]
        }), m.jsx(pa, {
            name: "next",
            size: 16,
            className: "mi-go"
        })]
    })
}
function a2({gift: l, onOpen: i, onFirstTap: s}) {
    const [o,c] = T.useState(!1);
    return m.jsx("div", {
        className: "ritual",
        onPointerDown: s,
        children: m.jsxs("div", {
            className: "ritual-card",
            children: [m.jsx(De, {
                name: "greeting-bow",
                className: "ritual-bow",
                native: "bow"
            }), m.jsx("div", {
                className: "kicker",
                children: M("ritual.kicker")
            }), m.jsx("div", {
                className: "ritual-name script",
                lang: l.language,
                children: l.recipient
            }), m.jsx("div", {
                className: "ritual-from",
                children: M("ritual.from")
            }), m.jsx(Xe, {
                className: "ritual-open",
                sfx: "click-metal",
                disabled: o,
                onClick: () => {
                    c(!0),
                    i()
                }
                ,
                children: M("ritual.open")
            }), m.jsx("p", {
                className: "ritual-hint",
                children: M("ritual.hint")
            })]
        })
    })
}
function n2({gift: l, onGo: i}) {
    return m.jsx("div", {
        className: "ritual welcome",
        children: m.jsxs("div", {
            className: "ritual-card",
            children: [m.jsx(De, {
                name: "greeting-bow",
                className: "ritual-bow",
                native: "bow"
            }), m.jsx("div", {
                className: "kicker",
                children: M("welcome.kicker")
            }), m.jsx("div", {
                className: "ritual-name script",
                children: l.recipient
            }), m.jsx("p", {
                className: "ritual-from",
                children: M("welcome.title")
            }), m.jsx(Xe, {
                className: "ritual-open",
                onClick: i,
                children: M("welcome.go")
            })]
        })
    })
}
const xA = ["man", "girl", "tree", "star", "heart", "bauble"]
  , Ti = ["gumdrop-red", "gumdrop-green", "pearl-gold", "pearl-white", "peppermint", "cane", "heart", "star", "holly", "cherry", "snowflake", "choco"]
  , ct = 256
  , jt = 170
  , op = new Map;
function i2(l) {
    let i = op.get(l);
    return i || (i = new Promise( (s, o) => {
        const c = new Image;
        c.decoding = "async",
        c.onload = () => s(c),
        c.onerror = o,
        c.src = en(l)
    }
    ),
    op.set(l, i)),
    i
}
const s2 = l => {
    let i = "";
    for (let s = 0; s < l.length; s += 8) {
        let o = 0;
        for (let c = 0; c < 8; c++)
            l[s + c] && (o |= 1 << c);
        i += String.fromCharCode(o)
    }
    return btoa(i)
}
  , l2 = (l, i) => {
    const s = new Uint8Array(i);
    try {
        const o = atob(l);
        for (let c = 0; c < o.length; c++)
            for (let u = 0; u < 8; u++)
                o.charCodeAt(c) & 1 << u && (s[c * 8 + u] = 1)
    } catch {}
    return s
}
;
function o2({gift: l, read: i, onRead: s, cookie: o, onCookie: c, onDone: u}) {
    const A = l.appreciation
      , [f,d] = T.useState(o ? "box" : "pick")
      , [g,y] = T.useState((o == null ? void 0 : o.shape) ?? 0)
      , [b,E] = T.useState("candy")
      , [C,k] = T.useState(0)
      , [w,j] = T.useState((o == null ? void 0 : o.candies) ?? [])
      , [Q,B] = T.useState(null)
      , [R,G] = T.useState(!1)
      , [U,se] = T.useState(!1)
      , [N,K] = T.useState(0)
      , ie = T.useRef(null)
      , Y = T.useRef(o ? l2(o.icing, ct * jt) : new Uint8Array(ct * jt))
      , Z = T.useRef(new Uint8Array(ct * jt))
      , oe = T.useRef([])
      , X = T.useRef([])
      , ne = T.useRef({})
      , ce = T.useRef(null)
      , z = T.useMemo( () => A.map( (he, x) => x).filter(he => !i.includes(he)), [A, i])
      , W = z.length === 0;
    T.useEffect( () => {
        let he = !0;
        const x = ["board", ...xA.map(F => `ginger-${F}`), ...Ti.map(F => `candy-${F}`)];
        return Promise.all(x.map(F => i2(F).then(le => [F, le]))).then(F => {
            if (he) {
                for (const [le,ye] of F)
                    ne.current[le] = ye;
                G(!0)
            }
        }
        ).catch( () => he && G(!0)),
        () => {
            he = !1
        }
    }
    , []);
    const te = T.useCallback( () => {
        const he = ne.current[`ginger-${xA[g]}`]
          , x = (he == null ? void 0 : he.naturalWidth) ?? 110
          , F = (he == null ? void 0 : he.naturalHeight) ?? 120;
        return {
            x: Math.floor((ct - x) / 2),
            y: Math.floor((jt - F) / 2) + 3,
            w: x,
            h: F,
            im: he
        }
    }
    , [g]);
    T.useEffect( () => {
        if (!R)
            return;
        const {x: he, y: x, im: F} = te();
        if (!F)
            return;
        const le = document.createElement("canvas");
        le.width = ct,
        le.height = jt;
        const ye = le.getContext("2d");
        ye.drawImage(F, he, x);
        const xe = ye.getImageData(0, 0, ct, jt).data
          , ke = new Uint8Array(ct * jt);
        for (let ve = 0; ve < ke.length; ve++)
            ke[ve] = xe[ve * 4 + 3] > 128 ? 1 : 0;
        Z.current = ke
    }
    , [R, te]);
    const ue = T.useCallback( (he, x=0, F=0) => {
        const {x: le, y: ye, im: xe} = te();
        xe && he.drawImage(xe, le + x, ye + F);
        const ke = Y.current
          , ve = Z.current
          , At = he.getImageData(0, 0, ct, jt)
          , Ie = At.data
          , ht = (we, dt, ia, La) => {
            const Yt = we % ct + x
              , Bt = Math.floor(we / ct) + F;
            if (Yt < 0 || Bt < 0 || Yt >= ct || Bt >= jt)
                return;
            const at = (Bt * ct + Yt) * 4;
            Ie[at] = dt,
            Ie[at + 1] = ia,
            Ie[at + 2] = La,
            Ie[at + 3] = 255
        }
        ;
        for (let we = 0; we < ke.length; we++)
            ke[we] ? ke[we - ct] ? ke[we + ct] ? ht(we, 255, 250, 240) : ht(we, 224, 209, 178) : ht(we, 255, 255, 255) : ve[we] && ke[we - ct - 1] && ht(we, 130, 85, 58);
        he.putImageData(At, 0, 0);
        for (const [we,dt,ia] of w) {
            const La = ne.current[`candy-${Ti[we]}`];
            La && he.drawImage(La, Math.round(dt - La.naturalWidth / 2) + x, Math.round(ia - La.naturalHeight / 2) + F)
        }
    }
    , [te, w])
      , ge = T.useCallback(he => {
        const {x, y: F, w: le, h: ye} = te()
          , xe = -4
          , ke = x - 16
          , ve = x + le + 16
          , At = F + Math.round(ye * .55)
          , Ie = F + Math.round(ye * .76) + xe
          , ht = Math.min(jt - 4, Ie + Math.round(ye * .34))
          , we = (Ye, Te, Ua, nn, sa) => (he.fillStyle = sa,
        he.fillRect(Ye, Te, Ua - Ye, nn - Te));
        we(ke - 1, At - 1, ve + 1, Ie + 1, "#2a1810"),
        we(ke, At, ve, Ie, "#a87650"),
        we(ke, At, ve, At + 2, "#cf9e6c");
        for (let Ye = ke + 2; Ye < ve - 2; Ye += 10)
            for (let Te = 0; Te < 6; Te++)
                we(Ye + Te, At - 8 + Te, Ye + 10 - Te, At - 7 + Te, Te < 2 ? "#e05a5a" : "#b83038");
        ue(he, 0, xe),
        we(ke - 5, Ie - 1, ve + 5, ht + 1, "#2a1810"),
        we(ke - 4, Ie, ve + 4, ht, "#c09348"),
        we(ke - 4, Ie, ve + 4, Ie + 2, "#e6c278"),
        we(ke - 4, ht - 3, ve + 4, ht, "#85612a");
        for (let Ye = 0; Ye < 90; Ye++) {
            const Te = ke - 3 + Ye * 37 % (ve - ke + 6)
              , Ua = Ie + 3 + Ye * 53 % Math.max(1, ht - Ie - 7);
            we(Te, Ua, Te + 1, Ua + 1, Ye % 3 ? "#a87650" : "#e6c278")
        }
        const dt = Math.round((ke + ve) / 2);
        we(dt - 5, Ie, dt + 5, ht, "#275a3f"),
        we(dt - 5, Ie, dt + 5, Ie + 1, "#3f7d52");
        const ia = Math.round((Ie + ht) / 2);
        we(ke - 4, ia - 4, ve + 4, ia + 4, "#275a3f"),
        we(ke - 4, ia - 4, ve + 4, ia - 3, "#3f7d52");
        const La = (Ye, Te, Ua, nn) => {
            for (let sa = -nn - 1; sa <= nn + 1; sa++)
                for (let la = -Ua - 1; la <= Ua + 1; la++) {
                    const Sn = la * la / (Ua * Ua) + sa * sa / (nn * nn);
                    Sn <= 1 ? we(Ye + la, Te + sa, Ye + la + 1, Te + sa + 1, Sn < .35 ? "#17392a" : sa < -nn / 3 ? "#3f7d52" : "#275a3f") : Sn <= 1.45 && we(Ye + la, Te + sa, Ye + la + 1, Te + sa + 1, "#0c2016")
                }
        }
          , Yt = Ie - 2;
        La(dt - 8, Yt, 7, 4),
        La(dt + 8, Yt, 7, 4),
        we(dt - 3, Yt - 3, dt + 4, Yt + 4, "#0c2016"),
        we(dt - 2, Yt - 2, dt + 3, Yt + 3, "#3f7d52");
        for (const Ye of [-1, 1])
            for (let Te = 0; Te < 7; Te++)
                we(dt + Ye * (2 + Te), Yt + 3 + Te, dt + Ye * (2 + Te) + 2, Yt + 4 + Te, "#275a3f");
        const Bt = ve - 34
          , at = ia + 6;
        return we(Bt, ia, Bt + 1, at, "#e0d1b2"),
        we(Bt - 1, at - 1, Bt + 31, at + 13, "#2a1810"),
        we(Bt, at, Bt + 30, at + 12, "#f4ead3"),
        we(Bt, at, Bt + 30, at + 1, "#fffaf0"),
        {
            tag: {
                x: Bt,
                y: at,
                w: 30,
                h: 12
            }
        }
    }
    , [te, ue])
      , [I,O] = T.useState(null);
    T.useEffect( () => {
        const he = ie.current;
        if (!he || !R || f !== "decorate" && f !== "box")
            return;
        const x = he.getContext("2d");
        x.imageSmoothingEnabled = !1,
        x.clearRect(0, 0, ct, jt);
        const F = ne.current.board;
        F && x.drawImage(F, 0, 0),
        f === "box" ? O(ge(x).tag) : ue(x)
    }
    , [R, f, N, ue, ge]);
    const $ = T.useCallback( () => c({
        shape: g,
        icing: s2(Y.current),
        candies: w
    }), [c, g, w])
      , Ae = he => {
        y(he),
        Y.current = new Uint8Array(ct * jt),
        j([]),
        oe.current = [],
        X.current = [],
        d("bake"),
        re.sfx("latch", .5),
        setTimeout( () => re.sfx("rise", .45), 300),
        setTimeout( () => {
            re.sfx("chime", .7, 1.35),
            re.sfx("latch", .45),
            St([20, 50, 20]),
            se(!0)
        }
        , 1700),
        setTimeout( () => (se(!1),
        d("decorate")), 2700)
    }
      , Ce = he => {
        const x = ie.current.getBoundingClientRect();
        return [Math.floor((he.clientX - x.left) / x.width * ct), Math.floor((he.clientY - x.top) / x.height * jt)]
    }
      , de = (he, x) => {
        const F = Y.current
          , le = Z.current;
        for (let ye = -1; ye <= 1; ye++)
            for (let xe = -1; xe <= 1; xe++) {
                if (xe && ye)
                    continue;
                const ke = he + xe
                  , ve = x + ye;
                if (ke < 0 || ve < 0 || ke >= ct || ve >= jt)
                    continue;
                const At = ve * ct + ke;
                le[At] && (F[At] = 1)
            }
    }
      , Me = (he, x) => {
        let[F,le] = he;
        const [ye,xe] = x
          , ke = Math.abs(ye - F)
          , ve = -Math.abs(xe - le)
          , At = F < ye ? 1 : -1
          , Ie = le < xe ? 1 : -1;
        let ht = ke + ve;
        for (let we = 0; we < 600 && (de(F, le),
        !(F === ye && le === xe)); we++) {
            const dt = 2 * ht;
            dt >= ve && (ht += ve,
            F += At),
            dt <= ke && (ht += ke,
            le += Ie)
        }
    }
      , it = he => {
        var F, le;
        if (f !== "decorate" || Q)
            return;
        const x = Ce(he);
        if (b === "icing") {
            (le = (F = he.target).setPointerCapture) == null || le.call(F, he.pointerId),
            ce.current = {
                pts: [...x],
                last: x
            },
            de(...x),
            re.sfx("cloth2", .18, 1.6),
            K(ye => ye + 1);
            return
        }
        if (!Z.current[x[1] * ct + x[0]]) {
            re.sfx("tick", .4);
            return
        }
        tn(C, x[0], x[1])
    }
      , qe = he => {
        const x = ce.current;
        if (!x)
            return;
        const F = Ce(he);
        F[0] === x.last[0] && F[1] === x.last[1] || (Me(x.last, F),
        x.pts.push(...F),
        x.last = F,
        K(le => le + 1))
    }
      , _t = () => {
        const he = ce.current;
        he && (ce.current = null,
        X.current.push(he.pts),
        oe.current.push("icing"),
        $())
    }
      , tn = (he, x, F) => {
        if (j(le => [...le, [he, x, F]]),
        oe.current.push("candy"),
        re.sfx("pluck", .55, .9 + he * .04),
        St(12),
        z.length) {
            const le = z[0];
            setTimeout( () => {
                B({
                    msg: le,
                    kind: he
                }),
                re.sfx("chime", .5)
            }
            , 260)
        }
    }
    ;
    T.useEffect( () => {
        f === "decorate" && w.length && $()
    }
    , [w]);
    const xn = () => {
        const he = oe.current.pop();
        if (he)
            if (re.sfx("ui-back", .4),
            he === "candy")
                j(x => x.slice(0, -1));
            else {
                X.current.pop(),
                Y.current = new Uint8Array(ct * jt);
                for (const x of X.current) {
                    de(x[0], x[1]);
                    for (let F = 2; F < x.length; F += 2)
                        Me([x[F - 2], x[F - 1]], [x[F], x[F + 1]])
                }
                K(x => x + 1),
                $()
            }
    }
      , ci = () => {
        Q && (s(Q.msg),
        B(null),
        re.sfx("ui-select", .5))
    }
      , Ht = () => {
        $(),
        d("box"),
        re.sfx("cloth1", .6),
        setTimeout( () => re.sfx("chime2", .6), 400)
    }
      , tt = async () => {
        const he = ie.current;
        if (!he || !I)
            return;
        const x = 4
          , F = document.createElement("canvas");
        F.width = ct * x,
        F.height = jt * x;
        const le = F.getContext("2d");
        le.imageSmoothingEnabled = !1,
        le.drawImage(he, 0, 0, F.width, F.height),
        le.fillStyle = "#5e1018",
        le.textAlign = "center",
        le.textBaseline = "middle";
        let ye = 30;
        do
            le.font = `700 ${ye}px 'Pixelify Sans', sans-serif`;
        while (le.measureText(l.recipient).width > I.w * x - 16 && --ye > 12);
        le.fillText(l.recipient, (I.x + I.w / 2) * x, (I.y + I.h / 2) * x + 2),
        l.features.watermark && Jb(le, 20, F.height - 28, 1.2);
        const xe = await new Promise( (ke, ve) => F.toBlob(At => At ? ke(At) : ve(new Error("blob")), "image/png"));
        await Xb(xe, `${M("bk.file")}-${Vb(l.recipient)}.png`, M("bk.done.title"))
    }
    ;
    T.useEffect( () => {
        if (!Ga)
            return;
        const he = setTimeout( () => {
            if (f === "pick")
                return Ae(0);
            if (f === "decorate" && R) {
                if (Q)
                    return ci();
                if (!X.current.length) {
                    const {x, y: F, w: le, h: ye} = te();
                    return Me([x + Math.round(le * .3), F + Math.round(ye * .55)], [x + Math.round(le * .7), F + Math.round(ye * .55)]),
                    X.current.push([0, 0]),
                    oe.current.push("icing"),
                    K(xe => xe + 1)
                }
                if (!W) {
                    const {x, y: F, w: le, h: ye} = te()
                      , xe = w.length;
                    return tn(xe % Ti.length, x + Math.round(le * (.35 + .1 * (xe % 4))), F + Math.round(ye * (.3 + .12 * Math.floor(xe / 4))))
                }
                return Ht()
            }
            f === "box" && u()
        }
        , f === "box" ? 2600 : 420);
        return () => clearTimeout(he)
    }
    , [f, R, Q, w.length, W, N]);
    const an = he => M(`candy.${Ti[he]}`).split("|");
    return m.jsxs("div", {
        className: `bk bk-diy is-${f}`,
        children: [f === "pick" && m.jsxs(m.Fragment, {
            children: [m.jsx("p", {
                className: "bk-lead",
                children: M("bk.pick")
            }), m.jsx("div", {
                className: "bk-cutters",
                children: xA.map( (he, x) => m.jsxs("button", {
                    type: "button",
                    className: "bk-cutter",
                    onClick: () => Ae(x),
                    "aria-label": M(`bk.shape.${he}`),
                    children: [m.jsx(De, {
                        name: `ginger-${he}`,
                        native: "px-hud"
                    }), m.jsx("span", {
                        children: M(`bk.shape.${he}`)
                    })]
                }, he))
            }), m.jsx("p", {
                className: "bk-hint",
                children: M("bk.pickHint")
            })]
        }), f === "bake" && m.jsxs("div", {
            className: "bk-oven",
            children: [m.jsx(De, {
                name: U ? "oven-open" : "oven",
                className: `bk-oven-art ${U ? "open" : ""}`,
                native: "bkpx"
            }, U ? "o" : "c"), m.jsx("p", {
                className: "bk-lead",
                children: M("bk.baking")
            })]
        }), (f === "decorate" || f === "box") && m.jsxs(m.Fragment, {
            children: [f === "decorate" && m.jsx("p", {
                className: "bk-lead",
                children: M("bk.title")
            }), m.jsxs("div", {
                className: "bk-stage",
                children: [m.jsx("canvas", {
                    ref: ie,
                    width: ct,
                    height: jt,
                    className: `bk-canvas tool-${b}`,
                    onPointerDown: it,
                    onPointerMove: qe,
                    onPointerUp: _t,
                    onPointerCancel: _t,
                    "aria-label": M("bk.canvas")
                }), f === "box" && I && m.jsx("span", {
                    className: "bk-tagname",
                    style: {
                        left: `calc(var(--bkpx) * ${I.x})`,
                        top: `calc(var(--bkpx) * ${I.y})`,
                        width: `calc(var(--bkpx) * ${I.w})`,
                        height: `calc(var(--bkpx) * ${I.h})`
                    },
                    children: l.recipient
                })]
            }), f === "decorate" ? m.jsxs("div", {
                className: "bk-controls",
                children: [m.jsxs("div", {
                    className: "bk-tools",
                    role: "tablist",
                    children: [m.jsxs("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": b === "icing",
                        className: `bk-tool ${b === "icing" ? "on" : ""}`,
                        onClick: () => (E("icing"),
                        re.sfx("ui-select", .4)),
                        children: [m.jsx(De, {
                            name: "piping",
                            native: "px-hud"
                        }), M("bk.tool.icing")]
                    }), m.jsxs("button", {
                        type: "button",
                        role: "tab",
                        "aria-selected": b === "candy",
                        className: `bk-tool ${b === "candy" ? "on" : ""}`,
                        onClick: () => (E("candy"),
                        re.sfx("ui-select", .4)),
                        children: [m.jsx(De, {
                            name: `candy-${Ti[C]}`,
                            native: !0
                        }), M("bk.tool.candy")]
                    }), m.jsx("button", {
                        type: "button",
                        className: "bk-undo",
                        onClick: xn,
                        disabled: !oe.current.length,
                        children: M("bk.undo")
                    })]
                }), b === "candy" && m.jsx("div", {
                    className: "bk-tray-sweets",
                    children: Ti.map( (he, x) => m.jsx("button", {
                        type: "button",
                        className: `bk-sweet ${C === x ? "on" : ""}`,
                        onClick: () => (k(x),
                        re.sfx("tick", .4, 1.2)),
                        "aria-label": an(x)[0],
                        children: m.jsx(De, {
                            name: `candy-${he}`,
                            native: "px-sm"
                        })
                    }, he))
                }), m.jsx("p", {
                    className: "bk-count",
                    children: W ? M("bk.allRead") : M("bk.count", {
                        n: A.length - z.length,
                        total: A.length
                    })
                }), m.jsx("p", {
                    className: "bk-hint",
                    children: M(b === "icing" ? "bk.hint.icing" : W ? "bk.hint.free" : "bk.hint.candy")
                }), m.jsx(Xe, {
                    onClick: Ht,
                    disabled: !W,
                    children: M("bk.finish")
                })]
            }) : m.jsxs("div", {
                className: "bk-done",
                children: [m.jsx("h3", {
                    className: "st-title",
                    children: M("bk.done.title")
                }), m.jsx("p", {
                    className: "st-text",
                    children: M("bk.done.text")
                }), m.jsxs("div", {
                    className: "bk-done-actions",
                    children: [m.jsx(Xe, {
                        kind: "secondary",
                        onClick: () => void tt(),
                        children: M("bk.savePic")
                    }), m.jsx(Xe, {
                        onClick: u,
                        children: M("bk.next")
                    })]
                }), m.jsx("button", {
                    type: "button",
                    className: "bk-again",
                    onClick: () => d("pick"),
                    children: M("bk.again")
                })]
            })]
        }), Q && m.jsx("div", {
            className: "bk-layer",
            role: "dialog",
            children: m.jsxs("div", {
                className: "bk-card",
                children: [m.jsx("div", {
                    className: "bk-big",
                    children: m.jsx(De, {
                        name: `candy-${Ti[Q.kind]}`,
                        native: "px4"
                    })
                }), m.jsxs("p", {
                    className: "kicker",
                    children: [an(Q.kind)[0], " · ", an(Q.kind)[1]]
                }), m.jsx("p", {
                    className: "bk-msg",
                    children: Ve(A[Q.msg])
                }), m.jsx(Xe, {
                    onClick: ci,
                    children: z.length > 1 ? M("bk.more") : M("bk.last")
                })]
            })
        })]
    })
}
const r2 = [523.25, 587.33, 659.26, 698.46, 783.99]
  , c2 = ["c", "d", "e", "f", "g"]
  , [u2,Ir,ea,Fl,rp] = [0, 1, 2, 3, 4]
  , za = [{
    notes: [[ea, 1], [ea, 1], [ea, 2], [ea, 1], [ea, 1], [ea, 2]],
    words: "Jingle bells, jingle bells"
}, {
    notes: [[ea, 1], [rp, 1], [u2, 1.5], [Ir, .5], [ea, 3]],
    words: "Jingle all the way"
}, {
    notes: [[Fl, 1], [Fl, 1], [Fl, 1.5], [Fl, .5], [Fl, 1], [ea, 1], [ea, 1], [ea, .5], [ea, .5]],
    words: "Oh what fun it is to ride in a"
}, {
    notes: [[ea, 1], [Ir, 1], [Ir, 1], [ea, 1], [Ir, 2], [rp, 2]],
    words: "one-horse open sleigh, hey!"
}]
  , A2 = .34
  , SA = l => String(l).padStart(2, "0")
  , wr = (l, i, s) => M(l === 1 ? i : s, {
    n: l
});
function h2(l, i) {
    const s = i < 1e3 ? 100 : 500
      , o = (Math.floor(i / s) + 1) * s
      , c = io(l)
      , u = new Date(c.y,c.m - 1,c.d + o);
    return {
        m: o,
        date: eh(so(u))
    }
}
function f2({gift: l, onRing: i, onDone: s}) {
    const [o,c] = T.useState(0)
      , [u,A] = T.useState("listen")
      , [f,d] = T.useState(0)
      , [g,y] = T.useState(-1)
      , [b,E] = T.useState(0)
      , [C,k] = T.useState("")
      , [w,j] = T.useState(!1)
      , [Q,B] = T.useState( () => new Date)
      , R = T.useRef([])
      , G = (te, ue) => R.current.push(window.setTimeout(te, ue * 1e3));
    T.useEffect( () => () => R.current.forEach(clearTimeout), []),
    T.useEffect( () => {
        if (u !== "plaque")
            return;
        const te = setInterval( () => B(new Date), 1e3);
        return () => clearInterval(te)
    }
    , [u]);
    const U = T.useCallback( (te, ue=.5) => {
        re.bell(r2[te], ue),
        y(te),
        G( () => y(ge => ge === te ? -1 : ge), .26)
    }
    , [])
      , se = T.useCallback( (te, ue, ge=.5) => {
        let I = ge;
        for (const [O,$] of te)
            G( () => U(O, .45), I),
            I += $ * A2;
        G(ue, I + .2)
    }
    , [U])
      , N = T.useCallback( (te, ue=.6) => {
        A("listen"),
        k(M("bt.listen")),
        d(0),
        se(za[te].notes, () => {
            A("turn"),
            k(M("bt.turn"))
        }
        , ue)
    }
    , [se]);
    T.useEffect( () => N(0, .9), []);
    const K = te => {
        if (u !== "turn") {
            U(te, .35);
            return
        }
        U(te, .55),
        St(8);
        const ue = za[o].notes[f][0];
        if (te !== ue) {
            E($ => $ + 1),
            k(M("bt.oops")),
            re.sfx("error", .25),
            A("listen"),
            G( () => N(o, .3), .9);
            return
        }
        const ge = f + 1;
        if (d(ge),
        ge < za[o].notes.length)
            return;
        const I = _s("bt.good")
          , O = Array.isArray(I) ? I : [String(I)];
        k(O[(o + b) % O.length]),
        A("good"),
        re.sfx("chime2", .5, 1.2),
        St([15, 40, 15]),
        E(0),
        o + 1 < za.length ? G( () => (c(o + 1),
        N(o + 1)), 1.4) : G( () => {
            A("song"),
            k(M("bt.song")),
            se(za.flatMap($ => $.notes), () => A($ => $ === "song" ? "ring" : $), .6)
        }
        , 1.3)
    }
      , [ie,Y] = T.useState(!1)
      , Z = () => {
        if (u === "plaque")
            return s();
        ie || (Y(!0),
        i(),
        re.towerBell(.85),
        re.towerBell(.5, 2.1),
        j(!0),
        St([30, 80, 30, 80, 30]),
        G( () => (j(!1),
        A("plaque")), 1.3))
    }
    ;
    T.useEffect( () => {
        if (Ga) {
            if (u === "turn") {
                const te = setTimeout( () => K(za[o].notes[f][0]), 180);
                return () => clearTimeout(te)
            }
            if (u === "song") {
                const te = setTimeout( () => A("ring"), 600);
                return () => clearTimeout(te)
            }
            if (u === "ring" && !ie || u === "plaque") {
                const te = setTimeout(Z, u === "plaque" ? 1500 : 500);
                return () => clearTimeout(te)
            }
        }
    }
    , [u, o, f, ie]);
    const oe = u === "turn" && (b >= 2 || o === 0 && f === 0) ? za[o].notes[f][0] : -1
      , X = l.since ? Qv(l.since, Q) : null
      , ne = l.language === "en" ? "en-US" : "id-ID";
    let ce = null
      , z = "";
    if (u === "plaque")
        if (X) {
            const te = [X.years ? wr(X.years, "bt.u.year", "bt.u.years") : "", X.months ? wr(X.months, "bt.u.month", "bt.u.months") : "", wr(X.days, "bt.u.day", "bt.u.days")].filter(Boolean);
            ce = m.jsxs(m.Fragment, {
                children: [m.jsx("b", {
                    className: "bt-plaque-main",
                    children: te.join(" · ")
                }), m.jsxs("span", {
                    className: "bt-plaque-sub",
                    children: [m.jsxs("span", {
                        className: "bt-clock",
                        children: [SA(X.hours), ":", SA(X.minutes), ":", SA(X.seconds)]
                    }), " ", M("bt.plaque.counting")]
                })]
            });
            const ue = h2(l.since, X.totalDays);
            z = M("bt.fact.next", {
                m: ue.m.toLocaleString(ne),
                tanggal: Ui(ue.date, l.language)
            })
        } else
            ce = m.jsxs(m.Fragment, {
                children: [m.jsx("b", {
                    className: "bt-plaque-main",
                    children: wr(xv(Q), "bt.u.day", "bt.u.days")
                }), m.jsx("span", {
                    className: "bt-plaque-sub",
                    children: M("bt.year.days", {
                        tahun: Q.getFullYear()
                    })
                })]
            }),
            z = M("bt.year.fact2", {
                d: Math.max(0, Gr(so(Q), {
                    y: Q.getFullYear() + 1,
                    m: 1,
                    d: 1
                }))
            });
    const W = u === "listen" || u === "song" ? "santa-ring" : u === "turn" ? "santa-listen" : "santa-clap";
    return m.jsxs("div", {
        className: `bt bt-game is-${u}`,
        children: [u !== "plaque" && m.jsx(m.Fragment, {
            children: m.jsxs("div", {
                className: "bt-lines",
                role: "progressbar",
                "aria-valuemin": 0,
                "aria-valuemax": za.length,
                "aria-valuenow": o + (u === "good" || u === "song" || u === "ring" ? 1 : 0),
                children: [za.map( (te, ue) => m.jsx("span", {
                    className: `bt-pip ${ue < o || ue === o && (u === "good" || u === "song" || u === "ring") ? "on" : ""} ${ue === o ? "cur" : ""}`,
                    children: m.jsx(pa, {
                        name: "bell",
                        small: !0
                    })
                }, ue)), m.jsx("span", {
                    className: "bt-round",
                    children: M("bt.round", {
                        i: Math.min(o + 1, za.length),
                        n: za.length
                    })
                })]
            })
        }), u === "plaque" && m.jsxs("div", {
            className: "bt-hero",
            "aria-hidden": "true",
            children: [m.jsx(De, {
                name: "tower-bell",
                className: "bt-tower",
                native: "px-lo"
            }), m.jsx(De, {
                name: "santa-clap",
                native: "px-lo"
            })]
        }), m.jsxs("div", {
            className: `bt-scene ${w ? "shake" : ""}`,
            hidden: u === "plaque",
            children: [m.jsx(De, {
                name: "belfry",
                className: "bt-belfry",
                native: "btpx"
            }), m.jsx(De, {
                name: W,
                className: `bt-santa ${u === "good" ? "yay" : ""}`,
                native: "btpx"
            }, W), m.jsx(De, {
                name: "belfry",
                className: "bt-belfry bt-front",
                native: "btpx"
            }), m.jsx("div", {
                className: "bt-bells",
                children: c2.map( (te, ue) => m.jsxs("button", {
                    type: "button",
                    className: `bt-bell ${g === ue ? "ring" : ""} ${oe === ue ? "hint" : ""}`,
                    onPointerDown: ge => {
                        ge.preventDefault(),
                        K(ue)
                    }
                    ,
                    onKeyDown: ge => (ge.key === "Enter" || ge.key === " ") && (ge.preventDefault(),
                    K(ue)),
                    "aria-label": `${te.toUpperCase()}`,
                    children: [m.jsx(De, {
                        name: g === ue ? `bell-${te}-ring` : `bell-${te}`,
                        native: "btpx"
                    }), g === ue && m.jsx("span", {
                        className: "bt-note",
                        "aria-hidden": "true",
                        children: m.jsx(pa, {
                            name: "music",
                            small: !0
                        })
                    })]
                }, te))
            })]
        }), u !== "plaque" ? m.jsxs("div", {
            className: "bt-status",
            "aria-live": "polite",
            children: [m.jsx("p", {
                className: "bt-msg",
                children: u === "turn" && oe >= 0 && b >= 2 ? M("bt.hint") : C
            }), m.jsxs("p", {
                className: "bt-words",
                children: ["♪ ", u === "song" || u === "ring" ? "Jingle bells, jingle bells, jingle all the way…" : za[o].words, " ♪"]
            }), u === "turn" && m.jsx("button", {
                type: "button",
                className: "bt-again",
                onClick: () => N(o, .2),
                children: M("bt.replay")
            }), u === "ring" && m.jsx(Xe, {
                onClick: Z,
                children: M("bt.ringBig")
            })]
        }) : m.jsxs("div", {
            className: "bt-reveal",
            children: [!l.since && m.jsx("p", {
                className: "kicker",
                children: M("bt.year.title")
            }), m.jsx("h3", {
                className: "st-title",
                children: l.since ? M("bt.plaque.title") : M("bt.year.title")
            }), l.since && m.jsx("p", {
                className: "bt-since",
                children: M("bt.since", {
                    tanggal: Ui(l.since, l.language)
                })
            }), m.jsx("div", {
                className: "bt-plaque",
                children: ce
            }), m.jsx("p", {
                className: "bt-fact",
                children: z
            }), m.jsx("p", {
                className: "bt-rung",
                children: M("bt.rung")
            }), m.jsx(Xe, {
                onClick: Z,
                children: M("bt.done")
            })]
        })]
    })
}
function g2(l) {
    const i = l.slice();
    for (let s = i.length - 1; s > 0; s--) {
        const o = Math.floor(Math.random() * (s + 1));
        [i[s],i[o]] = [i[o], i[s]]
    }
    return i
}
function cp(l) {
    const i = l.memoryPhotos.map(o => ({
        pid: o,
        src: Li(o)
    }));
    for (let o = 1; i.length < 6; o++)
        i.push({
            pid: `ice-face-${o}`,
            src: en(`ice-face-${o}`)
        });
    const s = [];
    return i.slice(0, 6).forEach(o => {
        for (let c = 0; c < 2; c++)
            s.push({
                key: 0,
                ...o
            })
    }
    ),
    g2(s).map( (o, c) => ({
        ...o,
        key: c
    }))
}
function d2({card: l, up: i, matched: s, flash: o, index: c, onTap: u}) {
    const [A,f] = T.useState(i)
      , [d,g] = T.useState(0)
      , [y,b] = T.useState(!0)
      , E = T.useRef(!0);
    return T.useEffect( () => {
        if (E.current) {
            E.current = !1;
            return
        }
        if (jr)
            return f(i);
        g(90);
        const C = window.setTimeout( () => {
            f(i),
            g(0)
        }
        , 150);
        return () => clearTimeout(C)
    }
    , [i]),
    m.jsxs("button", {
        type: "button",
        className: `mg-card ip-card${s ? " is-matched" : ""}${o ? " is-flash" : ""}`,
        style: {
            "--i": c
        },
        "aria-label": M(A ? "ip.card" : "ip.cardBack"),
        onClick: u,
        children: [m.jsx("span", {
            className: "mg-turn",
            style: {
                transform: `rotateY(${d}deg)`
            },
            children: A ? m.jsx("span", {
                className: "mg-front ip-front",
                children: m.jsx("span", {
                    className: "mg-photo",
                    children: m.jsx("img", {
                        src: l.src,
                        alt: "",
                        draggable: !1
                    })
                })
            }) : m.jsx("span", {
                className: "mg-back ip-back",
                children: y ? m.jsx("img", {
                    className: "mg-back-img",
                    src: en("ice-back"),
                    alt: "",
                    draggable: !1,
                    onError: () => b(!1)
                }) : m.jsx("span", {
                    className: "ip-flake",
                    "aria-hidden": "true",
                    children: "❄"
                })
            })
        }), o && m.jsx("span", {
            className: "mg-spark",
            "aria-hidden": "true"
        })]
    })
}
function m2({gift: l, onWin: i}) {
    const [s,o] = T.useState( () => cp(l))
      , [c,u] = T.useState(0)
      , A = T.useRef({
        open: [],
        lock: !1,
        matched: new Set,
        moves: 0,
        flash: []
    })
      , [,f] = T.useReducer(Q => Q + 1, 0)
      , [d,g] = T.useState(!1)
      , y = T.useRef([])
      , b = (Q, B) => void y.current.push(window.setTimeout(Q, B));
    T.useEffect( () => () => y.current.forEach(clearTimeout), []);
    const E = s.length / 2
      , C = A.current
      , k = C.moves <= Math.round(E * 1.5) ? 3 : C.moves <= Math.round(E * 2.17) ? 2 : 1
      , w = Q => {
        const B = A.current;
        if (d || B.lock || B.matched.has(Q) || B.open.includes(Q) || (B.open.push(Q),
        re.sfx("cloth1", .5),
        f(),
        B.open.length < 2))
            return;
        B.moves++,
        B.lock = !0;
        const [R,G] = B.open;
        s[R].pid === s[G].pid ? b( () => {
            B.matched.add(R),
            B.matched.add(G),
            B.open = [],
            B.lock = !1,
            B.flash = [R, G],
            re.sfx("chime", .7),
            St(25),
            f(),
            b( () => {
                B.flash = [],
                f()
            }
            , 900),
            B.matched.size === s.length && b( () => {
                g(!0),
                re.sfx("confirm", .8),
                St([30, 60, 30])
            }
            , 750)
        }
        , 420) : b( () => {
            B.open = [],
            B.lock = !1,
            re.sfx("pluck", .5),
            f()
        }
        , 900)
    }
    ;
    T.useEffect( () => {
        if (!Ga || d)
            return;
        const Q = window.setInterval( () => {
            const B = A.current;
            if (B.lock || B.open.length)
                return;
            const R = s.findIndex( (U, se) => !B.matched.has(se));
            if (R < 0)
                return;
            const G = s.findIndex( (U, se) => se !== R && !B.matched.has(se) && U.pid === s[R].pid);
            w(R),
            G >= 0 && b( () => w(G), 120)
        }
        , 350);
        return () => clearInterval(Q)
    }
    );
    const j = () => {
        y.current.forEach(clearTimeout),
        y.current = [],
        A.current = {
            open: [],
            lock: !1,
            matched: new Set,
            moves: 0,
            flash: []
        },
        g(!1),
        o(cp(l)),
        u(Q => Q + 1),
        re.sfx("cloth2", .6)
    }
    ;
    return m.jsxs("div", {
        className: `mg-wrap ip-wrap${d ? " is-won" : ""}`,
        children: [m.jsxs("div", {
            className: "mg-hud",
            "aria-live": "polite",
            children: [m.jsxs("span", {
                className: "mg-chip",
                children: [M("ip.pairs"), " ", m.jsx("b", {
                    children: C.matched.size / 2
                }), "/", E]
            }), m.jsxs("span", {
                className: "mg-chip",
                children: [M("ip.moves"), " ", m.jsx("b", {
                    children: C.moves
                })]
            })]
        }), !d && m.jsx("p", {
            className: "mg-hint",
            children: C.moves === 0 ? M("ip.hint") : M("ip.hintMatch")
        }), m.jsx("div", {
            className: `mg-grid mg-n${s.length}`,
            children: s.map( (Q, B) => m.jsx(d2, {
                card: Q,
                index: B,
                up: C.matched.has(B) || C.open.includes(B),
                matched: C.matched.has(B),
                flash: C.flash.includes(B),
                onTap: () => w(B)
            }, `${c}-${Q.key}`))
        }), d && m.jsxs("div", {
            className: "mg-win",
            role: "status",
            children: [m.jsx("div", {
                className: "mg-stars",
                "aria-label": `${k} / 3`,
                children: [1, 2, 3].map(Q => m.jsx("span", {
                    className: Q <= k ? "on" : "",
                    style: {
                        "--n": Q
                    },
                    children: "★"
                }, Q))
            }), m.jsx("h3", {
                className: "mg-win-title",
                children: M("ip.win.title")
            }), m.jsxs("p", {
                className: "mg-win-sub",
                children: [M("ip.win.moves", {
                    n: C.moves
                }), " ", M(`ip.win.${k}`)]
            }), m.jsxs("div", {
                className: "mg-actions",
                children: [m.jsx(Xe, {
                    kind: "primary",
                    sfx: "confirm2",
                    onClick: () => i(k),
                    children: M("ip.claim")
                }), m.jsx(Xe, {
                    kind: "secondary",
                    onClick: j,
                    children: M("ip.again")
                })]
            })]
        })]
    })
}
function p2(l) {
    const i = l.quizIsDefault ? _s("ot.tier.trivia") : _s("ot.tier");
    return (typeof i == "string" ? [i] : [...i ?? []]).map(o => o.split("|"))
}
function b2({gift: l, bonus: i, onLit: s, onDone: o}) {
    const c = l.quiz
      , [u,A] = T.useState(0)
      , [f,d] = T.useState([])
      , [g,y] = T.useState(!1)
      , [b,E] = T.useState(0)
      , [C,k] = T.useState(!1)
      , w = c[u]
      , j = T.useMemo( () => {
        if (!w)
            return [];
        const N = w.options.map( (K, ie) => ie);
        for (let K = N.length - 1; K > 0; K--) {
            const ie = Math.floor(Math.random() * (K + 1));
            [N[K],N[ie]] = [N[ie], N[K]]
        }
        return N
    }
    , [w]);
    T.useEffect( () => s(0), [s]);
    const Q = N => {
        g || f.includes(N) || (N === w.answer ? (y(!0),
        f.length || E(K => K + 1),
        re.sfx("confirm", .8),
        setTimeout( () => re.sfx("chime", .55, 1.25), 140),
        St(25),
        s(Math.round((u + 1) / c.length * 10))) : (d(K => [...K, N]),
        re.sfx("error", .5),
        St([30, 40, 30])))
    }
      , B = () => {
        if (re.sfx("ui-select", .5),
        u + 1 >= c.length) {
            k(!0),
            re.sfx("chime2", .8);
            return
        }
        A(u + 1),
        d([]),
        y(!1)
    }
    ;
    T.useEffect( () => {
        if (!Ga || C || !w)
            return;
        const N = setTimeout( () => g ? B() : Q(w.answer), 450);
        return () => clearTimeout(N)
    }
    );
    const R = u + (g ? 1 : 0)
      , G = C ? 4 : Math.round(R / Math.max(1, c.length) * 4)
      , U = m.jsx("div", {
        className: "ot-team",
        "aria-hidden": "true",
        children: [0, 1, 2, 3].map(N => m.jsx("span", {
            className: `ot-head ${N < G ? "on" : ""} ${N % 2 ? "flip" : ""}`,
            children: m.jsx(De, {
                name: N < G ? "reindeer-head-on" : "reindeer-head",
                native: "px-lo"
            })
        }, N))
    });
    if (C) {
        const N = b / c.length
          , K = p2(l)
          , ie = N >= 1 ? 0 : N >= .7 ? 1 : N >= .4 ? 2 : 3
          , [Y,Z] = K[Math.min(ie, K.length - 1)] ?? ["", ""];
        return m.jsxs("div", {
            className: "ot ot-end",
            children: [U, m.jsxs("div", {
                className: "ot-finale",
                "aria-hidden": "true",
                children: [m.jsx(De, {
                    name: "reindeer-prance",
                    className: "ot-prance",
                    native: "px-lo"
                }), m.jsx(De, {
                    name: "hay",
                    className: "ot-hay",
                    native: "px-lo"
                })]
            }), m.jsx("p", {
                className: "kicker",
                children: M("ot.end.kicker")
            }), m.jsxs("div", {
                className: "ot-score",
                children: [m.jsx("b", {
                    children: b
                }), " / ", c.length]
            }), m.jsx("p", {
                className: "ot-tier",
                children: M("ot.end.level", {
                    tingkat: Y
                })
            }), m.jsx("p", {
                className: "st-text",
                children: Z
            }), i && b < c.length && m.jsx("p", {
                className: "ot-bonus",
                children: M("ot.bonus")
            }), m.jsx(Xe, {
                onClick: () => o(b, c.length),
                children: M("ot.done")
            })]
        })
    }
    const se = g ? Ve(w.right) || M("ot.right") : f.length ? Ve(w.wrong) || M("ot.wrong") : "";
    return m.jsxs("div", {
        className: "ot",
        children: [U, m.jsxs("div", {
            className: "ot-card",
            children: [m.jsx(De, {
                name: g ? "reindeer-harness" : "reindeer-stand",
                className: `st-hero ot-deer ${g ? "yay" : ""} ${u % 2 ? "flip" : ""}`,
                native: "px-lo"
            }, g ? "y" : "n"), m.jsx("p", {
                className: "kicker",
                children: M("ot.count", {
                    i: u + 1,
                    n: c.length
                })
            }), m.jsx("h3", {
                className: "ot-q",
                children: Ve(w.q)
            }), m.jsx("div", {
                className: "ot-options",
                children: j.map(N => m.jsxs("button", {
                    type: "button",
                    className: `ot-opt ${g && N === w.answer ? "right" : ""} ${f.includes(N) ? "wrong" : ""}`,
                    disabled: g || f.includes(N),
                    onClick: () => Q(N),
                    children: [m.jsx("span", {
                        className: "ot-mark",
                        "aria-hidden": "true",
                        children: g && N === w.answer ? "✓" : f.includes(N) ? "×" : ""
                    }), Ve(w.options[N])]
                }, N))
            }), m.jsx("p", {
                className: `ot-feedback ${g ? "ok" : f.length ? "bad" : ""}`,
                "aria-live": "polite",
                children: se || " "
            }), g && m.jsx(Xe, {
                onClick: B,
                children: u + 1 >= c.length ? M("ot.result") : M("ot.next")
            })]
        }, u)]
    })
}
function y2({date: l, lang: i}) {
    const s = M("po.postmark")
      , o = l ? Ui(l, i).split(" ") : [];
    return m.jsxs("svg", {
        className: "po-postmark",
        viewBox: "0 0 200 110",
        "aria-hidden": "true",
        children: [m.jsx("defs", {
            children: m.jsx("path", {
                id: "pm-arc",
                d: "M 55 55 m -39 0 a 39 39 0 1 1 78 0 a 39 39 0 1 1 -78 0"
            })
        }), [38, 50, 62, 74].map(c => m.jsx("path", {
            d: `M 102 ${c} q 12 -7 24 0 t 24 0 t 24 0 t 24 0`,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2.6",
            strokeLinecap: "round"
        }, c)), m.jsx("circle", {
            cx: "55",
            cy: "55",
            r: "50",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "3"
        }), m.jsx("circle", {
            cx: "55",
            cy: "55",
            r: "29",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8"
        }), m.jsx("text", {
            fontSize: "10",
            fontWeight: "800",
            letterSpacing: "1.6",
            fill: "currentColor",
            children: m.jsxs("textPath", {
                href: "#pm-arc",
                startOffset: "3%",
                children: [s, " ★ ", s, " ★"]
            })
        }), m.jsx("text", {
            x: "55",
            y: "53",
            textAnchor: "middle",
            fontSize: "10.5",
            fontWeight: "800",
            fill: "currentColor",
            children: o.slice(0, 2).join(" ")
        }), m.jsx("text", {
            x: "55",
            y: "67",
            textAnchor: "middle",
            fontSize: "12",
            fontWeight: "800",
            fill: "currentColor",
            children: o[2] ?? ""
        })]
    })
}
const Wb = (l, i) => l < i * .92 ? "tall" : l > i * 1.08 ? "wide" : "square";
function v2({gift: l, a: i, i: s, n: o, shape: c, onShape: u, onZoom: A}) {
    const [f,d] = T.useState(!0)
      , g = [-1.4, 1.1, -.7, 1.5][s % 4]
      , y = !!i.photo && f;
    return m.jsxs("article", {
        className: "po-card",
        children: [m.jsx("figure", {
            className: `po-front ${y ? c ?? "wide" : "wide"}`,
            style: {
                "--tilt": `${g}deg`
            },
            children: y ? m.jsx("button", {
                type: "button",
                className: "po-photo",
                onClick: () => A(i.photo),
                "aria-label": M("po.zoom"),
                children: m.jsx("img", {
                    src: Li(i.photo),
                    alt: "",
                    draggable: !1,
                    onLoad: b => b.currentTarget.naturalHeight && u(i.photo, Wb(b.currentTarget.naturalWidth, b.currentTarget.naturalHeight)),
                    onError: b => b.target.src !== i.photo ? b.target.src = i.photo : d(!1)
                })
            }) : m.jsx("div", {
                className: "po-photo po-photo-empty",
                "aria-hidden": "true",
                children: m.jsx("span", {
                    children: "❄"
                })
            })
        }), m.jsxs("div", {
            className: "po-back",
            children: [m.jsxs("div", {
                className: "po-postage",
                "aria-hidden": "true",
                children: [m.jsx("span", {
                    className: "po-stamp",
                    children: y ? m.jsx("img", {
                        src: Li(i.photo),
                        alt: "",
                        draggable: !1
                    }) : m.jsx("i", {
                        children: "❄"
                    })
                }), m.jsx(y2, {
                    date: i.date,
                    lang: l.language
                })]
            }), m.jsxs("div", {
                className: "po-meta",
                children: [m.jsx("span", {
                    children: M("nav.count", {
                        i: s + 1,
                        n: o
                    })
                }), i.date && m.jsx("span", {
                    children: Ui(i.date, l.language)
                })]
            }), i.title && m.jsx("h3", {
                className: "po-title",
                children: Ve(i.title)
            }), i.place && m.jsx("p", {
                className: "po-place",
                children: Ve(i.place)
            }), i.story && m.jsx("p", {
                className: "po-story",
                children: Ve(i.story)
            }), m.jsxs("p", {
                className: "po-sign",
                children: [M("po.from"), " ", m.jsx("b", {
                    children: Ve(l.senderSign)
                })]
            })]
        })]
    })
}
function E2({gift: l, onDone: i}) {
    const s = l.album
      , o = s.length
      , c = o + 2
      , [u,A] = T.useState(0)
      , [f,d] = T.useState(1)
      , [g,y] = T.useState(null)
      , b = T.useRef(null)
      , [E,C] = T.useState({})
      , k = T.useCallback( (Q, B) => C(R => R[Q] === B ? R : {
        ...R,
        [Q]: B
    }), []);
    T.useEffect( () => {
        let Q = !0;
        for (const B of s) {
            if (!B.photo)
                continue;
            const R = new Image;
            R.onload = () => Q && R.naturalHeight && k(B.photo, Wb(R.naturalWidth, R.naturalHeight)),
            R.src = Li(B.photo)
        }
        return () => {
            Q = !1
        }
    }
    , [s, k]),
    T.useEffect( () => re.sfx("book-open", .6), []);
    const w = T.useCallback(Q => {
        Q < 0 || Q >= c || Q === u || (re.sfx("page", .7, .95 + Math.random() * .1),
        d(Q > u ? 1 : -1),
        A(Q))
    }
    , [u, c]);
    T.useEffect( () => {
        const Q = B => {
            g || (B.key === "ArrowRight" ? w(u + 1) : B.key === "ArrowLeft" && w(u - 1))
        }
        ;
        return window.addEventListener("keydown", Q),
        () => window.removeEventListener("keydown", Q)
    }
    , [w, u, g]),
    T.useEffect( () => {
        if (!Ga)
            return;
        const Q = setTimeout( () => u < c - 1 ? w(u + 1) : i(), 350);
        return () => clearTimeout(Q)
    }
    , [w, u, i, c]);
    let j;
    return u === 0 ? j = m.jsxs("div", {
        className: "po-intro",
        children: [m.jsxs("div", {
            className: "po-copy",
            children: [m.jsx("div", {
                className: "kicker",
                children: M("po.intro.kicker")
            }), m.jsx("h3", {
                className: "st-title",
                children: M("po.intro.title")
            }), m.jsx("p", {
                className: "st-text",
                children: M("po.intro.text", {
                    n: o
                })
            })]
        }), m.jsxs("div", {
            className: "po-scene",
            "aria-hidden": "true",
            children: [m.jsx(De, {
                name: "mail-sack",
                className: "po-sack",
                native: !0
            }), m.jsx("div", {
                className: "po-fan",
                children: s.slice(0, 4).map( (Q, B, R) => m.jsx("span", {
                    className: "po-fan-card",
                    style: {
                        "--i": B - (R.length - 1) / 2
                    },
                    children: Q.photo ? m.jsx("img", {
                        src: Li(Q.photo),
                        alt: ""
                    }) : m.jsx("i", {
                        children: "❄"
                    })
                }, B))
            }), m.jsx(De, {
                name: "mail-bundle",
                className: "po-bundle",
                native: !0
            })]
        }), m.jsx("div", {
            className: "po-cta",
            children: m.jsx(Xe, {
                onClick: () => w(1),
                short: M("po.intro.openShort"),
                children: M("po.intro.open")
            })
        })]
    }) : u <= o ? j = m.jsx(v2, {
        gift: l,
        a: s[u - 1],
        i: u - 1,
        n: o,
        shape: E[s[u - 1].photo],
        onShape: k,
        onZoom: y
    }) : j = m.jsxs("div", {
        className: "po-intro po-end",
        children: [m.jsx(De, {
            name: "mail-bundle",
            className: "po-end-art",
            native: !0
        }), m.jsx("div", {
            className: "kicker",
            children: M("po.end.kicker")
        }), m.jsx("h3", {
            className: "st-title",
            children: M("po.end.title")
        }), m.jsx("p", {
            className: "st-text",
            children: M("po.end.text")
        }), m.jsx(Xe, {
            onClick: i,
            children: M("po.done")
        })]
    }),
    m.jsxs("div", {
        className: "po",
        onPointerDown: Q => b.current = Q.clientX,
        onPointerUp: Q => {
            if (b.current == null)
                return;
            const B = Q.clientX - b.current;
            b.current = null,
            Math.abs(B) > 56 && w(u + (B < 0 ? 1 : -1))
        }
        ,
        children: [m.jsx("div", {
            className: `po-stage ${jr ? "" : f > 0 ? "in-r" : "in-l"}`,
            children: j
        }, u), m.jsxs("nav", {
            className: "st-nav",
            "aria-label": M("station.postOffice.feature"),
            children: [m.jsx("button", {
                type: "button",
                className: "ibtn on-paper st-arrow",
                onClick: () => w(u - 1),
                disabled: u === 0,
                "aria-label": M("nav.prev"),
                title: M("nav.prev"),
                children: m.jsx(Os, {
                    name: "back"
                })
            }), m.jsx("div", {
                className: "st-dots",
                "aria-hidden": "true",
                children: Array.from({
                    length: c
                }, (Q, B) => m.jsx("i", {
                    className: B === u ? "on" : B < u ? "seen" : ""
                }, B))
            }), m.jsx("button", {
                type: "button",
                className: "ibtn on-paper st-arrow",
                onClick: () => w(u + 1),
                disabled: u === c - 1,
                "aria-label": M("nav.next"),
                title: M("nav.next"),
                children: m.jsx(Os, {
                    name: "next"
                })
            })]
        }), u > 0 && u < c - 1 && m.jsx("button", {
            type: "button",
            className: "st-skip",
            onClick: () => w(c - 1),
            children: M("nav.skip")
        }), g && m.jsx(Yp, {
            src: g,
            onClose: () => y(null)
        })]
    })
}
const zr = 25
  , JA = {
    heart: 1,
    gold: 3,
    gift: 2,
    clover: 0,
    cloud: 0,
    worm: 0
}
  , rh = l => l === "cloud" || l === "worm"
  , ql = 5.6
  , ch = l => l.h - 13;
function Qs(l) {
    let i = l.seed = l.seed + 1831565813 | 0;
    return i = Math.imul(i ^ i >>> 15, i | 1),
    i ^= i + Math.imul(i ^ i >>> 7, i | 61),
    ((i ^ i >>> 14) >>> 0) / 4294967296
}
function C2(l, i, s, o) {
    return {
        w: i,
        h: s,
        t: 0,
        dur: o ? 45 : 40,
        relaxed: o,
        score: 0,
        lives: 3,
        items: [],
        bursts: [],
        bx: i / 2,
        bw: 25,
        spawnT: .6,
        nextId: 1,
        seed: l | 0 || 1,
        over: null,
        why: "",
        shake: 0,
        events: []
    }
}
function B2(l) {
    const i = Math.min(1, l.t / l.dur)
      , s = l.relaxed ? 0 : .17 + i * .13
      , o = Qs(l);
    let c;
    if (o < s)
        c = Qs(l) < .55 ? "cloud" : "worm";
    else {
        const f = Qs(l);
        c = f < .62 ? "heart" : f < .84 ? "gift" : f < .96 ? "gold" : l.lives < 3 ? "clover" : "heart"
    }
    const u = l.relaxed ? 3.7 - i * .6 : 3.1 - i * 1.15
      , A = ql + 2;
    l.items.push({
        id: l.nextId++,
        kind: c,
        x: A + Qs(l) * (l.w - A * 2),
        y: -ql,
        vy: (l.h + ql * 2) / u,
        sway: .6 + Qs(l) * 1.2,
        phase: Qs(l) * 6.28,
        r: c === "cloud" ? ql * 1.15 : ql
    }),
    l.spawnT = l.relaxed ? .78 - i * .22 : .72 - i * .32
}
function k2(l, i, s) {
    if (l.over)
        return;
    i = Math.min(.05, Math.max(0, i)),
    l.t += i,
    l.shake = Math.max(0, l.shake - i);
    const o = l.bw / 2;
    for (s.x != null && (l.bx += (s.x - l.bx) * (1 - Math.exp(-18 * i))),
    s.dir && (l.bx += s.dir * l.w * 1.15 * i),
    l.bx = Math.max(o, Math.min(l.w - o, l.bx)),
    l.spawnT -= i; l.spawnT <= 0 && l.t < l.dur - .8; )
        B2(l);
    const c = ch(l)
      , u = [];
    for (const A of l.items) {
        const f = A.y + A.r * .3;
        A.y += A.vy * i,
        A.x += Math.cos(l.t * 2.2 + A.phase) * A.sway * i * 2.2,
        A.x = Math.max(A.r, Math.min(l.w - A.r, A.x));
        const d = A.y + A.r * .3;
        if (f < c && d >= c && Math.abs(A.x - l.bx) <= o + A.r * .35) {
            rh(A.kind) ? (l.lives--,
            l.shake = .45,
            l.events.push({
                type: "bad",
                kind: A.kind
            }),
            l.bursts.push({
                x: A.x,
                y: c,
                age: 0,
                good: !1,
                text: "-1 ♥"
            })) : A.kind === "clover" ? (l.lives < 3 ? l.lives++ : l.score += 1,
            l.events.push({
                type: "clover",
                kind: A.kind
            }),
            l.bursts.push({
                x: A.x,
                y: c,
                age: 0,
                good: !0,
                text: "+♥"
            })) : (l.score += JA[A.kind],
            l.events.push({
                type: "good",
                kind: A.kind
            }),
            l.bursts.push({
                x: A.x,
                y: c,
                age: 0,
                good: !0,
                text: "+" + JA[A.kind]
            }));
            continue
        }
        A.y - A.r > l.h || u.push(A)
    }
    l.items = u;
    for (const A of l.bursts)
        A.age += i;
    l.bursts = l.bursts.filter(A => A.age < .7),
    l.score >= zr ? (l.over = "win",
    l.events.push({
        type: "win"
    })) : l.lives <= 0 ? (l.over = "lose",
    l.why = "lives",
    l.events.push({
        type: "lose"
    })) : l.t >= l.dur && (l.over = "lose",
    l.why = "time",
    l.events.push({
        type: "lose"
    }))
}
function I2(l) {
    const i = ch(l)
      , s = l.bw / 2;
    let o = l.bx
      , c = -1 / 0;
    for (let u = s; u <= l.w - s + .01; u += 1.5) {
        let A = -.004 * Math.abs(u - l.bx);
        for (const f of l.items) {
            if (f.y + f.r * .3 > i)
                continue;
            const d = (i - f.y - f.r * .3) / f.vy
              , g = Math.abs(u - f.x);
            if (rh(f.kind))
                g <= s + f.r + 2.5 && d < 1.1 && (A -= 60 / (.15 + d));
            else if (g <= s - 1.5) {
                const y = f.kind === "clover" ? l.lives < 3 ? 2.5 : 1 : JA[f.kind];
                A += y / (.25 + d)
            }
        }
        A > c && (c = A,
        o = u)
    }
    return o
}
const VA = {
    heart: "ws-gift-red",
    gold: "ws-star",
    gift: "ws-gift-green",
    clover: "ws-cane",
    cloud: "ws-coal",
    worm: "ws-snowball",
    basket: "ws-sack",
    burst: "ws-burst"
};
function up(l, i) {
    l.beginPath(),
    l.moveTo(0, i * .85),
    l.bezierCurveTo(-i * .2, i * .65, -i * 1.05, i * .2, -i * 1, -i * .3),
    l.bezierCurveTo(-i * .95, -i * .85, -i * .3, -i * 1, 0, -i * .5),
    l.bezierCurveTo(i * .3, -i * 1, i * .95, -i * .85, i * 1, -i * .3),
    l.bezierCurveTo(i * 1.05, i * .2, i * .2, i * .65, 0, i * .85),
    l.closePath()
}
function Pb(l, i, s, o, c, u) {
    l.beginPath(),
    typeof l.roundRect == "function" ? l.roundRect(i, s, o, c, u) : l.rect(i, s, o, c)
}
function w2(l, i, s) {
    if (l.lineWidth = s * .09,
    l.lineJoin = "round",
    i === "heart" || i === "gold") {
        if (up(l, s),
        i === "gold") {
            const o = l.createLinearGradient(-s, -s, s, s);
            o.addColorStop(0, "#f6e7c2"),
            o.addColorStop(.5, "#c8a46a"),
            o.addColorStop(1, "#9c7a3f"),
            l.fillStyle = o,
            l.strokeStyle = "#7d6031"
        } else
            l.fillStyle = "#d8a7a1",
            l.strokeStyle = "#a8706a";
        l.fill(),
        l.stroke(),
        l.fillStyle = "rgba(255,255,255,.55)",
        l.beginPath(),
        l.ellipse(-s * .45, -s * .35, s * .18, s * .11, -.6, 0, Math.PI * 2),
        l.fill()
    } else if (i === "gift")
        l.fillStyle = "#8fa77e",
        l.strokeStyle = "#4d6443",
        Pb(l, -s * .8, -s * .55, s * 1.6, s * 1.35, s * .15),
        l.fill(),
        l.stroke(),
        l.fillStyle = "#d6b676",
        l.fillRect(-s * .14, -s * .55, s * .28, s * 1.35),
        l.fillRect(-s * .8, -s * .05, s * 1.6, s * .26),
        l.beginPath(),
        l.ellipse(-s * .3, -s * .7, s * .3, s * .18, -.4, 0, Math.PI * 2),
        l.ellipse(s * .3, -s * .7, s * .3, s * .18, .4, 0, Math.PI * 2),
        l.fill();
    else if (i === "clover") {
        l.fillStyle = "#7a9a62",
        l.strokeStyle = "#4d6443";
        for (let o = 0; o < 4; o++)
            l.save(),
            l.rotate(o * Math.PI / 2 + Math.PI / 4),
            l.translate(0, -s * .45),
            up(l, s * .42),
            l.fill(),
            l.stroke(),
            l.restore();
        l.fillStyle = "#e9d3a0",
        l.beginPath(),
        l.arc(0, 0, s * .14, 0, Math.PI * 2),
        l.fill()
    } else if (i === "cloud") {
        l.fillStyle = "#9aa4b2",
        l.strokeStyle = "#66707e",
        l.beginPath(),
        l.arc(-s * .45, 0, s * .45, 0, Math.PI * 2),
        l.arc(s * .05, -s * .25, s * .55, 0, Math.PI * 2),
        l.arc(s * .5, s * .05, s * .42, 0, Math.PI * 2),
        l.fill(),
        l.fillStyle = "#7fa3c4";
        for (const o of [-.4, 0, .4])
            l.beginPath(),
            l.ellipse(s * o, s * .75, s * .08, s * .15, 0, 0, Math.PI * 2),
            l.fill();
        l.fillStyle = "#3a3328",
        l.beginPath(),
        l.arc(-s * .2, -s * .1, s * .07, 0, Math.PI * 2),
        l.arc(s * .25, -s * .1, s * .07, 0, Math.PI * 2),
        l.fill(),
        l.strokeStyle = "#3a3328",
        l.lineWidth = s * .07,
        l.beginPath(),
        l.arc(s * .03, s * .22, s * .16, Math.PI * 1.15, Math.PI * 1.85),
        l.stroke()
    } else if (i === "worm") {
        for (let o = 3; o >= 0; o--)
            l.fillStyle = o === 0 ? "#9cc26a" : o % 2 ? "#86b05a" : "#93bb63",
            l.strokeStyle = "#557a35",
            l.beginPath(),
            l.arc(-s * .75 + o * s * .5, Math.sin(o * 1.3) * s * .12, s * (o === 3 ? .42 : .34), 0, Math.PI * 2),
            l.fill(),
            l.stroke();
        l.fillStyle = "#ffffff",
        l.beginPath(),
        l.arc(s * .82, -s * .12, s * .12, 0, Math.PI * 2),
        l.arc(s * .6, -s * .14, s * .12, 0, Math.PI * 2),
        l.fill(),
        l.fillStyle = "#2b2a26",
        l.beginPath(),
        l.arc(s * .84, -s * .1, s * .06, 0, Math.PI * 2),
        l.arc(s * .62, -s * .12, s * .06, 0, Math.PI * 2),
        l.fill()
    }
}
function M2(l, i, s) {
    l.fillStyle = "#a57e55",
    l.strokeStyle = "#6e4f31",
    l.lineWidth = s * .05,
    l.beginPath(),
    l.moveTo(-i / 2, -s / 2),
    l.lineTo(i / 2, -s / 2),
    l.lineTo(i * .38, s / 2),
    l.lineTo(-i * .38, s / 2),
    l.closePath(),
    l.fill(),
    l.stroke(),
    l.save(),
    l.clip(),
    l.strokeStyle = "rgba(110,79,49,.55)",
    l.lineWidth = s * .035;
    for (let o = -s / 2 + s * .2; o < s / 2; o += s * .22)
        l.beginPath(),
        l.moveTo(-i / 2, o),
        l.lineTo(i / 2, o),
        l.stroke();
    for (let o = -i / 2; o < i / 2; o += i * .1)
        l.beginPath(),
        l.moveTo(o, -s / 2),
        l.lineTo(o + i * .04, s / 2),
        l.stroke();
    l.restore(),
    l.fillStyle = "#c9a26f",
    Pb(l, -i / 2 - s * .05, -s / 2 - s * .12, i + s * .1, s * .2, s * .1),
    l.fill(),
    l.fillStyle = "#8fa77e",
    l.beginPath(),
    l.ellipse(-s * .18, -s * .05, s * .2, s * .11, -.5, 0, Math.PI * 2),
    l.ellipse(s * .18, -s * .05, s * .2, s * .11, .5, 0, Math.PI * 2),
    l.fill()
}
function zA(l, i, s) {
    if (!i || !i.complete || !i.naturalWidth)
        return !1;
    const o = l.getTransform()
      , c = Math.hypot(o.a, o.b)
      , u = Math.max(1, Math.round(s * c / Math.max(i.naturalWidth, i.naturalHeight)))
      , A = i.naturalWidth * u
      , f = i.naturalHeight * u;
    return l.save(),
    l.setTransform(1, 0, 0, 1, Math.round(o.e), Math.round(o.f)),
    l.imageSmoothingEnabled = !1,
    l.drawImage(i, -Math.round(A / 2), -Math.round(f / 2), A, f),
    l.restore(),
    !0
}
function Ap(l, i, s, o, c) {
    l.setTransform(1, 0, 0, 1, 0, 0),
    l.clearRect(0, 0, l.canvas.width, l.canvas.height);
    const u = o * c
      , A = i.shake > 0 ? Math.sin(i.t * 70) * i.shake * 1.6 : 0;
    l.setTransform(u, 0, 0, u, A * u, 0);
    const f = ch(i);
    l.fillStyle = "rgba(35,54,43,.18)",
    l.beginPath(),
    l.ellipse(i.bx, i.h - 2.2, i.bw * .48, 1.6, 0, 0, Math.PI * 2),
    l.fill();
    for (const g of i.items)
        l.save(),
        l.translate(g.x, g.y),
        l.rotate(Math.sin(i.t * 2.2 + g.phase) * .18),
        zA(l, s[g.kind], g.r * 2.3) || w2(l, g.kind, g.r),
        l.restore();
    l.save();
    const d = i.bw * .62;
    l.translate(i.bx, f + d * .42),
    zA(l, s.basket, i.bw * 1.25) || M2(l, i.bw, d),
    l.restore();
    for (const g of i.bursts) {
        const y = g.age / .7;
        if (l.save(),
        l.globalAlpha = 1 - y,
        l.translate(g.x, g.y - y * 10),
        g.good && !zA(l, s.burst, 10 + y * 10)) {
            l.strokeStyle = "#e9d3a0",
            l.lineWidth = .8;
            for (let b = 0; b < 8; b++) {
                const E = b / 8 * Math.PI * 2;
                l.beginPath(),
                l.moveTo(Math.cos(E) * (2 + y * 5), Math.sin(E) * (2 + y * 5)),
                l.lineTo(Math.cos(E) * (4 + y * 8), Math.sin(E) * (4 + y * 8)),
                l.stroke()
            }
        }
        l.font = `700 ${5.2}px "Pixelify Sans", Inter, system-ui, sans-serif`,
        l.textAlign = "center",
        l.lineWidth = 1.2,
        l.strokeStyle = "rgba(251,248,241,.95)",
        l.fillStyle = g.good ? "#9c7a3f" : "#b3615b",
        l.strokeText(g.text, 0, -6),
        l.fillText(g.text, 0, -6),
        l.restore()
    }
}
const Q2 = [{
    k: "heart",
    label: "+1"
}, {
    k: "gift",
    label: "+2"
}, {
    k: "gold",
    label: "+3"
}, {
    k: "clover",
    label: "+1 ♥"
}, {
    k: "cloud",
    label: "−1 ♥"
}, {
    k: "worm",
    label: "−1 ♥"
}];
function x2({k: l}) {
    const [i,s] = T.useState(!0);
    return i ? m.jsx("img", {
        className: "cg-leg-img",
        src: en(VA[l]),
        alt: "",
        draggable: !1,
        style: {
            visibility: "hidden"
        },
        onLoad: ao("px-lo"),
        onError: () => s(!1)
    }) : m.jsx("span", {
        className: `cg-swatch cg-sw-${l}`,
        "aria-hidden": "true"
    })
}
function S2({gift: l, onWin: i}) {
    const s = T.useRef(null)
      , o = T.useRef(null)
      , c = T.useRef(null)
      , u = T.useRef(null)
      , A = T.useRef({
        x: null,
        dir: 0
    })
      , f = T.useRef({
        u: 3.6,
        w: 100,
        h: 160,
        dpr: 1
    })
      , d = T.useRef({})
      , g = T.useRef(0)
      , [y,b] = T.useState("intro")
      , [E,C] = T.useState({
        score: 0,
        lives: 3
    })
      , [k,w] = T.useState(0)
      , [j,Q] = T.useState(!1)
      , [B,R] = T.useState("")
      , G = T.useRef("intro");
    G.current = y,
    T.useEffect( () => {
        Object.keys(VA).forEach(N => {
            const K = new Image;
            K.src = en(VA[N]),
            K.onload = () => d.current[N] = K
        }
        )
    }
    , []),
    T.useEffect( () => {
        const N = s.current
          , K = o.current;
        if (!N || !K)
            return;
        const ie = () => {
            const Z = N.getBoundingClientRect();
            if (Z.width < 10 || Z.height < 10)
                return;
            const oe = Math.min(2, window.devicePixelRatio || 1);
            K.width = Math.max(1, Math.round(Z.width * oe)),
            K.height = Math.max(1, Math.round(Z.height * oe));
            const X = Math.min(Z.width / 100, Z.height / 115);
            f.current = {
                u: X,
                w: Z.width / X,
                h: Z.height / X,
                dpr: oe
            };
            const ne = u.current;
            ne && (ne.w = f.current.w,
            ne.h = f.current.h);
            const ce = K.getContext("2d");
            ce && ne && Ap(ce, ne, d.current, X, oe)
        }
        ;
        ie();
        const Y = new ResizeObserver(ie);
        return Y.observe(N),
        () => Y.disconnect()
    }
    , []),
    T.useEffect( () => {
        const N = new Set
          , K = () => {
            const Z = N.has("ArrowLeft") || N.has("a") || N.has("A")
              , oe = N.has("ArrowRight") || N.has("d") || N.has("D");
            A.current.dir = (oe ? 1 : 0) - (Z ? 1 : 0),
            A.current.dir && (A.current.x = null)
        }
          , ie = Z => {
            G.current === "play" && ["ArrowLeft", "ArrowRight", "a", "A", "d", "D"].includes(Z.key) && (N.add(Z.key),
            K(),
            Z.preventDefault())
        }
          , Y = Z => {
            N.delete(Z.key),
            K()
        }
        ;
        return window.addEventListener("keydown", ie),
        window.addEventListener("keyup", Y),
        () => {
            window.removeEventListener("keydown", ie),
            window.removeEventListener("keyup", Y)
        }
    }
    , []),
    T.useEffect( () => {
        const N = () => {
            document.hidden && G.current === "play" && b("pause")
        }
        ;
        return document.addEventListener("visibilitychange", N),
        () => document.removeEventListener("visibilitychange", N)
    }
    , []),
    T.useEffect( () => {
        if (y !== "play")
            return;
        const N = o.current
          , K = N == null ? void 0 : N.getContext("2d");
        if (!K)
            return;
        let ie = performance.now();
        const Y = Z => {
            const oe = u.current;
            if (!oe)
                return;
            const X = Math.min(.05, (Z - ie) / 1e3);
            ie = Z,
            Ga && (A.current.x = I2(oe)),
            k2(oe, X, A.current);
            for (const z of oe.events)
                if (z.type === "good")
                    re.sfx(z.kind === "gold" ? "chime" : "coins", .45, .95 + Math.random() * .15);
                else if (z.type === "clover")
                    re.sfx("chime2", .6);
                else if (z.type === "bad") {
                    re.sfx("error", .6),
                    St(60);
                    const W = s.current;
                    W && (W.classList.remove("is-hit"),
                    W.offsetWidth,
                    W.classList.add("is-hit"),
                    window.setTimeout( () => W.classList.remove("is-hit"), 450))
                }
            oe.events.length = 0;
            const {u: ne, dpr: ce} = f.current;
            if (Ap(K, oe, d.current, ne, ce),
            c.current && (c.current.style.transform = `scaleX(${Math.max(0, 1 - oe.t / oe.dur)})`),
            C(z => z.score !== oe.score || z.lives !== oe.lives ? {
                score: oe.score,
                lives: oe.lives
            } : z),
            oe.over) {
                oe.over === "win" ? (re.sfx("confirm", .8),
                St([30, 60, 30]),
                b("win")) : (re.sfx("drop", .6),
                R(oe.why),
                w(z => z + 1),
                b("lose"));
                return
            }
            g.current = requestAnimationFrame(Y)
        }
        ;
        return g.current = requestAnimationFrame(Y),
        () => cancelAnimationFrame(g.current)
    }
    , [y]);
    const U = (N=j) => {
        const {w: K, h: ie} = f.current;
        u.current = C2(Math.random() * 2 ** 31 | 0, K, ie, N),
        A.current = {
            x: null,
            dir: 0
        },
        Q(N),
        C({
            score: 0,
            lives: 3
        }),
        c.current && (c.current.style.transform = "scaleX(1)"),
        re.sfx("rise", .6),
        b("play")
    }
    ;
    T.useEffect( () => {
        if (!Ga)
            return;
        const N = window.setTimeout( () => G.current === "intro" && U(!1), 600);
        return () => clearTimeout(N)
    }
    , []);
    const se = N => {
        if (y !== "play")
            return;
        const K = N.currentTarget.getBoundingClientRect();
        A.current.x = (N.clientX - K.left) / f.current.u,
        A.current.dir = 0
    }
    ;
    return m.jsxs("div", {
        className: `cg-wrap${j ? " is-relaxed" : ""}`,
        children: [m.jsxs("div", {
            className: "cg-hud",
            children: [m.jsx("div", {
                className: "cg-lives",
                "aria-label": `${M("ws.lives")} ${E.lives}`,
                children: [0, 1, 2].map(N => m.jsx("span", {
                    className: N < E.lives ? "on" : "",
                    children: "♥"
                }, N))
            }), m.jsxs("div", {
                className: "cg-score",
                "aria-live": "polite",
                children: [m.jsx("b", {
                    children: E.score
                }), m.jsxs("span", {
                    children: ["/ ", zr]
                })]
            }), m.jsx("div", {
                className: "cg-time",
                "aria-hidden": "true",
                children: m.jsx("div", {
                    ref: c,
                    className: "cg-time-bar"
                })
            })]
        }), m.jsxs("div", {
            ref: s,
            className: "cg-stage",
            children: [m.jsxs("div", {
                className: "cg-field",
                "aria-hidden": "true",
                children: [m.jsx("span", {
                    className: "cg-hill a"
                }), m.jsx("span", {
                    className: "cg-hill b"
                })]
            }), m.jsx("canvas", {
                ref: o,
                className: "cg-canvas",
                onPointerDown: se,
                onPointerMove: se,
                "aria-label": M("station.workshop.feature")
            }), y === "intro" && m.jsx("div", {
                className: "cg-card",
                children: m.jsxs("div", {
                    className: "cg-body",
                    children: [m.jsx("h3", {
                        className: "cg-title",
                        children: M("station.workshop.feature")
                    }), m.jsx("p", {
                        className: "cg-text",
                        children: M("ws.how", {
                            target: zr,
                            detik: 40
                        })
                    }), m.jsx("ul", {
                        className: "cg-legend",
                        children: Q2.map(N => m.jsxs("li", {
                            className: rh(N.k) ? "bad" : "",
                            children: [m.jsx(x2, {
                                k: N.k
                            }), m.jsx("span", {
                                children: N.label
                            })]
                        }, N.k))
                    }), m.jsx(Xe, {
                        kind: "primary",
                        sfx: null,
                        onClick: () => U(!1),
                        children: M("ws.start")
                    })]
                })
            }), y === "pause" && m.jsx("div", {
                className: "cg-card",
                children: m.jsxs("div", {
                    className: "cg-body",
                    children: [m.jsx("h3", {
                        className: "cg-title",
                        children: M("ws.pause.title")
                    }), m.jsx("p", {
                        className: "cg-text",
                        children: M("ws.pause.text")
                    }), m.jsx(Xe, {
                        kind: "primary",
                        onClick: () => b("play"),
                        children: M("ws.resume")
                    })]
                })
            }), y === "lose" && m.jsx("div", {
                className: "cg-card",
                children: m.jsxs("div", {
                    className: "cg-body",
                    children: [m.jsx("h3", {
                        className: "cg-title",
                        children: M(B === "lives" ? "ws.lose.lives" : "ws.lose.title")
                    }), m.jsx("p", {
                        className: "cg-text",
                        children: M("ws.lose.text", {
                            n: E.score,
                            target: zr
                        })
                    }), m.jsxs("div", {
                        className: "cg-actions",
                        children: [m.jsx(Xe, {
                            kind: "primary",
                            onClick: () => U(j),
                            children: M("ws.retry")
                        }), k >= 2 && !j && m.jsx(Xe, {
                            kind: "secondary",
                            onClick: () => U(!0),
                            children: M("ws.relax")
                        })]
                    }), k >= 2 && !j && m.jsx("p", {
                        className: "cg-note",
                        children: M("ws.relax.note")
                    })]
                })
            }), y === "win" && m.jsxs("div", {
                className: "cg-card cg-win",
                children: [m.jsx("div", {
                    className: "cg-confetti",
                    "aria-hidden": "true",
                    children: Array.from({
                        length: 16
                    }, (N, K) => m.jsx("i", {
                        style: {
                            "--k": K
                        }
                    }, K))
                }), m.jsxs("div", {
                    className: "cg-body",
                    children: [m.jsx(De, {
                        name: "santa-cheer",
                        className: "cg-hero",
                        native: "px-lo"
                    }), m.jsx("h3", {
                        className: "cg-title",
                        children: M("ws.win.title")
                    }), m.jsx("p", {
                        className: "cg-text",
                        children: M("ws.win.text", {
                            n: E.score
                        })
                    }), m.jsx(Xe, {
                        kind: "primary",
                        sfx: "confirm2",
                        onClick: () => i(E.score),
                        children: M("ws.claim")
                    })]
                })]
            })]
        })]
    })
}
function z2({gift: l, id: i}) {
    switch (i) {
    case "postOffice":
        return m.jsx("ul", {
            className: "wip-list",
            children: l.album.map( (s, o) => m.jsxs("li", {
                children: [m.jsx("b", {
                    children: Ve(s.title)
                }), " ", s.date && m.jsxs("small", {
                    children: ["· ", Ui(s.date, l.language)]
                }), m.jsx("p", {
                    children: Ve(s.story)
                })]
            }, o))
        });
    case "bellTower":
        return m.jsx("p", {
            className: "wip-p",
            children: l.since ? `${Ve(l.sinceLabel)} · ${Ui(l.since, l.language)}` : nh(l, i)
        });
    case "icePond":
        return m.jsxs("p", {
            className: "wip-p",
            children: [l.memoryPhotos.length, " / 6"]
        });
    case "stable":
        return m.jsx("ol", {
            className: "wip-list",
            children: l.quiz.map( (s, o) => m.jsx("li", {
                children: Ve(s.q)
            }, o))
        });
    case "bakery":
        return m.jsx("ul", {
            className: "wip-list",
            children: l.appreciation.map( (s, o) => m.jsx("li", {
                children: Ve(s)
            }, o))
        });
    default:
        return null
    }
}
function T2({gift: l, id: i, hooks: s, onDone: o, onClose: c}) {
    let u;
    switch (i) {
    case "postOffice":
        u = m.jsx(E2, {
            gift: l,
            onDone: () => o({})
        });
        break;
    case "bellTower":
        u = m.jsx(f2, {
            gift: l,
            onRing: s.onRing,
            onDone: () => o({})
        });
        break;
    case "icePond":
        u = m.jsx(m2, {
            gift: l,
            onWin: () => o({})
        });
        break;
    case "stable":
        u = m.jsx(b2, {
            gift: l,
            bonus: s.bonus,
            onLit: s.onLit,
            onDone: (A, f) => o({
                score: A,
                total: f
            })
        });
        break;
    case "workshop":
        u = m.jsx(S2, {
            gift: l,
            onWin: () => o({})
        });
        break;
    case "bakery":
        u = m.jsx(o2, {
            gift: l,
            read: s.read,
            onRead: s.onRead,
            cookie: s.cookie,
            onCookie: s.onCookie,
            onDone: () => o({})
        });
        break;
    default:
        u = m.jsx(D2, {
            gift: l,
            id: i,
            onDone: o
        })
    }
    return m.jsx(sh, {
        title: nh(l, i),
        kicker: Hs(l, i),
        onClose: c,
        onSkip: () => o({}),
        className: `st-${i}`,
        children: u
    })
}
function D2({gift: l, id: i, onDone: s}) {
    return T.useEffect( () => {
        if (!Ga)
            return;
        const o = setTimeout( () => s({}), 600);
        return () => clearTimeout(o)
    }
    , [s]),
    m.jsxs("div", {
        className: "wip",
        children: [m.jsx("p", {
            className: "soft",
            children: M("station.wip")
        }), m.jsx(z2, {
            gift: l,
            id: i
        }), m.jsx(Xe, {
            className: "wip-done",
            onClick: () => s({}),
            children: M("station.finish")
        })]
    })
}
const R2 = {
    game1: "icePond",
    game2: "workshop",
    quizBonus: "stable"
};
function Zb({gift: l, slot: i, children: s, claimed: o}) {
    const c = l.coupons[i];
    return m.jsxs("div", {
        className: `ticket ${o ? "claimed" : ""}`,
        children: [m.jsx("div", {
            className: "ticket-band",
            "aria-hidden": "true",
            children: m.jsx(pa, {
                name: "gift",
                size: 28
            })
        }), m.jsxs("div", {
            className: "ticket-body",
            children: [m.jsxs("div", {
                className: "ticket-kicker",
                children: [M(`coupon.slot.${i}`), " · ", c.unlimited ? M("coupon.unlimited") : M("coupon.once")]
            }), m.jsx("h3", {
                className: "ticket-title",
                children: Ve(c.title)
            }), c.desc && m.jsx("p", {
                className: "ticket-desc",
                children: Ve(c.desc)
            }), s]
        }), m.jsx("div", {
            className: "ticket-stub",
            "aria-hidden": "true",
            children: c.unlimited ? "∞" : "1×"
        }), o && m.jsx("div", {
            className: "stamp",
            children: M("coupon.stamp")
        })]
    })
}
function N2({gift: l, slot: i, onClose: s}) {
    return T.useEffect( () => {
        re.sfx("coins", .8),
        St([30, 50, 30])
    }
    , []),
    m.jsx("div", {
        className: "reveal-layer",
        children: m.jsxs("div", {
            className: "reveal",
            children: [m.jsx(De, {
                name: "santa-present",
                className: "reveal-chibi",
                native: "px-lo"
            }), m.jsx("p", {
                className: "kicker",
                children: M("coupon.kicker")
            }), m.jsx("h2", {
                className: "reveal-title",
                children: M("coupon.revealTitle")
            }), m.jsx("div", {
                className: "reveal-ticket",
                children: m.jsx(Zb, {
                    gift: l,
                    slot: i
                })
            }), m.jsx("p", {
                className: "soft",
                children: M("coupon.revealNote")
            }), m.jsx(Xe, {
                onClick: s,
                children: M("coupon.keep")
            })]
        })
    })
}
function j2({gift: l, save: i, setSave: s, onClose: o}) {
    const c = Rp.filter(A => l.coupons[A])
      , u = A => {
        const f = l.coupons[A];
        re.sfx("thud", .8),
        setTimeout( () => re.sfx("chime", .6), 200),
        St(40),
        s(g => ({
            ...g,
            uses: {
                ...g.uses,
                [A]: (g.uses[A] || 0) + 1
            },
            claimed: f.unlimited || g.claimed.includes(A) ? g.claimed : [...g.claimed, A]
        }));
        const d = Up(l.reply.whatsapp, M("coupon.waMsg", {
            kupon: Ve(f.title)
        }));
        d && setTimeout( () => window.open(d, "_blank", "noopener"), 650)
    }
    ;
    return m.jsx(sh, {
        title: M("coupon.sheetTitle"),
        kicker: M("coupon.sheetKicker"),
        onClose: o,
        closeLabel: M("coupon.close"),
        className: "coupons-sheet",
        children: m.jsxs("div", {
            className: "coupons",
            children: [c.map(A => {
                const f = l.coupons[A];
                if (!i.coupons.includes(A))
                    return m.jsxs("div", {
                        className: "ticket locked",
                        children: [m.jsx("div", {
                            className: "ticket-band",
                            "aria-hidden": "true",
                            children: m.jsx(pa, {
                                name: "lock",
                                size: 24
                            })
                        }), m.jsxs("div", {
                            className: "ticket-body",
                            children: [m.jsx("div", {
                                className: "ticket-kicker",
                                children: M(`coupon.slot.${A}`)
                            }), m.jsx("h3", {
                                className: "ticket-title",
                                children: M("coupon.locked")
                            }), m.jsx("p", {
                                className: "ticket-desc",
                                children: M(A === "quizBonus" ? "coupon.lockedBonus" : "coupon.lockedFrom", {
                                    tempat: Hs(l, R2[A])
                                })
                            })]
                        })]
                    }, A);
                const d = i.uses[A] || 0
                  , g = !f.unlimited && i.claimed.includes(A);
                return m.jsx(Zb, {
                    gift: l,
                    slot: A,
                    claimed: g,
                    children: m.jsxs("div", {
                        className: "ticket-actions",
                        children: [!g && m.jsx(Xe, {
                            onClick: () => u(A),
                            children: f.unlimited && d ? M("coupon.claimAgain") : M("coupon.claim")
                        }), f.unlimited && d > 0 && m.jsx("span", {
                            className: "ticket-used",
                            children: M("coupon.used", {
                                n: d
                            })
                        })]
                    })
                }, A)
            }
            ), m.jsx("p", {
                className: "soft center",
                children: l.reply.whatsapp ? M("coupon.waNote") : M("coupon.noWa")
            })]
        })
    })
}
const TA = {
    table: {
        title: "We Wish You a Merry Christmas",
        artist: "Kotak musik",
        src: "media/music/meja-natal.mp3"
    },
    village: {
        title: "Deck the Halls",
        artist: "Kotak musik",
        src: "media/music/desa-natal.mp3"
    },
    finale: {
        title: "Joy to the World",
        artist: "Kotak musik",
        src: "media/music/bintang-natal.mp3"
    },
    letter: {
        title: "Silent Night",
        artist: "Kotak musik",
        src: "media/music/malam-kudus.mp3"
    }
}
  , G2 = {
    postOffice: "s",
    bellTower: "r",
    icePond: "s",
    stable: "r",
    workshop: "s",
    bakery: "r"
}
  , L2 = async () => {
    var l;
    try {
        await ((l = navigator.wakeLock) == null ? void 0 : l.request("screen"))
    } catch {}
}
;
function U2() {
    const l = T.useRef(null)
      , i = T.useRef(null)
      , s = T.useRef(null);
    T.useSyncExternalStore(ga.subscribe, ga.version);
    const o = ga.get()
      , [c,u] = T.useState("boot")
      , [A,f] = T.useState( () => jm(lA(o)))
      , [d,g] = T.useState(null)
      , [y,b] = T.useState(null)
      , [E,C] = T.useState(null)
      , [k,w] = T.useState(null)
      , [j,Q] = T.useState(!kn && !xs)
      , [B,R] = T.useState(null)
      , [G,U] = T.useState("star")
      , [se,N] = T.useState("")
      , [K,ie] = T.useState(!1)
      , Y = T.useRef(A)
      , Z = T.useRef(lA(o))
      , oe = T.useRef(0)
      , X = T.useCallback(x => {
        f(F => {
            const le = x(F);
            return Y.current = le,
            yE(Z.current, le),
            le
        }
        )
    }
    , [])
      , ne = T.useCallback(x => {
        N(x),
        clearTimeout(oe.current),
        oe.current = window.setTimeout( () => N(""), 2800)
    }
    , [])
      , ce = T.useCallback( (x, F) => {
        if (!x.length || yv)
            return F();
        b({
            lines: x,
            done: F
        })
    }
    , [])
      , z = T.useRef(ce);
    z.current = ce;
    const W = T.useCallback(x => {
        const F = ga.get()
          , le = F.tracks
          , ye = xe => xe >= 0 && le[xe] ? {
            title: le[xe].title,
            artist: le[xe].artist,
            src: le[xe].src
        } : null;
        return x === "finale" || x === "letter" ? ye(F.music[x]) ?? TA[x] : x !== "village" && le.length >= Na.length ? ye(Na.indexOf(x)) : ye(F.music.village) ?? ye(0) ?? TA.village
    }
    , []);
    T.useEffect( () => {
        const x = new NB(l.current);
        return i.current = x,
        window.__stage = x,
        bv ? (window.__frame = F => {
            for (let le = 0; le < F; le++)
                x.frame(1 / 30)
        }
        ,
        x.frame(1 / 30)) : x.start(),
        x.warm(),
        x.ready.then( () => x.warm()),
        kn && (re.setMuted(!0, !1),
        s.current = jE({
            update: F => xr(UE(F)),
            jump: F => {
                const le = Br(F);
                le && Ht.current(le)
            }
            ,
            mute: F => re.setMuted(F, !1)
        }, !1)),
        (async () => {
            var ye;
            const [F] = await Promise.all([mE(), (ye = document.fonts) == null ? void 0 : ye.ready, x.ready]);
            if (F === "failed")
                return u("error");
            Z.current = lA(ga.get());
            const le = jm(Z.current);
            if ((le.recipientName || le.senderName) && applyCustomNames(le.recipientName, le.senderName),
            Y.current = le,
            f(le),
            ma && (window.__jump = xe => {
                const ke = Br(xe);
                ke && Ht.current(ke)
            }
            ),
            ma && (window.__reveal = xe => w(xe)),
            ma && (window.__speak = xe => z.current(xe, () => null)),
            xs && Br(xs))
                return Ht.current(Br(xs));
            kn || SE(ga.get(), le),
            u(le.opened ? "welcome" : "ritual")
        }
        )(),
        () => {
            var F;
            x.stop(),
            (F = s.current) == null || F.dispose()
        }
    }
    , []),
    T.useEffect( () => {
        const x = i.current;
        x && (x.setPhotos(o.memoryPhotos.map(Li)),
        x.setTag(M("tag.to"), o.recipient, M("ritual.from")),
        document.title = `Santa's Christmas Parcel · ${o.recipient}`)
    }
    , [o]);
    const te = _m(o, A);
    T.useEffect( () => {
        var x;
        (x = i.current) == null || x.setCast([{
            fig: te.s.fig,
            height: te.s.height
        }, {
            fig: te.r.fig,
            height: te.r.height
        }])
    }
    , [te.s.fig, te.s.height, te.r.fig, te.r.height]),
    T.useEffect( () => EE(o.features.watermark, o.language), [o.features.watermark, o.language]);
    const ue = Qi(A);
    T.useEffect( () => {
        var x;
        (x = i.current) == null || x.setProgress(A.done, ue)
    }
    , [A.done, ue]),
    T.useEffect( () => {
        var x;
        (x = i.current) == null || x.setDim(!!d || !!E)
    }
    , [d, E]),
    T.useEffect( () => {
        var F;
        const x = B ? "cast" : E ?? (c === "finale" ? G === "star" ? "square" : G === "messages" ? "treecards" : G : d ? Nm(d).jump : c === "end" ? "ending" : c);
        (F = s.current) == null || F.stage(x)
    }
    , [c, d, E, G, B]);
    const ge = T.useCallback( () => {
        re.unlock(),
        re.current || re.play(TA.table, 1.5),
        kn || (Zp(),
        L2())
    }
    , [])
      , I = T.useCallback(async () => {
        ge();
        const x = i.current;
        u("opening"),
        re.play(W("village"), 2),
        re.sfx("latch", .7),
        setTimeout( () => re.sfx("cloth1", .6), 700),
        setTimeout( () => re.sfx("rise", .7), 1700),
        St(30),
        await x.open(),
        X(F => ({
            ...F,
            opened: !0
        })),
        ie(!0),
        setTimeout( () => ie(!1), 3800),
        u("hub")
    }
    , [ge, X, W]);
    T.useEffect( () => {
        const x = i.current;
        !x || c !== "ritual" && c !== "welcome" || (j || B ? x.skyView() : x.gateView(kn || !!xs))
    }
    , [j, B, c]),
    T.useEffect( () => {
        const x = i.current;
        if (!x)
            return;
        const F = c === "ritual" && !j && !B;
        x.ribbonEnabled = F,
        x.onRibbonPull = F ? () => void I() : null
    }
    , [c, I, j, B]);
    const O = T.useCallback(async () => {
        ge();
        const x = i.current
          , F = Y.current;
        if (x.setProgress(F.done, Qi(F), !0),
        u("opening"),
        re.play(W("village"), 2),
        re.sfx("latch", .7),
        setTimeout( () => re.sfx("cloth1", .6), 700),
        setTimeout( () => re.sfx("rise", .7), 1700),
        St(30),
        await x.open(),
        F.ended)
            x.overview(),
            u("end");
        else {
            const le = Qi(F);
            le ? x.focus(le, 1.25) : x.overview(),
            u("hub"),
            ce([M("santa.welcomeBack")], () => null)
        }
    }
    , [ge, W, ce]);
    T.useEffect( () => {
        if (c !== "hub" || A.prolog)
            return;
        let x = !0;
        const F = setTimeout( () => {
            var ye;
            return void (((ye = i.current) == null ? void 0 : ye.santaReady()) ?? Promise.resolve()).then( () => x && le())
        }
        , 1400)
          , le = () => {
            const xe = ga.get().intro.santa.map(ve => Ve(ve))
              , ke = Cr("santa.prolog");
            ce([...ke.slice(0, 2), ...xe, `@s:${M("cast.hello")}`, ...ke.slice(2), `@r:${M("cast.letsGo")}`], () => {
                var At;
                X(Ie => ({
                    ...Ie,
                    prolog: !0
                }));
                const ve = Qi(Y.current);
                ve && ((At = i.current) == null || At.focus(ve, 1.25))
            }
            )
        }
        ;
        return () => {
            x = !1,
            clearTimeout(F)
        }
    }
    , [c, A.prolog, X, ce]);
    const $ = T.useCallback( () => {
        var F, le;
        const x = Qi(Y.current);
        x ? (F = i.current) == null || F.focus(x, 1.25) : (le = i.current) == null || le.overview()
    }
    , [])
      , Ae = T.useCallback( () => {
        var x;
        g(null),
        U("star"),
        (x = i.current) == null || x.finaleView("sky"),
        u("finale")
    }
    , [])
      , Ce = T.useCallback( (x, F=!1) => {
        var ve;
        const le = Y.current
          , ye = ga.get();
        if (!(F || le.done.includes(x) || Qi(le) === x)) {
            re.sfx("error", .4),
            ne(M("hud.locked", {
                tempat: Hs(ye, x),
                berikutnya: Hs(ye, Qi(le) ?? "postOffice")
            }));
            return
        }
        if ((ve = i.current) == null || ve.focus(x, 1, F),
        re.play(W(x)),
        re.sfx("chime", .5),
        x === "square")
            return F ? Ae() : (re.play(W("finale")),
            ce(Cr("santa.square"), Ae));
        if (F || le.done.includes(x))
            return void setTimeout( () => g(x), F ? 0 : 450);
        const ke = Cr(pE(ye, x));
        x === "stable" && ye.coupons.quizBonus && !le.coupons.includes("quizBonus") && ke.push(M("santa.stable.bonus")),
        ce(ke, () => g(x))
    }
    , [ne, W, ce, Ae])
      , de = T.useCallback( () => {
        g(null),
        $()
    }
    , [$])
      , Me = T.useRef(new Set)
      , it = T.useCallback( (x, F) => {
        if (Me.current.has(x))
            return;
        Me.current.add(x),
        setTimeout( () => Me.current.delete(x), 3500);
        const le = ga.get()
          , ye = !Y.current.done.includes(x)
          , xe = x === "stable" && F.total !== void 0 && F.score === F.total
          , ke = ( () => {
            const Ie = Nm(x).reward;
            return !Ie || !le.coupons[Ie] || Y.current.coupons.includes(Ie) || Ie === "quizBonus" && !xe ? null : Ie
        }
        )();
        x === "stable" && F.score !== void 0 && X(Ie => ({
            ...Ie,
            quizBest: Math.max(Ie.quizBest, F.score)
        })),
        g(null);
        const ve = () => {
            if (!ke)
                return $();
            X(Ie => ({
                ...Ie,
                coupons: Ie.coupons.includes(ke) ? Ie.coupons : [...Ie.coupons, ke]
            })),
            w(ke)
        }
        ;
        if (!ye) {
            $(),
            ke && setTimeout(ve, 900);
            return
        }
        i.current.focus(x, 1.1),
        setTimeout( () => {
            X(Ie => ({
                ...Ie,
                done: Ie.done.includes(x) ? Ie.done : [...Ie.done, x]
            })),
            re.sfx("rise", .8),
            setTimeout( () => re.sfx("chime2", .7), 400),
            St([20, 40, 20])
        }
        , 700),
        setTimeout( () => {
            const Ie = Cr(`santa.${x}.done`)
              , ht = G2[x];
            ht && Ie.splice(1, 0, `@${ht}:${M(`cast.done.${x}`)}`),
            ce(Ie, ve)
        }
        , 2400)
    }
    , [$, X, ce])
      , qe = T.useCallback(x => {
        var le;
        _t.current === "star" && ((le = i.current) == null || le.setStar(1),
        re.sfx("rise", .9),
        setTimeout( () => re.sfx("chime2", .8), 900));
        const F = [..._t.current === "star" ? [M("santa.star.lit"), `@r:${M("cast.star.r")}`, `@s:${M("cast.star.s")}`] : [], ...x === "messages" ? [M("santa.messages")] : x === "letter" ? [M("santa.letter")] : x === "video" ? [M("santa.video")] : []];
        x === "letter" && re.play(W("letter")),
        ce(F, () => U(x))
    }
    , [W, ce])
      , _t = T.useRef("star");
    _t.current = G;
    const tn = T.useCallback( () => {
        var x;
        X(F => ({
            ...F,
            done: F.done.includes("square") ? F.done : [...F.done, "square"],
            ended: !0
        })),
        (x = i.current) == null || x.finaleView("sky"),
        ce([M("santa.tamat")], () => u("end"))
    }
    , [X, ce])
      , xn = T.useCallback( () => {
        var x, F;
        X(le => vE(le)),
        g(null),
        C(null),
        (x = i.current) == null || x.finale(!1),
        u("hub"),
        re.play(W("village")),
        (F = i.current) == null || F.overview()
    }
    , [X, W])
      , ci = T.useCallback( () => {
        var x, F;
        (x = i.current) == null || x.finale(!1),
        u("hub"),
        (F = i.current) == null || F.overview()
    }
    , [])
      , Ht = T.useRef( () => null);
    Ht.current = x => {
        const F = i.current;
        if (b(null),
        w(null),
        C(null),
        R(null),
        x === "ritual")
            return u("ritual");
        if (x === "cast") {
            u("ritual");
            const ye = Sr(ga.get(), Y.current);
            return R(ye.length ? ye : ["r"])
        }
        if (x === "opening")
            return void I();
        F.setOpened();
        const le = {
            postoffice: "postOffice",
            belltower: "bellTower",
            icepond: "icePond",
            stable: "stable",
            workshop: "workshop",
            bakery: "bakery"
        };
        if (le[x])
            return u("hub"),
            Ce(le[x], !0);
        if (x === "hub" || x === "prolog")
            return x === "hub" && X(ye => ({
                ...ye,
                opened: !0,
                prolog: !0
            })),
            g(null),
            F.overview(!0),
            u("hub");
        if (x === "stocking" || x === "gallery")
            return u(Y.current.ended ? "end" : "hub"),
            C(x);
        if (x === "ending")
            return F.finaleView("sky", !0),
            u("end");
        Ae(),
        x === "treecards" && U(ga.get().messages.length ? "messages" : "letter"),
        x === "letter" && U("letter"),
        x === "video" && U(ga.get().video ? "video" : "letter")
    }
    ;
    const tt = o
      , an = c === "hub" || c === "end"
      , he = _m(tt, A);
    return m.jsxs("div", {
        className: `app phase-${c}`,
        children: [m.jsx("canvas", {
            ref: l,
            className: "stage"
        }), m.jsx("div", {
            className: "vignette"
        }), (c === "boot" || c === "error") && m.jsxs("div", {
            className: "boot-msg",
            children: [m.jsx("div", {
                className: "loader-wreath"
            }), m.jsx("p", {
                children: M(c === "error" ? "app.error" : "app.loading")
            })]
        }), j && (c === "ritual" || c === "welcome") && m.jsx(QE, {
            gift: tt,
            onStart: () => {
                ge(),
                Q(!1);
                const x = Sr(ga.get(), Y.current);
                x.length && R(x)
            }
        }), B && B.length > 0 && m.jsx(zE, {
            step: B[0],
            gender: B[0] === "r" ? tt.cast.recipient.gender : tt.cast.sender.gender,
            name: B[0] === "r" ? tt.recipient : tt.sender,
            partner: B[0] === "r" ? Sr(tt, A).includes("s") ? null : he.s : he.r,
            initial: B[0] === "r" ? A.look ?? null : A.senderLook ?? null,
            onPick: (x, nm) => {
                const F = B[0]
                  , cl = (nm || "").trim();
                X(le => F === "r" ? {
                    ...le,
                    look: x,
                    recipientName: cl || le.recipientName
                } : {
                    ...le,
                    senderLook: x,
                    senderName: cl || le.senderName
                }),
                cl && applyCustomNames(F === "r" ? cl : null, F === "s" ? cl : null),
                R(le => le && le.length > 1 ? le.slice(1) : null)
            }
        }, B[0]), c === "ritual" && !j && !B && m.jsx(a2, {
            gift: tt,
            onFirstTap: ge,
            onOpen: I
        }), c === "welcome" && !j && !B && m.jsx(n2, {
            gift: tt,
            onGo: O
        }), K && m.jsxs("div", {
            className: "title-card",
            "aria-live": "polite",
            children: [m.jsx("div", {
                className: "kicker",
                children: M("title.kicker")
            }), m.jsx("div", {
                className: "name script",
                children: tt.recipient
            })]
        }), an && m.jsx(t2, {
            gift: tt,
            save: A,
            next: ue,
            markerRef: (x, F) => {
                i.current && (i.current.markerEls[x] = F)
            }
            ,
            hidden: !!d || !!y || !!E || !!k || !!B || c === "end",
            onPlace: x => Ce(x),
            onOverview: () => {
                var x;
                return (x = i.current) == null ? void 0 : x.overview()
            }
            ,
            onFocusNext: $,
            onCoupons: () => C("stocking"),
            onGallery: () => A.ended || ma ? C("gallery") : ne(M("hud.galleryLocked")),
            onRestart: xn,
            onCast: tt.cast.recipient.art ? void 0 : () => R(tt.cast.sender.art ? ["r"] : ["r", "s"])
        }), d && m.jsx(T2, {
            gift: tt,
            id: d,
            hooks: {
                read: A.read,
                onRead: x => X(F => ({
                    ...F,
                    read: F.read.includes(x) ? F.read : [...F.read, x]
                })),
                cookie: A.cookie ?? null,
                onCookie: x => X(F => ({
                    ...F,
                    cookie: x
                })),
                bonus: !!tt.coupons.quizBonus && !A.coupons.includes("quizBonus"),
                onLit: x => {
                    var F, le;
                    return (le = (F = i.current) == null ? void 0 : F.village) == null ? void 0 : le.harnessLit(x)
                }
                ,
                onRing: () => {
                    var x, F;
                    return (F = (x = i.current) == null ? void 0 : x.village) == null ? void 0 : F.ringBell()
                }
            },
            onDone: x => it(d, x),
            onClose: de
        }), c === "finale" && !y && m.jsx(PB, {
            gift: tt,
            step: G,
            onStep: qe,
            onStar: x => {
                var F;
                return (F = i.current) == null ? void 0 : F.setStar(x)
            }
            ,
            onDone: tn
        }), c === "end" && !E && !y && m.jsx(ZB, {
            gift: tt,
            cast: he,
            stats: {
                places: Zl.length,
                coupons: A.coupons.length,
                couponSlots: Object.values(tt.coupons).filter(Boolean).length,
                memories: tt.photos.length
            },
            onStocking: () => C("stocking"),
            onGallery: () => C("gallery"),
            onExplore: ci,
            onRestart: xn
        }), y && m.jsx(_B, {
            lines: y.lines,
            cast: {
                s: {
                    name: he.s.name,
                    face: he.s.face
                },
                r: {
                    name: he.r.name,
                    face: he.r.face
                }
            },
            onDone: () => {
                const x = y.done;
                b(null),
                x()
            }
        }), k && m.jsx(N2, {
            gift: tt,
            slot: k,
            onClose: () => {
                w(null),
                $()
            }
        }), E === "stocking" && m.jsx(j2, {
            gift: tt,
            save: A,
            setSave: X,
            onClose: () => C(null)
        }), E === "gallery" && m.jsx($B, {
            gift: tt,
            onClose: () => C(null)
        }), se && m.jsx("div", {
            className: "toast",
            role: "status",
            children: se
        })]
    })
}
function _2() {
    const l = () => {
        const s = window.devicePixelRatio || 1
          , o = A => Math.max(1, Math.round(A * s)) / s
          , c = s < 1.2 ? 1.5 : o(1.5)
          , u = document.documentElement.style;
        u.setProperty("--px", `${c}px`),
        u.setProperty("--px2", `${o(3)}px`),
        u.setProperty("--px-sm", `${o(2)}px`),
        u.setProperty("--px4", `${o(4)}px`),
        u.setProperty("--px-md", `${o(2.4)}px`),
        u.setProperty("--px-hud", `${Math.max(1, Math.floor(s + 1e-6)) / s}px`),
        u.setProperty("--px-lo", `${o(1.2)}px`),
        u.setProperty("--fp-s", `${o(1.4)}px`),
        u.setProperty("--fp-ms", `${o(1.7)}px`)
    }
    ;
    l();
    const i = () => {
        window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`).addEventListener("change", () => (l(),
        i()), {
            once: !0
        })
    }
    ;
    i()
}
_2();
const hp = document.createElement("canvas")
  , H2 = hp.getContext("webgl2") || hp.getContext("webgl")
  , fp = mv.createRoot(document.getElementById("root"));
H2 ? fp.render(m.jsx(U2, {})) : fp.render(m.jsx("div", {
    className: "boot-msg",
    children: m.jsx("p", {
        children: M("app.noWebgl")
    })
}));
export {lB as B, cB as F, K2 as H, Ka as P, Y2 as R, Na as S, vA as T, _b as U, q2 as a, uB as b, Ob as c, Hb as d, Vl as e, AB as f, oB as g, rB as h, fB as i, YA as j, sB as k, pB as l, $p as m, ap as n, gB as o, J2 as p, ip as q, kr as r, Ss as s, zs as t};

