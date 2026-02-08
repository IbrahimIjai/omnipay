import T, { useState as Se, StrictMode as kt } from "react";
import Ft from "react-dom";
var Oe = { exports: {} }, oe = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Qe;
function Dt() {
  if (Qe) return oe;
  Qe = 1;
  var d = T, l = Symbol.for("react.element"), s = Symbol.for("react.fragment"), h = Object.prototype.hasOwnProperty, p = d.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, m = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(R, t, n) {
    var r, o = {}, i = null, f = null;
    n !== void 0 && (i = "" + n), t.key !== void 0 && (i = "" + t.key), t.ref !== void 0 && (f = t.ref);
    for (r in t) h.call(t, r) && !m.hasOwnProperty(r) && (o[r] = t[r]);
    if (R && R.defaultProps) for (r in t = R.defaultProps, t) o[r] === void 0 && (o[r] = t[r]);
    return { $$typeof: l, type: R, key: i, ref: f, props: o, _owner: p.current };
  }
  return oe.Fragment = s, oe.jsx = O, oe.jsxs = O, oe;
}
var ie = {}, He;
function Lt() {
  if (He) return ie;
  He = 1;
  var d = {};
  /**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */
  return d.NODE_ENV !== "production" && function() {
    var l = T, s = Symbol.for("react.element"), h = Symbol.for("react.portal"), p = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), R = Symbol.for("react.provider"), t = Symbol.for("react.context"), n = Symbol.for("react.forward_ref"), r = Symbol.for("react.suspense"), o = Symbol.for("react.suspense_list"), i = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), u = Symbol.for("react.offscreen"), b = Symbol.iterator, E = "@@iterator";
    function D(e) {
      if (e === null || typeof e != "object")
        return null;
      var a = b && e[b] || e[E];
      return typeof a == "function" ? a : null;
    }
    var x = l.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function v(e) {
      {
        for (var a = arguments.length, c = new Array(a > 1 ? a - 1 : 0), g = 1; g < a; g++)
          c[g - 1] = arguments[g];
        A("error", e, c);
      }
    }
    function A(e, a, c) {
      {
        var g = x.ReactDebugCurrentFrame, P = g.getStackAddendum();
        P !== "" && (a += "%s", c = c.concat([P]));
        var S = c.map(function(w) {
          return String(w);
        });
        S.unshift("Warning: " + a), Function.prototype.apply.call(console[e], console, S);
      }
    }
    var z = !1, H = !1, ae = !1, W = !1, q = !1, G;
    G = Symbol.for("react.module.reference");
    function U(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === p || e === O || q || e === m || e === r || e === o || W || e === u || z || H || ae || typeof e == "object" && e !== null && (e.$$typeof === f || e.$$typeof === i || e.$$typeof === R || e.$$typeof === t || e.$$typeof === n || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === G || e.getModuleId !== void 0));
    }
    function pe(e, a, c) {
      var g = e.displayName;
      if (g)
        return g;
      var P = a.displayName || a.name || "";
      return P !== "" ? c + "(" + P + ")" : c;
    }
    function Z(e) {
      return e.displayName || "Context";
    }
    function k(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && v("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case p:
          return "Fragment";
        case h:
          return "Portal";
        case O:
          return "Profiler";
        case m:
          return "StrictMode";
        case r:
          return "Suspense";
        case o:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case t:
            var a = e;
            return Z(a) + ".Consumer";
          case R:
            var c = e;
            return Z(c._context) + ".Provider";
          case n:
            return pe(e, e.render, "ForwardRef");
          case i:
            var g = e.displayName || null;
            return g !== null ? g : k(e.type) || "Memo";
          case f: {
            var P = e, S = P._payload, w = P._init;
            try {
              return k(w(S));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var j = Object.assign, $ = 0, Y, ee, te, re, se, le, ce;
    function ue() {
    }
    ue.__reactDisabledLog = !0;
    function lt() {
      {
        if ($ === 0) {
          Y = console.log, ee = console.info, te = console.warn, re = console.error, se = console.group, le = console.groupCollapsed, ce = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: ue,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        $++;
      }
    }
    function ct() {
      {
        if ($--, $ === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: j({}, e, {
              value: Y
            }),
            info: j({}, e, {
              value: ee
            }),
            warn: j({}, e, {
              value: te
            }),
            error: j({}, e, {
              value: re
            }),
            group: j({}, e, {
              value: se
            }),
            groupCollapsed: j({}, e, {
              value: le
            }),
            groupEnd: j({}, e, {
              value: ce
            })
          });
        }
        $ < 0 && v("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var Ee = x.ReactCurrentDispatcher, Re;
    function fe(e, a, c) {
      {
        if (Re === void 0)
          try {
            throw Error();
          } catch (P) {
            var g = P.stack.trim().match(/\n( *(at )?)/);
            Re = g && g[1] || "";
          }
        return `
` + Re + e;
      }
    }
    var be = !1, de;
    {
      var ut = typeof WeakMap == "function" ? WeakMap : Map;
      de = new ut();
    }
    function Ne(e, a) {
      if (!e || be)
        return "";
      {
        var c = de.get(e);
        if (c !== void 0)
          return c;
      }
      var g;
      be = !0;
      var P = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var S;
      S = Ee.current, Ee.current = null, lt();
      try {
        if (a) {
          var w = function() {
            throw Error();
          };
          if (Object.defineProperty(w.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(w, []);
            } catch (L) {
              g = L;
            }
            Reflect.construct(e, [], w);
          } else {
            try {
              w.call();
            } catch (L) {
              g = L;
            }
            e.call(w.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (L) {
            g = L;
          }
          e();
        }
      } catch (L) {
        if (L && g && typeof L.stack == "string") {
          for (var C = L.stack.split(`
`), F = g.stack.split(`
`), N = C.length - 1, I = F.length - 1; N >= 1 && I >= 0 && C[N] !== F[I]; )
            I--;
          for (; N >= 1 && I >= 0; N--, I--)
            if (C[N] !== F[I]) {
              if (N !== 1 || I !== 1)
                do
                  if (N--, I--, I < 0 || C[N] !== F[I]) {
                    var B = `
` + C[N].replace(" at new ", " at ");
                    return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)), typeof e == "function" && de.set(e, B), B;
                  }
                while (N >= 1 && I >= 0);
              break;
            }
        }
      } finally {
        be = !1, Ee.current = S, ct(), Error.prepareStackTrace = P;
      }
      var X = e ? e.displayName || e.name : "", V = X ? fe(X) : "";
      return typeof e == "function" && de.set(e, V), V;
    }
    function ft(e, a, c) {
      return Ne(e, !1);
    }
    function dt(e) {
      var a = e.prototype;
      return !!(a && a.isReactComponent);
    }
    function he(e, a, c) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return Ne(e, dt(e));
      if (typeof e == "string")
        return fe(e);
      switch (e) {
        case r:
          return fe("Suspense");
        case o:
          return fe("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case n:
            return ft(e.render);
          case i:
            return he(e.type, a, c);
          case f: {
            var g = e, P = g._payload, S = g._init;
            try {
              return he(S(P), a, c);
            } catch {
            }
          }
        }
      return "";
    }
    var ne = Object.prototype.hasOwnProperty, Te = {}, Ie = x.ReactDebugCurrentFrame;
    function ve(e) {
      if (e) {
        var a = e._owner, c = he(e.type, e._source, a ? a.type : null);
        Ie.setExtraStackFrame(c);
      } else
        Ie.setExtraStackFrame(null);
    }
    function ht(e, a, c, g, P) {
      {
        var S = Function.call.bind(ne);
        for (var w in e)
          if (S(e, w)) {
            var C = void 0;
            try {
              if (typeof e[w] != "function") {
                var F = Error((g || "React class") + ": " + c + " type `" + w + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[w] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw F.name = "Invariant Violation", F;
              }
              C = e[w](a, w, g, c, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (N) {
              C = N;
            }
            C && !(C instanceof Error) && (ve(P), v("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", g || "React class", c, w, typeof C), ve(null)), C instanceof Error && !(C.message in Te) && (Te[C.message] = !0, ve(P), v("Failed %s type: %s", c, C.message), ve(null));
          }
      }
    }
    var vt = Array.isArray;
    function ye(e) {
      return vt(e);
    }
    function mt(e) {
      {
        var a = typeof Symbol == "function" && Symbol.toStringTag, c = a && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return c;
      }
    }
    function gt(e) {
      try {
        return je(e), !1;
      } catch {
        return !0;
      }
    }
    function je(e) {
      return "" + e;
    }
    function ke(e) {
      if (gt(e))
        return v("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", mt(e)), je(e);
    }
    var Fe = x.ReactCurrentOwner, pt = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, De, Le;
    function Et(e) {
      if (ne.call(e, "ref")) {
        var a = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (a && a.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function Rt(e) {
      if (ne.call(e, "key")) {
        var a = Object.getOwnPropertyDescriptor(e, "key").get;
        if (a && a.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function bt(e, a) {
      typeof e.ref == "string" && Fe.current;
    }
    function yt(e, a) {
      {
        var c = function() {
          De || (De = !0, v("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", a));
        };
        c.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: c,
          configurable: !0
        });
      }
    }
    function Ct(e, a) {
      {
        var c = function() {
          Le || (Le = !0, v("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", a));
        };
        c.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: c,
          configurable: !0
        });
      }
    }
    var wt = function(e, a, c, g, P, S, w) {
      var C = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: s,
        // Built-in properties that belong on the element
        type: e,
        key: a,
        ref: c,
        props: w,
        // Record the component responsible for creating this element.
        _owner: S
      };
      return C._store = {}, Object.defineProperty(C._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(C, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: g
      }), Object.defineProperty(C, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: P
      }), Object.freeze && (Object.freeze(C.props), Object.freeze(C)), C;
    };
    function _t(e, a, c, g, P) {
      {
        var S, w = {}, C = null, F = null;
        c !== void 0 && (ke(c), C = "" + c), Rt(a) && (ke(a.key), C = "" + a.key), Et(a) && (F = a.ref, bt(a, P));
        for (S in a)
          ne.call(a, S) && !pt.hasOwnProperty(S) && (w[S] = a[S]);
        if (e && e.defaultProps) {
          var N = e.defaultProps;
          for (S in N)
            w[S] === void 0 && (w[S] = N[S]);
        }
        if (C || F) {
          var I = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          C && yt(w, I), F && Ct(w, I);
        }
        return wt(e, C, F, P, g, Fe.current, w);
      }
    }
    var Ce = x.ReactCurrentOwner, ze = x.ReactDebugCurrentFrame;
    function K(e) {
      if (e) {
        var a = e._owner, c = he(e.type, e._source, a ? a.type : null);
        ze.setExtraStackFrame(c);
      } else
        ze.setExtraStackFrame(null);
    }
    var we;
    we = !1;
    function _e(e) {
      return typeof e == "object" && e !== null && e.$$typeof === s;
    }
    function Ue() {
      {
        if (Ce.current) {
          var e = k(Ce.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function Pt(e) {
      return "";
    }
    var Be = {};
    function St(e) {
      {
        var a = Ue();
        if (!a) {
          var c = typeof e == "string" ? e : e.displayName || e.name;
          c && (a = `

Check the top-level render call using <` + c + ">.");
        }
        return a;
      }
    }
    function $e(e, a) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var c = St(a);
        if (Be[c])
          return;
        Be[c] = !0;
        var g = "";
        e && e._owner && e._owner !== Ce.current && (g = " It was passed a child from " + k(e._owner.type) + "."), K(e), v('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', c, g), K(null);
      }
    }
    function Ye(e, a) {
      {
        if (typeof e != "object")
          return;
        if (ye(e))
          for (var c = 0; c < e.length; c++) {
            var g = e[c];
            _e(g) && $e(g, a);
          }
        else if (_e(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var P = D(e);
          if (typeof P == "function" && P !== e.entries)
            for (var S = P.call(e), w; !(w = S.next()).done; )
              _e(w.value) && $e(w.value, a);
        }
      }
    }
    function Ot(e) {
      {
        var a = e.type;
        if (a == null || typeof a == "string")
          return;
        var c;
        if (typeof a == "function")
          c = a.propTypes;
        else if (typeof a == "object" && (a.$$typeof === n || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        a.$$typeof === i))
          c = a.propTypes;
        else
          return;
        if (c) {
          var g = k(a);
          ht(c, e.props, "prop", g, e);
        } else if (a.PropTypes !== void 0 && !we) {
          we = !0;
          var P = k(a);
          v("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", P || "Unknown");
        }
        typeof a.getDefaultProps == "function" && !a.getDefaultProps.isReactClassApproved && v("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function xt(e) {
      {
        for (var a = Object.keys(e.props), c = 0; c < a.length; c++) {
          var g = a[c];
          if (g !== "children" && g !== "key") {
            K(e), v("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", g), K(null);
            break;
          }
        }
        e.ref !== null && (K(e), v("Invalid attribute `ref` supplied to `React.Fragment`."), K(null));
      }
    }
    var We = {};
    function Ve(e, a, c, g, P, S) {
      {
        var w = U(e);
        if (!w) {
          var C = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (C += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var F = Pt();
          F ? C += F : C += Ue();
          var N;
          e === null ? N = "null" : ye(e) ? N = "array" : e !== void 0 && e.$$typeof === s ? (N = "<" + (k(e.type) || "Unknown") + " />", C = " Did you accidentally export a JSX literal instead of a component?") : N = typeof e, v("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", N, C);
        }
        var I = _t(e, a, c, P, S);
        if (I == null)
          return I;
        if (w) {
          var B = a.children;
          if (B !== void 0)
            if (g)
              if (ye(B)) {
                for (var X = 0; X < B.length; X++)
                  Ye(B[X], e);
                Object.freeze && Object.freeze(B);
              } else
                v("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Ye(B, e);
        }
        if (ne.call(a, "key")) {
          var V = k(e), L = Object.keys(a).filter(function(jt) {
            return jt !== "key";
          }), Pe = L.length > 0 ? "{key: someKey, " + L.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!We[V + Pe]) {
            var It = L.length > 0 ? "{" + L.join(": ..., ") + ": ...}" : "{}";
            v(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Pe, V, It, V), We[V + Pe] = !0;
          }
        }
        return e === p ? xt(I) : Ot(I), I;
      }
    }
    function Mt(e, a, c) {
      return Ve(e, a, c, !0);
    }
    function At(e, a, c) {
      return Ve(e, a, c, !1);
    }
    var Nt = At, Tt = Mt;
    ie.Fragment = p, ie.jsx = Nt, ie.jsxs = Tt;
  }(), ie;
}
var zt = {};
zt.NODE_ENV === "production" ? Oe.exports = Dt() : Oe.exports = Lt();
var _ = Oe.exports, xe, Ut = {}, me = Ft;
if (Ut.NODE_ENV === "production")
  xe = me.createRoot, me.hydrateRoot;
else {
  var Ge = me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  xe = function(d, l) {
    Ge.usingClientEntryPoint = !0;
    try {
      return me.createRoot(d, l);
    } finally {
      Ge.usingClientEntryPoint = !1;
    }
  };
}
var Bt = Object.defineProperty, ge = Object.getOwnPropertySymbols, Xe = Object.prototype.hasOwnProperty, Je = Object.prototype.propertyIsEnumerable, Ke = (d, l, s) => l in d ? Bt(d, l, { enumerable: !0, configurable: !0, writable: !0, value: s }) : d[l] = s, Me = (d, l) => {
  for (var s in l || (l = {}))
    Xe.call(l, s) && Ke(d, s, l[s]);
  if (ge)
    for (var s of ge(l))
      Je.call(l, s) && Ke(d, s, l[s]);
  return d;
}, Ae = (d, l) => {
  var s = {};
  for (var h in d)
    Xe.call(d, h) && l.indexOf(h) < 0 && (s[h] = d[h]);
  if (d != null && ge)
    for (var h of ge(d))
      l.indexOf(h) < 0 && Je.call(d, h) && (s[h] = d[h]);
  return s;
};
/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */
var Q;
((d) => {
  const l = class y {
    /*-- Constructor (low level) and fields --*/
    // Creates a new QR Code with the given version number,
    // error correction level, data codeword bytes, and mask number.
    // This is a low-level API that most users should not use directly.
    // A mid-level API is the encodeSegments() function.
    constructor(t, n, r, o) {
      if (this.version = t, this.errorCorrectionLevel = n, this.modules = [], this.isFunction = [], t < y.MIN_VERSION || t > y.MAX_VERSION)
        throw new RangeError("Version value out of range");
      if (o < -1 || o > 7)
        throw new RangeError("Mask value out of range");
      this.size = t * 4 + 17;
      let i = [];
      for (let u = 0; u < this.size; u++)
        i.push(!1);
      for (let u = 0; u < this.size; u++)
        this.modules.push(i.slice()), this.isFunction.push(i.slice());
      this.drawFunctionPatterns();
      const f = this.addEccAndInterleave(r);
      if (this.drawCodewords(f), o == -1) {
        let u = 1e9;
        for (let b = 0; b < 8; b++) {
          this.applyMask(b), this.drawFormatBits(b);
          const E = this.getPenaltyScore();
          E < u && (o = b, u = E), this.applyMask(b);
        }
      }
      p(0 <= o && o <= 7), this.mask = o, this.applyMask(o), this.drawFormatBits(o), this.isFunction = [];
    }
    /*-- Static factory functions (high level) --*/
    // Returns a QR Code representing the given Unicode text string at the given error correction level.
    // As a conservative upper bound, this function is guaranteed to succeed for strings that have 738 or fewer
    // Unicode code points (not UTF-16 code units) if the low error correction level is used. The smallest possible
    // QR Code version is automatically chosen for the output. The ECC level of the result may be higher than the
    // ecl argument if it can be done without increasing the version.
    static encodeText(t, n) {
      const r = d.QrSegment.makeSegments(t);
      return y.encodeSegments(r, n);
    }
    // Returns a QR Code representing the given binary data at the given error correction level.
    // This function always encodes using the binary segment mode, not any text mode. The maximum number of
    // bytes allowed is 2953. The smallest possible QR Code version is automatically chosen for the output.
    // The ECC level of the result may be higher than the ecl argument if it can be done without increasing the version.
    static encodeBinary(t, n) {
      const r = d.QrSegment.makeBytes(t);
      return y.encodeSegments([r], n);
    }
    /*-- Static factory functions (mid level) --*/
    // Returns a QR Code representing the given segments with the given encoding parameters.
    // The smallest possible QR Code version within the given range is automatically
    // chosen for the output. Iff boostEcl is true, then the ECC level of the result
    // may be higher than the ecl argument if it can be done without increasing the
    // version. The mask number is either between 0 to 7 (inclusive) to force that
    // mask, or -1 to automatically choose an appropriate mask (which may be slow).
    // This function allows the user to create a custom sequence of segments that switches
    // between modes (such as alphanumeric and byte) to encode text in less space.
    // This is a mid-level API; the high-level API is encodeText() and encodeBinary().
    static encodeSegments(t, n, r = 1, o = 40, i = -1, f = !0) {
      if (!(y.MIN_VERSION <= r && r <= o && o <= y.MAX_VERSION) || i < -1 || i > 7)
        throw new RangeError("Invalid value");
      let u, b;
      for (u = r; ; u++) {
        const v = y.getNumDataCodewords(u, n) * 8, A = O.getTotalBits(t, u);
        if (A <= v) {
          b = A;
          break;
        }
        if (u >= o)
          throw new RangeError("Data too long");
      }
      for (const v of [y.Ecc.MEDIUM, y.Ecc.QUARTILE, y.Ecc.HIGH])
        f && b <= y.getNumDataCodewords(u, v) * 8 && (n = v);
      let E = [];
      for (const v of t) {
        s(v.mode.modeBits, 4, E), s(v.numChars, v.mode.numCharCountBits(u), E);
        for (const A of v.getData())
          E.push(A);
      }
      p(E.length == b);
      const D = y.getNumDataCodewords(u, n) * 8;
      p(E.length <= D), s(0, Math.min(4, D - E.length), E), s(0, (8 - E.length % 8) % 8, E), p(E.length % 8 == 0);
      for (let v = 236; E.length < D; v ^= 253)
        s(v, 8, E);
      let x = [];
      for (; x.length * 8 < E.length; )
        x.push(0);
      return E.forEach((v, A) => x[A >>> 3] |= v << 7 - (A & 7)), new y(u, n, x, i);
    }
    /*-- Accessor methods --*/
    // Returns the color of the module (pixel) at the given coordinates, which is false
    // for light or true for dark. The top left corner has the coordinates (x=0, y=0).
    // If the given coordinates are out of bounds, then false (light) is returned.
    getModule(t, n) {
      return 0 <= t && t < this.size && 0 <= n && n < this.size && this.modules[n][t];
    }
    // Modified to expose modules for easy access
    getModules() {
      return this.modules;
    }
    /*-- Private helper methods for constructor: Drawing function modules --*/
    // Reads this object's version field, and draws and marks all function modules.
    drawFunctionPatterns() {
      for (let r = 0; r < this.size; r++)
        this.setFunctionModule(6, r, r % 2 == 0), this.setFunctionModule(r, 6, r % 2 == 0);
      this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
      const t = this.getAlignmentPatternPositions(), n = t.length;
      for (let r = 0; r < n; r++)
        for (let o = 0; o < n; o++)
          r == 0 && o == 0 || r == 0 && o == n - 1 || r == n - 1 && o == 0 || this.drawAlignmentPattern(t[r], t[o]);
      this.drawFormatBits(0), this.drawVersion();
    }
    // Draws two copies of the format bits (with its own error correction code)
    // based on the given mask and this object's error correction level field.
    drawFormatBits(t) {
      const n = this.errorCorrectionLevel.formatBits << 3 | t;
      let r = n;
      for (let i = 0; i < 10; i++)
        r = r << 1 ^ (r >>> 9) * 1335;
      const o = (n << 10 | r) ^ 21522;
      p(o >>> 15 == 0);
      for (let i = 0; i <= 5; i++)
        this.setFunctionModule(8, i, h(o, i));
      this.setFunctionModule(8, 7, h(o, 6)), this.setFunctionModule(8, 8, h(o, 7)), this.setFunctionModule(7, 8, h(o, 8));
      for (let i = 9; i < 15; i++)
        this.setFunctionModule(14 - i, 8, h(o, i));
      for (let i = 0; i < 8; i++)
        this.setFunctionModule(this.size - 1 - i, 8, h(o, i));
      for (let i = 8; i < 15; i++)
        this.setFunctionModule(8, this.size - 15 + i, h(o, i));
      this.setFunctionModule(8, this.size - 8, !0);
    }
    // Draws two copies of the version bits (with its own error correction code),
    // based on this object's version field, iff 7 <= version <= 40.
    drawVersion() {
      if (this.version < 7)
        return;
      let t = this.version;
      for (let r = 0; r < 12; r++)
        t = t << 1 ^ (t >>> 11) * 7973;
      const n = this.version << 12 | t;
      p(n >>> 18 == 0);
      for (let r = 0; r < 18; r++) {
        const o = h(n, r), i = this.size - 11 + r % 3, f = Math.floor(r / 3);
        this.setFunctionModule(i, f, o), this.setFunctionModule(f, i, o);
      }
    }
    // Draws a 9*9 finder pattern including the border separator,
    // with the center module at (x, y). Modules can be out of bounds.
    drawFinderPattern(t, n) {
      for (let r = -4; r <= 4; r++)
        for (let o = -4; o <= 4; o++) {
          const i = Math.max(Math.abs(o), Math.abs(r)), f = t + o, u = n + r;
          0 <= f && f < this.size && 0 <= u && u < this.size && this.setFunctionModule(f, u, i != 2 && i != 4);
        }
    }
    // Draws a 5*5 alignment pattern, with the center module
    // at (x, y). All modules must be in bounds.
    drawAlignmentPattern(t, n) {
      for (let r = -2; r <= 2; r++)
        for (let o = -2; o <= 2; o++)
          this.setFunctionModule(t + o, n + r, Math.max(Math.abs(o), Math.abs(r)) != 1);
    }
    // Sets the color of a module and marks it as a function module.
    // Only used by the constructor. Coordinates must be in bounds.
    setFunctionModule(t, n, r) {
      this.modules[n][t] = r, this.isFunction[n][t] = !0;
    }
    /*-- Private helper methods for constructor: Codewords and masking --*/
    // Returns a new byte string representing the given data with the appropriate error correction
    // codewords appended to it, based on this object's version and error correction level.
    addEccAndInterleave(t) {
      const n = this.version, r = this.errorCorrectionLevel;
      if (t.length != y.getNumDataCodewords(n, r))
        throw new RangeError("Invalid argument");
      const o = y.NUM_ERROR_CORRECTION_BLOCKS[r.ordinal][n], i = y.ECC_CODEWORDS_PER_BLOCK[r.ordinal][n], f = Math.floor(y.getNumRawDataModules(n) / 8), u = o - f % o, b = Math.floor(f / o);
      let E = [];
      const D = y.reedSolomonComputeDivisor(i);
      for (let v = 0, A = 0; v < o; v++) {
        let z = t.slice(A, A + b - i + (v < u ? 0 : 1));
        A += z.length;
        const H = y.reedSolomonComputeRemainder(z, D);
        v < u && z.push(0), E.push(z.concat(H));
      }
      let x = [];
      for (let v = 0; v < E[0].length; v++)
        E.forEach((A, z) => {
          (v != b - i || z >= u) && x.push(A[v]);
        });
      return p(x.length == f), x;
    }
    // Draws the given sequence of 8-bit codewords (data and error correction) onto the entire
    // data area of this QR Code. Function modules need to be marked off before this is called.
    drawCodewords(t) {
      if (t.length != Math.floor(y.getNumRawDataModules(this.version) / 8))
        throw new RangeError("Invalid argument");
      let n = 0;
      for (let r = this.size - 1; r >= 1; r -= 2) {
        r == 6 && (r = 5);
        for (let o = 0; o < this.size; o++)
          for (let i = 0; i < 2; i++) {
            const f = r - i, b = (r + 1 & 2) == 0 ? this.size - 1 - o : o;
            !this.isFunction[b][f] && n < t.length * 8 && (this.modules[b][f] = h(t[n >>> 3], 7 - (n & 7)), n++);
          }
      }
      p(n == t.length * 8);
    }
    // XORs the codeword modules in this QR Code with the given mask pattern.
    // The function modules must be marked and the codeword bits must be drawn
    // before masking. Due to the arithmetic of XOR, calling applyMask() with
    // the same mask value a second time will undo the mask. A final well-formed
    // QR Code needs exactly one (not zero, two, etc.) mask applied.
    applyMask(t) {
      if (t < 0 || t > 7)
        throw new RangeError("Mask value out of range");
      for (let n = 0; n < this.size; n++)
        for (let r = 0; r < this.size; r++) {
          let o;
          switch (t) {
            case 0:
              o = (r + n) % 2 == 0;
              break;
            case 1:
              o = n % 2 == 0;
              break;
            case 2:
              o = r % 3 == 0;
              break;
            case 3:
              o = (r + n) % 3 == 0;
              break;
            case 4:
              o = (Math.floor(r / 3) + Math.floor(n / 2)) % 2 == 0;
              break;
            case 5:
              o = r * n % 2 + r * n % 3 == 0;
              break;
            case 6:
              o = (r * n % 2 + r * n % 3) % 2 == 0;
              break;
            case 7:
              o = ((r + n) % 2 + r * n % 3) % 2 == 0;
              break;
            default:
              throw new Error("Unreachable");
          }
          !this.isFunction[n][r] && o && (this.modules[n][r] = !this.modules[n][r]);
        }
    }
    // Calculates and returns the penalty score based on state of this QR Code's current modules.
    // This is used by the automatic mask choice algorithm to find the mask pattern that yields the lowest score.
    getPenaltyScore() {
      let t = 0;
      for (let i = 0; i < this.size; i++) {
        let f = !1, u = 0, b = [0, 0, 0, 0, 0, 0, 0];
        for (let E = 0; E < this.size; E++)
          this.modules[i][E] == f ? (u++, u == 5 ? t += y.PENALTY_N1 : u > 5 && t++) : (this.finderPenaltyAddHistory(u, b), f || (t += this.finderPenaltyCountPatterns(b) * y.PENALTY_N3), f = this.modules[i][E], u = 1);
        t += this.finderPenaltyTerminateAndCount(f, u, b) * y.PENALTY_N3;
      }
      for (let i = 0; i < this.size; i++) {
        let f = !1, u = 0, b = [0, 0, 0, 0, 0, 0, 0];
        for (let E = 0; E < this.size; E++)
          this.modules[E][i] == f ? (u++, u == 5 ? t += y.PENALTY_N1 : u > 5 && t++) : (this.finderPenaltyAddHistory(u, b), f || (t += this.finderPenaltyCountPatterns(b) * y.PENALTY_N3), f = this.modules[E][i], u = 1);
        t += this.finderPenaltyTerminateAndCount(f, u, b) * y.PENALTY_N3;
      }
      for (let i = 0; i < this.size - 1; i++)
        for (let f = 0; f < this.size - 1; f++) {
          const u = this.modules[i][f];
          u == this.modules[i][f + 1] && u == this.modules[i + 1][f] && u == this.modules[i + 1][f + 1] && (t += y.PENALTY_N2);
        }
      let n = 0;
      for (const i of this.modules)
        n = i.reduce((f, u) => f + (u ? 1 : 0), n);
      const r = this.size * this.size, o = Math.ceil(Math.abs(n * 20 - r * 10) / r) - 1;
      return p(0 <= o && o <= 9), t += o * y.PENALTY_N4, p(0 <= t && t <= 2568888), t;
    }
    /*-- Private helper functions --*/
    // Returns an ascending list of positions of alignment patterns for this version number.
    // Each position is in the range [0,177), and are used on both the x and y axes.
    // This could be implemented as lookup table of 40 variable-length lists of integers.
    getAlignmentPatternPositions() {
      if (this.version == 1)
        return [];
      {
        const t = Math.floor(this.version / 7) + 2, n = this.version == 32 ? 26 : Math.ceil((this.version * 4 + 4) / (t * 2 - 2)) * 2;
        let r = [6];
        for (let o = this.size - 7; r.length < t; o -= n)
          r.splice(1, 0, o);
        return r;
      }
    }
    // Returns the number of data bits that can be stored in a QR Code of the given version number, after
    // all function modules are excluded. This includes remainder bits, so it might not be a multiple of 8.
    // The result is in the range [208, 29648]. This could be implemented as a 40-entry lookup table.
    static getNumRawDataModules(t) {
      if (t < y.MIN_VERSION || t > y.MAX_VERSION)
        throw new RangeError("Version number out of range");
      let n = (16 * t + 128) * t + 64;
      if (t >= 2) {
        const r = Math.floor(t / 7) + 2;
        n -= (25 * r - 10) * r - 55, t >= 7 && (n -= 36);
      }
      return p(208 <= n && n <= 29648), n;
    }
    // Returns the number of 8-bit data (i.e. not error correction) codewords contained in any
    // QR Code of the given version number and error correction level, with remainder bits discarded.
    // This stateless pure function could be implemented as a (40*4)-cell lookup table.
    static getNumDataCodewords(t, n) {
      return Math.floor(y.getNumRawDataModules(t) / 8) - y.ECC_CODEWORDS_PER_BLOCK[n.ordinal][t] * y.NUM_ERROR_CORRECTION_BLOCKS[n.ordinal][t];
    }
    // Returns a Reed-Solomon ECC generator polynomial for the given degree. This could be
    // implemented as a lookup table over all possible parameter values, instead of as an algorithm.
    static reedSolomonComputeDivisor(t) {
      if (t < 1 || t > 255)
        throw new RangeError("Degree out of range");
      let n = [];
      for (let o = 0; o < t - 1; o++)
        n.push(0);
      n.push(1);
      let r = 1;
      for (let o = 0; o < t; o++) {
        for (let i = 0; i < n.length; i++)
          n[i] = y.reedSolomonMultiply(n[i], r), i + 1 < n.length && (n[i] ^= n[i + 1]);
        r = y.reedSolomonMultiply(r, 2);
      }
      return n;
    }
    // Returns the Reed-Solomon error correction codeword for the given data and divisor polynomials.
    static reedSolomonComputeRemainder(t, n) {
      let r = n.map((o) => 0);
      for (const o of t) {
        const i = o ^ r.shift();
        r.push(0), n.forEach((f, u) => r[u] ^= y.reedSolomonMultiply(f, i));
      }
      return r;
    }
    // Returns the product of the two given field elements modulo GF(2^8/0x11D). The arguments and result
    // are unsigned 8-bit integers. This could be implemented as a lookup table of 256*256 entries of uint8.
    static reedSolomonMultiply(t, n) {
      if (t >>> 8 || n >>> 8)
        throw new RangeError("Byte out of range");
      let r = 0;
      for (let o = 7; o >= 0; o--)
        r = r << 1 ^ (r >>> 7) * 285, r ^= (n >>> o & 1) * t;
      return p(r >>> 8 == 0), r;
    }
    // Can only be called immediately after a light run is added, and
    // returns either 0, 1, or 2. A helper function for getPenaltyScore().
    finderPenaltyCountPatterns(t) {
      const n = t[1];
      p(n <= this.size * 3);
      const r = n > 0 && t[2] == n && t[3] == n * 3 && t[4] == n && t[5] == n;
      return (r && t[0] >= n * 4 && t[6] >= n ? 1 : 0) + (r && t[6] >= n * 4 && t[0] >= n ? 1 : 0);
    }
    // Must be called at the end of a line (row or column) of modules. A helper function for getPenaltyScore().
    finderPenaltyTerminateAndCount(t, n, r) {
      return t && (this.finderPenaltyAddHistory(n, r), n = 0), n += this.size, this.finderPenaltyAddHistory(n, r), this.finderPenaltyCountPatterns(r);
    }
    // Pushes the given value to the front and drops the last value. A helper function for getPenaltyScore().
    finderPenaltyAddHistory(t, n) {
      n[0] == 0 && (t += this.size), n.pop(), n.unshift(t);
    }
  };
  l.MIN_VERSION = 1, l.MAX_VERSION = 40, l.PENALTY_N1 = 3, l.PENALTY_N2 = 3, l.PENALTY_N3 = 40, l.PENALTY_N4 = 10, l.ECC_CODEWORDS_PER_BLOCK = [
    // Version: (note that index 0 is for padding, and is set to an illegal value)
    //0,  1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40    Error correction level
    [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    // Low
    [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
    // Medium
    [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
    // Quartile
    [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
    // High
  ], l.NUM_ERROR_CORRECTION_BLOCKS = [
    // Version: (note that index 0 is for padding, and is set to an illegal value)
    //0, 1, 2, 3, 4, 5, 6, 7, 8, 9,10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40    Error correction level
    [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
    // Low
    [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
    // Medium
    [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
    // Quartile
    [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
    // High
  ], d.QrCode = l;
  function s(R, t, n) {
    if (t < 0 || t > 31 || R >>> t)
      throw new RangeError("Value out of range");
    for (let r = t - 1; r >= 0; r--)
      n.push(R >>> r & 1);
  }
  function h(R, t) {
    return (R >>> t & 1) != 0;
  }
  function p(R) {
    if (!R)
      throw new Error("Assertion error");
  }
  const m = class M {
    /*-- Constructor (low level) and fields --*/
    // Creates a new QR Code segment with the given attributes and data.
    // The character count (numChars) must agree with the mode and the bit buffer length,
    // but the constraint isn't checked. The given bit buffer is cloned and stored.
    constructor(t, n, r) {
      if (this.mode = t, this.numChars = n, this.bitData = r, n < 0)
        throw new RangeError("Invalid argument");
      this.bitData = r.slice();
    }
    /*-- Static factory functions (mid level) --*/
    // Returns a segment representing the given binary data encoded in
    // byte mode. All input byte arrays are acceptable. Any text string
    // can be converted to UTF-8 bytes and encoded as a byte mode segment.
    static makeBytes(t) {
      let n = [];
      for (const r of t)
        s(r, 8, n);
      return new M(M.Mode.BYTE, t.length, n);
    }
    // Returns a segment representing the given string of decimal digits encoded in numeric mode.
    static makeNumeric(t) {
      if (!M.isNumeric(t))
        throw new RangeError("String contains non-numeric characters");
      let n = [];
      for (let r = 0; r < t.length; ) {
        const o = Math.min(t.length - r, 3);
        s(parseInt(t.substring(r, r + o), 10), o * 3 + 1, n), r += o;
      }
      return new M(M.Mode.NUMERIC, t.length, n);
    }
    // Returns a segment representing the given text string encoded in alphanumeric mode.
    // The characters allowed are: 0 to 9, A to Z (uppercase only), space,
    // dollar, percent, asterisk, plus, hyphen, period, slash, colon.
    static makeAlphanumeric(t) {
      if (!M.isAlphanumeric(t))
        throw new RangeError("String contains unencodable characters in alphanumeric mode");
      let n = [], r;
      for (r = 0; r + 2 <= t.length; r += 2) {
        let o = M.ALPHANUMERIC_CHARSET.indexOf(t.charAt(r)) * 45;
        o += M.ALPHANUMERIC_CHARSET.indexOf(t.charAt(r + 1)), s(o, 11, n);
      }
      return r < t.length && s(M.ALPHANUMERIC_CHARSET.indexOf(t.charAt(r)), 6, n), new M(M.Mode.ALPHANUMERIC, t.length, n);
    }
    // Returns a new mutable list of zero or more segments to represent the given Unicode text string.
    // The result may use various segment modes and switch modes to optimize the length of the bit stream.
    static makeSegments(t) {
      return t == "" ? [] : M.isNumeric(t) ? [M.makeNumeric(t)] : M.isAlphanumeric(t) ? [M.makeAlphanumeric(t)] : [M.makeBytes(M.toUtf8ByteArray(t))];
    }
    // Returns a segment representing an Extended Channel Interpretation
    // (ECI) designator with the given assignment value.
    static makeEci(t) {
      let n = [];
      if (t < 0)
        throw new RangeError("ECI assignment value out of range");
      if (t < 128)
        s(t, 8, n);
      else if (t < 16384)
        s(2, 2, n), s(t, 14, n);
      else if (t < 1e6)
        s(6, 3, n), s(t, 21, n);
      else
        throw new RangeError("ECI assignment value out of range");
      return new M(M.Mode.ECI, 0, n);
    }
    // Tests whether the given string can be encoded as a segment in numeric mode.
    // A string is encodable iff each character is in the range 0 to 9.
    static isNumeric(t) {
      return M.NUMERIC_REGEX.test(t);
    }
    // Tests whether the given string can be encoded as a segment in alphanumeric mode.
    // A string is encodable iff each character is in the following set: 0 to 9, A to Z
    // (uppercase only), space, dollar, percent, asterisk, plus, hyphen, period, slash, colon.
    static isAlphanumeric(t) {
      return M.ALPHANUMERIC_REGEX.test(t);
    }
    /*-- Methods --*/
    // Returns a new copy of the data bits of this segment.
    getData() {
      return this.bitData.slice();
    }
    // (Package-private) Calculates and returns the number of bits needed to encode the given segments at
    // the given version. The result is infinity if a segment has too many characters to fit its length field.
    static getTotalBits(t, n) {
      let r = 0;
      for (const o of t) {
        const i = o.mode.numCharCountBits(n);
        if (o.numChars >= 1 << i)
          return 1 / 0;
        r += 4 + i + o.bitData.length;
      }
      return r;
    }
    // Returns a new array of bytes representing the given string encoded in UTF-8.
    static toUtf8ByteArray(t) {
      t = encodeURI(t);
      let n = [];
      for (let r = 0; r < t.length; r++)
        t.charAt(r) != "%" ? n.push(t.charCodeAt(r)) : (n.push(parseInt(t.substring(r + 1, r + 3), 16)), r += 2);
      return n;
    }
  };
  m.NUMERIC_REGEX = /^[0-9]*$/, m.ALPHANUMERIC_REGEX = /^[A-Z0-9 $%*+.\/:-]*$/, m.ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";
  let O = m;
  d.QrSegment = m;
})(Q || (Q = {}));
((d) => {
  ((l) => {
    const s = class {
      // The QR Code can tolerate about 30% erroneous codewords
      /*-- Constructor and fields --*/
      constructor(p, m) {
        this.ordinal = p, this.formatBits = m;
      }
    };
    s.LOW = new s(0, 1), s.MEDIUM = new s(1, 0), s.QUARTILE = new s(2, 3), s.HIGH = new s(3, 2), l.Ecc = s;
  })(d.QrCode || (d.QrCode = {}));
})(Q || (Q = {}));
((d) => {
  ((l) => {
    const s = class {
      /*-- Constructor and fields --*/
      constructor(p, m) {
        this.modeBits = p, this.numBitsCharCount = m;
      }
      /*-- Method --*/
      // (Package-private) Returns the bit width of the character count field for a segment in
      // this mode in a QR Code at the given version number. The result is in the range [0, 16].
      numCharCountBits(p) {
        return this.numBitsCharCount[Math.floor((p + 7) / 17)];
      }
    };
    s.NUMERIC = new s(1, [10, 12, 14]), s.ALPHANUMERIC = new s(2, [9, 11, 13]), s.BYTE = new s(4, [8, 16, 16]), s.KANJI = new s(8, [8, 10, 12]), s.ECI = new s(7, [0, 0, 0]), l.Mode = s;
  })(d.QrSegment || (d.QrSegment = {}));
})(Q || (Q = {}));
var J = Q;
/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */
var $t = {
  L: J.QrCode.Ecc.LOW,
  M: J.QrCode.Ecc.MEDIUM,
  Q: J.QrCode.Ecc.QUARTILE,
  H: J.QrCode.Ecc.HIGH
}, qe = 128, Ze = "L", et = "#FFFFFF", tt = "#000000", rt = !1, nt = 1, Yt = 4, Wt = 0, Vt = 0.1;
function ot(d, l = 0) {
  const s = [];
  return d.forEach(function(h, p) {
    let m = null;
    h.forEach(function(O, R) {
      if (!O && m !== null) {
        s.push(
          `M${m + l} ${p + l}h${R - m}v1H${m + l}z`
        ), m = null;
        return;
      }
      if (R === h.length - 1) {
        if (!O)
          return;
        m === null ? s.push(`M${R + l},${p + l} h1v1H${R + l}z`) : s.push(
          `M${m + l},${p + l} h${R + 1 - m}v1H${m + l}z`
        );
        return;
      }
      O && m === null && (m = R);
    });
  }), s.join("");
}
function it(d, l) {
  return d.slice().map((s, h) => h < l.y || h >= l.y + l.h ? s : s.map((p, m) => m < l.x || m >= l.x + l.w ? p : !1));
}
function Qt(d, l, s, h) {
  if (h == null)
    return null;
  const p = d.length + s * 2, m = Math.floor(l * Vt), O = p / l, R = (h.width || m) * O, t = (h.height || m) * O, n = h.x == null ? d.length / 2 - R / 2 : h.x * O, r = h.y == null ? d.length / 2 - t / 2 : h.y * O, o = h.opacity == null ? 1 : h.opacity;
  let i = null;
  if (h.excavate) {
    let u = Math.floor(n), b = Math.floor(r), E = Math.ceil(R + n - u), D = Math.ceil(t + r - b);
    i = { x: u, y: b, w: E, h: D };
  }
  const f = h.crossOrigin;
  return { x: n, y: r, h: t, w: R, excavation: i, opacity: o, crossOrigin: f };
}
function Ht(d, l) {
  return l != null ? Math.max(Math.floor(l), 0) : d ? Yt : Wt;
}
function at({
  value: d,
  level: l,
  minVersion: s,
  includeMargin: h,
  marginSize: p,
  imageSettings: m,
  size: O,
  boostLevel: R
}) {
  let t = T.useMemo(() => {
    const u = (Array.isArray(d) ? d : [d]).reduce((b, E) => (b.push(...J.QrSegment.makeSegments(E)), b), []);
    return J.QrCode.encodeSegments(
      u,
      $t[l],
      s,
      void 0,
      void 0,
      R
    );
  }, [d, l, s, R]);
  const { cells: n, margin: r, numCells: o, calculatedImageSettings: i } = T.useMemo(() => {
    let f = t.getModules();
    const u = Ht(h, p), b = f.length + u * 2, E = Qt(
      f,
      O,
      u,
      m
    );
    return {
      cells: f,
      margin: u,
      numCells: b,
      calculatedImageSettings: E
    };
  }, [t, O, m, h, p]);
  return {
    qrcode: t,
    margin: r,
    cells: n,
    numCells: o,
    calculatedImageSettings: i
  };
}
var Gt = function() {
  try {
    new Path2D().addPath(new Path2D());
  } catch {
    return !1;
  }
  return !0;
}(), Kt = T.forwardRef(
  function(l, s) {
    const h = l, {
      value: p,
      size: m = qe,
      level: O = Ze,
      bgColor: R = et,
      fgColor: t = tt,
      includeMargin: n = rt,
      minVersion: r = nt,
      boostLevel: o,
      marginSize: i,
      imageSettings: f
    } = h, b = Ae(h, [
      "value",
      "size",
      "level",
      "bgColor",
      "fgColor",
      "includeMargin",
      "minVersion",
      "boostLevel",
      "marginSize",
      "imageSettings"
    ]), { style: E } = b, D = Ae(b, ["style"]), x = f == null ? void 0 : f.src, v = T.useRef(null), A = T.useRef(null), z = T.useCallback(
      (k) => {
        v.current = k, typeof s == "function" ? s(k) : s && (s.current = k);
      },
      [s]
    ), [H, ae] = T.useState(!1), { margin: W, cells: q, numCells: G, calculatedImageSettings: U } = at({
      value: p,
      level: O,
      minVersion: r,
      boostLevel: o,
      includeMargin: n,
      marginSize: i,
      imageSettings: f,
      size: m
    });
    T.useEffect(() => {
      if (v.current != null) {
        const k = v.current, j = k.getContext("2d");
        if (!j)
          return;
        let $ = q;
        const Y = A.current, ee = U != null && Y !== null && Y.complete && Y.naturalHeight !== 0 && Y.naturalWidth !== 0;
        ee && U.excavation != null && ($ = it(
          q,
          U.excavation
        ));
        const te = window.devicePixelRatio || 1;
        k.height = k.width = m * te;
        const re = m / G * te;
        j.scale(re, re), j.fillStyle = R, j.fillRect(0, 0, G, G), j.fillStyle = t, Gt ? j.fill(new Path2D(ot($, W))) : q.forEach(function(se, le) {
          se.forEach(function(ce, ue) {
            ce && j.fillRect(ue + W, le + W, 1, 1);
          });
        }), U && (j.globalAlpha = U.opacity), ee && j.drawImage(
          Y,
          U.x + W,
          U.y + W,
          U.w,
          U.h
        );
      }
    }), T.useEffect(() => {
      ae(!1);
    }, [x]);
    const pe = Me({ height: m, width: m }, E);
    let Z = null;
    return x != null && (Z = /* @__PURE__ */ T.createElement(
      "img",
      {
        src: x,
        key: x,
        style: { display: "none" },
        onLoad: () => {
          ae(!0);
        },
        ref: A,
        crossOrigin: U == null ? void 0 : U.crossOrigin
      }
    )), /* @__PURE__ */ T.createElement(T.Fragment, null, /* @__PURE__ */ T.createElement(
      "canvas",
      Me({
        style: pe,
        height: m,
        width: m,
        ref: z,
        role: "img"
      }, D)
    ), Z);
  }
);
Kt.displayName = "QRCodeCanvas";
var st = T.forwardRef(
  function(l, s) {
    const h = l, {
      value: p,
      size: m = qe,
      level: O = Ze,
      bgColor: R = et,
      fgColor: t = tt,
      includeMargin: n = rt,
      minVersion: r = nt,
      boostLevel: o,
      title: i,
      marginSize: f,
      imageSettings: u
    } = h, b = Ae(h, [
      "value",
      "size",
      "level",
      "bgColor",
      "fgColor",
      "includeMargin",
      "minVersion",
      "boostLevel",
      "title",
      "marginSize",
      "imageSettings"
    ]), { margin: E, cells: D, numCells: x, calculatedImageSettings: v } = at({
      value: p,
      level: O,
      minVersion: r,
      boostLevel: o,
      includeMargin: n,
      marginSize: f,
      imageSettings: u,
      size: m
    });
    let A = D, z = null;
    u != null && v != null && (v.excavation != null && (A = it(
      D,
      v.excavation
    )), z = /* @__PURE__ */ T.createElement(
      "image",
      {
        href: u.src,
        height: v.h,
        width: v.w,
        x: v.x + E,
        y: v.y + E,
        preserveAspectRatio: "none",
        opacity: v.opacity,
        crossOrigin: v.crossOrigin
      }
    ));
    const H = ot(A, E);
    return /* @__PURE__ */ T.createElement(
      "svg",
      Me({
        height: m,
        width: m,
        viewBox: `0 0 ${x} ${x}`,
        ref: s,
        role: "img"
      }, b),
      !!i && /* @__PURE__ */ T.createElement("title", null, i),
      /* @__PURE__ */ T.createElement(
        "path",
        {
          fill: R,
          d: `M0,0 h${x}v${x}H0z`,
          shapeRendering: "crispEdges"
        }
      ),
      /* @__PURE__ */ T.createElement("path", { fill: t, d: H, shapeRendering: "crispEdges" }),
      z
    );
  }
);
st.displayName = "QRCodeSVG";
const Xt = ({
  apiKey: d,
  productId: l,
  trigger: s
}) => {
  const [h, p] = Se(!1), [m, O] = Se(!1), [R, t] = Se(null), n = async () => {
    p(!0), O(!0);
    try {
      const o = await fetch("http://localhost:3000/api/invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: d, productId: l })
      });
      if (!o.ok)
        throw new Error("Failed to create invoice");
      const i = await o.json();
      t(i);
    } catch (r) {
      console.error("Payment Error", r);
    } finally {
      O(!1);
    }
  };
  return /* @__PURE__ */ _.jsxs(_.Fragment, { children: [
    /* @__PURE__ */ _.jsx("div", { onClick: n, className: "cursor-pointer inline-block", children: s || /* @__PURE__ */ _.jsx("button", { className: "bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center gap-2", children: /* @__PURE__ */ _.jsx("span", { children: "Pay with OmniPay" }) }) }),
    h && /* @__PURE__ */ _.jsxs("div", { className: "fixed inset-0 z-[9999] flex items-center justify-center p-4", children: [
      /* @__PURE__ */ _.jsx(
        "div",
        {
          className: "absolute inset-0 bg-black/50 backdrop-blur-sm",
          onClick: () => p(!1)
        }
      ),
      /* @__PURE__ */ _.jsxs("div", { className: "relative bg-white dark:bg-zinc-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 animate-in fade-in zoom-in-95 duration-200", children: [
        /* @__PURE__ */ _.jsxs("div", { className: "p-6", children: [
          /* @__PURE__ */ _.jsxs("div", { className: "flex justify-between items-center mb-6", children: [
            /* @__PURE__ */ _.jsx("h3", { className: "text-xl font-bold text-zinc-900 dark:text-white", children: "Complete Payment" }),
            /* @__PURE__ */ _.jsx(
              "button",
              {
                onClick: () => p(!1),
                className: "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
                children: "✕"
              }
            )
          ] }),
          m ? /* @__PURE__ */ _.jsxs("div", { className: "py-12 flex flex-col items-center justify-center", children: [
            /* @__PURE__ */ _.jsx("div", { className: "animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-4" }),
            /* @__PURE__ */ _.jsx("p", { className: "text-zinc-500", children: "Initializing secure checkout..." })
          ] }) : /* @__PURE__ */ _.jsxs("div", { className: "space-y-6", children: [
            /* @__PURE__ */ _.jsxs("div", { className: "bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800 flex items-center justify-between", children: [
              /* @__PURE__ */ _.jsx("span", { className: "text-zinc-500 text-sm", children: "Total Amount" }),
              /* @__PURE__ */ _.jsxs("span", { className: "text-2xl font-bold font-mono text-zinc-900 dark:text-white", children: [
                R == null ? void 0 : R.amount,
                " USDC"
              ] })
            ] }),
            /* @__PURE__ */ _.jsx("div", { className: "flex justify-center py-4 bg-white p-4 rounded-xl border-zinc-200 border", children: R != null && R.qrCodeData ? /* @__PURE__ */ _.jsx(
              st,
              {
                value: R.qrCodeData,
                size: 192,
                level: "M",
                includeMargin: !0
              }
            ) : /* @__PURE__ */ _.jsx("div", { className: "h-48 w-48 bg-zinc-100 animate-pulse rounded-lg" }) }),
            /* @__PURE__ */ _.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ _.jsx("p", { className: "text-sm text-zinc-500 mb-2", children: "Send payment to address:" }),
              /* @__PURE__ */ _.jsx("code", { className: "bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded text-xs font-mono break-all block w-full text-center", children: R == null ? void 0 : R.address })
            ] }),
            /* @__PURE__ */ _.jsx("button", { className: "w-full py-3 rounded-xl bg-green-500 text-white font-bold hover:bg-green-600 transition-colors", children: "I have sent it" })
          ] })
        ] }),
        /* @__PURE__ */ _.jsx("div", { className: "p-4 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 text-center", children: /* @__PURE__ */ _.jsxs("p", { className: "text-xs text-zinc-400 flex items-center justify-center gap-1", children: [
          "Powered by",
          " ",
          /* @__PURE__ */ _.jsx("span", { className: "font-bold text-indigo-600", children: "OmniPay" })
        ] }) })
      ] })
    ] })
  ] });
};
if (typeof window < "u" && window.OmniPayConfig) {
  const d = window.OmniPayConfig, l = document.getElementById("omnipay-root") || document.body.appendChild(document.createElement("div"));
  xe(l).render(
    /* @__PURE__ */ _.jsx(kt, { children: /* @__PURE__ */ _.jsx(Xt, { ...d }) })
  );
}
export {
  Xt as OmniPayWidget
};
