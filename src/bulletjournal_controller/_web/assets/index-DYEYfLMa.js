function fp(i,c){for(var s=0;s<c.length;s++){const d=c[s];if(typeof d!="string"&&!Array.isArray(d)){for(const p in d)if(p!=="default"&&!(p in i)){const h=Object.getOwnPropertyDescriptor(d,p);h&&Object.defineProperty(i,p,h.get?h:{enumerable:!0,get:()=>d[p]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))d(p);new MutationObserver(p=>{for(const h of p)if(h.type==="childList")for(const g of h.addedNodes)g.tagName==="LINK"&&g.rel==="modulepreload"&&d(g)}).observe(document,{childList:!0,subtree:!0});function s(p){const h={};return p.integrity&&(h.integrity=p.integrity),p.referrerPolicy&&(h.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?h.credentials="include":p.crossOrigin==="anonymous"?h.credentials="omit":h.credentials="same-origin",h}function d(p){if(p.ep)return;p.ep=!0;const h=s(p);fetch(p.href,h)}})();function Gc(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Ta={exports:{}},bl={},Ma={exports:{}},fe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ec;function pp(){if(Ec)return fe;Ec=1;var i=Symbol.for("react.element"),c=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),h=Symbol.for("react.provider"),g=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),P=Symbol.for("react.memo"),E=Symbol.for("react.lazy"),b=Symbol.iterator;function M(y){return y===null||typeof y!="object"?null:(y=b&&y[b]||y["@@iterator"],typeof y=="function"?y:null)}var L={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},U=Object.assign,A={};function O(y,R,ae){this.props=y,this.context=R,this.refs=A,this.updater=ae||L}O.prototype.isReactComponent={},O.prototype.setState=function(y,R){if(typeof y!="object"&&typeof y!="function"&&y!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,y,R,"setState")},O.prototype.forceUpdate=function(y){this.updater.enqueueForceUpdate(this,y,"forceUpdate")};function te(){}te.prototype=O.prototype;function ie(y,R,ae){this.props=y,this.context=R,this.refs=A,this.updater=ae||L}var se=ie.prototype=new te;se.constructor=ie,U(se,O.prototype),se.isPureReactComponent=!0;var pe=Array.isArray,ye=Object.prototype.hasOwnProperty,Q={current:null},oe={key:!0,ref:!0,__self:!0,__source:!0};function xe(y,R,ae){var ue,me={},he=null,ke=null;if(R!=null)for(ue in R.ref!==void 0&&(ke=R.ref),R.key!==void 0&&(he=""+R.key),R)ye.call(R,ue)&&!oe.hasOwnProperty(ue)&&(me[ue]=R[ue]);var we=arguments.length-2;if(we===1)me.children=ae;else if(1<we){for(var _e=Array(we),Ge=0;Ge<we;Ge++)_e[Ge]=arguments[Ge+2];me.children=_e}if(y&&y.defaultProps)for(ue in we=y.defaultProps,we)me[ue]===void 0&&(me[ue]=we[ue]);return{$$typeof:i,type:y,key:he,ref:ke,props:me,_owner:Q.current}}function et(y,R){return{$$typeof:i,type:y.type,key:R,ref:y.ref,props:y.props,_owner:y._owner}}function Ue(y){return typeof y=="object"&&y!==null&&y.$$typeof===i}function ht(y){var R={"=":"=0",":":"=2"};return"$"+y.replace(/[=:]/g,function(ae){return R[ae]})}var Ke=/\/+/g;function W(y,R){return typeof y=="object"&&y!==null&&y.key!=null?ht(""+y.key):R.toString(36)}function ne(y,R,ae,ue,me){var he=typeof y;(he==="undefined"||he==="boolean")&&(y=null);var ke=!1;if(y===null)ke=!0;else switch(he){case"string":case"number":ke=!0;break;case"object":switch(y.$$typeof){case i:case c:ke=!0}}if(ke)return ke=y,me=me(ke),y=ue===""?"."+W(ke,0):ue,pe(me)?(ae="",y!=null&&(ae=y.replace(Ke,"$&/")+"/"),ne(me,R,ae,"",function(Ge){return Ge})):me!=null&&(Ue(me)&&(me=et(me,ae+(!me.key||ke&&ke.key===me.key?"":(""+me.key).replace(Ke,"$&/")+"/")+y)),R.push(me)),1;if(ke=0,ue=ue===""?".":ue+":",pe(y))for(var we=0;we<y.length;we++){he=y[we];var _e=ue+W(he,we);ke+=ne(he,R,ae,_e,me)}else if(_e=M(y),typeof _e=="function")for(y=_e.call(y),we=0;!(he=y.next()).done;)he=he.value,_e=ue+W(he,we++),ke+=ne(he,R,ae,_e,me);else if(he==="object")throw R=String(y),Error("Objects are not valid as a React child (found: "+(R==="[object Object]"?"object with keys {"+Object.keys(y).join(", ")+"}":R)+"). If you meant to render a collection of children, use an array instead.");return ke}function X(y,R,ae){if(y==null)return y;var ue=[],me=0;return ne(y,ue,"","",function(he){return R.call(ae,he,me++)}),ue}function q(y){if(y._status===-1){var R=y._result;R=R(),R.then(function(ae){(y._status===0||y._status===-1)&&(y._status=1,y._result=ae)},function(ae){(y._status===0||y._status===-1)&&(y._status=2,y._result=ae)}),y._status===-1&&(y._status=0,y._result=R)}if(y._status===1)return y._result.default;throw y._result}var re={current:null},I={transition:null},J={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:I,ReactCurrentOwner:Q};function B(){throw Error("act(...) is not supported in production builds of React.")}return fe.Children={map:X,forEach:function(y,R,ae){X(y,function(){R.apply(this,arguments)},ae)},count:function(y){var R=0;return X(y,function(){R++}),R},toArray:function(y){return X(y,function(R){return R})||[]},only:function(y){if(!Ue(y))throw Error("React.Children.only expected to receive a single React element child.");return y}},fe.Component=O,fe.Fragment=s,fe.Profiler=p,fe.PureComponent=ie,fe.StrictMode=d,fe.Suspense=x,fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J,fe.act=B,fe.cloneElement=function(y,R,ae){if(y==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+y+".");var ue=U({},y.props),me=y.key,he=y.ref,ke=y._owner;if(R!=null){if(R.ref!==void 0&&(he=R.ref,ke=Q.current),R.key!==void 0&&(me=""+R.key),y.type&&y.type.defaultProps)var we=y.type.defaultProps;for(_e in R)ye.call(R,_e)&&!oe.hasOwnProperty(_e)&&(ue[_e]=R[_e]===void 0&&we!==void 0?we[_e]:R[_e])}var _e=arguments.length-2;if(_e===1)ue.children=ae;else if(1<_e){we=Array(_e);for(var Ge=0;Ge<_e;Ge++)we[Ge]=arguments[Ge+2];ue.children=we}return{$$typeof:i,type:y.type,key:me,ref:he,props:ue,_owner:ke}},fe.createContext=function(y){return y={$$typeof:g,_currentValue:y,_currentValue2:y,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},y.Provider={$$typeof:h,_context:y},y.Consumer=y},fe.createElement=xe,fe.createFactory=function(y){var R=xe.bind(null,y);return R.type=y,R},fe.createRef=function(){return{current:null}},fe.forwardRef=function(y){return{$$typeof:k,render:y}},fe.isValidElement=Ue,fe.lazy=function(y){return{$$typeof:E,_payload:{_status:-1,_result:y},_init:q}},fe.memo=function(y,R){return{$$typeof:P,type:y,compare:R===void 0?null:R}},fe.startTransition=function(y){var R=I.transition;I.transition={};try{y()}finally{I.transition=R}},fe.unstable_act=B,fe.useCallback=function(y,R){return re.current.useCallback(y,R)},fe.useContext=function(y){return re.current.useContext(y)},fe.useDebugValue=function(){},fe.useDeferredValue=function(y){return re.current.useDeferredValue(y)},fe.useEffect=function(y,R){return re.current.useEffect(y,R)},fe.useId=function(){return re.current.useId()},fe.useImperativeHandle=function(y,R,ae){return re.current.useImperativeHandle(y,R,ae)},fe.useInsertionEffect=function(y,R){return re.current.useInsertionEffect(y,R)},fe.useLayoutEffect=function(y,R){return re.current.useLayoutEffect(y,R)},fe.useMemo=function(y,R){return re.current.useMemo(y,R)},fe.useReducer=function(y,R,ae){return re.current.useReducer(y,R,ae)},fe.useRef=function(y){return re.current.useRef(y)},fe.useState=function(y){return re.current.useState(y)},fe.useSyncExternalStore=function(y,R,ae){return re.current.useSyncExternalStore(y,R,ae)},fe.useTransition=function(){return re.current.useTransition()},fe.version="18.3.1",fe}var Cc;function Ka(){return Cc||(Cc=1,Ma.exports=pp()),Ma.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pc;function mp(){if(Pc)return bl;Pc=1;var i=Ka(),c=Symbol.for("react.element"),s=Symbol.for("react.fragment"),d=Object.prototype.hasOwnProperty,p=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,h={key:!0,ref:!0,__self:!0,__source:!0};function g(k,x,P){var E,b={},M=null,L=null;P!==void 0&&(M=""+P),x.key!==void 0&&(M=""+x.key),x.ref!==void 0&&(L=x.ref);for(E in x)d.call(x,E)&&!h.hasOwnProperty(E)&&(b[E]=x[E]);if(k&&k.defaultProps)for(E in x=k.defaultProps,x)b[E]===void 0&&(b[E]=x[E]);return{$$typeof:c,type:k,key:M,ref:L,props:b,_owner:p.current}}return bl.Fragment=s,bl.jsx=g,bl.jsxs=g,bl}var Rc;function hp(){return Rc||(Rc=1,Ta.exports=mp()),Ta.exports}var a=hp(),w=Ka();const Ji=Gc(w),gp=fp({__proto__:null,default:Ji},[w]);var Ai={},Oa={exports:{}},st={},Fa={exports:{}},Da={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lc;function vp(){return Lc||(Lc=1,(function(i){function c(I,J){var B=I.length;I.push(J);e:for(;0<B;){var y=B-1>>>1,R=I[y];if(0<p(R,J))I[y]=J,I[B]=R,B=y;else break e}}function s(I){return I.length===0?null:I[0]}function d(I){if(I.length===0)return null;var J=I[0],B=I.pop();if(B!==J){I[0]=B;e:for(var y=0,R=I.length,ae=R>>>1;y<ae;){var ue=2*(y+1)-1,me=I[ue],he=ue+1,ke=I[he];if(0>p(me,B))he<R&&0>p(ke,me)?(I[y]=ke,I[he]=B,y=he):(I[y]=me,I[ue]=B,y=ue);else if(he<R&&0>p(ke,B))I[y]=ke,I[he]=B,y=he;else break e}}return J}function p(I,J){var B=I.sortIndex-J.sortIndex;return B!==0?B:I.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var h=performance;i.unstable_now=function(){return h.now()}}else{var g=Date,k=g.now();i.unstable_now=function(){return g.now()-k}}var x=[],P=[],E=1,b=null,M=3,L=!1,U=!1,A=!1,O=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,ie=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function se(I){for(var J=s(P);J!==null;){if(J.callback===null)d(P);else if(J.startTime<=I)d(P),J.sortIndex=J.expirationTime,c(x,J);else break;J=s(P)}}function pe(I){if(A=!1,se(I),!U)if(s(x)!==null)U=!0,q(ye);else{var J=s(P);J!==null&&re(pe,J.startTime-I)}}function ye(I,J){U=!1,A&&(A=!1,te(xe),xe=-1),L=!0;var B=M;try{for(se(J),b=s(x);b!==null&&(!(b.expirationTime>J)||I&&!ht());){var y=b.callback;if(typeof y=="function"){b.callback=null,M=b.priorityLevel;var R=y(b.expirationTime<=J);J=i.unstable_now(),typeof R=="function"?b.callback=R:b===s(x)&&d(x),se(J)}else d(x);b=s(x)}if(b!==null)var ae=!0;else{var ue=s(P);ue!==null&&re(pe,ue.startTime-J),ae=!1}return ae}finally{b=null,M=B,L=!1}}var Q=!1,oe=null,xe=-1,et=5,Ue=-1;function ht(){return!(i.unstable_now()-Ue<et)}function Ke(){if(oe!==null){var I=i.unstable_now();Ue=I;var J=!0;try{J=oe(!0,I)}finally{J?W():(Q=!1,oe=null)}}else Q=!1}var W;if(typeof ie=="function")W=function(){ie(Ke)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,X=ne.port2;ne.port1.onmessage=Ke,W=function(){X.postMessage(null)}}else W=function(){O(Ke,0)};function q(I){oe=I,Q||(Q=!0,W())}function re(I,J){xe=O(function(){I(i.unstable_now())},J)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(I){I.callback=null},i.unstable_continueExecution=function(){U||L||(U=!0,q(ye))},i.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):et=0<I?Math.floor(1e3/I):5},i.unstable_getCurrentPriorityLevel=function(){return M},i.unstable_getFirstCallbackNode=function(){return s(x)},i.unstable_next=function(I){switch(M){case 1:case 2:case 3:var J=3;break;default:J=M}var B=M;M=J;try{return I()}finally{M=B}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(I,J){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var B=M;M=I;try{return J()}finally{M=B}},i.unstable_scheduleCallback=function(I,J,B){var y=i.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?y+B:y):B=y,I){case 1:var R=-1;break;case 2:R=250;break;case 5:R=1073741823;break;case 4:R=1e4;break;default:R=5e3}return R=B+R,I={id:E++,callback:J,priorityLevel:I,startTime:B,expirationTime:R,sortIndex:-1},B>y?(I.sortIndex=B,c(P,I),s(x)===null&&I===s(P)&&(A?(te(xe),xe=-1):A=!0,re(pe,B-y))):(I.sortIndex=R,c(x,I),U||L||(U=!0,q(ye))),I},i.unstable_shouldYield=ht,i.unstable_wrapCallback=function(I){var J=M;return function(){var B=M;M=J;try{return I.apply(this,arguments)}finally{M=B}}}})(Da)),Da}var zc;function yp(){return zc||(zc=1,Fa.exports=vp()),Fa.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tc;function xp(){if(Tc)return st;Tc=1;var i=Ka(),c=yp();function s(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var d=new Set,p={};function h(e,t){g(e,t),g(e+"Capture",t)}function g(e,t){for(p[e]=t,e=0;e<t.length;e++)d.add(t[e])}var k=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),x=Object.prototype.hasOwnProperty,P=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,E={},b={};function M(e){return x.call(b,e)?!0:x.call(E,e)?!1:P.test(e)?b[e]=!0:(E[e]=!0,!1)}function L(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function U(e,t,n,r){if(t===null||typeof t>"u"||L(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function A(e,t,n,r,l,o,u){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=u}var O={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){O[e]=new A(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];O[t]=new A(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){O[e]=new A(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){O[e]=new A(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){O[e]=new A(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){O[e]=new A(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){O[e]=new A(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){O[e]=new A(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){O[e]=new A(e,5,!1,e.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function ie(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(te,ie);O[t]=new A(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(te,ie);O[t]=new A(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(te,ie);O[t]=new A(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){O[e]=new A(e,1,!1,e.toLowerCase(),null,!1,!1)}),O.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){O[e]=new A(e,1,!1,e.toLowerCase(),null,!0,!0)});function se(e,t,n,r){var l=O.hasOwnProperty(t)?O[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(U(t,n,l,r)&&(n=null),r||l===null?M(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var pe=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ye=Symbol.for("react.element"),Q=Symbol.for("react.portal"),oe=Symbol.for("react.fragment"),xe=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),Ue=Symbol.for("react.provider"),ht=Symbol.for("react.context"),Ke=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),X=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),re=Symbol.for("react.offscreen"),I=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=I&&e[I]||e["@@iterator"],typeof e=="function"?e:null)}var B=Object.assign,y;function R(e){if(y===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);y=t&&t[1]||""}return`
`+y+e}var ae=!1;function ue(e,t){if(!e||ae)return"";ae=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(N){var r=N}Reflect.construct(e,[],t)}else{try{t.call()}catch(N){r=N}e.call(t.prototype)}else{try{throw Error()}catch(N){r=N}e()}}catch(N){if(N&&r&&typeof N.stack=="string"){for(var l=N.stack.split(`
`),o=r.stack.split(`
`),u=l.length-1,f=o.length-1;1<=u&&0<=f&&l[u]!==o[f];)f--;for(;1<=u&&0<=f;u--,f--)if(l[u]!==o[f]){if(u!==1||f!==1)do if(u--,f--,0>f||l[u]!==o[f]){var m=`
`+l[u].replace(" at new "," at ");return e.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",e.displayName)),m}while(1<=u&&0<=f);break}}}finally{ae=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?R(e):""}function me(e){switch(e.tag){case 5:return R(e.type);case 16:return R("Lazy");case 13:return R("Suspense");case 19:return R("SuspenseList");case 0:case 2:case 15:return e=ue(e.type,!1),e;case 11:return e=ue(e.type.render,!1),e;case 1:return e=ue(e.type,!0),e;default:return""}}function he(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case oe:return"Fragment";case Q:return"Portal";case et:return"Profiler";case xe:return"StrictMode";case W:return"Suspense";case ne:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ht:return(e.displayName||"Context")+".Consumer";case Ue:return(e._context.displayName||"Context")+".Provider";case Ke:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case X:return t=e.displayName||null,t!==null?t:he(e.type)||"Memo";case q:t=e._payload,e=e._init;try{return he(e(t))}catch{}}return null}function ke(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return he(t);case 8:return t===xe?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function we(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _e(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ge(e){var t=_e(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){r=""+u,o.call(this,u)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(u){r=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Pn(e){e._valueTracker||(e._valueTracker=Ge(e))}function tr(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=_e(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Rn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ln(e,t){var n=t.checked;return B({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Yt(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=we(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ut(e,t){t=t.checked,t!=null&&se(e,"checked",t,!1)}function zn(e,t){ut(e,t);var n=we(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?nr(e,t.type,n):t.hasOwnProperty("defaultValue")&&nr(e,t.type,we(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ct(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function nr(e,t,n){(t!=="number"||Rn(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Tn=Array.isArray;function Xt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+we(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function It(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(s(91));return B({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Lt(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(s(92));if(Tn(n)){if(1<n.length)throw Error(s(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:we(n)}}function Mn(e,t){var n=we(t.value),r=we(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Tr(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Mr(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function On(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Mr(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var _t,Or=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(_t=_t||document.createElement("div"),_t.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=_t.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function qt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Zt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},en=["Webkit","ms","Moz","O"];Object.keys(Zt).forEach(function(e){en.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Zt[t]=Zt[e]})});function Fr(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Zt.hasOwnProperty(e)&&Zt[e]?(""+t).trim():t+"px"}function tn(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Fr(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var Gi=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dr(e,t){if(t){if(Gi[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(s(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(s(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(s(61))}if(t.style!=null&&typeof t.style!="object")throw Error(s(62))}}function Ur(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ir=null;function Ar(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Br=null,nn=null,rn=null;function Ll(e){if(e=ul(e)){if(typeof Br!="function")throw Error(s(280));var t=e.stateNode;t&&(t=ti(t),Br(e.stateNode,e.type,t))}}function $r(e){nn?rn?rn.push(e):rn=[e]:nn=e}function zl(){if(nn){var e=nn,t=rn;if(rn=nn=null,Ll(e),t)for(e=0;e<t.length;e++)Ll(t[e])}}function Tl(e,t){return e(t)}function ce(){}var zt=!1;function Be(e,t,n){if(zt)return e(t,n);zt=!0;try{return Tl(e,t,n)}finally{zt=!1,(nn!==null||rn!==null)&&(ce(),zl())}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=ti(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(s(231,t,typeof n));return n}var Wr=!1;if(k)try{var Dn={};Object.defineProperty(Dn,"passive",{get:function(){Wr=!0}}),window.addEventListener("test",Dn,Dn),window.removeEventListener("test",Dn,Dn)}catch{Wr=!1}function Ml(e,t,n,r,l,o,u,f,m){var N=Array.prototype.slice.call(arguments,3);try{t.apply(n,N)}catch(T){this.onError(T)}}var Un=!1,ln=null,gt=!1,Vr=null,Yi={onError:function(e){Un=!0,ln=e}};function In(e,t,n,r,l,o,u,f,m){Un=!1,ln=null,Ml.apply(Yi,arguments)}function Xi(e,t,n,r,l,o,u,f,m){if(In.apply(this,arguments),Un){if(Un){var N=ln;Un=!1,ln=null}else throw Error(s(198));gt||(gt=!0,Vr=N)}}function At(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function S(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function C(e){if(At(e)!==e)throw Error(s(188))}function H(e){var t=e.alternate;if(!t){if(t=At(e),t===null)throw Error(s(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return C(l),e;if(o===r)return C(l),t;o=o.sibling}throw Error(s(188))}if(n.return!==r.return)n=l,r=o;else{for(var u=!1,f=l.child;f;){if(f===n){u=!0,n=l,r=o;break}if(f===r){u=!0,r=l,n=o;break}f=f.sibling}if(!u){for(f=o.child;f;){if(f===n){u=!0,n=o,r=l;break}if(f===r){u=!0,r=o,n=l;break}f=f.sibling}if(!u)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function de(e){return e=H(e),e!==null?Le(e):null}function Le(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Le(e);if(t!==null)return t;e=e.sibling}return null}var ze=c.unstable_scheduleCallback,An=c.unstable_cancelCallback,jd=c.unstable_shouldYield,_d=c.unstable_requestPaint,Te=c.unstable_now,bd=c.unstable_getCurrentPriorityLevel,qi=c.unstable_ImmediatePriority,ns=c.unstable_UserBlockingPriority,Ol=c.unstable_NormalPriority,Sd=c.unstable_LowPriority,rs=c.unstable_IdlePriority,Fl=null,Tt=null;function Nd(e){if(Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(Fl,e,void 0,(e.current.flags&128)===128)}catch{}}var bt=Math.clz32?Math.clz32:Pd,Ed=Math.log,Cd=Math.LN2;function Pd(e){return e>>>=0,e===0?32:31-(Ed(e)/Cd|0)|0}var Dl=64,Ul=4194304;function Hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Il(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,u=n&268435455;if(u!==0){var f=u&~l;f!==0?r=Hr(f):(o&=u,o!==0&&(r=Hr(o)))}else u=n&~l,u!==0?r=Hr(u):o!==0&&(r=Hr(o));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-bt(t),l=1<<n,r|=e[n],t&=~l;return r}function Rd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ld(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var u=31-bt(o),f=1<<u,m=l[u];m===-1?((f&n)===0||(f&r)!==0)&&(l[u]=Rd(f,t)):m<=t&&(e.expiredLanes|=f),o&=~f}}function Zi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function ls(){var e=Dl;return Dl<<=1,(Dl&4194240)===0&&(Dl=64),e}function eo(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Qr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-bt(t),e[t]=n}function zd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-bt(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function to(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-bt(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var je=0;function is(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var os,no,as,ss,us,ro=!1,Al=[],on=null,an=null,sn=null,Jr=new Map,Kr=new Map,un=[],Td="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function cs(e,t){switch(e){case"focusin":case"focusout":on=null;break;case"dragenter":case"dragleave":an=null;break;case"mouseover":case"mouseout":sn=null;break;case"pointerover":case"pointerout":Jr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Kr.delete(t.pointerId)}}function Gr(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=ul(t),t!==null&&no(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Md(e,t,n,r,l){switch(t){case"focusin":return on=Gr(on,e,t,n,r,l),!0;case"dragenter":return an=Gr(an,e,t,n,r,l),!0;case"mouseover":return sn=Gr(sn,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return Jr.set(o,Gr(Jr.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,Kr.set(o,Gr(Kr.get(o)||null,e,t,n,r,l)),!0}return!1}function ds(e){var t=Bn(e.target);if(t!==null){var n=At(t);if(n!==null){if(t=n.tag,t===13){if(t=S(n),t!==null){e.blockedOn=t,us(e.priority,function(){as(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Bl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=io(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ir=r,n.target.dispatchEvent(r),Ir=null}else return t=ul(n),t!==null&&no(t),e.blockedOn=n,!1;t.shift()}return!0}function fs(e,t,n){Bl(e)&&n.delete(t)}function Od(){ro=!1,on!==null&&Bl(on)&&(on=null),an!==null&&Bl(an)&&(an=null),sn!==null&&Bl(sn)&&(sn=null),Jr.forEach(fs),Kr.forEach(fs)}function Yr(e,t){e.blockedOn===t&&(e.blockedOn=null,ro||(ro=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Od)))}function Xr(e){function t(l){return Yr(l,e)}if(0<Al.length){Yr(Al[0],e);for(var n=1;n<Al.length;n++){var r=Al[n];r.blockedOn===e&&(r.blockedOn=null)}}for(on!==null&&Yr(on,e),an!==null&&Yr(an,e),sn!==null&&Yr(sn,e),Jr.forEach(t),Kr.forEach(t),n=0;n<un.length;n++)r=un[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<un.length&&(n=un[0],n.blockedOn===null);)ds(n),n.blockedOn===null&&un.shift()}var rr=pe.ReactCurrentBatchConfig,$l=!0;function Fd(e,t,n,r){var l=je,o=rr.transition;rr.transition=null;try{je=1,lo(e,t,n,r)}finally{je=l,rr.transition=o}}function Dd(e,t,n,r){var l=je,o=rr.transition;rr.transition=null;try{je=4,lo(e,t,n,r)}finally{je=l,rr.transition=o}}function lo(e,t,n,r){if($l){var l=io(e,t,n,r);if(l===null)_o(e,t,r,Wl,n),cs(e,r);else if(Md(l,e,t,n,r))r.stopPropagation();else if(cs(e,r),t&4&&-1<Td.indexOf(e)){for(;l!==null;){var o=ul(l);if(o!==null&&os(o),o=io(e,t,n,r),o===null&&_o(e,t,r,Wl,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else _o(e,t,r,null,n)}}var Wl=null;function io(e,t,n,r){if(Wl=null,e=Ar(r),e=Bn(e),e!==null)if(t=At(e),t===null)e=null;else if(n=t.tag,n===13){if(e=S(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Wl=e,null}function ps(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(bd()){case qi:return 1;case ns:return 4;case Ol:case Sd:return 16;case rs:return 536870912;default:return 16}default:return 16}}var cn=null,oo=null,Vl=null;function ms(){if(Vl)return Vl;var e,t=oo,n=t.length,r,l="value"in cn?cn.value:cn.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var u=n-e;for(r=1;r<=u&&t[n-r]===l[o-r];r++);return Vl=l.slice(e,1<r?1-r:void 0)}function Hl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ql(){return!0}function hs(){return!1}function dt(e){function t(n,r,l,o,u){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(n=e[f],this[f]=n?n(o):o[f]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ql:hs,this.isPropagationStopped=hs,this}return B(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ql)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ql)},persist:function(){},isPersistent:Ql}),t}var lr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ao=dt(lr),qr=B({},lr,{view:0,detail:0}),Ud=dt(qr),so,uo,Zr,Jl=B({},qr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Zr&&(Zr&&e.type==="mousemove"?(so=e.screenX-Zr.screenX,uo=e.screenY-Zr.screenY):uo=so=0,Zr=e),so)},movementY:function(e){return"movementY"in e?e.movementY:uo}}),gs=dt(Jl),Id=B({},Jl,{dataTransfer:0}),Ad=dt(Id),Bd=B({},qr,{relatedTarget:0}),co=dt(Bd),$d=B({},lr,{animationName:0,elapsedTime:0,pseudoElement:0}),Wd=dt($d),Vd=B({},lr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Hd=dt(Vd),Qd=B({},lr,{data:0}),vs=dt(Qd),Jd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Gd[e])?!!t[e]:!1}function fo(){return Yd}var Xd=B({},qr,{key:function(e){if(e.key){var t=Jd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Hl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Kd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fo,charCode:function(e){return e.type==="keypress"?Hl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Hl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qd=dt(Xd),Zd=B({},Jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ys=dt(Zd),ef=B({},qr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fo}),tf=dt(ef),nf=B({},lr,{propertyName:0,elapsedTime:0,pseudoElement:0}),rf=dt(nf),lf=B({},Jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),of=dt(lf),af=[9,13,27,32],po=k&&"CompositionEvent"in window,el=null;k&&"documentMode"in document&&(el=document.documentMode);var sf=k&&"TextEvent"in window&&!el,xs=k&&(!po||el&&8<el&&11>=el),ws=" ",ks=!1;function js(e,t){switch(e){case"keyup":return af.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _s(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ir=!1;function uf(e,t){switch(e){case"compositionend":return _s(t);case"keypress":return t.which!==32?null:(ks=!0,ws);case"textInput":return e=t.data,e===ws&&ks?null:e;default:return null}}function cf(e,t){if(ir)return e==="compositionend"||!po&&js(e,t)?(e=ms(),Vl=oo=cn=null,ir=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xs&&t.locale!=="ko"?null:t.data;default:return null}}var df={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!df[e.type]:t==="textarea"}function Ss(e,t,n,r){$r(r),t=ql(t,"onChange"),0<t.length&&(n=new ao("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var tl=null,nl=null;function ff(e){Ws(e,0)}function Kl(e){var t=cr(e);if(tr(t))return e}function pf(e,t){if(e==="change")return t}var Ns=!1;if(k){var mo;if(k){var ho="oninput"in document;if(!ho){var Es=document.createElement("div");Es.setAttribute("oninput","return;"),ho=typeof Es.oninput=="function"}mo=ho}else mo=!1;Ns=mo&&(!document.documentMode||9<document.documentMode)}function Cs(){tl&&(tl.detachEvent("onpropertychange",Ps),nl=tl=null)}function Ps(e){if(e.propertyName==="value"&&Kl(nl)){var t=[];Ss(t,nl,e,Ar(e)),Be(ff,t)}}function mf(e,t,n){e==="focusin"?(Cs(),tl=t,nl=n,tl.attachEvent("onpropertychange",Ps)):e==="focusout"&&Cs()}function hf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Kl(nl)}function gf(e,t){if(e==="click")return Kl(t)}function vf(e,t){if(e==="input"||e==="change")return Kl(t)}function yf(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var St=typeof Object.is=="function"?Object.is:yf;function rl(e,t){if(St(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!x.call(t,l)||!St(e[l],t[l]))return!1}return!0}function Rs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ls(e,t){var n=Rs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Rs(n)}}function zs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ts(){for(var e=window,t=Rn();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rn(e.document)}return t}function go(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function xf(e){var t=Ts(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&zs(n.ownerDocument.documentElement,n)){if(r!==null&&go(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=Ls(n,o);var u=Ls(n,r);l&&u&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==u.node||e.focusOffset!==u.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(u.node,u.offset)):(t.setEnd(u.node,u.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var wf=k&&"documentMode"in document&&11>=document.documentMode,or=null,vo=null,ll=null,yo=!1;function Ms(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;yo||or==null||or!==Rn(r)||(r=or,"selectionStart"in r&&go(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ll&&rl(ll,r)||(ll=r,r=ql(vo,"onSelect"),0<r.length&&(t=new ao("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=or)))}function Gl(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ar={animationend:Gl("Animation","AnimationEnd"),animationiteration:Gl("Animation","AnimationIteration"),animationstart:Gl("Animation","AnimationStart"),transitionend:Gl("Transition","TransitionEnd")},xo={},Os={};k&&(Os=document.createElement("div").style,"AnimationEvent"in window||(delete ar.animationend.animation,delete ar.animationiteration.animation,delete ar.animationstart.animation),"TransitionEvent"in window||delete ar.transitionend.transition);function Yl(e){if(xo[e])return xo[e];if(!ar[e])return e;var t=ar[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Os)return xo[e]=t[n];return e}var Fs=Yl("animationend"),Ds=Yl("animationiteration"),Us=Yl("animationstart"),Is=Yl("transitionend"),As=new Map,Bs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dn(e,t){As.set(e,t),h(t,[e])}for(var wo=0;wo<Bs.length;wo++){var ko=Bs[wo],kf=ko.toLowerCase(),jf=ko[0].toUpperCase()+ko.slice(1);dn(kf,"on"+jf)}dn(Fs,"onAnimationEnd"),dn(Ds,"onAnimationIteration"),dn(Us,"onAnimationStart"),dn("dblclick","onDoubleClick"),dn("focusin","onFocus"),dn("focusout","onBlur"),dn(Is,"onTransitionEnd"),g("onMouseEnter",["mouseout","mouseover"]),g("onMouseLeave",["mouseout","mouseover"]),g("onPointerEnter",["pointerout","pointerover"]),g("onPointerLeave",["pointerout","pointerover"]),h("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),h("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),h("onBeforeInput",["compositionend","keypress","textInput","paste"]),h("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),h("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var il="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),_f=new Set("cancel close invalid load scroll toggle".split(" ").concat(il));function $s(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,Xi(r,t,void 0,e),e.currentTarget=null}function Ws(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var u=r.length-1;0<=u;u--){var f=r[u],m=f.instance,N=f.currentTarget;if(f=f.listener,m!==o&&l.isPropagationStopped())break e;$s(l,f,N),o=m}else for(u=0;u<r.length;u++){if(f=r[u],m=f.instance,N=f.currentTarget,f=f.listener,m!==o&&l.isPropagationStopped())break e;$s(l,f,N),o=m}}}if(gt)throw e=Vr,gt=!1,Vr=null,e}function Se(e,t){var n=t[Po];n===void 0&&(n=t[Po]=new Set);var r=e+"__bubble";n.has(r)||(Vs(t,e,2,!1),n.add(r))}function jo(e,t,n){var r=0;t&&(r|=4),Vs(n,e,r,t)}var Xl="_reactListening"+Math.random().toString(36).slice(2);function ol(e){if(!e[Xl]){e[Xl]=!0,d.forEach(function(n){n!=="selectionchange"&&(_f.has(n)||jo(n,!1,e),jo(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Xl]||(t[Xl]=!0,jo("selectionchange",!1,t))}}function Vs(e,t,n,r){switch(ps(t)){case 1:var l=Fd;break;case 4:l=Dd;break;default:l=lo}n=l.bind(null,t,n,e),l=void 0,!Wr||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function _o(e,t,n,r,l){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var u=r.tag;if(u===3||u===4){var f=r.stateNode.containerInfo;if(f===l||f.nodeType===8&&f.parentNode===l)break;if(u===4)for(u=r.return;u!==null;){var m=u.tag;if((m===3||m===4)&&(m=u.stateNode.containerInfo,m===l||m.nodeType===8&&m.parentNode===l))return;u=u.return}for(;f!==null;){if(u=Bn(f),u===null)return;if(m=u.tag,m===5||m===6){r=o=u;continue e}f=f.parentNode}}r=r.return}Be(function(){var N=o,T=Ar(n),F=[];e:{var z=As.get(e);if(z!==void 0){var $=ao,K=e;switch(e){case"keypress":if(Hl(n)===0)break e;case"keydown":case"keyup":$=qd;break;case"focusin":K="focus",$=co;break;case"focusout":K="blur",$=co;break;case"beforeblur":case"afterblur":$=co;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=gs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=Ad;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=tf;break;case Fs:case Ds:case Us:$=Wd;break;case Is:$=rf;break;case"scroll":$=Ud;break;case"wheel":$=of;break;case"copy":case"cut":case"paste":$=Hd;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=ys}var G=(t&4)!==0,Me=!G&&e==="scroll",j=G?z!==null?z+"Capture":null:z;G=[];for(var v=N,_;v!==null;){_=v;var D=_.stateNode;if(_.tag===5&&D!==null&&(_=D,j!==null&&(D=Fn(v,j),D!=null&&G.push(al(v,D,_)))),Me)break;v=v.return}0<G.length&&(z=new $(z,K,null,n,T),F.push({event:z,listeners:G}))}}if((t&7)===0){e:{if(z=e==="mouseover"||e==="pointerover",$=e==="mouseout"||e==="pointerout",z&&n!==Ir&&(K=n.relatedTarget||n.fromElement)&&(Bn(K)||K[Bt]))break e;if(($||z)&&(z=T.window===T?T:(z=T.ownerDocument)?z.defaultView||z.parentWindow:window,$?(K=n.relatedTarget||n.toElement,$=N,K=K?Bn(K):null,K!==null&&(Me=At(K),K!==Me||K.tag!==5&&K.tag!==6)&&(K=null)):($=null,K=N),$!==K)){if(G=gs,D="onMouseLeave",j="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(G=ys,D="onPointerLeave",j="onPointerEnter",v="pointer"),Me=$==null?z:cr($),_=K==null?z:cr(K),z=new G(D,v+"leave",$,n,T),z.target=Me,z.relatedTarget=_,D=null,Bn(T)===N&&(G=new G(j,v+"enter",K,n,T),G.target=_,G.relatedTarget=Me,D=G),Me=D,$&&K)t:{for(G=$,j=K,v=0,_=G;_;_=sr(_))v++;for(_=0,D=j;D;D=sr(D))_++;for(;0<v-_;)G=sr(G),v--;for(;0<_-v;)j=sr(j),_--;for(;v--;){if(G===j||j!==null&&G===j.alternate)break t;G=sr(G),j=sr(j)}G=null}else G=null;$!==null&&Hs(F,z,$,G,!1),K!==null&&Me!==null&&Hs(F,Me,K,G,!0)}}e:{if(z=N?cr(N):window,$=z.nodeName&&z.nodeName.toLowerCase(),$==="select"||$==="input"&&z.type==="file")var Y=pf;else if(bs(z))if(Ns)Y=vf;else{Y=hf;var Z=mf}else($=z.nodeName)&&$.toLowerCase()==="input"&&(z.type==="checkbox"||z.type==="radio")&&(Y=gf);if(Y&&(Y=Y(e,N))){Ss(F,Y,n,T);break e}Z&&Z(e,z,N),e==="focusout"&&(Z=z._wrapperState)&&Z.controlled&&z.type==="number"&&nr(z,"number",z.value)}switch(Z=N?cr(N):window,e){case"focusin":(bs(Z)||Z.contentEditable==="true")&&(or=Z,vo=N,ll=null);break;case"focusout":ll=vo=or=null;break;case"mousedown":yo=!0;break;case"contextmenu":case"mouseup":case"dragend":yo=!1,Ms(F,n,T);break;case"selectionchange":if(wf)break;case"keydown":case"keyup":Ms(F,n,T)}var ee;if(po)e:{switch(e){case"compositionstart":var le="onCompositionStart";break e;case"compositionend":le="onCompositionEnd";break e;case"compositionupdate":le="onCompositionUpdate";break e}le=void 0}else ir?js(e,n)&&(le="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(le="onCompositionStart");le&&(xs&&n.locale!=="ko"&&(ir||le!=="onCompositionStart"?le==="onCompositionEnd"&&ir&&(ee=ms()):(cn=T,oo="value"in cn?cn.value:cn.textContent,ir=!0)),Z=ql(N,le),0<Z.length&&(le=new vs(le,e,null,n,T),F.push({event:le,listeners:Z}),ee?le.data=ee:(ee=_s(n),ee!==null&&(le.data=ee)))),(ee=sf?uf(e,n):cf(e,n))&&(N=ql(N,"onBeforeInput"),0<N.length&&(T=new vs("onBeforeInput","beforeinput",null,n,T),F.push({event:T,listeners:N}),T.data=ee))}Ws(F,t)})}function al(e,t,n){return{instance:e,listener:t,currentTarget:n}}function ql(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=Fn(e,n),o!=null&&r.unshift(al(e,o,l)),o=Fn(e,t),o!=null&&r.push(al(e,o,l))),e=e.return}return r}function sr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Hs(e,t,n,r,l){for(var o=t._reactName,u=[];n!==null&&n!==r;){var f=n,m=f.alternate,N=f.stateNode;if(m!==null&&m===r)break;f.tag===5&&N!==null&&(f=N,l?(m=Fn(n,o),m!=null&&u.unshift(al(n,m,f))):l||(m=Fn(n,o),m!=null&&u.push(al(n,m,f)))),n=n.return}u.length!==0&&e.push({event:t,listeners:u})}var bf=/\r\n?/g,Sf=/\u0000|\uFFFD/g;function Qs(e){return(typeof e=="string"?e:""+e).replace(bf,`
`).replace(Sf,"")}function Zl(e,t,n){if(t=Qs(t),Qs(e)!==t&&n)throw Error(s(425))}function ei(){}var bo=null,So=null;function No(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Eo=typeof setTimeout=="function"?setTimeout:void 0,Nf=typeof clearTimeout=="function"?clearTimeout:void 0,Js=typeof Promise=="function"?Promise:void 0,Ef=typeof queueMicrotask=="function"?queueMicrotask:typeof Js<"u"?function(e){return Js.resolve(null).then(e).catch(Cf)}:Eo;function Cf(e){setTimeout(function(){throw e})}function Co(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Xr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Xr(t)}function fn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Ks(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var ur=Math.random().toString(36).slice(2),Mt="__reactFiber$"+ur,sl="__reactProps$"+ur,Bt="__reactContainer$"+ur,Po="__reactEvents$"+ur,Pf="__reactListeners$"+ur,Rf="__reactHandles$"+ur;function Bn(e){var t=e[Mt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Bt]||n[Mt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ks(e);e!==null;){if(n=e[Mt])return n;e=Ks(e)}return t}e=n,n=e.parentNode}return null}function ul(e){return e=e[Mt]||e[Bt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function cr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(s(33))}function ti(e){return e[sl]||null}var Ro=[],dr=-1;function pn(e){return{current:e}}function Ne(e){0>dr||(e.current=Ro[dr],Ro[dr]=null,dr--)}function be(e,t){dr++,Ro[dr]=e.current,e.current=t}var mn={},Ye=pn(mn),rt=pn(!1),$n=mn;function fr(e,t){var n=e.type.contextTypes;if(!n)return mn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function lt(e){return e=e.childContextTypes,e!=null}function ni(){Ne(rt),Ne(Ye)}function Gs(e,t,n){if(Ye.current!==mn)throw Error(s(168));be(Ye,t),be(rt,n)}function Ys(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(s(108,ke(e)||"Unknown",l));return B({},n,r)}function ri(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||mn,$n=Ye.current,be(Ye,e),be(rt,rt.current),!0}function Xs(e,t,n){var r=e.stateNode;if(!r)throw Error(s(169));n?(e=Ys(e,t,$n),r.__reactInternalMemoizedMergedChildContext=e,Ne(rt),Ne(Ye),be(Ye,e)):Ne(rt),be(rt,n)}var $t=null,li=!1,Lo=!1;function qs(e){$t===null?$t=[e]:$t.push(e)}function Lf(e){li=!0,qs(e)}function hn(){if(!Lo&&$t!==null){Lo=!0;var e=0,t=je;try{var n=$t;for(je=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}$t=null,li=!1}catch(l){throw $t!==null&&($t=$t.slice(e+1)),ze(qi,hn),l}finally{je=t,Lo=!1}}return null}var pr=[],mr=0,ii=null,oi=0,vt=[],yt=0,Wn=null,Wt=1,Vt="";function Vn(e,t){pr[mr++]=oi,pr[mr++]=ii,ii=e,oi=t}function Zs(e,t,n){vt[yt++]=Wt,vt[yt++]=Vt,vt[yt++]=Wn,Wn=e;var r=Wt;e=Vt;var l=32-bt(r)-1;r&=~(1<<l),n+=1;var o=32-bt(t)+l;if(30<o){var u=l-l%5;o=(r&(1<<u)-1).toString(32),r>>=u,l-=u,Wt=1<<32-bt(t)+l|n<<l|r,Vt=o+e}else Wt=1<<o|n<<l|r,Vt=e}function zo(e){e.return!==null&&(Vn(e,1),Zs(e,1,0))}function To(e){for(;e===ii;)ii=pr[--mr],pr[mr]=null,oi=pr[--mr],pr[mr]=null;for(;e===Wn;)Wn=vt[--yt],vt[yt]=null,Vt=vt[--yt],vt[yt]=null,Wt=vt[--yt],vt[yt]=null}var ft=null,pt=null,Ee=!1,Nt=null;function eu(e,t){var n=jt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function tu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,ft=e,pt=fn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,ft=e,pt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Wn!==null?{id:Wt,overflow:Vt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=jt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,ft=e,pt=null,!0):!1;default:return!1}}function Mo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Oo(e){if(Ee){var t=pt;if(t){var n=t;if(!tu(e,t)){if(Mo(e))throw Error(s(418));t=fn(n.nextSibling);var r=ft;t&&tu(e,t)?eu(r,n):(e.flags=e.flags&-4097|2,Ee=!1,ft=e)}}else{if(Mo(e))throw Error(s(418));e.flags=e.flags&-4097|2,Ee=!1,ft=e}}}function nu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;ft=e}function ai(e){if(e!==ft)return!1;if(!Ee)return nu(e),Ee=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!No(e.type,e.memoizedProps)),t&&(t=pt)){if(Mo(e))throw ru(),Error(s(418));for(;t;)eu(e,t),t=fn(t.nextSibling)}if(nu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){pt=fn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}pt=null}}else pt=ft?fn(e.stateNode.nextSibling):null;return!0}function ru(){for(var e=pt;e;)e=fn(e.nextSibling)}function hr(){pt=ft=null,Ee=!1}function Fo(e){Nt===null?Nt=[e]:Nt.push(e)}var zf=pe.ReactCurrentBatchConfig;function cl(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(s(309));var r=n.stateNode}if(!r)throw Error(s(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(u){var f=l.refs;u===null?delete f[o]:f[o]=u},t._stringRef=o,t)}if(typeof e!="string")throw Error(s(284));if(!n._owner)throw Error(s(290,e))}return e}function si(e,t){throw e=Object.prototype.toString.call(t),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function lu(e){var t=e._init;return t(e._payload)}function iu(e){function t(j,v){if(e){var _=j.deletions;_===null?(j.deletions=[v],j.flags|=16):_.push(v)}}function n(j,v){if(!e)return null;for(;v!==null;)t(j,v),v=v.sibling;return null}function r(j,v){for(j=new Map;v!==null;)v.key!==null?j.set(v.key,v):j.set(v.index,v),v=v.sibling;return j}function l(j,v){return j=_n(j,v),j.index=0,j.sibling=null,j}function o(j,v,_){return j.index=_,e?(_=j.alternate,_!==null?(_=_.index,_<v?(j.flags|=2,v):_):(j.flags|=2,v)):(j.flags|=1048576,v)}function u(j){return e&&j.alternate===null&&(j.flags|=2),j}function f(j,v,_,D){return v===null||v.tag!==6?(v=Ea(_,j.mode,D),v.return=j,v):(v=l(v,_),v.return=j,v)}function m(j,v,_,D){var Y=_.type;return Y===oe?T(j,v,_.props.children,D,_.key):v!==null&&(v.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===q&&lu(Y)===v.type)?(D=l(v,_.props),D.ref=cl(j,v,_),D.return=j,D):(D=zi(_.type,_.key,_.props,null,j.mode,D),D.ref=cl(j,v,_),D.return=j,D)}function N(j,v,_,D){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=Ca(_,j.mode,D),v.return=j,v):(v=l(v,_.children||[]),v.return=j,v)}function T(j,v,_,D,Y){return v===null||v.tag!==7?(v=qn(_,j.mode,D,Y),v.return=j,v):(v=l(v,_),v.return=j,v)}function F(j,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Ea(""+v,j.mode,_),v.return=j,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ye:return _=zi(v.type,v.key,v.props,null,j.mode,_),_.ref=cl(j,null,v),_.return=j,_;case Q:return v=Ca(v,j.mode,_),v.return=j,v;case q:var D=v._init;return F(j,D(v._payload),_)}if(Tn(v)||J(v))return v=qn(v,j.mode,_,null),v.return=j,v;si(j,v)}return null}function z(j,v,_,D){var Y=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return Y!==null?null:f(j,v,""+_,D);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ye:return _.key===Y?m(j,v,_,D):null;case Q:return _.key===Y?N(j,v,_,D):null;case q:return Y=_._init,z(j,v,Y(_._payload),D)}if(Tn(_)||J(_))return Y!==null?null:T(j,v,_,D,null);si(j,_)}return null}function $(j,v,_,D,Y){if(typeof D=="string"&&D!==""||typeof D=="number")return j=j.get(_)||null,f(v,j,""+D,Y);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case ye:return j=j.get(D.key===null?_:D.key)||null,m(v,j,D,Y);case Q:return j=j.get(D.key===null?_:D.key)||null,N(v,j,D,Y);case q:var Z=D._init;return $(j,v,_,Z(D._payload),Y)}if(Tn(D)||J(D))return j=j.get(_)||null,T(v,j,D,Y,null);si(v,D)}return null}function K(j,v,_,D){for(var Y=null,Z=null,ee=v,le=v=0,Ve=null;ee!==null&&le<_.length;le++){ee.index>le?(Ve=ee,ee=null):Ve=ee.sibling;var ve=z(j,ee,_[le],D);if(ve===null){ee===null&&(ee=Ve);break}e&&ee&&ve.alternate===null&&t(j,ee),v=o(ve,v,le),Z===null?Y=ve:Z.sibling=ve,Z=ve,ee=Ve}if(le===_.length)return n(j,ee),Ee&&Vn(j,le),Y;if(ee===null){for(;le<_.length;le++)ee=F(j,_[le],D),ee!==null&&(v=o(ee,v,le),Z===null?Y=ee:Z.sibling=ee,Z=ee);return Ee&&Vn(j,le),Y}for(ee=r(j,ee);le<_.length;le++)Ve=$(ee,j,le,_[le],D),Ve!==null&&(e&&Ve.alternate!==null&&ee.delete(Ve.key===null?le:Ve.key),v=o(Ve,v,le),Z===null?Y=Ve:Z.sibling=Ve,Z=Ve);return e&&ee.forEach(function(bn){return t(j,bn)}),Ee&&Vn(j,le),Y}function G(j,v,_,D){var Y=J(_);if(typeof Y!="function")throw Error(s(150));if(_=Y.call(_),_==null)throw Error(s(151));for(var Z=Y=null,ee=v,le=v=0,Ve=null,ve=_.next();ee!==null&&!ve.done;le++,ve=_.next()){ee.index>le?(Ve=ee,ee=null):Ve=ee.sibling;var bn=z(j,ee,ve.value,D);if(bn===null){ee===null&&(ee=Ve);break}e&&ee&&bn.alternate===null&&t(j,ee),v=o(bn,v,le),Z===null?Y=bn:Z.sibling=bn,Z=bn,ee=Ve}if(ve.done)return n(j,ee),Ee&&Vn(j,le),Y;if(ee===null){for(;!ve.done;le++,ve=_.next())ve=F(j,ve.value,D),ve!==null&&(v=o(ve,v,le),Z===null?Y=ve:Z.sibling=ve,Z=ve);return Ee&&Vn(j,le),Y}for(ee=r(j,ee);!ve.done;le++,ve=_.next())ve=$(ee,j,le,ve.value,D),ve!==null&&(e&&ve.alternate!==null&&ee.delete(ve.key===null?le:ve.key),v=o(ve,v,le),Z===null?Y=ve:Z.sibling=ve,Z=ve);return e&&ee.forEach(function(dp){return t(j,dp)}),Ee&&Vn(j,le),Y}function Me(j,v,_,D){if(typeof _=="object"&&_!==null&&_.type===oe&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ye:e:{for(var Y=_.key,Z=v;Z!==null;){if(Z.key===Y){if(Y=_.type,Y===oe){if(Z.tag===7){n(j,Z.sibling),v=l(Z,_.props.children),v.return=j,j=v;break e}}else if(Z.elementType===Y||typeof Y=="object"&&Y!==null&&Y.$$typeof===q&&lu(Y)===Z.type){n(j,Z.sibling),v=l(Z,_.props),v.ref=cl(j,Z,_),v.return=j,j=v;break e}n(j,Z);break}else t(j,Z);Z=Z.sibling}_.type===oe?(v=qn(_.props.children,j.mode,D,_.key),v.return=j,j=v):(D=zi(_.type,_.key,_.props,null,j.mode,D),D.ref=cl(j,v,_),D.return=j,j=D)}return u(j);case Q:e:{for(Z=_.key;v!==null;){if(v.key===Z)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(j,v.sibling),v=l(v,_.children||[]),v.return=j,j=v;break e}else{n(j,v);break}else t(j,v);v=v.sibling}v=Ca(_,j.mode,D),v.return=j,j=v}return u(j);case q:return Z=_._init,Me(j,v,Z(_._payload),D)}if(Tn(_))return K(j,v,_,D);if(J(_))return G(j,v,_,D);si(j,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(n(j,v.sibling),v=l(v,_),v.return=j,j=v):(n(j,v),v=Ea(_,j.mode,D),v.return=j,j=v),u(j)):n(j,v)}return Me}var gr=iu(!0),ou=iu(!1),ui=pn(null),ci=null,vr=null,Do=null;function Uo(){Do=vr=ci=null}function Io(e){var t=ui.current;Ne(ui),e._currentValue=t}function Ao(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function yr(e,t){ci=e,Do=vr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(it=!0),e.firstContext=null)}function xt(e){var t=e._currentValue;if(Do!==e)if(e={context:e,memoizedValue:t,next:null},vr===null){if(ci===null)throw Error(s(308));vr=e,ci.dependencies={lanes:0,firstContext:e}}else vr=vr.next=e;return t}var Hn=null;function Bo(e){Hn===null?Hn=[e]:Hn.push(e)}function au(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Bo(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ht(e,r)}function Ht(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var gn=!1;function $o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function su(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Qt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function vn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(ge&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ht(e,n)}return l=r.interleaved,l===null?(t.next=t,Bo(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ht(e,n)}function di(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,to(e,n)}}function uu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var u={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=u:o=o.next=u,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function fi(e,t,n,r){var l=e.updateQueue;gn=!1;var o=l.firstBaseUpdate,u=l.lastBaseUpdate,f=l.shared.pending;if(f!==null){l.shared.pending=null;var m=f,N=m.next;m.next=null,u===null?o=N:u.next=N,u=m;var T=e.alternate;T!==null&&(T=T.updateQueue,f=T.lastBaseUpdate,f!==u&&(f===null?T.firstBaseUpdate=N:f.next=N,T.lastBaseUpdate=m))}if(o!==null){var F=l.baseState;u=0,T=N=m=null,f=o;do{var z=f.lane,$=f.eventTime;if((r&z)===z){T!==null&&(T=T.next={eventTime:$,lane:0,tag:f.tag,payload:f.payload,callback:f.callback,next:null});e:{var K=e,G=f;switch(z=t,$=n,G.tag){case 1:if(K=G.payload,typeof K=="function"){F=K.call($,F,z);break e}F=K;break e;case 3:K.flags=K.flags&-65537|128;case 0:if(K=G.payload,z=typeof K=="function"?K.call($,F,z):K,z==null)break e;F=B({},F,z);break e;case 2:gn=!0}}f.callback!==null&&f.lane!==0&&(e.flags|=64,z=l.effects,z===null?l.effects=[f]:z.push(f))}else $={eventTime:$,lane:z,tag:f.tag,payload:f.payload,callback:f.callback,next:null},T===null?(N=T=$,m=F):T=T.next=$,u|=z;if(f=f.next,f===null){if(f=l.shared.pending,f===null)break;z=f,f=z.next,z.next=null,l.lastBaseUpdate=z,l.shared.pending=null}}while(!0);if(T===null&&(m=F),l.baseState=m,l.firstBaseUpdate=N,l.lastBaseUpdate=T,t=l.shared.interleaved,t!==null){l=t;do u|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);Kn|=u,e.lanes=u,e.memoizedState=F}}function cu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(s(191,l));l.call(r)}}}var dl={},Ot=pn(dl),fl=pn(dl),pl=pn(dl);function Qn(e){if(e===dl)throw Error(s(174));return e}function Wo(e,t){switch(be(pl,t),be(fl,e),be(Ot,dl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:On(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=On(t,e)}Ne(Ot),be(Ot,t)}function xr(){Ne(Ot),Ne(fl),Ne(pl)}function du(e){Qn(pl.current);var t=Qn(Ot.current),n=On(t,e.type);t!==n&&(be(fl,e),be(Ot,n))}function Vo(e){fl.current===e&&(Ne(Ot),Ne(fl))}var Ce=pn(0);function pi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ho=[];function Qo(){for(var e=0;e<Ho.length;e++)Ho[e]._workInProgressVersionPrimary=null;Ho.length=0}var mi=pe.ReactCurrentDispatcher,Jo=pe.ReactCurrentBatchConfig,Jn=0,Pe=null,Ie=null,$e=null,hi=!1,ml=!1,hl=0,Tf=0;function Xe(){throw Error(s(321))}function Ko(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!St(e[n],t[n]))return!1;return!0}function Go(e,t,n,r,l,o){if(Jn=o,Pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,mi.current=e===null||e.memoizedState===null?Df:Uf,e=n(r,l),ml){o=0;do{if(ml=!1,hl=0,25<=o)throw Error(s(301));o+=1,$e=Ie=null,t.updateQueue=null,mi.current=If,e=n(r,l)}while(ml)}if(mi.current=yi,t=Ie!==null&&Ie.next!==null,Jn=0,$e=Ie=Pe=null,hi=!1,t)throw Error(s(300));return e}function Yo(){var e=hl!==0;return hl=0,e}function Ft(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?Pe.memoizedState=$e=e:$e=$e.next=e,$e}function wt(){if(Ie===null){var e=Pe.alternate;e=e!==null?e.memoizedState:null}else e=Ie.next;var t=$e===null?Pe.memoizedState:$e.next;if(t!==null)$e=t,Ie=e;else{if(e===null)throw Error(s(310));Ie=e,e={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},$e===null?Pe.memoizedState=$e=e:$e=$e.next=e}return $e}function gl(e,t){return typeof t=="function"?t(e):t}function Xo(e){var t=wt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=Ie,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var u=l.next;l.next=o.next,o.next=u}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var f=u=null,m=null,N=o;do{var T=N.lane;if((Jn&T)===T)m!==null&&(m=m.next={lane:0,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null}),r=N.hasEagerState?N.eagerState:e(r,N.action);else{var F={lane:T,action:N.action,hasEagerState:N.hasEagerState,eagerState:N.eagerState,next:null};m===null?(f=m=F,u=r):m=m.next=F,Pe.lanes|=T,Kn|=T}N=N.next}while(N!==null&&N!==o);m===null?u=r:m.next=f,St(r,t.memoizedState)||(it=!0),t.memoizedState=r,t.baseState=u,t.baseQueue=m,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,Pe.lanes|=o,Kn|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function qo(e){var t=wt(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do o=e(o,u.action),u=u.next;while(u!==l);St(o,t.memoizedState)||(it=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function fu(){}function pu(e,t){var n=Pe,r=wt(),l=t(),o=!St(r.memoizedState,l);if(o&&(r.memoizedState=l,it=!0),r=r.queue,Zo(gu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||$e!==null&&$e.memoizedState.tag&1){if(n.flags|=2048,vl(9,hu.bind(null,n,r,l,t),void 0,null),We===null)throw Error(s(349));(Jn&30)!==0||mu(n,t,l)}return l}function mu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function hu(e,t,n,r){t.value=n,t.getSnapshot=r,vu(t)&&yu(e)}function gu(e,t,n){return n(function(){vu(t)&&yu(e)})}function vu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!St(e,n)}catch{return!0}}function yu(e){var t=Ht(e,1);t!==null&&Rt(t,e,1,-1)}function xu(e){var t=Ft();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:e},t.queue=e,e=e.dispatch=Ff.bind(null,Pe,e),[t.memoizedState,e]}function vl(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function wu(){return wt().memoizedState}function gi(e,t,n,r){var l=Ft();Pe.flags|=e,l.memoizedState=vl(1|t,n,void 0,r===void 0?null:r)}function vi(e,t,n,r){var l=wt();r=r===void 0?null:r;var o=void 0;if(Ie!==null){var u=Ie.memoizedState;if(o=u.destroy,r!==null&&Ko(r,u.deps)){l.memoizedState=vl(t,n,o,r);return}}Pe.flags|=e,l.memoizedState=vl(1|t,n,o,r)}function ku(e,t){return gi(8390656,8,e,t)}function Zo(e,t){return vi(2048,8,e,t)}function ju(e,t){return vi(4,2,e,t)}function _u(e,t){return vi(4,4,e,t)}function bu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Su(e,t,n){return n=n!=null?n.concat([e]):null,vi(4,4,bu.bind(null,t,e),n)}function ea(){}function Nu(e,t){var n=wt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ko(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Eu(e,t){var n=wt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ko(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Cu(e,t,n){return(Jn&21)===0?(e.baseState&&(e.baseState=!1,it=!0),e.memoizedState=n):(St(n,t)||(n=ls(),Pe.lanes|=n,Kn|=n,e.baseState=!0),t)}function Mf(e,t){var n=je;je=n!==0&&4>n?n:4,e(!0);var r=Jo.transition;Jo.transition={};try{e(!1),t()}finally{je=n,Jo.transition=r}}function Pu(){return wt().memoizedState}function Of(e,t,n){var r=kn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ru(e))Lu(t,n);else if(n=au(e,t,n,r),n!==null){var l=nt();Rt(n,e,r,l),zu(n,t,r)}}function Ff(e,t,n){var r=kn(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ru(e))Lu(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var u=t.lastRenderedState,f=o(u,n);if(l.hasEagerState=!0,l.eagerState=f,St(f,u)){var m=t.interleaved;m===null?(l.next=l,Bo(t)):(l.next=m.next,m.next=l),t.interleaved=l;return}}catch{}finally{}n=au(e,t,l,r),n!==null&&(l=nt(),Rt(n,e,r,l),zu(n,t,r))}}function Ru(e){var t=e.alternate;return e===Pe||t!==null&&t===Pe}function Lu(e,t){ml=hi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function zu(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,to(e,n)}}var yi={readContext:xt,useCallback:Xe,useContext:Xe,useEffect:Xe,useImperativeHandle:Xe,useInsertionEffect:Xe,useLayoutEffect:Xe,useMemo:Xe,useReducer:Xe,useRef:Xe,useState:Xe,useDebugValue:Xe,useDeferredValue:Xe,useTransition:Xe,useMutableSource:Xe,useSyncExternalStore:Xe,useId:Xe,unstable_isNewReconciler:!1},Df={readContext:xt,useCallback:function(e,t){return Ft().memoizedState=[e,t===void 0?null:t],e},useContext:xt,useEffect:ku,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,gi(4194308,4,bu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return gi(4194308,4,e,t)},useInsertionEffect:function(e,t){return gi(4,2,e,t)},useMemo:function(e,t){var n=Ft();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Ft();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Of.bind(null,Pe,e),[r.memoizedState,e]},useRef:function(e){var t=Ft();return e={current:e},t.memoizedState=e},useState:xu,useDebugValue:ea,useDeferredValue:function(e){return Ft().memoizedState=e},useTransition:function(){var e=xu(!1),t=e[0];return e=Mf.bind(null,e[1]),Ft().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Pe,l=Ft();if(Ee){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),We===null)throw Error(s(349));(Jn&30)!==0||mu(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,ku(gu.bind(null,r,o,e),[e]),r.flags|=2048,vl(9,hu.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Ft(),t=We.identifierPrefix;if(Ee){var n=Vt,r=Wt;n=(r&~(1<<32-bt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=hl++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Tf++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Uf={readContext:xt,useCallback:Nu,useContext:xt,useEffect:Zo,useImperativeHandle:Su,useInsertionEffect:ju,useLayoutEffect:_u,useMemo:Eu,useReducer:Xo,useRef:wu,useState:function(){return Xo(gl)},useDebugValue:ea,useDeferredValue:function(e){var t=wt();return Cu(t,Ie.memoizedState,e)},useTransition:function(){var e=Xo(gl)[0],t=wt().memoizedState;return[e,t]},useMutableSource:fu,useSyncExternalStore:pu,useId:Pu,unstable_isNewReconciler:!1},If={readContext:xt,useCallback:Nu,useContext:xt,useEffect:Zo,useImperativeHandle:Su,useInsertionEffect:ju,useLayoutEffect:_u,useMemo:Eu,useReducer:qo,useRef:wu,useState:function(){return qo(gl)},useDebugValue:ea,useDeferredValue:function(e){var t=wt();return Ie===null?t.memoizedState=e:Cu(t,Ie.memoizedState,e)},useTransition:function(){var e=qo(gl)[0],t=wt().memoizedState;return[e,t]},useMutableSource:fu,useSyncExternalStore:pu,useId:Pu,unstable_isNewReconciler:!1};function Et(e,t){if(e&&e.defaultProps){t=B({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function ta(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:B({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xi={isMounted:function(e){return(e=e._reactInternals)?At(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=nt(),l=kn(e),o=Qt(r,l);o.payload=t,n!=null&&(o.callback=n),t=vn(e,o,l),t!==null&&(Rt(t,e,l,r),di(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=nt(),l=kn(e),o=Qt(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=vn(e,o,l),t!==null&&(Rt(t,e,l,r),di(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=nt(),r=kn(e),l=Qt(n,r);l.tag=2,t!=null&&(l.callback=t),t=vn(e,l,r),t!==null&&(Rt(t,e,r,n),di(t,e,r))}};function Tu(e,t,n,r,l,o,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,u):t.prototype&&t.prototype.isPureReactComponent?!rl(n,r)||!rl(l,o):!0}function Mu(e,t,n){var r=!1,l=mn,o=t.contextType;return typeof o=="object"&&o!==null?o=xt(o):(l=lt(t)?$n:Ye.current,r=t.contextTypes,o=(r=r!=null)?fr(e,l):mn),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=xi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function Ou(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xi.enqueueReplaceState(t,t.state,null)}function na(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},$o(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=xt(o):(o=lt(t)?$n:Ye.current,l.context=fr(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(ta(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&xi.enqueueReplaceState(l,l.state,null),fi(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function wr(e,t){try{var n="",r=t;do n+=me(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function ra(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function la(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Af=typeof WeakMap=="function"?WeakMap:Map;function Fu(e,t,n){n=Qt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Ni||(Ni=!0,xa=r),la(e,t)},n}function Du(e,t,n){n=Qt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){la(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){la(e,t),typeof r!="function"&&(xn===null?xn=new Set([this]):xn.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})}),n}function Uu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Af;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=ep.bind(null,e,t,n),t.then(e,e))}function Iu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Au(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Qt(-1,1),t.tag=2,vn(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Bf=pe.ReactCurrentOwner,it=!1;function tt(e,t,n,r){t.child=e===null?ou(t,null,n,r):gr(t,e.child,n,r)}function Bu(e,t,n,r,l){n=n.render;var o=t.ref;return yr(t,l),r=Go(e,t,n,r,o,l),n=Yo(),e!==null&&!it?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Jt(e,t,l)):(Ee&&n&&zo(t),t.flags|=1,tt(e,t,r,l),t.child)}function $u(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!Na(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Wu(e,t,o,r,l)):(e=zi(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,(e.lanes&l)===0){var u=o.memoizedProps;if(n=n.compare,n=n!==null?n:rl,n(u,r)&&e.ref===t.ref)return Jt(e,t,l)}return t.flags|=1,e=_n(o,r),e.ref=t.ref,e.return=t,t.child=e}function Wu(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(rl(o,r)&&e.ref===t.ref)if(it=!1,t.pendingProps=r=o,(e.lanes&l)!==0)(e.flags&131072)!==0&&(it=!0);else return t.lanes=e.lanes,Jt(e,t,l)}return ia(e,t,n,r,l)}function Vu(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},be(jr,mt),mt|=n;else{if((n&1073741824)===0)return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,be(jr,mt),mt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,be(jr,mt),mt|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,be(jr,mt),mt|=r;return tt(e,t,l,n),t.child}function Hu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ia(e,t,n,r,l){var o=lt(n)?$n:Ye.current;return o=fr(t,o),yr(t,l),n=Go(e,t,n,r,o,l),r=Yo(),e!==null&&!it?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Jt(e,t,l)):(Ee&&r&&zo(t),t.flags|=1,tt(e,t,n,l),t.child)}function Qu(e,t,n,r,l){if(lt(n)){var o=!0;ri(t)}else o=!1;if(yr(t,l),t.stateNode===null)ki(e,t),Mu(t,n,r),na(t,n,r,l),r=!0;else if(e===null){var u=t.stateNode,f=t.memoizedProps;u.props=f;var m=u.context,N=n.contextType;typeof N=="object"&&N!==null?N=xt(N):(N=lt(n)?$n:Ye.current,N=fr(t,N));var T=n.getDerivedStateFromProps,F=typeof T=="function"||typeof u.getSnapshotBeforeUpdate=="function";F||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f!==r||m!==N)&&Ou(t,u,r,N),gn=!1;var z=t.memoizedState;u.state=z,fi(t,r,u,l),m=t.memoizedState,f!==r||z!==m||rt.current||gn?(typeof T=="function"&&(ta(t,n,T,r),m=t.memoizedState),(f=gn||Tu(t,n,f,r,z,m,N))?(F||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=m),u.props=r,u.state=m,u.context=N,r=f):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{u=t.stateNode,su(e,t),f=t.memoizedProps,N=t.type===t.elementType?f:Et(t.type,f),u.props=N,F=t.pendingProps,z=u.context,m=n.contextType,typeof m=="object"&&m!==null?m=xt(m):(m=lt(n)?$n:Ye.current,m=fr(t,m));var $=n.getDerivedStateFromProps;(T=typeof $=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(f!==F||z!==m)&&Ou(t,u,r,m),gn=!1,z=t.memoizedState,u.state=z,fi(t,r,u,l);var K=t.memoizedState;f!==F||z!==K||rt.current||gn?(typeof $=="function"&&(ta(t,n,$,r),K=t.memoizedState),(N=gn||Tu(t,n,N,r,z,K,m)||!1)?(T||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(r,K,m),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(r,K,m)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||f===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=K),u.props=r,u.state=K,u.context=m,r=N):(typeof u.componentDidUpdate!="function"||f===e.memoizedProps&&z===e.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&z===e.memoizedState||(t.flags|=1024),r=!1)}return oa(e,t,n,r,o,l)}function oa(e,t,n,r,l,o){Hu(e,t);var u=(t.flags&128)!==0;if(!r&&!u)return l&&Xs(t,n,!1),Jt(e,t,o);r=t.stateNode,Bf.current=t;var f=u&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&u?(t.child=gr(t,e.child,null,o),t.child=gr(t,null,f,o)):tt(e,t,f,o),t.memoizedState=r.state,l&&Xs(t,n,!0),t.child}function Ju(e){var t=e.stateNode;t.pendingContext?Gs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Gs(e,t.context,!1),Wo(e,t.containerInfo)}function Ku(e,t,n,r,l){return hr(),Fo(l),t.flags|=256,tt(e,t,n,r),t.child}var aa={dehydrated:null,treeContext:null,retryLane:0};function sa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Gu(e,t,n){var r=t.pendingProps,l=Ce.current,o=!1,u=(t.flags&128)!==0,f;if((f=u)||(f=e!==null&&e.memoizedState===null?!1:(l&2)!==0),f?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),be(Ce,l&1),e===null)return Oo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(u=r.children,e=r.fallback,o?(r=t.mode,o=t.child,u={mode:"hidden",children:u},(r&1)===0&&o!==null?(o.childLanes=0,o.pendingProps=u):o=Ti(u,r,0,null),e=qn(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=sa(n),t.memoizedState=aa,e):ua(t,u));if(l=e.memoizedState,l!==null&&(f=l.dehydrated,f!==null))return $f(e,t,u,r,f,l,n);if(o){o=r.fallback,u=t.mode,l=e.child,f=l.sibling;var m={mode:"hidden",children:r.children};return(u&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=m,t.deletions=null):(r=_n(l,m),r.subtreeFlags=l.subtreeFlags&14680064),f!==null?o=_n(f,o):(o=qn(o,u,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,u=e.child.memoizedState,u=u===null?sa(n):{baseLanes:u.baseLanes|n,cachePool:null,transitions:u.transitions},o.memoizedState=u,o.childLanes=e.childLanes&~n,t.memoizedState=aa,r}return o=e.child,e=o.sibling,r=_n(o,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ua(e,t){return t=Ti({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function wi(e,t,n,r){return r!==null&&Fo(r),gr(t,e.child,null,n),e=ua(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function $f(e,t,n,r,l,o,u){if(n)return t.flags&256?(t.flags&=-257,r=ra(Error(s(422))),wi(e,t,u,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=Ti({mode:"visible",children:r.children},l,0,null),o=qn(o,l,u,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,(t.mode&1)!==0&&gr(t,e.child,null,u),t.child.memoizedState=sa(u),t.memoizedState=aa,o);if((t.mode&1)===0)return wi(e,t,u,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var f=r.dgst;return r=f,o=Error(s(419)),r=ra(o,r,void 0),wi(e,t,u,r)}if(f=(u&e.childLanes)!==0,it||f){if(r=We,r!==null){switch(u&-u){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|u))!==0?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Ht(e,l),Rt(r,e,l,-1))}return Sa(),r=ra(Error(s(421))),wi(e,t,u,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=tp.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,pt=fn(l.nextSibling),ft=t,Ee=!0,Nt=null,e!==null&&(vt[yt++]=Wt,vt[yt++]=Vt,vt[yt++]=Wn,Wt=e.id,Vt=e.overflow,Wn=t),t=ua(t,r.children),t.flags|=4096,t)}function Yu(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ao(e.return,t,n)}function ca(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function Xu(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(tt(e,t,r.children,n),r=Ce.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yu(e,n,t);else if(e.tag===19)Yu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(be(Ce,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&pi(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),ca(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&pi(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}ca(t,!0,n,null,o);break;case"together":ca(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ki(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Jt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=_n(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=_n(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Wf(e,t,n){switch(t.tag){case 3:Ju(t),hr();break;case 5:du(t);break;case 1:lt(t.type)&&ri(t);break;case 4:Wo(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;be(ui,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(be(Ce,Ce.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?Gu(e,t,n):(be(Ce,Ce.current&1),e=Jt(e,t,n),e!==null?e.sibling:null);be(Ce,Ce.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return Xu(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),be(Ce,Ce.current),r)break;return null;case 22:case 23:return t.lanes=0,Vu(e,t,n)}return Jt(e,t,n)}var qu,da,Zu,ec;qu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}},da=function(){},Zu=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,Qn(Ot.current);var o=null;switch(n){case"input":l=Ln(e,l),r=Ln(e,r),o=[];break;case"select":l=B({},l,{value:void 0}),r=B({},r,{value:void 0}),o=[];break;case"textarea":l=It(e,l),r=It(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ei)}Dr(n,r);var u;n=null;for(N in l)if(!r.hasOwnProperty(N)&&l.hasOwnProperty(N)&&l[N]!=null)if(N==="style"){var f=l[N];for(u in f)f.hasOwnProperty(u)&&(n||(n={}),n[u]="")}else N!=="dangerouslySetInnerHTML"&&N!=="children"&&N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&N!=="autoFocus"&&(p.hasOwnProperty(N)?o||(o=[]):(o=o||[]).push(N,null));for(N in r){var m=r[N];if(f=l!=null?l[N]:void 0,r.hasOwnProperty(N)&&m!==f&&(m!=null||f!=null))if(N==="style")if(f){for(u in f)!f.hasOwnProperty(u)||m&&m.hasOwnProperty(u)||(n||(n={}),n[u]="");for(u in m)m.hasOwnProperty(u)&&f[u]!==m[u]&&(n||(n={}),n[u]=m[u])}else n||(o||(o=[]),o.push(N,n)),n=m;else N==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,f=f?f.__html:void 0,m!=null&&f!==m&&(o=o||[]).push(N,m)):N==="children"?typeof m!="string"&&typeof m!="number"||(o=o||[]).push(N,""+m):N!=="suppressContentEditableWarning"&&N!=="suppressHydrationWarning"&&(p.hasOwnProperty(N)?(m!=null&&N==="onScroll"&&Se("scroll",e),o||f===m||(o=[])):(o=o||[]).push(N,m))}n&&(o=o||[]).push("style",n);var N=o;(t.updateQueue=N)&&(t.flags|=4)}},ec=function(e,t,n,r){n!==r&&(t.flags|=4)};function yl(e,t){if(!Ee)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Vf(e,t,n){var r=t.pendingProps;switch(To(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(t),null;case 1:return lt(t.type)&&ni(),qe(t),null;case 3:return r=t.stateNode,xr(),Ne(rt),Ne(Ye),Qo(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ai(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Nt!==null&&(ja(Nt),Nt=null))),da(e,t),qe(t),null;case 5:Vo(t);var l=Qn(pl.current);if(n=t.type,e!==null&&t.stateNode!=null)Zu(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(s(166));return qe(t),null}if(e=Qn(Ot.current),ai(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Mt]=t,r[sl]=o,e=(t.mode&1)!==0,n){case"dialog":Se("cancel",r),Se("close",r);break;case"iframe":case"object":case"embed":Se("load",r);break;case"video":case"audio":for(l=0;l<il.length;l++)Se(il[l],r);break;case"source":Se("error",r);break;case"img":case"image":case"link":Se("error",r),Se("load",r);break;case"details":Se("toggle",r);break;case"input":Yt(r,o),Se("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},Se("invalid",r);break;case"textarea":Lt(r,o),Se("invalid",r)}Dr(n,o),l=null;for(var u in o)if(o.hasOwnProperty(u)){var f=o[u];u==="children"?typeof f=="string"?r.textContent!==f&&(o.suppressHydrationWarning!==!0&&Zl(r.textContent,f,e),l=["children",f]):typeof f=="number"&&r.textContent!==""+f&&(o.suppressHydrationWarning!==!0&&Zl(r.textContent,f,e),l=["children",""+f]):p.hasOwnProperty(u)&&f!=null&&u==="onScroll"&&Se("scroll",r)}switch(n){case"input":Pn(r),ct(r,o,!0);break;case"textarea":Pn(r),Tr(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=ei)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{u=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Mr(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=u.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=u.createElement(n,{is:r.is}):(e=u.createElement(n),n==="select"&&(u=e,r.multiple?u.multiple=!0:r.size&&(u.size=r.size))):e=u.createElementNS(e,n),e[Mt]=t,e[sl]=r,qu(e,t,!1,!1),t.stateNode=e;e:{switch(u=Ur(n,r),n){case"dialog":Se("cancel",e),Se("close",e),l=r;break;case"iframe":case"object":case"embed":Se("load",e),l=r;break;case"video":case"audio":for(l=0;l<il.length;l++)Se(il[l],e);l=r;break;case"source":Se("error",e),l=r;break;case"img":case"image":case"link":Se("error",e),Se("load",e),l=r;break;case"details":Se("toggle",e),l=r;break;case"input":Yt(e,r),l=Ln(e,r),Se("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=B({},r,{value:void 0}),Se("invalid",e);break;case"textarea":Lt(e,r),l=It(e,r),Se("invalid",e);break;default:l=r}Dr(n,l),f=l;for(o in f)if(f.hasOwnProperty(o)){var m=f[o];o==="style"?tn(e,m):o==="dangerouslySetInnerHTML"?(m=m?m.__html:void 0,m!=null&&Or(e,m)):o==="children"?typeof m=="string"?(n!=="textarea"||m!=="")&&qt(e,m):typeof m=="number"&&qt(e,""+m):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(p.hasOwnProperty(o)?m!=null&&o==="onScroll"&&Se("scroll",e):m!=null&&se(e,o,m,u))}switch(n){case"input":Pn(e),ct(e,r,!1);break;case"textarea":Pn(e),Tr(e);break;case"option":r.value!=null&&e.setAttribute("value",""+we(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Xt(e,!!r.multiple,o,!1):r.defaultValue!=null&&Xt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=ei)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return qe(t),null;case 6:if(e&&t.stateNode!=null)ec(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(s(166));if(n=Qn(pl.current),Qn(Ot.current),ai(t)){if(r=t.stateNode,n=t.memoizedProps,r[Mt]=t,(o=r.nodeValue!==n)&&(e=ft,e!==null))switch(e.tag){case 3:Zl(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Zl(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Mt]=t,t.stateNode=r}return qe(t),null;case 13:if(Ne(Ce),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ee&&pt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)ru(),hr(),t.flags|=98560,o=!1;else if(o=ai(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(s(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(s(317));o[Mt]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;qe(t),o=!1}else Nt!==null&&(ja(Nt),Nt=null),o=!0;if(!o)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Ce.current&1)!==0?Ae===0&&(Ae=3):Sa())),t.updateQueue!==null&&(t.flags|=4),qe(t),null);case 4:return xr(),da(e,t),e===null&&ol(t.stateNode.containerInfo),qe(t),null;case 10:return Io(t.type._context),qe(t),null;case 17:return lt(t.type)&&ni(),qe(t),null;case 19:if(Ne(Ce),o=t.memoizedState,o===null)return qe(t),null;if(r=(t.flags&128)!==0,u=o.rendering,u===null)if(r)yl(o,!1);else{if(Ae!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(u=pi(e),u!==null){for(t.flags|=128,yl(o,!1),r=u.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,u=o.alternate,u===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=u.childLanes,o.lanes=u.lanes,o.child=u.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=u.memoizedProps,o.memoizedState=u.memoizedState,o.updateQueue=u.updateQueue,o.type=u.type,e=u.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return be(Ce,Ce.current&1|2),t.child}e=e.sibling}o.tail!==null&&Te()>_r&&(t.flags|=128,r=!0,yl(o,!1),t.lanes=4194304)}else{if(!r)if(e=pi(u),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),yl(o,!0),o.tail===null&&o.tailMode==="hidden"&&!u.alternate&&!Ee)return qe(t),null}else 2*Te()-o.renderingStartTime>_r&&n!==1073741824&&(t.flags|=128,r=!0,yl(o,!1),t.lanes=4194304);o.isBackwards?(u.sibling=t.child,t.child=u):(n=o.last,n!==null?n.sibling=u:t.child=u,o.last=u)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=Te(),t.sibling=null,n=Ce.current,be(Ce,r?n&1|2:n&1),t):(qe(t),null);case 22:case 23:return ba(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(mt&1073741824)!==0&&(qe(t),t.subtreeFlags&6&&(t.flags|=8192)):qe(t),null;case 24:return null;case 25:return null}throw Error(s(156,t.tag))}function Hf(e,t){switch(To(t),t.tag){case 1:return lt(t.type)&&ni(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xr(),Ne(rt),Ne(Ye),Qo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Vo(t),null;case 13:if(Ne(Ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ne(Ce),null;case 4:return xr(),null;case 10:return Io(t.type._context),null;case 22:case 23:return ba(),null;case 24:return null;default:return null}}var ji=!1,Ze=!1,Qf=typeof WeakSet=="function"?WeakSet:Set,V=null;function kr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Re(e,t,r)}else n.current=null}function fa(e,t,n){try{n()}catch(r){Re(e,t,r)}}var tc=!1;function Jf(e,t){if(bo=$l,e=Ts(),go(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var u=0,f=-1,m=-1,N=0,T=0,F=e,z=null;t:for(;;){for(var $;F!==n||l!==0&&F.nodeType!==3||(f=u+l),F!==o||r!==0&&F.nodeType!==3||(m=u+r),F.nodeType===3&&(u+=F.nodeValue.length),($=F.firstChild)!==null;)z=F,F=$;for(;;){if(F===e)break t;if(z===n&&++N===l&&(f=u),z===o&&++T===r&&(m=u),($=F.nextSibling)!==null)break;F=z,z=F.parentNode}F=$}n=f===-1||m===-1?null:{start:f,end:m}}else n=null}n=n||{start:0,end:0}}else n=null;for(So={focusedElem:e,selectionRange:n},$l=!1,V=t;V!==null;)if(t=V,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,V=e;else for(;V!==null;){t=V;try{var K=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(K!==null){var G=K.memoizedProps,Me=K.memoizedState,j=t.stateNode,v=j.getSnapshotBeforeUpdate(t.elementType===t.type?G:Et(t.type,G),Me);j.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=t.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(s(163))}}catch(D){Re(t,t.return,D)}if(e=t.sibling,e!==null){e.return=t.return,V=e;break}V=t.return}return K=tc,tc=!1,K}function xl(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&fa(t,n,o)}l=l.next}while(l!==r)}}function _i(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function pa(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function nc(e){var t=e.alternate;t!==null&&(e.alternate=null,nc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Mt],delete t[sl],delete t[Po],delete t[Pf],delete t[Rf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function rc(e){return e.tag===5||e.tag===3||e.tag===4}function lc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ma(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ei));else if(r!==4&&(e=e.child,e!==null))for(ma(e,t,n),e=e.sibling;e!==null;)ma(e,t,n),e=e.sibling}function ha(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ha(e,t,n),e=e.sibling;e!==null;)ha(e,t,n),e=e.sibling}var He=null,Ct=!1;function yn(e,t,n){for(n=n.child;n!==null;)ic(e,t,n),n=n.sibling}function ic(e,t,n){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(Fl,n)}catch{}switch(n.tag){case 5:Ze||kr(n,t);case 6:var r=He,l=Ct;He=null,yn(e,t,n),He=r,Ct=l,He!==null&&(Ct?(e=He,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):He.removeChild(n.stateNode));break;case 18:He!==null&&(Ct?(e=He,n=n.stateNode,e.nodeType===8?Co(e.parentNode,n):e.nodeType===1&&Co(e,n),Xr(e)):Co(He,n.stateNode));break;case 4:r=He,l=Ct,He=n.stateNode.containerInfo,Ct=!0,yn(e,t,n),He=r,Ct=l;break;case 0:case 11:case 14:case 15:if(!Ze&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,u=o.destroy;o=o.tag,u!==void 0&&((o&2)!==0||(o&4)!==0)&&fa(n,t,u),l=l.next}while(l!==r)}yn(e,t,n);break;case 1:if(!Ze&&(kr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(f){Re(n,t,f)}yn(e,t,n);break;case 21:yn(e,t,n);break;case 22:n.mode&1?(Ze=(r=Ze)||n.memoizedState!==null,yn(e,t,n),Ze=r):yn(e,t,n);break;default:yn(e,t,n)}}function oc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Qf),t.forEach(function(r){var l=np.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Pt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,u=t,f=u;e:for(;f!==null;){switch(f.tag){case 5:He=f.stateNode,Ct=!1;break e;case 3:He=f.stateNode.containerInfo,Ct=!0;break e;case 4:He=f.stateNode.containerInfo,Ct=!0;break e}f=f.return}if(He===null)throw Error(s(160));ic(o,u,l),He=null,Ct=!1;var m=l.alternate;m!==null&&(m.return=null),l.return=null}catch(N){Re(l,t,N)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)ac(t,e),t=t.sibling}function ac(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Pt(t,e),Dt(e),r&4){try{xl(3,e,e.return),_i(3,e)}catch(G){Re(e,e.return,G)}try{xl(5,e,e.return)}catch(G){Re(e,e.return,G)}}break;case 1:Pt(t,e),Dt(e),r&512&&n!==null&&kr(n,n.return);break;case 5:if(Pt(t,e),Dt(e),r&512&&n!==null&&kr(n,n.return),e.flags&32){var l=e.stateNode;try{qt(l,"")}catch(G){Re(e,e.return,G)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,u=n!==null?n.memoizedProps:o,f=e.type,m=e.updateQueue;if(e.updateQueue=null,m!==null)try{f==="input"&&o.type==="radio"&&o.name!=null&&ut(l,o),Ur(f,u);var N=Ur(f,o);for(u=0;u<m.length;u+=2){var T=m[u],F=m[u+1];T==="style"?tn(l,F):T==="dangerouslySetInnerHTML"?Or(l,F):T==="children"?qt(l,F):se(l,T,F,N)}switch(f){case"input":zn(l,o);break;case"textarea":Mn(l,o);break;case"select":var z=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var $=o.value;$!=null?Xt(l,!!o.multiple,$,!1):z!==!!o.multiple&&(o.defaultValue!=null?Xt(l,!!o.multiple,o.defaultValue,!0):Xt(l,!!o.multiple,o.multiple?[]:"",!1))}l[sl]=o}catch(G){Re(e,e.return,G)}}break;case 6:if(Pt(t,e),Dt(e),r&4){if(e.stateNode===null)throw Error(s(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(G){Re(e,e.return,G)}}break;case 3:if(Pt(t,e),Dt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Xr(t.containerInfo)}catch(G){Re(e,e.return,G)}break;case 4:Pt(t,e),Dt(e);break;case 13:Pt(t,e),Dt(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(ya=Te())),r&4&&oc(e);break;case 22:if(T=n!==null&&n.memoizedState!==null,e.mode&1?(Ze=(N=Ze)||T,Pt(t,e),Ze=N):Pt(t,e),Dt(e),r&8192){if(N=e.memoizedState!==null,(e.stateNode.isHidden=N)&&!T&&(e.mode&1)!==0)for(V=e,T=e.child;T!==null;){for(F=V=T;V!==null;){switch(z=V,$=z.child,z.tag){case 0:case 11:case 14:case 15:xl(4,z,z.return);break;case 1:kr(z,z.return);var K=z.stateNode;if(typeof K.componentWillUnmount=="function"){r=z,n=z.return;try{t=r,K.props=t.memoizedProps,K.state=t.memoizedState,K.componentWillUnmount()}catch(G){Re(r,n,G)}}break;case 5:kr(z,z.return);break;case 22:if(z.memoizedState!==null){cc(F);continue}}$!==null?($.return=z,V=$):cc(F)}T=T.sibling}e:for(T=null,F=e;;){if(F.tag===5){if(T===null){T=F;try{l=F.stateNode,N?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(f=F.stateNode,m=F.memoizedProps.style,u=m!=null&&m.hasOwnProperty("display")?m.display:null,f.style.display=Fr("display",u))}catch(G){Re(e,e.return,G)}}}else if(F.tag===6){if(T===null)try{F.stateNode.nodeValue=N?"":F.memoizedProps}catch(G){Re(e,e.return,G)}}else if((F.tag!==22&&F.tag!==23||F.memoizedState===null||F===e)&&F.child!==null){F.child.return=F,F=F.child;continue}if(F===e)break e;for(;F.sibling===null;){if(F.return===null||F.return===e)break e;T===F&&(T=null),F=F.return}T===F&&(T=null),F.sibling.return=F.return,F=F.sibling}}break;case 19:Pt(t,e),Dt(e),r&4&&oc(e);break;case 21:break;default:Pt(t,e),Dt(e)}}function Dt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(rc(n)){var r=n;break e}n=n.return}throw Error(s(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(qt(l,""),r.flags&=-33);var o=lc(e);ha(e,o,l);break;case 3:case 4:var u=r.stateNode.containerInfo,f=lc(e);ma(e,f,u);break;default:throw Error(s(161))}}catch(m){Re(e,e.return,m)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Kf(e,t,n){V=e,sc(e)}function sc(e,t,n){for(var r=(e.mode&1)!==0;V!==null;){var l=V,o=l.child;if(l.tag===22&&r){var u=l.memoizedState!==null||ji;if(!u){var f=l.alternate,m=f!==null&&f.memoizedState!==null||Ze;f=ji;var N=Ze;if(ji=u,(Ze=m)&&!N)for(V=l;V!==null;)u=V,m=u.child,u.tag===22&&u.memoizedState!==null?dc(l):m!==null?(m.return=u,V=m):dc(l);for(;o!==null;)V=o,sc(o),o=o.sibling;V=l,ji=f,Ze=N}uc(e)}else(l.subtreeFlags&8772)!==0&&o!==null?(o.return=l,V=o):uc(e)}}function uc(e){for(;V!==null;){var t=V;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ze||_i(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ze)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Et(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&cu(t,o,r);break;case 3:var u=t.updateQueue;if(u!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}cu(t,u,n)}break;case 5:var f=t.stateNode;if(n===null&&t.flags&4){n=f;var m=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":m.autoFocus&&n.focus();break;case"img":m.src&&(n.src=m.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var N=t.alternate;if(N!==null){var T=N.memoizedState;if(T!==null){var F=T.dehydrated;F!==null&&Xr(F)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(s(163))}Ze||t.flags&512&&pa(t)}catch(z){Re(t,t.return,z)}}if(t===e){V=null;break}if(n=t.sibling,n!==null){n.return=t.return,V=n;break}V=t.return}}function cc(e){for(;V!==null;){var t=V;if(t===e){V=null;break}var n=t.sibling;if(n!==null){n.return=t.return,V=n;break}V=t.return}}function dc(e){for(;V!==null;){var t=V;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{_i(4,t)}catch(m){Re(t,n,m)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(m){Re(t,l,m)}}var o=t.return;try{pa(t)}catch(m){Re(t,o,m)}break;case 5:var u=t.return;try{pa(t)}catch(m){Re(t,u,m)}}}catch(m){Re(t,t.return,m)}if(t===e){V=null;break}var f=t.sibling;if(f!==null){f.return=t.return,V=f;break}V=t.return}}var Gf=Math.ceil,bi=pe.ReactCurrentDispatcher,ga=pe.ReactCurrentOwner,kt=pe.ReactCurrentBatchConfig,ge=0,We=null,Fe=null,Qe=0,mt=0,jr=pn(0),Ae=0,wl=null,Kn=0,Si=0,va=0,kl=null,ot=null,ya=0,_r=1/0,Kt=null,Ni=!1,xa=null,xn=null,Ei=!1,wn=null,Ci=0,jl=0,wa=null,Pi=-1,Ri=0;function nt(){return(ge&6)!==0?Te():Pi!==-1?Pi:Pi=Te()}function kn(e){return(e.mode&1)===0?1:(ge&2)!==0&&Qe!==0?Qe&-Qe:zf.transition!==null?(Ri===0&&(Ri=ls()),Ri):(e=je,e!==0||(e=window.event,e=e===void 0?16:ps(e.type)),e)}function Rt(e,t,n,r){if(50<jl)throw jl=0,wa=null,Error(s(185));Qr(e,n,r),((ge&2)===0||e!==We)&&(e===We&&((ge&2)===0&&(Si|=n),Ae===4&&jn(e,Qe)),at(e,r),n===1&&ge===0&&(t.mode&1)===0&&(_r=Te()+500,li&&hn()))}function at(e,t){var n=e.callbackNode;Ld(e,t);var r=Il(e,e===We?Qe:0);if(r===0)n!==null&&An(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&An(n),t===1)e.tag===0?Lf(pc.bind(null,e)):qs(pc.bind(null,e)),Ef(function(){(ge&6)===0&&hn()}),n=null;else{switch(is(r)){case 1:n=qi;break;case 4:n=ns;break;case 16:n=Ol;break;case 536870912:n=rs;break;default:n=Ol}n=kc(n,fc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function fc(e,t){if(Pi=-1,Ri=0,(ge&6)!==0)throw Error(s(327));var n=e.callbackNode;if(br()&&e.callbackNode!==n)return null;var r=Il(e,e===We?Qe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Li(e,r);else{t=r;var l=ge;ge|=2;var o=hc();(We!==e||Qe!==t)&&(Kt=null,_r=Te()+500,Yn(e,t));do try{qf();break}catch(f){mc(e,f)}while(!0);Uo(),bi.current=o,ge=l,Fe!==null?t=0:(We=null,Qe=0,t=Ae)}if(t!==0){if(t===2&&(l=Zi(e),l!==0&&(r=l,t=ka(e,l))),t===1)throw n=wl,Yn(e,0),jn(e,r),at(e,Te()),n;if(t===6)jn(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Yf(l)&&(t=Li(e,r),t===2&&(o=Zi(e),o!==0&&(r=o,t=ka(e,o))),t===1))throw n=wl,Yn(e,0),jn(e,r),at(e,Te()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(s(345));case 2:Xn(e,ot,Kt);break;case 3:if(jn(e,r),(r&130023424)===r&&(t=ya+500-Te(),10<t)){if(Il(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){nt(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Eo(Xn.bind(null,e,ot,Kt),t);break}Xn(e,ot,Kt);break;case 4:if(jn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var u=31-bt(r);o=1<<u,u=t[u],u>l&&(l=u),r&=~o}if(r=l,r=Te()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Gf(r/1960))-r,10<r){e.timeoutHandle=Eo(Xn.bind(null,e,ot,Kt),r);break}Xn(e,ot,Kt);break;case 5:Xn(e,ot,Kt);break;default:throw Error(s(329))}}}return at(e,Te()),e.callbackNode===n?fc.bind(null,e):null}function ka(e,t){var n=kl;return e.current.memoizedState.isDehydrated&&(Yn(e,t).flags|=256),e=Li(e,t),e!==2&&(t=ot,ot=n,t!==null&&ja(t)),e}function ja(e){ot===null?ot=e:ot.push.apply(ot,e)}function Yf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!St(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function jn(e,t){for(t&=~va,t&=~Si,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-bt(t),r=1<<n;e[n]=-1,t&=~r}}function pc(e){if((ge&6)!==0)throw Error(s(327));br();var t=Il(e,0);if((t&1)===0)return at(e,Te()),null;var n=Li(e,t);if(e.tag!==0&&n===2){var r=Zi(e);r!==0&&(t=r,n=ka(e,r))}if(n===1)throw n=wl,Yn(e,0),jn(e,t),at(e,Te()),n;if(n===6)throw Error(s(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Xn(e,ot,Kt),at(e,Te()),null}function _a(e,t){var n=ge;ge|=1;try{return e(t)}finally{ge=n,ge===0&&(_r=Te()+500,li&&hn())}}function Gn(e){wn!==null&&wn.tag===0&&(ge&6)===0&&br();var t=ge;ge|=1;var n=kt.transition,r=je;try{if(kt.transition=null,je=1,e)return e()}finally{je=r,kt.transition=n,ge=t,(ge&6)===0&&hn()}}function ba(){mt=jr.current,Ne(jr)}function Yn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Nf(n)),Fe!==null)for(n=Fe.return;n!==null;){var r=n;switch(To(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ni();break;case 3:xr(),Ne(rt),Ne(Ye),Qo();break;case 5:Vo(r);break;case 4:xr();break;case 13:Ne(Ce);break;case 19:Ne(Ce);break;case 10:Io(r.type._context);break;case 22:case 23:ba()}n=n.return}if(We=e,Fe=e=_n(e.current,null),Qe=mt=t,Ae=0,wl=null,va=Si=Kn=0,ot=kl=null,Hn!==null){for(t=0;t<Hn.length;t++)if(n=Hn[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var u=o.next;o.next=l,r.next=u}n.pending=r}Hn=null}return e}function mc(e,t){do{var n=Fe;try{if(Uo(),mi.current=yi,hi){for(var r=Pe.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}hi=!1}if(Jn=0,$e=Ie=Pe=null,ml=!1,hl=0,ga.current=null,n===null||n.return===null){Ae=1,wl=t,Fe=null;break}e:{var o=e,u=n.return,f=n,m=t;if(t=Qe,f.flags|=32768,m!==null&&typeof m=="object"&&typeof m.then=="function"){var N=m,T=f,F=T.tag;if((T.mode&1)===0&&(F===0||F===11||F===15)){var z=T.alternate;z?(T.updateQueue=z.updateQueue,T.memoizedState=z.memoizedState,T.lanes=z.lanes):(T.updateQueue=null,T.memoizedState=null)}var $=Iu(u);if($!==null){$.flags&=-257,Au($,u,f,o,t),$.mode&1&&Uu(o,N,t),t=$,m=N;var K=t.updateQueue;if(K===null){var G=new Set;G.add(m),t.updateQueue=G}else K.add(m);break e}else{if((t&1)===0){Uu(o,N,t),Sa();break e}m=Error(s(426))}}else if(Ee&&f.mode&1){var Me=Iu(u);if(Me!==null){(Me.flags&65536)===0&&(Me.flags|=256),Au(Me,u,f,o,t),Fo(wr(m,f));break e}}o=m=wr(m,f),Ae!==4&&(Ae=2),kl===null?kl=[o]:kl.push(o),o=u;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var j=Fu(o,m,t);uu(o,j);break e;case 1:f=m;var v=o.type,_=o.stateNode;if((o.flags&128)===0&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(xn===null||!xn.has(_)))){o.flags|=65536,t&=-t,o.lanes|=t;var D=Du(o,f,t);uu(o,D);break e}}o=o.return}while(o!==null)}vc(n)}catch(Y){t=Y,Fe===n&&n!==null&&(Fe=n=n.return);continue}break}while(!0)}function hc(){var e=bi.current;return bi.current=yi,e===null?yi:e}function Sa(){(Ae===0||Ae===3||Ae===2)&&(Ae=4),We===null||(Kn&268435455)===0&&(Si&268435455)===0||jn(We,Qe)}function Li(e,t){var n=ge;ge|=2;var r=hc();(We!==e||Qe!==t)&&(Kt=null,Yn(e,t));do try{Xf();break}catch(l){mc(e,l)}while(!0);if(Uo(),ge=n,bi.current=r,Fe!==null)throw Error(s(261));return We=null,Qe=0,Ae}function Xf(){for(;Fe!==null;)gc(Fe)}function qf(){for(;Fe!==null&&!jd();)gc(Fe)}function gc(e){var t=wc(e.alternate,e,mt);e.memoizedProps=e.pendingProps,t===null?vc(e):Fe=t,ga.current=null}function vc(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Vf(n,t,mt),n!==null){Fe=n;return}}else{if(n=Hf(n,t),n!==null){n.flags&=32767,Fe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ae=6,Fe=null;return}}if(t=t.sibling,t!==null){Fe=t;return}Fe=t=e}while(t!==null);Ae===0&&(Ae=5)}function Xn(e,t,n){var r=je,l=kt.transition;try{kt.transition=null,je=1,Zf(e,t,n,r)}finally{kt.transition=l,je=r}return null}function Zf(e,t,n,r){do br();while(wn!==null);if((ge&6)!==0)throw Error(s(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(s(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(zd(e,o),e===We&&(Fe=We=null,Qe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Ei||(Ei=!0,kc(Ol,function(){return br(),null})),o=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||o){o=kt.transition,kt.transition=null;var u=je;je=1;var f=ge;ge|=4,ga.current=null,Jf(e,n),ac(n,e),xf(So),$l=!!bo,So=bo=null,e.current=n,Kf(n),_d(),ge=f,je=u,kt.transition=o}else e.current=n;if(Ei&&(Ei=!1,wn=e,Ci=l),o=e.pendingLanes,o===0&&(xn=null),Nd(n.stateNode),at(e,Te()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Ni)throw Ni=!1,e=xa,xa=null,e;return(Ci&1)!==0&&e.tag!==0&&br(),o=e.pendingLanes,(o&1)!==0?e===wa?jl++:(jl=0,wa=e):jl=0,hn(),null}function br(){if(wn!==null){var e=is(Ci),t=kt.transition,n=je;try{if(kt.transition=null,je=16>e?16:e,wn===null)var r=!1;else{if(e=wn,wn=null,Ci=0,(ge&6)!==0)throw Error(s(331));var l=ge;for(ge|=4,V=e.current;V!==null;){var o=V,u=o.child;if((V.flags&16)!==0){var f=o.deletions;if(f!==null){for(var m=0;m<f.length;m++){var N=f[m];for(V=N;V!==null;){var T=V;switch(T.tag){case 0:case 11:case 15:xl(8,T,o)}var F=T.child;if(F!==null)F.return=T,V=F;else for(;V!==null;){T=V;var z=T.sibling,$=T.return;if(nc(T),T===N){V=null;break}if(z!==null){z.return=$,V=z;break}V=$}}}var K=o.alternate;if(K!==null){var G=K.child;if(G!==null){K.child=null;do{var Me=G.sibling;G.sibling=null,G=Me}while(G!==null)}}V=o}}if((o.subtreeFlags&2064)!==0&&u!==null)u.return=o,V=u;else e:for(;V!==null;){if(o=V,(o.flags&2048)!==0)switch(o.tag){case 0:case 11:case 15:xl(9,o,o.return)}var j=o.sibling;if(j!==null){j.return=o.return,V=j;break e}V=o.return}}var v=e.current;for(V=v;V!==null;){u=V;var _=u.child;if((u.subtreeFlags&2064)!==0&&_!==null)_.return=u,V=_;else e:for(u=v;V!==null;){if(f=V,(f.flags&2048)!==0)try{switch(f.tag){case 0:case 11:case 15:_i(9,f)}}catch(Y){Re(f,f.return,Y)}if(f===u){V=null;break e}var D=f.sibling;if(D!==null){D.return=f.return,V=D;break e}V=f.return}}if(ge=l,hn(),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(Fl,e)}catch{}r=!0}return r}finally{je=n,kt.transition=t}}return!1}function yc(e,t,n){t=wr(n,t),t=Fu(e,t,1),e=vn(e,t,1),t=nt(),e!==null&&(Qr(e,1,t),at(e,t))}function Re(e,t,n){if(e.tag===3)yc(e,e,n);else for(;t!==null;){if(t.tag===3){yc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(xn===null||!xn.has(r))){e=wr(n,e),e=Du(t,e,1),t=vn(t,e,1),e=nt(),t!==null&&(Qr(t,1,e),at(t,e));break}}t=t.return}}function ep(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=nt(),e.pingedLanes|=e.suspendedLanes&n,We===e&&(Qe&n)===n&&(Ae===4||Ae===3&&(Qe&130023424)===Qe&&500>Te()-ya?Yn(e,0):va|=n),at(e,t)}function xc(e,t){t===0&&((e.mode&1)===0?t=1:(t=Ul,Ul<<=1,(Ul&130023424)===0&&(Ul=4194304)));var n=nt();e=Ht(e,t),e!==null&&(Qr(e,t,n),at(e,n))}function tp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),xc(e,n)}function np(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(s(314))}r!==null&&r.delete(t),xc(e,n)}var wc;wc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||rt.current)it=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return it=!1,Wf(e,t,n);it=(e.flags&131072)!==0}else it=!1,Ee&&(t.flags&1048576)!==0&&Zs(t,oi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ki(e,t),e=t.pendingProps;var l=fr(t,Ye.current);yr(t,n),l=Go(null,t,r,e,l,n);var o=Yo();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,lt(r)?(o=!0,ri(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,$o(t),l.updater=xi,t.stateNode=l,l._reactInternals=t,na(t,r,e,n),t=oa(null,t,r,!0,o,n)):(t.tag=0,Ee&&o&&zo(t),tt(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ki(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=lp(r),e=Et(r,e),l){case 0:t=ia(null,t,r,e,n);break e;case 1:t=Qu(null,t,r,e,n);break e;case 11:t=Bu(null,t,r,e,n);break e;case 14:t=$u(null,t,r,Et(r.type,e),n);break e}throw Error(s(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Et(r,l),ia(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Et(r,l),Qu(e,t,r,l,n);case 3:e:{if(Ju(t),e===null)throw Error(s(387));r=t.pendingProps,o=t.memoizedState,l=o.element,su(e,t),fi(t,r,null,n);var u=t.memoizedState;if(r=u.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:u.cache,pendingSuspenseBoundaries:u.pendingSuspenseBoundaries,transitions:u.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=wr(Error(s(423)),t),t=Ku(e,t,r,n,l);break e}else if(r!==l){l=wr(Error(s(424)),t),t=Ku(e,t,r,n,l);break e}else for(pt=fn(t.stateNode.containerInfo.firstChild),ft=t,Ee=!0,Nt=null,n=ou(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(hr(),r===l){t=Jt(e,t,n);break e}tt(e,t,r,n)}t=t.child}return t;case 5:return du(t),e===null&&Oo(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,u=l.children,No(r,l)?u=null:o!==null&&No(r,o)&&(t.flags|=32),Hu(e,t),tt(e,t,u,n),t.child;case 6:return e===null&&Oo(t),null;case 13:return Gu(e,t,n);case 4:return Wo(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=gr(t,null,r,n):tt(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Et(r,l),Bu(e,t,r,l,n);case 7:return tt(e,t,t.pendingProps,n),t.child;case 8:return tt(e,t,t.pendingProps.children,n),t.child;case 12:return tt(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,u=l.value,be(ui,r._currentValue),r._currentValue=u,o!==null)if(St(o.value,u)){if(o.children===l.children&&!rt.current){t=Jt(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var f=o.dependencies;if(f!==null){u=o.child;for(var m=f.firstContext;m!==null;){if(m.context===r){if(o.tag===1){m=Qt(-1,n&-n),m.tag=2;var N=o.updateQueue;if(N!==null){N=N.shared;var T=N.pending;T===null?m.next=m:(m.next=T.next,T.next=m),N.pending=m}}o.lanes|=n,m=o.alternate,m!==null&&(m.lanes|=n),Ao(o.return,n,t),f.lanes|=n;break}m=m.next}}else if(o.tag===10)u=o.type===t.type?null:o.child;else if(o.tag===18){if(u=o.return,u===null)throw Error(s(341));u.lanes|=n,f=u.alternate,f!==null&&(f.lanes|=n),Ao(u,n,t),u=o.sibling}else u=o.child;if(u!==null)u.return=o;else for(u=o;u!==null;){if(u===t){u=null;break}if(o=u.sibling,o!==null){o.return=u.return,u=o;break}u=u.return}o=u}tt(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,yr(t,n),l=xt(l),r=r(l),t.flags|=1,tt(e,t,r,n),t.child;case 14:return r=t.type,l=Et(r,t.pendingProps),l=Et(r.type,l),$u(e,t,r,l,n);case 15:return Wu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Et(r,l),ki(e,t),t.tag=1,lt(r)?(e=!0,ri(t)):e=!1,yr(t,n),Mu(t,r,l),na(t,r,l,n),oa(null,t,r,!0,e,n);case 19:return Xu(e,t,n);case 22:return Vu(e,t,n)}throw Error(s(156,t.tag))};function kc(e,t){return ze(e,t)}function rp(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(e,t,n,r){return new rp(e,t,n,r)}function Na(e){return e=e.prototype,!(!e||!e.isReactComponent)}function lp(e){if(typeof e=="function")return Na(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ke)return 11;if(e===X)return 14}return 2}function _n(e,t){var n=e.alternate;return n===null?(n=jt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function zi(e,t,n,r,l,o){var u=2;if(r=e,typeof e=="function")Na(e)&&(u=1);else if(typeof e=="string")u=5;else e:switch(e){case oe:return qn(n.children,l,o,t);case xe:u=8,l|=8;break;case et:return e=jt(12,n,t,l|2),e.elementType=et,e.lanes=o,e;case W:return e=jt(13,n,t,l),e.elementType=W,e.lanes=o,e;case ne:return e=jt(19,n,t,l),e.elementType=ne,e.lanes=o,e;case re:return Ti(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Ue:u=10;break e;case ht:u=9;break e;case Ke:u=11;break e;case X:u=14;break e;case q:u=16,r=null;break e}throw Error(s(130,e==null?e:typeof e,""))}return t=jt(u,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function qn(e,t,n,r){return e=jt(7,e,r,t),e.lanes=n,e}function Ti(e,t,n,r){return e=jt(22,e,r,t),e.elementType=re,e.lanes=n,e.stateNode={isHidden:!1},e}function Ea(e,t,n){return e=jt(6,e,null,t),e.lanes=n,e}function Ca(e,t,n){return t=jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function ip(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=eo(0),this.expirationTimes=eo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=eo(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Pa(e,t,n,r,l,o,u,f,m){return e=new ip(e,t,n,f,m),t===1?(t=1,o===!0&&(t|=8)):t=0,o=jt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},$o(o),e}function op(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Q,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function jc(e){if(!e)return mn;e=e._reactInternals;e:{if(At(e)!==e||e.tag!==1)throw Error(s(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(lt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(s(171))}if(e.tag===1){var n=e.type;if(lt(n))return Ys(e,n,t)}return t}function _c(e,t,n,r,l,o,u,f,m){return e=Pa(n,r,!0,e,l,o,u,f,m),e.context=jc(null),n=e.current,r=nt(),l=kn(n),o=Qt(r,l),o.callback=t??null,vn(n,o,l),e.current.lanes=l,Qr(e,l,r),at(e,r),e}function Mi(e,t,n,r){var l=t.current,o=nt(),u=kn(l);return n=jc(n),t.context===null?t.context=n:t.pendingContext=n,t=Qt(o,u),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=vn(l,t,u),e!==null&&(Rt(e,l,u,o),di(e,l,u)),u}function Oi(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function bc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ra(e,t){bc(e,t),(e=e.alternate)&&bc(e,t)}function ap(){return null}var Sc=typeof reportError=="function"?reportError:function(e){console.error(e)};function La(e){this._internalRoot=e}Fi.prototype.render=La.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));Mi(e,t,null,null)},Fi.prototype.unmount=La.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Gn(function(){Mi(null,e,null,null)}),t[Bt]=null}};function Fi(e){this._internalRoot=e}Fi.prototype.unstable_scheduleHydration=function(e){if(e){var t=ss();e={blockedOn:null,target:e,priority:t};for(var n=0;n<un.length&&t!==0&&t<un[n].priority;n++);un.splice(n,0,e),n===0&&ds(e)}};function za(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Di(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Nc(){}function sp(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var N=Oi(u);o.call(N)}}var u=_c(t,r,e,0,null,!1,!1,"",Nc);return e._reactRootContainer=u,e[Bt]=u.current,ol(e.nodeType===8?e.parentNode:e),Gn(),u}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var f=r;r=function(){var N=Oi(m);f.call(N)}}var m=Pa(e,0,!1,null,null,!1,!1,"",Nc);return e._reactRootContainer=m,e[Bt]=m.current,ol(e.nodeType===8?e.parentNode:e),Gn(function(){Mi(t,m,n,r)}),m}function Ui(e,t,n,r,l){var o=n._reactRootContainer;if(o){var u=o;if(typeof l=="function"){var f=l;l=function(){var m=Oi(u);f.call(m)}}Mi(t,u,e,l)}else u=sp(n,t,e,l,r);return Oi(u)}os=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Hr(t.pendingLanes);n!==0&&(to(t,n|1),at(t,Te()),(ge&6)===0&&(_r=Te()+500,hn()))}break;case 13:Gn(function(){var r=Ht(e,1);if(r!==null){var l=nt();Rt(r,e,1,l)}}),Ra(e,1)}},no=function(e){if(e.tag===13){var t=Ht(e,134217728);if(t!==null){var n=nt();Rt(t,e,134217728,n)}Ra(e,134217728)}},as=function(e){if(e.tag===13){var t=kn(e),n=Ht(e,t);if(n!==null){var r=nt();Rt(n,e,t,r)}Ra(e,t)}},ss=function(){return je},us=function(e,t){var n=je;try{return je=e,t()}finally{je=n}},Br=function(e,t,n){switch(t){case"input":if(zn(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=ti(r);if(!l)throw Error(s(90));tr(r),zn(r,l)}}}break;case"textarea":Mn(e,n);break;case"select":t=n.value,t!=null&&Xt(e,!!n.multiple,t,!1)}},Tl=_a,ce=Gn;var up={usingClientEntryPoint:!1,Events:[ul,cr,ti,$r,zl,_a]},_l={findFiberByHostInstance:Bn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},cp={bundleType:_l.bundleType,version:_l.version,rendererPackageName:_l.rendererPackageName,rendererConfig:_l.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pe.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=de(e),e===null?null:e.stateNode},findFiberByHostInstance:_l.findFiberByHostInstance||ap,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ii=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ii.isDisabled&&Ii.supportsFiber)try{Fl=Ii.inject(cp),Tt=Ii}catch{}}return st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=up,st.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!za(t))throw Error(s(200));return op(e,t,null,n)},st.createRoot=function(e,t){if(!za(e))throw Error(s(299));var n=!1,r="",l=Sc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Pa(e,1,!1,null,null,n,!1,r,l),e[Bt]=t.current,ol(e.nodeType===8?e.parentNode:e),new La(t)},st.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=de(t),e=e===null?null:e.stateNode,e},st.flushSync=function(e){return Gn(e)},st.hydrate=function(e,t,n){if(!Di(t))throw Error(s(200));return Ui(null,e,t,!0,n)},st.hydrateRoot=function(e,t,n){if(!za(e))throw Error(s(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",u=Sc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),t=_c(t,null,e,1,n??null,l,!1,o,u),e[Bt]=t.current,ol(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new Fi(t)},st.render=function(e,t,n){if(!Di(t))throw Error(s(200));return Ui(null,e,t,!1,n)},st.unmountComponentAtNode=function(e){if(!Di(e))throw Error(s(40));return e._reactRootContainer?(Gn(function(){Ui(null,null,e,!1,function(){e._reactRootContainer=null,e[Bt]=null})}),!0):!1},st.unstable_batchedUpdates=_a,st.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Di(n))throw Error(s(200));if(e==null||e._reactInternals===void 0)throw Error(s(38));return Ui(e,t,n,!1,r)},st.version="18.3.1-next-f1338f8080-20240426",st}var Mc;function Yc(){if(Mc)return Oa.exports;Mc=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(c){console.error(c)}}return i(),Oa.exports=xp(),Oa.exports}var Oc;function wp(){if(Oc)return Ai;Oc=1;var i=Yc();return Ai.createRoot=i.createRoot,Ai.hydrateRoot=i.hydrateRoot,Ai}var kp=wp();const jp=Gc(kp);var _p=Yc();/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Pl(){return Pl=Object.assign?Object.assign.bind():function(i){for(var c=1;c<arguments.length;c++){var s=arguments[c];for(var d in s)Object.prototype.hasOwnProperty.call(s,d)&&(i[d]=s[d])}return i},Pl.apply(this,arguments)}var Sn;(function(i){i.Pop="POP",i.Push="PUSH",i.Replace="REPLACE"})(Sn||(Sn={}));const Fc="popstate";function bp(i){i===void 0&&(i={});function c(d,p){let{pathname:h,search:g,hash:k}=d.location;return $a("",{pathname:h,search:g,hash:k},p.state&&p.state.usr||null,p.state&&p.state.key||"default")}function s(d,p){return typeof p=="string"?p:Wi(p)}return Np(c,s,null,i)}function Oe(i,c){if(i===!1||i===null||typeof i>"u")throw new Error(c)}function Ga(i,c){if(!i){typeof console<"u"&&console.warn(c);try{throw new Error(c)}catch{}}}function Sp(){return Math.random().toString(36).substr(2,8)}function Dc(i,c){return{usr:i.state,key:i.key,idx:c}}function $a(i,c,s,d){return s===void 0&&(s=null),Pl({pathname:typeof i=="string"?i:i.pathname,search:"",hash:""},typeof c=="string"?Rr(c):c,{state:s,key:c&&c.key||d||Sp()})}function Wi(i){let{pathname:c="/",search:s="",hash:d=""}=i;return s&&s!=="?"&&(c+=s.charAt(0)==="?"?s:"?"+s),d&&d!=="#"&&(c+=d.charAt(0)==="#"?d:"#"+d),c}function Rr(i){let c={};if(i){let s=i.indexOf("#");s>=0&&(c.hash=i.substr(s),i=i.substr(0,s));let d=i.indexOf("?");d>=0&&(c.search=i.substr(d),i=i.substr(0,d)),i&&(c.pathname=i)}return c}function Np(i,c,s,d){d===void 0&&(d={});let{window:p=document.defaultView,v5Compat:h=!1}=d,g=p.history,k=Sn.Pop,x=null,P=E();P==null&&(P=0,g.replaceState(Pl({},g.state,{idx:P}),""));function E(){return(g.state||{idx:null}).idx}function b(){k=Sn.Pop;let O=E(),te=O==null?null:O-P;P=O,x&&x({action:k,location:A.location,delta:te})}function M(O,te){k=Sn.Push;let ie=$a(A.location,O,te);P=E()+1;let se=Dc(ie,P),pe=A.createHref(ie);try{g.pushState(se,"",pe)}catch(ye){if(ye instanceof DOMException&&ye.name==="DataCloneError")throw ye;p.location.assign(pe)}h&&x&&x({action:k,location:A.location,delta:1})}function L(O,te){k=Sn.Replace;let ie=$a(A.location,O,te);P=E();let se=Dc(ie,P),pe=A.createHref(ie);g.replaceState(se,"",pe),h&&x&&x({action:k,location:A.location,delta:0})}function U(O){let te=p.location.origin!=="null"?p.location.origin:p.location.href,ie=typeof O=="string"?O:Wi(O);return ie=ie.replace(/ $/,"%20"),Oe(te,"No window.location.(origin|href) available to create URL for href: "+ie),new URL(ie,te)}let A={get action(){return k},get location(){return i(p,g)},listen(O){if(x)throw new Error("A history only accepts one active listener");return p.addEventListener(Fc,b),x=O,()=>{p.removeEventListener(Fc,b),x=null}},createHref(O){return c(p,O)},createURL:U,encodeLocation(O){let te=U(O);return{pathname:te.pathname,search:te.search,hash:te.hash}},push:M,replace:L,go(O){return g.go(O)}};return A}var Uc;(function(i){i.data="data",i.deferred="deferred",i.redirect="redirect",i.error="error"})(Uc||(Uc={}));function Ep(i,c,s){return s===void 0&&(s="/"),Cp(i,c,s)}function Cp(i,c,s,d){let p=typeof c=="string"?Rr(c):c,h=Ya(p.pathname||"/",s);if(h==null)return null;let g=Xc(i);Pp(g);let k=null;for(let x=0;k==null&&x<g.length;++x){let P=Bp(h);k=Up(g[x],P)}return k}function Xc(i,c,s,d){c===void 0&&(c=[]),s===void 0&&(s=[]),d===void 0&&(d="");let p=(h,g,k)=>{let x={relativePath:k===void 0?h.path||"":k,caseSensitive:h.caseSensitive===!0,childrenIndex:g,route:h};x.relativePath.startsWith("/")&&(Oe(x.relativePath.startsWith(d),'Absolute route path "'+x.relativePath+'" nested under path '+('"'+d+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),x.relativePath=x.relativePath.slice(d.length));let P=Nn([d,x.relativePath]),E=s.concat(x);h.children&&h.children.length>0&&(Oe(h.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+P+'".')),Xc(h.children,c,E,P)),!(h.path==null&&!h.index)&&c.push({path:P,score:Fp(P,h.index),routesMeta:E})};return i.forEach((h,g)=>{var k;if(h.path===""||!((k=h.path)!=null&&k.includes("?")))p(h,g);else for(let x of qc(h.path))p(h,g,x)}),c}function qc(i){let c=i.split("/");if(c.length===0)return[];let[s,...d]=c,p=s.endsWith("?"),h=s.replace(/\?$/,"");if(d.length===0)return p?[h,""]:[h];let g=qc(d.join("/")),k=[];return k.push(...g.map(x=>x===""?h:[h,x].join("/"))),p&&k.push(...g),k.map(x=>i.startsWith("/")&&x===""?"/":x)}function Pp(i){i.sort((c,s)=>c.score!==s.score?s.score-c.score:Dp(c.routesMeta.map(d=>d.childrenIndex),s.routesMeta.map(d=>d.childrenIndex)))}const Rp=/^:[\w-]+$/,Lp=3,zp=2,Tp=1,Mp=10,Op=-2,Ic=i=>i==="*";function Fp(i,c){let s=i.split("/"),d=s.length;return s.some(Ic)&&(d+=Op),c&&(d+=zp),s.filter(p=>!Ic(p)).reduce((p,h)=>p+(Rp.test(h)?Lp:h===""?Tp:Mp),d)}function Dp(i,c){return i.length===c.length&&i.slice(0,-1).every((d,p)=>d===c[p])?i[i.length-1]-c[c.length-1]:0}function Up(i,c,s){let{routesMeta:d}=i,p={},h="/",g=[];for(let k=0;k<d.length;++k){let x=d[k],P=k===d.length-1,E=h==="/"?c:c.slice(h.length)||"/",b=Ip({path:x.relativePath,caseSensitive:x.caseSensitive,end:P},E),M=x.route;if(!b)return null;Object.assign(p,b.params),g.push({params:p,pathname:Nn([h,b.pathname]),pathnameBase:Qp(Nn([h,b.pathnameBase])),route:M}),b.pathnameBase!=="/"&&(h=Nn([h,b.pathnameBase]))}return g}function Ip(i,c){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[s,d]=Ap(i.path,i.caseSensitive,i.end),p=c.match(s);if(!p)return null;let h=p[0],g=h.replace(/(.)\/+$/,"$1"),k=p.slice(1);return{params:d.reduce((P,E,b)=>{let{paramName:M,isOptional:L}=E;if(M==="*"){let A=k[b]||"";g=h.slice(0,h.length-A.length).replace(/(.)\/+$/,"$1")}const U=k[b];return L&&!U?P[M]=void 0:P[M]=(U||"").replace(/%2F/g,"/"),P},{}),pathname:h,pathnameBase:g,pattern:i}}function Ap(i,c,s){c===void 0&&(c=!1),s===void 0&&(s=!0),Ga(i==="*"||!i.endsWith("*")||i.endsWith("/*"),'Route path "'+i+'" will be treated as if it were '+('"'+i.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+i.replace(/\*$/,"/*")+'".'));let d=[],p="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(g,k,x)=>(d.push({paramName:k,isOptional:x!=null}),x?"/?([^\\/]+)?":"/([^\\/]+)"));return i.endsWith("*")?(d.push({paramName:"*"}),p+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?p+="\\/*$":i!==""&&i!=="/"&&(p+="(?:(?=\\/|$))"),[new RegExp(p,c?void 0:"i"),d]}function Bp(i){try{return i.split("/").map(c=>decodeURIComponent(c).replace(/\//g,"%2F")).join("/")}catch(c){return Ga(!1,'The URL path "'+i+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+c+").")),i}}function Ya(i,c){if(c==="/")return i;if(!i.toLowerCase().startsWith(c.toLowerCase()))return null;let s=c.endsWith("/")?c.length-1:c.length,d=i.charAt(s);return d&&d!=="/"?null:i.slice(s)||"/"}const $p=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Wp=i=>$p.test(i);function Vp(i,c){c===void 0&&(c="/");let{pathname:s,search:d="",hash:p=""}=typeof i=="string"?Rr(i):i,h;if(s)if(Wp(s))h=s;else{if(s.includes("//")){let g=s;s=s.replace(/\/\/+/g,"/"),Ga(!1,"Pathnames cannot have embedded double slashes - normalizing "+(g+" -> "+s))}s.startsWith("/")?h=Ac(s.substring(1),"/"):h=Ac(s,c)}else h=c;return{pathname:h,search:Jp(d),hash:Kp(p)}}function Ac(i,c){let s=c.replace(/\/+$/,"").split("/");return i.split("/").forEach(p=>{p===".."?s.length>1&&s.pop():p!=="."&&s.push(p)}),s.length>1?s.join("/"):"/"}function Ua(i,c,s,d){return"Cannot include a '"+i+"' character in a manually specified "+("`to."+c+"` field ["+JSON.stringify(d)+"].  Please separate it out to the ")+("`to."+s+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Hp(i){return i.filter((c,s)=>s===0||c.route.path&&c.route.path.length>0)}function Xa(i,c){let s=Hp(i);return c?s.map((d,p)=>p===s.length-1?d.pathname:d.pathnameBase):s.map(d=>d.pathnameBase)}function qa(i,c,s,d){d===void 0&&(d=!1);let p;typeof i=="string"?p=Rr(i):(p=Pl({},i),Oe(!p.pathname||!p.pathname.includes("?"),Ua("?","pathname","search",p)),Oe(!p.pathname||!p.pathname.includes("#"),Ua("#","pathname","hash",p)),Oe(!p.search||!p.search.includes("#"),Ua("#","search","hash",p)));let h=i===""||p.pathname==="",g=h?"/":p.pathname,k;if(g==null)k=s;else{let b=c.length-1;if(!d&&g.startsWith("..")){let M=g.split("/");for(;M[0]==="..";)M.shift(),b-=1;p.pathname=M.join("/")}k=b>=0?c[b]:"/"}let x=Vp(p,k),P=g&&g!=="/"&&g.endsWith("/"),E=(h||g===".")&&s.endsWith("/");return!x.pathname.endsWith("/")&&(P||E)&&(x.pathname+="/"),x}const Nn=i=>i.join("/").replace(/\/\/+/g,"/"),Qp=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),Jp=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,Kp=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i;function Gp(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}const Zc=["post","put","patch","delete"];new Set(Zc);const Yp=["get",...Zc];new Set(Yp);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Rl(){return Rl=Object.assign?Object.assign.bind():function(i){for(var c=1;c<arguments.length;c++){var s=arguments[c];for(var d in s)Object.prototype.hasOwnProperty.call(s,d)&&(i[d]=s[d])}return i},Rl.apply(this,arguments)}const Za=w.createContext(null),Xp=w.createContext(null),En=w.createContext(null),Ki=w.createContext(null),Gt=w.createContext({outlet:null,matches:[],isDataRoute:!1}),ed=w.createContext(null);function qp(i,c){let{relative:s}=c===void 0?{}:c;Lr()||Oe(!1);let{basename:d,navigator:p}=w.useContext(En),{hash:h,pathname:g,search:k}=nd(i,{relative:s}),x=g;return d!=="/"&&(x=g==="/"?d:Nn([d,g])),p.createHref({pathname:x,search:k,hash:h})}function Lr(){return w.useContext(Ki)!=null}function Ut(){return Lr()||Oe(!1),w.useContext(Ki).location}function td(i){w.useContext(En).static||w.useLayoutEffect(i)}function Cn(){let{isDataRoute:i}=w.useContext(Gt);return i?fm():Zp()}function Zp(){Lr()||Oe(!1);let i=w.useContext(Za),{basename:c,future:s,navigator:d}=w.useContext(En),{matches:p}=w.useContext(Gt),{pathname:h}=Ut(),g=JSON.stringify(Xa(p,s.v7_relativeSplatPath)),k=w.useRef(!1);return td(()=>{k.current=!0}),w.useCallback(function(P,E){if(E===void 0&&(E={}),!k.current)return;if(typeof P=="number"){d.go(P);return}let b=qa(P,JSON.parse(g),h,E.relative==="path");i==null&&c!=="/"&&(b.pathname=b.pathname==="/"?c:Nn([c,b.pathname])),(E.replace?d.replace:d.push)(b,E.state,E)},[c,d,g,h,i])}function em(){let{matches:i}=w.useContext(Gt),c=i[i.length-1];return c?c.params:{}}function nd(i,c){let{relative:s}=c===void 0?{}:c,{future:d}=w.useContext(En),{matches:p}=w.useContext(Gt),{pathname:h}=Ut(),g=JSON.stringify(Xa(p,d.v7_relativeSplatPath));return w.useMemo(()=>qa(i,JSON.parse(g),h,s==="path"),[i,g,h,s])}function tm(i,c){return nm(i,c)}function nm(i,c,s,d){Lr()||Oe(!1);let{navigator:p}=w.useContext(En),{matches:h}=w.useContext(Gt),g=h[h.length-1],k=g?g.params:{};g&&g.pathname;let x=g?g.pathnameBase:"/";g&&g.route;let P=Ut(),E;if(c){var b;let O=typeof c=="string"?Rr(c):c;x==="/"||(b=O.pathname)!=null&&b.startsWith(x)||Oe(!1),E=O}else E=P;let M=E.pathname||"/",L=M;if(x!=="/"){let O=x.replace(/^\//,"").split("/");L="/"+M.replace(/^\//,"").split("/").slice(O.length).join("/")}let U=Ep(i,{pathname:L}),A=am(U&&U.map(O=>Object.assign({},O,{params:Object.assign({},k,O.params),pathname:Nn([x,p.encodeLocation?p.encodeLocation(O.pathname).pathname:O.pathname]),pathnameBase:O.pathnameBase==="/"?x:Nn([x,p.encodeLocation?p.encodeLocation(O.pathnameBase).pathname:O.pathnameBase])})),h,s,d);return c&&A?w.createElement(Ki.Provider,{value:{location:Rl({pathname:"/",search:"",hash:"",state:null,key:"default"},E),navigationType:Sn.Pop}},A):A}function rm(){let i=dm(),c=Gp(i)?i.status+" "+i.statusText:i instanceof Error?i.message:JSON.stringify(i),s=i instanceof Error?i.stack:null,p={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},c),s?w.createElement("pre",{style:p},s):null,null)}const lm=w.createElement(rm,null);class im extends w.Component{constructor(c){super(c),this.state={location:c.location,revalidation:c.revalidation,error:c.error}}static getDerivedStateFromError(c){return{error:c}}static getDerivedStateFromProps(c,s){return s.location!==c.location||s.revalidation!=="idle"&&c.revalidation==="idle"?{error:c.error,location:c.location,revalidation:c.revalidation}:{error:c.error!==void 0?c.error:s.error,location:s.location,revalidation:c.revalidation||s.revalidation}}componentDidCatch(c,s){console.error("React Router caught the following error during render",c,s)}render(){return this.state.error!==void 0?w.createElement(Gt.Provider,{value:this.props.routeContext},w.createElement(ed.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function om(i){let{routeContext:c,match:s,children:d}=i,p=w.useContext(Za);return p&&p.static&&p.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(p.staticContext._deepestRenderedBoundaryId=s.route.id),w.createElement(Gt.Provider,{value:c},d)}function am(i,c,s,d){var p;if(c===void 0&&(c=[]),s===void 0&&(s=null),d===void 0&&(d=null),i==null){var h;if(!s)return null;if(s.errors)i=s.matches;else if((h=d)!=null&&h.v7_partialHydration&&c.length===0&&!s.initialized&&s.matches.length>0)i=s.matches;else return null}let g=i,k=(p=s)==null?void 0:p.errors;if(k!=null){let E=g.findIndex(b=>b.route.id&&(k==null?void 0:k[b.route.id])!==void 0);E>=0||Oe(!1),g=g.slice(0,Math.min(g.length,E+1))}let x=!1,P=-1;if(s&&d&&d.v7_partialHydration)for(let E=0;E<g.length;E++){let b=g[E];if((b.route.HydrateFallback||b.route.hydrateFallbackElement)&&(P=E),b.route.id){let{loaderData:M,errors:L}=s,U=b.route.loader&&M[b.route.id]===void 0&&(!L||L[b.route.id]===void 0);if(b.route.lazy||U){x=!0,P>=0?g=g.slice(0,P+1):g=[g[0]];break}}}return g.reduceRight((E,b,M)=>{let L,U=!1,A=null,O=null;s&&(L=k&&b.route.id?k[b.route.id]:void 0,A=b.route.errorElement||lm,x&&(P<0&&M===0?(pm("route-fallback"),U=!0,O=null):P===M&&(U=!0,O=b.route.hydrateFallbackElement||null)));let te=c.concat(g.slice(0,M+1)),ie=()=>{let se;return L?se=A:U?se=O:b.route.Component?se=w.createElement(b.route.Component,null):b.route.element?se=b.route.element:se=E,w.createElement(om,{match:b,routeContext:{outlet:E,matches:te,isDataRoute:s!=null},children:se})};return s&&(b.route.ErrorBoundary||b.route.errorElement||M===0)?w.createElement(im,{location:s.location,revalidation:s.revalidation,component:A,error:L,children:ie(),routeContext:{outlet:null,matches:te,isDataRoute:!0}}):ie()},null)}var rd=(function(i){return i.UseBlocker="useBlocker",i.UseRevalidator="useRevalidator",i.UseNavigateStable="useNavigate",i})(rd||{}),ld=(function(i){return i.UseBlocker="useBlocker",i.UseLoaderData="useLoaderData",i.UseActionData="useActionData",i.UseRouteError="useRouteError",i.UseNavigation="useNavigation",i.UseRouteLoaderData="useRouteLoaderData",i.UseMatches="useMatches",i.UseRevalidator="useRevalidator",i.UseNavigateStable="useNavigate",i.UseRouteId="useRouteId",i})(ld||{});function sm(i){let c=w.useContext(Za);return c||Oe(!1),c}function um(i){let c=w.useContext(Xp);return c||Oe(!1),c}function cm(i){let c=w.useContext(Gt);return c||Oe(!1),c}function id(i){let c=cm(),s=c.matches[c.matches.length-1];return s.route.id||Oe(!1),s.route.id}function dm(){var i;let c=w.useContext(ed),s=um(),d=id();return c!==void 0?c:(i=s.errors)==null?void 0:i[d]}function fm(){let{router:i}=sm(rd.UseNavigateStable),c=id(ld.UseNavigateStable),s=w.useRef(!1);return td(()=>{s.current=!0}),w.useCallback(function(p,h){h===void 0&&(h={}),s.current&&(typeof p=="number"?i.navigate(p):i.navigate(p,Rl({fromRouteId:c},h)))},[i,c])}const Bc={};function pm(i,c,s){Bc[i]||(Bc[i]=!0)}function mm(i,c){i==null||i.v7_startTransition,i==null||i.v7_relativeSplatPath}function od(i){let{to:c,replace:s,state:d,relative:p}=i;Lr()||Oe(!1);let{future:h,static:g}=w.useContext(En),{matches:k}=w.useContext(Gt),{pathname:x}=Ut(),P=Cn(),E=qa(c,Xa(k,h.v7_relativeSplatPath),x,p==="path"),b=JSON.stringify(E);return w.useEffect(()=>P(JSON.parse(b),{replace:s,state:d,relative:p}),[P,b,p,s,d]),null}function Nl(i){Oe(!1)}function hm(i){let{basename:c="/",children:s=null,location:d,navigationType:p=Sn.Pop,navigator:h,static:g=!1,future:k}=i;Lr()&&Oe(!1);let x=c.replace(/^\/*/,"/"),P=w.useMemo(()=>({basename:x,navigator:h,static:g,future:Rl({v7_relativeSplatPath:!1},k)}),[x,k,h,g]);typeof d=="string"&&(d=Rr(d));let{pathname:E="/",search:b="",hash:M="",state:L=null,key:U="default"}=d,A=w.useMemo(()=>{let O=Ya(E,x);return O==null?null:{location:{pathname:O,search:b,hash:M,state:L,key:U},navigationType:p}},[x,E,b,M,L,U,p]);return A==null?null:w.createElement(En.Provider,{value:P},w.createElement(Ki.Provider,{children:s,value:A}))}function gm(i){let{children:c,location:s}=i;return tm(Wa(c),s)}new Promise(()=>{});function Wa(i,c){c===void 0&&(c=[]);let s=[];return w.Children.forEach(i,(d,p)=>{if(!w.isValidElement(d))return;let h=[...c,p];if(d.type===w.Fragment){s.push.apply(s,Wa(d.props.children,h));return}d.type!==Nl&&Oe(!1),!d.props.index||!d.props.children||Oe(!1);let g={id:d.props.id||h.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,loader:d.props.loader,action:d.props.action,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(g.children=Wa(d.props.children,h)),s.push(g)}),s}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Va(){return Va=Object.assign?Object.assign.bind():function(i){for(var c=1;c<arguments.length;c++){var s=arguments[c];for(var d in s)Object.prototype.hasOwnProperty.call(s,d)&&(i[d]=s[d])}return i},Va.apply(this,arguments)}function vm(i,c){if(i==null)return{};var s={},d=Object.keys(i),p,h;for(h=0;h<d.length;h++)p=d[h],!(c.indexOf(p)>=0)&&(s[p]=i[p]);return s}function ym(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function xm(i,c){return i.button===0&&(!c||c==="_self")&&!ym(i)}const wm=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],km="6";try{window.__reactRouterVersion=km}catch{}const jm="startTransition",$c=gp[jm];function _m(i){let{basename:c,children:s,future:d,window:p}=i,h=w.useRef();h.current==null&&(h.current=bp({window:p,v5Compat:!0}));let g=h.current,[k,x]=w.useState({action:g.action,location:g.location}),{v7_startTransition:P}=d||{},E=w.useCallback(b=>{P&&$c?$c(()=>x(b)):x(b)},[x,P]);return w.useLayoutEffect(()=>g.listen(E),[g,E]),w.useEffect(()=>mm(d),[d]),w.createElement(hm,{basename:c,children:s,location:k.location,navigationType:k.action,navigator:g,future:d})}const bm=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Sm=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Nm=w.forwardRef(function(c,s){let{onClick:d,relative:p,reloadDocument:h,replace:g,state:k,target:x,to:P,preventScrollReset:E,viewTransition:b}=c,M=vm(c,wm),{basename:L}=w.useContext(En),U,A=!1;if(typeof P=="string"&&Sm.test(P)&&(U=P,bm))try{let se=new URL(window.location.href),pe=P.startsWith("//")?new URL(se.protocol+P):new URL(P),ye=Ya(pe.pathname,L);pe.origin===se.origin&&ye!=null?P=ye+pe.search+pe.hash:A=!0}catch{}let O=qp(P,{relative:p}),te=Em(P,{replace:g,state:k,target:x,preventScrollReset:E,relative:p,viewTransition:b});function ie(se){d&&d(se),se.defaultPrevented||te(se)}return w.createElement("a",Va({},M,{href:U||O,onClick:A||h?d:ie,ref:s,target:x}))});var Wc;(function(i){i.UseScrollRestoration="useScrollRestoration",i.UseSubmit="useSubmit",i.UseSubmitFetcher="useSubmitFetcher",i.UseFetcher="useFetcher",i.useViewTransitionState="useViewTransitionState"})(Wc||(Wc={}));var Vc;(function(i){i.UseFetcher="useFetcher",i.UseFetchers="useFetchers",i.UseScrollRestoration="useScrollRestoration"})(Vc||(Vc={}));function Em(i,c){let{target:s,replace:d,state:p,preventScrollReset:h,relative:g,viewTransition:k}=c===void 0?{}:c,x=Cn(),P=Ut(),E=nd(i,{relative:g});return w.useCallback(b=>{if(xm(b,s)){b.preventDefault();let M=d!==void 0?d:Wi(P)===Wi(E);x(i,{replace:M,state:p,preventScrollReset:h,relative:g,viewTransition:k})}},[P,x,E,d,p,s,i,h,g,k])}const ad=Ji.createContext(null),es=document.createElement("div");es.id="root";document.body.appendChild(es);const sd=document.createElement("style");sd.textContent=`
  :root {
    --bg: #f4efdf;
    --bg-2: #e9ddc0;
    --paper: rgba(255, 251, 243, 0.88);
    --paper-strong: rgba(255, 251, 243, 0.96);
    --paper-faint: rgba(255, 255, 255, 0.56);
    --ink: #1f2929;
    --muted: #61716d;
    --accent: #1d7b6c;
    --accent-soft: rgba(29, 123, 108, 0.12);
    --accent-strong: #228f47;
    --warm: #b86435;
    --warm-soft: rgba(184, 100, 53, 0.12);
    --danger: #b23a33;
    --danger-soft: rgba(178, 58, 51, 0.12);
    --warning: #c87418;
    --warning-soft: rgba(200, 116, 24, 0.14);
    --warning-bg: rgba(226, 150, 65, 0.82);
    --danger-bg: rgba(222, 92, 86, 0.82);
    --info: #246bca;
    --info-soft: rgba(36, 107, 202, 0.14);
    --info-strong: #1f6ff0;
    --success-bg: rgba(113, 214, 170, 0.86);
    --stopped-bg: rgba(170, 178, 176, 0.54);
    --error-bg: rgba(239, 131, 123, 0.84);
    --line: rgba(31, 41, 41, 0.12);
    --shadow: 0 18px 54px rgba(39, 42, 40, 0.12);
    --editor-grid: 20px;
    --radius-xl: 28px;
    --radius-lg: 20px;
    --radius-md: 14px;
  }
  :root[data-theme='dark'] {
    --bg: #171714;
    --bg-2: #21211d;
    --paper: rgba(32, 33, 29, 0.88);
    --paper-strong: rgba(28, 29, 26, 0.96);
    --paper-faint: rgba(255, 255, 255, 0.06);
    --ink: #efe7d8;
    --muted: #b7afa2;
    --accent: #63c4b2;
    --accent-soft: rgba(99, 196, 178, 0.14);
    --accent-strong: #34b85a;
    --warm: #d89063;
    --warm-soft: rgba(216, 144, 99, 0.16);
    --danger: #ef8a7f;
    --danger-soft: rgba(239, 138, 127, 0.14);
    --warning: #d88a34;
    --warning-soft: rgba(239, 179, 95, 0.16);
    --warning-bg: rgba(190, 124, 43, 0.82);
    --danger-bg: rgba(196, 83, 76, 0.82);
    --info: #7cb0ff;
    --info-soft: rgba(124, 176, 255, 0.16);
    --info-strong: #5f96ff;
    --success-bg: rgba(32, 143, 118, 0.82);
    --stopped-bg: rgba(98, 108, 108, 0.42);
    --error-bg: rgba(173, 68, 61, 0.82);
    --line: rgba(239, 231, 216, 0.12);
    --shadow: 0 18px 54px rgba(0, 0, 0, 0.28);
  }
  * { box-sizing: border-box; }
  html, body, #root { min-height: 100%; }
  body {
    margin: 0;
    color: var(--ink);
    font-family: Georgia, 'Iowan Old Style', serif;
    background:
      radial-gradient(circle, rgba(24, 53, 43, 0.24) 1.1px, transparent 1.3px) 0 0 / var(--editor-grid) var(--editor-grid),
      linear-gradient(180deg, #faf6ed 0%, var(--bg) 100%);
  }
  :root[data-theme='dark'] body {
    background:
      radial-gradient(circle, rgba(236, 229, 213, 0.16) 1.1px, transparent 1.3px) 0 0 / var(--editor-grid) var(--editor-grid),
      linear-gradient(180deg, #1f1d1a 0%, var(--bg) 100%);
  }
  button, input, textarea, select {
    font: inherit;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .app-shell {
    max-width: 1240px;
    margin: 0 auto;
    padding: 28px 18px 132px;
  }
  .muted {
    color: var(--muted);
  }
  .nav-pills {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
  }
  .pill-link,
  .pill-button,
  .button,
  .button-saved,
  .button-open,
  .button-neutral,
  .button-status-start,
  .button-status-stop,
  .button-secondary,
  .button-warning,
  .button-danger,
  .theme-option {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 42px;
    padding: 0 15px;
    border-radius: 999px;
    border: 1px solid transparent;
    cursor: pointer;
    transition: transform 120ms ease, box-shadow 120ms ease, background-color 120ms ease;
  }
  .icon-action {
    width: 42px;
    min-height: 42px;
    padding: 0;
  }
  .icon-action svg {
    width: 18px;
    height: 18px;
    display: block;
    transform: translateY(0);
  }
  .button-secondary.icon-action {
    width: 42px;
    min-height: 42px;
    padding: 0;
    border-radius: 999px;
  }
  .mcp-action svg {
    width: 21px;
    height: 21px;
  }
  .button-back {
    min-width: 42px;
    padding: 0;
  }
  .info-glyph {
    font-size: 20px;
    line-height: 1;
    font-style: italic;
    font-weight: 600;
    font-family: Georgia, 'Iowan Old Style', serif;
    display: inline-block;
    transform: translateY(0.5px);
  }
  .pill-link,
  .button-secondary {
    background: rgba(255, 255, 255, 0.58);
    border-color: var(--line);
    color: var(--ink);
  }
  .pill-link.active {
    background: var(--accent-soft);
    color: var(--accent);
    border-color: rgba(29, 123, 108, 0.25);
  }
  :root[data-theme='dark'] .pill-link.active {
    border-color: rgba(99, 196, 178, 0.3);
  }
  .button,
  .pill-button {
    background: var(--accent-strong);
    color: white;
    box-shadow: 0 12px 28px rgba(52, 184, 90, 0.26);
  }
  .button-open {
    background: var(--info-strong);
    color: white;
    box-shadow: 0 12px 28px rgba(31, 111, 240, 0.22);
  }
  .button-saved {
    background: var(--accent-strong);
    color: white;
    box-shadow: 0 12px 28px rgba(52, 184, 90, 0.26);
  }
  .button-neutral,
  .button-status-start,
  .button-status-stop {
    color: white;
  }
  .button-status-start {
    background: var(--accent-strong);
    box-shadow: 0 12px 28px rgba(52, 184, 90, 0.26);
  }
  .button-status-stop {
    background: #de5c56;
    box-shadow: 0 12px 28px rgba(222, 92, 86, 0.22);
  }
  .button-neutral {
    background: rgba(98, 108, 108, 0.18);
    border-color: var(--line);
    color: var(--muted);
    box-shadow: none;
  }
  .button-danger {
    background: #d13c36;
    color: white;
    box-shadow: 0 12px 28px rgba(209, 60, 54, 0.24);
  }
  .button-warning {
    background: var(--warning);
    color: white;
    box-shadow: 0 12px 28px rgba(195, 126, 44, 0.24);
  }
  .button-warning:disabled,
  .button-danger:disabled {
    background: color-mix(in srgb, var(--muted) 78%, white 22%);
    color: rgba(255, 255, 255, 0.82);
    border-color: transparent;
    box-shadow: none;
    cursor: not-allowed;
    transform: none;
    opacity: 1;
  }
  :root[data-theme='dark'] .button-warning:disabled,
  :root[data-theme='dark'] .button-danger:disabled {
    background: color-mix(in srgb, var(--muted) 72%, #252522 28%);
    color: rgba(239, 231, 216, 0.74);
  }
  .pill-link:hover,
  .pill-button:hover,
  .button:hover,
  .button-secondary:hover,
  .button-warning:hover,
  .button-danger:hover {
    transform: translateY(-1px);
  }
  .layout-grid {
    display: grid;
    gap: 20px;
  }
  .dashboard-grid {
    display: grid;
    gap: 20px;
    grid-template-columns: minmax(0, 1fr);
  }
  .panel {
    border-radius: var(--radius-xl);
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    backdrop-filter: blur(10px);
    overflow: visible;
  }
  .panel-head {
    padding: 22px 24px 0;
  }
  .panel-head-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }
  .panel-body {
    padding: 22px 24px 24px;
  }
  .panel-head h2,
  .panel-head h3,
  .panel-body h2,
  .panel-body h3 {
    margin: 0 0 6px;
    font-size: 1.5rem;
  }
  .section-copy {
    margin: 0;
    color: var(--muted);
    line-height: 1.55;
  }
  .inline-project-id {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 8px;
    background: rgba(98, 108, 108, 0.16);
    color: var(--ink);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.95em;
  }
  :root[data-theme='dark'] .inline-project-id {
    background: rgba(255, 255, 255, 0.12);
  }
  .group-list {
    display: grid;
    gap: 18px;
  }
  .group-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
  }
  .group-header-title {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
    flex: 1;
  }
  .group-header-divider {
    height: 1px;
    flex: 1;
    min-width: 28px;
    background: var(--line);
  }
  .group-header h3 {
    margin: 0;
    font-size: 1.25rem;
  }
  .project-cards {
    display: grid;
    gap: 14px;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .project-card {
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    display: grid;
    gap: 14px;
    padding: 0 18px 18px;
    border-radius: var(--radius-lg);
    background: var(--paper-faint);
    border: 1px solid var(--line);
    overflow: hidden;
  }
  .project-card-header {
    padding: 16px 18px 0;
    margin: 0 -18px;
  }
  .project-card.state-running .project-card-header {
    background: var(--success-bg);
  }
  .project-card.state-busy .project-card-header {
    background: rgba(96, 165, 250, 0.88);
  }
  .project-card.state-stopped .project-card-header {
    background: var(--stopped-bg);
  }
  .project-card.state-error .project-card-header {
    background: var(--error-bg);
  }
  .project-card-top {
    min-width: 0;
    grid-template-columns: minmax(0, 1fr);
    display: grid;
    gap: 14px;
  }
  .project-card h4 {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
    margin: 0;
    font-size: 1.2rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .project-card-divider {
    border: 0;
    border-top: 1px solid var(--line);
    width: calc(100% + 36px);
    margin: 0 -18px;
  }
  .project-title-container { min-width: 0; overflow: hidden; }
  .tooltip-target { min-width: 0; }
  .tooltip-target:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 12px; }
  .portal-tooltip {
    position: fixed;
    z-index: 10000;
    max-width: calc(100vw - 20px);
    padding: 8px 10px;
    border-radius: 10px;
    background: var(--ink);
    color: var(--paper);
    font-size: 0.78rem;
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.2);
    pointer-events: none;
  }
  .disk-metric { position: relative; overflow: hidden; height: 100%; padding-bottom: 20px; }
  .disk-breakdown { position: absolute; bottom: 0; left: 0; right: 0; height: 8px; display: flex; }
  .disk-metric.metric-warning .disk-breakdown,
  .disk-metric.metric-danger .disk-breakdown {
    box-shadow: 0 -2px 4px rgba(0, 0, 0, 0.22);
  }
  .disk-breakdown-segment { min-width: 0; }
  .disk-tooltip-line { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
  .disk-tooltip-line + .disk-tooltip-line { margin-top: 5px; }
  .disk-tooltip-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
  .disk-tooltip { background: var(--paper-strong); color: var(--ink); border: 1px solid var(--line); font-size: 1.014rem; }
  .disk-tooltip-value { margin-left: auto; font-variant-numeric: tabular-nums; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }
  .export-job-actions { display: flex; justify-content: center; }
  .export-download:disabled { opacity: 0.4; cursor: not-allowed; }
  .job-row-header { flex-wrap: wrap; }
  .badges {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 9px;
    border-radius: 999px;
    font-size: 0.78rem;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    background: rgba(31, 41, 41, 0.06);
    color: var(--ink);
  }
  .badge.running { background: rgba(29, 123, 108, 0.14); color: var(--accent); }
  .badge.stopped { background: rgba(96, 112, 109, 0.14); color: #536260; }
  .badge.error { background: rgba(184, 100, 53, 0.14); color: var(--warm); }
  .badge.install-ready { background: rgba(29, 123, 108, 0.12); color: var(--accent); }
  .badge.install-failed { background: rgba(184, 100, 53, 0.14); color: var(--warm); }
  .badge.neutral { background: rgba(98, 108, 108, 0.14); color: var(--muted); }
  .meta-grid {
    display: grid;
    gap: 12px;
    margin-top: 0;
  }
  .metrics-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  .meta-item {
    display: grid;
    gap: 6px;
  }
  .metrics-row .meta-item {
    text-align: center;
    justify-items: center;
  }
  .metrics-row .metric-chip {
    font-variant-numeric: tabular-nums;
  }
  .meta-item strong {
    line-height: 1.2;
  }
  .metrics-row .meta-item strong {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .meta-item span:first-child {
    color: var(--muted);
    font-size: 0.85rem;
  }
  .metric-chip {
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid transparent;
    background: rgba(31, 41, 41, 0.05);
  }
  .metric-chip.metric-warning {
    background: var(--warning-bg);
    border-color: rgba(200, 116, 24, 0.2);
  }
  .metric-chip.metric-danger {
    background: var(--danger-bg);
    border-color: rgba(178, 58, 51, 0.24);
  }
  .timestamp-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }
  .timestamp-row strong {
    font-size: 0.95rem;
  }
  .quick-actions,
  .button-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .action-menu {
    position: relative;
  }
  .action-popover {
    position: absolute;
    bottom: calc(100% + 8px);
    left: 0;
    z-index: 20;
    min-width: 180px;
    width: max-content;
    max-width: min(260px, calc(100vw - 48px));
    display: grid;
    gap: 8px;
    padding: 10px;
    border-radius: 16px;
    border: 1px solid rgba(31, 41, 41, 0.14);
    background: rgba(255, 255, 255, 0.98);
    box-shadow: 0 16px 40px rgba(15, 23, 42, 0.16);
  }
  .role-picker-popover {
    position: relative;
    inset: auto;
    width: 100%;
    max-width: none;
    margin-top: 12px;
    max-height: 320px;
    overflow: auto;
  }
  .action-option {
    width: 100%;
    display: grid;
    gap: 4px;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid rgba(31, 41, 41, 0.12);
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
  }
  .action-option:hover:not(:disabled) {
    border-color: rgba(29, 123, 108, 0.22);
    background: var(--accent-soft);
  }
  .action-option:disabled {
    opacity: 0.6;
    cursor: wait;
  }
  .action-option strong {
    font-size: 0.95rem;
  }
  .action-option span {
    color: var(--muted);
    font-size: 0.86rem;
    line-height: 1.4;
  }
  @media (max-width: 640px) {
    .action-popover {
      left: 0;
      right: auto;
      max-width: calc(100vw - 48px);
    }
  }
  .project-actions-row {
    justify-content: flex-start;
    align-items: center;
  }
  .button-row.centered {
    justify-content: center;
  }
  .jobs-list-footer {
    margin-bottom: -12px;
  }
  .quick-actions {
    margin-top: 0;
    align-items: center;
  }
  .mcp-copy-success {
    color: var(--accent-strong);
  }
  .inline-feedback {
    display: inline-flex;
    align-items: center;
    min-height: 42px;
    padding: 0 14px;
    border-radius: 999px;
    border: 1px solid transparent;
    font-size: 0.92rem;
    transition: opacity 160ms ease;
  }
  .inline-feedback.pending {
    background: var(--accent-soft);
    border-color: rgba(29, 123, 108, 0.18);
    color: var(--accent);
    animation: pulse 1.2s ease-in-out infinite;
  }
  .inline-feedback.success {
    background: rgba(29, 123, 108, 0.1);
    border-color: rgba(29, 123, 108, 0.14);
    color: #145b50;
  }
  .inline-feedback.subtle {
    min-height: auto;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    color: var(--muted);
    font-size: 0.9rem;
  }
  .field-grid {
    display: grid;
    gap: 14px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .field,
  .field-full {
    display: grid;
    gap: 8px;
  }
  .field-full {
    grid-column: 1 / -1;
  }
  label {
    font-size: 0.9rem;
    color: var(--muted);
  }
  .field label,
  .field-full label,
  .meta-item > span:first-child,
  .detail-label,
  .lockfile-label {
    font-weight: 600;
  }
  input,
  textarea,
  select {
    width: 100%;
    padding: 12px 14px;
    border-radius: var(--radius-md);
    border: 1px solid rgba(31, 41, 41, 0.16);
    background: rgba(255, 255, 255, 0.78);
    color: var(--ink);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  :root[data-theme='dark'] input,
  :root[data-theme='dark'] textarea,
  :root[data-theme='dark'] select,
  :root[data-theme='dark'] .checkbox-row,
  :root[data-theme='dark'] .close-button,
  :root[data-theme='dark'] .pill-link,
  :root[data-theme='dark'] .button-secondary,
  :root[data-theme='dark'] .button-neutral,
  :root[data-theme='dark'] .project-card:not(.state-running):not(.state-error),
  :root[data-theme='dark'] .metric-chip:not(.metric-warning):not(.metric-danger),
  :root[data-theme='dark'] .job-row,
  :root[data-theme='dark'] .summary-block,
  :root[data-theme='dark'] .detail-row,
  :root[data-theme='dark'] .lockfile-row,
  :root[data-theme='dark'] .limits-card,
  :root[data-theme='dark'] .hero-note,
  :root[data-theme='dark'] .empty-state {
    background: rgba(255, 255, 255, 0.06);
    color: var(--ink);
    border-color: var(--line);
  }
  :root[data-theme='dark'] .project-detail-card {
    background: var(--paper);
    color: var(--ink);
    border-color: var(--line);
  }
  :root[data-theme='dark'] .action-popover {
    background: rgba(10, 10, 12, 0.98);
    border-color: var(--line);
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.35);
  }
  :root[data-theme='dark'] .action-option {
    border-color: var(--line);
    background: rgba(255, 255, 255, 0.02);
  }
  textarea {
    min-height: 180px;
    resize: vertical;
    line-height: 1.45;
  }
  input:focus,
  textarea:focus,
  select:focus {
    outline: 2px solid rgba(29, 123, 108, 0.22);
    border-color: rgba(29, 123, 108, 0.38);
  }
  .checkbox-row {
    display: flex;
    align-items: center;
    gap: 10px;
    min-height: 48px;
    padding: 0 14px;
    border-radius: var(--radius-md);
    border: 1px solid rgba(31, 41, 41, 0.16);
    background: rgba(255, 255, 255, 0.78);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .checkbox-row label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex: 0 1 auto;
  }
  .checkbox-row.is-disabled {
    color: var(--muted);
    background: rgba(255, 255, 255, 0.5);
    border-style: dashed;
  }
  :root[data-theme='dark'] .checkbox-row.is-disabled {
    background: rgba(255, 255, 255, 0.03);
  }
  .checkbox-row input {
    width: auto;
    margin: 0;
  }
  .checkbox-row input:disabled {
    cursor: not-allowed;
  }
  .info-bubble {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 1px solid currentColor;
    color: var(--muted);
    font-size: 0.72rem;
    font-weight: 700;
    cursor: help;
    flex: 0 0 auto;
    position: relative;
  }
  .info-bubble::after {
    content: attr(data-tooltip);
    position: absolute;
    left: 50%;
    bottom: calc(100% + 8px);
    transform: translateX(-50%);
    padding: 8px 10px;
    border-radius: 10px;
    background: rgba(20, 24, 24, 0.96);
    color: #f7f3eb;
    white-space: nowrap;
    font-size: 0.72rem;
    line-height: 1.2;
    opacity: 0;
    pointer-events: none;
    transition: opacity 80ms ease-out;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
    z-index: 10;
  }
  .info-bubble:hover::after,
  .info-bubble:focus-visible::after {
    opacity: 1;
  }
  :root[data-theme='dark'] .info-bubble::after {
    background: rgba(243, 237, 225, 0.96);
    color: #1f2929;
  }
  .notice,
  .error-banner,
  .success-banner {
    padding: 12px 14px;
    border-radius: 16px;
    line-height: 1.45;
  }
  .notice {
    background: rgba(29, 123, 108, 0.09);
    color: var(--accent);
  }
  .error-banner {
    background: rgba(184, 100, 53, 0.12);
    color: #8f4824;
  }
  .success-banner {
    background: rgba(29, 123, 108, 0.1);
    color: #145b50;
  }
  .empty-state {
    padding: 20px;
    border-radius: var(--radius-lg);
    border: 1px dashed rgba(31, 41, 41, 0.18);
    color: var(--muted);
    background: rgba(255, 255, 255, 0.38);
  }
  .jobs-list {
    display: grid;
    gap: 12px;
    align-content: start;
  }
  .job-row {
    display: grid;
    gap: 8px;
    padding: 0 16px 16px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.58);
    border: 1px solid var(--line);
    overflow: hidden;
  }
  .job-row-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 14px 16px 12px;
    margin: 0 -16px;
  }
  .job-row.state-succeeded .job-row-header {
    background: var(--success-bg);
  }
  .job-row.state-running .job-row-header {
    background: rgba(96, 165, 250, 0.88);
  }
  .job-row.state-failed .job-row-header {
    background: var(--error-bg);
  }
  .job-row-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .job-row-meta {
    display: grid;
    gap: 12px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .job-row-meta .meta-item:last-child {
    justify-items: end;
    text-align: right;
  }
  .detail-grid {
    display: grid;
    gap: 20px;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
    align-items: start;
  }
  .project-detail-stack {
    display: grid;
    gap: 20px;
  }
  .summary-grid {
    display: grid;
    gap: 18px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .summary-block {
    padding: 18px;
    border-radius: var(--radius-lg);
    background: rgba(255, 255, 255, 0.58);
    border: 1px solid var(--line);
  }
  .summary-block h3 {
    margin: 0 0 12px;
    font-size: 1.12rem;
  }
  .summary-block.compact {
    display: grid;
    gap: 6px;
  }
  .project-detail-card {
    display: grid;
    gap: 18px;
    padding: 0 18px 18px;
    border-radius: var(--radius-xl);
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
    overflow: hidden;
  }
  .project-detail-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 18px 18px 16px;
    margin: 0 -18px;
  }
  .project-detail-card.state-running .project-detail-header {
    background: var(--success-bg);
  }
  .project-detail-card.state-busy .project-detail-header {
    background: rgba(96, 165, 250, 0.88);
  }
  .project-detail-card.state-stopped .project-detail-header {
    background: var(--stopped-bg);
  }
  .project-detail-card.state-error .project-detail-header {
    background: var(--error-bg);
  }
  .project-detail-title,
  .project-detail-status {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  .project-detail-title h2,
  .project-detail-status strong {
    margin: 0;
  }
  .project-detail-title h2 {
    font-size: 1.75rem;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  }
  .project-detail-status {
    justify-items: end;
    text-align: right;
  }
  .detail-meta-grid {
    display: grid;
    gap: 14px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .detail-row {
    display: grid;
    gap: 6px;
    padding: 14px 16px;
    border-radius: 16px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.52);
  }
  .detail-label,
  .lockfile-label {
    color: var(--muted);
    font-size: 0.85rem;
  }
  .detail-value {
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }
  .project-env-grid {
    display: grid;
    gap: 16px;
  }
  .project-env-grid .field-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .environment-overview-card {
    display: grid;
    gap: 14px;
  }
  .environment-overview-card .summary-grid {
    gap: 14px;
    grid-template-columns: minmax(0, 0.25fr) minmax(0, 0.75fr);
  }
  .lockfile-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
    padding: 14px 16px;
    border-radius: 16px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.52);
  }
  .lockfile-meta {
    display: grid;
    gap: 6px;
    min-width: 0;
  }
  .lockfile-row.compact {
    padding: 0;
    border: 0;
    background: transparent;
    align-items: end;
    box-shadow: none;
  }
  .lockfile-meta code {
    overflow-wrap: anywhere;
  }
  .limits-card {
    display: grid;
    gap: 16px;
    padding: 16px;
    border-radius: 18px;
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.48);
  }
  .limits-card-header {
    display: grid;
    gap: 6px;
  }
  .mono-copy {
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.88rem;
  }
  .timestamp-pair {
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }
  .timestamp-pair strong,
  .timestamp-pair .detail-value {
    font-size: 0.95rem;
  }
  .modal-backdrop {
    position: fixed;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 18px;
    background: rgba(30, 35, 34, 0.34);
    backdrop-filter: blur(10px);
    z-index: 50;
  }
  .modal {
    width: min(920px, 100%);
    max-height: min(92vh, 980px);
    overflow: auto;
    border-radius: 28px;
    background: var(--paper-strong);
    border: 1px solid var(--line);
    box-shadow: 0 28px 70px rgba(28, 33, 31, 0.22);
  }
  .modal-head,
  .modal-body {
    padding: 22px 24px;
  }
  .modal-head {
    display: flex;
    justify-content: space-between;
    align-items: start;
    gap: 16px;
    border-bottom: 1px solid var(--line);
  }
  .modal-head h2 {
    margin: 10px 0 6px;
    font-size: 1.8rem;
  }
  .close-button {
    min-width: 42px;
    width: 42px;
    height: 42px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(255,255,255,0.75);
    cursor: pointer;
  }
  .login-shell {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
  }
  .login-panel {
    width: min(420px, 100%);
    display: grid;
    gap: 20px;
    padding: 26px;
    border-radius: 28px;
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
  }
  .login-panel h1 {
    margin: 12px 0 10px;
  }
  .login-panel h1 {
    font-size: clamp(1.4rem, 3vw, 1.8rem);
  }
  .login-divider {
    margin: 2px 0 0;
    border: 0;
    border-top: 1px solid var(--line);
  }
  .loading-screen {
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
  }
  .loading-card {
    padding: 26px 28px;
    border-radius: 24px;
    background: var(--paper);
    border: 1px solid var(--line);
    box-shadow: var(--shadow);
  }
  .theme-trigger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 100%;
    border: 0;
    background: inherit;
    box-shadow: none;
    cursor: pointer;
    color: var(--ink);
  }
  .footer-theme {
    position: relative;
    display: flex;
    align-items: stretch;
    align-self: stretch;
    background: transparent;
  }
  .theme-popover {
    position: absolute;
    right: 0;
    bottom: calc(100% + 10px);
    width: 180px;
    padding: 8px;
    border-radius: 16px;
    border: 1px solid var(--line);
    background: var(--paper-strong);
    box-shadow: var(--shadow);
    display: grid;
    gap: 6px;
  }
  .theme-option {
    width: 100%;
    justify-content: flex-start;
    min-height: 38px;
    padding: 0 12px;
    border-radius: 12px;
    border: 1px solid transparent;
    background: transparent;
    color: inherit;
    cursor: pointer;
  }
  .theme-option.active {
    background: var(--accent-soft);
    color: var(--accent);
  }
  .app-footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 40;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0;
    padding: 0 0 0 18px;
    border-top: 1px solid var(--line);
    background: var(--paper-strong);
    box-shadow: var(--shadow);
    backdrop-filter: blur(16px);
    min-height: 48px;
  }
  .footer-left,
  .footer-right {
    display: flex;
    align-items: center;
    gap: 0;
    min-width: 0;
    align-self: stretch;
  }
  .footer-session {
    display: flex;
    align-items: baseline;
    gap: 6px;
    min-width: 0;
    flex-wrap: wrap;
  }
  .footer-session strong,
  .footer-session span {
    overflow-wrap: anywhere;
  }
  .footer-left {
    gap: 18px;
  }
  .logout-link {
    color: var(--danger);
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
  }
  .footer-metrics {
    display: flex;
    align-items: stretch;
    gap: 0;
    justify-content: flex-end;
    align-self: stretch;
  }
  .footer-metric {
    display: inline-flex;
    position: relative;
    align-items: center;
    gap: 8px;
    align-self: stretch;
    padding: 0 12px;
    border: 0;
    background: transparent;
    white-space: nowrap;
    overflow: hidden;
    isolation: isolate;
  }
  .footer-metric > * {
    position: relative;
    z-index: 1;
  }
  .footer-metric.has-tooltip {
    overflow: visible;
  }
  .footer-metric-tooltip {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 8px);
    transform: translateX(-50%);
    padding: 8px 10px;
    border-radius: 10px;
    background: rgba(20, 24, 24, 0.96);
    color: #f7f3eb;
    white-space: nowrap;
    font-size: 0.72rem;
    line-height: 1.2;
    opacity: 0;
    pointer-events: none;
    transition: opacity 80ms ease-out;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
    z-index: 5;
  }
  .footer-metric.has-tooltip:hover .footer-metric-tooltip,
  .footer-metric.has-tooltip:focus-visible .footer-metric-tooltip {
    opacity: 1;
  }
  :root[data-theme='dark'] .footer-metric-tooltip {
    background: rgba(243, 237, 225, 0.96);
    color: #1f2929;
  }
  .footer-metric::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(var(--metric-percent, 0) * 1%);
    background: var(--metric-fill, transparent);
    pointer-events: none;
    z-index: 0;
  }
  .footer-metric.metric-ok {
    --metric-fill: var(--success-bg);
  }
  .footer-metric::before,
  .footer-theme::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--line);
    pointer-events: none;
  }
  .footer-metric.metric-warning {
    --metric-fill: var(--warning-bg);
  }
  .footer-metric.metric-danger {
    --metric-fill: var(--danger-bg);
  }
  .collapsible-panel {
    display: grid;
    gap: 16px;
  }
  .section-toggle {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border-radius: var(--radius-lg);
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.45);
  }
  .section-toggle strong {
    display: block;
  }
  .loading-inline {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
  .spinner {
    width: 18px;
    height: 18px;
    border-radius: 999px;
    border: 2px solid rgba(29, 123, 108, 0.18);
    border-top-color: var(--accent);
    animation: spin 1s linear infinite;
  }
  .spinner.large {
    width: 48px;
    height: 48px;
    border-width: 4px;
    margin: 0 auto;
  }
  .status-stack {
    display: grid;
    gap: 6px;
    justify-items: start;
    text-align: left;
  }
  .job-log-preview {
    position: relative;
    --job-log-scrollbar-width: 0px;
  }
  .job-log-frame {
    border-radius: var(--radius-md);
    border: 1px solid var(--line);
    background: rgba(255, 255, 255, 0.4);
    overflow: hidden;
  }
  .job-log-preview pre {
    margin: 0;
    padding: 12px 14px;
    background: transparent;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 0.75rem;
    line-height: 1.45;
    white-space: pre-wrap;
    word-break: break-word;
    max-height: 260px;
    overflow: auto;
    scrollbar-color: rgba(31, 41, 41, 0.28) rgba(255, 255, 255, 0.4);
  }
  .job-log-preview pre::-webkit-scrollbar {
    width: 12px;
    height: 12px;
  }
  .job-log-preview pre::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.4);
  }
  .job-log-preview pre::-webkit-scrollbar-thumb {
    background: rgba(31, 41, 41, 0.28);
    border-radius: 999px;
    border: 3px solid rgba(255, 255, 255, 0.4);
  }
  .job-log-preview pre::-webkit-scrollbar-corner {
    background: rgba(255, 255, 255, 0.4);
  }
  .job-log-download {
    position: absolute;
    top: 10px;
    right: calc(10px + var(--job-log-scrollbar-width));
    display: inline-grid;
    place-items: center;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 999px;
    border: 1px solid var(--line);
    background: rgba(255, 251, 243, 0.98);
    color: rgba(31, 41, 41, 0.96);
    cursor: pointer;
    box-shadow: 0 10px 22px rgba(39, 42, 40, 0.22);
    transition: transform 120ms ease, background 120ms ease, box-shadow 120ms ease;
    z-index: 1;
  }
  .job-log-download:hover:not(:disabled) {
    transform: translateY(-1px);
    background: rgba(255, 251, 243, 1);
    box-shadow: 0 12px 24px rgba(39, 42, 40, 0.28);
  }
  .job-log-download:disabled {
    cursor: progress;
    opacity: 0.72;
  }
  .job-log-download svg {
    width: 16px;
    height: 16px;
    display: block;
    transform: translateY(0.5px);
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.78; transform: translateY(0); }
    50% { opacity: 1; transform: translateY(-1px); }
  }
  :root[data-theme='dark'] .section-toggle,
  :root[data-theme='dark'] .job-log-download,
  :root[data-theme='dark'] .footer-metric:not(.metric-ok):not(.metric-warning):not(.metric-danger) {
    background: rgba(24, 27, 25, 0.92);
    color: rgba(239, 231, 216, 0.96);
    border-color: var(--line);
  }
  :root[data-theme='dark'] .job-log-frame {
    background: #000;
  }
  :root[data-theme='dark'] .job-log-preview pre {
    scrollbar-color: rgba(239, 231, 216, 0.24) #000;
  }
  :root[data-theme='dark'] .job-log-preview pre::-webkit-scrollbar-track {
    background: #000;
  }
  :root[data-theme='dark'] .job-log-preview pre::-webkit-scrollbar-thumb {
    background: rgba(239, 231, 216, 0.24);
    border-color: #000;
  }
  :root[data-theme='dark'] .job-log-preview pre::-webkit-scrollbar-corner {
    background: #000;
  }
  :root[data-theme='dark'] .lockfile-row.compact {
    background: transparent;
    border-color: transparent;
  }
  :root[data-theme='dark'] .theme-trigger {
    color: rgba(239, 231, 216, 0.96);
  }
  .subtle-link {
    color: var(--warm);
  }
  @media (max-width: 1040px) {
    .detail-grid,
    .project-cards {
      grid-template-columns: 1fr;
    }
  }
  @media (min-width: 761px) and (max-width: 1160px) {
    .project-cards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  @media (max-width: 760px) {
    .topbar,
    .group-header,
    .job-row-top,
    .modal-head {
      grid-template-columns: 1fr;
      display: grid;
    }
    .panel-head-row,
    .group-header-title {
      display: grid;
      gap: 8px;
    }
    .group-header-divider {
      width: 100%;
    }
    .field-grid,
    .summary-grid,
    .meta-grid,
    .metrics-row,
    .detail-meta-grid {
      grid-template-columns: 1fr;
    }
    .app-shell {
      padding: 18px 14px 170px;
    }
    .app-footer {
      display: grid;
      justify-content: stretch;
    }
    .footer-left,
    .footer-right {
      justify-content: space-between;
      flex-wrap: wrap;
    }
    .footer-right {
      align-items: flex-end;
    }
  }
`;document.head.appendChild(sd);function Je(...i){return i.filter(Boolean).join(" ")}function zr(i){return a.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",...i})}function Cm(i){return a.jsxs(zr,{...i,children:[a.jsx("path",{d:"M12 5v14"}),a.jsx("path",{d:"M5 12h14"})]})}function ud(i){return a.jsx(zr,{...i,children:a.jsx("path",{d:"M6.4 5.3Q6.4 4 7.6 4.7L18 10.8Q19.8 12 18 13.2L7.6 19.3Q6.4 20 6.4 18.7Z",fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5",strokeLinejoin:"round",strokeLinecap:"round"})})}function cd(i){return a.jsxs(zr,{...i,children:[a.jsx("path",{d:"m15 5 4 4"}),a.jsx("path",{d:"M4 20h4l11-11a1.4 1.4 0 0 0 0-2L17 5a1.4 1.4 0 0 0-2 0L4 16v4Z"})]})}function dd(i){return a.jsx(zr,{...i,children:a.jsx("rect",{x:"6.25",y:"6.25",width:"11.5",height:"11.5",rx:"1.5",fill:"currentColor",stroke:"currentColor",strokeWidth:"1.5"})})}function Pm(i){return a.jsxs(zr,{...i,children:[a.jsx("path",{d:"M19 12H5"}),a.jsx("path",{d:"m12 5-7 7 7 7"})]})}function Rm(i){return a.jsxs(zr,{...i,children:[a.jsx("path",{d:"M12 4v10"}),a.jsx("path",{d:"m7.5 10.5 4.5 4.5 4.5-4.5"}),a.jsx("path",{d:"M4 20h16"})]})}function Lm(i){return a.jsxs("svg",{viewBox:"0 0 180 180",fill:"none","aria-hidden":"true",...i,children:[a.jsx("path",{d:"M18 84.8528 85.8822 16.9706c9.3726-9.37262 24.5688-9.37262 33.9418 0 9.372 9.3725 9.372 24.5685 0 33.9411L68.5581 102.177",stroke:"currentColor",strokeWidth:"12",strokeLinecap:"round"}),a.jsx("path",{d:"m69.2652 101.47 50.5578-50.558c9.373-9.3726 24.569-9.3726 33.942 0l.353.3535c9.373 9.3726 9.373 24.5686 0 33.9411L92.7248 146.6c-3.1242 3.124-3.1242 8.189 0 11.313l12.6062 12.607",stroke:"currentColor",strokeWidth:"12",strokeLinecap:"round"}),a.jsx("path",{d:"M102.853 33.9411 52.6482 84.1457c-9.3726 9.3726-9.3726 24.5683 0 33.9413 9.3726 9.372 24.5685 9.372 33.9411 0l50.2047-50.2048",stroke:"currentColor",strokeWidth:"12",strokeLinecap:"round"})]})}async function De(i,c){const s=await fetch(i,{credentials:"include",headers:{"Content-Type":"application/json",...(c==null?void 0:c.headers)||{}},...c});if(s.status===204)return;const p=(s.headers.get("content-type")||"").includes("application/json")?await s.json():await s.text();if(!s.ok){const h=typeof p=="object"&&p!==null&&"detail"in p?String(p.detail):s.statusText;throw new Error(h||"Request failed.")}return p}function El(i){if(!i)return"Not available";const c=new Date(i);return Number.isNaN(c.getTime())?i:new Intl.DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"short"}).format(c)}function Sr(i){if(!Number.isFinite(i)||i<=0)return"0 B";const c=["B","KB","MB","GB","TB"];let s=i,d=0;for(;s>=1024&&d<c.length-1;)s/=1024,d+=1;return`${s.toFixed(s>=10||d===0?0:1)} ${c[d]}`}function fd(i){if(!Number.isFinite(i)||!i||i<=0)return"No limit";const c=i/1024**3;return`${c%1===0?c.toFixed(0):c.toFixed(1)} GB`}function zm(i){return fd(i)}function Tm(i){if(!Number.isFinite(i)||!i||i<=0)return"No limit";const c=i/1e3;return`${c%1===0?c.toFixed(0):c.toFixed(1)} CPU`}function Ha(i){const c=i.trim();if(!c)return null;const s=Number(c);return!Number.isFinite(s)||s<=0?null:Math.round(s*1e3)}function Vi(i){const c=i.trim();if(!c)return null;const s=Number(c);return!Number.isFinite(s)||s<=0?null:Math.round(s*1024**3)}function Qa(i){return Vi(i)}function Hc(i){if(!Number.isFinite(i)||!i||i<=0)return"";const c=i/1e3;return c%1===0?c.toFixed(0):c.toFixed(1)}function Ja(i){if(!Number.isFinite(i)||!i||i<=0)return"";const c=i/1024**3;return c%1===0?c.toFixed(0):c.toFixed(1)}function Qc(i){return Ja(i)}function Ia(i){return!Number.isFinite(i)||!i||i<=0?"":i%1===0?i.toFixed(0):i.toFixed(1)}function Bi(i){return Number.isFinite(i)?`${Number(i).toFixed(1)}%`:"-"}function Cl(i){if(!i)return"-";const c=new Date(i).getTime();if(Number.isNaN(c))return"-";const s=Date.now()-c;if(s<0)return"Just now";const d=6e4,p=60*d,h=24*p;return s<p?`${Math.max(1,Math.floor(s/d))}m ago`:s<h?`${Math.floor(s/p)}h ago`:`${Math.floor(s/h)}d ago`}function Nr(i){return Number.isFinite(i)?Number(i)>80?"metric-danger":Number(i)>60?"metric-warning":"metric-ok":""}function Aa(i){return Number.isFinite(i)?{"--metric-percent":Math.max(0,Math.min(100,Number(i)))}:void 0}function Hi(i,c){return!Number.isFinite(i)||!Number.isFinite(c)||!c||c<=0?null:Number(i)/Number(c)*100}function Mm(i,c){if(!i)return"Not started";const s=new Date(i).getTime(),d=c?new Date(c).getTime():Date.now();if(Number.isNaN(s)||Number.isNaN(d)||d<s)return"Not available";const p=Math.floor((d-s)/1e3),h=Math.floor(p/3600),g=Math.floor(p%3600/60),k=p%60;return h>0?`${h}h ${g}m ${k}s`:g>0?`${g}m ${k}s`:`${k}s`}function Om(i,c=200){return`/api/v1/jobs/${i}/log?lines=${c}`}function Fm(i){return`/api/v1/jobs/${i}/log?full=true`}function Dm(i){return i.trim().replace(/[^a-zA-Z0-9._-]+/g,"-").replace(/^-+|-+$/g,"")||"job"}function Um(i){return`${[i.project_id||"controller",i.job_type,i.job_id].map(Dm).join("__")}.log`}function Im(i){return`/api/v1/projects/${encodeURIComponent(i)}/lockfile`}function pd(i){return i.status==="running"&&i.runtime.container_port!==null}function Am(i){const c=Vm(i);return c?c.split(/[_\s]+/).filter(Boolean).map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(" "):"Unknown"}function Bm(i){return i?i.slice(0,12):"Not running"}function $m(i){return i.status==="succeeded"?"state-succeeded":i.status==="running"||i.status==="queued"?"state-running":i.status==="failed"?"state-failed":""}function Wm(i){return i.status.split(/[_\s]+/).filter(Boolean).map(c=>c.charAt(0).toUpperCase()+c.slice(1)).join(" ")}function Vm(i){return i.status==="error"&&i.status_reason||i.status==="stopped"&&i.status_reason?i.status_reason:i.status}function Hm(i){return i.has_active_job||i.status==="creating"||i.status==="installing"||i.status==="starting"||i.status==="stopping"||i.install_status==="installing"?"busy":i.status==="running"?"running":i.status==="error"||i.status_reason==="install_failed"||i.status_reason==="start_failed"||i.status_reason==="runtime_crashed"?"error":"stopped"}function md(i){return`state-${Hm(i)}`}function hd(i){const c=typeof i.metrics.cpu_percent=="number"?i.metrics.cpu_percent:null,s=Hi(i.metrics.memory_used_bytes??null,i.metrics.memory_limit_bytes??null),d=Hi(i.metrics.disk_used_bytes??null,i.limits.disk_soft_limit_bytes??null);return[{label:"Disk",value:Sr(i.metrics.disk_used_bytes??0),tone:Nr(d)},{label:"RAM",value:typeof i.metrics.memory_used_bytes=="number"?Sr(i.metrics.memory_used_bytes):"-",tone:Nr(s)},{label:"CPU",value:Bi(c),tone:Nr(i.limits.cpu_limit_millis?c:null)}]}function gd({content:i,children:c,focusable:s=!0,placement:d="above",className:p}){const h=w.useId(),g=w.useRef(null),k=w.useRef(null),[x,P]=w.useState(!1),[E,b]=w.useState({visibility:"hidden"});return w.useLayoutEffect(()=>{if(!x)return;function M(){if(!g.current||!k.current)return;const L=g.current.getBoundingClientRect(),U=k.current.getBoundingClientRect(),A=Math.max(10,Math.min(L.left+(L.width-U.width)/2,window.innerWidth-U.width-10)),O=L.top-U.height-8,te=d==="below"?L.bottom+8:O>=10?O:L.bottom+8,ie=Math.max(10,Math.min(te,window.innerHeight-U.height-10));b({left:A,top:ie,visibility:"visible"})}return M(),window.addEventListener("resize",M),window.addEventListener("scroll",M,!0),()=>{window.removeEventListener("resize",M),window.removeEventListener("scroll",M,!0)}},[x,i,d]),a.jsxs("div",{ref:g,className:"tooltip-target",tabIndex:s?0:void 0,"aria-describedby":x?h:void 0,onMouseEnter:()=>P(!0),onMouseLeave:()=>P(!1),onFocus:()=>P(!0),onBlur:()=>P(!1),onKeyDown:M=>{M.key==="Escape"&&P(!1)},children:[c,x?_p.createPortal(a.jsx("div",{ref:k,id:h,role:"tooltip",className:Je("portal-tooltip",p),style:E,children:i}),document.body):null]})}const Ba=[{key:"python_env",label:"Python env",color:"#ef4444"},{key:"uv_cache",label:"uv cache",color:"#f97316"},{key:"objects",label:"Objects",color:"#eab308"},{key:"database",label:"Database",color:"#22c55e"},{key:"others",label:"Others",color:"#3b82f6"}];function Qm({project:i,metric:c}){const s=i.metrics.disk_breakdown_bytes,d=Ba.map(g=>Math.max(0,(s==null?void 0:s[g.key])??0)),p=d.reduce((g,k)=>g+k,0),h=s?Ba.map((g,k)=>{const x=d[k],P=x>=1024**3?`${(x/1024**3).toFixed(1)} GB`:`${(x/1024**2).toFixed(1)} MB`;return a.jsxs("div",{className:"disk-tooltip-line",children:[a.jsx("span",{className:"disk-tooltip-dot",style:{background:g.color}}),a.jsx("span",{children:g.label}),a.jsx("span",{className:"disk-tooltip-value",children:P})]},g.key)}):"Disk breakdown is not available yet.";return a.jsx(gd,{content:h,placement:"below",className:"disk-tooltip",children:a.jsxs("div",{className:Je("meta-item","metric-chip","disk-metric",c.tone),children:[a.jsx("span",{children:c.label}),a.jsx("strong",{children:c.value}),s&&p>0?a.jsx("div",{className:"disk-breakdown","aria-hidden":"true",children:Ba.map((g,k)=>a.jsx("div",{className:"disk-breakdown-segment",style:{background:g.color,flex:`${d[k]} 1 0%`}},g.key))}):null]})})}function Jm({name:i}){const c=w.useRef(null),s=w.useRef(null);return w.useLayoutEffect(()=>{let d=!1,p=-1,h=0;function g(P=!1){var O;const E=s.current,b=((O=c.current)==null?void 0:O.clientWidth)??0;if(!E||!b||!P&&b===p)return;p=b,E.style.fontSize="1.2rem";const M=parseFloat(window.getComputedStyle(E).fontSize),L=document.createRange();if(L.selectNodeContents(E),L.getBoundingClientRect().width<=b&&E.scrollWidth<=b)return;let U=M/2,A=M;if(E.style.fontSize=`${U}px`,!(L.getBoundingClientRect().width>b||E.scrollWidth>b)){for(let te=0;te<9;te++){const ie=(U+A)/2;E.style.fontSize=`${ie}px`,L.getBoundingClientRect().width<=b&&E.scrollWidth<=b?U=ie:A=ie}E.style.fontSize=`${U}px`}}g(!0);function k(){window.cancelAnimationFrame(h),h=window.requestAnimationFrame(()=>g(!0))}const x=typeof ResizeObserver<"u"?new ResizeObserver(k):null;return c.current&&(x==null||x.observe(c.current)),window.addEventListener("resize",k),document.fonts.ready.then(()=>{d||k()}),()=>{d=!0,window.cancelAnimationFrame(h),x==null||x.disconnect(),window.removeEventListener("resize",k)}},[i]),a.jsx("div",{ref:c,className:"project-title-container",children:a.jsx("h4",{ref:s,title:i,children:i})})}function vd(i){var c;switch((c=i.download)==null?void 0:c.unavailable_reason){case"expired":return"Export expired after 24 hours.";case"missing":return"Export file is no longer available.";case"job_failed":return"Export did not complete successfully.";default:return"Export is still being prepared."}}function Km({job:i,preparing:c,onDownload:s}){var P,E;const[d,p]=w.useState(Date.now),h=(P=i.download)!=null&&P.expires_at?new Date(i.download.expires_at).getTime():null;w.useEffect(()=>{if(p(Date.now()),h===null||!Number.isFinite(h))return;const b=window.setTimeout(()=>p(Date.now()),Math.min(2147483647,Math.max(0,h-Date.now()+1)));return()=>window.clearTimeout(b)},[h]);const g=h!==null&&Number.isFinite(h)&&h<=d,k=!!((E=i.download)!=null&&E.available)&&!g,x=g?"Export expired after 24 hours.":k?"Download ZIP (available for 24 hours).":vd(i);return a.jsx("div",{className:"export-job-actions",children:a.jsx(gd,{content:x,focusable:!k||c,children:a.jsx("button",{type:"button",className:Je(k?"button-open":"button-secondary","export-download"),disabled:!k||c,onClick:()=>s(i),children:c?"Preparing download...":"Download export"})})})}function Gm({systemInfo:i}){var g,k,x,P;const c=Nr(i==null?void 0:i.metrics.cpu_percent),s=Hi(((g=i==null?void 0:i.metrics.memory)==null?void 0:g.used_bytes)??null,((k=i==null?void 0:i.metrics.memory)==null?void 0:k.total_bytes)??null),d=Hi(((x=i==null?void 0:i.metrics.disk)==null?void 0:x.used_bytes)??null,((P=i==null?void 0:i.metrics.disk)==null?void 0:P.total_bytes)??null),p=i!=null&&i.metrics.disk?`${Sr(i.metrics.disk.used_bytes)} / ${Sr(i.metrics.disk.total_bytes)}`:"Not available",h=i!=null&&i.metrics.memory?`${Sr(i.metrics.memory.used_bytes)} / ${Sr(i.metrics.memory.total_bytes)}`:"Not available";return a.jsxs("div",{className:"footer-metrics",children:[a.jsxs("span",{className:Je("footer-metric","has-tooltip",Nr(d)),style:Aa(d),tabIndex:0,children:[a.jsx("span",{className:"muted",children:"Disk"}),a.jsx("strong",{children:Bi(d)}),a.jsx("span",{className:"footer-metric-tooltip",children:p})]}),a.jsxs("span",{className:Je("footer-metric","has-tooltip",Nr(s)),style:Aa(s),tabIndex:0,children:[a.jsx("span",{className:"muted",children:"RAM"}),a.jsx("strong",{children:Bi(s)}),a.jsx("span",{className:"footer-metric-tooltip",children:h})]}),a.jsxs("span",{className:Je("footer-metric",c),style:Aa(i==null?void 0:i.metrics.cpu_percent),children:[a.jsx("span",{className:"muted",children:"CPU"}),a.jsx("strong",{children:Bi(i==null?void 0:i.metrics.cpu_percent)})]})]})}function yd(i){return i.status==="running"?{label:"Stop",action:"stop",className:"button-status-stop",disabled:!1}:i.status==="creating"?{label:"Creating...",action:null,className:"button-neutral",disabled:!0}:i.status==="installing"?{label:"Installing...",action:null,className:"button-neutral",disabled:!0}:i.status==="starting"?{label:"Starting...",action:null,className:"button-neutral",disabled:!0}:i.status==="stopping"?{label:"Stopping...",action:null,className:"button-neutral",disabled:!0}:{label:"Start",action:"start",className:"button-status-start",disabled:!1}}function xd(i,c,s){return!c||c.jobId&&!s.includes(c.jobId)||c.action==="start"&&i.status!=="stopped"&&i.status!=="error"||c.action==="stop"&&i.status!=="running"?i:{...i,status:c.action==="start"?"starting":"stopping",status_reason:null}}function Cr(i){return i.last_edit_at||i.created_at}function Ym(i,c){if(i.has_active_job!==c.has_active_job)return i.has_active_job?-1:1;const s=new Date(Cr(i)).getTime(),d=new Date(Cr(c)).getTime(),p=Number.isNaN(s)?0:s,h=Number.isNaN(d)?0:d;return p!==h?h-p:i.project_id.localeCompare(c.project_id)}function Er(i){return i==="queued"||i==="running"}function Pr(i){return i instanceof DOMException&&i.name==="AbortError"}function Zn(i){const c=w.useRef(i);return w.useEffect(()=>{c.current=i},[i]),c}function Xm(i,c){return i.length<=c?i:i.slice(i.length-c)}function qm({job:i,downloading:c,onDownload:s}){const[d,p]=w.useState(""),[h,g]=w.useState(0),k=Zn(i),x=w.useRef(null),P=160,E=Er(i.status)?[i.job_id]:[],b=w.useCallback(async L=>{try{const A=await(await fetch(Om(k.current.job_id,P),{credentials:"include",signal:L})).text();p(A.trim())}catch(U){Pr(U)||p("")}},[k]);if(w.useEffect(()=>{const L=new AbortController;return b(L.signal),()=>L.abort()},[i.job_id,b]),ts(E,w.useCallback((L,U)=>{if(L.job_id===i.job_id){if((U==null?void 0:U.type)==="job.log"){const A=typeof U.line=="string"?U.line:"";if(!A)return;p(O=>Xm([...O?O.split(`
`):[],A],P).join(`
`));return}if(!Er(L.status)){const A=new AbortController;b(A.signal)}}},[i.job_id,b])),w.useEffect(()=>{const L=x.current;if(!L)return;const U=()=>{const O=L.scrollHeight>L.clientHeight+1?Math.max(0,L.offsetWidth-L.clientWidth):0;g(te=>te===O?te:O)};if(U(),typeof ResizeObserver>"u")return window.addEventListener("resize",U),()=>window.removeEventListener("resize",U);const A=new ResizeObserver(()=>{U()});return A.observe(L),()=>{A.disconnect()}},[d]),!d)return null;const M={"--job-log-scrollbar-width":`${h}px`};return a.jsxs("div",{className:"job-log-preview",style:M,children:[s?a.jsx("button",{className:"job-log-download",type:"button","aria-label":c?"Downloading log":"Download log",title:c?"Downloading log":"Download full log",disabled:!!c,onClick:()=>{s(i)},children:a.jsxs("svg",{viewBox:"0 0 16 16","aria-hidden":"true",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M8 2.5v7"}),a.jsx("path",{d:"m5.25 7.75 2.75 2.75 2.75-2.75"}),a.jsx("path",{d:"M3 13.5h10"})]})}):null,a.jsx("div",{className:"job-log-frame",children:a.jsx("pre",{ref:x,children:d})})]})}function er(){const i=Ji.useContext(ad);if(!i)throw new Error("App context is unavailable.");return i}function wd(i,c,s,d){const p=w.useRef(i);w.useEffect(()=>{p.current=i},[i]),w.useEffect(()=>{if(c===null)return;let h=!1,g=null,k=null,x=!1,P=!1;const E=()=>document.hidden?(d==null?void 0:d.hiddenDelay)??c:c,b=U=>{h||U===null||U===void 0||(g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{g=null,M()},U))},M=async()=>{if(!(h||x)){x=!0,k=new AbortController;try{await p.current(k.signal),h||b(E())}catch(U){if(!h&&!Pr(U)){const A=document.hidden?(d==null?void 0:d.hiddenDelay)??(d==null?void 0:d.errorDelay)??c:(d==null?void 0:d.errorDelay)??c;b(A)}}finally{x=!1,k=null,!h&&P&&!document.hidden&&(P=!1,b(0))}}},L=()=>{if(!document.hidden){if(x){P=!0;return}b(0)}};return document.addEventListener("visibilitychange",L),M(),()=>{h=!0,g!==null&&window.clearTimeout(g),document.removeEventListener("visibilitychange",L),k==null||k.abort()}},s)}function ts(i,c){const s=w.useRef(c),d=w.useMemo(()=>Array.from(new Set(i)).sort().join("\0"),[i]);w.useEffect(()=>{s.current=c},[c]),w.useEffect(()=>{if(!d)return;const p=d.split("\0"),h=new Set(p),g=new AbortController;let k=!1;const x=new EventSource("/api/v1/events/jobs"),P=async()=>{const M=await Promise.allSettled(p.map(L=>De(`/api/v1/jobs/${L}`,{signal:g.signal})));if(!k)for(const L of M)L.status==="fulfilled"&&s.current(L.value)},E=M=>{const L=M;try{const U=JSON.parse(L.data);if(!h.has(U.job_id))return;s.current({job_id:U.job_id,project_id:null,job_type:"",status:"running",requested_by_user_id:"",payload_json:"",result_json:null,log_path:"",created_at:"",started_at:null,finished_at:null,error_message:null},{type:"job.log",line:U.line})}catch{}},b=M=>{const L=M;try{const U=JSON.parse(L.data);h.has(U.job_id)&&s.current(U,{type:"job.updated"})}catch{}};return P(),x.addEventListener("job.log",E),x.addEventListener("job.updated",b),()=>{k=!0,g.abort(),x.removeEventListener("job.log",E),x.removeEventListener("job.updated",b),x.close()}},[d])}function Zm({children:i}){const[c,s]=w.useState(null),[d,p]=w.useState(!0),[h,g]=w.useState(()=>{const E=window.localStorage.getItem("bulletjournal-controller-theme");return E==="light"||E==="dark"||E==="system"?E:"system"}),k=w.useCallback(async()=>{try{const E=await De("/api/v1/session/current",{method:"GET"});s(E)}catch{s({authenticated:!1,user:null})}finally{p(!1)}},[]),x=w.useCallback(async()=>{await De("/api/v1/session/logout",{method:"POST"}),s({authenticated:!1,user:null})},[]);w.useEffect(()=>{k()},[k]),w.useEffect(()=>{const E=document.documentElement,b=window.matchMedia("(prefers-color-scheme: dark)");function M(){const L=h==="system"?b.matches?"dark":"light":h;E.dataset.theme=L,E.style.colorScheme=L}return M(),window.localStorage.setItem("bulletjournal-controller-theme",h),b.addEventListener("change",M),()=>b.removeEventListener("change",M)},[h]);const P=w.useMemo(()=>({session:c,sessionLoading:d,refreshSession:k,signOut:x,themeMode:h,setThemeMode:g}),[k,c,d,x,h]);return a.jsx(ad.Provider,{value:P,children:i})}function Jc({children:i}){const{session:c,sessionLoading:s}=er(),d=Ut();return s?a.jsx("div",{className:"loading-screen",children:a.jsxs("div",{className:"loading-card",children:[a.jsx("h2",{children:"Preparing your controller workspace"}),a.jsx("p",{className:"section-copy",children:"Checking authentication and restoring the current controller session."})]})}):c!=null&&c.authenticated?a.jsx(a.Fragment,{children:i}):a.jsx(od,{to:"/login",replace:!0,state:{from:d.pathname}})}function eh(){const{session:i,refreshSession:c}=er(),s=Cn(),d=Ut(),[p,h]=w.useState(""),[g,k]=w.useState(""),[x,P]=w.useState(null),[E,b]=w.useState(!1);w.useEffect(()=>{i!=null&&i.authenticated&&s("/",{replace:!0})},[s,i]);async function M(L){L.preventDefault(),b(!0),P(null);try{await De("/api/v1/session/login",{method:"POST",body:JSON.stringify({username:p,password:g})}),await c();const U=typeof d.state=="object"&&d.state&&"from"in d.state?String(d.state.from||"/"):"/";s(U||"/",{replace:!0})}catch(U){P(U instanceof Error?U.message:"Login failed.")}finally{b(!1)}}return a.jsx("div",{className:"login-shell",children:a.jsxs("section",{className:"login-panel",children:[a.jsx("h1",{children:"BulletJournal login"}),a.jsx("hr",{className:"login-divider"}),a.jsxs("form",{className:"layout-grid",onSubmit:M,children:[a.jsxs("div",{className:"field-full",children:[a.jsx("label",{htmlFor:"username",children:"Username"}),a.jsx("input",{id:"username",value:p,onChange:L=>h(L.target.value),autoComplete:"username",required:!0})]}),a.jsxs("div",{className:"field-full",children:[a.jsx("label",{htmlFor:"password",children:"Password"}),a.jsx("input",{id:"password",type:"password",value:g,onChange:L=>k(L.target.value),autoComplete:"current-password",required:!0})]}),x?a.jsx("div",{className:"error-banner",children:x}):null,a.jsx("div",{className:"button-row",children:a.jsx("button",{className:"button",type:"submit",disabled:E,children:E?"Signing in...":"Login"})})]})]})})}function th(){const{session:i,signOut:c,themeMode:s,setThemeMode:d}=er();Cn();const[p,h]=w.useState(!1);return w.useEffect(()=>{if(!p)return;function g(){h(!1)}return window.addEventListener("click",g),()=>window.removeEventListener("click",g)},[p]),a.jsxs("div",{className:"footer-theme",children:[a.jsx("button",{className:"theme-trigger",type:"button","aria-label":"Switch theme","aria-haspopup":"menu","aria-expanded":p,onClick:g=>{g.stopPropagation(),h(k=>!k)},children:a.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",width:"18",height:"18",children:[a.jsx("path",{d:"M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-.9-.5-1.3-.3-.3-.5-.7-.5-1.2 0-1.1.9-2 2-2h1a5 5 0 0 0 0-10Z"}),a.jsx("path",{d:"M7.5 10.5h.01"}),a.jsx("path",{d:"M9.5 7.5h.01"}),a.jsx("path",{d:"M14.5 7.5h.01"}),a.jsx("path",{d:"M16.5 10.5h.01"})]})}),p?a.jsx("div",{className:"theme-popover",role:"menu",onClick:g=>g.stopPropagation(),children:["light","dark","system"].map(g=>a.jsx("button",{className:Je("theme-option",s===g&&"active"),type:"button",role:"menuitemradio","aria-checked":s===g,onClick:()=>{d(g),h(!1)},children:g==="light"?"Light":g==="dark"?"Dark":"System"},g))}):null]})}function $i({children:i,footerMetrics:c=null}){var h,g,k,x;const{session:s,signOut:d}=er(),p=Cn();return a.jsxs("div",{className:"app-shell",children:[i,a.jsxs("footer",{className:"app-footer",children:[a.jsxs("div",{className:"footer-left",children:[a.jsxs("div",{className:"footer-session",children:[a.jsx("span",{className:"muted",children:"Signed in as"}),a.jsx("strong",{children:((h=s==null?void 0:s.user)==null?void 0:h.display_name)||((g=s==null?void 0:s.user)==null?void 0:g.username)||"Unknown user"}),a.jsxs("span",{className:"muted",children:["(",((k=s==null?void 0:s.user)==null?void 0:k.username)||"unknown",")"]}),(x=s==null?void 0:s.user)!=null&&x.is_server_admin?a.jsx("span",{className:"badge neutral",children:"Admin"}):null]}),a.jsx("button",{className:"logout-link",type:"button",onClick:async()=>{await d(),p("/login",{replace:!0})},children:"Logout"})]}),a.jsxs("div",{className:"footer-right",children:[c,a.jsx(th,{})]})]})]})}function nh(){const[i,c]=w.useState([]),[s,d]=w.useState(null),[p,h]=w.useState(!0),[g,k]=w.useState(null),[x,P]=w.useState(null),[E,b]=w.useState([]),[M,L]=w.useState({}),[U,A]=w.useState({}),[O,te]=w.useState([]),[ie,se]=w.useState(!1),pe=Cn(),ye=Ut(),{session:Q}=er(),oe=Zn(U),xe=w.useCallback(async W=>{try{const[ne,X]=await Promise.all([De("/api/v1/projects",{signal:W}),De("/api/v1/system/info",{signal:W})]);c(ne),d(X),te(q=>q.filter(re=>ne.some(I=>I.project_id===re))),k(null)}catch(ne){Pr(ne)||k(ne instanceof Error?ne.message:"Failed to load dashboard.")}finally{h(!1)}},[]);wd(W=>xe(W),E.length>0?5e3:15e3,[E.length,xe],{hiddenDelay:6e4,errorDelay:15e3}),w.useEffect(()=>{if(!ye.state||typeof ye.state!="object")return;const W=ye.state,ne=typeof W.archivedProjectId=="string"?W.archivedProjectId:null,X=typeof W.archiveJobId=="string"?W.archiveJobId:null,q=typeof W.deletedProjectId=="string"?W.deletedProjectId:null,re=typeof W.deleteJobId=="string"?W.deleteJobId:null,I=ne||q,J=X||re,B=X?"archive":re?"delete":null;!I||!J||!B||(te(y=>Array.from(new Set([...y,I]))),A(y=>({...y,[J]:{projectId:I,verb:B}})),b(y=>Array.from(new Set([...y,J]))),xe(),pe(ye.pathname,{replace:!0,state:null}))},[xe,ye.pathname,ye.state,pe]);const et=w.useCallback(W=>{if(Er(W.status)){b(X=>X.includes(W.job_id)?X:[...X,W.job_id]);return}b(X=>X.filter(q=>q!==W.job_id));const ne=oe.current[W.job_id];ne&&(A(X=>{const q={...X};return delete q[W.job_id],q}),W.status!=="succeeded"&&(te(X=>X.filter(q=>q!==ne.projectId)),P(W.error_message||`Failed to ${ne.verb} project ${ne.projectId}.`))),xe()},[xe]);ts(E,et),w.useEffect(()=>{L(W=>{const ne=Object.entries(W).filter(([,X])=>!X.jobId||E.includes(X.jobId));return ne.length===Object.keys(W).length?W:Object.fromEntries(ne)})},[E]);const Ue=w.useMemo(()=>i.filter(W=>!O.includes(W.project_id)).map(W=>xd(W,M[W.project_id]||null,E)).sort(Ym),[E,O,M,i]),ht=w.useMemo(()=>{const W={Running:[],Stopped:[],Error:[]};for(const ne of Ue)ne.status==="running"||ne.status==="starting"||ne.status==="stopping"?W.Running.push(ne):ne.status==="error"?W.Error.push(ne):W.Stopped.push(ne);return W},[Ue]);async function Ke(W,ne){L(X=>({...X,[W]:{action:ne}}));try{P(null);const X=await De(`/api/v1/projects/${W}/${ne}`,{method:"POST"});X.job?(L(q=>({...q,[W]:{action:ne,jobId:X.job.job_id}})),b(q=>Array.from(new Set([...q,X.job.job_id])))):L(q=>{const re={...q};return delete re[W],re}),X.already_running&&(L(q=>{const re={...q};return delete re[W],re}),P("Project is already running.")),X.already_stopped&&(L(q=>{const re={...q};return delete re[W],re}),P("Project is already stopped.")),await xe()}catch(X){L(q=>{const re={...q};return delete re[W],re}),P(X instanceof Error?X.message:`Failed to ${ne} project.`)}}return a.jsxs($i,{footerMetrics:a.jsx(Gm,{systemInfo:s}),children:[g?a.jsx("div",{className:"error-banner",children:g}):null,x?a.jsx("div",{className:"error-banner",children:x}):null,a.jsx("div",{className:"dashboard-grid",children:a.jsxs("section",{className:"panel",children:[a.jsx("div",{className:"panel-head",children:a.jsxs("div",{className:"panel-head-row",children:[a.jsxs("div",{children:[a.jsx("h2",{children:"BulletJournal projects"}),E.length>0?a.jsxs("span",{className:"muted",children:["Watching ",E.length," active job",E.length===1?"":"s"]}):null]}),a.jsxs("button",{className:"button",type:"button",onClick:()=>se(!0),disabled:!(Q!=null&&Q.user),children:[a.jsx(Cm,{width:22,height:22}),a.jsx("span",{children:"New project"})]})]})}),a.jsxs("div",{className:"panel-body",children:[p?a.jsx("div",{className:"empty-state",children:"Loading projects..."}):null,a.jsx("div",{className:"group-list",children:["Running","Stopped","Error"].map(W=>{const ne=ht[W];return a.jsxs("section",{children:[a.jsxs("div",{className:"group-header",children:[a.jsxs("div",{className:"group-header-title",children:[a.jsx("h3",{children:W}),a.jsx("div",{className:"group-header-divider","aria-hidden":"true"})]}),a.jsxs("span",{className:"muted",children:[ne.length," project",ne.length===1?"":"s"]})]}),ne.length===0?a.jsx("div",{className:"empty-state",children:"No projects currently in this group."}):a.jsx("div",{className:"project-cards",children:ne.map(X=>{const q=yd(X),re=hd(X),I=q.label==="Start"||q.label==="Stop"||q.label==="Starting..."||q.label==="Stopping...";return a.jsxs("article",{className:Je("project-card",md(X)),children:[a.jsx("div",{className:"project-card-header",children:a.jsxs("div",{className:"project-card-top",children:[a.jsx(Jm,{name:X.project_id}),a.jsx("hr",{className:"project-card-divider"})]})}),a.jsxs("div",{className:"meta-grid",children:[a.jsx("div",{className:"metrics-row",children:re.map(J=>a.jsxs("div",{className:Je("meta-item","metric-chip",J.tone),children:[a.jsx("span",{children:J.label}),a.jsx("strong",{children:J.value})]},J.label))}),a.jsxs("div",{className:"meta-item",children:[a.jsx("span",{children:"Last edit"}),a.jsxs("div",{className:"timestamp-row",children:[a.jsx("strong",{children:Cl(Cr(X))}),a.jsx("span",{className:"muted",children:El(Cr(X))})]})]})]}),a.jsxs("div",{className:"quick-actions",children:[pd(X)?a.jsx("a",{className:"button-open icon-action",href:`/p/${X.project_id}/`,target:"_blank",rel:"noreferrer","aria-label":"Open project",title:"Open project",children:a.jsx(cd,{width:18,height:18})}):null,a.jsx("button",{className:Je(q.className,I&&"icon-action"),type:"button",disabled:q.disabled,"aria-label":q.label,title:q.label,onClick:()=>{q.action&&Ke(X.project_id,q.action)},children:I?a.jsxs(a.Fragment,{children:[q.action==="start"||q.label==="Starting..."?a.jsx(ud,{width:18,height:18}):null,q.action==="stop"||q.label==="Stopping..."?a.jsx(dd,{width:18,height:18}):null]}):q.label}),a.jsx("button",{className:"button-secondary icon-action",type:"button","aria-label":"Project details",title:"Project details",onClick:()=>pe(`/projects/${X.project_id}`),children:a.jsx("span",{className:"info-glyph","aria-hidden":"true",children:"i"})})]})]},X.project_id)})})]},W)})})]})]})}),ie&&s?a.jsx(rh,{systemInfo:s,onClose:()=>se(!1)}):null]})}function rh({systemInfo:i,onClose:c}){var ye;const s=Cn(),{session:d}=er(),p=i.gpu_supported,h=w.useRef(null),g=w.useRef(!1),[k,x]=w.useState(()=>{const Q=new Date;return{project_id:`${Q.getFullYear()}_${String(Q.getMonth()+1).padStart(2,"0")}_`,custom_requirements_text:i.default_dependencies_text,cpu_limit_input:Ia(i.default_cpu_limit_cpus),memory_limit_input:Ia(i.default_memory_limit_gb),disk_soft_limit_input:Ia(i.default_disk_soft_limit_gb),gpu_enabled:p}}),[P,E]=w.useState(!1),[b,M]=w.useState(null),[L,U]=w.useState(!1),[A,O]=w.useState([]),[te,ie]=w.useState({project_admins:{all_users:!1,user_ids:d!=null&&d.user?[d.user.user_id]:[]},editors:{all_users:!0,user_ids:[]}});w.useEffect(()=>{const Q=h.current;Q&&(Q.focus(),Q.setSelectionRange(Q.value.length,Q.value.length))},[]),w.useEffect(()=>{const Q=new AbortController;return De("/api/v1/users/assignable",{signal:Q.signal}).then(O).catch(oe=>{Pr(oe)||M(oe instanceof Error?oe.message:"Failed to load assignable users.")}),()=>Q.abort()},[(ye=d==null?void 0:d.user)==null?void 0:ye.user_id]);function se(Q,oe){ie(xe=>{const et=xe[Q].user_ids.includes(oe)?xe[Q].user_ids.filter(Ue=>Ue!==oe):[...xe[Q].user_ids,oe];return{...xe,[Q]:{...xe[Q],user_ids:et}}})}async function pe(Q){Q.preventDefault(),E(!0),M(null);try{const oe=await De("/api/v1/projects",{method:"POST",body:JSON.stringify({project_id:k.project_id,custom_requirements_text:k.custom_requirements_text,cpu_limit_millis:Ha(k.cpu_limit_input),memory_limit_bytes:Vi(k.memory_limit_input),disk_soft_limit_bytes:Qa(k.disk_soft_limit_input),gpu_enabled:k.gpu_enabled,project_admins:Qi(te.project_admins),editors:Qi(te.editors)})});s(`/projects/${oe.project.project_id}`,{state:{createdProjectId:oe.project.project_id,createJobId:oe.job.job_id}})}catch(oe){M(oe instanceof Error?oe.message:"Failed to create project.")}finally{E(!1)}}return a.jsx("div",{className:"modal-backdrop",role:"presentation",onPointerDown:Q=>{g.current=Q.target===Q.currentTarget},onClick:Q=>{g.current&&Q.target===Q.currentTarget&&!P&&c()},children:a.jsxs("section",{className:"modal",role:"dialog","aria-modal":"true",onClick:Q=>Q.stopPropagation(),children:[a.jsxs("div",{className:"modal-head",children:[a.jsx("div",{children:a.jsx("h2",{children:"New BulletJournal project"})}),a.jsx("button",{className:"close-button",type:"button",onClick:c,"aria-label":"Close dialog",disabled:P,children:"×"})]}),a.jsx("div",{className:"modal-body",children:a.jsxs("form",{className:"layout-grid",onSubmit:pe,children:[a.jsxs("div",{className:"field-grid",children:[a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"create-project-id",children:"Project id"}),a.jsx("input",{id:"create-project-id",ref:h,value:k.project_id,onChange:Q=>x(oe=>({...oe,project_id:Q.target.value})),placeholder:"study-a",pattern:"[a-z0-9][a-z0-9_\\-]{0,61}[a-z0-9]",title:"Use 2-63 lowercase letters, digits, hyphens, or underscores; start and end with a letter or digit.","aria-describedby":"create-project-id-hint",required:!0}),a.jsx("p",{id:"create-project-id-hint",className:"section-copy",children:"Use 2-63 lowercase letters, digits, hyphens, or underscores; start and end with a letter or digit."})]}),a.jsxs("div",{className:"field-full",children:[a.jsx("label",{htmlFor:"create-dependencies",children:"Dependency text"}),a.jsx("textarea",{id:"create-dependencies",value:k.custom_requirements_text,onChange:Q=>x(oe=>({...oe,custom_requirements_text:Q.target.value}))})]}),a.jsxs("div",{className:"field-full collapsible-panel",children:[a.jsxs("button",{className:"button-secondary section-toggle",type:"button",onClick:()=>U(Q=>!Q),children:[a.jsxs("span",{className:"status-stack",children:[a.jsx("strong",{children:"Runtime limits"}),a.jsxs("span",{className:"muted",children:["CPU ",Tm(Ha(k.cpu_limit_input))," · Memory ",fd(Vi(k.memory_limit_input))," · Disk ",zm(Qa(k.disk_soft_limit_input))," · GPU ",k.gpu_enabled?"On":"Off"]})]}),a.jsx("span",{children:L?"Hide":"Edit"})]}),L?a.jsxs("div",{className:"field-grid",children:[a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"create-cpu",children:"CPU limit (CPUs)"}),a.jsx("input",{id:"create-cpu",type:"number",min:0,step:"0.1",value:k.cpu_limit_input,onChange:Q=>x(oe=>({...oe,cpu_limit_input:Q.target.value})),placeholder:"Unlimited"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"create-memory",children:"Memory limit (GB)"}),a.jsx("input",{id:"create-memory",type:"number",min:0,step:"0.1",value:k.memory_limit_input,onChange:Q=>x(oe=>({...oe,memory_limit_input:Q.target.value})),placeholder:"Unlimited"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"create-disk",children:"Disk soft limit (GB)"}),a.jsx("input",{id:"create-disk",type:"number",min:0,step:"0.1",value:k.disk_soft_limit_input,onChange:Q=>x(oe=>({...oe,disk_soft_limit_input:Q.target.value})),placeholder:"Unlimited"})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{children:"GPU access"}),a.jsxs("div",{className:Je("checkbox-row",!p&&"is-disabled"),children:[a.jsx("input",{id:"create-gpu",type:"checkbox",checked:k.gpu_enabled,onChange:Q=>x(oe=>({...oe,gpu_enabled:Q.target.checked})),disabled:!p}),a.jsxs("label",{htmlFor:"create-gpu",children:[a.jsx("span",{children:"Enable GPU"}),p?null:a.jsx("span",{className:"info-bubble","aria-label":"GPU not enabled on this instance","data-tooltip":"GPU not enabled on this instance",tabIndex:0,children:"i"})]})]})]})]}):null]}),a.jsx(kd,{roles:te,users:A,onChange:ie,onToggleUser:se,disabled:P})]}),b?a.jsx("div",{className:"error-banner",children:b}):null,a.jsxs("div",{className:"button-row",children:[a.jsx("button",{className:"button",type:"submit",disabled:P,children:P?"Queueing...":"Create Project"}),a.jsx("button",{className:"button-secondary",type:"button",onClick:c,disabled:P,children:"Cancel"})]})]})})]})})}function kd({roles:i,users:c,onChange:s,onToggleUser:d,disabled:p}){const[h,g]=w.useState(null),k=[{key:"project_admins",label:"Project admins"},{key:"editors",label:"Editors"}];return a.jsxs("div",{className:"field-full layout-grid",children:[a.jsxs("div",{children:[a.jsx("strong",{children:"Project access"}),a.jsx("p",{className:"section-copy",children:"Choose who can administer or edit this project."})]}),k.map(({key:x,label:P})=>a.jsxs("div",{className:"limits-card",children:[a.jsxs("div",{className:"panel-head-row",children:[a.jsxs("div",{children:[a.jsx("strong",{children:P}),a.jsx("div",{className:"muted",children:lh(i[x],c)})]}),a.jsx("button",{className:"button-secondary",type:"button",disabled:p,onClick:()=>g(E=>E===x?null:x),children:"Edit"})]}),h===x?a.jsxs("div",{className:"action-popover role-picker-popover",children:[a.jsxs("div",{className:"checkbox-row",children:[a.jsx("input",{id:`${x}-all-users`,type:"checkbox",checked:i[x].all_users,disabled:p,onChange:E=>s(b=>({...b,[x]:{...b[x],all_users:E.target.checked}}))}),a.jsx("label",{htmlFor:`${x}-all-users`,children:"All users"})]}),i[x].all_users?null:c.map(E=>a.jsxs("div",{className:"checkbox-row",children:[a.jsx("input",{id:`${x}-${E.user_id}`,type:"checkbox",checked:i[x].user_ids.includes(E.user_id),disabled:p,onChange:()=>d(x,E.user_id)}),a.jsxs("label",{htmlFor:`${x}-${E.user_id}`,children:[E.display_name||E.username," ",a.jsxs("span",{className:"muted",children:["(",E.username,")"]})]})]},E.user_id))]}):null]},x))]})}function Qi(i){return{all_users:i.all_users,user_ids:i.all_users?[]:i.user_ids}}function lh(i,c){if(i.all_users)return"All users";const s=i.user_ids.map(d=>c.find(p=>p.user_id===d)).filter(d=>!!d).map(d=>d.username);return s.length>0?s.join(", "):"No users selected"}function Sl(i){return{project_admins:{all_users:i.project_admins.all_users,user_ids:i.project_admins.users.map(c=>c.user_id)},editors:{all_users:i.editors.all_users,user_ids:i.editors.users.map(c=>c.user_id)}}}function Kc(i){return i.all_users?"All users":i.users.length>0?i.users.map(c=>c.username).join(", "):"No users selected"}function ih({kind:i,projectId:c,submitting:s,typedProjectId:d,setTypedProjectId:p,onClose:h,onConfirm:g}){const k=i==="archive",x=k?"Archive project?":"Delete project?",P=k?"This project will be moved to the archive directory and will be removed from active projects. Archived projects can only be restored via a manual operation.":"This project will be permanently removed and cannot be restored.",E=k?"Archive project":"Delete project",b=k?"button-warning":"button-danger",M=s||d!==c;return a.jsx("div",{className:"modal-backdrop",role:"presentation",onClick:()=>{s||h()},children:a.jsxs("section",{className:"modal",role:"dialog","aria-modal":"true","aria-labelledby":"archive-project-title",onClick:L=>L.stopPropagation(),children:[a.jsxs("div",{className:"modal-head",children:[a.jsxs("div",{children:[a.jsx("h2",{id:"archive-project-title",children:x}),a.jsx("p",{className:"section-copy",children:P})]}),a.jsx("button",{className:"close-button",type:"button",onClick:h,"aria-label":"Close dialog",disabled:s,children:"×"})]}),a.jsx("div",{className:"modal-body",children:a.jsxs("div",{className:"layout-grid",children:[a.jsxs("div",{className:"field-full",children:[a.jsxs("label",{htmlFor:"project-removal-confirmation",children:["Type the project ID ",a.jsx("span",{className:"inline-project-id",children:c})," to proceed"]}),a.jsx("input",{id:"project-removal-confirmation",value:d,onChange:L=>p(L.target.value),autoCapitalize:"off",autoCorrect:"off",spellCheck:!1,disabled:s})]}),a.jsxs("div",{className:"button-row",children:[a.jsx("button",{className:b,type:"button",onClick:g,disabled:M,children:s?`${E.split(" ")[0]}ing...`:E}),a.jsx("button",{className:"button-secondary",type:"button",onClick:h,disabled:s,children:"Cancel"})]})]})})]})})}function oh(){const{projectId:c=""}=em(),s=Cn(),d=Ut(),{session:p}=er(),h=w.useRef(null),[g,k]=w.useState(null),[x,P]=w.useState(!0),[E,b]=w.useState(null),[M,L]=w.useState([]),[U,A]=w.useState(null),[O,te]=w.useState({custom_requirements_text:"",upgrade_all:!1,mark_all_artifacts_stale:!1,restart_if_running:!0}),[ie,se]=w.useState({cpu_limit_input:"",memory_limit_input:"",disk_soft_limit_input:"",gpu_enabled:!1}),[pe,ye]=w.useState(!1),[Q,oe]=w.useState(!1),[xe,et]=w.useState(!1),[Ue,ht]=w.useState(!1),[Ke,W]=w.useState(!1),[ne,X]=w.useState(""),[q,re]=w.useState(null),[I,J]=w.useState(!1),[B,y]=w.useState(!1),[R,ae]=w.useState(null),[ue,me]=w.useState(null),[he,ke]=w.useState([]),[we,_e]=w.useState([]),[Ge,Pn]=w.useState(!1),[tr,Rn]=w.useState(!1),[Ln,Yt]=w.useState(!1),[ut,zn]=w.useState(null),[ct,nr]=w.useState(null),[Tn,Xt]=w.useState([]),[It,Lt]=w.useState(null),[Mn,Tr]=w.useState(!1),[Mr,On]=w.useState(!1),_t=!!g&&O.custom_requirements_text!==g.custom_requirements_text,Or=Zn(c),qt=Zn(_t),Zt=Zn(tr),en=Zn(Ke),Fr=Zn(Ln),tn=w.useCallback(async S=>{try{const C=await De(`/api/v1/projects/${Or.current}`,{signal:S});if(en.current)return;k(C),L(H=>Array.from(new Set([...H.filter(de=>{var Le;return!((Le=C.recent_jobs)!=null&&Le.some(ze=>ze.job_id===de&&!Er(ze.status)))}),...(C.recent_jobs??[]).filter(de=>Er(de.status)).map(de=>de.job_id)]))),Lt(H=>H??Sl(C.roles)),!qt.current&&!Zt.current&&te(H=>({custom_requirements_text:C.custom_requirements_text,upgrade_all:H.upgrade_all,mark_all_artifacts_stale:H.mark_all_artifacts_stale,restart_if_running:H.restart_if_running})),Fr.current||se({cpu_limit_input:Hc(C.limits.cpu_limit_millis),memory_limit_input:Ja(C.limits.memory_limit_bytes),disk_soft_limit_input:Qc(C.limits.disk_soft_limit_bytes),gpu_enabled:C.limits.gpu_enabled}),b(null)}catch(C){!Pr(C)&&!en.current&&b(C instanceof Error?C.message:"Failed to load project.")}finally{en.current||P(!1)}},[qt,Zt,en,Fr,Or]);wd(S=>tn(S),_t||tr||Ln||Ke?null:M.length>0?5e3:15e3,[M.length,_t,tr,tn,Ke,Ln],{hiddenDelay:6e4,errorDelay:15e3}),w.useEffect(()=>{Pn(!1)},[c]),w.useEffect(()=>{if(!d.state||typeof d.state!="object")return;const S=d.state,C=typeof S.createdProjectId=="string"?S.createdProjectId:null,H=typeof S.createJobId=="string"?S.createJobId:null;C!==c||!H||(L(de=>Array.from(new Set([...de,H]))),s(d.pathname,{replace:!0,state:null}))},[d.pathname,d.state,s,c]),w.useEffect(()=>{!(U!=null&&U.jobId)||M.includes(U.jobId)||A(null)},[M,U]),w.useEffect(()=>{if((R==null?void 0:R.kind)!=="copied")return;const S=window.setTimeout(()=>ae(null),5e3);return()=>window.clearTimeout(S)},[R]),w.useEffect(()=>{if((ut==null?void 0:ut.tone)!=="success")return;const S=window.setTimeout(()=>{zn(C=>(C==null?void 0:C.tone)==="success"?null:C)},3500);return()=>window.clearTimeout(S)},[ut]),w.useEffect(()=>{if((ct==null?void 0:ct.tone)!=="success")return;const S=window.setTimeout(()=>{nr(C=>(C==null?void 0:C.tone)==="success"?null:C)},3500);return()=>window.clearTimeout(S)},[ct]),w.useEffect(()=>{if(!B)return;function S(C){var H;(H=h.current)!=null&&H.contains(C.target)||y(!1)}return window.addEventListener("click",S),()=>window.removeEventListener("click",S)},[B]);const Gi=w.useCallback(S=>{if(S.job_type&&k(C=>C&&{...C,recent_jobs:(C.recent_jobs??[]).map(H=>H.job_id===S.job_id?S:H)}),Er(S.status)){L(C=>C.includes(S.job_id)?C:[...C,S.job_id]);return}L(C=>C.filter(H=>H!==S.job_id)),Rn(!1),!en.current&&tn()},[tn,en]);ts(M,Gi),w.useEffect(()=>{if((g==null?void 0:g.effective_role)!=="project_admin")return;const S=new AbortController;return Promise.all([De("/api/v1/users/assignable",{signal:S.signal}),De(`/api/v1/projects/${c}/roles`,{signal:S.signal})]).then(([C,H])=>{Xt(C),Lt(de=>de??Sl(H))}).catch(C=>{Pr(C)||b(C instanceof Error?C.message:"Failed to load assignable users.")}),()=>S.abort()},[g==null?void 0:g.effective_role,c]);async function Dr(S){A({action:S});try{const C=await De(`/api/v1/projects/${c}/${S}`,{method:"POST"});C.job?(A({action:S,jobId:C.job.job_id}),L(H=>Array.from(new Set([...H,C.job.job_id])))):C.already_running?(A(null),b("Project is already running.")):C.already_stopped?(A(null),b("Project is already stopped.")):A(null),await tn()}catch(C){A(null),b(C instanceof Error?C.message:`Failed to ${S}.`)}}async function Ur(S){S.preventDefault(),ye(!0),b(null);const C=_t;try{const H=await De(`/api/v1/projects/${c}/${C?"update-environment":"reinstall-environment"}`,{method:"POST",body:JSON.stringify(C?O:{upgrade_all:O.upgrade_all,restart_if_running:O.restart_if_running,mark_all_artifacts_stale:O.mark_all_artifacts_stale})});if(!H.job)throw new Error("Environment action did not return a queued job.");const de=H.job;L(Le=>Array.from(new Set([...Le,de.job_id]))),C&&Rn(!0),zn({tone:"success",message:"Saved"})}catch(H){zn(null),b(H instanceof Error?H.message:"Failed to queue environment action.")}finally{ye(!1)}}async function Ir(S){S.preventDefault(),oe(!0),b(null);try{const C=await De(`/api/v1/projects/${c}/limits`,{method:"POST",body:JSON.stringify({cpu_limit_millis:Ha(ie.cpu_limit_input),memory_limit_bytes:Vi(ie.memory_limit_input),disk_soft_limit_bytes:Qa(ie.disk_soft_limit_input),gpu_enabled:ie.gpu_enabled})});k(H=>({...H,...C})),se({cpu_limit_input:Hc(C.limits.cpu_limit_millis),memory_limit_input:Ja(C.limits.memory_limit_bytes),disk_soft_limit_input:Qc(C.limits.disk_soft_limit_bytes),gpu_enabled:C.limits.gpu_enabled}),Yt(!1),nr({tone:"success",message:"Saved"})}catch(C){b(C instanceof Error?C.message:"Failed to update limits.")}finally{oe(!1)}}async function Ar(S){if(S.preventDefault(),!!It){Tr(!0),b(null);try{const C=await De(`/api/v1/projects/${c}/roles`,{method:"PUT",body:JSON.stringify({project_admins:Qi(It.project_admins),editors:Qi(It.editors)})});Lt(Sl(C)),k(H=>H&&{...H,roles:C}),On(!1)}catch(C){b(C instanceof Error?C.message:"Failed to update project access.")}finally{Tr(!1)}}}async function Br(){W(!0),et(!0);try{const S=await De(`/api/v1/projects/${c}`,{method:"DELETE"});S.job&&L(C=>C.filter(H=>H!==S.job.job_id)),J(!1),re(null),X(""),s("/",{replace:!0,state:S.job?{deletedProjectId:c,deleteJobId:S.job.job_id}:null})}catch(S){W(!1),b(S instanceof Error?S.message:"Failed to delete project.")}finally{et(!1)}}async function nn(){W(!0),ht(!0),b(null);try{const S=await De(`/api/v1/projects/${c}/archive`,{method:"POST"});S.job&&L(C=>C.filter(H=>H!==S.job.job_id)),J(!1),re(null),X(""),s("/",{replace:!0,state:S.job?{archivedProjectId:c,archiveJobId:S.job.job_id}:null})}catch(S){W(!1),b(S instanceof Error?S.message:"Failed to archive project.")}finally{ht(!1)}}async function rn(S){_e(C=>C.includes(S.job_id)?C:[...C,S.job_id]);try{const C=await fetch(Fm(S.job_id),{credentials:"include"});if(!C.ok)throw new Error(`Failed to download log (${C.status}).`);const H=await C.text(),de=new Blob([H],{type:"text/plain;charset=utf-8"}),Le=window.URL.createObjectURL(de),ze=document.createElement("a");ze.href=Le,ze.download=Um(S),document.body.appendChild(ze),ze.click(),ze.remove(),window.URL.revokeObjectURL(Le)}catch(C){b(C instanceof Error?C.message:"Failed to download job log.")}finally{_e(C=>C.filter(H=>H!==S.job_id))}}async function Ll(){b(null);try{const S=await fetch(Im(c),{credentials:"include"});if(!S.ok){const ze=(S.headers.get("content-type")||"").includes("application/json")?await S.json():await S.text(),An=typeof ze=="object"&&ze!==null&&"detail"in ze?String(ze.detail):S.statusText;throw new Error(An||"Failed to download lockfile.")}const C=await S.blob(),H=window.URL.createObjectURL(C),de=document.createElement("a");de.href=H,de.download=`${c}__uv.lock`,document.body.appendChild(de),de.click(),de.remove(),window.URL.revokeObjectURL(H)}catch(S){b(S instanceof Error?S.message:"Failed to download lockfile.")}}async function $r(S){b(null),me(S);try{const C=await De(`/api/v1/projects/${encodeURIComponent(c)}/export`,{method:"POST",body:JSON.stringify({mode:S})});k(H=>H&&{...H,has_active_job:!0,recent_jobs:[C.job,...H.recent_jobs??[]]}),L(H=>Array.from(new Set([...H,C.job.job_id]))),y(!1)}catch(C){b(C instanceof Error?C.message:"Failed to export project.")}finally{me(null)}}async function zl(S){var C,H;if((C=S.download)!=null&&C.available){ke(de=>[...de,S.job_id]),b(null);try{const de=await De(`/api/v1/jobs/${S.job_id}`);if(k(ze=>ze&&{...ze,recent_jobs:(ze.recent_jobs??[]).map(An=>An.job_id===de.job_id?de:An)}),!((H=de.download)!=null&&H.available)||!de.download.url)throw new Error(vd(de));const Le=document.createElement("a");Le.href=de.download.url,Le.download=de.download.filename||"project.zip",document.body.appendChild(Le),Le.click(),Le.remove()}catch(de){b(de instanceof Error?de.message:"Failed to download export.")}finally{ke(de=>de.filter(Le=>Le!==S.job_id))}}}async function Tl(){const S=g==null?void 0:g.mcp_setup_prompt;if(!S){ae({kind:"unavailable"});return}try{await navigator.clipboard.writeText(S),ae({kind:"copied"})}catch{ae({kind:"manual"})}}if(x)return a.jsx($i,{children:a.jsx("div",{className:"empty-state",children:"Loading project details..."})});if(!g)return a.jsx($i,{children:a.jsx("div",{className:"error-banner",children:E||"Project was not found."})});const ce=xd(g,U,M),zt=ce.effective_role==="project_admin",Be=yd(ce),Fn=_t?"Save and reinstall":"Reinstall environment",Wr=_t?"Saving and reinstalling...":"Queueing reinstall...",Dn=hd(ce),Ml=Be.label==="Start"||Be.label==="Stop"||Be.label==="Starting..."||Be.label==="Stopping...",Un=ce.status==="running"||ce.status==="starting"?"Started at":"Stopped at",ln=ce.status==="running"||ce.status==="starting"?ce.runtime.runtime_started_at:ce.runtime.runtime_stopped_at,gt=ce.status==="running"||ce.status==="starting"||ce.status==="stopping",Vr=(ut==null?void 0:ut.tone)==="success"?"Saved":pe?Wr:Fn,Yi=(ct==null?void 0:ct.tone)==="success"?"Saved":Q?"Saving...":"Save limits",In=ce.recent_jobs||[],Xi=Ge?In:In.slice(0,5),At=In.length>5&&!Ge;return a.jsxs($i,{children:[a.jsx("div",{className:"topbar",children:a.jsxs("div",{className:"nav-pills",children:[a.jsx(Nm,{className:"pill-link button-back",to:"/","aria-label":"Back to dashboard",title:"Back to dashboard",children:a.jsx(Pm,{width:18,height:18})}),M.length>0?a.jsxs("span",{className:"badge",children:["Watching ",M.length," active job",M.length===1?"":"s"]}):null]})}),E?a.jsx("div",{className:"error-banner",children:E}):null,a.jsxs("div",{className:"project-detail-stack",children:[a.jsxs("section",{className:Je("project-detail-card",md(ce)),children:[a.jsxs("div",{className:"project-detail-header",children:[a.jsx("div",{className:"project-detail-title",children:a.jsx("h2",{children:ce.project_id})}),a.jsx("div",{className:"project-detail-status",children:a.jsx("strong",{children:Am(ce)})})]}),a.jsxs("div",{className:"quick-actions",children:[pd(ce)?a.jsx("a",{className:"button-open icon-action",href:`/p/${ce.project_id}/`,target:"_blank",rel:"noreferrer","aria-label":"Open project",title:"Open project",children:a.jsx(cd,{width:18,height:18})}):null,a.jsx("button",{className:Je(Be.className,Ml&&"icon-action"),type:"button",disabled:Be.disabled,"aria-label":Be.label,title:Be.label,onClick:()=>{Be.action&&Dr(Be.action)},children:Ml?a.jsxs(a.Fragment,{children:[Be.action==="start"||Be.label==="Starting..."?a.jsx(ud,{width:18,height:18}):null,Be.action==="stop"||Be.label==="Stopping..."?a.jsx(dd,{width:18,height:18}):null]}):Be.label}),a.jsx("button",{className:"button-secondary icon-action mcp-action",type:"button","aria-label":"Copy MCP setup prompt",title:"Copy MCP setup prompt",onClick:()=>void Tl(),children:a.jsx(Lm,{width:20,height:20})}),a.jsxs("div",{role:"status",children:[(R==null?void 0:R.kind)==="copied"&&a.jsx("span",{className:"mcp-copy-success",children:"MCP setup prompt copied."}),(R==null?void 0:R.kind)==="manual"&&a.jsx("label",{htmlFor:"mcp-setup-prompt",children:"Clipboard unavailable. Copy the MCP setup prompt below."}),(R==null?void 0:R.kind)==="unavailable"&&"MCP setup requires a valid BULLETJOURNAL_PUBLIC_ORIGIN on the Controller."]})]}),(R==null?void 0:R.kind)==="manual"&&a.jsx("textarea",{id:"mcp-setup-prompt",readOnly:!0,value:g.mcp_setup_prompt??"",onFocus:S=>S.currentTarget.select()}),a.jsx("div",{className:"metrics-row",children:Dn.map(S=>S.label==="Disk"?a.jsx(Qm,{project:ce,metric:S},S.label):a.jsxs("div",{className:Je("meta-item","metric-chip",S.tone),children:[a.jsx("span",{children:S.label}),a.jsx("strong",{children:S.value})]},S.label))}),a.jsxs("div",{className:"summary-grid",children:[a.jsxs("div",{className:"summary-block compact",children:[a.jsx("h3",{children:"Last edit"}),a.jsxs("div",{className:"timestamp-row",children:[a.jsx("strong",{children:Cl(Cr(ce))}),a.jsx("span",{className:"muted",children:El(Cr(ce))})]})]}),a.jsxs("div",{className:"summary-block compact",children:[a.jsx("h3",{children:"Last run"}),ce.last_run_finished_at?a.jsxs("div",{className:"timestamp-row",children:[a.jsx("strong",{children:Cl(ce.last_run_finished_at)}),a.jsx("span",{className:"muted",children:El(ce.last_run_finished_at)})]}):a.jsx("strong",{children:"-"})]})]})]}),zt?a.jsxs("section",{className:"panel",children:[a.jsx("div",{className:"panel-head",children:a.jsx("h2",{children:"Project environment"})}),a.jsx("div",{className:"panel-body",children:a.jsxs("form",{className:"project-env-grid",onSubmit:Ur,children:[a.jsx("div",{className:"environment-overview-card",children:a.jsxs("div",{className:"summary-grid",children:[a.jsxs("div",{className:"summary-block compact",children:[a.jsx("span",{className:"detail-label",children:"Python version"}),a.jsx("div",{className:"detail-value mono-copy",children:ce.python_version})]}),a.jsx("div",{className:"summary-block compact",children:a.jsxs("div",{className:"lockfile-row compact",children:[a.jsxs("div",{className:"lockfile-meta",children:[a.jsx("span",{className:"lockfile-label",children:"Current lockfile SHA"}),a.jsx("code",{className:"mono-copy detail-value",children:ce.lock_sha256||"Not recorded yet"})]}),a.jsx("button",{className:"button-secondary icon-action",type:"button","aria-label":"Download lockfile",title:"Download lockfile",onClick:()=>{Ll()},children:a.jsx(Rm,{width:18,height:18})})]})})]})}),a.jsxs("div",{className:"field-grid",children:[a.jsxs("div",{className:"field-full",children:[a.jsx("label",{htmlFor:"env-custom",children:"Requirements"}),a.jsx("textarea",{id:"env-custom",value:O.custom_requirements_text,onChange:S=>{te(C=>({...C,custom_requirements_text:S.target.value}))}})]}),a.jsx("div",{className:"field",children:a.jsxs("div",{className:"checkbox-row",children:[a.jsx("input",{id:"env-restart",type:"checkbox",checked:O.restart_if_running,onChange:S=>{te(C=>({...C,restart_if_running:S.target.checked}))}}),a.jsx("label",{htmlFor:"env-restart",children:"Restart if currently running"})]})}),a.jsx("div",{className:"field",children:a.jsxs("div",{className:"checkbox-row",children:[a.jsx("input",{id:"env-upgrade-all",type:"checkbox",checked:O.upgrade_all,onChange:S=>{te(C=>({...C,upgrade_all:S.target.checked}))}}),a.jsx("label",{htmlFor:"env-upgrade-all",children:"Upgrade all packages"})]})}),a.jsx("div",{className:"field",children:a.jsxs("div",{className:"checkbox-row",children:[a.jsx("input",{id:"env-mark-stale",type:"checkbox",checked:O.mark_all_artifacts_stale,onChange:S=>{te(C=>({...C,mark_all_artifacts_stale:S.target.checked}))}}),a.jsx("label",{htmlFor:"env-mark-stale",children:"Mark artifacts stale after reinstall"})]})})]}),a.jsx("div",{className:"button-row",children:a.jsx("button",{className:Je((ut==null?void 0:ut.tone)==="success"?"button-saved":"button-open"),type:"submit",disabled:pe,children:Vr})})]})})]}):null,zt?a.jsxs("section",{className:"panel",children:[a.jsx("div",{className:"panel-head",children:a.jsx("h2",{children:"Container info"})}),a.jsxs("div",{className:"panel-body layout-grid",children:[a.jsxs("div",{className:"detail-meta-grid",children:[a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Container name"}),a.jsx("div",{className:"detail-value mono-copy",children:ce.runtime.container_name||"Not running"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Container id"}),a.jsx("div",{className:"detail-value mono-copy",children:Bm(ce.runtime.container_id)})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Host port"}),a.jsx("div",{className:"detail-value mono-copy",children:ce.runtime.container_port??"Not running"})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:Un}),ln?a.jsxs("div",{className:"timestamp-pair",children:[a.jsx("strong",{children:Cl(ln)}),a.jsx("span",{className:"muted",children:El(ln)})]}):a.jsx("div",{className:"detail-value mono-copy",children:"-"})]})]}),a.jsxs("div",{className:"limits-card",children:[a.jsx("div",{className:"limits-card-header",children:a.jsx("div",{className:"status-stack",children:a.jsx("strong",{children:"Runtime limits"})})}),a.jsxs("form",{className:"field-grid",onSubmit:Ir,children:[a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"limits-cpu",children:"CPU limit (CPUs)"}),a.jsx("input",{id:"limits-cpu",className:"mono-copy",type:"number",min:0,step:"0.1",value:ie.cpu_limit_input,onChange:S=>{Yt(!0),se(C=>({...C,cpu_limit_input:S.target.value}))},placeholder:"Unlimited",disabled:gt})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"limits-memory",children:"Memory limit (GB)"}),a.jsx("input",{id:"limits-memory",className:"mono-copy",type:"number",min:0,step:"0.1",value:ie.memory_limit_input,onChange:S=>{Yt(!0),se(C=>({...C,memory_limit_input:S.target.value}))},placeholder:"Unlimited",disabled:gt})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{htmlFor:"limits-disk",children:"Disk soft limit (GB)"}),a.jsx("input",{id:"limits-disk",className:"mono-copy",type:"number",min:0,step:"0.1",value:ie.disk_soft_limit_input,onChange:S=>{Yt(!0),se(C=>({...C,disk_soft_limit_input:S.target.value}))},placeholder:"Unlimited",disabled:gt})]}),a.jsxs("div",{className:"field",children:[a.jsx("label",{children:"GPU access"}),a.jsxs("div",{className:"checkbox-row",children:[a.jsx("input",{id:"limits-gpu",type:"checkbox",checked:ie.gpu_enabled,onChange:S=>{Yt(!0),se(C=>({...C,gpu_enabled:S.target.checked}))},disabled:gt}),a.jsx("label",{htmlFor:"limits-gpu",children:"Enable GPU"})]})]}),a.jsxs("div",{className:"button-row",children:[a.jsx("button",{className:Je(gt?"button-neutral":(ct==null?void 0:ct.tone)==="success"?"button-saved":"button-open"),type:"submit",disabled:Q||gt,children:Yi}),gt?a.jsx("span",{className:"inline-feedback subtle",children:"Runtime must be stopped before limits can change."}):null]})]})]})]})]}):null,a.jsxs("section",{className:"panel",children:[a.jsx("div",{className:"panel-head",children:a.jsxs("div",{className:"panel-head-row",children:[a.jsx("h2",{children:"Project access"}),zt&&!Mr?a.jsx("button",{className:"button-secondary",type:"button",onClick:()=>{Lt(Sl(ce.roles)),On(!0)},children:"Edit"}):null]})}),a.jsx("div",{className:"panel-body",children:zt&&Mr&&It?a.jsxs("form",{className:"layout-grid",onSubmit:Ar,children:[a.jsx(kd,{roles:It,users:Tn,onChange:S=>Lt(C=>C&&(typeof S=="function"?S(C):S)),onToggleUser:(S,C)=>Lt(H=>{if(!H)return H;const de=H[S].user_ids.includes(C)?H[S].user_ids.filter(Le=>Le!==C):[...H[S].user_ids,C];return{...H,[S]:{...H[S],user_ids:de}}}),disabled:Mn}),a.jsxs("div",{className:"button-row",children:[a.jsx("button",{className:"button-open",type:"submit",disabled:Mn,children:Mn?"Saving...":"Save access"}),a.jsx("button",{className:"button-secondary",type:"button",disabled:Mn,onClick:()=>{Lt(Sl(ce.roles)),On(!1)},children:"Cancel"})]})]}):a.jsxs("div",{className:"summary-grid",children:[a.jsxs("div",{className:"summary-block compact",children:[a.jsx("h3",{children:"Your access"}),a.jsx("strong",{children:ce.effective_role==="project_admin"?"Project admin":"Editor"})]}),a.jsxs("div",{className:"summary-block compact",children:[a.jsx("h3",{children:"Project admins"}),a.jsx("strong",{children:Kc(ce.roles.project_admins)})]}),a.jsxs("div",{className:"summary-block compact",children:[a.jsx("h3",{children:"Editors"}),a.jsx("strong",{children:Kc(ce.roles.editors)})]})]})})]}),a.jsxs("section",{className:"panel",children:[a.jsx("div",{className:"panel-head",children:a.jsx("h2",{children:"Job history"})}),a.jsx("div",{className:"panel-body",children:a.jsxs("div",{className:"jobs-list",children:[In.length===0?a.jsx("div",{className:"empty-state",children:"No recent jobs recorded for this project yet."}):null,Xi.map(S=>a.jsxs("article",{className:Je("job-row",$m(S)),children:[a.jsxs("div",{className:"job-row-header",children:[a.jsxs("div",{className:"job-row-top",children:[a.jsx("strong",{children:S.job_type}),a.jsx("span",{className:"muted mono-copy",children:S.job_id})]}),a.jsx("strong",{children:Wm(S)})]}),a.jsxs("div",{className:"job-row-meta",children:[a.jsxs("div",{className:"meta-item",children:[a.jsx("span",{children:"Created"}),a.jsxs("div",{className:"timestamp-row",children:[a.jsx("strong",{children:Cl(S.created_at)}),a.jsx("span",{className:"muted",children:El(S.created_at)})]})]}),a.jsxs("div",{className:"meta-item",children:[a.jsx("span",{children:"Duration"}),a.jsx("strong",{children:Mm(S.started_at||S.created_at,S.finished_at)})]})]}),S.job_type==="create_project"||S.job_type==="update_environment"||S.job_type==="reinstall_environment"?a.jsx(qm,{job:S,downloading:we.includes(S.job_id),onDownload:S.log_path?rn:void 0}):null,S.job_type==="export_project"&&zt?a.jsx(Km,{job:S,preparing:he.includes(S.job_id),onDownload:C=>void zl(C)}):null,S.error_message?a.jsx("div",{className:"error-banner",children:S.error_message}):null]},S.job_id)),At?a.jsx("div",{className:"button-row centered jobs-list-footer",children:a.jsxs("button",{className:"button-secondary",type:"button",onClick:()=>Pn(!0),children:["Show more jobs (",In.length," total)"]})}):null]})})]}),zt?a.jsxs("section",{className:"panel",children:[a.jsx("div",{className:"panel-head",children:a.jsx("h2",{children:"Project actions"})}),a.jsx("div",{className:"panel-body",children:a.jsxs("div",{className:"button-row project-actions-row",children:[a.jsxs("div",{className:"action-menu",ref:h,children:[a.jsx("button",{className:"button-open",type:"button","aria-haspopup":"menu","aria-expanded":B,disabled:!!ue||ce.has_active_job,onClick:S=>{S.stopPropagation(),y(C=>!C)},children:ue?"Queueing export...":"Export project"}),B?a.jsxs("div",{className:"action-popover",role:"menu",onClick:S=>S.stopPropagation(),children:[a.jsx("button",{className:"action-option",type:"button",role:"menuitem",disabled:ue!==null||ce.has_active_job,onClick:()=>{$r("code_and_constants")},children:a.jsx("strong",{children:"Code and constants"})}),a.jsx("button",{className:"action-option",type:"button",role:"menuitem",disabled:ue!==null||ce.has_active_job,onClick:()=>{$r("snapshot")},children:a.jsx("strong",{children:"Full snapshot"})})]}):null]}),a.jsx("button",{className:"button-warning",type:"button",onClick:()=>{re("archive"),X(""),J(!0)},disabled:Ue||xe,children:Ue?"Archiving...":"Archive project"}),a.jsx("button",{className:"button-danger",type:"button",onClick:()=>{re("delete"),X(""),J(!0)},disabled:xe||Ue,children:xe?"Deleting...":"Delete project"})]})})]}):null]}),I&&q?a.jsx(ih,{kind:q,projectId:c,submitting:q==="archive"?Ue:xe,typedProjectId:ne,setTypedProjectId:X,onClose:()=>{J(!1),re(null),X("")},onConfirm:()=>{if(q==="archive"){nn();return}Br()}}):null]})}function ah(){const{pathname:i}=Ut();return a.jsxs(gm,{children:[a.jsx(Nl,{path:"/login",element:a.jsx(eh,{})}),a.jsx(Nl,{path:"/projects/:projectId",element:a.jsx(Jc,{children:a.jsx(oh,{},i)})}),a.jsx(Nl,{path:"/",element:a.jsx(Jc,{children:a.jsx(nh,{})})}),a.jsx(Nl,{path:"*",element:a.jsx(od,{to:"/",replace:!0})})]})}function sh(){return a.jsx(_m,{children:a.jsx(Zm,{children:a.jsx(ah,{})})})}jp.createRoot(es).render(a.jsx(Ji.StrictMode,{children:a.jsx(sh,{})}));
