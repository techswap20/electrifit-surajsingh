(function(){const d=document.createElement("link").relList;if(d&&d.supports&&d.supports("modulepreload"))return;for(const p of document.querySelectorAll('link[rel="modulepreload"]'))c(p);new MutationObserver(p=>{for(const u of p)if(u.type==="childList")for(const b of u.addedNodes)b.tagName==="LINK"&&b.rel==="modulepreload"&&c(b)}).observe(document,{childList:!0,subtree:!0});function s(p){const u={};return p.integrity&&(u.integrity=p.integrity),p.referrerPolicy&&(u.referrerPolicy=p.referrerPolicy),p.crossOrigin==="use-credentials"?u.credentials="include":p.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function c(p){if(p.ep)return;p.ep=!0;const u=s(p);fetch(p.href,u)}})();(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))s(c);new MutationObserver(c=>{for(const p of c)if(p.type==="childList")for(const u of p.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function d(c){const p={};return c.integrity&&(p.integrity=c.integrity),c.referrerPolicy&&(p.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?p.credentials="include":c.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function s(c){if(c.ep)return;c.ep=!0;const p=d(c);fetch(c.href,p)}})();function Ao(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Zm={exports:{}},No={},Qm;function q0(){if(Qm)return No;Qm=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.fragment");function s(c,p,u){var b=null;if(u!==void 0&&(b=""+u),p.key!==void 0&&(b=""+p.key),"key"in p){u={};for(var v in p)v!=="key"&&(u[v]=p[v])}else u=p;return p=u.ref,{$$typeof:i,type:c,key:b,ref:p!==void 0?p:null,props:u}}return No.Fragment=d,No.jsx=s,No.jsxs=s,No}var Gm;function Y0(){return Gm||(Gm=1,Zm.exports=q0()),Zm.exports}var r=Y0(),ef={exports:{}},Oe={},tf;function V0(){if(tf)return Oe;tf=1;var i=Symbol.for("react.transitional.element"),d=Symbol.for("react.portal"),s=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),p=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),b=Symbol.for("react.context"),v=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),k=Symbol.for("react.activity"),C=Symbol.iterator;function W(j){return j===null||typeof j!="object"?null:(j=C&&j[C]||j["@@iterator"],typeof j=="function"?j:null)}var G={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$=Object.assign,N={};function P(j,O,re){this.props=j,this.context=O,this.refs=N,this.updater=re||G}P.prototype.isReactComponent={},P.prototype.setState=function(j,O){if(typeof j!="object"&&typeof j!="function"&&j!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,j,O,"setState")},P.prototype.forceUpdate=function(j){this.updater.enqueueForceUpdate(this,j,"forceUpdate")};function E(){}E.prototype=P.prototype;function ne(j,O,re){this.props=j,this.context=O,this.refs=N,this.updater=re||G}var R=ne.prototype=new E;R.constructor=ne,$(R,P.prototype),R.isPureReactComponent=!0;var T=Array.isArray;function Z(){}var L={H:null,A:null,T:null,S:null},z=Object.prototype.hasOwnProperty;function H(j,O,re){var le=re.ref;return{$$typeof:i,type:j,key:O,ref:le!==void 0?le:null,props:re}}function me(j,O){return H(j.type,O,j.props)}function _e(j){return typeof j=="object"&&j!==null&&j.$$typeof===i}function ke(j){var O={"=":"=0",":":"=2"};return"$"+j.replace(/[=:]/g,function(re){return O[re]})}var K=/\/+/g;function ye(j,O){return typeof j=="object"&&j!==null&&j.key!=null?ke(""+j.key):O.toString(36)}function ve(j){switch(j.status){case"fulfilled":return j.value;case"rejected":throw j.reason;default:switch(typeof j.status=="string"?j.then(Z,Z):(j.status="pending",j.then(function(O){j.status==="pending"&&(j.status="fulfilled",j.value=O)},function(O){j.status==="pending"&&(j.status="rejected",j.reason=O)})),j.status){case"fulfilled":return j.value;case"rejected":throw j.reason}}throw j}function U(j,O,re,le,te){var ge=typeof j;(ge==="undefined"||ge==="boolean")&&(j=null);var J=!1;if(j===null)J=!0;else switch(ge){case"bigint":case"string":case"number":J=!0;break;case"object":switch(j.$$typeof){case i:case d:J=!0;break;case x:return J=j._init,U(J(j._payload),O,re,le,te)}}if(J)return te=te(j),J=le===""?"."+ye(j,0):le,T(te)?(re="",J!=null&&(re=J.replace(K,"$&/")+"/"),U(te,O,re,"",function(Ze){return Ze})):te!=null&&(_e(te)&&(te=me(te,re+(te.key==null||j&&j.key===te.key?"":(""+te.key).replace(K,"$&/")+"/")+J)),O.push(te)),1;J=0;var Ee=le===""?".":le+":";if(T(j))for(var de=0;de<j.length;de++)le=j[de],ge=Ee+ye(le,de),J+=U(le,O,re,ge,te);else if(de=W(j),typeof de=="function")for(j=de.call(j),de=0;!(le=j.next()).done;)le=le.value,ge=Ee+ye(le,de++),J+=U(le,O,re,ge,te);else if(ge==="object"){if(typeof j.then=="function")return U(ve(j),O,re,le,te);throw O=String(j),Error("Objects are not valid as a React child (found: "+(O==="[object Object]"?"object with keys {"+Object.keys(j).join(", ")+"}":O)+"). If you meant to render a collection of children, use an array instead.")}return J}function ce(j,O,re){if(j==null)return j;var le=[],te=0;return U(j,le,"","",function(ge){return O.call(re,ge,te++)}),le}function pe(j){if(j._status===-1){var O=j._result;O=O(),O.then(function(re){(j._status===0||j._status===-1)&&(j._status=1,j._result=re)},function(re){(j._status===0||j._status===-1)&&(j._status=2,j._result=re)}),j._status===-1&&(j._status=0,j._result=O)}if(j._status===1)return j._result.default;throw j._result}var Q=typeof reportError=="function"?reportError:function(j){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var O=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof j=="object"&&j!==null&&typeof j.message=="string"?String(j.message):String(j),error:j});if(!window.dispatchEvent(O))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",j);return}console.error(j)},X={map:ce,forEach:function(j,O,re){ce(j,function(){O.apply(this,arguments)},re)},count:function(j){var O=0;return ce(j,function(){O++}),O},toArray:function(j){return ce(j,function(O){return O})||[]},only:function(j){if(!_e(j))throw Error("React.Children.only expected to receive a single React element child.");return j}};return Oe.Activity=k,Oe.Children=X,Oe.Component=P,Oe.Fragment=s,Oe.Profiler=p,Oe.PureComponent=ne,Oe.StrictMode=c,Oe.Suspense=f,Oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L,Oe.__COMPILER_RUNTIME={__proto__:null,c:function(j){return L.H.useMemoCache(j)}},Oe.cache=function(j){return function(){return j.apply(null,arguments)}},Oe.cacheSignal=function(){return null},Oe.cloneElement=function(j,O,re){if(j==null)throw Error("The argument must be a React element, but you passed "+j+".");var le=$({},j.props),te=j.key;if(O!=null)for(ge in O.key!==void 0&&(te=""+O.key),O)!z.call(O,ge)||ge==="key"||ge==="__self"||ge==="__source"||ge==="ref"&&O.ref===void 0||(le[ge]=O[ge]);var ge=arguments.length-2;if(ge===1)le.children=re;else if(1<ge){for(var J=Array(ge),Ee=0;Ee<ge;Ee++)J[Ee]=arguments[Ee+2];le.children=J}return H(j.type,te,le)},Oe.createContext=function(j){return j={$$typeof:b,_currentValue:j,_currentValue2:j,_threadCount:0,Provider:null,Consumer:null},j.Provider=j,j.Consumer={$$typeof:u,_context:j},j},Oe.createElement=function(j,O,re){var le,te={},ge=null;if(O!=null)for(le in O.key!==void 0&&(ge=""+O.key),O)z.call(O,le)&&le!=="key"&&le!=="__self"&&le!=="__source"&&(te[le]=O[le]);var J=arguments.length-2;if(J===1)te.children=re;else if(1<J){for(var Ee=Array(J),de=0;de<J;de++)Ee[de]=arguments[de+2];te.children=Ee}if(j&&j.defaultProps)for(le in J=j.defaultProps,J)te[le]===void 0&&(te[le]=J[le]);return H(j,ge,te)},Oe.createRef=function(){return{current:null}},Oe.forwardRef=function(j){return{$$typeof:v,render:j}},Oe.isValidElement=_e,Oe.lazy=function(j){return{$$typeof:x,_payload:{_status:-1,_result:j},_init:pe}},Oe.memo=function(j,O){return{$$typeof:h,type:j,compare:O===void 0?null:O}},Oe.startTransition=function(j){var O=L.T,re={};L.T=re;try{var le=j(),te=L.S;te!==null&&te(re,le),typeof le=="object"&&le!==null&&typeof le.then=="function"&&le.then(Z,Q)}catch(ge){Q(ge)}finally{O!==null&&re.types!==null&&(O.types=re.types),L.T=O}},Oe.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()},Oe.use=function(j){return L.H.use(j)},Oe.useActionState=function(j,O,re){return L.H.useActionState(j,O,re)},Oe.useCallback=function(j,O){return L.H.useCallback(j,O)},Oe.useContext=function(j){return L.H.useContext(j)},Oe.useDebugValue=function(){},Oe.useDeferredValue=function(j,O){return L.H.useDeferredValue(j,O)},Oe.useEffect=function(j,O){return L.H.useEffect(j,O)},Oe.useEffectEvent=function(j){return L.H.useEffectEvent(j)},Oe.useId=function(){return L.H.useId()},Oe.useImperativeHandle=function(j,O,re){return L.H.useImperativeHandle(j,O,re)},Oe.useInsertionEffect=function(j,O){return L.H.useInsertionEffect(j,O)},Oe.useLayoutEffect=function(j,O){return L.H.useLayoutEffect(j,O)},Oe.useMemo=function(j,O){return L.H.useMemo(j,O)},Oe.useOptimistic=function(j,O){return L.H.useOptimistic(j,O)},Oe.useReducer=function(j,O,re){return L.H.useReducer(j,O,re)},Oe.useRef=function(j){return L.H.useRef(j)},Oe.useState=function(j){return L.H.useState(j)},Oe.useSyncExternalStore=function(j,O,re){return L.H.useSyncExternalStore(j,O,re)},Oe.useTransition=function(){return L.H.useTransition()},Oe.version="19.2.3",Oe}var rf;function rl(){return rf||(rf=1,ef.exports=V0()),ef.exports}var g=rl();const ht=Ao(g);var xc={exports:{}},Co={},af={exports:{}},nf={},of;function J0(){return of||(of=1,(function(i){function d(U,ce){var pe=U.length;U.push(ce);e:for(;0<pe;){var Q=pe-1>>>1,X=U[Q];if(0<p(X,ce))U[Q]=ce,U[pe]=X,pe=Q;else break e}}function s(U){return U.length===0?null:U[0]}function c(U){if(U.length===0)return null;var ce=U[0],pe=U.pop();if(pe!==ce){U[0]=pe;e:for(var Q=0,X=U.length,j=X>>>1;Q<j;){var O=2*(Q+1)-1,re=U[O],le=O+1,te=U[le];if(0>p(re,pe))le<X&&0>p(te,re)?(U[Q]=te,U[le]=pe,Q=le):(U[Q]=re,U[O]=pe,Q=O);else if(le<X&&0>p(te,pe))U[Q]=te,U[le]=pe,Q=le;else break e}}return ce}function p(U,ce){var pe=U.sortIndex-ce.sortIndex;return pe!==0?pe:U.id-ce.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;i.unstable_now=function(){return u.now()}}else{var b=Date,v=b.now();i.unstable_now=function(){return b.now()-v}}var f=[],h=[],x=1,k=null,C=3,W=!1,G=!1,$=!1,N=!1,P=typeof setTimeout=="function"?setTimeout:null,E=typeof clearTimeout=="function"?clearTimeout:null,ne=typeof setImmediate<"u"?setImmediate:null;function R(U){for(var ce=s(h);ce!==null;){if(ce.callback===null)c(h);else if(ce.startTime<=U)c(h),ce.sortIndex=ce.expirationTime,d(f,ce);else break;ce=s(h)}}function T(U){if($=!1,R(U),!G)if(s(f)!==null)G=!0,Z||(Z=!0,ke());else{var ce=s(h);ce!==null&&ve(T,ce.startTime-U)}}var Z=!1,L=-1,z=5,H=-1;function me(){return N?!0:!(i.unstable_now()-H<z)}function _e(){if(N=!1,Z){var U=i.unstable_now();H=U;var ce=!0;try{e:{G=!1,$&&($=!1,E(L),L=-1),W=!0;var pe=C;try{t:{for(R(U),k=s(f);k!==null&&!(k.expirationTime>U&&me());){var Q=k.callback;if(typeof Q=="function"){k.callback=null,C=k.priorityLevel;var X=Q(k.expirationTime<=U);if(U=i.unstable_now(),typeof X=="function"){k.callback=X,R(U),ce=!0;break t}k===s(f)&&c(f),R(U)}else c(f);k=s(f)}if(k!==null)ce=!0;else{var j=s(h);j!==null&&ve(T,j.startTime-U),ce=!1}}break e}finally{k=null,C=pe,W=!1}ce=void 0}}finally{ce?ke():Z=!1}}}var ke;if(typeof ne=="function")ke=function(){ne(_e)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,ye=K.port2;K.port1.onmessage=_e,ke=function(){ye.postMessage(null)}}else ke=function(){P(_e,0)};function ve(U,ce){L=P(function(){U(i.unstable_now())},ce)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(U){U.callback=null},i.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<U?Math.floor(1e3/U):5},i.unstable_getCurrentPriorityLevel=function(){return C},i.unstable_next=function(U){switch(C){case 1:case 2:case 3:var ce=3;break;default:ce=C}var pe=C;C=ce;try{return U()}finally{C=pe}},i.unstable_requestPaint=function(){N=!0},i.unstable_runWithPriority=function(U,ce){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var pe=C;C=U;try{return ce()}finally{C=pe}},i.unstable_scheduleCallback=function(U,ce,pe){var Q=i.unstable_now();switch(typeof pe=="object"&&pe!==null?(pe=pe.delay,pe=typeof pe=="number"&&0<pe?Q+pe:Q):pe=Q,U){case 1:var X=-1;break;case 2:X=250;break;case 5:X=1073741823;break;case 4:X=1e4;break;default:X=5e3}return X=pe+X,U={id:x++,callback:ce,priorityLevel:U,startTime:pe,expirationTime:X,sortIndex:-1},pe>Q?(U.sortIndex=pe,d(h,U),s(f)===null&&U===s(h)&&($?(E(L),L=-1):$=!0,ve(T,pe-Q))):(U.sortIndex=X,d(f,U),G||W||(G=!0,Z||(Z=!0,ke()))),U},i.unstable_shouldYield=me,i.unstable_wrapCallback=function(U){var ce=C;return function(){var pe=C;C=ce;try{return U.apply(this,arguments)}finally{C=pe}}}})(nf)),nf}var lf;function K0(){return lf||(lf=1,af.exports=J0()),af.exports}var yc={exports:{}},Ot={},sf;function X0(){if(sf)return Ot;sf=1;var i=rl();function d(f){var h="https://react.dev/errors/"+f;if(1<arguments.length){h+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)h+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+f+"; visit "+h+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function s(){}var c={d:{f:s,r:function(){throw Error(d(522))},D:s,C:s,L:s,m:s,X:s,S:s,M:s},p:0,findDOMNode:null},p=Symbol.for("react.portal");function u(f,h,x){var k=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:p,key:k==null?null:""+k,children:f,containerInfo:h,implementation:x}}var b=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(f,h){if(f==="font")return"";if(typeof h=="string")return h==="use-credentials"?h:""}return Ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,Ot.createPortal=function(f,h){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!h||h.nodeType!==1&&h.nodeType!==9&&h.nodeType!==11)throw Error(d(299));return u(f,h,null,x)},Ot.flushSync=function(f){var h=b.T,x=c.p;try{if(b.T=null,c.p=2,f)return f()}finally{b.T=h,c.p=x,c.d.f()}},Ot.preconnect=function(f,h){typeof f=="string"&&(h?(h=h.crossOrigin,h=typeof h=="string"?h==="use-credentials"?h:"":void 0):h=null,c.d.C(f,h))},Ot.prefetchDNS=function(f){typeof f=="string"&&c.d.D(f)},Ot.preinit=function(f,h){if(typeof f=="string"&&h&&typeof h.as=="string"){var x=h.as,k=v(x,h.crossOrigin),C=typeof h.integrity=="string"?h.integrity:void 0,W=typeof h.fetchPriority=="string"?h.fetchPriority:void 0;x==="style"?c.d.S(f,typeof h.precedence=="string"?h.precedence:void 0,{crossOrigin:k,integrity:C,fetchPriority:W}):x==="script"&&c.d.X(f,{crossOrigin:k,integrity:C,fetchPriority:W,nonce:typeof h.nonce=="string"?h.nonce:void 0})}},Ot.preinitModule=function(f,h){if(typeof f=="string")if(typeof h=="object"&&h!==null){if(h.as==null||h.as==="script"){var x=v(h.as,h.crossOrigin);c.d.M(f,{crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0})}}else h==null&&c.d.M(f)},Ot.preload=function(f,h){if(typeof f=="string"&&typeof h=="object"&&h!==null&&typeof h.as=="string"){var x=h.as,k=v(x,h.crossOrigin);c.d.L(f,x,{crossOrigin:k,integrity:typeof h.integrity=="string"?h.integrity:void 0,nonce:typeof h.nonce=="string"?h.nonce:void 0,type:typeof h.type=="string"?h.type:void 0,fetchPriority:typeof h.fetchPriority=="string"?h.fetchPriority:void 0,referrerPolicy:typeof h.referrerPolicy=="string"?h.referrerPolicy:void 0,imageSrcSet:typeof h.imageSrcSet=="string"?h.imageSrcSet:void 0,imageSizes:typeof h.imageSizes=="string"?h.imageSizes:void 0,media:typeof h.media=="string"?h.media:void 0})}},Ot.preloadModule=function(f,h){if(typeof f=="string")if(h){var x=v(h.as,h.crossOrigin);c.d.m(f,{as:typeof h.as=="string"&&h.as!=="script"?h.as:void 0,crossOrigin:x,integrity:typeof h.integrity=="string"?h.integrity:void 0})}else c.d.m(f)},Ot.requestFormReset=function(f){c.d.r(f)},Ot.unstable_batchedUpdates=function(f,h){return f(h)},Ot.useFormState=function(f,h,x){return b.H.useFormState(f,h,x)},Ot.useFormStatus=function(){return b.H.useHostTransitionStatus()},Ot.version="19.2.3",Ot}var cf;function Z0(){if(cf)return yc.exports;cf=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),yc.exports=X0(),yc.exports}var df;function Q0(){if(df)return Co;df=1;var i=K0(),d=rl(),s=Z0();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function p(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function b(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function v(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(u(e)!==e)throw Error(c(188))}function h(e){var t=e.alternate;if(!t){if(t=u(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var o=a.return;if(o===null)break;var l=o.alternate;if(l===null){if(n=o.return,n!==null){a=n;continue}break}if(o.child===l.child){for(l=o.child;l;){if(l===a)return f(o),e;if(l===n)return f(o),t;l=l.sibling}throw Error(c(188))}if(a.return!==n.return)a=o,n=l;else{for(var m=!1,y=o.child;y;){if(y===a){m=!0,a=o,n=l;break}if(y===n){m=!0,n=o,a=l;break}y=y.sibling}if(!m){for(y=l.child;y;){if(y===a){m=!0,a=l,n=o;break}if(y===n){m=!0,n=l,a=o;break}y=y.sibling}if(!m)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function x(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=x(e),t!==null)return t;e=e.sibling}return null}var k=Object.assign,C=Symbol.for("react.element"),W=Symbol.for("react.transitional.element"),G=Symbol.for("react.portal"),$=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),E=Symbol.for("react.consumer"),ne=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),T=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),L=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),H=Symbol.for("react.activity"),me=Symbol.for("react.memo_cache_sentinel"),_e=Symbol.iterator;function ke(e){return e===null||typeof e!="object"?null:(e=_e&&e[_e]||e["@@iterator"],typeof e=="function"?e:null)}var K=Symbol.for("react.client.reference");function ye(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===K?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $:return"Fragment";case P:return"Profiler";case N:return"StrictMode";case T:return"Suspense";case Z:return"SuspenseList";case H:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case G:return"Portal";case ne:return e.displayName||"Context";case E:return(e._context.displayName||"Context")+".Consumer";case R:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case L:return t=e.displayName||null,t!==null?t:ye(e.type)||"Memo";case z:t=e._payload,e=e._init;try{return ye(e(t))}catch{}}return null}var ve=Array.isArray,U=d.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ce=s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe={pending:!1,data:null,method:null,action:null},Q=[],X=-1;function j(e){return{current:e}}function O(e){0>X||(e.current=Q[X],Q[X]=null,X--)}function re(e,t){X++,Q[X]=e.current,e.current=t}var le=j(null),te=j(null),ge=j(null),J=j(null);function Ee(e,t){switch(re(ge,t),re(te,e),re(le,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?vm(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=vm(t),e=wm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}O(le),re(le,e)}function de(){O(le),O(te),O(ge)}function Ze(e){e.memoizedState!==null&&re(J,e);var t=le.current,a=wm(t,e.type);t!==a&&(re(te,e),re(le,a))}function qt(e){te.current===e&&(O(le),O(te)),J.current===e&&(O(J),wo._currentValue=pe)}var Pt,Rt;function Ge(e){if(Pt===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);Pt=t&&t[1]||"",Rt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pt+e+Rt}var It=!1;function tr(e,t){if(!e||It)return"";It=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var oe=function(){throw Error()};if(Object.defineProperty(oe.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(oe,[])}catch(V){var Y=V}Reflect.construct(e,[],oe)}else{try{oe.call()}catch(V){Y=V}e.call(oe.prototype)}}else{try{throw Error()}catch(V){Y=V}(oe=e())&&typeof oe.catch=="function"&&oe.catch(function(){})}}catch(V){if(V&&Y&&typeof V.stack=="string")return[V.stack,Y.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=n.DetermineComponentFrameRoot(),m=l[0],y=l[1];if(m&&y){var _=m.split(`
`),B=y.split(`
`);for(o=n=0;n<_.length&&!_[n].includes("DetermineComponentFrameRoot");)n++;for(;o<B.length&&!B[o].includes("DetermineComponentFrameRoot");)o++;if(n===_.length||o===B.length)for(n=_.length-1,o=B.length-1;1<=n&&0<=o&&_[n]!==B[o];)o--;for(;1<=n&&0<=o;n--,o--)if(_[n]!==B[o]){if(n!==1||o!==1)do if(n--,o--,0>o||_[n]!==B[o]){var ee=`
`+_[n].replace(" at new "," at ");return e.displayName&&ee.includes("<anonymous>")&&(ee=ee.replace("<anonymous>",e.displayName)),ee}while(1<=n&&0<=o);break}}}finally{It=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Ge(a):""}function va(e,t){switch(e.tag){case 26:case 27:case 5:return Ge(e.type);case 16:return Ge("Lazy");case 13:return e.child!==t&&t!==null?Ge("Suspense Fallback"):Ge("Suspense");case 19:return Ge("SuspenseList");case 0:case 15:return tr(e.type,!1);case 11:return tr(e.type.render,!1);case 1:return tr(e.type,!0);case 31:return Ge("Activity");default:return""}}function Kr(e){try{var t="",a=null;do t+=va(e,a),a=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Nt=Object.prototype.hasOwnProperty,De=i.unstable_scheduleCallback,zr=i.unstable_cancelCallback,jr=i.unstable_shouldYield,Yt=i.unstable_requestPaint,S=i.unstable_now,w=i.unstable_getCurrentPriorityLevel,F=i.unstable_ImmediatePriority,q=i.unstable_UserBlockingPriority,se=i.unstable_NormalPriority,Ce=i.unstable_LowPriority,Pe=i.unstable_IdlePriority,Fe=i.log,ie=i.unstable_setDisableYieldValue,he=null,Ne=null;function Ke(e){if(typeof Fe=="function"&&ie(e),Ne&&typeof Ne.setStrictMode=="function")try{Ne.setStrictMode(he,e)}catch{}}var xe=Math.clz32?Math.clz32:D,fr=Math.log,ue=Math.LN2;function D(e){return e>>>=0,e===0?32:31-(fr(e)/ue|0)|0}var je=256,Ye=262144,jt=4194304;function wa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Io(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var o=0,l=e.suspendedLanes,m=e.pingedLanes;e=e.warmLanes;var y=n&134217727;return y!==0?(n=y&~l,n!==0?o=wa(n):(m&=y,m!==0?o=wa(m):a||(a=y&~e,a!==0&&(o=wa(a))))):(y=n&~l,y!==0?o=wa(y):m!==0?o=wa(m):a||(a=n&~e,a!==0&&(o=wa(a)))),o===0?0:t!==0&&t!==o&&(t&l)===0&&(l=o&-o,a=t&-t,l>=a||l===32&&(a&4194048)!==0)?t:o}function An(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Og(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function td(){var e=jt;return jt<<=1,(jt&62914560)===0&&(jt=4194304),e}function il(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Rn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ag(e,t,a,n,o,l){var m=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var y=e.entanglements,_=e.expirationTimes,B=e.hiddenUpdates;for(a=m&~a;0<a;){var ee=31-xe(a),oe=1<<ee;y[ee]=0,_[ee]=-1;var Y=B[ee];if(Y!==null)for(B[ee]=null,ee=0;ee<Y.length;ee++){var V=Y[ee];V!==null&&(V.lane&=-536870913)}a&=~oe}n!==0&&rd(e,n,0),l!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=l&~(m&~t))}function rd(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-xe(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&261930}function ad(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-xe(a),o=1<<n;o&t|e[n]&t&&(e[n]|=t),a&=~o}}function nd(e,t){var a=t&-t;return a=(a&42)!==0?1:ll(a),(a&(e.suspendedLanes|t))!==0?0:a}function ll(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function sl(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function od(){var e=ce.p;return e!==0?e:(e=window.event,e===void 0?32:Um(e.type))}function id(e,t){var a=ce.p;try{return ce.p=e,t()}finally{ce.p=a}}var Xr=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Xr,Ft="__reactProps$"+Xr,$a="__reactContainer$"+Xr,cl="__reactEvents$"+Xr,Rg="__reactListeners$"+Xr,Lg="__reactHandles$"+Xr,ld="__reactResources$"+Xr,Ln="__reactMarker$"+Xr;function dl(e){delete e[Ct],delete e[Ft],delete e[cl],delete e[Rg],delete e[Lg]}function Ma(e){var t=e[Ct];if(t)return t;for(var a=e.parentNode;a;){if(t=a[$a]||a[Ct]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Em(e);e!==null;){if(a=e[Ct])return a;e=Em(e)}return t}e=a,a=e.parentNode}return null}function Ba(e){if(e=e[Ct]||e[$a]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function In(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function Ha(e){var t=e[ld];return t||(t=e[ld]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function kt(e){e[Ln]=!0}var sd=new Set,cd={};function ja(e,t){Ua(e,t),Ua(e+"Capture",t)}function Ua(e,t){for(cd[e]=t,e=0;e<t.length;e++)sd.add(t[e])}var Ig=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),dd={},ud={};function Fg(e){return Nt.call(ud,e)?!0:Nt.call(dd,e)?!1:Ig.test(e)?ud[e]=!0:(dd[e]=!0,!1)}function Fo(e,t,a){if(Fg(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Do(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Er(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}function rr(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function pd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Dg(e,t,a){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,l=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(m){a=""+m,l.call(this,m)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ul(e){if(!e._valueTracker){var t=pd(e)?"checked":"value";e._valueTracker=Dg(e,t,""+e[t])}}function md(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=pd(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Wo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Wg=/[\n"\\]/g;function gr(e){return e.replace(Wg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function pl(e,t,a,n,o,l,m,y){e.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.type=m:e.removeAttribute("type"),t!=null?m==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+rr(t)):e.value!==""+rr(t)&&(e.value=""+rr(t)):m!=="submit"&&m!=="reset"||e.removeAttribute("value"),t!=null?ml(e,m,rr(t)):a!=null?ml(e,m,rr(a)):n!=null&&e.removeAttribute("value"),o==null&&l!=null&&(e.defaultChecked=!!l),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.name=""+rr(y):e.removeAttribute("name")}function fd(e,t,a,n,o,l,m,y){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),t!=null||a!=null){if(!(l!=="submit"&&l!=="reset"||t!=null)){ul(e);return}a=a!=null?""+rr(a):"",t=t!=null?""+rr(t):a,y||t===e.value||(e.value=t),e.defaultValue=t}n=n??o,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=y?e.checked:!!n,e.defaultChecked=!!n,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.name=m),ul(e)}function ml(e,t,a){t==="number"&&Wo(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function qa(e,t,a,n){if(e=e.options,t){t={};for(var o=0;o<a.length;o++)t["$"+a[o]]=!0;for(a=0;a<e.length;a++)o=t.hasOwnProperty("$"+e[a].value),e[a].selected!==o&&(e[a].selected=o),o&&n&&(e[a].defaultSelected=!0)}else{for(a=""+rr(a),t=null,o=0;o<e.length;o++){if(e[o].value===a){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function gd(e,t,a){if(t!=null&&(t=""+rr(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+rr(a):""}function hd(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(ve(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=rr(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n),ul(e)}function Ya(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var $g=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function bd(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||$g.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function xd(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var o in t)n=t[o],t.hasOwnProperty(o)&&a[o]!==n&&bd(e,o,n)}else for(var l in t)t.hasOwnProperty(l)&&bd(e,l,t[l])}function fl(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Mg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Bg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function $o(e){return Bg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Tr(){}var gl=null;function hl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Va=null,Ja=null;function yd(e){var t=Ba(e);if(t&&(e=t.stateNode)){var a=e[Ft]||null;e:switch(e=t.stateNode,t.type){case"input":if(pl(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+gr(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var o=n[Ft]||null;if(!o)throw Error(c(90));pl(n,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&md(n)}break e;case"textarea":gd(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&qa(e,!!a.multiple,t,!1)}}}var bl=!1;function vd(e,t,a){if(bl)return e(t,a);bl=!0;try{var n=e(t);return n}finally{if(bl=!1,(Va!==null||Ja!==null)&&(zi(),Va&&(t=Va,e=Ja,Ja=Va=null,yd(t),e)))for(t=0;t<e.length;t++)yd(e[t])}}function Fn(e,t){var a=e.stateNode;if(a===null)return null;var n=a[Ft]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var _r=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xl=!1;if(_r)try{var Dn={};Object.defineProperty(Dn,"passive",{get:function(){xl=!0}}),window.addEventListener("test",Dn,Dn),window.removeEventListener("test",Dn,Dn)}catch{xl=!1}var Zr=null,yl=null,Mo=null;function wd(){if(Mo)return Mo;var e,t=yl,a=t.length,n,o="value"in Zr?Zr.value:Zr.textContent,l=o.length;for(e=0;e<a&&t[e]===o[e];e++);var m=a-e;for(n=1;n<=m&&t[a-n]===o[l-n];n++);return Mo=o.slice(e,1<n?1-n:void 0)}function Bo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ho(){return!0}function jd(){return!1}function Dt(e){function t(a,n,o,l,m){this._reactName=a,this._targetInst=o,this.type=n,this.nativeEvent=l,this.target=m,this.currentTarget=null;for(var y in e)e.hasOwnProperty(y)&&(a=e[y],this[y]=a?a(l):l[y]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?Ho:jd,this.isPropagationStopped=jd,this}return k(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ho)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ho)},persist:function(){},isPersistent:Ho}),t}var ka={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uo=Dt(ka),Wn=k({},ka,{view:0,detail:0}),Hg=Dt(Wn),vl,wl,$n,qo=k({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$n&&($n&&e.type==="mousemove"?(vl=e.screenX-$n.screenX,wl=e.screenY-$n.screenY):wl=vl=0,$n=e),vl)},movementY:function(e){return"movementY"in e?e.movementY:wl}}),kd=Dt(qo),Ug=k({},qo,{dataTransfer:0}),qg=Dt(Ug),Yg=k({},Wn,{relatedTarget:0}),jl=Dt(Yg),Vg=k({},ka,{animationName:0,elapsedTime:0,pseudoElement:0}),Jg=Dt(Vg),Kg=k({},ka,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Xg=Dt(Kg),Zg=k({},ka,{data:0}),Sd=Dt(Zg),Qg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function th(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=eh[e])?!!t[e]:!1}function kl(){return th}var rh=k({},Wn,{key:function(e){if(e.key){var t=Qg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Bo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Gg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kl,charCode:function(e){return e.type==="keypress"?Bo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),ah=Dt(rh),nh=k({},qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nd=Dt(nh),oh=k({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kl}),ih=Dt(oh),lh=k({},ka,{propertyName:0,elapsedTime:0,pseudoElement:0}),sh=Dt(lh),ch=k({},qo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dh=Dt(ch),uh=k({},ka,{newState:0,oldState:0}),ph=Dt(uh),mh=[9,13,27,32],Sl=_r&&"CompositionEvent"in window,Mn=null;_r&&"documentMode"in document&&(Mn=document.documentMode);var fh=_r&&"TextEvent"in window&&!Mn,Cd=_r&&(!Sl||Mn&&8<Mn&&11>=Mn),zd=" ",Ed=!1;function Td(e,t){switch(e){case"keyup":return mh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function _d(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ka=!1;function gh(e,t){switch(e){case"compositionend":return _d(t);case"keypress":return t.which!==32?null:(Ed=!0,zd);case"textInput":return e=t.data,e===zd&&Ed?null:e;default:return null}}function hh(e,t){if(Ka)return e==="compositionend"||!Sl&&Td(e,t)?(e=wd(),Mo=yl=Zr=null,Ka=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Cd&&t.locale!=="ko"?null:t.data;default:return null}}var bh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bh[e.type]:t==="textarea"}function Od(e,t,a,n){Va?Ja?Ja.push(n):Ja=[n]:Va=n,t=Ri(t,"onChange"),0<t.length&&(a=new Uo("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Bn=null,Hn=null;function xh(e){fm(e,0)}function Yo(e){var t=In(e);if(md(t))return e}function Ad(e,t){if(e==="change")return t}var Rd=!1;if(_r){var Nl;if(_r){var Cl="oninput"in document;if(!Cl){var Ld=document.createElement("div");Ld.setAttribute("oninput","return;"),Cl=typeof Ld.oninput=="function"}Nl=Cl}else Nl=!1;Rd=Nl&&(!document.documentMode||9<document.documentMode)}function Id(){Bn&&(Bn.detachEvent("onpropertychange",Fd),Hn=Bn=null)}function Fd(e){if(e.propertyName==="value"&&Yo(Hn)){var t=[];Od(t,Hn,e,hl(e)),vd(xh,t)}}function yh(e,t,a){e==="focusin"?(Id(),Bn=t,Hn=a,Bn.attachEvent("onpropertychange",Fd)):e==="focusout"&&Id()}function vh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yo(Hn)}function wh(e,t){if(e==="click")return Yo(t)}function jh(e,t){if(e==="input"||e==="change")return Yo(t)}function kh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Vt=typeof Object.is=="function"?Object.is:kh;function Un(e,t){if(Vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var o=a[n];if(!Nt.call(t,o)||!Vt(e[o],t[o]))return!1}return!0}function Dd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wd(e,t){var a=Dd(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Dd(a)}}function $d(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?$d(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Md(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wo(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Wo(e.document)}return t}function zl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Sh=_r&&"documentMode"in document&&11>=document.documentMode,Xa=null,El=null,qn=null,Tl=!1;function Bd(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tl||Xa==null||Xa!==Wo(n)||(n=Xa,"selectionStart"in n&&zl(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),qn&&Un(qn,n)||(qn=n,n=Ri(El,"onSelect"),0<n.length&&(t=new Uo("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=Xa)))}function Sa(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var Za={animationend:Sa("Animation","AnimationEnd"),animationiteration:Sa("Animation","AnimationIteration"),animationstart:Sa("Animation","AnimationStart"),transitionrun:Sa("Transition","TransitionRun"),transitionstart:Sa("Transition","TransitionStart"),transitioncancel:Sa("Transition","TransitionCancel"),transitionend:Sa("Transition","TransitionEnd")},_l={},Hd={};_r&&(Hd=document.createElement("div").style,"AnimationEvent"in window||(delete Za.animationend.animation,delete Za.animationiteration.animation,delete Za.animationstart.animation),"TransitionEvent"in window||delete Za.transitionend.transition);function Na(e){if(_l[e])return _l[e];if(!Za[e])return e;var t=Za[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Hd)return _l[e]=t[a];return e}var Ud=Na("animationend"),qd=Na("animationiteration"),Yd=Na("animationstart"),Nh=Na("transitionrun"),Ch=Na("transitionstart"),zh=Na("transitioncancel"),Vd=Na("transitionend"),Jd=new Map,Pl="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pl.push("scrollEnd");function hr(e,t){Jd.set(e,t),ja(t,[e])}var Vo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ar=[],Qa=0,Ol=0;function Jo(){for(var e=Qa,t=Ol=Qa=0;t<e;){var a=ar[t];ar[t++]=null;var n=ar[t];ar[t++]=null;var o=ar[t];ar[t++]=null;var l=ar[t];if(ar[t++]=null,n!==null&&o!==null){var m=n.pending;m===null?o.next=o:(o.next=m.next,m.next=o),n.pending=o}l!==0&&Kd(a,o,l)}}function Ko(e,t,a,n){ar[Qa++]=e,ar[Qa++]=t,ar[Qa++]=a,ar[Qa++]=n,Ol|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Al(e,t,a,n){return Ko(e,t,a,n),Xo(e)}function Ca(e,t){return Ko(e,null,null,t),Xo(e)}function Kd(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var o=!1,l=e.return;l!==null;)l.childLanes|=a,n=l.alternate,n!==null&&(n.childLanes|=a),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(o=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,o&&t!==null&&(o=31-xe(a),e=l.hiddenUpdates,n=e[o],n===null?e[o]=[t]:n.push(t),t.lane=a|536870912),l):null}function Xo(e){if(50<fo)throw fo=0,Bs=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ga={};function Eh(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jt(e,t,a,n){return new Eh(e,t,a,n)}function Rl(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Pr(e,t){var a=e.alternate;return a===null?(a=Jt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Xd(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Zo(e,t,a,n,o,l){var m=0;if(n=e,typeof e=="function")Rl(e)&&(m=1);else if(typeof e=="string")m=A0(e,a,le.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case H:return e=Jt(31,a,t,o),e.elementType=H,e.lanes=l,e;case $:return za(a.children,o,l,t);case N:m=8,o|=24;break;case P:return e=Jt(12,a,t,o|2),e.elementType=P,e.lanes=l,e;case T:return e=Jt(13,a,t,o),e.elementType=T,e.lanes=l,e;case Z:return e=Jt(19,a,t,o),e.elementType=Z,e.lanes=l,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ne:m=10;break e;case E:m=9;break e;case R:m=11;break e;case L:m=14;break e;case z:m=16,n=null;break e}m=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=Jt(m,a,t,o),t.elementType=e,t.type=n,t.lanes=l,t}function za(e,t,a,n){return e=Jt(7,e,n,t),e.lanes=a,e}function Ll(e,t,a){return e=Jt(6,e,null,t),e.lanes=a,e}function Zd(e){var t=Jt(18,null,null,0);return t.stateNode=e,t}function Il(e,t,a){return t=Jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Qd=new WeakMap;function nr(e,t){if(typeof e=="object"&&e!==null){var a=Qd.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Kr(t)},Qd.set(e,t),t)}return{value:e,source:t,stack:Kr(t)}}var en=[],tn=0,Qo=null,Yn=0,or=[],ir=0,Qr=null,kr=1,Sr="";function Or(e,t){en[tn++]=Yn,en[tn++]=Qo,Qo=e,Yn=t}function Gd(e,t,a){or[ir++]=kr,or[ir++]=Sr,or[ir++]=Qr,Qr=e;var n=kr;e=Sr;var o=32-xe(n)-1;n&=~(1<<o),a+=1;var l=32-xe(t)+o;if(30<l){var m=o-o%5;l=(n&(1<<m)-1).toString(32),n>>=m,o-=m,kr=1<<32-xe(t)+o|a<<o|n,Sr=l+e}else kr=1<<l|a<<o|n,Sr=e}function Fl(e){e.return!==null&&(Or(e,1),Gd(e,1,0))}function Dl(e){for(;e===Qo;)Qo=en[--tn],en[tn]=null,Yn=en[--tn],en[tn]=null;for(;e===Qr;)Qr=or[--ir],or[ir]=null,Sr=or[--ir],or[ir]=null,kr=or[--ir],or[ir]=null}function eu(e,t){or[ir++]=kr,or[ir++]=Sr,or[ir++]=Qr,kr=t.id,Sr=t.overflow,Qr=e}var zt=null,it=null,Ue=!1,Gr=null,lr=!1,Wl=Error(c(519));function ea(e){var t=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vn(nr(t,e)),Wl}function tu(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[Ct]=e,t[Ft]=n,a){case"dialog":$e("cancel",t),$e("close",t);break;case"iframe":case"object":case"embed":$e("load",t);break;case"video":case"audio":for(a=0;a<ho.length;a++)$e(ho[a],t);break;case"source":$e("error",t);break;case"img":case"image":case"link":$e("error",t),$e("load",t);break;case"details":$e("toggle",t);break;case"input":$e("invalid",t),fd(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":$e("invalid",t);break;case"textarea":$e("invalid",t),hd(t,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||xm(t.textContent,a)?(n.popover!=null&&($e("beforetoggle",t),$e("toggle",t)),n.onScroll!=null&&$e("scroll",t),n.onScrollEnd!=null&&$e("scrollend",t),n.onClick!=null&&(t.onclick=Tr),t=!0):t=!1,t||ea(e,!0)}function ru(e){for(zt=e.return;zt;)switch(zt.tag){case 5:case 31:case 13:lr=!1;return;case 27:case 3:lr=!0;return;default:zt=zt.return}}function rn(e){if(e!==zt)return!1;if(!Ue)return ru(e),Ue=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||ac(e.type,e.memoizedProps)),a=!a),a&&it&&ea(e),ru(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));it=zm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));it=zm(e)}else t===27?(t=it,fa(e.type)?(e=sc,sc=null,it=e):it=t):it=zt?sr(e.stateNode.nextSibling):null;return!0}function Ea(){it=zt=null,Ue=!1}function $l(){var e=Gr;return e!==null&&(Bt===null?Bt=e:Bt.push.apply(Bt,e),Gr=null),e}function Vn(e){Gr===null?Gr=[e]:Gr.push(e)}var Ml=j(null),Ta=null,Ar=null;function ta(e,t,a){re(Ml,t._currentValue),t._currentValue=a}function Rr(e){e._currentValue=Ml.current,O(Ml)}function Bl(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Hl(e,t,a,n){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var l=o.dependencies;if(l!==null){var m=o.child;l=l.firstContext;e:for(;l!==null;){var y=l;l=o;for(var _=0;_<t.length;_++)if(y.context===t[_]){l.lanes|=a,y=l.alternate,y!==null&&(y.lanes|=a),Bl(l.return,a,e),n||(m=null);break e}l=y.next}}else if(o.tag===18){if(m=o.return,m===null)throw Error(c(341));m.lanes|=a,l=m.alternate,l!==null&&(l.lanes|=a),Bl(m,a,e),m=null}else m=o.child;if(m!==null)m.return=o;else for(m=o;m!==null;){if(m===e){m=null;break}if(o=m.sibling,o!==null){o.return=m.return,m=o;break}m=m.return}o=m}}function an(e,t,a,n){e=null;for(var o=t,l=!1;o!==null;){if(!l){if((o.flags&524288)!==0)l=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var m=o.alternate;if(m===null)throw Error(c(387));if(m=m.memoizedProps,m!==null){var y=o.type;Vt(o.pendingProps.value,m.value)||(e!==null?e.push(y):e=[y])}}else if(o===J.current){if(m=o.alternate,m===null)throw Error(c(387));m.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(wo):e=[wo])}o=o.return}e!==null&&Hl(t,e,a,n),t.flags|=262144}function Go(e){for(e=e.firstContext;e!==null;){if(!Vt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function _a(e){Ta=e,Ar=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Et(e){return au(Ta,e)}function ei(e,t){return Ta===null&&_a(e),au(e,t)}function au(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},Ar===null){if(e===null)throw Error(c(308));Ar=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ar=Ar.next=t;return a}var Th=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},_h=i.unstable_scheduleCallback,Ph=i.unstable_NormalPriority,bt={$$typeof:ne,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ul(){return{controller:new Th,data:new Map,refCount:0}}function Jn(e){e.refCount--,e.refCount===0&&_h(Ph,function(){e.controller.abort()})}var Kn=null,ql=0,nn=0,on=null;function Oh(e,t){if(Kn===null){var a=Kn=[];ql=0,nn=Js(),on={status:"pending",value:void 0,then:function(n){a.push(n)}}}return ql++,t.then(nu,nu),t}function nu(){if(--ql===0&&Kn!==null){on!==null&&(on.status="fulfilled");var e=Kn;Kn=null,nn=0,on=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ah(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(o){a.push(o)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var o=0;o<a.length;o++)(0,a[o])(t)},function(o){for(n.status="rejected",n.reason=o,o=0;o<a.length;o++)(0,a[o])(void 0)}),n}var ou=U.S;U.S=function(e,t){Bp=S(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Oh(e,t),ou!==null&&ou(e,t)};var Pa=j(null);function Yl(){var e=Pa.current;return e!==null?e:ot.pooledCache}function ti(e,t){t===null?re(Pa,Pa.current):re(Pa,t.pool)}function iu(){var e=Yl();return e===null?null:{parent:bt._currentValue,pool:e}}var ln=Error(c(460)),Vl=Error(c(474)),ri=Error(c(542)),ai={then:function(){}};function lu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function su(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(Tr,Tr),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,du(e),e;default:if(typeof t.status=="string")t.then(Tr,Tr);else{if(e=ot,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var o=t;o.status="fulfilled",o.value=n}},function(n){if(t.status==="pending"){var o=t;o.status="rejected",o.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,du(e),e}throw Aa=t,ln}}function Oa(e){try{var t=e._init;return t(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Aa=a,ln):a}}var Aa=null;function cu(){if(Aa===null)throw Error(c(459));var e=Aa;return Aa=null,e}function du(e){if(e===ln||e===ri)throw Error(c(483))}var sn=null,Xn=0;function ni(e){var t=Xn;return Xn+=1,sn===null&&(sn=[]),su(sn,e,t)}function Zn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function oi(e,t){throw t.$$typeof===C?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function uu(e){function t(I,A){if(e){var M=I.deletions;M===null?(I.deletions=[A],I.flags|=16):M.push(A)}}function a(I,A){if(!e)return null;for(;A!==null;)t(I,A),A=A.sibling;return null}function n(I){for(var A=new Map;I!==null;)I.key!==null?A.set(I.key,I):A.set(I.index,I),I=I.sibling;return A}function o(I,A){return I=Pr(I,A),I.index=0,I.sibling=null,I}function l(I,A,M){return I.index=M,e?(M=I.alternate,M!==null?(M=M.index,M<A?(I.flags|=67108866,A):M):(I.flags|=67108866,A)):(I.flags|=1048576,A)}function m(I){return e&&I.alternate===null&&(I.flags|=67108866),I}function y(I,A,M,ae){return A===null||A.tag!==6?(A=Ll(M,I.mode,ae),A.return=I,A):(A=o(A,M),A.return=I,A)}function _(I,A,M,ae){var Se=M.type;return Se===$?ee(I,A,M.props.children,ae,M.key):A!==null&&(A.elementType===Se||typeof Se=="object"&&Se!==null&&Se.$$typeof===z&&Oa(Se)===A.type)?(A=o(A,M.props),Zn(A,M),A.return=I,A):(A=Zo(M.type,M.key,M.props,null,I.mode,ae),Zn(A,M),A.return=I,A)}function B(I,A,M,ae){return A===null||A.tag!==4||A.stateNode.containerInfo!==M.containerInfo||A.stateNode.implementation!==M.implementation?(A=Il(M,I.mode,ae),A.return=I,A):(A=o(A,M.children||[]),A.return=I,A)}function ee(I,A,M,ae,Se){return A===null||A.tag!==7?(A=za(M,I.mode,ae,Se),A.return=I,A):(A=o(A,M),A.return=I,A)}function oe(I,A,M){if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return A=Ll(""+A,I.mode,M),A.return=I,A;if(typeof A=="object"&&A!==null){switch(A.$$typeof){case W:return M=Zo(A.type,A.key,A.props,null,I.mode,M),Zn(M,A),M.return=I,M;case G:return A=Il(A,I.mode,M),A.return=I,A;case z:return A=Oa(A),oe(I,A,M)}if(ve(A)||ke(A))return A=za(A,I.mode,M,null),A.return=I,A;if(typeof A.then=="function")return oe(I,ni(A),M);if(A.$$typeof===ne)return oe(I,ei(I,A),M);oi(I,A)}return null}function Y(I,A,M,ae){var Se=A!==null?A.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return Se!==null?null:y(I,A,""+M,ae);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case W:return M.key===Se?_(I,A,M,ae):null;case G:return M.key===Se?B(I,A,M,ae):null;case z:return M=Oa(M),Y(I,A,M,ae)}if(ve(M)||ke(M))return Se!==null?null:ee(I,A,M,ae,null);if(typeof M.then=="function")return Y(I,A,ni(M),ae);if(M.$$typeof===ne)return Y(I,A,ei(I,M),ae);oi(I,M)}return null}function V(I,A,M,ae,Se){if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return I=I.get(M)||null,y(A,I,""+ae,Se);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case W:return I=I.get(ae.key===null?M:ae.key)||null,_(A,I,ae,Se);case G:return I=I.get(ae.key===null?M:ae.key)||null,B(A,I,ae,Se);case z:return ae=Oa(ae),V(I,A,M,ae,Se)}if(ve(ae)||ke(ae))return I=I.get(M)||null,ee(A,I,ae,Se,null);if(typeof ae.then=="function")return V(I,A,M,ni(ae),Se);if(ae.$$typeof===ne)return V(I,A,M,ei(A,ae),Se);oi(A,ae)}return null}function be(I,A,M,ae){for(var Se=null,Ve=null,we=A,Ie=A=0,Be=null;we!==null&&Ie<M.length;Ie++){we.index>Ie?(Be=we,we=null):Be=we.sibling;var Je=Y(I,we,M[Ie],ae);if(Je===null){we===null&&(we=Be);break}e&&we&&Je.alternate===null&&t(I,we),A=l(Je,A,Ie),Ve===null?Se=Je:Ve.sibling=Je,Ve=Je,we=Be}if(Ie===M.length)return a(I,we),Ue&&Or(I,Ie),Se;if(we===null){for(;Ie<M.length;Ie++)we=oe(I,M[Ie],ae),we!==null&&(A=l(we,A,Ie),Ve===null?Se=we:Ve.sibling=we,Ve=we);return Ue&&Or(I,Ie),Se}for(we=n(we);Ie<M.length;Ie++)Be=V(we,I,Ie,M[Ie],ae),Be!==null&&(e&&Be.alternate!==null&&we.delete(Be.key===null?Ie:Be.key),A=l(Be,A,Ie),Ve===null?Se=Be:Ve.sibling=Be,Ve=Be);return e&&we.forEach(function(ya){return t(I,ya)}),Ue&&Or(I,Ie),Se}function ze(I,A,M,ae){if(M==null)throw Error(c(151));for(var Se=null,Ve=null,we=A,Ie=A=0,Be=null,Je=M.next();we!==null&&!Je.done;Ie++,Je=M.next()){we.index>Ie?(Be=we,we=null):Be=we.sibling;var ya=Y(I,we,Je.value,ae);if(ya===null){we===null&&(we=Be);break}e&&we&&ya.alternate===null&&t(I,we),A=l(ya,A,Ie),Ve===null?Se=ya:Ve.sibling=ya,Ve=ya,we=Be}if(Je.done)return a(I,we),Ue&&Or(I,Ie),Se;if(we===null){for(;!Je.done;Ie++,Je=M.next())Je=oe(I,Je.value,ae),Je!==null&&(A=l(Je,A,Ie),Ve===null?Se=Je:Ve.sibling=Je,Ve=Je);return Ue&&Or(I,Ie),Se}for(we=n(we);!Je.done;Ie++,Je=M.next())Je=V(we,I,Ie,Je.value,ae),Je!==null&&(e&&Je.alternate!==null&&we.delete(Je.key===null?Ie:Je.key),A=l(Je,A,Ie),Ve===null?Se=Je:Ve.sibling=Je,Ve=Je);return e&&we.forEach(function(U0){return t(I,U0)}),Ue&&Or(I,Ie),Se}function nt(I,A,M,ae){if(typeof M=="object"&&M!==null&&M.type===$&&M.key===null&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case W:e:{for(var Se=M.key;A!==null;){if(A.key===Se){if(Se=M.type,Se===$){if(A.tag===7){a(I,A.sibling),ae=o(A,M.props.children),ae.return=I,I=ae;break e}}else if(A.elementType===Se||typeof Se=="object"&&Se!==null&&Se.$$typeof===z&&Oa(Se)===A.type){a(I,A.sibling),ae=o(A,M.props),Zn(ae,M),ae.return=I,I=ae;break e}a(I,A);break}else t(I,A);A=A.sibling}M.type===$?(ae=za(M.props.children,I.mode,ae,M.key),ae.return=I,I=ae):(ae=Zo(M.type,M.key,M.props,null,I.mode,ae),Zn(ae,M),ae.return=I,I=ae)}return m(I);case G:e:{for(Se=M.key;A!==null;){if(A.key===Se)if(A.tag===4&&A.stateNode.containerInfo===M.containerInfo&&A.stateNode.implementation===M.implementation){a(I,A.sibling),ae=o(A,M.children||[]),ae.return=I,I=ae;break e}else{a(I,A);break}else t(I,A);A=A.sibling}ae=Il(M,I.mode,ae),ae.return=I,I=ae}return m(I);case z:return M=Oa(M),nt(I,A,M,ae)}if(ve(M))return be(I,A,M,ae);if(ke(M)){if(Se=ke(M),typeof Se!="function")throw Error(c(150));return M=Se.call(M),ze(I,A,M,ae)}if(typeof M.then=="function")return nt(I,A,ni(M),ae);if(M.$$typeof===ne)return nt(I,A,ei(I,M),ae);oi(I,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,A!==null&&A.tag===6?(a(I,A.sibling),ae=o(A,M),ae.return=I,I=ae):(a(I,A),ae=Ll(M,I.mode,ae),ae.return=I,I=ae),m(I)):a(I,A)}return function(I,A,M,ae){try{Xn=0;var Se=nt(I,A,M,ae);return sn=null,Se}catch(we){if(we===ln||we===ri)throw we;var Ve=Jt(29,we,null,I.mode);return Ve.lanes=ae,Ve.return=I,Ve}}}var Ra=uu(!0),pu=uu(!1),ra=!1;function Jl(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Kl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function aa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function na(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(Xe&2)!==0){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,t=Xo(e),Kd(e,null,a),t}return Ko(e,n,t,a),Xo(e)}function Qn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ad(e,a)}}function Xl(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var o=null,l=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};l===null?o=l=m:l=l.next=m,a=a.next}while(a!==null);l===null?o=l=t:l=l.next=t}else o=l=t;a={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:l,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var Zl=!1;function Gn(){if(Zl){var e=on;if(e!==null)throw e}}function eo(e,t,a,n){Zl=!1;var o=e.updateQueue;ra=!1;var l=o.firstBaseUpdate,m=o.lastBaseUpdate,y=o.shared.pending;if(y!==null){o.shared.pending=null;var _=y,B=_.next;_.next=null,m===null?l=B:m.next=B,m=_;var ee=e.alternate;ee!==null&&(ee=ee.updateQueue,y=ee.lastBaseUpdate,y!==m&&(y===null?ee.firstBaseUpdate=B:y.next=B,ee.lastBaseUpdate=_))}if(l!==null){var oe=o.baseState;m=0,ee=B=_=null,y=l;do{var Y=y.lane&-536870913,V=Y!==y.lane;if(V?(Me&Y)===Y:(n&Y)===Y){Y!==0&&Y===nn&&(Zl=!0),ee!==null&&(ee=ee.next={lane:0,tag:y.tag,payload:y.payload,callback:null,next:null});e:{var be=e,ze=y;Y=t;var nt=a;switch(ze.tag){case 1:if(be=ze.payload,typeof be=="function"){oe=be.call(nt,oe,Y);break e}oe=be;break e;case 3:be.flags=be.flags&-65537|128;case 0:if(be=ze.payload,Y=typeof be=="function"?be.call(nt,oe,Y):be,Y==null)break e;oe=k({},oe,Y);break e;case 2:ra=!0}}Y=y.callback,Y!==null&&(e.flags|=64,V&&(e.flags|=8192),V=o.callbacks,V===null?o.callbacks=[Y]:V.push(Y))}else V={lane:Y,tag:y.tag,payload:y.payload,callback:y.callback,next:null},ee===null?(B=ee=V,_=oe):ee=ee.next=V,m|=Y;if(y=y.next,y===null){if(y=o.shared.pending,y===null)break;V=y,y=V.next,V.next=null,o.lastBaseUpdate=V,o.shared.pending=null}}while(!0);ee===null&&(_=oe),o.baseState=_,o.firstBaseUpdate=B,o.lastBaseUpdate=ee,l===null&&(o.shared.lanes=0),ca|=m,e.lanes=m,e.memoizedState=oe}}function mu(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function fu(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)mu(a[e],t)}var cn=j(null),ii=j(0);function gu(e,t){e=Hr,re(ii,e),re(cn,t),Hr=e|t.baseLanes}function Ql(){re(ii,Hr),re(cn,cn.current)}function Gl(){Hr=ii.current,O(cn),O(ii)}var Kt=j(null),br=null;function oa(e){var t=e.alternate;re(ft,ft.current&1),re(Kt,e),br===null&&(t===null||cn.current!==null||t.memoizedState!==null)&&(br=e)}function es(e){re(ft,ft.current),re(Kt,e),br===null&&(br=e)}function hu(e){e.tag===22?(re(ft,ft.current),re(Kt,e),br===null&&(br=e)):ia()}function ia(){re(ft,ft.current),re(Kt,Kt.current)}function Xt(e){O(Kt),br===e&&(br=null),O(ft)}var ft=j(0);function li(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ic(a)||lc(a)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Lr=0,Re=null,rt=null,xt=null,si=!1,dn=!1,La=!1,ci=0,to=0,un=null,Rh=0;function ut(){throw Error(c(321))}function ts(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Vt(e[a],t[a]))return!1;return!0}function rs(e,t,a,n,o,l){return Lr=l,Re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,U.H=e===null||e.memoizedState===null?Gu:bs,La=!1,l=a(n,o),La=!1,dn&&(l=xu(t,a,n,o)),bu(e),l}function bu(e){U.H=no;var t=rt!==null&&rt.next!==null;if(Lr=0,xt=rt=Re=null,si=!1,to=0,un=null,t)throw Error(c(300));e===null||yt||(e=e.dependencies,e!==null&&Go(e)&&(yt=!0))}function xu(e,t,a,n){Re=e;var o=0;do{if(dn&&(un=null),to=0,dn=!1,25<=o)throw Error(c(301));if(o+=1,xt=rt=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}U.H=ep,l=t(a,n)}while(dn);return l}function Lh(){var e=U.H,t=e.useState()[0];return t=typeof t.then=="function"?ro(t):t,e=e.useState()[0],(rt!==null?rt.memoizedState:null)!==e&&(Re.flags|=1024),t}function as(){var e=ci!==0;return ci=0,e}function ns(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function os(e){if(si){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}si=!1}Lr=0,xt=rt=Re=null,dn=!1,to=ci=0,un=null}function Lt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xt===null?Re.memoizedState=xt=e:xt=xt.next=e,xt}function gt(){if(rt===null){var e=Re.alternate;e=e!==null?e.memoizedState:null}else e=rt.next;var t=xt===null?Re.memoizedState:xt.next;if(t!==null)xt=t,rt=e;else{if(e===null)throw Re.alternate===null?Error(c(467)):Error(c(310));rt=e,e={memoizedState:rt.memoizedState,baseState:rt.baseState,baseQueue:rt.baseQueue,queue:rt.queue,next:null},xt===null?Re.memoizedState=xt=e:xt=xt.next=e}return xt}function di(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ro(e){var t=to;return to+=1,un===null&&(un=[]),e=su(un,e,t),t=Re,(xt===null?t.memoizedState:xt.next)===null&&(t=t.alternate,U.H=t===null||t.memoizedState===null?Gu:bs),e}function ui(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ro(e);if(e.$$typeof===ne)return Et(e)}throw Error(c(438,String(e)))}function is(e){var t=null,a=Re.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=Re.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(o){return o.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=di(),Re.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=me;return t.index++,a}function Ir(e,t){return typeof t=="function"?t(e):t}function pi(e){var t=gt();return ls(t,rt,e)}function ls(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var o=e.baseQueue,l=n.pending;if(l!==null){if(o!==null){var m=o.next;o.next=l.next,l.next=m}t.baseQueue=o=l,n.pending=null}if(l=e.baseState,o===null)e.memoizedState=l;else{t=o.next;var y=m=null,_=null,B=t,ee=!1;do{var oe=B.lane&-536870913;if(oe!==B.lane?(Me&oe)===oe:(Lr&oe)===oe){var Y=B.revertLane;if(Y===0)_!==null&&(_=_.next={lane:0,revertLane:0,gesture:null,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null}),oe===nn&&(ee=!0);else if((Lr&Y)===Y){B=B.next,Y===nn&&(ee=!0);continue}else oe={lane:0,revertLane:B.revertLane,gesture:null,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(y=_=oe,m=l):_=_.next=oe,Re.lanes|=Y,ca|=Y;oe=B.action,La&&a(l,oe),l=B.hasEagerState?B.eagerState:a(l,oe)}else Y={lane:oe,revertLane:B.revertLane,gesture:B.gesture,action:B.action,hasEagerState:B.hasEagerState,eagerState:B.eagerState,next:null},_===null?(y=_=Y,m=l):_=_.next=Y,Re.lanes|=oe,ca|=oe;B=B.next}while(B!==null&&B!==t);if(_===null?m=l:_.next=y,!Vt(l,e.memoizedState)&&(yt=!0,ee&&(a=on,a!==null)))throw a;e.memoizedState=l,e.baseState=m,e.baseQueue=_,n.lastRenderedState=l}return o===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function ss(e){var t=gt(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,o=a.pending,l=t.memoizedState;if(o!==null){a.pending=null;var m=o=o.next;do l=e(l,m.action),m=m.next;while(m!==o);Vt(l,t.memoizedState)||(yt=!0),t.memoizedState=l,t.baseQueue===null&&(t.baseState=l),a.lastRenderedState=l}return[l,n]}function yu(e,t,a){var n=Re,o=gt(),l=Ue;if(l){if(a===void 0)throw Error(c(407));a=a()}else a=t();var m=!Vt((rt||o).memoizedState,a);if(m&&(o.memoizedState=a,yt=!0),o=o.queue,us(ju.bind(null,n,o,e),[e]),o.getSnapshot!==t||m||xt!==null&&xt.memoizedState.tag&1){if(n.flags|=2048,pn(9,{destroy:void 0},wu.bind(null,n,o,a,t),null),ot===null)throw Error(c(349));l||(Lr&127)!==0||vu(n,t,a)}return a}function vu(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=Re.updateQueue,t===null?(t=di(),Re.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function wu(e,t,a,n){t.value=a,t.getSnapshot=n,ku(t)&&Su(e)}function ju(e,t,a){return a(function(){ku(t)&&Su(e)})}function ku(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Vt(e,a)}catch{return!0}}function Su(e){var t=Ca(e,2);t!==null&&Ht(t,e,2)}function cs(e){var t=Lt();if(typeof e=="function"){var a=e;if(e=a(),La){Ke(!0);try{a()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ir,lastRenderedState:e},t}function Nu(e,t,a,n){return e.baseState=a,ls(e,rt,typeof n=="function"?n:Ir)}function Ih(e,t,a,n,o){if(gi(e))throw Error(c(485));if(e=t.action,e!==null){var l={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){l.listeners.push(m)}};U.T!==null?a(!0):l.isTransition=!1,n(l),a=t.pending,a===null?(l.next=t.pending=l,Cu(t,l)):(l.next=a.next,t.pending=a.next=l)}}function Cu(e,t){var a=t.action,n=t.payload,o=e.state;if(t.isTransition){var l=U.T,m={};U.T=m;try{var y=a(o,n),_=U.S;_!==null&&_(m,y),zu(e,t,y)}catch(B){ds(e,t,B)}finally{l!==null&&m.types!==null&&(l.types=m.types),U.T=l}}else try{l=a(o,n),zu(e,t,l)}catch(B){ds(e,t,B)}}function zu(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){Eu(e,t,n)},function(n){return ds(e,t,n)}):Eu(e,t,a)}function Eu(e,t,a){t.status="fulfilled",t.value=a,Tu(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,Cu(e,a)))}function ds(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,Tu(t),t=t.next;while(t!==n)}e.action=null}function Tu(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function _u(e,t){return t}function Pu(e,t){if(Ue){var a=ot.formState;if(a!==null){e:{var n=Re;if(Ue){if(it){t:{for(var o=it,l=lr;o.nodeType!==8;){if(!l){o=null;break t}if(o=sr(o.nextSibling),o===null){o=null;break t}}l=o.data,o=l==="F!"||l==="F"?o:null}if(o){it=sr(o.nextSibling),n=o.data==="F!";break e}}ea(n)}n=!1}n&&(t=a[0])}}return a=Lt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:_u,lastRenderedState:t},a.queue=n,a=Xu.bind(null,Re,n),n.dispatch=a,n=cs(!1),l=hs.bind(null,Re,!1,n.queue),n=Lt(),o={state:t,dispatch:null,action:e,pending:null},n.queue=o,a=Ih.bind(null,Re,o,l,a),o.dispatch=a,n.memoizedState=e,[t,a,!1]}function Ou(e){var t=gt();return Au(t,rt,e)}function Au(e,t,a){if(t=ls(e,t,_u)[0],e=pi(Ir)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=ro(t)}catch(m){throw m===ln?ri:m}else n=t;t=gt();var o=t.queue,l=o.dispatch;return a!==t.memoizedState&&(Re.flags|=2048,pn(9,{destroy:void 0},Fh.bind(null,o,a),null)),[n,l,e]}function Fh(e,t){e.action=t}function Ru(e){var t=gt(),a=rt;if(a!==null)return Au(t,a,e);gt(),t=t.memoizedState,a=gt();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function pn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=Re.updateQueue,t===null&&(t=di(),Re.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function Lu(){return gt().memoizedState}function mi(e,t,a,n){var o=Lt();Re.flags|=e,o.memoizedState=pn(1|t,{destroy:void 0},a,n===void 0?null:n)}function fi(e,t,a,n){var o=gt();n=n===void 0?null:n;var l=o.memoizedState.inst;rt!==null&&n!==null&&ts(n,rt.memoizedState.deps)?o.memoizedState=pn(t,l,a,n):(Re.flags|=e,o.memoizedState=pn(1|t,l,a,n))}function Iu(e,t){mi(8390656,8,e,t)}function us(e,t){fi(2048,8,e,t)}function Dh(e){Re.flags|=4;var t=Re.updateQueue;if(t===null)t=di(),Re.updateQueue=t,t.events=[e];else{var a=t.events;a===null?t.events=[e]:a.push(e)}}function Fu(e){var t=gt().memoizedState;return Dh({ref:t,nextImpl:e}),function(){if((Xe&2)!==0)throw Error(c(440));return t.impl.apply(void 0,arguments)}}function Du(e,t){return fi(4,2,e,t)}function Wu(e,t){return fi(4,4,e,t)}function $u(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Mu(e,t,a){a=a!=null?a.concat([e]):null,fi(4,4,$u.bind(null,t,e),a)}function ps(){}function Bu(e,t){var a=gt();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&ts(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function Hu(e,t){var a=gt();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&ts(t,n[1]))return n[0];if(n=e(),La){Ke(!0);try{e()}finally{Ke(!1)}}return a.memoizedState=[n,t],n}function ms(e,t,a){return a===void 0||(Lr&1073741824)!==0&&(Me&261930)===0?e.memoizedState=t:(e.memoizedState=a,e=Up(),Re.lanes|=e,ca|=e,a)}function Uu(e,t,a,n){return Vt(a,t)?a:cn.current!==null?(e=ms(e,a,n),Vt(e,t)||(yt=!0),e):(Lr&42)===0||(Lr&1073741824)!==0&&(Me&261930)===0?(yt=!0,e.memoizedState=a):(e=Up(),Re.lanes|=e,ca|=e,t)}function qu(e,t,a,n,o){var l=ce.p;ce.p=l!==0&&8>l?l:8;var m=U.T,y={};U.T=y,hs(e,!1,t,a);try{var _=o(),B=U.S;if(B!==null&&B(y,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var ee=Ah(_,n);ao(e,t,ee,Gt(e))}else ao(e,t,n,Gt(e))}catch(oe){ao(e,t,{then:function(){},status:"rejected",reason:oe},Gt())}finally{ce.p=l,m!==null&&y.types!==null&&(m.types=y.types),U.T=m}}function Wh(){}function fs(e,t,a,n){if(e.tag!==5)throw Error(c(476));var o=Yu(e).queue;qu(e,o,t,pe,a===null?Wh:function(){return Vu(e),a(n)})}function Yu(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:pe,baseState:pe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ir,lastRenderedState:pe},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ir,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Vu(e){var t=Yu(e);t.next===null&&(t=e.alternate.memoizedState),ao(e,t.next.queue,{},Gt())}function gs(){return Et(wo)}function Ju(){return gt().memoizedState}function Ku(){return gt().memoizedState}function $h(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Gt();e=aa(a);var n=na(t,e,a);n!==null&&(Ht(n,t,a),Qn(n,t,a)),t={cache:Ul()},e.payload=t;return}t=t.return}}function Mh(e,t,a){var n=Gt();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gi(e)?Zu(t,a):(a=Al(e,t,a,n),a!==null&&(Ht(a,e,n),Qu(a,t,n)))}function Xu(e,t,a){var n=Gt();ao(e,t,a,n)}function ao(e,t,a,n){var o={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(gi(e))Zu(t,o);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=t.lastRenderedReducer,l!==null))try{var m=t.lastRenderedState,y=l(m,a);if(o.hasEagerState=!0,o.eagerState=y,Vt(y,m))return Ko(e,t,o,0),ot===null&&Jo(),!1}catch{}if(a=Al(e,t,o,n),a!==null)return Ht(a,e,n),Qu(a,t,n),!0}return!1}function hs(e,t,a,n){if(n={lane:2,revertLane:Js(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},gi(e)){if(t)throw Error(c(479))}else t=Al(e,a,n,2),t!==null&&Ht(t,e,2)}function gi(e){var t=e.alternate;return e===Re||t!==null&&t===Re}function Zu(e,t){dn=si=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Qu(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,ad(e,a)}}var no={readContext:Et,use:ui,useCallback:ut,useContext:ut,useEffect:ut,useImperativeHandle:ut,useLayoutEffect:ut,useInsertionEffect:ut,useMemo:ut,useReducer:ut,useRef:ut,useState:ut,useDebugValue:ut,useDeferredValue:ut,useTransition:ut,useSyncExternalStore:ut,useId:ut,useHostTransitionStatus:ut,useFormState:ut,useActionState:ut,useOptimistic:ut,useMemoCache:ut,useCacheRefresh:ut};no.useEffectEvent=ut;var Gu={readContext:Et,use:ui,useCallback:function(e,t){return Lt().memoizedState=[e,t===void 0?null:t],e},useContext:Et,useEffect:Iu,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,mi(4194308,4,$u.bind(null,t,e),a)},useLayoutEffect:function(e,t){return mi(4194308,4,e,t)},useInsertionEffect:function(e,t){mi(4,2,e,t)},useMemo:function(e,t){var a=Lt();t=t===void 0?null:t;var n=e();if(La){Ke(!0);try{e()}finally{Ke(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Lt();if(a!==void 0){var o=a(t);if(La){Ke(!0);try{a(t)}finally{Ke(!1)}}}else o=t;return n.memoizedState=n.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},n.queue=e,e=e.dispatch=Mh.bind(null,Re,e),[n.memoizedState,e]},useRef:function(e){var t=Lt();return e={current:e},t.memoizedState=e},useState:function(e){e=cs(e);var t=e.queue,a=Xu.bind(null,Re,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:ps,useDeferredValue:function(e,t){var a=Lt();return ms(a,e,t)},useTransition:function(){var e=cs(!1);return e=qu.bind(null,Re,e.queue,!0,!1),Lt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=Re,o=Lt();if(Ue){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),ot===null)throw Error(c(349));(Me&127)!==0||vu(n,t,a)}o.memoizedState=a;var l={value:a,getSnapshot:t};return o.queue=l,Iu(ju.bind(null,n,l,e),[e]),n.flags|=2048,pn(9,{destroy:void 0},wu.bind(null,n,l,a,t),null),a},useId:function(){var e=Lt(),t=ot.identifierPrefix;if(Ue){var a=Sr,n=kr;a=(n&~(1<<32-xe(n)-1)).toString(32)+a,t="_"+t+"R_"+a,a=ci++,0<a&&(t+="H"+a.toString(32)),t+="_"}else a=Rh++,t="_"+t+"r_"+a.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:gs,useFormState:Pu,useActionState:Pu,useOptimistic:function(e){var t=Lt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=hs.bind(null,Re,!0,a),a.dispatch=t,[e,t]},useMemoCache:is,useCacheRefresh:function(){return Lt().memoizedState=$h.bind(null,Re)},useEffectEvent:function(e){var t=Lt(),a={impl:e};return t.memoizedState=a,function(){if((Xe&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}},bs={readContext:Et,use:ui,useCallback:Bu,useContext:Et,useEffect:us,useImperativeHandle:Mu,useInsertionEffect:Du,useLayoutEffect:Wu,useMemo:Hu,useReducer:pi,useRef:Lu,useState:function(){return pi(Ir)},useDebugValue:ps,useDeferredValue:function(e,t){var a=gt();return Uu(a,rt.memoizedState,e,t)},useTransition:function(){var e=pi(Ir)[0],t=gt().memoizedState;return[typeof e=="boolean"?e:ro(e),t]},useSyncExternalStore:yu,useId:Ju,useHostTransitionStatus:gs,useFormState:Ou,useActionState:Ou,useOptimistic:function(e,t){var a=gt();return Nu(a,rt,e,t)},useMemoCache:is,useCacheRefresh:Ku};bs.useEffectEvent=Fu;var ep={readContext:Et,use:ui,useCallback:Bu,useContext:Et,useEffect:us,useImperativeHandle:Mu,useInsertionEffect:Du,useLayoutEffect:Wu,useMemo:Hu,useReducer:ss,useRef:Lu,useState:function(){return ss(Ir)},useDebugValue:ps,useDeferredValue:function(e,t){var a=gt();return rt===null?ms(a,e,t):Uu(a,rt.memoizedState,e,t)},useTransition:function(){var e=ss(Ir)[0],t=gt().memoizedState;return[typeof e=="boolean"?e:ro(e),t]},useSyncExternalStore:yu,useId:Ju,useHostTransitionStatus:gs,useFormState:Ru,useActionState:Ru,useOptimistic:function(e,t){var a=gt();return rt!==null?Nu(a,rt,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:is,useCacheRefresh:Ku};ep.useEffectEvent=Fu;function xs(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:k({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ys={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Gt(),o=aa(n);o.payload=t,a!=null&&(o.callback=a),t=na(e,o,n),t!==null&&(Ht(t,e,n),Qn(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Gt(),o=aa(n);o.tag=1,o.payload=t,a!=null&&(o.callback=a),t=na(e,o,n),t!==null&&(Ht(t,e,n),Qn(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Gt(),n=aa(a);n.tag=2,t!=null&&(n.callback=t),t=na(e,n,a),t!==null&&(Ht(t,e,a),Qn(t,e,a))}};function tp(e,t,a,n,o,l,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,l,m):t.prototype&&t.prototype.isPureReactComponent?!Un(a,n)||!Un(o,l):!0}function rp(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&ys.enqueueReplaceState(t,t.state,null)}function Ia(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=k({},a));for(var o in e)a[o]===void 0&&(a[o]=e[o])}return a}function ap(e){Vo(e)}function np(e){console.error(e)}function op(e){Vo(e)}function hi(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function ip(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function vs(e,t,a){return a=aa(a),a.tag=3,a.payload={element:null},a.callback=function(){hi(e,t)},a}function lp(e){return e=aa(e),e.tag=3,e}function sp(e,t,a,n){var o=a.type.getDerivedStateFromError;if(typeof o=="function"){var l=n.value;e.payload=function(){return o(l)},e.callback=function(){ip(t,a,n)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(e.callback=function(){ip(t,a,n),typeof o!="function"&&(da===null?da=new Set([this]):da.add(this));var y=n.stack;this.componentDidCatch(n.value,{componentStack:y!==null?y:""})})}function Bh(e,t,a,n,o){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&an(t,a,o,!0),a=Kt.current,a!==null){switch(a.tag){case 31:case 13:return br===null?Ei():a.alternate===null&&pt===0&&(pt=3),a.flags&=-257,a.flags|=65536,a.lanes=o,n===ai?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),qs(e,n,o)),!1;case 22:return a.flags|=65536,n===ai?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),qs(e,n,o)),!1}throw Error(c(435,a.tag))}return qs(e,n,o),Ei(),!1}if(Ue)return t=Kt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=o,n!==Wl&&(e=Error(c(422),{cause:n}),Vn(nr(e,a)))):(n!==Wl&&(t=Error(c(423),{cause:n}),Vn(nr(t,a))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,n=nr(n,a),o=vs(e.stateNode,n,o),Xl(e,o),pt!==4&&(pt=2)),!1;var l=Error(c(520),{cause:n});if(l=nr(l,a),mo===null?mo=[l]:mo.push(l),pt!==4&&(pt=2),t===null)return!0;n=nr(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=o&-o,a.lanes|=e,e=vs(a.stateNode,n,e),Xl(a,e),!1;case 1:if(t=a.type,l=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(da===null||!da.has(l))))return a.flags|=65536,o&=-o,a.lanes|=o,o=lp(o),sp(o,e,a,n),Xl(a,o),!1}a=a.return}while(a!==null);return!1}var ws=Error(c(461)),yt=!1;function Tt(e,t,a,n){t.child=e===null?pu(t,null,a,n):Ra(t,e.child,a,n)}function cp(e,t,a,n,o){a=a.render;var l=t.ref;if("ref"in n){var m={};for(var y in n)y!=="ref"&&(m[y]=n[y])}else m=n;return _a(t),n=rs(e,t,a,m,l,o),y=as(),e!==null&&!yt?(ns(e,t,o),Fr(e,t,o)):(Ue&&y&&Fl(t),t.flags|=1,Tt(e,t,n,o),t.child)}function dp(e,t,a,n,o){if(e===null){var l=a.type;return typeof l=="function"&&!Rl(l)&&l.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=l,up(e,t,l,n,o)):(e=Zo(a.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(l=e.child,!Ts(e,o)){var m=l.memoizedProps;if(a=a.compare,a=a!==null?a:Un,a(m,n)&&e.ref===t.ref)return Fr(e,t,o)}return t.flags|=1,e=Pr(l,n),e.ref=t.ref,e.return=t,t.child=e}function up(e,t,a,n,o){if(e!==null){var l=e.memoizedProps;if(Un(l,n)&&e.ref===t.ref)if(yt=!1,t.pendingProps=n=l,Ts(e,o))(e.flags&131072)!==0&&(yt=!0);else return t.lanes=e.lanes,Fr(e,t,o)}return js(e,t,a,n,o)}function pp(e,t,a,n){var o=n.children,l=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(l=l!==null?l.baseLanes|a:a,e!==null){for(n=t.child=e.child,o=0;n!==null;)o=o|n.lanes|n.childLanes,n=n.sibling;n=o&~l}else n=0,t.child=null;return mp(e,t,l,a,n)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ti(t,l!==null?l.cachePool:null),l!==null?gu(t,l):Ql(),hu(t);else return n=t.lanes=536870912,mp(e,t,l!==null?l.baseLanes|a:a,a,n)}else l!==null?(ti(t,l.cachePool),gu(t,l),ia(),t.memoizedState=null):(e!==null&&ti(t,null),Ql(),ia());return Tt(e,t,o,a),t.child}function oo(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function mp(e,t,a,n,o){var l=Yl();return l=l===null?null:{parent:bt._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&ti(t,null),Ql(),hu(t),e!==null&&an(e,t,n,!0),t.childLanes=o,null}function bi(e,t){return t=yi({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function fp(e,t,a){return Ra(t,e.child,null,a),e=bi(t,t.pendingProps),e.flags|=2,Xt(t),t.memoizedState=null,e}function Hh(e,t,a){var n=t.pendingProps,o=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ue){if(n.mode==="hidden")return e=bi(t,n),t.lanes=536870912,oo(null,e);if(es(t),(e=it)?(e=Cm(e,lr),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qr!==null?{id:kr,overflow:Sr}:null,retryLane:536870912,hydrationErrors:null},a=Zd(e),a.return=t,t.child=a,zt=t,it=null)):e=null,e===null)throw ea(t);return t.lanes=536870912,null}return bi(t,n)}var l=e.memoizedState;if(l!==null){var m=l.dehydrated;if(es(t),o)if(t.flags&256)t.flags&=-257,t=fp(e,t,a);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(c(558));else if(yt||an(e,t,a,!1),o=(a&e.childLanes)!==0,yt||o){if(n=ot,n!==null&&(m=nd(n,a),m!==0&&m!==l.retryLane))throw l.retryLane=m,Ca(e,m),Ht(n,e,m),ws;Ei(),t=fp(e,t,a)}else e=l.treeContext,it=sr(m.nextSibling),zt=t,Ue=!0,Gr=null,lr=!1,e!==null&&eu(t,e),t=bi(t,n),t.flags|=4096;return t}return e=Pr(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function xi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function js(e,t,a,n,o){return _a(t),a=rs(e,t,a,n,void 0,o),n=as(),e!==null&&!yt?(ns(e,t,o),Fr(e,t,o)):(Ue&&n&&Fl(t),t.flags|=1,Tt(e,t,a,o),t.child)}function gp(e,t,a,n,o,l){return _a(t),t.updateQueue=null,a=xu(t,n,a,o),bu(e),n=as(),e!==null&&!yt?(ns(e,t,l),Fr(e,t,l)):(Ue&&n&&Fl(t),t.flags|=1,Tt(e,t,a,l),t.child)}function hp(e,t,a,n,o){if(_a(t),t.stateNode===null){var l=Ga,m=a.contextType;typeof m=="object"&&m!==null&&(l=Et(m)),l=new a(n,l),t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=ys,t.stateNode=l,l._reactInternals=t,l=t.stateNode,l.props=n,l.state=t.memoizedState,l.refs={},Jl(t),m=a.contextType,l.context=typeof m=="object"&&m!==null?Et(m):Ga,l.state=t.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(xs(t,a,m,n),l.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(m=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),m!==l.state&&ys.enqueueReplaceState(l,l.state,null),eo(t,n,l,o),Gn(),l.state=t.memoizedState),typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){l=t.stateNode;var y=t.memoizedProps,_=Ia(a,y);l.props=_;var B=l.context,ee=a.contextType;m=Ga,typeof ee=="object"&&ee!==null&&(m=Et(ee));var oe=a.getDerivedStateFromProps;ee=typeof oe=="function"||typeof l.getSnapshotBeforeUpdate=="function",y=t.pendingProps!==y,ee||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(y||B!==m)&&rp(t,l,n,m),ra=!1;var Y=t.memoizedState;l.state=Y,eo(t,n,l,o),Gn(),B=t.memoizedState,y||Y!==B||ra?(typeof oe=="function"&&(xs(t,a,oe,n),B=t.memoizedState),(_=ra||tp(t,a,_,n,Y,B,m))?(ee||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=B),l.props=n,l.state=B,l.context=m,n=_):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,Kl(e,t),m=t.memoizedProps,ee=Ia(a,m),l.props=ee,oe=t.pendingProps,Y=l.context,B=a.contextType,_=Ga,typeof B=="object"&&B!==null&&(_=Et(B)),y=a.getDerivedStateFromProps,(B=typeof y=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(m!==oe||Y!==_)&&rp(t,l,n,_),ra=!1,Y=t.memoizedState,l.state=Y,eo(t,n,l,o),Gn();var V=t.memoizedState;m!==oe||Y!==V||ra||e!==null&&e.dependencies!==null&&Go(e.dependencies)?(typeof y=="function"&&(xs(t,a,y,n),V=t.memoizedState),(ee=ra||tp(t,a,ee,n,Y,V,_)||e!==null&&e.dependencies!==null&&Go(e.dependencies))?(B||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,V,_),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,V,_)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||m===e.memoizedProps&&Y===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&Y===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=V),l.props=n,l.state=V,l.context=_,n=ee):(typeof l.componentDidUpdate!="function"||m===e.memoizedProps&&Y===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&Y===e.memoizedState||(t.flags|=1024),n=!1)}return l=n,xi(e,t),n=(t.flags&128)!==0,l||n?(l=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:l.render(),t.flags|=1,e!==null&&n?(t.child=Ra(t,e.child,null,o),t.child=Ra(t,null,a,o)):Tt(e,t,a,o),t.memoizedState=l.state,e=t.child):e=Fr(e,t,o),e}function bp(e,t,a,n){return Ea(),t.flags|=256,Tt(e,t,a,n),t.child}var ks={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ss(e){return{baseLanes:e,cachePool:iu()}}function Ns(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Qt),e}function xp(e,t,a){var n=t.pendingProps,o=!1,l=(t.flags&128)!==0,m;if((m=l)||(m=e!==null&&e.memoizedState===null?!1:(ft.current&2)!==0),m&&(o=!0,t.flags&=-129),m=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ue){if(o?oa(t):ia(),(e=it)?(e=Cm(e,lr),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qr!==null?{id:kr,overflow:Sr}:null,retryLane:536870912,hydrationErrors:null},a=Zd(e),a.return=t,t.child=a,zt=t,it=null)):e=null,e===null)throw ea(t);return lc(e)?t.lanes=32:t.lanes=536870912,null}var y=n.children;return n=n.fallback,o?(ia(),o=t.mode,y=yi({mode:"hidden",children:y},o),n=za(n,o,a,null),y.return=t,n.return=t,y.sibling=n,t.child=y,n=t.child,n.memoizedState=Ss(a),n.childLanes=Ns(e,m,a),t.memoizedState=ks,oo(null,n)):(oa(t),Cs(t,y))}var _=e.memoizedState;if(_!==null&&(y=_.dehydrated,y!==null)){if(l)t.flags&256?(oa(t),t.flags&=-257,t=zs(e,t,a)):t.memoizedState!==null?(ia(),t.child=e.child,t.flags|=128,t=null):(ia(),y=n.fallback,o=t.mode,n=yi({mode:"visible",children:n.children},o),y=za(y,o,a,null),y.flags|=2,n.return=t,y.return=t,n.sibling=y,t.child=n,Ra(t,e.child,null,a),n=t.child,n.memoizedState=Ss(a),n.childLanes=Ns(e,m,a),t.memoizedState=ks,t=oo(null,n));else if(oa(t),lc(y)){if(m=y.nextSibling&&y.nextSibling.dataset,m)var B=m.dgst;m=B,n=Error(c(419)),n.stack="",n.digest=m,Vn({value:n,source:null,stack:null}),t=zs(e,t,a)}else if(yt||an(e,t,a,!1),m=(a&e.childLanes)!==0,yt||m){if(m=ot,m!==null&&(n=nd(m,a),n!==0&&n!==_.retryLane))throw _.retryLane=n,Ca(e,n),Ht(m,e,n),ws;ic(y)||Ei(),t=zs(e,t,a)}else ic(y)?(t.flags|=192,t.child=e.child,t=null):(e=_.treeContext,it=sr(y.nextSibling),zt=t,Ue=!0,Gr=null,lr=!1,e!==null&&eu(t,e),t=Cs(t,n.children),t.flags|=4096);return t}return o?(ia(),y=n.fallback,o=t.mode,_=e.child,B=_.sibling,n=Pr(_,{mode:"hidden",children:n.children}),n.subtreeFlags=_.subtreeFlags&65011712,B!==null?y=Pr(B,y):(y=za(y,o,a,null),y.flags|=2),y.return=t,n.return=t,n.sibling=y,t.child=n,oo(null,n),n=t.child,y=e.child.memoizedState,y===null?y=Ss(a):(o=y.cachePool,o!==null?(_=bt._currentValue,o=o.parent!==_?{parent:_,pool:_}:o):o=iu(),y={baseLanes:y.baseLanes|a,cachePool:o}),n.memoizedState=y,n.childLanes=Ns(e,m,a),t.memoizedState=ks,oo(e.child,n)):(oa(t),a=e.child,e=a.sibling,a=Pr(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(m=t.deletions,m===null?(t.deletions=[e],t.flags|=16):m.push(e)),t.child=a,t.memoizedState=null,a)}function Cs(e,t){return t=yi({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function yi(e,t){return e=Jt(22,e,null,t),e.lanes=0,e}function zs(e,t,a){return Ra(t,e.child,null,a),e=Cs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function yp(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Bl(e.return,t,a)}function Es(e,t,a,n,o,l){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:o,treeForkCount:l}:(m.isBackwards=t,m.rendering=null,m.renderingStartTime=0,m.last=n,m.tail=a,m.tailMode=o,m.treeForkCount=l)}function vp(e,t,a){var n=t.pendingProps,o=n.revealOrder,l=n.tail;n=n.children;var m=ft.current,y=(m&2)!==0;if(y?(m=m&1|2,t.flags|=128):m&=1,re(ft,m),Tt(e,t,n,a),n=Ue?Yn:0,!y&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&yp(e,a,t);else if(e.tag===19)yp(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"forwards":for(a=t.child,o=null;a!==null;)e=a.alternate,e!==null&&li(e)===null&&(o=a),a=a.sibling;a=o,a===null?(o=t.child,t.child=null):(o=a.sibling,a.sibling=null),Es(t,!1,o,a,l,n);break;case"backwards":case"unstable_legacy-backwards":for(a=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&li(e)===null){t.child=o;break}e=o.sibling,o.sibling=a,a=o,o=e}Es(t,!0,a,null,l,n);break;case"together":Es(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Fr(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),ca|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(an(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=Pr(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Pr(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function Ts(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Go(e)))}function Uh(e,t,a){switch(t.tag){case 3:Ee(t,t.stateNode.containerInfo),ta(t,bt,e.memoizedState.cache),Ea();break;case 27:case 5:Ze(t);break;case 4:Ee(t,t.stateNode.containerInfo);break;case 10:ta(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,es(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(oa(t),t.flags|=128,null):(a&t.child.childLanes)!==0?xp(e,t,a):(oa(t),e=Fr(e,t,a),e!==null?e.sibling:null);oa(t);break;case 19:var o=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(an(e,t,a,!1),n=(a&t.childLanes)!==0),o){if(n)return vp(e,t,a);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),re(ft,ft.current),n)break;return null;case 22:return t.lanes=0,pp(e,t,a,t.pendingProps);case 24:ta(t,bt,e.memoizedState.cache)}return Fr(e,t,a)}function wp(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)yt=!0;else{if(!Ts(e,a)&&(t.flags&128)===0)return yt=!1,Uh(e,t,a);yt=(e.flags&131072)!==0}else yt=!1,Ue&&(t.flags&1048576)!==0&&Gd(t,Yn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Oa(t.elementType),t.type=e,typeof e=="function")Rl(e)?(n=Ia(e,n),t.tag=1,t=hp(null,t,e,n,a)):(t.tag=0,t=js(null,t,e,n,a));else{if(e!=null){var o=e.$$typeof;if(o===R){t.tag=11,t=cp(null,t,e,n,a);break e}else if(o===L){t.tag=14,t=dp(null,t,e,n,a);break e}}throw t=ye(e)||e,Error(c(306,t,""))}}return t;case 0:return js(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,o=Ia(n,t.pendingProps),hp(e,t,n,o,a);case 3:e:{if(Ee(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var l=t.memoizedState;o=l.element,Kl(e,t),eo(t,n,null,a);var m=t.memoizedState;if(n=m.cache,ta(t,bt,n),n!==l.cache&&Hl(t,[bt],a,!0),Gn(),n=m.element,l.isDehydrated)if(l={element:n,isDehydrated:!1,cache:m.cache},t.updateQueue.baseState=l,t.memoizedState=l,t.flags&256){t=bp(e,t,n,a);break e}else if(n!==o){o=nr(Error(c(424)),t),Vn(o),t=bp(e,t,n,a);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,it=sr(e.firstChild),zt=t,Ue=!0,Gr=null,lr=!0,a=pu(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ea(),n===o){t=Fr(e,t,a);break e}Tt(e,t,n,a)}t=t.child}return t;case 26:return xi(e,t),e===null?(a=Om(t.type,null,t.pendingProps,null))?t.memoizedState=a:Ue||(a=t.type,e=t.pendingProps,n=Li(ge.current).createElement(a),n[Ct]=t,n[Ft]=e,_t(n,a,e),kt(n),t.stateNode=n):t.memoizedState=Om(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ze(t),e===null&&Ue&&(n=t.stateNode=Tm(t.type,t.pendingProps,ge.current),zt=t,lr=!0,o=it,fa(t.type)?(sc=o,it=sr(n.firstChild)):it=o),Tt(e,t,t.pendingProps.children,a),xi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ue&&((o=n=it)&&(n=v0(n,t.type,t.pendingProps,lr),n!==null?(t.stateNode=n,zt=t,it=sr(n.firstChild),lr=!1,o=!0):o=!1),o||ea(t)),Ze(t),o=t.type,l=t.pendingProps,m=e!==null?e.memoizedProps:null,n=l.children,ac(o,l)?n=null:m!==null&&ac(o,m)&&(t.flags|=32),t.memoizedState!==null&&(o=rs(e,t,Lh,null,null,a),wo._currentValue=o),xi(e,t),Tt(e,t,n,a),t.child;case 6:return e===null&&Ue&&((e=a=it)&&(a=w0(a,t.pendingProps,lr),a!==null?(t.stateNode=a,zt=t,it=null,e=!0):e=!1),e||ea(t)),null;case 13:return xp(e,t,a);case 4:return Ee(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Ra(t,null,n,a):Tt(e,t,n,a),t.child;case 11:return cp(e,t,t.type,t.pendingProps,a);case 7:return Tt(e,t,t.pendingProps,a),t.child;case 8:return Tt(e,t,t.pendingProps.children,a),t.child;case 12:return Tt(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,ta(t,t.type,n.value),Tt(e,t,n.children,a),t.child;case 9:return o=t.type._context,n=t.pendingProps.children,_a(t),o=Et(o),n=n(o),t.flags|=1,Tt(e,t,n,a),t.child;case 14:return dp(e,t,t.type,t.pendingProps,a);case 15:return up(e,t,t.type,t.pendingProps,a);case 19:return vp(e,t,a);case 31:return Hh(e,t,a);case 22:return pp(e,t,a,t.pendingProps);case 24:return _a(t),n=Et(bt),e===null?(o=Yl(),o===null&&(o=ot,l=Ul(),o.pooledCache=l,l.refCount++,l!==null&&(o.pooledCacheLanes|=a),o=l),t.memoizedState={parent:n,cache:o},Jl(t),ta(t,bt,o)):((e.lanes&a)!==0&&(Kl(e,t),eo(t,null,null,a),Gn()),o=e.memoizedState,l=t.memoizedState,o.parent!==n?(o={parent:n,cache:n},t.memoizedState=o,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=o),ta(t,bt,n)):(n=l.cache,ta(t,bt,n),n!==o.cache&&Hl(t,[bt],a,!0))),Tt(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function Dr(e){e.flags|=4}function _s(e,t,a,n,o){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(Jp())e.flags|=8192;else throw Aa=ai,Vl}else e.flags&=-16777217}function jp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fm(t))if(Jp())e.flags|=8192;else throw Aa=ai,Vl}function vi(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?td():536870912,e.lanes|=t,hn|=t)}function io(e,t){if(!Ue)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function lt(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags&65011712,n|=o.flags&65011712,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function qh(e,t,a){var n=t.pendingProps;switch(Dl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(t),null;case 1:return lt(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Rr(bt),de(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(rn(t)?Dr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,$l())),lt(t),null;case 26:var o=t.type,l=t.memoizedState;return e===null?(Dr(t),l!==null?(lt(t),jp(t,l)):(lt(t),_s(t,o,null,n,a))):l?l!==e.memoizedState?(Dr(t),lt(t),jp(t,l)):(lt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&Dr(t),lt(t),_s(t,o,e,n,a)),null;case 27:if(qt(t),a=ge.current,o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Dr(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return lt(t),null}e=le.current,rn(t)?tu(t):(e=Tm(o,n,a),t.stateNode=e,Dr(t))}return lt(t),null;case 5:if(qt(t),o=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&Dr(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return lt(t),null}if(l=le.current,rn(t))tu(t);else{var m=Li(ge.current);switch(l){case 1:l=m.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:l=m.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":l=m.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":l=m.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":l=m.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof n.is=="string"?m.createElement("select",{is:n.is}):m.createElement("select"),n.multiple?l.multiple=!0:n.size&&(l.size=n.size);break;default:l=typeof n.is=="string"?m.createElement(o,{is:n.is}):m.createElement(o)}}l[Ct]=t,l[Ft]=n;e:for(m=t.child;m!==null;){if(m.tag===5||m.tag===6)l.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}t.stateNode=l;e:switch(_t(l,o,n),o){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Dr(t)}}return lt(t),_s(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,a),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&Dr(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=ge.current,rn(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,o=zt,o!==null)switch(o.tag){case 27:case 5:n=o.memoizedProps}e[Ct]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||xm(e.nodeValue,a)),e||ea(t,!0)}else e=Li(e).createTextNode(n),e[Ct]=t,t.stateNode=e}return lt(t),null;case 31:if(a=t.memoizedState,e===null||e.memoizedState!==null){if(n=rn(t),a!==null){if(e===null){if(!n)throw Error(c(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[Ct]=t}else Ea(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;lt(t),e=!1}else a=$l(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return t.flags&256?(Xt(t),t):(Xt(t),null);if((t.flags&128)!==0)throw Error(c(558))}return lt(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=rn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!o)throw Error(c(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(c(317));o[Ct]=t}else Ea(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;lt(t),o=!1}else o=$l(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return t.flags&256?(Xt(t),t):(Xt(t),null)}return Xt(t),(t.flags&128)!==0?(t.lanes=a,t):(a=n!==null,e=e!==null&&e.memoizedState!==null,a&&(n=t.child,o=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(o=n.alternate.memoizedState.cachePool.pool),l=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(l=n.memoizedState.cachePool.pool),l!==o&&(n.flags|=2048)),a!==e&&a&&(t.child.flags|=8192),vi(t,t.updateQueue),lt(t),null);case 4:return de(),e===null&&Qs(t.stateNode.containerInfo),lt(t),null;case 10:return Rr(t.type),lt(t),null;case 19:if(O(ft),n=t.memoizedState,n===null)return lt(t),null;if(o=(t.flags&128)!==0,l=n.rendering,l===null)if(o)io(n,!1);else{if(pt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(l=li(e),l!==null){for(t.flags|=128,io(n,!1),e=l.updateQueue,t.updateQueue=e,vi(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Xd(a,e),a=a.sibling;return re(ft,ft.current&1|2),Ue&&Or(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&S()>Ni&&(t.flags|=128,o=!0,io(n,!1),t.lanes=4194304)}else{if(!o)if(e=li(l),e!==null){if(t.flags|=128,o=!0,e=e.updateQueue,t.updateQueue=e,vi(t,e),io(n,!0),n.tail===null&&n.tailMode==="hidden"&&!l.alternate&&!Ue)return lt(t),null}else 2*S()-n.renderingStartTime>Ni&&a!==536870912&&(t.flags|=128,o=!0,io(n,!1),t.lanes=4194304);n.isBackwards?(l.sibling=t.child,t.child=l):(e=n.last,e!==null?e.sibling=l:t.child=l,n.last=l)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=S(),e.sibling=null,a=ft.current,re(ft,o?a&1|2:a&1),Ue&&Or(t,n.treeForkCount),e):(lt(t),null);case 22:case 23:return Xt(t),Gl(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(lt(t),t.subtreeFlags&6&&(t.flags|=8192)):lt(t),a=t.updateQueue,a!==null&&vi(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&O(Pa),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Rr(bt),lt(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function Yh(e,t){switch(Dl(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rr(bt),de(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return qt(t),null;case 31:if(t.memoizedState!==null){if(Xt(t),t.alternate===null)throw Error(c(340));Ea()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Xt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));Ea()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return O(ft),null;case 4:return de(),null;case 10:return Rr(t.type),null;case 22:case 23:return Xt(t),Gl(),e!==null&&O(Pa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Rr(bt),null;case 25:return null;default:return null}}function kp(e,t){switch(Dl(t),t.tag){case 3:Rr(bt),de();break;case 26:case 27:case 5:qt(t);break;case 4:de();break;case 31:t.memoizedState!==null&&Xt(t);break;case 13:Xt(t);break;case 19:O(ft);break;case 10:Rr(t.type);break;case 22:case 23:Xt(t),Gl(),e!==null&&O(Pa);break;case 24:Rr(bt)}}function lo(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var o=n.next;a=o;do{if((a.tag&e)===e){n=void 0;var l=a.create,m=a.inst;n=l(),m.destroy=n}a=a.next}while(a!==o)}}catch(y){tt(t,t.return,y)}}function la(e,t,a){try{var n=t.updateQueue,o=n!==null?n.lastEffect:null;if(o!==null){var l=o.next;n=l;do{if((n.tag&e)===e){var m=n.inst,y=m.destroy;if(y!==void 0){m.destroy=void 0,o=t;var _=a,B=y;try{B()}catch(ee){tt(o,_,ee)}}}n=n.next}while(n!==l)}}catch(ee){tt(t,t.return,ee)}}function Sp(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{fu(t,a)}catch(n){tt(e,e.return,n)}}}function Np(e,t,a){a.props=Ia(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){tt(e,t,n)}}function so(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(o){tt(e,t,o)}}function Nr(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(o){tt(e,t,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(o){tt(e,t,o)}else a.current=null}function Cp(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(o){tt(e,e.return,o)}}function Ps(e,t,a){try{var n=e.stateNode;f0(n,e.type,a,t),n[Ft]=t}catch(o){tt(e,e.return,o)}}function zp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fa(e.type)||e.tag===4}function Os(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||zp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function As(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Tr));else if(n!==4&&(n===27&&fa(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(As(e,t,a),e=e.sibling;e!==null;)As(e,t,a),e=e.sibling}function wi(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&fa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(wi(e,t,a),e=e.sibling;e!==null;)wi(e,t,a),e=e.sibling}function Ep(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,o=t.attributes;o.length;)t.removeAttributeNode(o[0]);_t(t,n,a),t[Ct]=e,t[Ft]=a}catch(l){tt(e,e.return,l)}}var Wr=!1,vt=!1,Rs=!1,Tp=typeof WeakSet=="function"?WeakSet:Set,St=null;function Vh(e,t){if(e=e.containerInfo,tc=Bi,e=Md(e),zl(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var o=n.anchorOffset,l=n.focusNode;n=n.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var m=0,y=-1,_=-1,B=0,ee=0,oe=e,Y=null;t:for(;;){for(var V;oe!==a||o!==0&&oe.nodeType!==3||(y=m+o),oe!==l||n!==0&&oe.nodeType!==3||(_=m+n),oe.nodeType===3&&(m+=oe.nodeValue.length),(V=oe.firstChild)!==null;)Y=oe,oe=V;for(;;){if(oe===e)break t;if(Y===a&&++B===o&&(y=m),Y===l&&++ee===n&&(_=m),(V=oe.nextSibling)!==null)break;oe=Y,Y=oe.parentNode}oe=V}a=y===-1||_===-1?null:{start:y,end:_}}else a=null}a=a||{start:0,end:0}}else a=null;for(rc={focusedElem:e,selectionRange:a},Bi=!1,St=t;St!==null;)if(t=St,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,St=e;else for(;St!==null;){switch(t=St,l=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)o=e[a],o.ref.impl=o.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&l!==null){e=void 0,a=t,o=l.memoizedProps,l=l.memoizedState,n=a.stateNode;try{var be=Ia(a.type,o);e=n.getSnapshotBeforeUpdate(be,l),n.__reactInternalSnapshotBeforeUpdate=e}catch(ze){tt(a,a.return,ze)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)oc(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":oc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,St=e;break}St=t.return}}function _p(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Mr(e,a),n&4&&lo(5,a);break;case 1:if(Mr(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(m){tt(a,a.return,m)}else{var o=Ia(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(o,t,e.__reactInternalSnapshotBeforeUpdate)}catch(m){tt(a,a.return,m)}}n&64&&Sp(a),n&512&&so(a,a.return);break;case 3:if(Mr(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{fu(e,t)}catch(m){tt(a,a.return,m)}}break;case 27:t===null&&n&4&&Ep(a);case 26:case 5:Mr(e,a),t===null&&n&4&&Cp(a),n&512&&so(a,a.return);break;case 12:Mr(e,a);break;case 31:Mr(e,a),n&4&&Ap(e,a);break;case 13:Mr(e,a),n&4&&Rp(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=r0.bind(null,a),j0(e,a))));break;case 22:if(n=a.memoizedState!==null||Wr,!n){t=t!==null&&t.memoizedState!==null||vt,o=Wr;var l=vt;Wr=n,(vt=t)&&!l?Br(e,a,(a.subtreeFlags&8772)!==0):Mr(e,a),Wr=o,vt=l}break;case 30:break;default:Mr(e,a)}}function Pp(e){var t=e.alternate;t!==null&&(e.alternate=null,Pp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&dl(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var st=null,Wt=!1;function $r(e,t,a){for(a=a.child;a!==null;)Op(e,t,a),a=a.sibling}function Op(e,t,a){if(Ne&&typeof Ne.onCommitFiberUnmount=="function")try{Ne.onCommitFiberUnmount(he,a)}catch{}switch(a.tag){case 26:vt||Nr(a,t),$r(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:vt||Nr(a,t);var n=st,o=Wt;fa(a.type)&&(st=a.stateNode,Wt=!1),$r(e,t,a),xo(a.stateNode),st=n,Wt=o;break;case 5:vt||Nr(a,t);case 6:if(n=st,o=Wt,st=null,$r(e,t,a),st=n,Wt=o,st!==null)if(Wt)try{(st.nodeType===9?st.body:st.nodeName==="HTML"?st.ownerDocument.body:st).removeChild(a.stateNode)}catch(l){tt(a,t,l)}else try{st.removeChild(a.stateNode)}catch(l){tt(a,t,l)}break;case 18:st!==null&&(Wt?(e=st,Sm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Sn(e)):Sm(st,a.stateNode));break;case 4:n=st,o=Wt,st=a.stateNode.containerInfo,Wt=!0,$r(e,t,a),st=n,Wt=o;break;case 0:case 11:case 14:case 15:la(2,a,t),vt||la(4,a,t),$r(e,t,a);break;case 1:vt||(Nr(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&Np(a,t,n)),$r(e,t,a);break;case 21:$r(e,t,a);break;case 22:vt=(n=vt)||a.memoizedState!==null,$r(e,t,a),vt=n;break;default:$r(e,t,a)}}function Ap(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Sn(e)}catch(a){tt(t,t.return,a)}}}function Rp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Sn(e)}catch(a){tt(t,t.return,a)}}function Jh(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Tp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Tp),t;default:throw Error(c(435,e.tag))}}function ji(e,t){var a=Jh(e);t.forEach(function(n){if(!a.has(n)){a.add(n);var o=a0.bind(null,e,n);n.then(o,o)}})}function $t(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var o=a[n],l=e,m=t,y=m;e:for(;y!==null;){switch(y.tag){case 27:if(fa(y.type)){st=y.stateNode,Wt=!1;break e}break;case 5:st=y.stateNode,Wt=!1;break e;case 3:case 4:st=y.stateNode.containerInfo,Wt=!0;break e}y=y.return}if(st===null)throw Error(c(160));Op(l,m,o),st=null,Wt=!1,l=o.alternate,l!==null&&(l.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Lp(t,e),t=t.sibling}var xr=null;function Lp(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:$t(t,e),Mt(e),n&4&&(la(3,e,e.return),lo(3,e),la(5,e,e.return));break;case 1:$t(t,e),Mt(e),n&512&&(vt||a===null||Nr(a,a.return)),n&64&&Wr&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var o=xr;if($t(t,e),Mt(e),n&512&&(vt||a===null||Nr(a,a.return)),n&4){var l=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,o=o.ownerDocument||o;t:switch(n){case"title":l=o.getElementsByTagName("title")[0],(!l||l[Ln]||l[Ct]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(n),o.head.insertBefore(l,o.querySelector("head > title"))),_t(l,n,a),l[Ct]=e,kt(l),n=l;break e;case"link":var m=Lm("link","href",o).get(n+(a.href||""));if(m){for(var y=0;y<m.length;y++)if(l=m[y],l.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&l.getAttribute("rel")===(a.rel==null?null:a.rel)&&l.getAttribute("title")===(a.title==null?null:a.title)&&l.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){m.splice(y,1);break t}}l=o.createElement(n),_t(l,n,a),o.head.appendChild(l);break;case"meta":if(m=Lm("meta","content",o).get(n+(a.content||""))){for(y=0;y<m.length;y++)if(l=m[y],l.getAttribute("content")===(a.content==null?null:""+a.content)&&l.getAttribute("name")===(a.name==null?null:a.name)&&l.getAttribute("property")===(a.property==null?null:a.property)&&l.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&l.getAttribute("charset")===(a.charSet==null?null:a.charSet)){m.splice(y,1);break t}}l=o.createElement(n),_t(l,n,a),o.head.appendChild(l);break;default:throw Error(c(468,n))}l[Ct]=e,kt(l),n=l}e.stateNode=n}else Im(o,e.type,e.stateNode);else e.stateNode=Rm(o,n,e.memoizedProps);else l!==n?(l===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):l.count--,n===null?Im(o,e.type,e.stateNode):Rm(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Ps(e,e.memoizedProps,a.memoizedProps)}break;case 27:$t(t,e),Mt(e),n&512&&(vt||a===null||Nr(a,a.return)),a!==null&&n&4&&Ps(e,e.memoizedProps,a.memoizedProps);break;case 5:if($t(t,e),Mt(e),n&512&&(vt||a===null||Nr(a,a.return)),e.flags&32){o=e.stateNode;try{Ya(o,"")}catch(be){tt(e,e.return,be)}}n&4&&e.stateNode!=null&&(o=e.memoizedProps,Ps(e,o,a!==null?a.memoizedProps:o)),n&1024&&(Rs=!0);break;case 6:if($t(t,e),Mt(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(be){tt(e,e.return,be)}}break;case 3:if(Di=null,o=xr,xr=Ii(t.containerInfo),$t(t,e),xr=o,Mt(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Sn(t.containerInfo)}catch(be){tt(e,e.return,be)}Rs&&(Rs=!1,Ip(e));break;case 4:n=xr,xr=Ii(e.stateNode.containerInfo),$t(t,e),Mt(e),xr=n;break;case 12:$t(t,e),Mt(e);break;case 31:$t(t,e),Mt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ji(e,n)));break;case 13:$t(t,e),Mt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Si=S()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ji(e,n)));break;case 22:o=e.memoizedState!==null;var _=a!==null&&a.memoizedState!==null,B=Wr,ee=vt;if(Wr=B||o,vt=ee||_,$t(t,e),vt=ee,Wr=B,Mt(e),n&8192)e:for(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,o&&(a===null||_||Wr||vt||Fa(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){_=a=t;try{if(l=_.stateNode,o)m=l.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none";else{y=_.stateNode;var oe=_.memoizedProps.style,Y=oe!=null&&oe.hasOwnProperty("display")?oe.display:null;y.style.display=Y==null||typeof Y=="boolean"?"":(""+Y).trim()}}catch(be){tt(_,_.return,be)}}}else if(t.tag===6){if(a===null){_=t;try{_.stateNode.nodeValue=o?"":_.memoizedProps}catch(be){tt(_,_.return,be)}}}else if(t.tag===18){if(a===null){_=t;try{var V=_.stateNode;o?Nm(V,!0):Nm(_.stateNode,!1)}catch(be){tt(_,_.return,be)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ji(e,a))));break;case 19:$t(t,e),Mt(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ji(e,n)));break;case 30:break;case 21:break;default:$t(t,e),Mt(e)}}function Mt(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(zp(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var o=a.stateNode,l=Os(e);wi(e,l,o);break;case 5:var m=a.stateNode;a.flags&32&&(Ya(m,""),a.flags&=-33);var y=Os(e);wi(e,y,m);break;case 3:case 4:var _=a.stateNode.containerInfo,B=Os(e);As(e,B,_);break;default:throw Error(c(161))}}catch(ee){tt(e,e.return,ee)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ip(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ip(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Mr(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_p(e,t.alternate,t),t=t.sibling}function Fa(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:la(4,t,t.return),Fa(t);break;case 1:Nr(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&Np(t,t.return,a),Fa(t);break;case 27:xo(t.stateNode);case 26:case 5:Nr(t,t.return),Fa(t);break;case 22:t.memoizedState===null&&Fa(t);break;case 30:Fa(t);break;default:Fa(t)}e=e.sibling}}function Br(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,o=e,l=t,m=l.flags;switch(l.tag){case 0:case 11:case 15:Br(o,l,a),lo(4,l);break;case 1:if(Br(o,l,a),n=l,o=n.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(B){tt(n,n.return,B)}if(n=l,o=n.updateQueue,o!==null){var y=n.stateNode;try{var _=o.shared.hiddenCallbacks;if(_!==null)for(o.shared.hiddenCallbacks=null,o=0;o<_.length;o++)mu(_[o],y)}catch(B){tt(n,n.return,B)}}a&&m&64&&Sp(l),so(l,l.return);break;case 27:Ep(l);case 26:case 5:Br(o,l,a),a&&n===null&&m&4&&Cp(l),so(l,l.return);break;case 12:Br(o,l,a);break;case 31:Br(o,l,a),a&&m&4&&Ap(o,l);break;case 13:Br(o,l,a),a&&m&4&&Rp(o,l);break;case 22:l.memoizedState===null&&Br(o,l,a),so(l,l.return);break;case 30:break;default:Br(o,l,a)}t=t.sibling}}function Ls(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Jn(a))}function Is(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Jn(e))}function yr(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Fp(e,t,a,n),t=t.sibling}function Fp(e,t,a,n){var o=t.flags;switch(t.tag){case 0:case 11:case 15:yr(e,t,a,n),o&2048&&lo(9,t);break;case 1:yr(e,t,a,n);break;case 3:yr(e,t,a,n),o&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Jn(e)));break;case 12:if(o&2048){yr(e,t,a,n),e=t.stateNode;try{var l=t.memoizedProps,m=l.id,y=l.onPostCommit;typeof y=="function"&&y(m,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(_){tt(t,t.return,_)}}else yr(e,t,a,n);break;case 31:yr(e,t,a,n);break;case 13:yr(e,t,a,n);break;case 23:break;case 22:l=t.stateNode,m=t.alternate,t.memoizedState!==null?l._visibility&2?yr(e,t,a,n):co(e,t):l._visibility&2?yr(e,t,a,n):(l._visibility|=2,mn(e,t,a,n,(t.subtreeFlags&10256)!==0||!1)),o&2048&&Ls(m,t);break;case 24:yr(e,t,a,n),o&2048&&Is(t.alternate,t);break;default:yr(e,t,a,n)}}function mn(e,t,a,n,o){for(o=o&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var l=e,m=t,y=a,_=n,B=m.flags;switch(m.tag){case 0:case 11:case 15:mn(l,m,y,_,o),lo(8,m);break;case 23:break;case 22:var ee=m.stateNode;m.memoizedState!==null?ee._visibility&2?mn(l,m,y,_,o):co(l,m):(ee._visibility|=2,mn(l,m,y,_,o)),o&&B&2048&&Ls(m.alternate,m);break;case 24:mn(l,m,y,_,o),o&&B&2048&&Is(m.alternate,m);break;default:mn(l,m,y,_,o)}t=t.sibling}}function co(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,o=n.flags;switch(n.tag){case 22:co(a,n),o&2048&&Ls(n.alternate,n);break;case 24:co(a,n),o&2048&&Is(n.alternate,n);break;default:co(a,n)}t=t.sibling}}var uo=8192;function fn(e,t,a){if(e.subtreeFlags&uo)for(e=e.child;e!==null;)Dp(e,t,a),e=e.sibling}function Dp(e,t,a){switch(e.tag){case 26:fn(e,t,a),e.flags&uo&&e.memoizedState!==null&&R0(a,xr,e.memoizedState,e.memoizedProps);break;case 5:fn(e,t,a);break;case 3:case 4:var n=xr;xr=Ii(e.stateNode.containerInfo),fn(e,t,a),xr=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=uo,uo=16777216,fn(e,t,a),uo=n):fn(e,t,a));break;default:fn(e,t,a)}}function Wp(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function po(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];St=n,Mp(n,e)}Wp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)$p(e),e=e.sibling}function $p(e){switch(e.tag){case 0:case 11:case 15:po(e),e.flags&2048&&la(9,e,e.return);break;case 3:po(e);break;case 12:po(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ki(e)):po(e);break;default:po(e)}}function ki(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];St=n,Mp(n,e)}Wp(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:la(8,t,t.return),ki(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,ki(t));break;default:ki(t)}e=e.sibling}}function Mp(e,t){for(;St!==null;){var a=St;switch(a.tag){case 0:case 11:case 15:la(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:Jn(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,St=n;else e:for(a=e;St!==null;){n=St;var o=n.sibling,l=n.return;if(Pp(n),n===a){St=null;break e}if(o!==null){o.return=l,St=o;break e}St=l}}}var Kh={getCacheForType:function(e){var t=Et(bt),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a},cacheSignal:function(){return Et(bt).controller.signal}},Xh=typeof WeakMap=="function"?WeakMap:Map,Xe=0,ot=null,We=null,Me=0,et=0,Zt=null,sa=!1,gn=!1,Fs=!1,Hr=0,pt=0,ca=0,Da=0,Ds=0,Qt=0,hn=0,mo=null,Bt=null,Ws=!1,Si=0,Bp=0,Ni=1/0,Ci=null,da=null,wt=0,ua=null,bn=null,Ur=0,$s=0,Ms=null,Hp=null,fo=0,Bs=null;function Gt(){return(Xe&2)!==0&&Me!==0?Me&-Me:U.T!==null?Js():od()}function Up(){if(Qt===0)if((Me&536870912)===0||Ue){var e=Ye;Ye<<=1,(Ye&3932160)===0&&(Ye=262144),Qt=e}else Qt=536870912;return e=Kt.current,e!==null&&(e.flags|=32),Qt}function Ht(e,t,a){(e===ot&&(et===2||et===9)||e.cancelPendingCommit!==null)&&(xn(e,0),pa(e,Me,Qt,!1)),Rn(e,a),((Xe&2)===0||e!==ot)&&(e===ot&&((Xe&2)===0&&(Da|=a),pt===4&&pa(e,Me,Qt,!1)),Cr(e))}function qp(e,t,a){if((Xe&6)!==0)throw Error(c(327));var n=!a&&(t&127)===0&&(t&e.expiredLanes)===0||An(e,t),o=n?Gh(e,t):Us(e,t,!0),l=n;do{if(o===0){gn&&!n&&pa(e,t,0,!1);break}else{if(a=e.current.alternate,l&&!Zh(a)){o=Us(e,t,!1),l=!1;continue}if(o===2){if(l=t,e.errorRecoveryDisabledLanes&l)var m=0;else m=e.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){t=m;e:{var y=e;o=mo;var _=y.current.memoizedState.isDehydrated;if(_&&(xn(y,m).flags|=256),m=Us(y,m,!1),m!==2){if(Fs&&!_){y.errorRecoveryDisabledLanes|=l,Da|=l,o=4;break e}l=Bt,Bt=o,l!==null&&(Bt===null?Bt=l:Bt.push.apply(Bt,l))}o=m}if(l=!1,o!==2)continue}}if(o===1){xn(e,0),pa(e,t,0,!0);break}e:{switch(n=e,l=o,l){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:pa(n,t,Qt,!sa);break e;case 2:Bt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(o=Si+300-S(),10<o)){if(pa(n,t,Qt,!sa),Io(n,0,!0)!==0)break e;Ur=t,n.timeoutHandle=jm(Yp.bind(null,n,a,Bt,Ci,Ws,t,Qt,Da,hn,sa,l,"Throttled",-0,0),o);break e}Yp(n,a,Bt,Ci,Ws,t,Qt,Da,hn,sa,l,null,-0,0)}}break}while(!0);Cr(e)}function Yp(e,t,a,n,o,l,m,y,_,B,ee,oe,Y,V){if(e.timeoutHandle=-1,oe=t.subtreeFlags,oe&8192||(oe&16785408)===16785408){oe={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Tr},Dp(t,l,oe);var be=(l&62914560)===l?Si-S():(l&4194048)===l?Bp-S():0;if(be=L0(oe,be),be!==null){Ur=l,e.cancelPendingCommit=be(em.bind(null,e,t,l,a,n,o,m,y,_,ee,oe,null,Y,V)),pa(e,l,m,!B);return}}em(e,t,l,a,n,o,m,y,_)}function Zh(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var o=a[n],l=o.getSnapshot;o=o.value;try{if(!Vt(l(),o))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function pa(e,t,a,n){t&=~Ds,t&=~Da,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var o=t;0<o;){var l=31-xe(o),m=1<<l;n[l]=-1,o&=~m}a!==0&&rd(e,a,t)}function zi(){return(Xe&6)===0?(go(0),!1):!0}function Hs(){if(We!==null){if(et===0)var e=We.return;else e=We,Ar=Ta=null,os(e),sn=null,Xn=0,e=We;for(;e!==null;)kp(e.alternate,e),e=e.return;We=null}}function xn(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,b0(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Ur=0,Hs(),ot=e,We=a=Pr(e.current,null),Me=t,et=0,Zt=null,sa=!1,gn=An(e,t),Fs=!1,hn=Qt=Ds=Da=ca=pt=0,Bt=mo=null,Ws=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var o=31-xe(n),l=1<<o;t|=e[o],n&=~l}return Hr=t,Jo(),a}function Vp(e,t){Re=null,U.H=no,t===ln||t===ri?(t=cu(),et=3):t===Vl?(t=cu(),et=4):et=t===ws?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Zt=t,We===null&&(pt=1,hi(e,nr(t,e.current)))}function Jp(){var e=Kt.current;return e===null?!0:(Me&4194048)===Me?br===null:(Me&62914560)===Me||(Me&536870912)!==0?e===br:!1}function Kp(){var e=U.H;return U.H=no,e===null?no:e}function Xp(){var e=U.A;return U.A=Kh,e}function Ei(){pt=4,sa||(Me&4194048)!==Me&&Kt.current!==null||(gn=!0),(ca&134217727)===0&&(Da&134217727)===0||ot===null||pa(ot,Me,Qt,!1)}function Us(e,t,a){var n=Xe;Xe|=2;var o=Kp(),l=Xp();(ot!==e||Me!==t)&&(Ci=null,xn(e,t)),t=!1;var m=pt;e:do try{if(et!==0&&We!==null){var y=We,_=Zt;switch(et){case 8:Hs(),m=6;break e;case 3:case 2:case 9:case 6:Kt.current===null&&(t=!0);var B=et;if(et=0,Zt=null,yn(e,y,_,B),a&&gn){m=0;break e}break;default:B=et,et=0,Zt=null,yn(e,y,_,B)}}Qh(),m=pt;break}catch(ee){Vp(e,ee)}while(!0);return t&&e.shellSuspendCounter++,Ar=Ta=null,Xe=n,U.H=o,U.A=l,We===null&&(ot=null,Me=0,Jo()),m}function Qh(){for(;We!==null;)Zp(We)}function Gh(e,t){var a=Xe;Xe|=2;var n=Kp(),o=Xp();ot!==e||Me!==t?(Ci=null,Ni=S()+500,xn(e,t)):gn=An(e,t);e:do try{if(et!==0&&We!==null){t=We;var l=Zt;t:switch(et){case 1:et=0,Zt=null,yn(e,t,l,1);break;case 2:case 9:if(lu(l)){et=0,Zt=null,Qp(t);break}t=function(){et!==2&&et!==9||ot!==e||(et=7),Cr(e)},l.then(t,t);break e;case 3:et=7;break e;case 4:et=5;break e;case 7:lu(l)?(et=0,Zt=null,Qp(t)):(et=0,Zt=null,yn(e,t,l,7));break;case 5:var m=null;switch(We.tag){case 26:m=We.memoizedState;case 5:case 27:var y=We;if(m?Fm(m):y.stateNode.complete){et=0,Zt=null;var _=y.sibling;if(_!==null)We=_;else{var B=y.return;B!==null?(We=B,Ti(B)):We=null}break t}}et=0,Zt=null,yn(e,t,l,5);break;case 6:et=0,Zt=null,yn(e,t,l,6);break;case 8:Hs(),pt=6;break e;default:throw Error(c(462))}}e0();break}catch(ee){Vp(e,ee)}while(!0);return Ar=Ta=null,U.H=n,U.A=o,Xe=a,We!==null?0:(ot=null,Me=0,Jo(),pt)}function e0(){for(;We!==null&&!jr();)Zp(We)}function Zp(e){var t=wp(e.alternate,e,Hr);e.memoizedProps=e.pendingProps,t===null?Ti(e):We=t}function Qp(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=gp(a,t,t.pendingProps,t.type,void 0,Me);break;case 11:t=gp(a,t,t.pendingProps,t.type.render,t.ref,Me);break;case 5:os(t);default:kp(a,t),t=We=Xd(t,Hr),t=wp(a,t,Hr)}e.memoizedProps=e.pendingProps,t===null?Ti(e):We=t}function yn(e,t,a,n){Ar=Ta=null,os(t),sn=null,Xn=0;var o=t.return;try{if(Bh(e,o,t,a,Me)){pt=1,hi(e,nr(a,e.current)),We=null;return}}catch(l){if(o!==null)throw We=o,l;pt=1,hi(e,nr(a,e.current)),We=null;return}t.flags&32768?(Ue||n===1?e=!0:gn||(Me&536870912)!==0?e=!1:(sa=e=!0,(n===2||n===9||n===3||n===6)&&(n=Kt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Gp(t,e)):Ti(t)}function Ti(e){var t=e;do{if((t.flags&32768)!==0){Gp(t,sa);return}e=t.return;var a=qh(t.alternate,t,Hr);if(a!==null){We=a;return}if(t=t.sibling,t!==null){We=t;return}We=t=e}while(t!==null);pt===0&&(pt=5)}function Gp(e,t){do{var a=Yh(e.alternate,e);if(a!==null){a.flags&=32767,We=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){We=e;return}We=e=a}while(e!==null);pt=6,We=null}function em(e,t,a,n,o,l,m,y,_){e.cancelPendingCommit=null;do _i();while(wt!==0);if((Xe&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(l=t.lanes|t.childLanes,l|=Ol,Ag(e,a,l,m,y,_),e===ot&&(We=ot=null,Me=0),bn=t,ua=e,Ur=a,$s=l,Ms=o,Hp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,n0(se,function(){return om(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=U.T,U.T=null,o=ce.p,ce.p=2,m=Xe,Xe|=4;try{Vh(e,t,a)}finally{Xe=m,ce.p=o,U.T=n}}wt=1,tm(),rm(),am()}}function tm(){if(wt===1){wt=0;var e=ua,t=bn,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=U.T,U.T=null;var n=ce.p;ce.p=2;var o=Xe;Xe|=4;try{Lp(t,e);var l=rc,m=Md(e.containerInfo),y=l.focusedElem,_=l.selectionRange;if(m!==y&&y&&y.ownerDocument&&$d(y.ownerDocument.documentElement,y)){if(_!==null&&zl(y)){var B=_.start,ee=_.end;if(ee===void 0&&(ee=B),"selectionStart"in y)y.selectionStart=B,y.selectionEnd=Math.min(ee,y.value.length);else{var oe=y.ownerDocument||document,Y=oe&&oe.defaultView||window;if(Y.getSelection){var V=Y.getSelection(),be=y.textContent.length,ze=Math.min(_.start,be),nt=_.end===void 0?ze:Math.min(_.end,be);!V.extend&&ze>nt&&(m=nt,nt=ze,ze=m);var I=Wd(y,ze),A=Wd(y,nt);if(I&&A&&(V.rangeCount!==1||V.anchorNode!==I.node||V.anchorOffset!==I.offset||V.focusNode!==A.node||V.focusOffset!==A.offset)){var M=oe.createRange();M.setStart(I.node,I.offset),V.removeAllRanges(),ze>nt?(V.addRange(M),V.extend(A.node,A.offset)):(M.setEnd(A.node,A.offset),V.addRange(M))}}}}for(oe=[],V=y;V=V.parentNode;)V.nodeType===1&&oe.push({element:V,left:V.scrollLeft,top:V.scrollTop});for(typeof y.focus=="function"&&y.focus(),y=0;y<oe.length;y++){var ae=oe[y];ae.element.scrollLeft=ae.left,ae.element.scrollTop=ae.top}}Bi=!!tc,rc=tc=null}finally{Xe=o,ce.p=n,U.T=a}}e.current=t,wt=2}}function rm(){if(wt===2){wt=0;var e=ua,t=bn,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=U.T,U.T=null;var n=ce.p;ce.p=2;var o=Xe;Xe|=4;try{_p(e,t.alternate,t)}finally{Xe=o,ce.p=n,U.T=a}}wt=3}}function am(){if(wt===4||wt===3){wt=0,Yt();var e=ua,t=bn,a=Ur,n=Hp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?wt=5:(wt=0,bn=ua=null,nm(e,e.pendingLanes));var o=e.pendingLanes;if(o===0&&(da=null),sl(a),t=t.stateNode,Ne&&typeof Ne.onCommitFiberRoot=="function")try{Ne.onCommitFiberRoot(he,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=U.T,o=ce.p,ce.p=2,U.T=null;try{for(var l=e.onRecoverableError,m=0;m<n.length;m++){var y=n[m];l(y.value,{componentStack:y.stack})}}finally{U.T=t,ce.p=o}}(Ur&3)!==0&&_i(),Cr(e),o=e.pendingLanes,(a&261930)!==0&&(o&42)!==0?e===Bs?fo++:(fo=0,Bs=e):fo=0,go(0)}}function nm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Jn(t)))}function _i(){return tm(),rm(),am(),om()}function om(){if(wt!==5)return!1;var e=ua,t=$s;$s=0;var a=sl(Ur),n=U.T,o=ce.p;try{ce.p=32>a?32:a,U.T=null,a=Ms,Ms=null;var l=ua,m=Ur;if(wt=0,bn=ua=null,Ur=0,(Xe&6)!==0)throw Error(c(331));var y=Xe;if(Xe|=4,$p(l.current),Fp(l,l.current,m,a),Xe=y,go(0,!1),Ne&&typeof Ne.onPostCommitFiberRoot=="function")try{Ne.onPostCommitFiberRoot(he,l)}catch{}return!0}finally{ce.p=o,U.T=n,nm(e,t)}}function im(e,t,a){t=nr(a,t),t=vs(e.stateNode,t,2),e=na(e,t,2),e!==null&&(Rn(e,2),Cr(e))}function tt(e,t,a){if(e.tag===3)im(e,e,a);else for(;t!==null;){if(t.tag===3){im(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(da===null||!da.has(n))){e=nr(a,e),a=lp(2),n=na(t,a,2),n!==null&&(sp(a,n,t,e),Rn(n,2),Cr(n));break}}t=t.return}}function qs(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new Xh;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(a)||(Fs=!0,o.add(a),e=t0.bind(null,e,t,a),t.then(e,e))}function t0(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ot===e&&(Me&a)===a&&(pt===4||pt===3&&(Me&62914560)===Me&&300>S()-Si?(Xe&2)===0&&xn(e,0):Ds|=a,hn===Me&&(hn=0)),Cr(e)}function lm(e,t){t===0&&(t=td()),e=Ca(e,t),e!==null&&(Rn(e,t),Cr(e))}function r0(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),lm(e,a)}function a0(e,t){var a=0;switch(e.tag){case 31:case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(a=o.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),lm(e,a)}function n0(e,t){return De(e,t)}var Pi=null,vn=null,Ys=!1,Oi=!1,Vs=!1,ma=0;function Cr(e){e!==vn&&e.next===null&&(vn===null?Pi=vn=e:vn=vn.next=e),Oi=!0,Ys||(Ys=!0,i0())}function go(e,t){if(!Vs&&Oi){Vs=!0;do for(var a=!1,n=Pi;n!==null;){if(e!==0){var o=n.pendingLanes;if(o===0)var l=0;else{var m=n.suspendedLanes,y=n.pingedLanes;l=(1<<31-xe(42|e)+1)-1,l&=o&~(m&~y),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(a=!0,um(n,l))}else l=Me,l=Io(n,n===ot?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(l&3)===0||An(n,l)||(a=!0,um(n,l));n=n.next}while(a);Vs=!1}}function o0(){sm()}function sm(){Oi=Ys=!1;var e=0;ma!==0&&h0()&&(e=ma);for(var t=S(),a=null,n=Pi;n!==null;){var o=n.next,l=cm(n,t);l===0?(n.next=null,a===null?Pi=o:a.next=o,o===null&&(vn=a)):(a=n,(e!==0||(l&3)!==0)&&(Oi=!0)),n=o}wt!==0&&wt!==5||go(e),ma!==0&&(ma=0)}function cm(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var m=31-xe(l),y=1<<m,_=o[m];_===-1?((y&a)===0||(y&n)!==0)&&(o[m]=Og(y,t)):_<=t&&(e.expiredLanes|=y),l&=~y}if(t=ot,a=Me,a=Io(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(et===2||et===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&zr(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||An(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&zr(n),sl(a)){case 2:case 8:a=q;break;case 32:a=se;break;case 268435456:a=Pe;break;default:a=se}return n=dm.bind(null,e),a=De(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&zr(n),e.callbackPriority=2,e.callbackNode=null,2}function dm(e,t){if(wt!==0&&wt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(_i()&&e.callbackNode!==a)return null;var n=Me;return n=Io(e,e===ot?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(qp(e,n,t),cm(e,S()),e.callbackNode!=null&&e.callbackNode===a?dm.bind(null,e):null)}function um(e,t){if(_i())return null;qp(e,t,!0)}function i0(){x0(function(){(Xe&6)!==0?De(F,o0):sm()})}function Js(){if(ma===0){var e=nn;e===0&&(e=je,je<<=1,(je&261888)===0&&(je=256)),ma=e}return ma}function pm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:$o(""+e)}function mm(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function l0(e,t,a,n,o){if(t==="submit"&&a&&a.stateNode===o){var l=pm((o[Ft]||null).action),m=n.submitter;m&&(t=(t=m[Ft]||null)?pm(t.formAction):m.getAttribute("formAction"),t!==null&&(l=t,m=null));var y=new Uo("action","action",null,n,o);e.push({event:y,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(ma!==0){var _=m?mm(o,m):new FormData(o);fs(a,{pending:!0,data:_,method:o.method,action:l},null,_)}}else typeof l=="function"&&(y.preventDefault(),_=m?mm(o,m):new FormData(o),fs(a,{pending:!0,data:_,method:o.method,action:l},l,_))},currentTarget:o}]})}}for(var Ks=0;Ks<Pl.length;Ks++){var Xs=Pl[Ks],s0=Xs.toLowerCase(),c0=Xs[0].toUpperCase()+Xs.slice(1);hr(s0,"on"+c0)}hr(Ud,"onAnimationEnd"),hr(qd,"onAnimationIteration"),hr(Yd,"onAnimationStart"),hr("dblclick","onDoubleClick"),hr("focusin","onFocus"),hr("focusout","onBlur"),hr(Nh,"onTransitionRun"),hr(Ch,"onTransitionStart"),hr(zh,"onTransitionCancel"),hr(Vd,"onTransitionEnd"),Ua("onMouseEnter",["mouseout","mouseover"]),Ua("onMouseLeave",["mouseout","mouseover"]),Ua("onPointerEnter",["pointerout","pointerover"]),Ua("onPointerLeave",["pointerout","pointerover"]),ja("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ja("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ja("onBeforeInput",["compositionend","keypress","textInput","paste"]),ja("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ja("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ja("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),d0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function fm(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],o=n.event;n=n.listeners;e:{var l=void 0;if(t)for(var m=n.length-1;0<=m;m--){var y=n[m],_=y.instance,B=y.currentTarget;if(y=y.listener,_!==l&&o.isPropagationStopped())break e;l=y,o.currentTarget=B;try{l(o)}catch(ee){Vo(ee)}o.currentTarget=null,l=_}else for(m=0;m<n.length;m++){if(y=n[m],_=y.instance,B=y.currentTarget,y=y.listener,_!==l&&o.isPropagationStopped())break e;l=y,o.currentTarget=B;try{l(o)}catch(ee){Vo(ee)}o.currentTarget=null,l=_}}}}function $e(e,t){var a=t[cl];a===void 0&&(a=t[cl]=new Set);var n=e+"__bubble";a.has(n)||(gm(t,e,2,!1),a.add(n))}function Zs(e,t,a){var n=0;t&&(n|=4),gm(a,e,n,t)}var Ai="_reactListening"+Math.random().toString(36).slice(2);function Qs(e){if(!e[Ai]){e[Ai]=!0,sd.forEach(function(a){a!=="selectionchange"&&(d0.has(a)||Zs(a,!1,e),Zs(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ai]||(t[Ai]=!0,Zs("selectionchange",!1,t))}}function gm(e,t,a,n){switch(Um(t)){case 2:var o=D0;break;case 8:o=W0;break;default:o=mc}a=o.bind(null,t,a,e),o=void 0,!xl||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,a,{capture:!0,passive:o}):e.addEventListener(t,a,!0):o!==void 0?e.addEventListener(t,a,{passive:o}):e.addEventListener(t,a,!1)}function Gs(e,t,a,n,o){var l=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var m=n.tag;if(m===3||m===4){var y=n.stateNode.containerInfo;if(y===o)break;if(m===4)for(m=n.return;m!==null;){var _=m.tag;if((_===3||_===4)&&m.stateNode.containerInfo===o)return;m=m.return}for(;y!==null;){if(m=Ma(y),m===null)return;if(_=m.tag,_===5||_===6||_===26||_===27){n=l=m;continue e}y=y.parentNode}}n=n.return}vd(function(){var B=l,ee=hl(a),oe=[];e:{var Y=Jd.get(e);if(Y!==void 0){var V=Uo,be=e;switch(e){case"keypress":if(Bo(a)===0)break e;case"keydown":case"keyup":V=ah;break;case"focusin":be="focus",V=jl;break;case"focusout":be="blur",V=jl;break;case"beforeblur":case"afterblur":V=jl;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":V=kd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":V=qg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":V=ih;break;case Ud:case qd:case Yd:V=Jg;break;case Vd:V=sh;break;case"scroll":case"scrollend":V=Hg;break;case"wheel":V=dh;break;case"copy":case"cut":case"paste":V=Xg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":V=Nd;break;case"toggle":case"beforetoggle":V=ph}var ze=(t&4)!==0,nt=!ze&&(e==="scroll"||e==="scrollend"),I=ze?Y!==null?Y+"Capture":null:Y;ze=[];for(var A=B,M;A!==null;){var ae=A;if(M=ae.stateNode,ae=ae.tag,ae!==5&&ae!==26&&ae!==27||M===null||I===null||(ae=Fn(A,I),ae!=null&&ze.push(bo(A,ae,M))),nt)break;A=A.return}0<ze.length&&(Y=new V(Y,be,null,a,ee),oe.push({event:Y,listeners:ze}))}}if((t&7)===0){e:{if(Y=e==="mouseover"||e==="pointerover",V=e==="mouseout"||e==="pointerout",Y&&a!==gl&&(be=a.relatedTarget||a.fromElement)&&(Ma(be)||be[$a]))break e;if((V||Y)&&(Y=ee.window===ee?ee:(Y=ee.ownerDocument)?Y.defaultView||Y.parentWindow:window,V?(be=a.relatedTarget||a.toElement,V=B,be=be?Ma(be):null,be!==null&&(nt=u(be),ze=be.tag,be!==nt||ze!==5&&ze!==27&&ze!==6)&&(be=null)):(V=null,be=B),V!==be)){if(ze=kd,ae="onMouseLeave",I="onMouseEnter",A="mouse",(e==="pointerout"||e==="pointerover")&&(ze=Nd,ae="onPointerLeave",I="onPointerEnter",A="pointer"),nt=V==null?Y:In(V),M=be==null?Y:In(be),Y=new ze(ae,A+"leave",V,a,ee),Y.target=nt,Y.relatedTarget=M,ae=null,Ma(ee)===B&&(ze=new ze(I,A+"enter",be,a,ee),ze.target=M,ze.relatedTarget=nt,ae=ze),nt=ae,V&&be)t:{for(ze=u0,I=V,A=be,M=0,ae=I;ae;ae=ze(ae))M++;ae=0;for(var Se=A;Se;Se=ze(Se))ae++;for(;0<M-ae;)I=ze(I),M--;for(;0<ae-M;)A=ze(A),ae--;for(;M--;){if(I===A||A!==null&&I===A.alternate){ze=I;break t}I=ze(I),A=ze(A)}ze=null}else ze=null;V!==null&&hm(oe,Y,V,ze,!1),be!==null&&nt!==null&&hm(oe,nt,be,ze,!0)}}e:{if(Y=B?In(B):window,V=Y.nodeName&&Y.nodeName.toLowerCase(),V==="select"||V==="input"&&Y.type==="file")var Ve=Ad;else if(Pd(Y))if(Rd)Ve=jh;else{Ve=vh;var we=yh}else V=Y.nodeName,!V||V.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?B&&fl(B.elementType)&&(Ve=Ad):Ve=wh;if(Ve&&(Ve=Ve(e,B))){Od(oe,Ve,a,ee);break e}we&&we(e,Y,B),e==="focusout"&&B&&Y.type==="number"&&B.memoizedProps.value!=null&&ml(Y,"number",Y.value)}switch(we=B?In(B):window,e){case"focusin":(Pd(we)||we.contentEditable==="true")&&(Xa=we,El=B,qn=null);break;case"focusout":qn=El=Xa=null;break;case"mousedown":Tl=!0;break;case"contextmenu":case"mouseup":case"dragend":Tl=!1,Bd(oe,a,ee);break;case"selectionchange":if(Sh)break;case"keydown":case"keyup":Bd(oe,a,ee)}var Ie;if(Sl)e:{switch(e){case"compositionstart":var Be="onCompositionStart";break e;case"compositionend":Be="onCompositionEnd";break e;case"compositionupdate":Be="onCompositionUpdate";break e}Be=void 0}else Ka?Td(e,a)&&(Be="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(Be="onCompositionStart");Be&&(Cd&&a.locale!=="ko"&&(Ka||Be!=="onCompositionStart"?Be==="onCompositionEnd"&&Ka&&(Ie=wd()):(Zr=ee,yl="value"in Zr?Zr.value:Zr.textContent,Ka=!0)),we=Ri(B,Be),0<we.length&&(Be=new Sd(Be,e,null,a,ee),oe.push({event:Be,listeners:we}),Ie?Be.data=Ie:(Ie=_d(a),Ie!==null&&(Be.data=Ie)))),(Ie=fh?gh(e,a):hh(e,a))&&(Be=Ri(B,"onBeforeInput"),0<Be.length&&(we=new Sd("onBeforeInput","beforeinput",null,a,ee),oe.push({event:we,listeners:Be}),we.data=Ie)),l0(oe,e,B,a,ee)}fm(oe,t)})}function bo(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Ri(e,t){for(var a=t+"Capture",n=[];e!==null;){var o=e,l=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||l===null||(o=Fn(e,a),o!=null&&n.unshift(bo(e,o,l)),o=Fn(e,t),o!=null&&n.push(bo(e,o,l))),e.tag===3)return n;e=e.return}return[]}function u0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function hm(e,t,a,n,o){for(var l=t._reactName,m=[];a!==null&&a!==n;){var y=a,_=y.alternate,B=y.stateNode;if(y=y.tag,_!==null&&_===n)break;y!==5&&y!==26&&y!==27||B===null||(_=B,o?(B=Fn(a,l),B!=null&&m.unshift(bo(a,B,_))):o||(B=Fn(a,l),B!=null&&m.push(bo(a,B,_)))),a=a.return}m.length!==0&&e.push({event:t,listeners:m})}var p0=/\r\n?/g,m0=/\u0000|\uFFFD/g;function bm(e){return(typeof e=="string"?e:""+e).replace(p0,`
`).replace(m0,"")}function xm(e,t){return t=bm(t),bm(e)===t}function at(e,t,a,n,o,l){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Ya(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Ya(e,""+n);break;case"className":Do(e,"class",n);break;case"tabIndex":Do(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Do(e,a,n);break;case"style":xd(e,n,l);break;case"data":if(t!=="object"){Do(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=$o(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(a==="formAction"?(t!=="input"&&at(e,t,"name",o.name,o,null),at(e,t,"formEncType",o.formEncType,o,null),at(e,t,"formMethod",o.formMethod,o,null),at(e,t,"formTarget",o.formTarget,o,null)):(at(e,t,"encType",o.encType,o,null),at(e,t,"method",o.method,o,null),at(e,t,"target",o.target,o,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=$o(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Tr);break;case"onScroll":n!=null&&$e("scroll",e);break;case"onScrollEnd":n!=null&&$e("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=$o(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":$e("beforetoggle",e),$e("toggle",e),Fo(e,"popover",n);break;case"xlinkActuate":Er(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Er(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Er(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Er(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Er(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Er(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Er(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Er(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Er(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Fo(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=Mg.get(a)||a,Fo(e,a,n))}}function ec(e,t,a,n,o,l){switch(a){case"style":xd(e,n,l);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(o.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?Ya(e,n):(typeof n=="number"||typeof n=="bigint")&&Ya(e,""+n);break;case"onScroll":n!=null&&$e("scroll",e);break;case"onScrollEnd":n!=null&&$e("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Tr);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!cd.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(o=a.endsWith("Capture"),t=a.slice(2,o?a.length-7:void 0),l=e[Ft]||null,l=l!=null?l[a]:null,typeof l=="function"&&e.removeEventListener(t,l,o),typeof n=="function")){typeof l!="function"&&l!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,o);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):Fo(e,a,n)}}}function _t(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$e("error",e),$e("load",e);var n=!1,o=!1,l;for(l in a)if(a.hasOwnProperty(l)){var m=a[l];if(m!=null)switch(l){case"src":n=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:at(e,t,l,m,a,null)}}o&&at(e,t,"srcSet",a.srcSet,a,null),n&&at(e,t,"src",a.src,a,null);return;case"input":$e("invalid",e);var y=l=m=o=null,_=null,B=null;for(n in a)if(a.hasOwnProperty(n)){var ee=a[n];if(ee!=null)switch(n){case"name":o=ee;break;case"type":m=ee;break;case"checked":_=ee;break;case"defaultChecked":B=ee;break;case"value":l=ee;break;case"defaultValue":y=ee;break;case"children":case"dangerouslySetInnerHTML":if(ee!=null)throw Error(c(137,t));break;default:at(e,t,n,ee,a,null)}}fd(e,l,y,_,B,m,o,!1);return;case"select":$e("invalid",e),n=m=l=null;for(o in a)if(a.hasOwnProperty(o)&&(y=a[o],y!=null))switch(o){case"value":l=y;break;case"defaultValue":m=y;break;case"multiple":n=y;default:at(e,t,o,y,a,null)}t=l,a=m,e.multiple=!!n,t!=null?qa(e,!!n,t,!1):a!=null&&qa(e,!!n,a,!0);return;case"textarea":$e("invalid",e),l=o=n=null;for(m in a)if(a.hasOwnProperty(m)&&(y=a[m],y!=null))switch(m){case"value":n=y;break;case"defaultValue":o=y;break;case"children":l=y;break;case"dangerouslySetInnerHTML":if(y!=null)throw Error(c(91));break;default:at(e,t,m,y,a,null)}hd(e,n,o,l);return;case"option":for(_ in a)a.hasOwnProperty(_)&&(n=a[_],n!=null)&&(_==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":at(e,t,_,n,a,null));return;case"dialog":$e("beforetoggle",e),$e("toggle",e),$e("cancel",e),$e("close",e);break;case"iframe":case"object":$e("load",e);break;case"video":case"audio":for(n=0;n<ho.length;n++)$e(ho[n],e);break;case"image":$e("error",e),$e("load",e);break;case"details":$e("toggle",e);break;case"embed":case"source":case"link":$e("error",e),$e("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(B in a)if(a.hasOwnProperty(B)&&(n=a[B],n!=null))switch(B){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:at(e,t,B,n,a,null)}return;default:if(fl(t)){for(ee in a)a.hasOwnProperty(ee)&&(n=a[ee],n!==void 0&&ec(e,t,ee,n,a,void 0));return}}for(y in a)a.hasOwnProperty(y)&&(n=a[y],n!=null&&at(e,t,y,n,a,null))}function f0(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,l=null,m=null,y=null,_=null,B=null,ee=null;for(V in a){var oe=a[V];if(a.hasOwnProperty(V)&&oe!=null)switch(V){case"checked":break;case"value":break;case"defaultValue":_=oe;default:n.hasOwnProperty(V)||at(e,t,V,null,n,oe)}}for(var Y in n){var V=n[Y];if(oe=a[Y],n.hasOwnProperty(Y)&&(V!=null||oe!=null))switch(Y){case"type":l=V;break;case"name":o=V;break;case"checked":B=V;break;case"defaultChecked":ee=V;break;case"value":m=V;break;case"defaultValue":y=V;break;case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(c(137,t));break;default:V!==oe&&at(e,t,Y,V,n,oe)}}pl(e,m,y,_,B,ee,l,o);return;case"select":V=m=y=Y=null;for(l in a)if(_=a[l],a.hasOwnProperty(l)&&_!=null)switch(l){case"value":break;case"multiple":V=_;default:n.hasOwnProperty(l)||at(e,t,l,null,n,_)}for(o in n)if(l=n[o],_=a[o],n.hasOwnProperty(o)&&(l!=null||_!=null))switch(o){case"value":Y=l;break;case"defaultValue":y=l;break;case"multiple":m=l;default:l!==_&&at(e,t,o,l,n,_)}t=y,a=m,n=V,Y!=null?qa(e,!!a,Y,!1):!!n!=!!a&&(t!=null?qa(e,!!a,t,!0):qa(e,!!a,a?[]:"",!1));return;case"textarea":V=Y=null;for(y in a)if(o=a[y],a.hasOwnProperty(y)&&o!=null&&!n.hasOwnProperty(y))switch(y){case"value":break;case"children":break;default:at(e,t,y,null,n,o)}for(m in n)if(o=n[m],l=a[m],n.hasOwnProperty(m)&&(o!=null||l!=null))switch(m){case"value":Y=o;break;case"defaultValue":V=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:o!==l&&at(e,t,m,o,n,l)}gd(e,Y,V);return;case"option":for(var be in a)Y=a[be],a.hasOwnProperty(be)&&Y!=null&&!n.hasOwnProperty(be)&&(be==="selected"?e.selected=!1:at(e,t,be,null,n,Y));for(_ in n)Y=n[_],V=a[_],n.hasOwnProperty(_)&&Y!==V&&(Y!=null||V!=null)&&(_==="selected"?e.selected=Y&&typeof Y!="function"&&typeof Y!="symbol":at(e,t,_,Y,n,V));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ze in a)Y=a[ze],a.hasOwnProperty(ze)&&Y!=null&&!n.hasOwnProperty(ze)&&at(e,t,ze,null,n,Y);for(B in n)if(Y=n[B],V=a[B],n.hasOwnProperty(B)&&Y!==V&&(Y!=null||V!=null))switch(B){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(c(137,t));break;default:at(e,t,B,Y,n,V)}return;default:if(fl(t)){for(var nt in a)Y=a[nt],a.hasOwnProperty(nt)&&Y!==void 0&&!n.hasOwnProperty(nt)&&ec(e,t,nt,void 0,n,Y);for(ee in n)Y=n[ee],V=a[ee],!n.hasOwnProperty(ee)||Y===V||Y===void 0&&V===void 0||ec(e,t,ee,Y,n,V);return}}for(var I in a)Y=a[I],a.hasOwnProperty(I)&&Y!=null&&!n.hasOwnProperty(I)&&at(e,t,I,null,n,Y);for(oe in n)Y=n[oe],V=a[oe],!n.hasOwnProperty(oe)||Y===V||Y==null&&V==null||at(e,t,oe,Y,n,V)}function ym(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function g0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var o=a[n],l=o.transferSize,m=o.initiatorType,y=o.duration;if(l&&y&&ym(m)){for(m=0,y=o.responseEnd,n+=1;n<a.length;n++){var _=a[n],B=_.startTime;if(B>y)break;var ee=_.transferSize,oe=_.initiatorType;ee&&ym(oe)&&(_=_.responseEnd,m+=ee*(_<y?1:(y-B)/(_-B)))}if(--n,t+=8*(l+m)/(o.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var tc=null,rc=null;function Li(e){return e.nodeType===9?e:e.ownerDocument}function vm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function ac(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var nc=null;function h0(){var e=window.event;return e&&e.type==="popstate"?e===nc?!1:(nc=e,!0):(nc=null,!1)}var jm=typeof setTimeout=="function"?setTimeout:void 0,b0=typeof clearTimeout=="function"?clearTimeout:void 0,km=typeof Promise=="function"?Promise:void 0,x0=typeof queueMicrotask=="function"?queueMicrotask:typeof km<"u"?function(e){return km.resolve(null).then(e).catch(y0)}:jm;function y0(e){setTimeout(function(){throw e})}function fa(e){return e==="head"}function Sm(e,t){var a=t,n=0;do{var o=a.nextSibling;if(e.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"||a==="/&"){if(n===0){e.removeChild(o),Sn(t);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")xo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,xo(a);for(var l=a.firstChild;l;){var m=l.nextSibling,y=l.nodeName;l[Ln]||y==="SCRIPT"||y==="STYLE"||y==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=m}}else a==="body"&&xo(e.ownerDocument.body);a=o}while(a);Sn(t)}function Nm(e,t){var a=e;e=0;do{var n=a.nextSibling;if(a.nodeType===1?t?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(t?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=n}while(a)}function oc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":oc(a),dl(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function v0(e,t,a,n){for(;e.nodeType===1;){var o=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Ln])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence")||l!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var l=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=sr(e.nextSibling),e===null)break}return null}function w0(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=sr(e.nextSibling),e===null))return null;return e}function Cm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=sr(e.nextSibling),e===null))return null;return e}function ic(e){return e.data==="$?"||e.data==="$~"}function lc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function j0(e,t){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||a.readyState!=="loading")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function sr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var sc=null;function zm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(t===0)return sr(e.nextSibling);t--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||t++}e=e.nextSibling}return null}function Em(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(t===0)return e;t--}else a!=="/$"&&a!=="/&"||t++}e=e.previousSibling}return null}function Tm(e,t,a){switch(t=Li(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function xo(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);dl(e)}var cr=new Map,_m=new Set;function Ii(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var qr=ce.d;ce.d={f:k0,r:S0,D:N0,C:C0,L:z0,m:E0,X:_0,S:T0,M:P0};function k0(){var e=qr.f(),t=zi();return e||t}function S0(e){var t=Ba(e);t!==null&&t.tag===5&&t.type==="form"?Vu(t):qr.r(e)}var wn=typeof document>"u"?null:document;function Pm(e,t,a){var n=wn;if(n&&typeof t=="string"&&t){var o=gr(t);o='link[rel="'+e+'"][href="'+o+'"]',typeof a=="string"&&(o+='[crossorigin="'+a+'"]'),_m.has(o)||(_m.add(o),e={rel:e,crossOrigin:a,href:t},n.querySelector(o)===null&&(t=n.createElement("link"),_t(t,"link",e),kt(t),n.head.appendChild(t)))}}function N0(e){qr.D(e),Pm("dns-prefetch",e,null)}function C0(e,t){qr.C(e,t),Pm("preconnect",e,t)}function z0(e,t,a){qr.L(e,t,a);var n=wn;if(n&&e&&t){var o='link[rel="preload"][as="'+gr(t)+'"]';t==="image"&&a&&a.imageSrcSet?(o+='[imagesrcset="'+gr(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(o+='[imagesizes="'+gr(a.imageSizes)+'"]')):o+='[href="'+gr(e)+'"]';var l=o;switch(t){case"style":l=jn(e);break;case"script":l=kn(e)}cr.has(l)||(e=k({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),cr.set(l,e),n.querySelector(o)!==null||t==="style"&&n.querySelector(yo(l))||t==="script"&&n.querySelector(vo(l))||(t=n.createElement("link"),_t(t,"link",e),kt(t),n.head.appendChild(t)))}}function E0(e,t){qr.m(e,t);var a=wn;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",o='link[rel="modulepreload"][as="'+gr(n)+'"][href="'+gr(e)+'"]',l=o;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=kn(e)}if(!cr.has(l)&&(e=k({rel:"modulepreload",href:e},t),cr.set(l,e),a.querySelector(o)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(vo(l)))return}n=a.createElement("link"),_t(n,"link",e),kt(n),a.head.appendChild(n)}}}function T0(e,t,a){qr.S(e,t,a);var n=wn;if(n&&e){var o=Ha(n).hoistableStyles,l=jn(e);t=t||"default";var m=o.get(l);if(!m){var y={loading:0,preload:null};if(m=n.querySelector(yo(l)))y.loading=5;else{e=k({rel:"stylesheet",href:e,"data-precedence":t},a),(a=cr.get(l))&&cc(e,a);var _=m=n.createElement("link");kt(_),_t(_,"link",e),_._p=new Promise(function(B,ee){_.onload=B,_.onerror=ee}),_.addEventListener("load",function(){y.loading|=1}),_.addEventListener("error",function(){y.loading|=2}),y.loading|=4,Fi(m,t,n)}m={type:"stylesheet",instance:m,count:1,state:y},o.set(l,m)}}}function _0(e,t){qr.X(e,t);var a=wn;if(a&&e){var n=Ha(a).hoistableScripts,o=kn(e),l=n.get(o);l||(l=a.querySelector(vo(o)),l||(e=k({src:e,async:!0},t),(t=cr.get(o))&&dc(e,t),l=a.createElement("script"),kt(l),_t(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(o,l))}}function P0(e,t){qr.M(e,t);var a=wn;if(a&&e){var n=Ha(a).hoistableScripts,o=kn(e),l=n.get(o);l||(l=a.querySelector(vo(o)),l||(e=k({src:e,async:!0,type:"module"},t),(t=cr.get(o))&&dc(e,t),l=a.createElement("script"),kt(l),_t(l,"link",e),a.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},n.set(o,l))}}function Om(e,t,a,n){var o=(o=ge.current)?Ii(o):null;if(!o)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=jn(a.href),a=Ha(o).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=jn(a.href);var l=Ha(o).hoistableStyles,m=l.get(e);if(m||(o=o.ownerDocument||o,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,m),(l=o.querySelector(yo(e)))&&!l._p&&(m.instance=l,m.state.loading=5),cr.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},cr.set(e,a),l||O0(o,e,a,m.state))),t&&n===null)throw Error(c(528,""));return m}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=kn(a),a=Ha(o).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function jn(e){return'href="'+gr(e)+'"'}function yo(e){return'link[rel="stylesheet"]['+e+"]"}function Am(e){return k({},e,{"data-precedence":e.precedence,precedence:null})}function O0(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),_t(t,"link",a),kt(t),e.head.appendChild(t))}function kn(e){return'[src="'+gr(e)+'"]'}function vo(e){return"script[async]"+e}function Rm(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+gr(a.href)+'"]');if(n)return t.instance=n,kt(n),n;var o=k({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),kt(n),_t(n,"style",o),Fi(n,a.precedence,e),t.instance=n;case"stylesheet":o=jn(a.href);var l=e.querySelector(yo(o));if(l)return t.state.loading|=4,t.instance=l,kt(l),l;n=Am(a),(o=cr.get(o))&&cc(n,o),l=(e.ownerDocument||e).createElement("link"),kt(l);var m=l;return m._p=new Promise(function(y,_){m.onload=y,m.onerror=_}),_t(l,"link",n),t.state.loading|=4,Fi(l,a.precedence,e),t.instance=l;case"script":return l=kn(a.src),(o=e.querySelector(vo(l)))?(t.instance=o,kt(o),o):(n=a,(o=cr.get(l))&&(n=k({},a),dc(n,o)),e=e.ownerDocument||e,o=e.createElement("script"),kt(o),_t(o,"link",n),e.head.appendChild(o),t.instance=o);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Fi(n,a.precedence,e));return t.instance}function Fi(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=n.length?n[n.length-1]:null,l=o,m=0;m<n.length;m++){var y=n[m];if(y.dataset.precedence===t)l=y;else if(l!==o)break}l?l.parentNode.insertBefore(e,l.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function cc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function dc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Di=null;function Lm(e,t,a){if(Di===null){var n=new Map,o=Di=new Map;o.set(a,n)}else o=Di,n=o.get(a),n||(n=new Map,o.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),o=0;o<a.length;o++){var l=a[o];if(!(l[Ln]||l[Ct]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var m=l.getAttribute(t)||"";m=e+m;var y=n.get(m);y?y.push(l):n.set(m,[l])}}return n}function Im(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function A0(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Fm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function R0(e,t,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var o=jn(n.href),l=t.querySelector(yo(o));if(l){t=l._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Wi.bind(e),t.then(e,e)),a.state.loading|=4,a.instance=l,kt(l);return}l=t.ownerDocument||t,n=Am(n),(o=cr.get(o))&&cc(n,o),l=l.createElement("link"),kt(l);var m=l;m._p=new Promise(function(y,_){m.onload=y,m.onerror=_}),_t(l,"link",n),a.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,t),(t=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=Wi.bind(e),t.addEventListener("load",a),t.addEventListener("error",a))}}var uc=0;function L0(e,t){return e.stylesheets&&e.count===0&&Mi(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var n=setTimeout(function(){if(e.stylesheets&&Mi(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+t);0<e.imgBytes&&uc===0&&(uc=62500*g0());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Mi(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>uc?50:800)+t);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(o)}}:null}function Wi(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Mi(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var $i=null;function Mi(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,$i=new Map,t.forEach(I0,e),$i=null,Wi.call(e))}function I0(e,t){if(!(t.state.loading&4)){var a=$i.get(e);if(a)var n=a.get(null);else{a=new Map,$i.set(e,a);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<o.length;l++){var m=o[l];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),n=m)}n&&a.set(null,n)}o=t.instance,m=o.getAttribute("data-precedence"),l=a.get(m)||n,l===n&&a.set(null,o),a.set(m,o),this.count++,n=Wi.bind(this),o.addEventListener("load",n),o.addEventListener("error",n),l?l.parentNode.insertBefore(o,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),t.state.loading|=4}}var wo={$$typeof:ne,Provider:null,Consumer:null,_currentValue:pe,_currentValue2:pe,_threadCount:0};function F0(e,t,a,n,o,l,m,y,_){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=il(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=il(0),this.hiddenUpdates=il(null),this.identifierPrefix=n,this.onUncaughtError=o,this.onCaughtError=l,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=_,this.incompleteTransitions=new Map}function Dm(e,t,a,n,o,l,m,y,_,B,ee,oe){return e=new F0(e,t,a,m,_,B,ee,oe,y),t=1,l===!0&&(t|=24),l=Jt(3,null,null,t),e.current=l,l.stateNode=e,t=Ul(),t.refCount++,e.pooledCache=t,t.refCount++,l.memoizedState={element:n,isDehydrated:a,cache:t},Jl(l),e}function Wm(e){return e?(e=Ga,e):Ga}function $m(e,t,a,n,o,l){o=Wm(o),n.context===null?n.context=o:n.pendingContext=o,n=aa(t),n.payload={element:a},l=l===void 0?null:l,l!==null&&(n.callback=l),a=na(e,n,t),a!==null&&(Ht(a,e,t),Qn(a,e,t))}function Mm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function pc(e,t){Mm(e,t),(e=e.alternate)&&Mm(e,t)}function Bm(e){if(e.tag===13||e.tag===31){var t=Ca(e,67108864);t!==null&&Ht(t,e,67108864),pc(e,67108864)}}function Hm(e){if(e.tag===13||e.tag===31){var t=Gt();t=ll(t);var a=Ca(e,t);a!==null&&Ht(a,e,t),pc(e,t)}}var Bi=!0;function D0(e,t,a,n){var o=U.T;U.T=null;var l=ce.p;try{ce.p=2,mc(e,t,a,n)}finally{ce.p=l,U.T=o}}function W0(e,t,a,n){var o=U.T;U.T=null;var l=ce.p;try{ce.p=8,mc(e,t,a,n)}finally{ce.p=l,U.T=o}}function mc(e,t,a,n){if(Bi){var o=fc(n);if(o===null)Gs(e,t,n,Hi,a),qm(e,n);else if(M0(o,e,t,a,n))n.stopPropagation();else if(qm(e,n),t&4&&-1<$0.indexOf(e)){for(;o!==null;){var l=Ba(o);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var m=wa(l.pendingLanes);if(m!==0){var y=l;for(y.pendingLanes|=2,y.entangledLanes|=2;m;){var _=1<<31-xe(m);y.entanglements[1]|=_,m&=~_}Cr(l),(Xe&6)===0&&(Ni=S()+500,go(0))}}break;case 31:case 13:y=Ca(l,2),y!==null&&Ht(y,l,2),zi(),pc(l,2)}if(l=fc(n),l===null&&Gs(e,t,n,Hi,a),l===o)break;o=l}o!==null&&n.stopPropagation()}else Gs(e,t,n,null,a)}}function fc(e){return e=hl(e),gc(e)}var Hi=null;function gc(e){if(Hi=null,e=Ma(e),e!==null){var t=u(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=b(t),e!==null)return e;e=null}else if(a===31){if(e=v(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Hi=e,null}function Um(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(w()){case F:return 2;case q:return 8;case se:case Ce:return 32;case Pe:return 268435456;default:return 32}default:return 32}}var hc=!1,ga=null,ha=null,ba=null,jo=new Map,ko=new Map,xa=[],$0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function qm(e,t){switch(e){case"focusin":case"focusout":ga=null;break;case"dragenter":case"dragleave":ha=null;break;case"mouseover":case"mouseout":ba=null;break;case"pointerover":case"pointerout":jo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ko.delete(t.pointerId)}}function So(e,t,a,n,o,l){return e===null||e.nativeEvent!==l?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:l,targetContainers:[o]},t!==null&&(t=Ba(t),t!==null&&Bm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function M0(e,t,a,n,o){switch(t){case"focusin":return ga=So(ga,e,t,a,n,o),!0;case"dragenter":return ha=So(ha,e,t,a,n,o),!0;case"mouseover":return ba=So(ba,e,t,a,n,o),!0;case"pointerover":var l=o.pointerId;return jo.set(l,So(jo.get(l)||null,e,t,a,n,o)),!0;case"gotpointercapture":return l=o.pointerId,ko.set(l,So(ko.get(l)||null,e,t,a,n,o)),!0}return!1}function Ym(e){var t=Ma(e.target);if(t!==null){var a=u(t);if(a!==null){if(t=a.tag,t===13){if(t=b(a),t!==null){e.blockedOn=t,id(e.priority,function(){Hm(a)});return}}else if(t===31){if(t=v(a),t!==null){e.blockedOn=t,id(e.priority,function(){Hm(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ui(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=fc(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);gl=n,a.target.dispatchEvent(n),gl=null}else return t=Ba(a),t!==null&&Bm(t),e.blockedOn=a,!1;t.shift()}return!0}function Vm(e,t,a){Ui(e)&&a.delete(t)}function B0(){hc=!1,ga!==null&&Ui(ga)&&(ga=null),ha!==null&&Ui(ha)&&(ha=null),ba!==null&&Ui(ba)&&(ba=null),jo.forEach(Vm),ko.forEach(Vm)}function qi(e,t){e.blockedOn===t&&(e.blockedOn=null,hc||(hc=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,B0)))}var Yi=null;function Jm(e){Yi!==e&&(Yi=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Yi===e&&(Yi=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],o=e[t+2];if(typeof n!="function"){if(gc(n||a)===null)continue;break}var l=Ba(a);l!==null&&(e.splice(t,3),t-=3,fs(l,{pending:!0,data:o,method:a.method,action:n},n,o))}}))}function Sn(e){function t(_){return qi(_,e)}ga!==null&&qi(ga,e),ha!==null&&qi(ha,e),ba!==null&&qi(ba,e),jo.forEach(t),ko.forEach(t);for(var a=0;a<xa.length;a++){var n=xa[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<xa.length&&(a=xa[0],a.blockedOn===null);)Ym(a),a.blockedOn===null&&xa.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var o=a[n],l=a[n+1],m=o[Ft]||null;if(typeof l=="function")m||Jm(a);else if(m){var y=null;if(l&&l.hasAttribute("formAction")){if(o=l,m=l[Ft]||null)y=m.formAction;else if(gc(o)!==null)continue}else y=m.action;typeof y=="function"?a[n+1]=y:(a.splice(n,3),n-=3),Jm(a)}}}function Km(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(m){return o=m})},focusReset:"manual",scroll:"manual"})}function t(){o!==null&&(o(),o=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),o!==null&&(o(),o=null)}}}function bc(e){this._internalRoot=e}Vi.prototype.render=bc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=Gt();$m(a,n,e,t,null,null)},Vi.prototype.unmount=bc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;$m(e.current,2,null,e,null,null),zi(),t[$a]=null}};function Vi(e){this._internalRoot=e}Vi.prototype.unstable_scheduleHydration=function(e){if(e){var t=od();e={blockedOn:null,target:e,priority:t};for(var a=0;a<xa.length&&t!==0&&t<xa[a].priority;a++);xa.splice(a,0,e),a===0&&Ym(e)}};var Xm=d.version;if(Xm!=="19.2.3")throw Error(c(527,Xm,"19.2.3"));ce.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=h(t),e=e!==null?x(e):null,e=e===null?null:e.stateNode,e};var H0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ji=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ji.isDisabled&&Ji.supportsFiber)try{he=Ji.inject(H0),Ne=Ji}catch{}}return Co.createRoot=function(e,t){if(!p(e))throw Error(c(299));var a=!1,n="",o=ap,l=np,m=op;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(m=t.onRecoverableError)),t=Dm(e,1,!1,null,null,a,n,null,o,l,m,Km),e[$a]=t.current,Qs(e),new bc(t)},Co.hydrateRoot=function(e,t,a){if(!p(e))throw Error(c(299));var n=!1,o="",l=ap,m=np,y=op,_=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(o=a.identifierPrefix),a.onUncaughtError!==void 0&&(l=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(y=a.onRecoverableError),a.formState!==void 0&&(_=a.formState)),t=Dm(e,1,!0,t,a??null,n,o,_,l,m,y,Km),t.context=Wm(null),a=t.current,n=Gt(),n=ll(n),o=aa(n),o.callback=null,na(a,o,n),a=n,t.current.lanes=a,Rn(t,a),Cr(t),e[$a]=t.current,Qs(e),new Vi(t)},Co.version="19.2.3",Co}var uf;function G0(){if(uf)return xc.exports;uf=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(d){console.error(d)}}return i(),xc.exports=Q0(),xc.exports}var eb=G0(),pf="popstate";function tb(i={}){function d(c,p){let{pathname:u,search:b,hash:v}=c.location;return Oc("",{pathname:u,search:b,hash:v},p.state&&p.state.usr||null,p.state&&p.state.key||"default")}function s(c,p){return typeof p=="string"?p:_o(p)}return ab(d,s,null,i)}function dt(i,d){if(i===!1||i===null||typeof i>"u")throw new Error(d)}function ur(i,d){if(!i){typeof console<"u"&&console.warn(d);try{throw new Error(d)}catch{}}}function rb(){return Math.random().toString(36).substring(2,10)}function mf(i,d){return{usr:i.state,key:i.key,idx:d}}function Oc(i,d,s=null,c){return{pathname:typeof i=="string"?i:i.pathname,search:"",hash:"",...typeof d=="string"?En(d):d,state:s,key:d&&d.key||c||rb()}}function _o({pathname:i="/",search:d="",hash:s=""}){return d&&d!=="?"&&(i+=d.charAt(0)==="?"?d:"?"+d),s&&s!=="#"&&(i+=s.charAt(0)==="#"?s:"#"+s),i}function En(i){let d={};if(i){let s=i.indexOf("#");s>=0&&(d.hash=i.substring(s),i=i.substring(0,s));let c=i.indexOf("?");c>=0&&(d.search=i.substring(c),i=i.substring(0,c)),i&&(d.pathname=i)}return d}function ab(i,d,s,c={}){let{window:p=document.defaultView,v5Compat:u=!1}=c,b=p.history,v="POP",f=null,h=x();h==null&&(h=0,b.replaceState({...b.state,idx:h},""));function x(){return(b.state||{idx:null}).idx}function k(){v="POP";let N=x(),P=N==null?null:N-h;h=N,f&&f({action:v,location:$.location,delta:P})}function C(N,P){v="PUSH";let E=Oc($.location,N,P);h=x()+1;let ne=mf(E,h),R=$.createHref(E);try{b.pushState(ne,"",R)}catch(T){if(T instanceof DOMException&&T.name==="DataCloneError")throw T;p.location.assign(R)}u&&f&&f({action:v,location:$.location,delta:1})}function W(N,P){v="REPLACE";let E=Oc($.location,N,P);h=x();let ne=mf(E,h),R=$.createHref(E);b.replaceState(ne,"",R),u&&f&&f({action:v,location:$.location,delta:0})}function G(N){return nb(N)}let $={get action(){return v},get location(){return i(p,b)},listen(N){if(f)throw new Error("A history only accepts one active listener");return p.addEventListener(pf,k),f=N,()=>{p.removeEventListener(pf,k),f=null}},createHref(N){return d(p,N)},createURL:G,encodeLocation(N){let P=G(N);return{pathname:P.pathname,search:P.search,hash:P.hash}},push:C,replace:W,go(N){return b.go(N)}};return $}function nb(i,d=!1){let s="http://localhost";typeof window<"u"&&(s=window.location.origin!=="null"?window.location.origin:window.location.href),dt(s,"No window.location.(origin|href) available to create URL");let c=typeof i=="string"?i:_o(i);return c=c.replace(/ $/,"%20"),!d&&c.startsWith("//")&&(c=s+c),new URL(c,s)}function qf(i,d,s="/"){return ob(i,d,s,!1)}function ob(i,d,s,c){let p=typeof d=="string"?En(d):d,u=Jr(p.pathname||"/",s);if(u==null)return null;let b=Yf(i);ib(b);let v=null;for(let f=0;v==null&&f<b.length;++f){let h=bb(u);v=gb(b[f],h,c)}return v}function Yf(i,d=[],s=[],c="",p=!1){let u=(b,v,f=p,h)=>{let x={relativePath:h===void 0?b.path||"":h,caseSensitive:b.caseSensitive===!0,childrenIndex:v,route:b};if(x.relativePath.startsWith("/")){if(!x.relativePath.startsWith(c)&&f)return;dt(x.relativePath.startsWith(c),`Absolute route path "${x.relativePath}" nested under path "${c}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),x.relativePath=x.relativePath.slice(c.length)}let k=Vr([c,x.relativePath]),C=s.concat(x);b.children&&b.children.length>0&&(dt(b.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${k}".`),Yf(b.children,d,C,k,f)),!(b.path==null&&!b.index)&&d.push({path:k,score:mb(k,b.index),routesMeta:C})};return i.forEach((b,v)=>{if(b.path===""||!b.path?.includes("?"))u(b,v);else for(let f of Vf(b.path))u(b,v,!0,f)}),d}function Vf(i){let d=i.split("/");if(d.length===0)return[];let[s,...c]=d,p=s.endsWith("?"),u=s.replace(/\?$/,"");if(c.length===0)return p?[u,""]:[u];let b=Vf(c.join("/")),v=[];return v.push(...b.map(f=>f===""?u:[u,f].join("/"))),p&&v.push(...b),v.map(f=>i.startsWith("/")&&f===""?"/":f)}function ib(i){i.sort((d,s)=>d.score!==s.score?s.score-d.score:fb(d.routesMeta.map(c=>c.childrenIndex),s.routesMeta.map(c=>c.childrenIndex)))}var lb=/^:[\w-]+$/,sb=3,cb=2,db=1,ub=10,pb=-2,ff=i=>i==="*";function mb(i,d){let s=i.split("/"),c=s.length;return s.some(ff)&&(c+=pb),d&&(c+=cb),s.filter(p=>!ff(p)).reduce((p,u)=>p+(lb.test(u)?sb:u===""?db:ub),c)}function fb(i,d){return i.length===d.length&&i.slice(0,-1).every((s,c)=>s===d[c])?i[i.length-1]-d[d.length-1]:0}function gb(i,d,s=!1){let{routesMeta:c}=i,p={},u="/",b=[];for(let v=0;v<c.length;++v){let f=c[v],h=v===c.length-1,x=u==="/"?d:d.slice(u.length)||"/",k=Qi({path:f.relativePath,caseSensitive:f.caseSensitive,end:h},x),C=f.route;if(!k&&h&&s&&!c[c.length-1].route.index&&(k=Qi({path:f.relativePath,caseSensitive:f.caseSensitive,end:!1},x)),!k)return null;Object.assign(p,k.params),b.push({params:p,pathname:Vr([u,k.pathname]),pathnameBase:wb(Vr([u,k.pathnameBase])),route:C}),k.pathnameBase!=="/"&&(u=Vr([u,k.pathnameBase]))}return b}function Qi(i,d){typeof i=="string"&&(i={path:i,caseSensitive:!1,end:!0});let[s,c]=hb(i.path,i.caseSensitive,i.end),p=d.match(s);if(!p)return null;let u=p[0],b=u.replace(/(.)\/+$/,"$1"),v=p.slice(1);return{params:c.reduce((f,{paramName:h,isOptional:x},k)=>{if(h==="*"){let W=v[k]||"";b=u.slice(0,u.length-W.length).replace(/(.)\/+$/,"$1")}const C=v[k];return x&&!C?f[h]=void 0:f[h]=(C||"").replace(/%2F/g,"/"),f},{}),pathname:u,pathnameBase:b,pattern:i}}function hb(i,d=!1,s=!0){ur(i==="*"||!i.endsWith("*")||i.endsWith("/*"),`Route path "${i}" will be treated as if it were "${i.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${i.replace(/\*$/,"/*")}".`);let c=[],p="^"+i.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,b,v)=>(c.push({paramName:b,isOptional:v!=null}),v?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return i.endsWith("*")?(c.push({paramName:"*"}),p+=i==="*"||i==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):s?p+="\\/*$":i!==""&&i!=="/"&&(p+="(?:(?=\\/|$))"),[new RegExp(p,d?void 0:"i"),c]}function bb(i){try{return i.split("/").map(d=>decodeURIComponent(d).replace(/\//g,"%2F")).join("/")}catch(d){return ur(!1,`The URL path "${i}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${d}).`),i}}function Jr(i,d){if(d==="/")return i;if(!i.toLowerCase().startsWith(d.toLowerCase()))return null;let s=d.endsWith("/")?d.length-1:d.length,c=i.charAt(s);return c&&c!=="/"?null:i.slice(s)||"/"}var xb=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function yb(i,d="/"){let{pathname:s,search:c="",hash:p=""}=typeof i=="string"?En(i):i,u;return s?(s=s.replace(/\/\/+/g,"/"),s.startsWith("/")?u=gf(s.substring(1),"/"):u=gf(s,d)):u=d,{pathname:u,search:jb(c),hash:kb(p)}}function gf(i,d){let s=d.replace(/\/+$/,"").split("/");return i.split("/").forEach(c=>{c===".."?s.length>1&&s.pop():c!=="."&&s.push(c)}),s.length>1?s.join("/"):"/"}function vc(i,d,s,c){return`Cannot include a '${i}' character in a manually specified \`to.${d}\` field [${JSON.stringify(c)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function vb(i){return i.filter((d,s)=>s===0||d.route.path&&d.route.path.length>0)}function Uc(i){let d=vb(i);return d.map((s,c)=>c===d.length-1?s.pathname:s.pathnameBase)}function qc(i,d,s,c=!1){let p;typeof i=="string"?p=En(i):(p={...i},dt(!p.pathname||!p.pathname.includes("?"),vc("?","pathname","search",p)),dt(!p.pathname||!p.pathname.includes("#"),vc("#","pathname","hash",p)),dt(!p.search||!p.search.includes("#"),vc("#","search","hash",p)));let u=i===""||p.pathname==="",b=u?"/":p.pathname,v;if(b==null)v=s;else{let k=d.length-1;if(!c&&b.startsWith("..")){let C=b.split("/");for(;C[0]==="..";)C.shift(),k-=1;p.pathname=C.join("/")}v=k>=0?d[k]:"/"}let f=yb(p,v),h=b&&b!=="/"&&b.endsWith("/"),x=(u||b===".")&&s.endsWith("/");return!f.pathname.endsWith("/")&&(h||x)&&(f.pathname+="/"),f}var Vr=i=>i.join("/").replace(/\/\/+/g,"/"),wb=i=>i.replace(/\/+$/,"").replace(/^\/*/,"/"),jb=i=>!i||i==="?"?"":i.startsWith("?")?i:"?"+i,kb=i=>!i||i==="#"?"":i.startsWith("#")?i:"#"+i,Sb=class{constructor(i,d,s,c=!1){this.status=i,this.statusText=d||"",this.internal=c,s instanceof Error?(this.data=s.toString(),this.error=s):this.data=s}};function Nb(i){return i!=null&&typeof i.status=="number"&&typeof i.statusText=="string"&&typeof i.internal=="boolean"&&"data"in i}function Cb(i){return i.map(d=>d.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var Jf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Kf(i,d){let s=i;if(typeof s!="string"||!xb.test(s))return{absoluteURL:void 0,isExternal:!1,to:s};let c=s,p=!1;if(Jf)try{let u=new URL(window.location.href),b=s.startsWith("//")?new URL(u.protocol+s):new URL(s),v=Jr(b.pathname,d);b.origin===u.origin&&v!=null?s=v+b.search+b.hash:p=!0}catch{ur(!1,`<Link to="${s}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:c,isExternal:p,to:s}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Xf=["POST","PUT","PATCH","DELETE"];new Set(Xf);var zb=["GET",...Xf];new Set(zb);var Tn=g.createContext(null);Tn.displayName="DataRouter";var al=g.createContext(null);al.displayName="DataRouterState";var Eb=g.createContext(!1),Zf=g.createContext({isTransitioning:!1});Zf.displayName="ViewTransition";var Tb=g.createContext(new Map);Tb.displayName="Fetchers";var _b=g.createContext(null);_b.displayName="Await";var er=g.createContext(null);er.displayName="Navigation";var Ro=g.createContext(null);Ro.displayName="Location";var pr=g.createContext({outlet:null,matches:[],isDataRoute:!1});pr.displayName="Route";var Yc=g.createContext(null);Yc.displayName="RouteError";var Qf="REACT_ROUTER_ERROR",Pb="REDIRECT",Ob="ROUTE_ERROR_RESPONSE";function Ab(i){if(i.startsWith(`${Qf}:${Pb}:{`))try{let d=JSON.parse(i.slice(28));if(typeof d=="object"&&d&&typeof d.status=="number"&&typeof d.statusText=="string"&&typeof d.location=="string"&&typeof d.reloadDocument=="boolean"&&typeof d.replace=="boolean")return d}catch{}}function Rb(i){if(i.startsWith(`${Qf}:${Ob}:{`))try{let d=JSON.parse(i.slice(40));if(typeof d=="object"&&d&&typeof d.status=="number"&&typeof d.statusText=="string")return new Sb(d.status,d.statusText,d.data)}catch{}}function Lb(i,{relative:d}={}){dt(_n(),"useHref() may be used only in the context of a <Router> component.");let{basename:s,navigator:c}=g.useContext(er),{hash:p,pathname:u,search:b}=Lo(i,{relative:d}),v=u;return s!=="/"&&(v=u==="/"?s:Vr([s,u])),c.createHref({pathname:v,search:b,hash:p})}function _n(){return g.useContext(Ro)!=null}function wr(){return dt(_n(),"useLocation() may be used only in the context of a <Router> component."),g.useContext(Ro).location}var Gf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function eg(i){g.useContext(er).static||g.useLayoutEffect(i)}function At(){let{isDataRoute:i}=g.useContext(pr);return i?Xb():Ib()}function Ib(){dt(_n(),"useNavigate() may be used only in the context of a <Router> component.");let i=g.useContext(Tn),{basename:d,navigator:s}=g.useContext(er),{matches:c}=g.useContext(pr),{pathname:p}=wr(),u=JSON.stringify(Uc(c)),b=g.useRef(!1);return eg(()=>{b.current=!0}),g.useCallback((v,f={})=>{if(ur(b.current,Gf),!b.current)return;if(typeof v=="number"){s.go(v);return}let h=qc(v,JSON.parse(u),p,f.relative==="path");i==null&&d!=="/"&&(h.pathname=h.pathname==="/"?d:Vr([d,h.pathname])),(f.replace?s.replace:s.push)(h,f.state,f)},[d,s,u,p,i])}var Fb=g.createContext(null);function Db(i){let d=g.useContext(pr).outlet;return g.useMemo(()=>d&&g.createElement(Fb.Provider,{value:i},d),[d,i])}function Vc(){let{matches:i}=g.useContext(pr),d=i[i.length-1];return d?d.params:{}}function Lo(i,{relative:d}={}){let{matches:s}=g.useContext(pr),{pathname:c}=wr(),p=JSON.stringify(Uc(s));return g.useMemo(()=>qc(i,JSON.parse(p),c,d==="path"),[i,p,c,d])}function Wb(i,d){return tg(i,d)}function tg(i,d,s,c,p){dt(_n(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:u}=g.useContext(er),{matches:b}=g.useContext(pr),v=b[b.length-1],f=v?v.params:{},h=v?v.pathname:"/",x=v?v.pathnameBase:"/",k=v&&v.route;{let E=k&&k.path||"";ag(h,!k||E.endsWith("*")||E.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${h}" (under <Route path="${E}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${E}"> to <Route path="${E==="/"?"*":`${E}/*`}">.`)}let C=wr(),W;if(d){let E=typeof d=="string"?En(d):d;dt(x==="/"||E.pathname?.startsWith(x),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${x}" but pathname "${E.pathname}" was given in the \`location\` prop.`),W=E}else W=C;let G=W.pathname||"/",$=G;if(x!=="/"){let E=x.replace(/^\//,"").split("/");$="/"+G.replace(/^\//,"").split("/").slice(E.length).join("/")}let N=qf(i,{pathname:$});ur(k||N!=null,`No routes matched location "${W.pathname}${W.search}${W.hash}" `),ur(N==null||N[N.length-1].route.element!==void 0||N[N.length-1].route.Component!==void 0||N[N.length-1].route.lazy!==void 0,`Matched leaf route at location "${W.pathname}${W.search}${W.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let P=Ub(N&&N.map(E=>Object.assign({},E,{params:Object.assign({},f,E.params),pathname:Vr([x,u.encodeLocation?u.encodeLocation(E.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:E.pathname]),pathnameBase:E.pathnameBase==="/"?x:Vr([x,u.encodeLocation?u.encodeLocation(E.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:E.pathnameBase])})),b,s,c,p);return d&&P?g.createElement(Ro.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...W},navigationType:"POP"}},P):P}function $b(){let i=Kb(),d=Nb(i)?`${i.status} ${i.statusText}`:i instanceof Error?i.message:JSON.stringify(i),s=i instanceof Error?i.stack:null,c="rgba(200,200,200, 0.5)",p={padding:"0.5rem",backgroundColor:c},u={padding:"2px 4px",backgroundColor:c},b=null;return console.error("Error handled by React Router default ErrorBoundary:",i),b=g.createElement(g.Fragment,null,g.createElement("p",null,"💿 Hey developer 👋"),g.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",g.createElement("code",{style:u},"ErrorBoundary")," or"," ",g.createElement("code",{style:u},"errorElement")," prop on your route.")),g.createElement(g.Fragment,null,g.createElement("h2",null,"Unexpected Application Error!"),g.createElement("h3",{style:{fontStyle:"italic"}},d),s?g.createElement("pre",{style:p},s):null,b)}var Mb=g.createElement($b,null),rg=class extends g.Component{constructor(i){super(i),this.state={location:i.location,revalidation:i.revalidation,error:i.error}}static getDerivedStateFromError(i){return{error:i}}static getDerivedStateFromProps(i,d){return d.location!==i.location||d.revalidation!=="idle"&&i.revalidation==="idle"?{error:i.error,location:i.location,revalidation:i.revalidation}:{error:i.error!==void 0?i.error:d.error,location:d.location,revalidation:i.revalidation||d.revalidation}}componentDidCatch(i,d){this.props.onError?this.props.onError(i,d):console.error("React Router caught the following error during render",i)}render(){let i=this.state.error;if(this.context&&typeof i=="object"&&i&&"digest"in i&&typeof i.digest=="string"){const s=Rb(i.digest);s&&(i=s)}let d=i!==void 0?g.createElement(pr.Provider,{value:this.props.routeContext},g.createElement(Yc.Provider,{value:i,children:this.props.component})):this.props.children;return this.context?g.createElement(Bb,{error:i},d):d}};rg.contextType=Eb;var wc=new WeakMap;function Bb({children:i,error:d}){let{basename:s}=g.useContext(er);if(typeof d=="object"&&d&&"digest"in d&&typeof d.digest=="string"){let c=Ab(d.digest);if(c){let p=wc.get(d);if(p)throw p;let u=Kf(c.location,s);if(Jf&&!wc.get(d))if(u.isExternal||c.reloadDocument)window.location.href=u.absoluteURL||u.to;else{const b=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(u.to,{replace:c.replace}));throw wc.set(d,b),b}return g.createElement("meta",{httpEquiv:"refresh",content:`0;url=${u.absoluteURL||u.to}`})}}return i}function Hb({routeContext:i,match:d,children:s}){let c=g.useContext(Tn);return c&&c.static&&c.staticContext&&(d.route.errorElement||d.route.ErrorBoundary)&&(c.staticContext._deepestRenderedBoundaryId=d.route.id),g.createElement(pr.Provider,{value:i},s)}function Ub(i,d=[],s=null,c=null,p=null){if(i==null){if(!s)return null;if(s.errors)i=s.matches;else if(d.length===0&&!s.initialized&&s.matches.length>0)i=s.matches;else return null}let u=i,b=s?.errors;if(b!=null){let x=u.findIndex(k=>k.route.id&&b?.[k.route.id]!==void 0);dt(x>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(b).join(",")}`),u=u.slice(0,Math.min(u.length,x+1))}let v=!1,f=-1;if(s)for(let x=0;x<u.length;x++){let k=u[x];if((k.route.HydrateFallback||k.route.hydrateFallbackElement)&&(f=x),k.route.id){let{loaderData:C,errors:W}=s,G=k.route.loader&&!C.hasOwnProperty(k.route.id)&&(!W||W[k.route.id]===void 0);if(k.route.lazy||G){v=!0,f>=0?u=u.slice(0,f+1):u=[u[0]];break}}}let h=s&&c?(x,k)=>{c(x,{location:s.location,params:s.matches?.[0]?.params??{},unstable_pattern:Cb(s.matches),errorInfo:k})}:void 0;return u.reduceRight((x,k,C)=>{let W,G=!1,$=null,N=null;s&&(W=b&&k.route.id?b[k.route.id]:void 0,$=k.route.errorElement||Mb,v&&(f<0&&C===0?(ag("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),G=!0,N=null):f===C&&(G=!0,N=k.route.hydrateFallbackElement||null)));let P=d.concat(u.slice(0,C+1)),E=()=>{let ne;return W?ne=$:G?ne=N:k.route.Component?ne=g.createElement(k.route.Component,null):k.route.element?ne=k.route.element:ne=x,g.createElement(Hb,{match:k,routeContext:{outlet:x,matches:P,isDataRoute:s!=null},children:ne})};return s&&(k.route.ErrorBoundary||k.route.errorElement||C===0)?g.createElement(rg,{location:s.location,revalidation:s.revalidation,component:$,error:W,children:E(),routeContext:{outlet:null,matches:P,isDataRoute:!0},onError:h}):E()},null)}function Jc(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function qb(i){let d=g.useContext(Tn);return dt(d,Jc(i)),d}function Yb(i){let d=g.useContext(al);return dt(d,Jc(i)),d}function Vb(i){let d=g.useContext(pr);return dt(d,Jc(i)),d}function Kc(i){let d=Vb(i),s=d.matches[d.matches.length-1];return dt(s.route.id,`${i} can only be used on routes that contain a unique "id"`),s.route.id}function Jb(){return Kc("useRouteId")}function Kb(){let i=g.useContext(Yc),d=Yb("useRouteError"),s=Kc("useRouteError");return i!==void 0?i:d.errors?.[s]}function Xb(){let{router:i}=qb("useNavigate"),d=Kc("useNavigate"),s=g.useRef(!1);return eg(()=>{s.current=!0}),g.useCallback(async(c,p={})=>{ur(s.current,Gf),s.current&&(typeof c=="number"?await i.navigate(c):await i.navigate(c,{fromRouteId:d,...p}))},[i,d])}var hf={};function ag(i,d,s){!d&&!hf[i]&&(hf[i]=!0,ur(!1,s))}g.memo(Zb);function Zb({routes:i,future:d,state:s,onError:c}){return tg(i,void 0,s,c,d)}function Qb({to:i,replace:d,state:s,relative:c}){dt(_n(),"<Navigate> may be used only in the context of a <Router> component.");let{static:p}=g.useContext(er);ur(!p,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:u}=g.useContext(pr),{pathname:b}=wr(),v=At(),f=qc(i,Uc(u),b,c==="path"),h=JSON.stringify(f);return g.useEffect(()=>{v(JSON.parse(h),{replace:d,state:s,relative:c})},[v,h,c,d,s]),null}function bf(i){return Db(i.context)}function Te(i){dt(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Gb({basename:i="/",children:d=null,location:s,navigationType:c="POP",navigator:p,static:u=!1,unstable_useTransitions:b}){dt(!_n(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let v=i.replace(/^\/*/,"/"),f=g.useMemo(()=>({basename:v,navigator:p,static:u,unstable_useTransitions:b,future:{}}),[v,p,u,b]);typeof s=="string"&&(s=En(s));let{pathname:h="/",search:x="",hash:k="",state:C=null,key:W="default"}=s,G=g.useMemo(()=>{let $=Jr(h,v);return $==null?null:{location:{pathname:$,search:x,hash:k,state:C,key:W},navigationType:c}},[v,h,x,k,C,W,c]);return ur(G!=null,`<Router basename="${v}"> is not able to match the URL "${h}${x}${k}" because it does not start with the basename, so the <Router> won't render anything.`),G==null?null:g.createElement(er.Provider,{value:f},g.createElement(Ro.Provider,{children:d,value:G}))}function ex({children:i,location:d}){return Wb(Ac(i),d)}function Ac(i,d=[]){let s=[];return g.Children.forEach(i,(c,p)=>{if(!g.isValidElement(c))return;let u=[...d,p];if(c.type===g.Fragment){s.push.apply(s,Ac(c.props.children,u));return}dt(c.type===Te,`[${typeof c.type=="string"?c.type:c.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),dt(!c.props.index||!c.props.children,"An index route cannot have child routes.");let b={id:c.props.id||u.join("-"),caseSensitive:c.props.caseSensitive,element:c.props.element,Component:c.props.Component,index:c.props.index,path:c.props.path,middleware:c.props.middleware,loader:c.props.loader,action:c.props.action,hydrateFallbackElement:c.props.hydrateFallbackElement,HydrateFallback:c.props.HydrateFallback,errorElement:c.props.errorElement,ErrorBoundary:c.props.ErrorBoundary,hasErrorBoundary:c.props.hasErrorBoundary===!0||c.props.ErrorBoundary!=null||c.props.errorElement!=null,shouldRevalidate:c.props.shouldRevalidate,handle:c.props.handle,lazy:c.props.lazy};c.props.children&&(b.children=Ac(c.props.children,u)),s.push(b)}),s}var Xi="get",Zi="application/x-www-form-urlencoded";function nl(i){return typeof HTMLElement<"u"&&i instanceof HTMLElement}function tx(i){return nl(i)&&i.tagName.toLowerCase()==="button"}function rx(i){return nl(i)&&i.tagName.toLowerCase()==="form"}function ax(i){return nl(i)&&i.tagName.toLowerCase()==="input"}function nx(i){return!!(i.metaKey||i.altKey||i.ctrlKey||i.shiftKey)}function ox(i,d){return i.button===0&&(!d||d==="_self")&&!nx(i)}function Rc(i=""){return new URLSearchParams(typeof i=="string"||Array.isArray(i)||i instanceof URLSearchParams?i:Object.keys(i).reduce((d,s)=>{let c=i[s];return d.concat(Array.isArray(c)?c.map(p=>[s,p]):[[s,c]])},[]))}function ix(i,d){let s=Rc(i);return d&&d.forEach((c,p)=>{s.has(p)||d.getAll(p).forEach(u=>{s.append(p,u)})}),s}var Ki=null;function lx(){if(Ki===null)try{new FormData(document.createElement("form"),0),Ki=!1}catch{Ki=!0}return Ki}var sx=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function jc(i){return i!=null&&!sx.has(i)?(ur(!1,`"${i}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Zi}"`),null):i}function cx(i,d){let s,c,p,u,b;if(rx(i)){let v=i.getAttribute("action");c=v?Jr(v,d):null,s=i.getAttribute("method")||Xi,p=jc(i.getAttribute("enctype"))||Zi,u=new FormData(i)}else if(tx(i)||ax(i)&&(i.type==="submit"||i.type==="image")){let v=i.form;if(v==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let f=i.getAttribute("formaction")||v.getAttribute("action");if(c=f?Jr(f,d):null,s=i.getAttribute("formmethod")||v.getAttribute("method")||Xi,p=jc(i.getAttribute("formenctype"))||jc(v.getAttribute("enctype"))||Zi,u=new FormData(v,i),!lx()){let{name:h,type:x,value:k}=i;if(x==="image"){let C=h?`${h}.`:"";u.append(`${C}x`,"0"),u.append(`${C}y`,"0")}else h&&u.append(h,k)}}else{if(nl(i))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');s=Xi,c=null,p=Zi,b=i}return u&&p==="text/plain"&&(b=u,u=void 0),{action:c,method:s.toLowerCase(),encType:p,formData:u,body:b}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Xc(i,d){if(i===!1||i===null||typeof i>"u")throw new Error(d)}function dx(i,d,s,c){let p=typeof i=="string"?new URL(i,typeof window>"u"?"server://singlefetch/":window.location.origin):i;return s?p.pathname.endsWith("/")?p.pathname=`${p.pathname}_.${c}`:p.pathname=`${p.pathname}.${c}`:p.pathname==="/"?p.pathname=`_root.${c}`:d&&Jr(p.pathname,d)==="/"?p.pathname=`${d.replace(/\/$/,"")}/_root.${c}`:p.pathname=`${p.pathname.replace(/\/$/,"")}.${c}`,p}async function ux(i,d){if(i.id in d)return d[i.id];try{let s=await import(i.module);return d[i.id]=s,s}catch(s){return console.error(`Error loading route module \`${i.module}\`, reloading page...`),console.error(s),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function px(i){return i==null?!1:i.href==null?i.rel==="preload"&&typeof i.imageSrcSet=="string"&&typeof i.imageSizes=="string":typeof i.rel=="string"&&typeof i.href=="string"}async function mx(i,d,s){let c=await Promise.all(i.map(async p=>{let u=d.routes[p.route.id];if(u){let b=await ux(u,s);return b.links?b.links():[]}return[]}));return bx(c.flat(1).filter(px).filter(p=>p.rel==="stylesheet"||p.rel==="preload").map(p=>p.rel==="stylesheet"?{...p,rel:"prefetch",as:"style"}:{...p,rel:"prefetch"}))}function xf(i,d,s,c,p,u){let b=(f,h)=>s[h]?f.route.id!==s[h].route.id:!0,v=(f,h)=>s[h].pathname!==f.pathname||s[h].route.path?.endsWith("*")&&s[h].params["*"]!==f.params["*"];return u==="assets"?d.filter((f,h)=>b(f,h)||v(f,h)):u==="data"?d.filter((f,h)=>{let x=c.routes[f.route.id];if(!x||!x.hasLoader)return!1;if(b(f,h)||v(f,h))return!0;if(f.route.shouldRevalidate){let k=f.route.shouldRevalidate({currentUrl:new URL(p.pathname+p.search+p.hash,window.origin),currentParams:s[0]?.params||{},nextUrl:new URL(i,window.origin),nextParams:f.params,defaultShouldRevalidate:!0});if(typeof k=="boolean")return k}return!0}):[]}function fx(i,d,{includeHydrateFallback:s}={}){return gx(i.map(c=>{let p=d.routes[c.route.id];if(!p)return[];let u=[p.module];return p.clientActionModule&&(u=u.concat(p.clientActionModule)),p.clientLoaderModule&&(u=u.concat(p.clientLoaderModule)),s&&p.hydrateFallbackModule&&(u=u.concat(p.hydrateFallbackModule)),p.imports&&(u=u.concat(p.imports)),u}).flat(1))}function gx(i){return[...new Set(i)]}function hx(i){let d={},s=Object.keys(i).sort();for(let c of s)d[c]=i[c];return d}function bx(i,d){let s=new Set;return new Set(d),i.reduce((c,p)=>{let u=JSON.stringify(hx(p));return s.has(u)||(s.add(u),c.push({key:u,link:p})),c},[])}function ng(){let i=g.useContext(Tn);return Xc(i,"You must render this element inside a <DataRouterContext.Provider> element"),i}function xx(){let i=g.useContext(al);return Xc(i,"You must render this element inside a <DataRouterStateContext.Provider> element"),i}var Zc=g.createContext(void 0);Zc.displayName="FrameworkContext";function og(){let i=g.useContext(Zc);return Xc(i,"You must render this element inside a <HydratedRouter> element"),i}function yx(i,d){let s=g.useContext(Zc),[c,p]=g.useState(!1),[u,b]=g.useState(!1),{onFocus:v,onBlur:f,onMouseEnter:h,onMouseLeave:x,onTouchStart:k}=d,C=g.useRef(null);g.useEffect(()=>{if(i==="render"&&b(!0),i==="viewport"){let $=P=>{P.forEach(E=>{b(E.isIntersecting)})},N=new IntersectionObserver($,{threshold:.5});return C.current&&N.observe(C.current),()=>{N.disconnect()}}},[i]),g.useEffect(()=>{if(c){let $=setTimeout(()=>{b(!0)},100);return()=>{clearTimeout($)}}},[c]);let W=()=>{p(!0)},G=()=>{p(!1),b(!1)};return s?i!=="intent"?[u,C,{}]:[u,C,{onFocus:zo(v,W),onBlur:zo(f,G),onMouseEnter:zo(h,W),onMouseLeave:zo(x,G),onTouchStart:zo(k,W)}]:[!1,C,{}]}function zo(i,d){return s=>{i&&i(s),s.defaultPrevented||d(s)}}function vx({page:i,...d}){let{router:s}=ng(),c=g.useMemo(()=>qf(s.routes,i,s.basename),[s.routes,i,s.basename]);return c?g.createElement(jx,{page:i,matches:c,...d}):null}function wx(i){let{manifest:d,routeModules:s}=og(),[c,p]=g.useState([]);return g.useEffect(()=>{let u=!1;return mx(i,d,s).then(b=>{u||p(b)}),()=>{u=!0}},[i,d,s]),c}function jx({page:i,matches:d,...s}){let c=wr(),{future:p,manifest:u,routeModules:b}=og(),{basename:v}=ng(),{loaderData:f,matches:h}=xx(),x=g.useMemo(()=>xf(i,d,h,u,c,"data"),[i,d,h,u,c]),k=g.useMemo(()=>xf(i,d,h,u,c,"assets"),[i,d,h,u,c]),C=g.useMemo(()=>{if(i===c.pathname+c.search+c.hash)return[];let $=new Set,N=!1;if(d.forEach(E=>{let ne=u.routes[E.route.id];!ne||!ne.hasLoader||(!x.some(R=>R.route.id===E.route.id)&&E.route.id in f&&b[E.route.id]?.shouldRevalidate||ne.hasClientLoader?N=!0:$.add(E.route.id))}),$.size===0)return[];let P=dx(i,v,p.unstable_trailingSlashAwareDataRequests,"data");return N&&$.size>0&&P.searchParams.set("_routes",d.filter(E=>$.has(E.route.id)).map(E=>E.route.id).join(",")),[P.pathname+P.search]},[v,p.unstable_trailingSlashAwareDataRequests,f,c,u,x,d,i,b]),W=g.useMemo(()=>fx(k,u),[k,u]),G=wx(k);return g.createElement(g.Fragment,null,C.map($=>g.createElement("link",{key:$,rel:"prefetch",as:"fetch",href:$,...s})),W.map($=>g.createElement("link",{key:$,rel:"modulepreload",href:$,...s})),G.map(({key:$,link:N})=>g.createElement("link",{key:$,nonce:s.nonce,...N,crossOrigin:N.crossOrigin??s.crossOrigin})))}function kx(...i){return d=>{i.forEach(s=>{typeof s=="function"?s(d):s!=null&&(s.current=d)})}}var Sx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Sx&&(window.__reactRouterVersion="7.13.0")}catch{}function Nx({basename:i,children:d,unstable_useTransitions:s,window:c}){let p=g.useRef();p.current==null&&(p.current=tb({window:c,v5Compat:!0}));let u=p.current,[b,v]=g.useState({action:u.action,location:u.location}),f=g.useCallback(h=>{s===!1?v(h):g.startTransition(()=>v(h))},[s]);return g.useLayoutEffect(()=>u.listen(f),[u,f]),g.createElement(Gb,{basename:i,children:d,location:b.location,navigationType:b.action,navigator:u,unstable_useTransitions:s})}var ig=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,qe=g.forwardRef(function({onClick:i,discover:d="render",prefetch:s="none",relative:c,reloadDocument:p,replace:u,state:b,target:v,to:f,preventScrollReset:h,viewTransition:x,unstable_defaultShouldRevalidate:k,...C},W){let{basename:G,unstable_useTransitions:$}=g.useContext(er),N=typeof f=="string"&&ig.test(f),P=Kf(f,G);f=P.to;let E=Lb(f,{relative:c}),[ne,R,T]=yx(s,C),Z=Ex(f,{replace:u,state:b,target:v,preventScrollReset:h,relative:c,viewTransition:x,unstable_defaultShouldRevalidate:k,unstable_useTransitions:$});function L(H){i&&i(H),H.defaultPrevented||Z(H)}let z=g.createElement("a",{...C,...T,href:P.absoluteURL||E,onClick:P.isExternal||p?i:L,ref:kx(W,R),target:v,"data-discover":!N&&d==="render"?"true":void 0});return ne&&!N?g.createElement(g.Fragment,null,z,g.createElement(vx,{page:E})):z});qe.displayName="Link";var Lc=g.forwardRef(function({"aria-current":i="page",caseSensitive:d=!1,className:s="",end:c=!1,style:p,to:u,viewTransition:b,children:v,...f},h){let x=Lo(u,{relative:f.relative}),k=wr(),C=g.useContext(al),{navigator:W,basename:G}=g.useContext(er),$=C!=null&&Ax(x)&&b===!0,N=W.encodeLocation?W.encodeLocation(x).pathname:x.pathname,P=k.pathname,E=C&&C.navigation&&C.navigation.location?C.navigation.location.pathname:null;d||(P=P.toLowerCase(),E=E?E.toLowerCase():null,N=N.toLowerCase()),E&&G&&(E=Jr(E,G)||E);const ne=N!=="/"&&N.endsWith("/")?N.length-1:N.length;let R=P===N||!c&&P.startsWith(N)&&P.charAt(ne)==="/",T=E!=null&&(E===N||!c&&E.startsWith(N)&&E.charAt(N.length)==="/"),Z={isActive:R,isPending:T,isTransitioning:$},L=R?i:void 0,z;typeof s=="function"?z=s(Z):z=[s,R?"active":null,T?"pending":null,$?"transitioning":null].filter(Boolean).join(" ");let H=typeof p=="function"?p(Z):p;return g.createElement(qe,{...f,"aria-current":L,className:z,ref:h,style:H,to:u,viewTransition:b},typeof v=="function"?v(Z):v)});Lc.displayName="NavLink";var Cx=g.forwardRef(({discover:i="render",fetcherKey:d,navigate:s,reloadDocument:c,replace:p,state:u,method:b=Xi,action:v,onSubmit:f,relative:h,preventScrollReset:x,viewTransition:k,unstable_defaultShouldRevalidate:C,...W},G)=>{let{unstable_useTransitions:$}=g.useContext(er),N=Px(),P=Ox(v,{relative:h}),E=b.toLowerCase()==="get"?"get":"post",ne=typeof v=="string"&&ig.test(v),R=T=>{if(f&&f(T),T.defaultPrevented)return;T.preventDefault();let Z=T.nativeEvent.submitter,L=Z?.getAttribute("formmethod")||b,z=()=>N(Z||T.currentTarget,{fetcherKey:d,method:L,navigate:s,replace:p,state:u,relative:h,preventScrollReset:x,viewTransition:k,unstable_defaultShouldRevalidate:C});$&&s!==!1?g.startTransition(()=>z()):z()};return g.createElement("form",{ref:G,method:E,action:P,onSubmit:c?f:R,...W,"data-discover":!ne&&i==="render"?"true":void 0})});Cx.displayName="Form";function zx(i){return`${i} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function lg(i){let d=g.useContext(Tn);return dt(d,zx(i)),d}function Ex(i,{target:d,replace:s,state:c,preventScrollReset:p,relative:u,viewTransition:b,unstable_defaultShouldRevalidate:v,unstable_useTransitions:f}={}){let h=At(),x=wr(),k=Lo(i,{relative:u});return g.useCallback(C=>{if(ox(C,d)){C.preventDefault();let W=s!==void 0?s:_o(x)===_o(k),G=()=>h(i,{replace:W,state:c,preventScrollReset:p,relative:u,viewTransition:b,unstable_defaultShouldRevalidate:v});f?g.startTransition(()=>G()):G()}},[x,h,k,s,c,d,i,p,u,b,v,f])}function sg(i){ur(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let d=g.useRef(Rc(i)),s=g.useRef(!1),c=wr(),p=g.useMemo(()=>ix(c.search,s.current?null:d.current),[c.search]),u=At(),b=g.useCallback((v,f)=>{const h=Rc(typeof v=="function"?v(new URLSearchParams(p)):v);s.current=!0,u("?"+h,f)},[u,p]);return[p,b]}var Tx=0,_x=()=>`__${String(++Tx)}__`;function Px(){let{router:i}=lg("useSubmit"),{basename:d}=g.useContext(er),s=Jb(),c=i.fetch,p=i.navigate;return g.useCallback(async(u,b={})=>{let{action:v,method:f,encType:h,formData:x,body:k}=cx(u,d);if(b.navigate===!1){let C=b.fetcherKey||_x();await c(C,s,b.action||v,{unstable_defaultShouldRevalidate:b.unstable_defaultShouldRevalidate,preventScrollReset:b.preventScrollReset,formData:x,body:k,formMethod:b.method||f,formEncType:b.encType||h,flushSync:b.flushSync})}else await p(b.action||v,{unstable_defaultShouldRevalidate:b.unstable_defaultShouldRevalidate,preventScrollReset:b.preventScrollReset,formData:x,body:k,formMethod:b.method||f,formEncType:b.encType||h,replace:b.replace,state:b.state,fromRouteId:s,flushSync:b.flushSync,viewTransition:b.viewTransition})},[c,p,d,s])}function Ox(i,{relative:d}={}){let{basename:s}=g.useContext(er),c=g.useContext(pr);dt(c,"useFormAction must be used inside a RouteContext");let[p]=c.matches.slice(-1),u={...Lo(i||".",{relative:d})},b=wr();if(i==null){u.search=b.search;let v=new URLSearchParams(u.search),f=v.getAll("index");if(f.some(h=>h==="")){v.delete("index"),f.filter(x=>x).forEach(x=>v.append("index",x));let h=v.toString();u.search=h?`?${h}`:""}}return(!i||i===".")&&p.route.index&&(u.search=u.search?u.search.replace(/^\?/,"?index&"):"?index"),s!=="/"&&(u.pathname=u.pathname==="/"?s:Vr([s,u.pathname])),_o(u)}function Ax(i,{relative:d}={}){let s=g.useContext(Zf);dt(s!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:c}=lg("useViewTransitionState"),p=Lo(i,{relative:d});if(!s.isTransitioning)return!1;let u=Jr(s.currentLocation.pathname,c)||s.currentLocation.pathname,b=Jr(s.nextLocation.pathname,c)||s.nextLocation.pathname;return Qi(p.pathname,b)!=null||Qi(p.pathname,u)!=null}const Rx=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Lx=i=>i.replace(/^([A-Z])|[\s-_]+(\w)/g,(d,s,c)=>c?c.toUpperCase():s.toLowerCase()),yf=i=>{const d=Lx(i);return d.charAt(0).toUpperCase()+d.slice(1)},cg=(...i)=>i.filter((d,s,c)=>!!d&&d.trim()!==""&&c.indexOf(d)===s).join(" ").trim(),Ix=i=>{for(const d in i)if(d.startsWith("aria-")||d==="role"||d==="title")return!0};var Fx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Dx=g.forwardRef(({color:i="currentColor",size:d=24,strokeWidth:s=2,absoluteStrokeWidth:c,className:p="",children:u,iconNode:b,...v},f)=>g.createElement("svg",{ref:f,...Fx,width:d,height:d,stroke:i,strokeWidth:c?Number(s)*24/Number(d):s,className:cg("lucide",p),...!u&&!Ix(v)&&{"aria-hidden":"true"},...v},[...b.map(([h,x])=>g.createElement(h,x)),...Array.isArray(u)?u:[u]])),Qe=(i,d)=>{const s=g.forwardRef(({className:c,...p},u)=>g.createElement(Dx,{ref:u,iconNode:d,className:cg(`lucide-${Rx(yf(i))}`,`lucide-${i}`,c),...p}));return s.displayName=yf(i),s},Wx=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],$x=Qe("arrow-left",Wx),Mx=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],vf=Qe("chevron-down",Mx),Bx=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],dg=Qe("chevron-left",Bx),Hx=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ug=Qe("chevron-right",Hx),Ux=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],qx=Qe("credit-card",Ux),Yx=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],pg=Qe("eye-off",Yx),Vx=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],mg=Qe("eye",Vx),Jx=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],Kx=Qe("facebook",Jx),Xx=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],Zx=Qe("headphones",Xx),Qx=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],fg=Qe("heart",Qx),Gx=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],e1=Qe("instagram",Gx),t1=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],r1=Qe("linkedin",t1),a1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],gg=Qe("lock",a1),n1=[["path",{d:"m10 17 5-5-5-5",key:"1bsop3"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}]],o1=Qe("log-in",n1),i1=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],Qc=Qe("mail",i1),l1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],s1=Qe("map-pin",l1),c1=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],d1=Qe("menu",c1),u1=[["path",{d:"M5 12h14",key:"1ays0h"}]],p1=Qe("minus",u1),m1=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],hg=Qe("phone",m1),f1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],g1=Qe("plus",f1),h1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],b1=Qe("rotate-ccw",h1),x1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],y1=Qe("search",x1),v1=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],bg=Qe("shopping-cart",v1),w1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],j1=Qe("star",w1),k1=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],xg=Qe("trash-2",k1),S1=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],N1=Qe("truck",S1),C1=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],z1=Qe("twitter",C1),E1=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Ic=Qe("user",E1),T1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],yg=Qe("x",T1),_1=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],vg=Qe("zap",_1),P1="/electrifit/assets/logo-DnYa8Dgs.gif",wf=window.location.hostname,kc=window.location.port,O1=window.location.pathname,Pn=window.location.origin,On=wf==="localhost"||wf==="127.0.0.1",wg=kc==="5173"||kc==="4173"||kc==="5174",A1=()=>{if(O1.startsWith("/electrifit"))return"/electrifit";const i=Array.from(document.scripts).map(d=>d.src).find(d=>d.includes("/assets/"));if(i)try{const d=new URL(i,Pn),s=d.pathname.indexOf("/assets/");if(s>0)return d.pathname.slice(0,s)}catch{}return""},Po=A1();let Fc;wg&&On?Fc="http://127.0.0.1:8000":Fc=`${Pn}${Po}`;const Gc=`${Pn}${Po}`,R1=`${Gc}/backend/api`,L1=`${Gc}/api`,I1=`${Pn}/backend/api`,F1=`${Pn}/api`,D1=Po?`${Po}/backend/api`:"/electrifit/backend/api",jg=wg&&On?D1:`${Pn}${Po}/backend/api`,fe=On?jg:R1,kg=On?jg:L1,mt=fe;async function W1(i,d={}){const s=i.replace(/^\/+/,""),c=[fe,kg];On||c.push(I1,F1);const p=Array.from(new Set(c.filter(Boolean)));let u=null;for(const b of p){const v=`${b}/${s}`;try{const f=await fetch(v,d),h=f.headers.get("Content-Type")||"",x=/application\/json|text\/json|application\/javascript/.test(h.toLowerCase());if((f.ok||f.status===401||f.status===400||f.status===403)&&x)return f;if(f.ok&&!x){u=new Error(`Non-JSON response from ${v}`);continue}if(![404,500,502,503,504].includes(f.status))return f;u=new Error(`HTTP ${f.status} ${f.statusText} on ${v}`)}catch(f){u=f}}throw u||new Error("Unable to reach the API endpoint")}const Cn=On?Fc:Gc,$1=i=>{const d=i.split("/"),s=[];for(const c of d)if(!(!c||c===".")){if(c===".."){s.length>0&&s.pop();continue}s.push(c)}return"/"+s.join("/")},Le=i=>{if(!i)return"";const d=i.toString().trim();if(/^https?:\/\//i.test(d))return d;const s=$1(d.startsWith("/")?d:`/${d}`),c=(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&window.location.port==="5173",p=window.location.origin;if(s.startsWith("/uploads/")||s.startsWith("/backend/uploads/")){const u=s.replace(/^\/backend/,"");return c?`${p}${u}`:`${Cn}${u}`}return s.startsWith("/backend/")||s.startsWith("/api/")?c?`${p}${s}`:`${Cn}${s}`:c?`${p}${s}`:`${Cn}${s}`},M1=({onProfileClick:i,onSearch:d,cartCount:s=0})=>{const[c,p]=g.useState(""),[u,b]=g.useState([]),[v,f]=g.useState(!1),[h,x]=g.useState(!1),[k,C]=g.useState(!1),[W,G]=g.useState(!1),[$,N]=g.useState(!1),[P,E]=g.useState(!1),[ne,R]=g.useState([]),[T,Z]=g.useState([]),[L,z]=g.useState([]),[H,me]=g.useState(null),[_e,ke]=g.useState([]),K=At(),ye=()=>{H&&(clearTimeout(H),me(null))},ve=()=>{ye(),N(!0)},U=()=>{ye();const te=setTimeout(()=>{N(!1)},130);me(te)};ht.useEffect(()=>()=>{ye()},[]);const ce=localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId"),pe=localStorage.getItem("userName")||"User",Q=te=>te?te.startsWith("http")||te.startsWith("data:")?te:te.startsWith("/assets/")?te.replace("/assets/","/"):te.startsWith("/")?te:te.startsWith("uploads/")?Le(te):`/${te}`:"/bulb-1.avif",X=te=>{const ge=te.slice(0,8);for(;ge.length<8;)ge.push(null);return ge},j=(te,ge)=>te?r.jsxs(qe,{to:`/product/${te.seo_url||te.slug||te.id}`,className:"mega-product-card",onClick:()=>x(!1),children:[r.jsx("img",{src:Q(te.image),alt:te.name}),r.jsxs("div",{className:"mega-product-card-info",children:[r.jsx("div",{className:"mega-product-card-title",children:te.name}),r.jsxs("div",{className:"mega-product-card-price",children:["₹",te.price?.toFixed?te.price.toFixed(2):te.price]})]})]},te.id):r.jsxs("div",{className:"mega-product-card placeholder",children:[r.jsx("div",{className:"placeholder-image"}),r.jsx("div",{className:"placeholder-text"})]},`empty-${ge}`),O=()=>{localStorage.removeItem("userLoggedIn"),localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("userEmail"),localStorage.removeItem("user"),C(!1),alert("✅ Logged out successfully!"),K("/login")},re=te=>{te.preventDefault(),c.trim()&&(d(c),K(`/search?q=${c}`),p(""),x(!1))};ht.useEffect(()=>{const te=async()=>{try{const J=await(await fetch(`${mt}/categories.php`)).json();J.success&&R(J.data||[])}catch(J){console.error("Categories load failed",J)}},ge=async()=>{try{const J=await(await fetch(`${mt}/products.php?limit=1000`)).json();if(J.success){const Ee=J.data||[];ke(Ee);const de=(Ge,It)=>Ge?Array.isArray(Ge)?Ge.some(tr=>String(tr).toLowerCase().includes(It)):String(Ge).toLowerCase().includes(It):!1,Ze=Ee.filter(Ge=>de(Ge.home_sections,"top")).slice(0,8),qt=Ee.filter(Ge=>de(Ge.home_sections,"featured")||de(Ge.home_sections,"lightning")).slice(0,8),Pt=Ze.length?Ze:Ee.slice(0,8),Rt=qt.length?qt:Ee.filter(Ge=>!Ze.includes(Ge)).slice(0,8);Z(Pt),z(Rt.length?Rt:Ee.slice(0,8))}}catch(J){console.error("Products load failed",J)}};te(),ge()},[]),g.useEffect(()=>{if(c.trim().length>0){const te=_e.filter(ge=>ge.name.toLowerCase().includes(c.toLowerCase())||ge.sku?.toLowerCase().includes(c.toLowerCase())).slice(0,8);b(te),f(!0)}else b([]),f(!1)},[c,_e]);const le=te=>{K(`/product/${te.seo_url||te.slug||te.id}`),p(""),f(!1)};return r.jsxs("header",{style:{position:"sticky",top:0,zIndex:1e3,boxShadow:"0 2px 12px rgba(0,0,0,0.08)",backgroundColor:"#1f3a87"},children:[r.jsx("style",{children:`
        .header-wrapper {
          max-width: 1150px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .header-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 0;
          gap: 20px;
        }

        .logo-section {
          flex-shrink: 0;
          background: white;
          padding: 0;
          border-radius: 6px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .logo-section img {
          height: auto;
          width: 75px;
        }

        .search-section {
          flex: 1;
          max-width: 500px;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: white;
          border-radius: 4px;
          padding: 8px 12px;
          border: none;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .search-box:focus-within {
          box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
        }

        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-size: 14px;
          padding: 0 12px;
          color: #333;
        }

        .search-box input::placeholder {
          color: #999;
        }

        .search-icon {
          color: #999;
          cursor: pointer;
        }

        .search-section {
          position: relative;
        }

        .search-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border: 1px solid #e2e8f0;
          border-top: none;
          border-radius: 0 0 4px 4px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          max-height: 400px;
          overflow-y: auto;
          z-index: 1000;
          margin-top: -4px;
        }

        .search-dropdown-item {
          display: flex;
          align-items: center;
          padding: 10px 12px;
          border-bottom: 1px solid #f0f0f0;
          cursor: pointer;
          transition: background-color 0.2s ease;
        }

        .search-dropdown-item:hover {
          background-color: #f8f9fa;
        }

        .search-dropdown-item:last-child {
          border-bottom: none;
        }

        .search-dropdown-item-image {
          width: 40px;
          height: 40px;
          object-fit: cover;
          border-radius: 4px;
          margin-right: 12px;
          flex-shrink: 0;
          background-color: #f0f0f0;
        }

        .search-dropdown-item-info {
          flex: 1;
          min-width: 0;
        }

        .search-dropdown-item-name {
          font-size: 14px;
          font-weight: 500;
          color: #1f3a87;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }

        .search-dropdown-item-price {
          font-size: 12px;
          color: #0ba0cd;
          font-weight: 600;
        }

        .actions-section {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .action-btn {
          position: relative;
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
        }

        .action-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        .user-menu-wrapper {
          position: relative;
        }

        .user-dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          min-width: 280px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          transform: translateY(-10px);
          z-index: 2000;
          margin-top: 8px;
          overflow: hidden;
        }

        .user-menu-wrapper:hover .user-dropdown-menu,
        .user-dropdown-menu.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .user-dropdown-header {
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          padding: 16px;
          border-bottom: 2px solid #e2e8f0;
        }

        .user-dropdown-header .user-name {
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .user-dropdown-header .user-avatar {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          flex-shrink: 0;
        }

        .user-dropdown-header .user-email {
          font-size: 12px;
          opacity: 0.9;
          margin-top: 4px;
        }

        .user-dropdown-links {
          padding: 8px 0;
        }

        .user-dropdown-links a,
        .user-dropdown-links button {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 12px 16px;
          border: none;
          background: transparent;
          color: #333;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
          border-bottom: 1px solid #f0f0f0;
        }

        .user-dropdown-links a:last-child,
        .user-dropdown-links button:last-child {
          border-bottom: none;
        }

        .user-dropdown-links a:hover,
        .user-dropdown-links button:hover {
          background: #f8fafc;
          color: #0ba0cd;
          padding-left: 20px;
        }

        .user-dropdown-links a svg,
        .user-dropdown-links button svg {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
          color: inherit;
        }

        .logout-btn {
          background: #fee2e2 !important;
          color: #dc2626 !important;
          border-top: 2px solid #e2e8f0 !important;
          border-radius: 0 !important;
          padding: 12px 16px !important;
          font-weight: 600 !important;
        }

        .logout-btn:hover {
          background: #fecaca !important;
          color: #b91c1c !important;
        }

        .cart-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: #ff5252;
          color: white;
          border-radius: 50%;
          width: 22px;
          height: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: bold;
        }

        .nav-section {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 40px;
          padding: 16px 0;
          background: white;
          border-radius: 0;
          margin: 0;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          width: 100vw;
          margin-left: calc(-50vw + 50%);
          margin-top: 0;
          z-index: 1500;
        }

        .nav-dropdown {
          position: static;
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 0;
        }

        .nav-links {
          display: flex;
          gap: 40px;
          justify-content: flex-start;
          align-items: center;
          width: 100%;
          max-width: 1150px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .nav-links a {
          color: #1f3a87;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-links a:hover {
          color: #0ba0cd;
        }

        .nav-dropdown {
          position: relative;
          display: flex;
          align-items: center;
          gap: 6px;
          margin: 0;
        }

        .dropdown-toggle {
          color: #1f3a87;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          letter-spacing: 0.5px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 4px;
          cursor: pointer;
        }

        .dropdown-toggle:hover {
          color: #0ba0cd;
        }

        .dropdown-menu-custom {
          position: absolute;
          top: 100%;
          left: 0;
          background: white;
          border: 1px solid #e0e0e0;
          border-radius: 6px;
          min-width: 180px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          opacity: 0;
          visibility: hidden;
          transition: all 0.3s ease;
          transform: translateY(-10px);
          z-index: 1000;
          margin-top: 8px;
        }

        .nav-dropdown:hover .dropdown-menu-custom {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-menu-custom a {
          display: block;
          padding: 12px 16px;
          color: #1f3a87;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.2s ease;
          border-bottom: 1px solid #f0f0f0;
        }

        .dropdown-menu-custom a:last-child {
          border-bottom: none;
        }

        .dropdown-menu-custom a:hover {
          background: #f5f5f5;
          color: #0ba0cd;
          padding-left: 20px;
        }

        .nav-dropdown {
          position: relative;
        }

        .mega-menu {
          position: absolute;
          top: calc(100% + 4px);
          left: 36vw;
          width: 100vw;
          max-width: 100vw;
          transform: translateX(-50%);
          background: #ffffff;
          border: 1px solid #e2e8f0;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          z-index: 9999;
          display: block;
          padding: 14px 0;
          box-sizing: border-box;
          overflow: visible;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .mega-menu-inner {
          width: min(1150px, 100%);
          max-width: 1150px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 40%) minmax(0, 40%) minmax(0, 20%);
          gap: 14px;
          align-items: start;
        }

        .mega-column {
          background: #ffffff;
          border: 1px solid #f0f4f8;
          border-radius: 8px;
          padding: 16px;
          box-sizing: border-box;
          min-height: 240px;
          width: 100%;
          max-width: none;
        }

        .mega-column:last-child {
          width: 100%;
          max-width: none;
        }

        .mega-column-full {
          flex: 1 1 100%;
          background: #ffffff;
          border: 1px solid #f0f4f8;
          border-radius: 8px;
          padding: 10px;
          box-sizing: border-box;
        }

        .nav-section .nav-dropdown:hover .mega-menu {
          display: block !important;
        }

        @media (max-width: 1024px) {
          .nav-section .mega-menu {
            position: static;
            width: 100%;
            transform: none;
            border: 1px solid #e2e8f0;
            margin-top: 8px;
            padding: 12px 16px;
            gap: 12px;
          }

          .mega-column,
          .mega-column-full {
            width: 100%;
            border: none;
            margin-bottom: 8px;
            padding: 8px;
          }

          .product-grid,
          .product-list {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 8px;
          }

          .categories-grid {
            grid-template-columns: repeat(3, minmax(100px, 1fr));
          }

          .mega-category-card {
            min-height: 84px;
          }
        }

        @media (max-width: 768px) {
          .nav-section .mega-menu {
            position: static;
            min-width: 100%;
            border: 1px solid #e2e8f0;
            margin-top: 8px;
            padding: 8px;
            gap: 8px;
          }

          .product-grid,
          .product-list {
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 8px;
          }

          .categories-grid {
            grid-template-columns: repeat(2, minmax(100px, 1fr));
          }

          .mega-category-card {
            min-height: 80px;
            padding: 6px;
          }

          .mega-category-card img {
            width: 28px;
            height: 28px;
          }

          .mega-category-card div {
            font-size: 11px;
          }
        }

        .chevron-icon {
          display: inline-block;
          margin-left: 4px;
        }

        .mega-column,
        .mega-column-full {
          background: #ffffff;
          padding: 12px;
          border: 1px solid #f0f4f8;
          border-radius: 6px;
          min-height: 200px;
          width: 100%;
          max-width: none;
          box-sizing: border-box;
        }

        .mega-column-full {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          gap: 12px;
        }

        .mega-title {
          font-size: 16px;
          font-weight: 800;
          color: #0e3f90;
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 1px;
          position: relative;
          padding-bottom: 8px;
          width: 100%;
        }

        .mega-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 40px;
          height: 3px;
          background: linear-gradient(90deg, #0ba0cd, #1597d2);
          border-radius: 2px;
        }

        .mega-item {
          display: block;
          margin-bottom: 8px;
          color: #234e8b;
          text-decoration: none;
          font-size: 13px;
          transition: color 0.2s ease;
        }

        .mega-item:hover {
          color: #0b7fdd;
        }

        .product-grid,
        .product-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 10px;
          align-items: stretch;
        }

        .mega-product-card {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #f8fafc;
          border: 1px solid #e7edf8;
          border-radius: 8px;
          text-decoration: none;
          color: #1f3a87;
          transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
          width: 100%;
          box-sizing: border-box;
        }

        .mega-product-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 16px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .mega-product-card img {
          width: 86px;
          height: 86px;
          object-fit: contain;
          border-radius: 6px;
          background: #ffffff;
          padding: 8px;
          flex-shrink: 0;
        }

        .mega-product-card-info {
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 6px;
          text-align: left;
          min-width: 0;
          width: 100%;
        }

        .mega-product-card-title {
          font-size: 14px;
          font-weight: 700;
          color: #1f3a87;
          line-height: 1;
          overflow-wrap: anywhere;
          white-space: normal;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          max-height: 2.4em;
        }

        .mega-product-card-price {
          font-size: 15px;
          font-weight: 700;
          color: #0b3f8f;
          white-space: nowrap;
          margin-top: 12px;
        }

        .mega-product-row:hover {
          transform: translateY(-1px);
          box-shadow: 0 3px 8px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .mega-product-row img {
          width: 60px;
          height: 60px;
          object-fit: contain;
          border-radius: 4px;
          flex-shrink: 0;
        }

        .mega-product-row-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
          min-width: 0;
        }

        .mega-product-row-title {
          font-size: 13px;
          font-weight: 600;
          color: #1f3a87;
          white-space: normal;
          overflow-wrap: anywhere;
          overflow: hidden;
          text-overflow: ellipsis;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          line-height: 1.2;
          margin-bottom: 2px;
        }

        .mega-product-row-price {
          font-size: 14px;
          font-weight: 700;
          color: #0b3f8f;
        }

        .placeholder {
          border-color: #e5e7eb;
          background: #f9fafb;
          opacity: 0.7;
        }

        .placeholder-image {
          width: 100%;
          height: 120px;
          background: #e2e8f0;
          border-radius: 4px;
        }

        .placeholder-text {
          width: 80%;
          height: 16px;
          background: #e2e8f0;
          border-radius: 4px;
          margin-top: 8px;
        }

        .product-name {
          font-size: 10px;
          font-weight: 600;
          color: #0e3f90;
          text-align: left;
          line-height: 1.1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          flex: 1;
        }

        .product-price {
          font-size: 11px;
          font-weight: 700;
          color: #1597d2;
          white-space: nowrap;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(110px, 1fr));
          gap: 10px;
          align-items: stretch;
          width: 92%;
          margin: 0 auto;
          margin-left: 0%;
          padding: 4px 0 0;
        }

        .mega-category-card {
          background: #f7fbff;
          border: 1px solid #dde7f3;
          border-radius: 10px;
          padding: 0;
          text-decoration: none;
          color: #1f3a87;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          transition: all 0.25s ease;
          min-height: 100px;
          max-height: 120px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 1px 10px rgba(31, 58, 135, 0.1);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .mega-category-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.35), rgba(255, 255, 255, 0.2));
          opacity: 0.8;
          transition: opacity 0.25s ease;
        }

        .mega-category-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(31, 58, 135, 0.25);
          border-color: #0ba0cd;
        }

        .mega-category-card .category-title {
          position: relative;
          z-index: 2;
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.75px;
          margin: 10px 8px 10px;
          color: #ffffff;
          text-align: center;
          line-height: 1.1;
          background: rgba(8, 48, 112, 0.45);
          padding: 4px 6px;
          border-radius: 4px;
        }

        .mega-category-card .category-title:hover,
        .mega-category-card:hover .category-title {
          background: rgba(9, 68, 150, 0.6);
        }

        .mega-empty {
          color: #777;
          font-size: 13px;
        }

        .admin-btn {
          background: #0066cc;
          color: white;
          border: none;
          padding: 6px 16px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
          transition: background 0.2s ease;
          margin-left: auto;
        }

        .admin-btn:hover {
          background: #0052a3;
        }

        .menu-toggle {
          display: none;
          border: none;
          background: transparent;
          padding: 8px;
          cursor: pointer;
          color: white;
        }

        @media (max-width: 768px) {
          .header-top {
            gap: 12px;
            flex-wrap: wrap;
          }

          .search-section {
            max-width: none;
            order: 3;
            flex: 1;
          }

          .logo-section {
            order: 1;
          }

          .actions-section {
            order: 2;
          }

          .menu-toggle {
            display: flex;
          }

          .nav-section {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-bottom: none;
            flex-direction: column;
            gap: 12px;
            padding: 28px;
            margin-top: 10px;
            z-index: 999;
            border-radius: 0;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            width: 100%;
            margin-left: 0;
            margin-right: 0;
          }

          .main-nav {
            display: none;
          }

          .nav-section.open {
            display: flex;
          }

          .nav-links {
            flex-direction: column;
            gap: 12px !important;
            width: 100%;
            max-width: none;
          }

          .nav-links a {
            font-size: 15px;
          }

          .admin-btn {
            margin-left: 0;
            width: 100%;
          }
        }
      `}),r.jsxs("div",{className:"header-wrapper",children:[r.jsxs("div",{className:"header-top",children:[r.jsx(qe,{to:"/",className:"logo-section",children:r.jsx("img",{src:P1,alt:"Electrifit Logo"})}),r.jsxs("form",{onSubmit:re,className:"search-section",children:[r.jsxs("div",{className:"search-box",children:[r.jsx("input",{type:"text",placeholder:"What 4 keyword do u search",value:c,onChange:te=>p(te.target.value)}),r.jsx(y1,{size:18,className:"search-icon",onClick:re})]}),v&&u.length>0&&r.jsx("div",{className:"search-dropdown",children:u.map(te=>r.jsxs("div",{className:"search-dropdown-item",onClick:()=>le(te),children:[r.jsx("img",{src:te.image?Le(te.image):"/bulb-1.avif",alt:te.name,className:"search-dropdown-item-image"}),r.jsxs("div",{className:"search-dropdown-item-info",children:[r.jsx("div",{className:"search-dropdown-item-name",children:te.name}),r.jsxs("div",{className:"search-dropdown-item-price",children:["₹",parseFloat(te.price)?.toFixed(2)||"0.00"]})]})]},te.id))})]}),r.jsxs("div",{className:"actions-section",children:[r.jsx(qe,{to:"/favorites",className:"action-btn",title:"Favorites",children:r.jsx(fg,{size:20})}),r.jsxs(qe,{to:"/cart",className:"action-btn",title:"Shopping Cart",children:[r.jsx(bg,{size:20}),s>0&&r.jsx("div",{className:"cart-badge",children:s})]}),ce?r.jsxs("div",{className:"user-menu-wrapper",children:[r.jsx("button",{className:"action-btn",title:"Account",onClick:()=>C(!k),children:r.jsx(Ic,{size:20})}),r.jsxs("div",{className:`user-dropdown-menu ${k?"open":""}`,children:[r.jsx("div",{className:"user-dropdown-header",children:r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[r.jsx("div",{className:"user-avatar",children:"👤"}),r.jsxs("div",{children:[r.jsx("div",{className:"user-name",children:pe}),r.jsx("div",{className:"user-email",children:localStorage.getItem("userEmail")||"user@email.com"})]})]})}),r.jsxs("div",{className:"user-dropdown-links",children:[r.jsxs(qe,{to:"/my-orders?tab=orders",onClick:()=>C(!1),children:[r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}),r.jsx("path",{d:"M6 4h12"}),r.jsx("path",{d:"M6 20h12"})]}),"My Orders"]}),r.jsxs(qe,{to:"/my-orders?tab=profile",onClick:()=>C(!1),children:[r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),"Account Settings"]}),r.jsxs(qe,{to:"/favorites",onClick:()=>C(!1),children:[r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),"My Wishlist"]}),r.jsxs("button",{className:"logout-btn",onClick:O,children:[r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"lucide lucide-log-out",children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("polyline",{points:"16 17 21 12 16 7"}),r.jsx("line",{x1:"21",y1:"12",x2:"9",y2:"12"})]}),"Logout"]})]})]})]}):r.jsx("button",{className:"action-btn",onClick:i,title:"Account",children:r.jsx(Ic,{size:20})}),r.jsx("button",{className:"menu-toggle",onClick:()=>x(!h),children:h?r.jsx(yg,{size:20}):r.jsx(d1,{size:20})})]})]}),r.jsx("nav",{className:`nav-section ${h?"open":""}`,children:r.jsxs("div",{className:"nav-links",children:[r.jsx(qe,{to:"/",onClick:()=>x(!1),children:"HOME"}),r.jsxs("div",{className:"nav-dropdown",onMouseEnter:ve,onMouseLeave:U,children:[r.jsxs("div",{className:"dropdown-toggle",children:["SHOP",r.jsx(vf,{size:14,className:"chevron-icon"})]}),$&&r.jsx("div",{className:"mega-menu",onMouseEnter:ve,onMouseLeave:U,children:r.jsxs("div",{className:"mega-menu-inner",children:[r.jsxs("div",{className:"mega-column",children:[r.jsx("div",{className:"mega-title",children:"Top Products"}),r.jsx("div",{className:"product-list",children:X(T).map((te,ge)=>j(te,ge))})]}),r.jsxs("div",{className:"mega-column",children:[r.jsx("div",{className:"mega-title",children:"Featured Products"}),r.jsx("div",{className:"product-list",children:X(L).map((te,ge)=>j(te,ge))})]}),r.jsxs("div",{className:"mega-column",children:[r.jsx("div",{className:"mega-title",children:"Quick Links"}),r.jsx(qe,{to:"/shop",className:"mega-item",onClick:()=>x(!1),children:"All products"}),r.jsx(qe,{to:"/categories",className:"mega-item",onClick:()=>x(!1),children:"All categories"}),r.jsx(qe,{to:"/brands",className:"mega-item",onClick:()=>x(!1),children:"Brands"})]})]})})]}),r.jsxs("div",{className:"nav-dropdown",onMouseEnter:()=>{ye(),E(!0)},onMouseLeave:()=>{const te=setTimeout(()=>{E(!1)},130);me(te)},children:[r.jsxs("div",{className:"dropdown-toggle",children:["CATEGORIES",r.jsx(vf,{size:14,className:"chevron-icon"})]}),P&&r.jsx("div",{className:"mega-menu",onMouseEnter:()=>{ye(),E(!0)},onMouseLeave:()=>{const te=setTimeout(()=>{E(!1)},130);me(te)},children:r.jsxs("div",{className:"mega-column-full",children:[r.jsx("div",{className:"mega-title",children:"All Categories"}),ne.length?r.jsx("div",{className:"categories-grid",children:ne.map(te=>r.jsx(qe,{to:`/categories/${te.slug}`,className:"category-card mega-category-card",onClick:()=>x(!1),style:{backgroundImage:`url(${Q(te.image_url)})`,backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"},children:r.jsx("div",{className:"category-title",children:te.name})},te.id))}):r.jsx("div",{className:"mega-empty",children:"No categories"})]})})]}),r.jsxs("div",{className:"nav-dropdown",children:[r.jsxs("div",{className:"dropdown-toggle",children:["PAGES ",r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"lucide lucide-chevron-down chevron-icon","aria-hidden":"true",children:r.jsx("path",{d:"m6 9 6 6 6-6"})})]}),r.jsxs("div",{className:"dropdown-menu-custom",children:[r.jsx(qe,{to:"/about",onClick:()=>x(!1),children:"About Us"}),r.jsx(qe,{to:"/faq",onClick:()=>x(!1),children:"FAQ"}),r.jsx(qe,{to:"/terms",onClick:()=>x(!1),children:"Terms & Conditions"}),r.jsx(qe,{to:"/privacy",onClick:()=>x(!1),children:"Privacy Policy"})]})]}),r.jsx(qe,{to:"/contactus",onClick:()=>x(!1),children:"CONTACT US"})]})})]})]})},B1=()=>r.jsxs("footer",{className:"bg-dark text-white py-5",children:[r.jsx("style",{children:`
        .footer-link {
          text-decoration: none;
          color: #e0e0e0;
          transition: all 0.3s ease;
        }
        .footer-link:hover {
          color: var(--secondary);
          padding-left: 5px;
        }
        .social-icon {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .social-icon:hover {
          background: var(--primary);
          transform: translateY(-3px);
        }
        .footer-title {
          color: white;
          font-weight: 700;
          margin-bottom: 15px;
          font-size: 16px;
        }
        .divider {
          border-color: rgba(255,255,255,0.1);
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
          color: #e0e0e0;
        }
      `}),r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"row g-4 mb-4",children:[r.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[r.jsx("h5",{className:"footer-title",children:"ABOUT COMPANY"}),r.jsx("p",{className:"text-white small",children:"Premium electronics and accessories at the best prices. Your trusted source for quality products and exceptional customer service since 2020."}),r.jsxs("div",{style:{display:"flex",gap:"10px",marginTop:"15px"},children:[r.jsx("div",{className:"social-icon",children:r.jsx(Kx,{size:18})}),r.jsx("div",{className:"social-icon",children:r.jsx(z1,{size:18})}),r.jsx("div",{className:"social-icon",children:r.jsx(e1,{size:18})}),r.jsx("div",{className:"social-icon",children:r.jsx(r1,{size:18})})]})]}),r.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[r.jsx("h5",{className:"footer-title",children:"QUICK LINKS"}),r.jsxs("ul",{className:"list-unstyled",children:[r.jsx("li",{className:"mb-2",children:r.jsx(qe,{to:"/about",className:"footer-link",children:"About Us"})}),r.jsx("li",{className:"mb-2",children:r.jsx(qe,{to:"/shop",className:"footer-link",children:"Shop"})}),r.jsx("li",{className:"mb-2",children:r.jsx(qe,{to:"/contactus",className:"footer-link",children:"Contact Us"})}),r.jsx("li",{className:"mb-2",children:r.jsx(qe,{to:"/faq",className:"footer-link",children:"FAQ"})})]})]}),r.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[r.jsx("h5",{className:"footer-title",children:"POLICIES"}),r.jsxs("ul",{className:"list-unstyled",children:[r.jsx("li",{className:"mb-2",children:r.jsx(qe,{to:"/terms",className:"footer-link",children:"Terms & Conditions"})}),r.jsx("li",{className:"mb-2",children:r.jsx(qe,{to:"/privacy",className:"footer-link",children:"Privacy Policy"})}),r.jsx("li",{className:"mb-2",children:r.jsx("a",{href:"#",className:"footer-link",children:"Return Policy"})}),r.jsx("li",{className:"mb-2",children:r.jsx("a",{href:"#",className:"footer-link",children:"Shipping Info"})})]})]}),r.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[r.jsx("h5",{className:"footer-title",children:"CONTACT US"}),r.jsxs("div",{className:"contact-item",children:[r.jsx(hg,{size:16}),r.jsx("span",{children:"1-800-ELECTRONICS"})]}),r.jsxs("div",{className:"contact-item",children:[r.jsx(Qc,{size:16}),r.jsx("span",{children:"support@electronics.com"})]}),r.jsxs("div",{className:"contact-item",children:[r.jsx(s1,{size:16}),r.jsx("span",{children:"123 Tech Street, Innovation City"})]})]})]}),r.jsx("hr",{className:"divider my-4"}),r.jsxs("div",{style:{background:"linear-gradient(135deg, var(--primary), var(--secondary))",padding:"30px",borderRadius:"12px",marginBottom:"30px",textAlign:"center"},children:[r.jsx("h5",{style:{marginBottom:"15px"},children:"Subscribe to Our Newsletter"}),r.jsx("p",{style:{marginBottom:"20px",opacity:.9},children:"Get exclusive deals and updates delivered to your inbox"}),r.jsxs("div",{style:{display:"flex",gap:"10px",maxWidth:"400px",margin:"0 auto"},children:[r.jsx("input",{type:"email",placeholder:"Enter your email",style:{flex:1,padding:"10px 15px",border:"none",borderRadius:"6px",outline:"none"}}),r.jsx("button",{style:{padding:"10px 20px",backgroundColor:"white",color:"var(--primary)",border:"none",borderRadius:"6px",fontWeight:"600",cursor:"pointer",transition:"all 0.3s ease"},onMouseEnter:i=>i.target.style.transform="scale(1.05)",onMouseLeave:i=>i.target.style.transform="scale(1)",children:"Subscribe"})]})]}),r.jsxs("div",{className:"row align-items-center",children:[r.jsx("div",{className:"col-md-6",children:r.jsx("p",{className:"text-white small mb-0",children:"© 2026 Electronics Store. All Rights Reserved | Made with care by Your Team"})}),r.jsx("div",{className:"col-md-6 text-md-end",children:r.jsx("p",{className:"text-white small mb-0",children:"Secure Shopping | Free Shipping Over $50 | 30-Day Returns"})})]})]})]}),H1=()=>{const[i,d]=g.useState(0),[s,c]=g.useState([]),[p,u]=g.useState(!0);g.useEffect(()=>{b()},[]);const b=async()=>{u(!0);try{console.log("Fetching sliders from:",`${fe}/sliders.php`);const x=await(await fetch(`${fe}/sliders.php`)).json();if(console.log("Slider response:",x),x.success&&x.data&&x.data.length>0){const k=x.data.filter(C=>C.image||C.video);c(k)}}catch(x){console.error("❌ Error fetching sliders:",x)}finally{u(!1)}};g.useEffect(()=>{if(s.length>0){const x=setInterval(()=>{d(k=>(k+1)%s.length)},5e3);return()=>clearInterval(x)}},[s.length]);const v=x=>{d(x)},f=()=>{d(x=>(x+1)%s.length)},h=()=>{d(x=>(x-1+s.length)%s.length)};return p?r.jsx("div",{style:{height:"70vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f8f9fa"},children:r.jsx("div",{className:"spinner-border text-primary",role:"status",children:r.jsx("span",{className:"visually-hidden",children:"Loading..."})})}):s.length===0?r.jsx("div",{style:{height:"70vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f8f9fa"},children:r.jsxs("div",{className:"text-center",children:[r.jsx("h3",{className:"text-muted",children:"No banner images available"}),r.jsx("p",{className:"text-muted",children:"Please add slider banners from the admin panel."})]})}):r.jsxs("div",{children:[r.jsx("style",{children:`
        .fullscreen-slider {
          position: relative;
          width: 100%;
          height: 70vh;
          overflow: hidden;
          background: #000;
        }

        .slide-fullscreen {
          position: absolute;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity 0.8s ease-in-out;
        }

        .slide-fullscreen.active {
          opacity: 1;
        }

        .slide-fullscreen img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .slider-nav-fullscreen {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 12px;
          z-index: 20;
        }

        .slider-dot-fullscreen {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .slider-dot-fullscreen.active {
          background-color: #fff;
          width: 32px;
          border-radius: 6px;
        }

        .slider-btn-fullscreen {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background-color: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 15;
        }

        .slider-btn-fullscreen:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-50%) scale(1.1);
        }

        .slider-prev-fullscreen {
          left: 30px;
        }

        .slider-next-fullscreen {
          right: 30px;
        }

        @media (max-width: 768px) {
          .fullscreen-slider {
            height: 50vh;
          }

          .slider-btn-fullscreen {
            width: 40px;
            height: 40px;
          }

          .slider-prev-fullscreen {
            left: 15px;
          }

          .slider-next-fullscreen {
            right: 15px;
          }

          .slider-nav-fullscreen {
            bottom: 20px;
          }
        }

        @media (max-width: 480px) {
          .fullscreen-slider {
            height: 40vh;
          }

          .slider-btn-fullscreen {
            width: 36px;
            height: 36px;
          }

          .slider-btn-fullscreen svg {
            width: 18px;
            height: 18px;
          }
        }
      `}),r.jsxs("div",{className:"fullscreen-slider",children:[s.map((x,k)=>r.jsx("div",{className:`slide-fullscreen ${k===i?"active":""}`,children:r.jsx("a",{href:x.button_link||"#",target:"_blank",rel:"noopener noreferrer",style:{width:"100%",height:"100%",display:"block"},onClick:C=>{x.button_link||C.preventDefault()},children:x.video?r.jsx("video",{src:Le(x.video),autoPlay:!0,muted:!0,loop:!0,playsInline:!0,style:{width:"100%",height:"100%",objectFit:"cover"},onError:C=>{console.error("Video load failed",C)}}):r.jsx("img",{src:Le(x.image),alt:`Banner ${k+1}`,onError:C=>{C.target.src="https://via.placeholder.com/1920x600?text=Banner+Image"},style:{width:"100%",height:"100%",objectFit:"cover"}})})},x.id)),s.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{className:"slider-btn-fullscreen slider-prev-fullscreen",onClick:h,children:r.jsx(dg,{size:24})}),r.jsx("button",{className:"slider-btn-fullscreen slider-next-fullscreen",onClick:f,children:r.jsx(ug,{size:24})}),r.jsx("div",{className:"slider-nav-fullscreen",children:s.map((x,k)=>r.jsx("div",{className:`slider-dot-fullscreen ${k===i?"active":""}`,onClick:()=>v(k)},k))})]})]})]})},dr=({children:i,style:d={},className:s=""})=>r.jsx("div",{className:s,style:{maxWidth:"1150px",margin:"0 auto",padding:"0 20px",width:"100%",...d},children:i}),U1=({brands:i=[],minItems:d=6})=>{const[s,c]=g.useState(0),[p,u]=g.useState([]);g.useEffect(()=>{if(i&&i.length>0){let h=Array.from(new Map(i.map(x=>[x.id,x])).values()).map(x=>({...x,logo:x.logo||x.image||"",name:x.name||"Brand"}));if(h.length<d){const x=Math.ceil(d/h.length);h=Array.from({length:x}).flatMap(()=>h)}h=h.slice(0,Math.max(d,h.length)),u(h);return}const f=JSON.parse(localStorage.getItem("brands")||"null");if(f&&Array.isArray(f)&&f.length>0){const h=Array.from(new Map(f.map(x=>[x.name,x])).values());u(h)}else u([{id:1,name:"Havells",logo:"https://via.placeholder.com/300x120?text=Havells"},{id:2,name:"Philips",logo:"https://via.placeholder.com/300x120?text=Philips"},{id:3,name:"Bajaj",logo:"https://via.placeholder.com/300x120?text=Bajaj"}])},[i,d]),g.useEffect(()=>{!p||p.length===0||(s<0&&c(0),s>p.length-6&&c(Math.max(0,p.length-6)))},[s,p]);const b=()=>{c(f=>Math.max(0,f-1))},v=()=>{c(f=>Math.min(p.length-6,f+1))};return r.jsxs("div",{style:{width:"100%",overflow:"hidden",position:"relative"},children:[r.jsx("style",{children:`
        .track-container { overflow: hidden; width: 100%; }
        .track { display: flex; transition: transform 0.3s ease; }
        .brand-card { flex: 0 0 calc(100% / 6); max-width: calc(100% / 6); padding: 8px; box-sizing: border-box; }
        .brand-inner {
          position: relative;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          overflow: hidden;
          min-height: 140px;
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          cursor: pointer;
        }
        .brand-inner:hover {
          transform: translateY(-6px) scale(1.03);
          box-shadow: 0 12px 24px rgba(31,58,135,0.22);
          border-color: #0ba0cd;
        }
        .brand-inner img {
          width: auto;
          height: 80px;
          max-width: 85%;
          object-fit: contain;
        }
        .brand-name {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(31,58,135,0.75);
          color: #fff;
          font-size: 0.8rem;
          font-weight: 700;
          text-align: center;
          padding: 6px 5px;
          letter-spacing: 0.3px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .brand-empty { width: 100%; text-align: center; color: #475569; font-size: 1rem; }
        .arrow, .category-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border: none;
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(31,58,135,0.35);
          transition: all 0.3s ease;
        }
        .arrow:hover, .category-arrow:hover {
          transform: translateY(-50%) scale(1.12);
          box-shadow: 0 8px 24px rgba(11,160,205,0.4);
        }
        .arrow-left, .category-arrow.left {
          left: 8px;
        }
        .arrow-right, .category-arrow.right {
          right: 8px;
        }
      `}),r.jsx("button",{className:"arrow arrow-left",onClick:b,disabled:s===0,children:"‹"}),r.jsx("button",{className:"arrow arrow-right",onClick:v,disabled:s>=p.length-6,children:"›"}),r.jsx("div",{className:"track-container",children:r.jsx("div",{className:"track",style:{transform:`translateX(-${s*100/6}%)`},children:p.map((f,h)=>{const x=f.slug||(f.name?f.name.toLowerCase().replace(/\s+/g,"-"):"");return r.jsx("div",{className:"brand-card",children:r.jsx(qe,{to:`/brands/${x}`,style:{textDecoration:"none",color:"inherit"},children:r.jsxs("div",{className:"brand-inner",children:[f.logo?r.jsx("img",{src:f.logo,alt:f.name,onError:k=>{k.target.src="https://via.placeholder.com/160x90?text=No+Logo"}}):r.jsx("div",{className:"brand-empty",children:f.name}),r.jsx("div",{className:"brand-name",children:f.name})]})})},`${f.id}-${h}`)})})})]})},q1=({onAddToCart:i})=>{const d=g.useRef(null),[s,c]=g.useState([]),[p,u]=g.useState([]),[b,v]=g.useState([]),[f,h]=g.useState([]),[x,k]=g.useState([]),[C,W]=g.useState(null),[G,$]=g.useState(null),[N,P]=g.useState(!0);g.useEffect(()=>{E()},[]);const E=async()=>{P(!0);try{console.log("API_URL:",mt);try{const T=await fetch(`${mt}/sliders.php`);if(!T.ok)throw new Error(`HTTP ${T.status}`);const Z=await T.json();Z.success&&c(Z.data)}catch(T){console.error("❌ Sliders fetch error:",T.message)}try{const T=await fetch(`${mt}/categories.php`);if(!T.ok)throw new Error(`HTTP ${T.status}`);const Z=await T.json();Z.success&&u(Z.data)}catch(T){console.error("❌ Categories fetch error:",T.message)}try{const T=await fetch(`${mt}/brands.php`);if(!T.ok)throw new Error(`HTTP ${T.status}`);const Z=await T.json();Z.success&&k(Z.data||[])}catch(T){console.error("❌ Brands fetch error:",T.message)}try{const T=await fetch(`${mt}/Banners.php?active=1&type=custom`);if(!T.ok)throw new Error(`HTTP ${T.status}`);const Z=await T.json();Z.success&&Z.data&&Z.data.length>0&&W(Z.data[0])}catch(T){console.error("❌ Promo hero banner fetch error:",T.message)}try{const T=await fetch(`${mt}/Banners.php?active=1&type=featured`);if(!T.ok)throw new Error(`HTTP ${T.status}`);const Z=await T.json();Z.success&&Z.data&&Z.data.length>0&&$(Z.data[0])}catch(T){console.error("❌ Featured section banner fetch error:",T.message)}try{const T=`${mt}/products.php?limit=100`,Z=await fetch(T);if(!Z.ok)throw new Error(`HTTP ${Z.status}`);const L=await Z.json();if(L.success&&L.data){const z=L.data.map(H=>{try{H.home_sections=H.home_sections?typeof H.home_sections=="string"?JSON.parse(H.home_sections):H.home_sections:[]}catch{H.home_sections=[]}return H});v(z.filter(H=>(H.home_sections||[]).includes("lightning_deals")).slice(0,8)),h(z.filter(H=>(H.home_sections||[]).includes("featured")).slice(0,8))}}catch(T){console.error("❌ Products fetch error for homepage sections:",T.message)}}catch(T){console.error("❌ Error fetching home data:",T)}finally{P(!1)}},ne=[{id:1,name:"Rajesh Kumar",rating:5,text:"Excellent quality products and fast delivery. Highly recommended!",location:"Mumbai"},{id:2,name:"Priya Singh",rating:5,text:"Best electrical supplies store. Great customer service and competitive prices.",location:"Delhi"},{id:3,name:"Amit Patel",rating:4.5,text:"Good variety of products. Will definitely order again.",location:"Bangalore"},{id:4,name:"Sneha Desai",rating:5,text:"Very satisfied with the purchase. Products are original and durable.",location:"Pune"}],R=T=>{d.current&&d.current.scrollBy({left:T*240,behavior:"smooth"})};return N?r.jsx("div",{style:{minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center"},children:r.jsx("div",{className:"spinner-border text-primary",role:"status",children:r.jsx("span",{className:"visually-hidden",children:"Loading..."})})}):r.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"#ffffff"},children:[r.jsx("style",{children:`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(11,160,205,0.4); }
          50% { box-shadow: 0 0 0 12px rgba(11,160,205,0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes brandFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes bannerPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.85; }
        }
        @keyframes arrowBounce {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(5px); }
        }

        .hero-slider { width: 100%; margin-bottom: 0; }

        .section-title {
          font-size: 32px;
          font-weight: 700;
          color: #1f3a87;
          margin-bottom: 40px;
          position: relative;
          padding-bottom: 16px;
        }
        .section-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border-radius: 2px;
        }

        /* ── CATEGORY SCROLL ── */
        .category-scroll-wrapper { position: relative; }

        .category-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border: none;
          color: white;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 16px rgba(31,58,135,0.35);
          transition: all 0.3s ease;
        }
        .category-arrow:hover {
          transform: translateY(-50%) scale(1.12);
          box-shadow: 0 8px 24px rgba(11,160,205,0.4);
        }
        .category-arrow.left { left: -22px; }
        .category-arrow.right { right: -22px; }

        .category-grid {
          display: flex;
          gap: 20px;
          overflow-x: auto;
          overflow-y: hidden;
          scroll-behavior: smooth;
          padding: 20px 4px;
          -webkit-overflow-scrolling: touch;
          scroll-snap-type: x mandatory;
        }
        .category-grid::-webkit-scrollbar { display: none; }
        .category-grid { -ms-overflow-style: none; scrollbar-width: none; }

        .category-card {
          height: 220px;
          min-width: 200px;
          flex-shrink: 0;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
          overflow: hidden;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-end;
          padding: 20px;
          box-shadow: 0 4px 16px rgba(0,0,0,0.12);
          scroll-snap-align: start;
          animation: fadeInUp 0.5s ease both;
        }
        .category-card:hover {
          transform: translateY(-10px) scale(1.04);
          box-shadow: 0 20px 40px rgba(0,0,0,0.22);
        }
        .category-image {
          position: absolute;
          top: 0; left: 0;
          width: 100%; height: 70%;
          object-fit: cover;
          opacity: 0.85;
          z-index: 1;
          transition: all 0.4s ease;
        }
        .category-card:hover .category-image {
          opacity: 1;
          transform: scale(1.08);
        }
        .category-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.55), transparent 60%);
          z-index: 2;
        }
        .category-name {
          position: relative;
          z-index: 3;
          color: white;
          font-size: 17px;
          font-weight: 700;
          text-align: center;
          text-shadow: 0 2px 8px rgba(0,0,0,0.4);
          letter-spacing: 0.3px;
        }

        /* ── BRANDS ── */
        .brands-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          justify-content: center;
          align-items: center;
        }
        .brand-logo-card {
          background: #fff;
          border: 2px solid #e8f4fb;
          border-radius: 14px;
          padding: 18px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-width: 140px;
          min-height: 90px;
          cursor: pointer;
          transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
          box-shadow: 0 3px 12px rgba(31,58,135,0.07);
          animation: fadeInUp 0.5s ease both;
          position: relative;
          overflow: hidden;
        }
        .brand-logo-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(31,58,135,0.04), rgba(11,160,205,0.04));
          opacity: 0;
          transition: opacity 0.3s;
        }
        .brand-logo-card:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 16px 36px rgba(11,160,205,0.22);
          border-color: #0ba0cd;
          animation: brandFloat 2s ease infinite;
        }
        .brand-logo-card:hover::before { opacity: 1; }
        .brand-logo-img {
          max-width: 100px;
          max-height: 48px;
          object-fit: contain;
          filter: grayscale(30%);
          transition: filter 0.3s;
        }
        .brand-logo-card:hover .brand-logo-img { filter: grayscale(0%); }
        .brand-name-text {
          font-size: 13px;
          font-weight: 700;
          color: #1f3a87;
          margin-top: 8px;
          letter-spacing: 0.5px;
        }
        .brand-logo-fallback {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 6px;
          letter-spacing: 1px;
        }

        /* ── LIGHTNING DEALS ── */
        .lightning-deals {
          background: linear-gradient(135deg, #e6f4ff, #d9e9f7);
          padding: 40px;
          border-radius: 16px;
          border: 2px solid #0ba0cd;
          box-shadow: 0 8px 24px rgba(11,160,205,0.12);
        }

        .deal-card {
          background: white;
          border-radius: 12px;
          overflow: visible;
          border: 2px solid #e0f0f7;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 12px rgba(11,160,205,0.08);
          animation: fadeInUp 0.5s ease both;
          position: relative;
        }
        .deal-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(11,160,205,0.2);
          border-color: #0ba0cd;
        }
        .deal-image { width: 100%; aspect-ratio: 1; object-fit: cover; background: #f5f5f5; border-radius: 10px 10px 0 0; overflow: hidden; }
        .deal-content { padding: 16px; flex: 1; display: flex; flex-direction: column; }
        .deal-price { font-size: 24px; font-weight: 700; color: #1f3a87; margin: 8px 0; }
        .deal-old-price { font-size: 14px; color: #999; text-decoration: line-through; margin-right: 8px; }
        .deal-discount-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
          z-index: 10;
        }
        .discount-percent {
          font-size: 22px;
          font-weight: 900;
          line-height: 1;
          margin: 0;
        }
        .discount-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.5px;
          line-height: 1;
          margin-top: 2px;
        }
        .deal-name { font-size: 14px; color: #333; font-weight: 600; margin-bottom: 8px; }
        .deal-rating { font-size: 12px; color: #666; margin: auto 0 12px 0; }
        .deal-btn {
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          color: white; border: none;
          padding: 11px 18px; border-radius: 8px;
          cursor: pointer; font-weight: 600; font-size: 13px;
          transition: all 0.3s ease;
          letter-spacing: 0.5px;
          box-shadow: 0 4px 12px rgba(11,160,205,0.2);
        }
        .deal-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(11,160,205,0.3); }

        /* ── PROMO BANNER ── */
        .promo-banner {
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 50%, #1f3a87 100%);
          background-size: 200% auto;
          border-radius: 20px;
          padding: 48px 40px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 24px;
          position: relative;
          overflow: hidden;
          animation: bannerPulse 4s ease infinite;
          box-shadow: 0 12px 40px rgba(31,58,135,0.3);
        }
        .promo-banner::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 240px; height: 240px;
          border-radius: 50%;
          background: rgba(255,255,255,0.08);
        }
        .promo-banner::after {
          content: '';
          position: absolute;
          bottom: -80px; left: -40px;
          width: 300px; height: 300px;
          border-radius: 50%;
          background: rgba(255,255,255,0.05);
        }
        .promo-text-block { position: relative; z-index: 2; }

        .home-hero-banner img {
          width: 100%;
          height: auto;
          transition: transform 0.35s ease, filter 0.35s ease;
          border-radius: 16px;
          max-height: 420px;
          object-fit: cover;
        }
        .home-hero-banner:hover img {
          transform: scale(1.02);
          filter: saturate(1.05);
        }
        .promo-badge {
          display: inline-block;
          background: rgba(255,255,255,0.2);
          border: 1px solid rgba(255,255,255,0.4);
          color: #fff;
          padding: 6px 16px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .promo-title {
          font-size: 38px;
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
          margin-bottom: 10px;
          text-shadow: 0 2px 12px rgba(0,0,0,0.15);
        }
        .promo-subtitle { font-size: 16px; color: rgba(255,255,255,0.85); margin-bottom: 0; }
        .promo-cta-block { position: relative; z-index: 2; display: flex; gap: 14px; flex-wrap: wrap; }
        .promo-btn-primary {
          background: #fff;
          color: #1f3a87;
          border: none;
          padding: 14px 32px;
          border-radius: 50px;
          font-weight: 800;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(0,0,0,0.2);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .promo-btn-primary:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }
        .promo-btn-primary .arrow { animation: arrowBounce 1.2s ease infinite; }
        .promo-btn-secondary {
          background: transparent;
          color: #fff;
          border: 2px solid rgba(255,255,255,0.6);
          padding: 14px 28px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .promo-btn-secondary:hover {
          background: rgba(255,255,255,0.15);
          border-color: #fff;
          transform: translateY(-3px);
        }
        .promo-stats {
          position: relative; z-index: 2;
          display: flex; flex-direction: column; gap: 10px;
        }
        .promo-stat {
          display: flex; align-items: center; gap: 10px;
          background: rgba(255,255,255,0.12);
          border-radius: 10px; padding: 10px 16px;
        }
        .promo-stat-icon { font-size: 22px; }
        .promo-stat-val { font-size: 22px; font-weight: 800; color: #fff; line-height: 1; }
        .promo-stat-lbl { font-size: 11px; color: rgba(255,255,255,0.75); }

        /* ── TOP PRODUCTS ── */
        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e8e8e8;
          transition: all 0.3s ease;
          height: 100%;
          display: flex;
          flex-direction: column;
          position: relative;
          animation: fadeInUp 0.5s ease both;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(31,58,135,0.15);
          border-color: #0ba0cd;
        }
        .product-badge {
          position: absolute; top: 12px; right: 12px;
          background: linear-gradient(135deg, #ff6b6b, #ff5252);
          color: white; padding: 6px 12px; border-radius: 6px;
          font-size: 11px; font-weight: 700; z-index: 2;
        }
        .product-image { width: 100%; aspect-ratio: 1; object-fit: cover; background: #f5f5f5; }
        .product-info { padding: 16px; flex: 1; display: flex; flex-direction: column; }
        .product-name { font-size: 14px; font-weight: 600; color: #333; margin-bottom: 8px; min-height: 32px; }
        .product-rating { font-size: 12px; color: #ffa500; margin-bottom: 8px; }
        .product-price { font-size: 18px; font-weight: 700; color: #1f3a87; margin-bottom: 12px; }
        .product-btn {
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          color: white; border: none;
          padding: 10px 16px; border-radius: 8px;
          cursor: pointer; font-weight: 600; font-size: 13px;
          transition: all 0.3s ease;
        }
        .product-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(31,58,135,0.2); }

        /* ── EXCLUSIVE OFFERS ── */
        .exclusive-offers-section {
          background: linear-gradient(135deg, rgba(31,58,135,0.08), rgba(11,160,205,0.08));
          border: 1px solid rgba(31,58,135,0.15);
          padding: 60px 40px;
          border-radius: 16px;
        }
        .offers-content { text-align: center; }
        .offers-subtitle { font-size: 16px; color: #666; margin-bottom: 40px; }
        .offers-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
        .offer-card {
          background: white; border-radius: 12px; padding: 32px 24px;
          text-align: center; border: 2px solid rgba(31,58,135,0.1);
          transition: all 0.3s ease;
        }
        .offer-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 28px rgba(31,58,135,0.15);
          border-color: #0ba0cd;
        }
        .offer-badge {
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          color: white; display: inline-block; padding: 8px 16px;
          border-radius: 24px; font-size: 13px; font-weight: 700; margin-bottom: 16px;
        }
        .offer-title { font-size: 18px; font-weight: 700; color: #1f3a87; margin-bottom: 8px; }
        .offer-desc { font-size: 14px; color: #999; margin-bottom: 20px; }
        .offer-btn {
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          color: white; border: none; padding: 12px 28px;
          border-radius: 8px; font-weight: 700; cursor: pointer;
          transition: all 0.3s ease; font-size: 14px;
        }
        .offer-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(31,58,135,0.3); }

        /* ── FEATURES ── */
        .features-section {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px; margin-top: 40px;
        }
        .feature-card { text-align: center; transition: all 0.3s ease; }
        .feature-card:hover .feature-icon {
          transform: translateY(-8px);
          box-shadow: 0 12px 28px rgba(31,58,135,0.3);
        }
        .feature-icon {
          color: white;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          width: 90px; height: 90px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 24px;
          box-shadow: 0 8px 20px rgba(31,58,135,0.2);
          transition: all 0.3s ease;
        }
        .feature-title { font-size: 18px; font-weight: 700; color: #1f3a87; margin-bottom: 8px; }
        .feature-text { font-size: 14px; color: #666; }

        /* ── TESTIMONIALS ── */
        .testimonials-section {
          background: linear-gradient(135deg, #f0f7ff, #e6f4fb);
          border-radius: 20px;
          padding: 60px 40px;
          border: 1px solid rgba(11,160,205,0.15);
        }
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
        }
        .testimonial-card {
          background: white; border-radius: 16px; padding: 28px;
          border: 2px solid #e0f0f7; transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(11,160,205,0.08);
          position: relative;
        }
        .testimonial-card::before {
          content: '"';
          position: absolute;
          top: 14px; left: 22px;
          font-size: 60px; font-weight: 900;
          color: rgba(11,160,205,0.12);
          line-height: 1;
          font-family: Georgia, serif;
        }
        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 16px 40px rgba(11,160,205,0.2);
          border-color: #0ba0cd;
        }
        .testimonial-rating { color: #ffc107; font-size: 16px; margin-bottom: 12px; letter-spacing: 2px; }
        .testimonial-text { font-size: 14px; color: #555; font-style: italic; margin-bottom: 16px; line-height: 1.7; }
        .testimonial-author { font-weight: 700; color: #1f3a87; font-size: 15px; }
        .testimonial-location { font-size: 12px; color: #999; margin-top: 4px; }
      `}),r.jsx("div",{className:"hero-slider",children:r.jsx(H1,{})}),r.jsx("div",{style:{marginTop:"45px",marginBottom:"45px",backgroundColor:"#ffffff"},children:r.jsxs(dr,{children:[r.jsx("div",{className:"section-title",children:"🛍️ Shop by Category"}),r.jsxs("div",{className:"category-scroll-wrapper",children:[r.jsx("button",{className:"category-arrow left",onClick:()=>R(-1),"aria-label":"Previous",children:r.jsx(dg,{size:22})}),r.jsx("div",{className:"category-grid",ref:d,children:p.map(T=>{const Z=T.slug||(T.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");return r.jsx(qe,{to:`/categories/${encodeURIComponent(Z)}`,style:{textDecoration:"none"},children:r.jsxs("div",{className:"category-card",style:{background:T.color||"linear-gradient(135deg, #1f3a87, #0ba0cd)"},children:[T.image_url&&r.jsx("img",{src:Le(T.image_url),alt:T.name,className:"category-image"}),r.jsx("span",{className:"category-name",children:T.name})]})},T.id)})}),r.jsx("button",{className:"category-arrow right",onClick:()=>R(1),"aria-label":"Next",children:r.jsx(ug,{size:22})})]})]})}),r.jsxs(dr,{style:{marginBottom:"45px",marginTop:"45px"},children:[r.jsx("div",{className:"section-title",children:"🏢 Top Brands"}),r.jsx(U1,{brands:(x||[]).map(T=>({...T,logo:Le(T.logo||T.image||"")})),minItems:6})]}),r.jsx(dr,{style:{marginBottom:"45px",marginTop:"45px"},children:r.jsxs("div",{className:"lightning-deals",children:[r.jsx("div",{className:"section-title",children:"⚡ Lightning Deals"}),r.jsx("div",{className:"row g-3",children:b&&b.length>0?b.map((T,Z)=>{const L=T.seo_url||T.slug||T.id,z=T.old_price||T.compare_price,H=T.discount_percentage>0?T.discount_percentage:z&&T.price?Math.round((parseFloat(z)-parseFloat(T.price))/parseFloat(z)*100):0;return r.jsx("div",{className:"col-12 col-md-3",children:r.jsx(qe,{to:`/product/${L}`,style:{textDecoration:"none"},children:r.jsxs("div",{className:"deal-card",style:{animationDelay:`${Z*.08}s`},children:[r.jsx("img",{src:Le(T.image)||"https://via.placeholder.com/300",alt:T.name,className:"deal-image"}),H>0&&r.jsxs("div",{className:"deal-discount-badge",children:[r.jsxs("div",{className:"discount-percent",children:[H,"%"]}),r.jsx("div",{className:"discount-label",children:"OFF"})]}),r.jsxs("div",{className:"deal-content",children:[r.jsx("span",{className:"deal-name",children:T.name}),r.jsx("div",{className:"d-flex align-items-center gap-2",children:z&&r.jsxs("span",{className:"deal-old-price",children:["₹",parseFloat(z).toFixed(2)]})}),r.jsxs("div",{className:"deal-price",children:["₹",parseFloat(T.price).toFixed(2)]}),r.jsxs("div",{className:"deal-rating",children:[T.rating||4.5," ★ (",T.reviews_count||0," reviews)"]}),r.jsx("button",{className:"deal-btn",onClick:me=>{me.preventDefault(),me.stopPropagation();const _e=T.seo_url||T.slug||T.id;window.location.href=`/product/${_e}`},children:"🛒 Buy Now"})]})]})})},T.id)}):r.jsx("div",{className:"col-12",children:r.jsx("p",{style:{textAlign:"center",color:"#999",padding:"40px 20px"},children:"No lightning deals available"})})})]})}),C&&C.image&&r.jsx(dr,{style:{marginBottom:"45px",marginTop:"0"},children:r.jsx("a",{className:"home-hero-banner",href:C.button_link||"/",target:"_blank",rel:"noopener noreferrer",title:C.title||"Promotional Banner",style:{display:"block",textDecoration:"none"},children:r.jsx("img",{src:Le(C.image),alt:C.title||"Promotional Banner",style:{width:"100%",borderRadius:"16px",objectFit:"cover",maxHeight:"420px"}})})}),G&&G.image?r.jsx(dr,{style:{marginBottom:"35px",marginTop:"15px"},children:r.jsx("a",{className:"home-hero-banner",href:G.button_link||"/",target:"_blank",rel:"noopener noreferrer",title:G.title||"Featured Products Banner",style:{display:"block",textDecoration:"none"},children:r.jsx("img",{src:Le(G.image),alt:G.title||"Featured Products Banner",style:{width:"100%",borderRadius:"16px",objectFit:"cover",maxHeight:"420px"}})})}):r.jsx(dr,{style:{marginBottom:"35px",marginTop:"15px"},children:r.jsxs("div",{style:{width:"100%",borderRadius:"16px",border:"2px dashed #94a3b8",background:"#f8fafc",color:"#334155",textAlign:"center",padding:"35px 20px"},children:[r.jsx("p",{style:{margin:"0 0 8px 0",fontSize:"1rem",fontWeight:600},children:"📢 Featured Products banner not set"}),r.jsx("p",{style:{margin:0,color:"#64748b"},children:"Add a “featured” banner in Admin (Frontend Editor → Banners, set type “featured”) to show a full-width image here."})]})}),r.jsxs(dr,{style:{marginBottom:"45px",marginTop:"0"},children:[r.jsx("div",{className:"section-title",children:"⭐ Featured Products"}),r.jsx("div",{className:"row g-3",children:f&&f.length>0?f.map((T,Z)=>r.jsx("div",{className:"col-12 col-md-3",children:r.jsx(qe,{to:`/product/${T.seo_url||T.slug||T.id}`,style:{textDecoration:"none"},children:r.jsxs("div",{className:"product-card",style:{animationDelay:`${Z*.08}s`},children:[r.jsx("span",{className:"product-badge",children:"Featured"}),r.jsx("img",{src:Le(T.image)||"https://via.placeholder.com/300",alt:T.name,className:"product-image"}),r.jsxs("div",{className:"product-info",children:[r.jsx("span",{className:"product-name",children:T.name}),r.jsxs("div",{className:"d-flex align-items-center gap-2",style:{marginBottom:"8px"},children:[(T.old_price||T.compare_price)&&r.jsxs("span",{className:"deal-old-price",children:["₹",parseFloat(T.old_price||T.compare_price).toFixed(2)]}),T.discount_percentage>0&&r.jsxs("span",{className:"deal-discount",children:[T.discount_percentage,"% OFF"]})]}),r.jsxs("div",{className:"product-rating",children:[T.rating||4.5," ★"]}),r.jsxs("div",{className:"product-price",children:["₹",parseFloat(T.price).toFixed(2)]}),r.jsx("button",{className:"product-btn",onClick:L=>{L.preventDefault(),L.stopPropagation(),i(T)},children:"Add to Cart"})]})]})})},T.id)):r.jsx("div",{className:"col-12",children:r.jsx("p",{style:{textAlign:"center",color:"#999",padding:"40px 20px"},children:"No featured products available"})})})]}),r.jsx(dr,{style:{marginBottom:"45px",marginTop:"45px"},children:r.jsx("div",{className:"exclusive-offers-section",children:r.jsxs("div",{className:"offers-content",children:[r.jsx("div",{className:"section-title",children:"🎉 Exclusive Offers Just For You"}),r.jsx("p",{className:"offers-subtitle",children:"Limited time deals on premium electronics and accessories"}),r.jsxs("div",{className:"offers-grid",children:[r.jsxs("div",{className:"offer-card",children:[r.jsx("div",{className:"offer-badge",children:"30% OFF"}),r.jsx("div",{className:"offer-title",children:"Smart Lighting"}),r.jsx("p",{className:"offer-desc",children:"Energy-efficient bulbs"}),r.jsx("button",{className:"offer-btn",children:"Shop Now"})]}),r.jsxs("div",{className:"offer-card",children:[r.jsx("div",{className:"offer-badge",children:"25% OFF"}),r.jsx("div",{className:"offer-title",children:"Power Solutions"}),r.jsx("p",{className:"offer-desc",children:"Extension boards & strips"}),r.jsx("button",{className:"offer-btn",children:"Shop Now"})]}),r.jsxs("div",{className:"offer-card",children:[r.jsx("div",{className:"offer-badge",children:"20% OFF"}),r.jsx("div",{className:"offer-title",children:"Premium Wiring"}),r.jsx("p",{className:"offer-desc",children:"High-quality cables"}),r.jsx("button",{className:"offer-btn",children:"Shop Now"})]})]})]})})}),r.jsx(dr,{style:{marginBottom:"40px",marginTop:"60px"},children:r.jsxs("div",{className:"features-section",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-icon",children:r.jsx(N1,{size:40,strokeWidth:1.5})}),r.jsx("h3",{className:"feature-title",children:"Fast Delivery"}),r.jsx("p",{className:"feature-text",children:"Quick and reliable shipping to your doorstep"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-icon",children:r.jsx(qx,{size:40,strokeWidth:1.5})}),r.jsx("h3",{className:"feature-title",children:"Secure Payment"}),r.jsx("p",{className:"feature-text",children:"Safe and encrypted payment options"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-icon",children:r.jsx(b1,{size:40,strokeWidth:1.5})}),r.jsx("h3",{className:"feature-title",children:"Easy Returns"}),r.jsx("p",{className:"feature-text",children:"Hassle-free returns within 30 days"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-icon",children:r.jsx(Zx,{size:40,strokeWidth:1.5})}),r.jsx("h3",{className:"feature-title",children:"24/7 Support"}),r.jsx("p",{className:"feature-text",children:"Expert customer support available anytime"})]})]})}),r.jsx(dr,{style:{marginBottom:"60px",marginTop:"60px"},children:r.jsxs("div",{className:"testimonials-section",children:[r.jsx("div",{className:"section-title",children:"💬 Customer Testimonials"}),r.jsx("div",{className:"testimonials-grid",children:ne.map(T=>r.jsxs("div",{className:"testimonial-card",children:[r.jsx("div",{className:"testimonial-rating",children:"★".repeat(Math.floor(T.rating))}),r.jsxs("p",{className:"testimonial-text",children:['"',T.text,'"']}),r.jsx("div",{className:"testimonial-author",children:T.name}),r.jsxs("div",{className:"testimonial-location",children:["📍 ",T.location]})]},T.id))})]})})]})};var jf={exports:{}},Sc,kf;function Y1(){if(kf)return Sc;kf=1;var i="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Sc=i,Sc}var Nc,Sf;function V1(){if(Sf)return Nc;Sf=1;var i=Y1();function d(){}function s(){}return s.resetWarningCache=d,Nc=function(){function c(b,v,f,h,x,k){if(k!==i){var C=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw C.name="Invariant Violation",C}}c.isRequired=c;function p(){return c}var u={array:c,bigint:c,bool:c,func:c,number:c,object:c,string:c,symbol:c,any:c,arrayOf:p,element:c,elementType:c,instanceOf:p,node:c,objectOf:p,oneOf:p,oneOfType:p,shape:p,exact:p,checkPropTypes:s,resetWarningCache:d};return u.PropTypes=u,u},Nc}var Nf;function J1(){return Nf||(Nf=1,jf.exports=V1()()),jf.exports}var K1=J1();const He=Ao(K1);var Cc,Cf;function X1(){if(Cf)return Cc;Cf=1;function i(v){return v&&typeof v=="object"&&"default"in v?v.default:v}var d=rl(),s=i(d);function c(v,f,h){return f in v?Object.defineProperty(v,f,{value:h,enumerable:!0,configurable:!0,writable:!0}):v[f]=h,v}function p(v,f){v.prototype=Object.create(f.prototype),v.prototype.constructor=v,v.__proto__=f}var u=!!(typeof window<"u"&&window.document&&window.document.createElement);function b(v,f,h){if(typeof v!="function")throw new Error("Expected reducePropsToState to be a function.");if(typeof f!="function")throw new Error("Expected handleStateChangeOnClient to be a function.");if(typeof h<"u"&&typeof h!="function")throw new Error("Expected mapStateOnServer to either be undefined or a function.");function x(k){return k.displayName||k.name||"Component"}return function(k){if(typeof k!="function")throw new Error("Expected WrappedComponent to be a React component.");var C=[],W;function G(){W=v(C.map(function(N){return N.props})),$.canUseDOM?f(W):h&&(W=h(W))}var $=(function(N){p(P,N);function P(){return N.apply(this,arguments)||this}P.peek=function(){return W},P.rewind=function(){if(P.canUseDOM)throw new Error("You may only call rewind() on the server. Call peek() to read the current state.");var ne=W;return W=void 0,C=[],ne};var E=P.prototype;return E.UNSAFE_componentWillMount=function(){C.push(this),G()},E.componentDidUpdate=function(){G()},E.componentWillUnmount=function(){var ne=C.indexOf(this);C.splice(ne,1),G()},E.render=function(){return s.createElement(k,this.props)},P})(d.PureComponent);return c($,"displayName","SideEffect("+x(k)+")"),c($,"canUseDOM",u),$}}return Cc=b,Cc}var Z1=X1();const Q1=Ao(Z1);var zc,zf;function G1(){if(zf)return zc;zf=1;var i=typeof Element<"u",d=typeof Map=="function",s=typeof Set=="function",c=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function p(u,b){if(u===b)return!0;if(u&&b&&typeof u=="object"&&typeof b=="object"){if(u.constructor!==b.constructor)return!1;var v,f,h;if(Array.isArray(u)){if(v=u.length,v!=b.length)return!1;for(f=v;f--!==0;)if(!p(u[f],b[f]))return!1;return!0}var x;if(d&&u instanceof Map&&b instanceof Map){if(u.size!==b.size)return!1;for(x=u.entries();!(f=x.next()).done;)if(!b.has(f.value[0]))return!1;for(x=u.entries();!(f=x.next()).done;)if(!p(f.value[1],b.get(f.value[0])))return!1;return!0}if(s&&u instanceof Set&&b instanceof Set){if(u.size!==b.size)return!1;for(x=u.entries();!(f=x.next()).done;)if(!b.has(f.value[0]))return!1;return!0}if(c&&ArrayBuffer.isView(u)&&ArrayBuffer.isView(b)){if(v=u.length,v!=b.length)return!1;for(f=v;f--!==0;)if(u[f]!==b[f])return!1;return!0}if(u.constructor===RegExp)return u.source===b.source&&u.flags===b.flags;if(u.valueOf!==Object.prototype.valueOf&&typeof u.valueOf=="function"&&typeof b.valueOf=="function")return u.valueOf()===b.valueOf();if(u.toString!==Object.prototype.toString&&typeof u.toString=="function"&&typeof b.toString=="function")return u.toString()===b.toString();if(h=Object.keys(u),v=h.length,v!==Object.keys(b).length)return!1;for(f=v;f--!==0;)if(!Object.prototype.hasOwnProperty.call(b,h[f]))return!1;if(i&&u instanceof Element)return!1;for(f=v;f--!==0;)if(!((h[f]==="_owner"||h[f]==="__v"||h[f]==="__o")&&u.$$typeof)&&!p(u[h[f]],b[h[f]]))return!1;return!0}return u!==u&&b!==b}return zc=function(u,b){try{return p(u,b)}catch(v){if((v.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw v}},zc}var ey=G1();const ty=Ao(ey);var Ec,Ef;function ry(){if(Ef)return Ec;Ef=1;var i=Object.getOwnPropertySymbols,d=Object.prototype.hasOwnProperty,s=Object.prototype.propertyIsEnumerable;function c(u){if(u==null)throw new TypeError("Object.assign cannot be called with null or undefined");return Object(u)}function p(){try{if(!Object.assign)return!1;var u=new String("abc");if(u[5]="de",Object.getOwnPropertyNames(u)[0]==="5")return!1;for(var b={},v=0;v<10;v++)b["_"+String.fromCharCode(v)]=v;var f=Object.getOwnPropertyNames(b).map(function(x){return b[x]});if(f.join("")!=="0123456789")return!1;var h={};return"abcdefghijklmnopqrst".split("").forEach(function(x){h[x]=x}),Object.keys(Object.assign({},h)).join("")==="abcdefghijklmnopqrst"}catch{return!1}}return Ec=p()?Object.assign:function(u,b){for(var v,f=c(u),h,x=1;x<arguments.length;x++){v=Object(arguments[x]);for(var k in v)d.call(v,k)&&(f[k]=v[k]);if(i){h=i(v);for(var C=0;C<h.length;C++)s.call(v,h[C])&&(f[h[C]]=v[h[C]])}}return f},Ec}var ay=ry();const ny=Ao(ay);var Wa={BODY:"bodyAttributes",HTML:"htmlAttributes",TITLE:"titleAttributes"},Ae={BASE:"base",BODY:"body",HEAD:"head",HTML:"html",LINK:"link",META:"meta",NOSCRIPT:"noscript",SCRIPT:"script",STYLE:"style",TITLE:"title"};Object.keys(Ae).map(function(i){return Ae[i]});var ct={CHARSET:"charset",CSS_TEXT:"cssText",HREF:"href",HTTPEQUIV:"http-equiv",INNER_HTML:"innerHTML",ITEM_PROP:"itemprop",NAME:"name",PROPERTY:"property",REL:"rel",SRC:"src",TARGET:"target"},Gi={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},Oo={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate"},oy=Object.keys(Gi).reduce(function(i,d){return i[Gi[d]]=d,i},{}),iy=[Ae.NOSCRIPT,Ae.SCRIPT,Ae.STYLE],vr="data-react-helmet",ly=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(i){return typeof i}:function(i){return i&&typeof Symbol=="function"&&i.constructor===Symbol&&i!==Symbol.prototype?"symbol":typeof i},sy=function(i,d){if(!(i instanceof d))throw new TypeError("Cannot call a class as a function")},cy=(function(){function i(d,s){for(var c=0;c<s.length;c++){var p=s[c];p.enumerable=p.enumerable||!1,p.configurable=!0,"value"in p&&(p.writable=!0),Object.defineProperty(d,p.key,p)}}return function(d,s,c){return s&&i(d.prototype,s),c&&i(d,c),d}})(),Ut=Object.assign||function(i){for(var d=1;d<arguments.length;d++){var s=arguments[d];for(var c in s)Object.prototype.hasOwnProperty.call(s,c)&&(i[c]=s[c])}return i},dy=function(i,d){if(typeof d!="function"&&d!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof d);i.prototype=Object.create(d&&d.prototype,{constructor:{value:i,enumerable:!1,writable:!0,configurable:!0}}),d&&(Object.setPrototypeOf?Object.setPrototypeOf(i,d):i.__proto__=d)},Tf=function(i,d){var s={};for(var c in i)d.indexOf(c)>=0||Object.prototype.hasOwnProperty.call(i,c)&&(s[c]=i[c]);return s},uy=function(i,d){if(!i)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return d&&(typeof d=="object"||typeof d=="function")?d:i},Dc=function(i){var d=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return d===!1?String(i):String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")},py=function(i){var d=zn(i,Ae.TITLE),s=zn(i,Oo.TITLE_TEMPLATE);if(s&&d)return s.replace(/%s/g,function(){return Array.isArray(d)?d.join(""):d});var c=zn(i,Oo.DEFAULT_TITLE);return d||c||void 0},my=function(i){return zn(i,Oo.ON_CHANGE_CLIENT_STATE)||function(){}},Tc=function(i,d){return d.filter(function(s){return typeof s[i]<"u"}).map(function(s){return s[i]}).reduce(function(s,c){return Ut({},s,c)},{})},fy=function(i,d){return d.filter(function(s){return typeof s[Ae.BASE]<"u"}).map(function(s){return s[Ae.BASE]}).reverse().reduce(function(s,c){if(!s.length)for(var p=Object.keys(c),u=0;u<p.length;u++){var b=p[u],v=b.toLowerCase();if(i.indexOf(v)!==-1&&c[v])return s.concat(c)}return s},[])},Eo=function(i,d,s){var c={};return s.filter(function(p){return Array.isArray(p[i])?!0:(typeof p[i]<"u"&&xy("Helmet: "+i+' should be of type "Array". Instead found type "'+ly(p[i])+'"'),!1)}).map(function(p){return p[i]}).reverse().reduce(function(p,u){var b={};u.filter(function(k){for(var C=void 0,W=Object.keys(k),G=0;G<W.length;G++){var $=W[G],N=$.toLowerCase();d.indexOf(N)!==-1&&!(C===ct.REL&&k[C].toLowerCase()==="canonical")&&!(N===ct.REL&&k[N].toLowerCase()==="stylesheet")&&(C=N),d.indexOf($)!==-1&&($===ct.INNER_HTML||$===ct.CSS_TEXT||$===ct.ITEM_PROP)&&(C=$)}if(!C||!k[C])return!1;var P=k[C].toLowerCase();return c[C]||(c[C]={}),b[C]||(b[C]={}),c[C][P]?!1:(b[C][P]=!0,!0)}).reverse().forEach(function(k){return p.push(k)});for(var v=Object.keys(b),f=0;f<v.length;f++){var h=v[f],x=ny({},c[h],b[h]);c[h]=x}return p},[]).reverse()},zn=function(i,d){for(var s=i.length-1;s>=0;s--){var c=i[s];if(c.hasOwnProperty(d))return c[d]}return null},gy=function(i){return{baseTag:fy([ct.HREF,ct.TARGET],i),bodyAttributes:Tc(Wa.BODY,i),defer:zn(i,Oo.DEFER),encode:zn(i,Oo.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:Tc(Wa.HTML,i),linkTags:Eo(Ae.LINK,[ct.REL,ct.HREF],i),metaTags:Eo(Ae.META,[ct.NAME,ct.CHARSET,ct.HTTPEQUIV,ct.PROPERTY,ct.ITEM_PROP],i),noscriptTags:Eo(Ae.NOSCRIPT,[ct.INNER_HTML],i),onChangeClientState:my(i),scriptTags:Eo(Ae.SCRIPT,[ct.SRC,ct.INNER_HTML],i),styleTags:Eo(Ae.STYLE,[ct.CSS_TEXT],i),title:py(i),titleAttributes:Tc(Wa.TITLE,i)}},Wc=(function(){var i=Date.now();return function(d){var s=Date.now();s-i>16?(i=s,d(s)):setTimeout(function(){Wc(d)},0)}})(),_f=function(i){return clearTimeout(i)},hy=typeof window<"u"?window.requestAnimationFrame&&window.requestAnimationFrame.bind(window)||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||Wc:global.requestAnimationFrame||Wc,by=typeof window<"u"?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame||_f:global.cancelAnimationFrame||_f,xy=function(i){return console&&typeof console.warn=="function"&&console.warn(i)},To=null,yy=function(i){To&&by(To),i.defer?To=hy(function(){Pf(i,function(){To=null})}):(Pf(i),To=null)},Pf=function(i,d){var s=i.baseTag,c=i.bodyAttributes,p=i.htmlAttributes,u=i.linkTags,b=i.metaTags,v=i.noscriptTags,f=i.onChangeClientState,h=i.scriptTags,x=i.styleTags,k=i.title,C=i.titleAttributes;$c(Ae.BODY,c),$c(Ae.HTML,p),vy(k,C);var W={baseTag:Nn(Ae.BASE,s),linkTags:Nn(Ae.LINK,u),metaTags:Nn(Ae.META,b),noscriptTags:Nn(Ae.NOSCRIPT,v),scriptTags:Nn(Ae.SCRIPT,h),styleTags:Nn(Ae.STYLE,x)},G={},$={};Object.keys(W).forEach(function(N){var P=W[N],E=P.newTags,ne=P.oldTags;E.length&&(G[N]=E),ne.length&&($[N]=W[N].oldTags)}),d&&d(),f(i,G,$)},Sg=function(i){return Array.isArray(i)?i.join(""):i},vy=function(i,d){typeof i<"u"&&document.title!==i&&(document.title=Sg(i)),$c(Ae.TITLE,d)},$c=function(i,d){var s=document.getElementsByTagName(i)[0];if(s){for(var c=s.getAttribute(vr),p=c?c.split(","):[],u=[].concat(p),b=Object.keys(d),v=0;v<b.length;v++){var f=b[v],h=d[f]||"";s.getAttribute(f)!==h&&s.setAttribute(f,h),p.indexOf(f)===-1&&p.push(f);var x=u.indexOf(f);x!==-1&&u.splice(x,1)}for(var k=u.length-1;k>=0;k--)s.removeAttribute(u[k]);p.length===u.length?s.removeAttribute(vr):s.getAttribute(vr)!==b.join(",")&&s.setAttribute(vr,b.join(","))}},Nn=function(i,d){var s=document.head||document.querySelector(Ae.HEAD),c=s.querySelectorAll(i+"["+vr+"]"),p=Array.prototype.slice.call(c),u=[],b=void 0;return d&&d.length&&d.forEach(function(v){var f=document.createElement(i);for(var h in v)if(v.hasOwnProperty(h))if(h===ct.INNER_HTML)f.innerHTML=v.innerHTML;else if(h===ct.CSS_TEXT)f.styleSheet?f.styleSheet.cssText=v.cssText:f.appendChild(document.createTextNode(v.cssText));else{var x=typeof v[h]>"u"?"":v[h];f.setAttribute(h,x)}f.setAttribute(vr,"true"),p.some(function(k,C){return b=C,f.isEqualNode(k)})?p.splice(b,1):u.push(f)}),p.forEach(function(v){return v.parentNode.removeChild(v)}),u.forEach(function(v){return s.appendChild(v)}),{oldTags:p,newTags:u}},Ng=function(i){return Object.keys(i).reduce(function(d,s){var c=typeof i[s]<"u"?s+'="'+i[s]+'"':""+s;return d?d+" "+c:c},"")},wy=function(i,d,s,c){var p=Ng(s),u=Sg(d);return p?"<"+i+" "+vr+'="true" '+p+">"+Dc(u,c)+"</"+i+">":"<"+i+" "+vr+'="true">'+Dc(u,c)+"</"+i+">"},jy=function(i,d,s){return d.reduce(function(c,p){var u=Object.keys(p).filter(function(f){return!(f===ct.INNER_HTML||f===ct.CSS_TEXT)}).reduce(function(f,h){var x=typeof p[h]>"u"?h:h+'="'+Dc(p[h],s)+'"';return f?f+" "+x:x},""),b=p.innerHTML||p.cssText||"",v=iy.indexOf(i)===-1;return c+"<"+i+" "+vr+'="true" '+u+(v?"/>":">"+b+"</"+i+">")},"")},Cg=function(i){var d=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return Object.keys(i).reduce(function(s,c){return s[Gi[c]||c]=i[c],s},d)},ky=function(i){var d=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return Object.keys(i).reduce(function(s,c){return s[oy[c]||c]=i[c],s},d)},Sy=function(i,d,s){var c,p=(c={key:d},c[vr]=!0,c),u=Cg(s,p);return[ht.createElement(Ae.TITLE,u,d)]},Ny=function(i,d){return d.map(function(s,c){var p,u=(p={key:c},p[vr]=!0,p);return Object.keys(s).forEach(function(b){var v=Gi[b]||b;if(v===ct.INNER_HTML||v===ct.CSS_TEXT){var f=s.innerHTML||s.cssText;u.dangerouslySetInnerHTML={__html:f}}else u[v]=s[b]}),ht.createElement(i,u)})},Yr=function(i,d,s){switch(i){case Ae.TITLE:return{toComponent:function(){return Sy(i,d.title,d.titleAttributes)},toString:function(){return wy(i,d.title,d.titleAttributes,s)}};case Wa.BODY:case Wa.HTML:return{toComponent:function(){return Cg(d)},toString:function(){return Ng(d)}};default:return{toComponent:function(){return Ny(i,d)},toString:function(){return jy(i,d,s)}}}},zg=function(i){var d=i.baseTag,s=i.bodyAttributes,c=i.encode,p=i.htmlAttributes,u=i.linkTags,b=i.metaTags,v=i.noscriptTags,f=i.scriptTags,h=i.styleTags,x=i.title,k=x===void 0?"":x,C=i.titleAttributes;return{base:Yr(Ae.BASE,d,c),bodyAttributes:Yr(Wa.BODY,s,c),htmlAttributes:Yr(Wa.HTML,p,c),link:Yr(Ae.LINK,u,c),meta:Yr(Ae.META,b,c),noscript:Yr(Ae.NOSCRIPT,v,c),script:Yr(Ae.SCRIPT,f,c),style:Yr(Ae.STYLE,h,c),title:Yr(Ae.TITLE,{title:k,titleAttributes:C},c)}},Cy=function(i){var d,s;return s=d=(function(c){dy(p,c);function p(){return sy(this,p),uy(this,c.apply(this,arguments))}return p.prototype.shouldComponentUpdate=function(u){return!ty(this.props,u)},p.prototype.mapNestedChildrenToProps=function(u,b){if(!b)return null;switch(u.type){case Ae.SCRIPT:case Ae.NOSCRIPT:return{innerHTML:b};case Ae.STYLE:return{cssText:b}}throw new Error("<"+u.type+" /> elements are self-closing and can not contain children. Refer to our API for more information.")},p.prototype.flattenArrayTypeChildren=function(u){var b,v=u.child,f=u.arrayTypeChildren,h=u.newChildProps,x=u.nestedChildren;return Ut({},f,(b={},b[v.type]=[].concat(f[v.type]||[],[Ut({},h,this.mapNestedChildrenToProps(v,x))]),b))},p.prototype.mapObjectTypeChildren=function(u){var b,v,f=u.child,h=u.newProps,x=u.newChildProps,k=u.nestedChildren;switch(f.type){case Ae.TITLE:return Ut({},h,(b={},b[f.type]=k,b.titleAttributes=Ut({},x),b));case Ae.BODY:return Ut({},h,{bodyAttributes:Ut({},x)});case Ae.HTML:return Ut({},h,{htmlAttributes:Ut({},x)})}return Ut({},h,(v={},v[f.type]=Ut({},x),v))},p.prototype.mapArrayTypeChildrenToProps=function(u,b){var v=Ut({},b);return Object.keys(u).forEach(function(f){var h;v=Ut({},v,(h={},h[f]=u[f],h))}),v},p.prototype.warnOnInvalidChildren=function(u,b){return!0},p.prototype.mapChildrenToProps=function(u,b){var v=this,f={};return ht.Children.forEach(u,function(h){if(!(!h||!h.props)){var x=h.props,k=x.children,C=Tf(x,["children"]),W=ky(C);switch(v.warnOnInvalidChildren(h,k),h.type){case Ae.LINK:case Ae.META:case Ae.NOSCRIPT:case Ae.SCRIPT:case Ae.STYLE:f=v.flattenArrayTypeChildren({child:h,arrayTypeChildren:f,newChildProps:W,nestedChildren:k});break;default:b=v.mapObjectTypeChildren({child:h,newProps:b,newChildProps:W,nestedChildren:k});break}}}),b=this.mapArrayTypeChildrenToProps(f,b),b},p.prototype.render=function(){var u=this.props,b=u.children,v=Tf(u,["children"]),f=Ut({},v);return b&&(f=this.mapChildrenToProps(b,f)),ht.createElement(i,f)},cy(p,null,[{key:"canUseDOM",set:function(u){i.canUseDOM=u}}]),p})(ht.Component),d.propTypes={base:He.object,bodyAttributes:He.object,children:He.oneOfType([He.arrayOf(He.node),He.node]),defaultTitle:He.string,defer:He.bool,encodeSpecialCharacters:He.bool,htmlAttributes:He.object,link:He.arrayOf(He.object),meta:He.arrayOf(He.object),noscript:He.arrayOf(He.object),onChangeClientState:He.func,script:He.arrayOf(He.object),style:He.arrayOf(He.object),title:He.string,titleAttributes:He.object,titleTemplate:He.string},d.defaultProps={defer:!0,encodeSpecialCharacters:!0},d.peek=i.peek,d.rewind=function(){var c=i.rewind();return c||(c=zg({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}})),c},s},zy=function(){return null},Ey=Q1(gy,yy,zg)(zy),Mc=Cy(Ey);Mc.renderStatic=Mc.rewind;const Ty=(i,d)=>{if(!i||!d)return 0;const s=parseFloat(i),c=parseFloat(d);return isNaN(s)||isNaN(c)||s<=0||c>=s?0:Math.round((s-c)/s*100)},_y=(i,d)=>{const s=parseFloat(i),c=parseFloat(d);return isNaN(s)||isNaN(c)||s<=c?"₹0":`₹${(s-c).toFixed(2)}`},Of=i=>i?i.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""):"",Py=(i="")=>{const d=i.toLowerCase();return/bulb|light|led|panel|downlight/.test(d)?{label:"Bulbs",slug:"bulbs"}:/switch|dimmer|regulator|bell|circuit breaker/.test(d)?{label:"Switches",slug:"switches"}:/plug|socket|extension|power strip|surge protector/.test(d)?{label:"Plugs",slug:"plugs"}:/wire|cable|conductor/.test(d)?{label:"Wires",slug:"wires"}:/safety|rccb|elcb|mcb/.test(d)?{label:"Safety",slug:"safety"}:/fan/.test(d)?{label:"Fans",slug:"fans"}:/water|heater|geyser/.test(d)?{label:"Water Heaters",slug:"water-heaters"}:/smart|wifi|home/.test(d)?{label:"Smart Devices",slug:"smart-devices"}:{label:"Uncategorized",slug:"uncategorized"}};function ol({value:i,onChange:d,size:s=28}){const[c,p]=g.useState(0);return r.jsx("div",{style:{display:"flex",gap:4},children:[1,2,3,4,5].map(u=>r.jsx("span",{onClick:()=>d&&d(u),onMouseEnter:()=>d&&p(u),onMouseLeave:()=>d&&p(0),style:{fontSize:s,cursor:d?"pointer":"default",color:u<=(c||i)?"#f59e0b":"#d1d5db",transition:"color .15s",lineHeight:1},children:"★"},u))})}function Oy({review:i}){const[d,s]=g.useState(null);return r.jsxs("div",{style:{background:"#fff",border:"1px solid #e9ecef",borderRadius:12,padding:"1.25rem",boxShadow:"0 2px 8px rgba(0,0,0,.05)"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:8},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[r.jsx("div",{style:{width:42,height:42,borderRadius:"50%",background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:18,flexShrink:0},children:(i.name||"A")[0].toUpperCase()}),r.jsxs("div",{children:[r.jsx("div",{style:{fontWeight:700,color:"#1f3a87",fontSize:15},children:i.name||"Anonymous"}),r.jsx("div",{style:{fontSize:12,color:"#94a3b8"},children:i.date})]})]}),r.jsx(ol,{value:i.rating,size:20})]}),i.title&&r.jsx("div",{style:{fontWeight:700,color:"#0f172a",marginTop:12,fontSize:15},children:i.title}),i.comment&&r.jsx("p",{style:{color:"#555",marginTop:6,lineHeight:1.65,fontSize:14,margin:"8px 0 0"},children:i.comment}),i.photos?.length>0&&r.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginTop:12},children:i.photos.map((c,p)=>r.jsx("div",{onClick:()=>s(c),style:{width:72,height:72,borderRadius:8,overflow:"hidden",cursor:"zoom-in",border:"1.5px solid #e2e8f0",flexShrink:0},children:r.jsx("img",{src:c,alt:"review",style:{width:"100%",height:"100%",objectFit:"cover"}})},p))}),i.verified&&r.jsx("div",{style:{marginTop:10,fontSize:12,color:"#16a34a",fontWeight:600},children:"✓ Verified Purchase"}),d&&r.jsxs("div",{onClick:()=>s(null),style:{position:"fixed",inset:0,background:"rgba(0,0,0,.9)",zIndex:999999,display:"flex",alignItems:"center",justifyContent:"center"},children:[r.jsx("img",{src:d,alt:"",style:{maxWidth:"90vw",maxHeight:"88vh",objectFit:"contain",borderRadius:8}}),r.jsx("button",{onClick:()=>s(null),style:{position:"fixed",top:18,right:22,background:"rgba(255,255,255,.15)",border:"none",color:"#fff",fontSize:24,width:46,height:46,borderRadius:"50%",cursor:"pointer"},children:"✕"})]})]})}function Ay({productId:i,onSubmitted:d}){const[s,c]=g.useState(0),[p,u]=g.useState(""),[b,v]=g.useState(""),[f,h]=g.useState(""),[x,k]=g.useState([]),[C,W]=g.useState(!1),[G,$]=g.useState(""),N=g.useRef(null),P=T=>{Array.from(T.target.files).slice(0,5).forEach(Z=>{const L=new FileReader;L.onload=z=>k(H=>[...H,z.target.result].slice(0,5)),L.readAsDataURL(Z)})},E=T=>k(Z=>Z.filter((L,z)=>z!==T)),ne=async()=>{if(!s){$("Please select a star rating.");return}if(!f.trim()){$("Please write a review comment.");return}$(""),W(!0);try{const T={product_id:i,rating:s,name:p.trim()||"Anonymous",title:b.trim(),comment:f.trim(),photos:x};try{const L=await fetch(`${fe}/reviews.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(T)})}catch{}const Z={...T,id:Date.now(),date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),verified:!1};d(Z),c(0),u(""),v(""),h(""),k([])}finally{W(!1)}},R={width:"100%",padding:"10px 14px",border:"2px solid #cbd5e1",borderRadius:8,fontSize:14,outline:"none",boxSizing:"border-box",background:"#fff"};return r.jsxs("div",{style:{background:"linear-gradient(135deg,#f0f9ff,#e0f2fe)",border:"1.5px solid #bae6fd",borderRadius:14,padding:"1.75rem"},children:[r.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:800,color:"#1f3a87",marginBottom:"1.25rem"},children:"✍️ Write a Review"}),r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Your Rating *"}),r.jsx(ol,{value:s,onChange:c,size:36}),s>0&&r.jsx("div",{style:{fontSize:13,color:"#0ba0cd",marginTop:4,fontWeight:600},children:["","⭐ Poor","⭐⭐ Fair","⭐⭐⭐ Good","⭐⭐⭐⭐ Very Good","⭐⭐⭐⭐⭐ Excellent!"][s]})]}),r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Your Name"}),r.jsx("input",{value:p,onChange:T=>u(T.target.value),placeholder:"e.g. Rahul Sharma",style:R,onFocus:T=>T.target.style.borderColor="#0ba0cd",onBlur:T=>T.target.style.borderColor="#cbd5e1"})]}),r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Review Title"}),r.jsx("input",{value:b,onChange:T=>v(T.target.value),placeholder:"e.g. Great product!",style:R,onFocus:T=>T.target.style.borderColor="#0ba0cd",onBlur:T=>T.target.style.borderColor="#cbd5e1"})]}),r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Your Review *"}),r.jsx("textarea",{value:f,onChange:T=>h(T.target.value),placeholder:"Share your experience with this product...",rows:4,style:{...R,resize:"vertical",fontFamily:"inherit"},onFocus:T=>T.target.style.borderColor="#0ba0cd",onBlur:T=>T.target.style.borderColor="#cbd5e1"})]}),r.jsxs("div",{style:{marginBottom:"1.25rem"},children:[r.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Add Photos (max 5)"}),r.jsxs("div",{onClick:()=>N.current?.click(),style:{border:"2px dashed #0ba0cd",borderRadius:10,padding:"16px 20px",textAlign:"center",cursor:"pointer",background:"#fff",color:"#0ba0cd",fontWeight:600,fontSize:14,transition:"background .2s"},onMouseEnter:T=>T.currentTarget.style.background="#e0f2fe",onMouseLeave:T=>T.currentTarget.style.background="#fff",children:["📷 Click to upload photos",r.jsx("div",{style:{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:4},children:"JPG, PNG, WEBP · Max 5 photos"})]}),r.jsx("input",{ref:N,type:"file",accept:"image/*",multiple:!0,style:{display:"none"},onChange:P}),x.length>0&&r.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginTop:10},children:x.map((T,Z)=>r.jsxs("div",{style:{position:"relative",width:76,height:76},children:[r.jsx("img",{src:T,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:8,border:"2px solid #0ba0cd"}}),r.jsx("button",{onClick:()=>E(Z),style:{position:"absolute",top:-8,right:-8,width:22,height:22,borderRadius:"50%",background:"#ef4444",border:"none",color:"#fff",fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700},children:"×"})]},Z))})]}),G&&r.jsxs("div",{style:{color:"#dc2626",fontSize:13,fontWeight:600,marginBottom:12},children:["⚠️ ",G]}),r.jsx("button",{onClick:ne,disabled:C,style:{width:"100%",padding:"1rem",background:C?"#94a3b8":"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",border:"none",borderRadius:10,fontWeight:800,fontSize:16,cursor:C?"not-allowed":"pointer",transition:"all .2s",textTransform:"uppercase",letterSpacing:1},children:C?"⏳ Submitting...":"🚀 Submit Review"})]})}function Ry({productId:i}){const[d,s]=g.useState([]),[c,p]=g.useState(!0),[u,b]=g.useState(0),[v,f]=g.useState("newest"),[h,x]=g.useState(!1);g.useEffect(()=>{k()},[i]);const k=async()=>{p(!0);try{const P=await fetch(`${fe}/reviews.php?product_id=${i}`);if(P.ok){const E=await P.json();if(E.success&&Array.isArray(E.data)){s(E.data.map(ne=>({...ne,photos:ne.photos?Array.isArray(ne.photos)?ne.photos:JSON.parse(ne.photos):[]}))),p(!1);return}}}catch{}s([]),p(!1)},C=P=>{s(E=>[P,...E]),x(!1)},W=d.length,G=W?(d.reduce((P,E)=>P+E.rating,0)/W).toFixed(1):0,$=[5,4,3,2,1].map(P=>({star:P,count:d.filter(E=>E.rating===P).length})),N=d.filter(P=>u===0||P.rating===u).sort((P,E)=>v==="newest"?E.id-P.id:v==="highest"?E.rating-P.rating:v==="lowest"?P.rating-E.rating:v==="photos"?(E.photos?.length||0)-(P.photos?.length||0):0);return r.jsxs("div",{children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:"1.5rem"},children:[r.jsx("h2",{style:{fontSize:"1.75rem",fontWeight:800,color:"#1f3a87",margin:0},children:"⭐ Customer Reviews"}),r.jsx("button",{onClick:()=>x(P=>!P),style:{padding:"10px 22px",background:h?"#64748b":"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",border:"none",borderRadius:8,fontWeight:700,cursor:"pointer",fontSize:14},children:h?"✕ Cancel":"✍️ Write a Review"})]}),h&&r.jsx("div",{style:{marginBottom:"2rem"},children:r.jsx(Ay,{productId:i,onSubmitted:C})}),W>0&&r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto 1fr",gap:"2rem",background:"#f8fafc",borderRadius:14,padding:"1.5rem",marginBottom:"1.5rem",alignItems:"center"},children:[r.jsxs("div",{style:{textAlign:"center",minWidth:120},children:[r.jsx("div",{style:{fontSize:"4rem",fontWeight:900,color:"#1f3a87",lineHeight:1},children:G}),r.jsx(ol,{value:Math.round(G),size:22}),r.jsxs("div",{style:{fontSize:13,color:"#64748b",marginTop:4},children:[W," review",W>1?"s":""]})]}),r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:$.map(({star:P,count:E})=>{const ne=W?Math.round(E/W*100):0;return r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,cursor:"pointer"},onClick:()=>b(R=>R===P?0:P),children:[r.jsxs("span",{style:{fontSize:13,color:"#64748b",width:40,flexShrink:0},children:[P," ★"]}),r.jsx("div",{style:{flex:1,height:10,background:"#e2e8f0",borderRadius:20,overflow:"hidden"},children:r.jsx("div",{style:{width:`${ne}%`,height:"100%",background:u===P?"#1f3a87":"#f59e0b",borderRadius:20,transition:"width .4s"}})}),r.jsx("span",{style:{fontSize:13,color:"#94a3b8",width:28,flexShrink:0},children:E})]},P)})})]}),W>0&&r.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:"1.5rem"},children:[r.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[0,5,4,3,2,1].map(P=>r.jsx("button",{onClick:()=>b(P),style:{padding:"5px 14px",borderRadius:20,border:"1.5px solid",borderColor:u===P?"#0ba0cd":"#e2e8f0",background:u===P?"#e0f2fe":"#fff",color:u===P?"#0369a1":"#64748b",fontWeight:600,cursor:"pointer",fontSize:13},children:P===0?"All":`${P} ★`},P))}),r.jsxs("select",{value:v,onChange:P=>f(P.target.value),style:{marginLeft:"auto",padding:"6px 12px",border:"1.5px solid #e2e8f0",borderRadius:8,fontSize:13,color:"#334155",cursor:"pointer",background:"#fff"},children:[r.jsx("option",{value:"newest",children:"Newest First"}),r.jsx("option",{value:"highest",children:"Highest Rating"}),r.jsx("option",{value:"lowest",children:"Lowest Rating"}),r.jsx("option",{value:"photos",children:"With Photos"})]})]}),c?r.jsx("div",{style:{textAlign:"center",padding:"2rem",color:"#94a3b8"},children:"Loading reviews..."}):N.length===0?r.jsxs("div",{style:{textAlign:"center",padding:"3rem",background:"#f8fafc",borderRadius:14},children:[r.jsx("div",{style:{fontSize:"3rem",marginBottom:12},children:"💬"}),r.jsx("div",{style:{color:"#64748b",fontWeight:600,fontSize:16},children:W===0?"No reviews yet. Be the first to review!":"No reviews match this filter."}),W===0&&r.jsx("button",{onClick:()=>x(!0),style:{marginTop:16,padding:"10px 24px",background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",border:"none",borderRadius:8,fontWeight:700,cursor:"pointer",fontSize:14},children:"✍️ Write First Review"})]}):r.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:N.map(P=>r.jsx(Oy,{review:P},P.id))})]})}function Af(){const{id:i}=Vc(),d=At(),[s,c]=g.useState(null),[p,u]=g.useState([]),[b,v]=g.useState(""),[f,h]=g.useState(""),[x,k]=g.useState(!0),[C,W]=g.useState(null),[G,$]=g.useState(0),[N,P]=g.useState(1),[E,ne]=g.useState({}),[R,T]=g.useState(null),[Z,L]=g.useState(null),[z,H]=g.useState(!1),[me,_e]=g.useState({x:50,y:50}),[ke,K]=g.useState(!1),[ye,ve]=g.useState(0),[U,ce]=g.useState(!1),[pe,Q]=g.useState({x:0,y:0,visible:!1}),[X,j]=g.useState({width:0,height:0}),O=g.useRef(null),re=g.useRef(null);g.useEffect(()=>{i&&le()},[i]),g.useEffect(()=>{if(!ke)return;const w=F=>{F.key==="Escape"&&K(!1),F.key==="ArrowLeft"&&ve(q=>(q-1+De.length)%De.length),F.key==="ArrowRight"&&ve(q=>(q+1)%De.length)};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[ke]),g.useEffect(()=>(document.body.style.overflow=ke?"hidden":"",()=>{document.body.style.overflow=""}),[ke]);const le=async()=>{k(!0),W(null),c(null);try{const w=parseInt(i,10);let F;if(!Number.isNaN(w)&&w>0?F=await fetch(`${fe}/products.php?id=${w}`):F=await fetch(`${fe}/products.php?limit=200`),!F.ok)throw new Error(`HTTP ${F.status}`);const q=await F.json();let se=null;if(q.success&&q.data&&(Array.isArray(q.data)?se=q.data.find(Ce=>Ce.id===w||Ce.slug===i||Ce.slug===String(i)||Ce.seo_url===i||Ce.seo_url===String(i)):se=q.data),se){if(isNaN(w)||w<=0)try{const he=await fetch(`${fe}/products.php?id=${se.id}`);if(he.ok){const Ne=await he.json();Ne.success&&Ne.data&&(se=Ne.data)}}catch{}c(se),$(0),L(parseFloat(se.price)||0),P(1);let Ce=!1;if(se.images)try{const he=typeof se.images=="string"?JSON.parse(se.images):se.images;Ce=Array.isArray(he)&&he.length>0}catch{Ce=!1}if(!Ce&&!se.image&&Array.isArray(se.variations)&&se.variations.length>0){const he=se.variations[0];T(he);const Ne={};["color","size","title"].forEach(Ke=>{he[Ke]&&(Ne[Ke]=he[Ke])}),ne(Ne),he.price&&L(parseFloat(he.price))}let Pe=se.category_name||se.category||se.categoryName||"Uncategorized",Fe=se.category_slug||se.categorySlug||"";if((!Pe||Pe==="Uncategorized")&&se.category_id)try{const he=await(await fetch(`${fe}/categories.php`)).json();if(he.success&&Array.isArray(he.data)){const Ne=he.data.find(Ke=>Ke.id===se.category_id||String(Ke.id)===String(se.category_id)||Ke.slug===se.category_slug);Ne&&(Pe=Ne.name||Pe,Fe=Ne.slug||Fe||Of(Ne.name))}}catch{}if(!Pe||Pe==="Uncategorized"){const he=Py(se.name);Pe=he.label,Fe=Fe||he.slug}Fe||(Fe=Of(Pe)),v(Pe),h(Fe);let ie=[];try{ie=se.related_products?Array.isArray(se.related_products)?se.related_products:JSON.parse(se.related_products):[]}catch{}if(ie=ie.map(he=>String(typeof he=="object"?he.id:he)).filter(Boolean),ie.length>0){const he=await(await fetch(`${fe}/products.php?limit=200`)).json();if(he.success){const Ne=he.data.filter(Ke=>ie.includes(String(Ke.id))&&String(Ke.id)!==String(se.id));u(Ne)}}else{const he=await(await fetch(`${fe}/products.php?limit=20`)).json();he.success&&u(he.data.filter(Ne=>Ne.id!==se.id&&Ne.category_id===se.category_id).slice(0,8))}}else W(q.message||"Product not found")}catch(w){W("Failed: "+w.message)}finally{k(!1)}},te=R?.title||s?.name||"",ge=R?.price?parseFloat(R.price):Z||0,J=(ge*N).toFixed(2),Ee=w=>P(F=>Math.max(1,Math.min(s?.stock||99,F+w))),de=w=>{T(w);const F={};["color","size","title"].forEach(q=>{w[q]&&(F[q]=w[q])}),ne(F),w.price&&L(parseFloat(w.price))},Ze=(w,F)=>{const q={...E,[w]:F};if(ne(q),s?.variations?.length>0){const se=s.variations.find(Ce=>Object.keys(q).every(Pe=>Ce[Pe]?.toString().toLowerCase()===q[Pe]?.toString().toLowerCase()));se&&T(se)}},qt=w=>{if(!O.current)return;const F=O.current,q=F.querySelector(".pd-main-img");if(!q)return;F.getBoundingClientRect();const se=q.getBoundingClientRect(),Ce=w.clientX-se.left,Pe=w.clientY-se.top,Fe=Math.max(0,Math.min(se.width,Ce)),ie=Math.max(0,Math.min(se.height,Pe)),he=Fe/se.width*100,Ne=ie/se.height*100;_e({x:he,y:Ne})},Pt=w=>{if(!U)return;const F=w.currentTarget;if(!F)return;const q=F.parentElement.getBoundingClientRect(),se=F.getBoundingClientRect(),Ce=w.clientX-q.left,Pe=w.clientY-q.top,Fe=Math.max(0,Math.min(q.width,Ce)),ie=Math.max(0,Math.min(q.height,Pe)),he=240,Ne=160,Ke=Math.max(-he/2,Math.min(q.width-he/2,Fe-he/2)),xe=Math.max(-Ne/2,Math.min(q.height-Ne/2,ie-Ne/2));Q({x:Fe,y:ie,left:Ke,top:xe,visible:!0,containerWidth:q.width,containerHeight:q.height}),j({width:se.width,height:se.height})},Rt=()=>{Q(w=>({...w,visible:!1}))},Ge=()=>{H(!z)},It=w=>{w.stopPropagation(),ce(!U),U||Q({x:0,y:0,visible:!1})},tr=()=>{const w={product_id:s.id,name:R?.title?`${s.name} - ${R.title}`:s.name,price:ge,quantity:N,image:R?.image||s.images?.[0]||s.image,variants:E,sku:s.sku},F=JSON.parse(localStorage.getItem("cart")||"[]"),q=F.findIndex(se=>se.product_id===s.id);q>=0?F[q].quantity+=N:F.push(w),localStorage.setItem("cart",JSON.stringify(F)),alert("✅ Product added to cart!")},va=()=>{if(!(localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId"))){alert("⚠️ Please log in first!"),window.location.href="/login";return}const w={product_id:s.id,name:R?.title?`${s.name} - ${R.title}`:s.name,price:ge,quantity:N,image:R?.image||s.images?.[0]||s.image,variants:E,sku:s.sku},F=JSON.parse(localStorage.getItem("cart")||"[]"),q=F.findIndex(se=>se.product_id===s.id);q>=0?F[q].quantity+=N:F.push(w),localStorage.setItem("cart",JSON.stringify(F)),d("/checkout")},Kr=w=>[{label:"Operation Mode",key:"operation_mode",icon:"⚡"},{label:"Current Rating",key:"current_rating",icon:"🔌"},{label:"Operating Voltage",key:"operating_voltage",icon:"⚡"},{label:"Connector Type",key:"connector_type",icon:"🔧"},{label:"Power",key:"power",icon:"💡"},{label:"Material",key:"material",icon:"🧱"},{label:"Weight",key:"weight",icon:"⚖️"},{label:"Dimensions",key:"dimensions",icon:"📐"},{label:"SKU",key:"sku",icon:"🏷️"},{label:"Brand",key:"brand_name",icon:"🏢"},{label:"Category",key:"category_name",icon:"📁"}].filter(F=>w[F.key]).map(F=>({...F,value:w[F.key]}));if(x)return r.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",minHeight:"80vh",background:"#f8f9fa"},children:[r.jsx("div",{style:{fontSize:"4rem",animation:"spin 1s linear infinite"},children:"⏳"}),r.jsx("p",{style:{color:"#666",marginTop:"1rem"},children:"Loading product..."}),r.jsx("style",{children:"@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"})]});if(C||!s)return r.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",minHeight:"80vh",textAlign:"center",padding:"2rem",background:"#f8f9fa"},children:[r.jsx("div",{style:{fontSize:"5rem"},children:"⚠️"}),r.jsx("h3",{style:{color:"#2c3e50",margin:"1rem 0"},children:"Product Not Found"}),r.jsx("p",{style:{color:"#666",marginBottom:"2rem"},children:C}),r.jsx("button",{style:{padding:"1rem 2rem",background:"#0ba0cd",color:"#fff",border:"none",borderRadius:".5rem",fontWeight:"bold",cursor:"pointer"},onClick:()=>d("/shop"),children:"← Back to Shop"})]});let Nt=[];if(s.images)try{typeof s.images=="string"?Nt=JSON.parse(s.images):Array.isArray(s.images)&&(Nt=s.images)}catch{Nt=[]}const De=[];if(R?.image&&De.push(Le(R.image)),Array.isArray(Nt)&&Nt.length>0&&Nt.forEach(w=>{if(w){const F=Le(w);F&&!De.includes(F)&&De.push(F)}}),De.length===0&&s.image){const w=Le(s.image);w&&!De.includes(w)&&De.push(w)}De.length||De.push("https://via.placeholder.com/500?text=No+Image");const zr=()=>De[G]||De[0],jr=Kr(s),Yt=R?.old_price||s.old_price||s.compare_price,S=Yt&&ge?Math.round((1-ge/Yt)*100):s.discount_percentage||0;return r.jsxs("div",{style:{background:"#f8f9fa",padding:"2rem 1rem",minHeight:"100vh"},children:[r.jsxs(Mc,{children:[r.jsxs("title",{children:[s?.meta_title||s?.name||"Product Details"," | ElectriFit"]}),r.jsx("meta",{name:"description",content:s?.meta_description||s?.short_description||"High-quality electrical products"}),r.jsx("meta",{name:"keywords",content:s?.meta_keywords||s?.name}),r.jsx("meta",{property:"og:title",content:s?.meta_title||s?.name}),r.jsx("meta",{property:"og:description",content:s?.meta_description||s?.short_description||"High-quality electrical products"}),r.jsx("meta",{property:"og:image",content:De[0]||"https://via.placeholder.com/1200x630?text=ElectriFit"}),r.jsx("meta",{property:"og:type",content:"product"}),r.jsx("meta",{property:"og:url",content:typeof window<"u"?window.location.href:""}),s?.seo_url&&r.jsx("link",{rel:"canonical",href:`${typeof window<"u"?window.location.origin:""}/product/${s?.seo_url||s?.slug||s?.id}`})]}),r.jsx("style",{children:`
        .pd-img-box{position:relative;overflow:hidden;border-radius:.75rem;border:1px solid #e9ecef;background:#fff;aspect-ratio:1;min-height:400px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.05);}
        .pd-main-img{max-width:100%;max-height:100%;object-fit:contain;border-radius:.5rem;transition:transform .15s ease;display:block;cursor:zoom-in;user-select:none;}
        .pd-img-box.is-zoom .pd-main-img{transform:scale(1.8);transform-origin:var(--ox) var(--oy);cursor:zoom-out;}
        .pd-zoom-hint{position:absolute;bottom:10px;right:12px;background:rgba(0,0,0,.45);color:#fff;font-size:11px;padding:4px 10px;border-radius:20px;pointer-events:none;white-space:nowrap;}
        .pd-img-box.is-zoom .pd-zoom-hint{opacity:0;}
        .pd-thumb{border:2px solid #e9ecef;border-radius:.5rem;cursor:pointer;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#f8f9fa;transition:all .2s;overflow:hidden;padding:.4rem;}
        .pd-thumb:hover,.pd-thumb.active{border-color:#0ba0cd;box-shadow:0 0 0 3px rgba(11,160,205,.2);}
        .pd-thumb img{max-width:100%;max-height:100%;object-fit:contain;}
        .pd-lb{position:fixed;inset:0;background:rgba(0,0,0,.93);z-index:99999;display:flex;align-items:center;justify-content:center;animation:lbf .2s ease;}
        @keyframes lbf{from{opacity:0}to{opacity:1}}
        .pd-lb-img{max-width:88vw;max-height:82vh;object-fit:contain;border-radius:6px;box-shadow:0 20px 60px rgba(0,0,0,.5);animation:lbz .2s ease;user-select:none;transition:transform .15s ease;cursor:zoom-in;}
        .pd-lb-img.lb-zoomed{cursor:zoom-out;}
        .pd-lb-img-hint{position:absolute;bottom:8px;right:12px;background:rgba(0,0,0,.5);padding:4px 10px;border-radius:16px;color:#fff;font-size:12px;pointer-events:none;}
        .pd-lb-lens{position:absolute;width:240px;height:160px;border:2px solid rgba(255,255,255,0.85);box-shadow:0 12px 30px rgba(0,0,0,.4);background-repeat:no-repeat;border-radius:12px;pointer-events:none;}
        @keyframes lbz{from{transform:scale(.88);opacity:0}to{transform:scale(1);opacity:1}}
        .pd-lb-x{position:fixed;top:18px;right:22px;background:rgba(255,255,255,.14);border:none;color:#fff;font-size:26px;cursor:pointer;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;z-index:100000;}
        .pd-lb-x:hover{background:rgba(255,255,255,.28);}
        .pd-lb-arr{position:fixed;top:50%;transform:translateY(-50%);background:rgba(255,255,255,.14);border:none;color:#fff;font-size:28px;cursor:pointer;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;z-index:100000;}
        .pd-lb-arr:hover{background:rgba(255,255,255,.28);}
        .pd-lb-prev{left:16px;} .pd-lb-next{right:16px;}
        .pd-lb-ctr{position:fixed;bottom:80px;left:50%;transform:translateX(-50%);color:rgba(255,255,255,.55);font-size:13px;z-index:100000;}
        .pd-lb-thumbs{position:fixed;bottom:18px;left:50%;transform:translateX(-50%);display:flex;gap:8px;z-index:100000;max-width:90vw;overflow-x:auto;}
        .pd-lb-th{width:52px;height:52px;border-radius:6px;overflow:hidden;cursor:pointer;border:2px solid transparent;opacity:.55;transition:all .2s;flex-shrink:0;}
        .pd-lb-th.active{border-color:#0ba0cd;opacity:1;}
        .pd-lb-th img{width:100%;height:100%;object-fit:cover;}
        .pd-specs-tbl{width:100%;border-collapse:collapse;}
        .pd-specs-tbl tr:nth-child(even) td{background:#f8fafc;}
        .pd-specs-tbl td{padding:11px 16px;border-bottom:1px solid #f1f5f9;font-size:14px;vertical-align:middle;}
        .pd-specs-tbl td:first-child{color:#64748b;font-weight:600;width:44%;white-space:nowrap;}
        .pd-specs-tbl td:last-child{color:#0f172a;font-weight:700;}
        .pd-specs-tbl tr:last-child td{border-bottom:none;}
        .pd-price-live{display:inline-flex;align-items:baseline;gap:6px;flex-wrap:wrap;}
        .pd-total-tag{background:linear-gradient(135deg,#1f3a87,#0ba0cd);color:#fff;font-size:12px;padding:3px 10px;border-radius:20px;font-weight:700;margin-left:4px;}
        .pd-qty-wrap{display:inline-flex;align-items:center;border:2px solid #0ba0cd;border-radius:.5rem;overflow:hidden;background:#fff;}
        .pd-qty-btn{padding:.6rem 1rem;border:none;background:#f8f9fa;cursor:pointer;font-size:1.1rem;color:#1f3a87;font-weight:bold;transition:all .2s;user-select:none;}
        .pd-qty-btn:hover{background:#0ba0cd;color:#fff;}
        .pd-qty-val{width:56px;border:none;outline:none;text-align:center;font-weight:bold;font-size:1rem;color:#1f3a87;padding:.6rem;}
        .pd-related-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:1.5rem;margin-top:1.5rem;}
        .pd-rel-card{background:#fff;border-radius:.75rem;padding:1.25rem;box-shadow:0 2px 8px rgba(0,0,0,.08);cursor:pointer;transition:all .3s;border:1px solid #e9ecef;display:flex;flex-direction:column;}
        .pd-rel-card:hover{transform:translateY(-6px);border-color:#0ba0cd;box-shadow:0 8px 24px rgba(11,160,205,.2);}
        @media(max-width:768px){.pd-main-grid{grid-template-columns:1fr!important;}.pd-related-grid{grid-template-columns:repeat(2,1fr)!important;}}
        @media(max-width:480px){.pd-related-grid{grid-template-columns:1fr!important;}}
      `}),ke&&r.jsxs("div",{className:"pd-lb",onClick:()=>K(!1),children:[r.jsx("button",{className:"pd-lb-x",onClick:()=>K(!1),children:"✕"}),De.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{className:"pd-lb-arr pd-lb-prev",onClick:w=>{w.stopPropagation(),ve(F=>(F-1+De.length)%De.length)},children:"‹"}),r.jsx("button",{className:"pd-lb-arr pd-lb-next",onClick:w=>{w.stopPropagation(),ve(F=>(F+1)%De.length)},children:"›"})]}),r.jsxs("div",{style:{position:"relative"},onClick:w=>w.stopPropagation(),children:[r.jsx("img",{className:`pd-lb-img${U?" lb-zoomed":""}`,src:De[ye],alt:s.name,onError:w=>w.target.src="https://via.placeholder.com/800?text=Error",onMouseMove:Pt,onMouseEnter:()=>U&&Q(w=>({...w,visible:!0})),onMouseLeave:Rt,onDoubleClick:It,style:{transform:U?"scale(2.0)":"scale(1)",transformOrigin:"center center"},ref:re}),U&&pe.visible&&r.jsx("div",{className:"pd-lb-lens",style:{left:`${pe.left}px`,top:`${pe.top}px`,backgroundImage:`url(${De[ye]})`,backgroundSize:`${X.width*2}px ${X.height*2}px`,backgroundPosition:(()=>{const w=(pe.containerWidth-X.width)/2,F=(pe.containerHeight-X.height)/2,q=pe.x-w,se=pe.y-F;return`${-q*2+120}px ${-se*2+80}px`})()}}),!U&&r.jsx("div",{className:"pd-lb-img-hint",children:"🔍 Double-click to zoom, then hover to magnify"}),U&&!pe.visible&&r.jsx("div",{className:"pd-lb-img-hint",children:"🔍 Hover to magnify · Double-click to exit zoom"})]}),r.jsxs("div",{className:"pd-lb-ctr",children:[ye+1," / ",De.length]}),De.length>1&&r.jsx("div",{className:"pd-lb-thumbs",onClick:w=>w.stopPropagation(),children:De.map((w,F)=>r.jsx("div",{className:`pd-lb-th${F===ye?" active":""}`,onClick:()=>ve(F),children:r.jsx("img",{src:w,alt:"",onError:q=>q.target.src="https://via.placeholder.com/52"})},F))})]}),r.jsxs("div",{style:{maxWidth:1200,margin:"0 auto"},children:[r.jsxs("div",{style:{padding:"1rem 0",marginBottom:"1.5rem",fontSize:".9rem",color:"#666",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:".5rem"},children:[r.jsxs("div",{children:[r.jsx("span",{onClick:()=>d("/"),style:{cursor:"pointer",color:"#0ba0cd"},children:"Home"}),r.jsx("span",{style:{margin:"0 .5rem"},children:"→"}),r.jsx("span",{onClick:()=>d("/shop"),style:{cursor:"pointer",color:"#0ba0cd"},children:"Shop"}),s.category_name&&r.jsxs(r.Fragment,{children:[r.jsx("span",{style:{margin:"0 .5rem"},children:"→"}),r.jsx("span",{style:{cursor:"pointer",color:"#0ba0cd"},onClick:()=>d(`/shop?category=${s.category_slug||s.category_name}`),children:s.category_name})]}),r.jsx("span",{style:{margin:"0 .5rem"},children:"→"}),r.jsx("span",{style:{color:"#333",fontWeight:500},children:s.name})]}),s.category_name&&r.jsx("span",{style:{background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",padding:".35rem .8rem",borderRadius:"1rem",fontSize:".75rem",fontWeight:700,textTransform:"uppercase",whiteSpace:"nowrap"},children:s.category_name})]}),r.jsxs("div",{className:"pd-main-grid",style:{background:"#fff",borderRadius:".75rem",boxShadow:"0 2px 8px rgba(0,0,0,.06)",display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:"2rem",padding:"1.5rem",marginBottom:"2rem"},children:[r.jsxs("div",{children:[r.jsxs("div",{ref:O,className:`pd-img-box${z?" is-zoom":""}`,onMouseMove:qt,children:[r.jsx("img",{className:"pd-main-img",src:zr(),alt:s.name,onError:w=>w.target.src="https://via.placeholder.com/500?text=No+Image",onClick:()=>{ve(G),K(!0)},onDoubleClick:Ge,style:{"--ox":`${me.x}%`,"--oy":`${me.y}%`}}),r.jsx("div",{className:"pd-zoom-hint",children:"🔍 Double-click to zoom or click to open fullscreen"}),De.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{onClick:w=>{w.stopPropagation(),$(F=>F===0?De.length-1:F-1)},style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",background:"rgba(31,58,135,.7)",border:"none",color:"#fff",width:40,height:40,borderRadius:"50%",cursor:"pointer",fontSize:"1.2rem",fontWeight:"bold",zIndex:10,display:"flex",alignItems:"center",justifyContent:"center"},onMouseEnter:w=>w.currentTarget.style.background="#0ba0cd",onMouseLeave:w=>w.currentTarget.style.background="rgba(31,58,135,.7)",children:"❮"}),r.jsx("button",{onClick:w=>{w.stopPropagation(),$(F=>F===De.length-1?0:F+1)},style:{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"rgba(31,58,135,.7)",border:"none",color:"#fff",width:40,height:40,borderRadius:"50%",cursor:"pointer",fontSize:"1.2rem",fontWeight:"bold",zIndex:10,display:"flex",alignItems:"center",justifyContent:"center"},onMouseEnter:w=>w.currentTarget.style.background="#0ba0cd",onMouseLeave:w=>w.currentTarget.style.background="rgba(31,58,135,.7)",children:"❯"})]})]}),De.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${Math.min(De.length,5)},1fr)`,gap:".6rem",marginTop:".75rem"},children:De.map((w,F)=>r.jsx("div",{className:`pd-thumb${G===F?" active":""}`,onClick:()=>$(F),children:r.jsx("img",{src:w,alt:"",onError:q=>q.target.src="https://via.placeholder.com/72"})},F))}),r.jsxs("div",{style:{marginTop:6,textAlign:"center",fontSize:11,color:"#666"},children:[G+1," / ",De.length," · ",r.jsx("span",{style:{color:"#0ba0cd",cursor:"pointer",fontWeight:600},onClick:()=>{ve(G),K(!0)},children:"View Full ↗"})]})]})]}),r.jsxs("div",{children:[(s.brand_logo||s.brand_name)&&r.jsx("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:12},children:s.brand_logo?r.jsx("img",{src:s.brand_logo,alt:s.brand_name,style:{height:36,maxWidth:110,objectFit:"contain",border:"1px solid #e2e8f0",borderRadius:6,padding:"4px 8px",background:"#fff"},onError:w=>w.target.style.display="none"}):r.jsx("span",{style:{fontSize:12,fontWeight:800,color:"#0ba0cd",textTransform:"uppercase",letterSpacing:1,background:"#e0f2fe",padding:"4px 12px",borderRadius:20},children:s.brand_name})}),r.jsx("h1",{style:{fontSize:"2.25rem",fontWeight:700,color:"#1f3a87",marginBottom:".5rem",lineHeight:1.3},children:te}),r.jsxs("div",{style:{display:"flex",gap:".75rem",alignItems:"center",flexWrap:"wrap",marginBottom:12},children:[r.jsx("span",{style:{background:s.stock>0?"#d4edda":"#f8d7da",color:s.stock>0?"#155724":"#721c24",padding:".45rem .9rem",borderRadius:".35rem",fontWeight:600,fontSize:".9rem"},children:s.stock>0?"✓ In Stock":"✕ Out of Stock"}),R?.title&&r.jsxs("span",{style:{background:"#e0f2fe",color:"#0f172a",padding:".45rem .9rem",borderRadius:".35rem",fontWeight:600,fontSize:".9rem"},children:["Variant: ",R.title]}),r.jsxs("span",{style:{background:"#f0f4f8",padding:".45rem .9rem",borderRadius:".35rem",fontSize:".85rem",color:"#666"},children:["SKU: ",s.sku]})]}),s.rating>0&&r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:12},children:[r.jsx(ol,{value:Math.round(s.rating),size:20}),r.jsxs("span",{style:{color:"#64748b",fontSize:13},children:[s.rating,"/5"]}),s.review_count>0&&r.jsxs("span",{style:{color:"#94a3b8",fontSize:12},children:["(",s.review_count," reviews)"]})]}),r.jsxs("div",{style:{marginBottom:".75rem",background:"linear-gradient(135deg,#f0f9ff,#e0f2fe)",borderRadius:12,padding:"16px 20px"},children:[r.jsxs("div",{className:"pd-price-live",children:[r.jsxs("span",{style:{fontSize:"2.5rem",fontWeight:900,color:"#1f3a87"},children:["₹",J]}),Yt&&r.jsxs("span",{style:{fontSize:"1.3rem",textDecoration:"line-through",color:"#999"},children:["₹",(parseFloat(Yt)*N).toFixed(2)]}),N>1&&r.jsxs("span",{className:"pd-total-tag",children:["Total for ",N]})]}),r.jsxs("div",{style:{fontSize:13,color:"#64748b",marginTop:4},children:["₹",ge.toFixed(2)," per unit",S>0&&r.jsxs("span",{style:{marginLeft:12,display:"inline-flex",alignItems:"center",gap:"4px",background:"linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",color:"#fff",padding:"4px 10px",borderRadius:20,fontWeight:700,fontSize:12,boxShadow:"0 2px 8px rgba(220, 38, 38, 0.3)"},children:[r.jsx("span",{style:{fontSize:"13px",fontWeight:900},children:"🎉"}),S,"% OFF"]})]}),Yt&&S>0&&r.jsxs("div",{style:{color:"#16a34a",fontSize:13,fontWeight:700,marginTop:8,background:"#dcfce7",padding:"8px 12px",borderRadius:6,borderLeft:"3px solid #16a34a",display:"inline-block"},children:["✅ You save ₹",((parseFloat(Yt)-ge)*N).toFixed(2)," on ",N," unit",N>1?"s":""]})]}),s.description&&r.jsxs("div",{style:{background:"#f8f9fa",padding:"1rem",borderRadius:".75rem",marginBottom:"1rem",lineHeight:1.6,color:"#555",border:"1px solid #e9ecef"},children:[r.jsx("h4",{style:{fontSize:".9rem",fontWeight:700,color:"#1f3a87",marginBottom:".5rem",textTransform:"uppercase",letterSpacing:".5px"},children:"About This Product"}),r.jsx("p",{style:{margin:0,fontSize:".9rem"},children:s.description})]}),s.variants&&Object.keys(s.variants).length>0&&r.jsxs("div",{style:{marginBottom:"1rem",padding:"1rem",background:"#f8f9fa",borderRadius:".75rem",border:"1px solid #e9ecef"},children:[r.jsx("h3",{style:{fontSize:"1rem",fontWeight:700,color:"#1f3a87",marginBottom:".75rem",textTransform:"uppercase"},children:"Choose Options"}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"},children:Object.entries(s.variants).map(([w,F])=>r.jsxs("div",{children:[r.jsx("label",{style:{display:"block",fontWeight:700,marginBottom:".3rem",color:"#1f3a87",fontSize:".85rem",textTransform:"uppercase"},children:w}),r.jsxs("select",{value:E[w]||"",onChange:q=>Ze(w,q.target.value),style:{width:"100%",padding:".9rem 1rem",border:"2px solid #0ba0cd",borderRadius:".5rem",fontSize:".95rem",fontWeight:500,color:"#1f3a87",background:"#fff",cursor:"pointer"},children:[r.jsxs("option",{value:"",disabled:!0,children:["Select ",w]}),Array.isArray(F)&&F.map(q=>r.jsx("option",{value:q,children:q},q))]})]},w))})]}),s.variations?.length>0&&(()=>{const w=Array.isArray(s.variations)?s.variations:typeof s.variations=="string"?JSON.parse(s.variations):[];if(!Array.isArray(w)||w.length===0)return null;const F=w.map((q,se)=>({...q,key:q.title||`${q.color||""}-${q.size||""}-${q.price||""}-${se}`}));return r.jsxs("div",{style:{marginBottom:"1rem",padding:"1rem",background:"#fff7f0",borderRadius:".75rem",border:"1px solid #ffe6cc"},children:[r.jsxs("div",{style:{fontSize:13,fontWeight:700,color:"#334155",marginBottom:8},children:["Selected: ",r.jsx("strong",{style:{color:"#0ba0cd"},children:R?.title||E.color||"Not selected"})]}),r.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:F.map((q,se)=>{const Ce=q.title||[q.color,q.size].filter(Boolean).join(" / ")||`Option ${se+1}`,Pe=R&&R.title===q.title&&R.color===q.color&&R.size===q.size;return r.jsxs("button",{onClick:()=>de(q),style:{padding:"8px 16px",borderRadius:10,cursor:"pointer",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:10,transition:"all .2s",border:Pe?"2px solid #0ba0cd":"2px solid #e2e8f0",background:Pe?"#e0f2fe":"white",color:Pe?"#0369a1":"#334155"},children:[q.image&&r.jsx("img",{src:Le(q.image),alt:Ce,style:{width:28,height:28,borderRadius:6,objectFit:"cover"},onError:Fe=>Fe.target.style.display="none"}),r.jsx("span",{children:Ce}),q.price&&r.jsxs("span",{style:{color:"#0ba0cd",fontWeight:700},children:["₹",q.price]})]},q.key)})})]})})(),r.jsxs("div",{style:{marginBottom:"1.25rem"},children:[r.jsx("label",{style:{display:"block",fontWeight:700,marginBottom:".4rem",color:"#1f3a87",fontSize:".85rem",textTransform:"uppercase",letterSpacing:".5px"},children:"Quantity"}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"},children:[r.jsxs("div",{className:"pd-qty-wrap",children:[r.jsx("button",{className:"pd-qty-btn",onClick:()=>Ee(-1),children:"−"}),r.jsx("input",{type:"number",className:"pd-qty-val",value:N,min:"1",max:s.stock||99,onChange:w=>P(Math.max(1,Math.min(s.stock||99,parseInt(w.target.value)||1)))}),r.jsx("button",{className:"pd-qty-btn",onClick:()=>Ee(1),children:"+"})]}),N>1&&r.jsxs("div",{style:{background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",padding:"8px 16px",borderRadius:8,fontSize:13,fontWeight:700},children:[N," × ₹",ge.toFixed(2)," = ",r.jsxs("span",{style:{fontSize:16},children:["₹",J]})]})]}),s.stock>0&&s.stock<=20&&r.jsxs("div",{style:{marginTop:6,color:"#d97706",fontSize:13,fontWeight:600},children:["⚠️ Only ",s.stock," left in stock!"]})]}),r.jsxs("div",{style:{display:"flex",gap:"1rem",marginBottom:"1rem",flexWrap:"wrap"},children:[r.jsx("button",{onClick:tr,disabled:s.stock<=0,style:{flex:1,minWidth:140,padding:"1.1rem 2rem",background:"linear-gradient(135deg,#0ba0cd,#1f3a87)",color:"#fff",border:"none",borderRadius:".5rem",fontWeight:700,fontSize:"1rem",cursor:s.stock<=0?"not-allowed":"pointer",opacity:s.stock<=0?.5:1,transition:"all .3s",textTransform:"uppercase",boxShadow:"0 4px 15px rgba(31,58,135,.2)"},onMouseEnter:w=>{s.stock>0&&(w.currentTarget.style.transform="translateY(-2px)",w.currentTarget.style.boxShadow="0 6px 20px rgba(31,58,135,.35)")},onMouseLeave:w=>{w.currentTarget.style.transform="translateY(0)",w.currentTarget.style.boxShadow="0 4px 15px rgba(31,58,135,.2)"},children:"🛒 Add to Cart"}),r.jsx("button",{onClick:va,disabled:s.stock<=0,style:{flex:1,minWidth:120,padding:"1.1rem 2rem",background:"#fff",color:"#1f3a87",border:"2.5px solid #1f3a87",borderRadius:".5rem",fontWeight:700,fontSize:"1rem",cursor:s.stock<=0?"not-allowed":"pointer",opacity:s.stock<=0?.5:1,transition:"all .3s",textTransform:"uppercase"},onMouseEnter:w=>{s.stock>0&&(w.currentTarget.style.background="#1f3a87",w.currentTarget.style.color="#fff",w.currentTarget.style.transform="translateY(-2px)")},onMouseLeave:w=>{w.currentTarget.style.background="#fff",w.currentTarget.style.color="#1f3a87",w.currentTarget.style.transform="translateY(0)"},children:"💳 Buy Now"})]}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:".6rem",padding:"1rem",background:"#f8f9fa",borderRadius:".75rem"},children:["✓ 7 Days Replacement","✓ Cash on Delivery","✓ Secure Payment","✓ Free Delivery"].map(w=>r.jsx("div",{style:{fontSize:".82rem",color:"#495057",fontWeight:500},children:w},w))}),r.jsxs("div",{style:{marginTop:"1rem",padding:"1rem",background:"#f0f4f8",borderRadius:".5rem",border:"1px solid #e2e8f0"},children:[r.jsx("span",{style:{fontSize:".9rem",color:"#666",marginRight:".5rem"},children:"📂 Category:"}),r.jsx("span",{onClick:()=>d(`/categories/${f}`),style:{color:"#0ba0cd",cursor:"pointer",fontWeight:600,textDecoration:"underline",fontSize:".9rem"},children:b||"Uncategorized"})]})]})]}),jr.length>0&&r.jsxs("div",{style:{background:"#fff",borderRadius:".75rem",padding:28,marginBottom:"2rem",boxShadow:"0 4px 20px rgba(0,0,0,.06)",border:"1px solid #f1f5f9"},children:[r.jsx("h2",{style:{fontSize:"1.25rem",fontWeight:800,color:"#0f172a",marginBottom:20},children:"📋 Technical Specifications"}),r.jsx("table",{className:"pd-specs-tbl",children:r.jsx("tbody",{children:jr.map((w,F)=>r.jsxs("tr",{children:[r.jsxs("td",{children:[r.jsx("span",{style:{marginRight:6},children:w.icon}),w.label]}),r.jsx("td",{children:w.value})]},F))})})]}),r.jsx("div",{style:{background:"#fff",borderRadius:".75rem",padding:"2rem",marginBottom:"2rem",boxShadow:"0 4px 20px rgba(0,0,0,.06)"},children:r.jsx(Ry,{productId:i})}),p.length>0&&r.jsxs("div",{style:{background:"#fff",borderRadius:".75rem",padding:"2rem",boxShadow:"0 4px 20px rgba(0,0,0,.06)"},children:[r.jsx("h2",{style:{fontSize:"1.75rem",fontWeight:700,textAlign:"center",marginBottom:".5rem",color:"#1f3a87",textTransform:"uppercase"},children:"✨ You Might Also Like"}),r.jsxs("p",{style:{textAlign:"center",color:"#94a3b8",fontSize:14,marginBottom:0},children:[p.length," related products"]}),r.jsx("div",{className:"pd-related-grid",children:p.map(w=>{const F=w.old_price&&w.price?Math.round((1-w.price/w.old_price)*100):0,q=parseFloat(w.rating)||0,se=w.seo_url||w.slug||w.id;return r.jsxs("div",{className:"pd-rel-card",onClick:()=>{d(`/product/${se}`),window.scrollTo(0,0)},children:[r.jsxs("div",{style:{position:"relative"},children:[F>0&&r.jsxs("div",{style:{position:"absolute",top:8,left:8,background:"linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",color:"#fff",fontSize:11,fontWeight:900,width:48,height:48,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2,boxShadow:"0 4px 12px rgba(220, 38, 38, 0.3)",flexDirection:"column"},children:[r.jsxs("span",{style:{fontSize:16,fontWeight:900,lineHeight:1},children:[F,"%"]}),r.jsx("span",{style:{fontSize:9,fontWeight:700,letterSpacing:.5},children:"OFF"})]}),r.jsx("div",{style:{aspectRatio:"1",background:"#f8f9fa",borderRadius:".5rem",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:".75rem",overflow:"hidden",padding:"1rem"},children:r.jsx("img",{src:Le(w.image)||"https://via.placeholder.com/200?text=Product",alt:w.name,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain"},onError:Ce=>Ce.target.src="https://via.placeholder.com/200?text=Product"})})]}),w.category_name&&r.jsx("span",{style:{fontSize:11,color:"#0ba0cd",fontWeight:700,textTransform:"uppercase",letterSpacing:.5},children:w.category_name}),r.jsx("h5",{style:{fontWeight:600,color:"#1f3a87",margin:".4rem 0 .5rem",fontSize:".9rem",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",lineHeight:1.4,flex:1},children:w.name}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:8},children:[r.jsx("div",{style:{display:"flex",gap:1},children:[1,2,3,4,5].map(Ce=>r.jsx("span",{style:{fontSize:15,color:Ce<=Math.round(q)?"#f59e0b":"#d1d5db",lineHeight:1},children:"★"},Ce))}),q>0?r.jsx("span",{style:{fontSize:12,color:"#64748b",fontWeight:600},children:q.toFixed(1)}):r.jsx("span",{style:{fontSize:12,color:"#94a3b8"},children:"No reviews"}),w.review_count>0&&r.jsxs("span",{style:{fontSize:11,color:"#94a3b8"},children:["(",w.review_count,")"]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:4,marginBottom:".5rem"},children:[r.jsxs("span",{style:{fontSize:"1.2rem",fontWeight:800,color:"#0ba0cd"},children:["₹",w.price]}),w.old_price&&r.jsxs("span",{style:{fontSize:12,textDecoration:"line-through",color:"#aaa"},children:["₹",w.old_price]})]}),r.jsx("span",{style:{fontSize:11,fontWeight:600,color:w.stock>0?"#16a34a":"#dc2626",marginBottom:".6rem",display:"block"},children:w.stock>0?"✓ In Stock":"✕ Out of Stock"}),r.jsx("button",{style:{width:"100%",padding:".7rem",background:"linear-gradient(135deg,#0ba0cd,#1f3a87)",color:"#fff",border:"none",borderRadius:".5rem",fontWeight:700,cursor:"pointer",fontSize:".82rem",textTransform:"uppercase",letterSpacing:.5,marginTop:"auto"},children:"View Details →"})]},w.id)})})]})]})]})}var Ly=["color","size","title","className"];function Bc(){return Bc=Object.assign?Object.assign.bind():function(i){for(var d=1;d<arguments.length;d++){var s=arguments[d];for(var c in s)({}).hasOwnProperty.call(s,c)&&(i[c]=s[c])}return i},Bc.apply(null,arguments)}function Iy(i,d){if(i==null)return{};var s,c,p=Fy(i,d);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(i);for(c=0;c<u.length;c++)s=u[c],d.indexOf(s)===-1&&{}.propertyIsEnumerable.call(i,s)&&(p[s]=i[s])}return p}function Fy(i,d){if(i==null)return{};var s={};for(var c in i)if({}.hasOwnProperty.call(i,c)){if(d.indexOf(c)!==-1)continue;s[c]=i[c]}return s}var Eg=g.forwardRef(function(i,d){var s=i.color,c=s===void 0?"currentColor":s,p=i.size,u=p===void 0?"1em":p,b=i.title,v=b===void 0?null:b,f=i.className,h=f===void 0?"":f,x=Iy(i,Ly);return ht.createElement("svg",Bc({ref:d,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:u,height:u,fill:c,className:["bi","bi-heart-fill",h].filter(Boolean).join(" ")},x),v?ht.createElement("title",null,v):null,ht.createElement("path",{fillRule:"evenodd",d:"M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"}))});Eg.propTypes={color:He.string,size:He.oneOfType([He.string,He.number]),title:He.string,className:He.string};var Dy=["color","size","title","className"];function Hc(){return Hc=Object.assign?Object.assign.bind():function(i){for(var d=1;d<arguments.length;d++){var s=arguments[d];for(var c in s)({}).hasOwnProperty.call(s,c)&&(i[c]=s[c])}return i},Hc.apply(null,arguments)}function Wy(i,d){if(i==null)return{};var s,c,p=$y(i,d);if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(i);for(c=0;c<u.length;c++)s=u[c],d.indexOf(s)===-1&&{}.propertyIsEnumerable.call(i,s)&&(p[s]=i[s])}return p}function $y(i,d){if(i==null)return{};var s={};for(var c in i)if({}.hasOwnProperty.call(i,c)){if(d.indexOf(c)!==-1)continue;s[c]=i[c]}return s}var Tg=g.forwardRef(function(i,d){var s=i.color,c=s===void 0?"currentColor":s,p=i.size,u=p===void 0?"1em":p,b=i.title,v=b===void 0?null:b,f=i.className,h=f===void 0?"":f,x=Wy(i,Dy);return ht.createElement("svg",Hc({ref:d,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:u,height:u,fill:c,className:["bi","bi-star-fill",h].filter(Boolean).join(" ")},x),v?ht.createElement("title",null,v):null,ht.createElement("path",{d:"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"}))});Tg.propTypes={color:He.string,size:He.oneOfType([He.string,He.number]),title:He.string,className:He.string};const My=({onAddToCart:i=()=>{}})=>{const[d,s]=g.useState("newest"),[c,p]=g.useState([]),[u,b]=g.useState([]),[v,f]=g.useState([]),[h,x]=g.useState("all"),[k,C]=g.useState([]),[W,G]=g.useState("all"),[$,N]=g.useState(""),[P,E]=g.useState(""),[ne,R]=g.useState(!0),[T,Z]=g.useState(!1),[L,z]=g.useState(12),H=g.useRef(null),me=wr();g.useEffect(()=>{const Q=new URLSearchParams(me.search).get("category")||"all";x(Q),z(12)},[me.search]),g.useEffect(()=>{const Q=setTimeout(()=>{E($)},500);return()=>clearTimeout(Q)},[$]),g.useEffect(()=>{_e(),ke()},[]),g.useEffect(()=>{ye(),z(12)},[d,h,W,P]),g.useEffect(()=>{const Q=new IntersectionObserver(X=>{X[0].isIntersecting&&!T&&u.length<c.length&&(Z(!0),setTimeout(()=>{z(j=>j+12),Z(!1)},300))},{threshold:.1});return H.current&&Q.observe(H.current),()=>{H.current&&Q.unobserve(H.current)}},[T,u.length,c.length]),g.useEffect(()=>{b(c.slice(0,L))},[c,L]);const _e=async()=>{try{const Q=await(await fetch(`${mt}/categories.php`)).json();Q.success&&f(Q.data)}catch(Q){console.error("Error fetching categories:",Q)}},ke=async()=>{try{const Q=await(await fetch(`${mt}/brands.php`)).json();Q.success?C(Q.data||[]):C(JSON.parse(localStorage.getItem("brands")||"[]"))}catch{const Q=JSON.parse(localStorage.getItem("brands")||"[]");C(Q||[])}},K=(Q,X)=>{const j=[...Q];switch(X){case"price-low":return j.sort((O,re)=>parseFloat(O.price||0)-parseFloat(re.price||0));case"price-high":return j.sort((O,re)=>parseFloat(re.price||0)-parseFloat(O.price||0));case"rating":return j.sort((O,re)=>parseFloat(re.rating||0)-parseFloat(O.rating||0));case"name":return j.sort((O,re)=>(O.name||"").localeCompare(re.name||""));default:return j.sort((O,re)=>{const le=new Date(O.created_at||O.createdAt||0);return new Date(re.created_at||re.createdAt||0)-le})}},ye=async()=>{R(!0);try{let Q=`${mt}/products.php?sortBy=${d}`;h&&h!=="all"&&(Q+=`&category=${encodeURIComponent(h)}`),W&&W!=="all"&&(Q+=`&brand=${encodeURIComponent(W)}`),P&&(Q+=`&search=${encodeURIComponent(P)}`);const X=await(await fetch(Q)).json();if(X.success){let j=X.data;if(W&&W!=="all"){const O=W.toLowerCase().trim();j=j.filter(re=>(re.brand||re.brand_name||re.manufacturer||"").toString().toLowerCase().trim()===O)}if(h&&h!=="all"){const O=h.toLowerCase().trim();j.every(re=>(re.category_slug||re.category||"").toString().toLowerCase().trim()===O)||(j=j.filter(re=>{const le=(re.category_slug||re.category||"").toString().toLowerCase().trim(),te=(re.category_name||"").toString().toLowerCase().trim();return le===O||te===O}))}if(P&&P.trim()!==""){const O=P.toLowerCase().trim(),re=j.some(le=>(le.name||"").toLowerCase().includes(O)||(le.description||"").toLowerCase().includes(O));j.length===X.data.length&&(j=j.filter(le=>(le.name||"").toLowerCase().includes(O)||(le.description||"").toLowerCase().includes(O)||(le.category_name||"").toLowerCase().includes(O)||(le.brand||le.brand_name||"").toLowerCase().includes(O)))}j=K(j,d),p(j)}else p([])}catch(Q){console.error("Error fetching products:",Q),p([])}finally{R(!1)}},ve=Q=>{const X=Q.seo_url||Q.slug||Q.id;window.location.href=`/product/${X}`},U=(Q,X)=>{Q.stopPropagation(),i(X)},ce=()=>{x("all"),window.history.pushState({},"","/shop")},pe=v.find(Q=>Q.slug===h||Q.name?.toLowerCase()===h?.toLowerCase())?.name;return r.jsxs("div",{className:"shop-page",style:{minHeight:"100vh",background:"#f5f7fa",paddingTop:"40px",paddingBottom:"60px"},children:[r.jsx("style",{children:`
        .shop-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .shop-header {
          margin-bottom: 40px;
          text-align: center;
        }

        .shop-header h1 {
          font-size: 2.8rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .shop-header p {
          color: #64748b;
          font-size: 16px;
        }

        .filter-section {
          background: white;
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
          align-items: center;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .filter-group label {
          font-weight: 600;
          color: #0f172a;
          margin: 0;
          font-size: 14px;
          white-space: nowrap;
        }

        .filter-group input,
        .filter-group select {
          padding: 8px 12px;
          border: 2px solid #e2e8f0;
          border-radius: 6px;
          font-size: 14px;
          transition: all 0.3s ease;
          background: white;
          color: #333;
        }

        .filter-group input:focus,
        .filter-group select:focus {
          outline: none;
          border-color: #0ba0cd;
          box-shadow: 0 0 0 3px rgba(11, 160, 205, 0.1);
        }

        .filter-group input {
          min-width: 200px;
        }

        .filter-group select {
          min-width: 150px;
          cursor: pointer;
        }

        .filter-spacer {
          flex: 1;
        }

        .product-count {
          color: #64748b;
          font-size: 14px;
          font-weight: 500;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 40px;
        }

        .product-card {
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
          height: 100%;
          cursor: pointer;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .product-image-wrapper {
          position: relative;
          width: 100%;
          height: 200px;
          background: #f8fafc;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .discount-badge,
        .bestseller-badge {
          position: absolute;
          border-radius: 6px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .discount-badge {
          top: 12px;
          left: 12px;
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);
          padding: 0;
        }

        .discount-percent {
          font-size: 22px;
          font-weight: 900;
          line-height: 1;
          margin: 0;
        }

        .discount-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.5px;
          line-height: 1;
          margin-top: 2px;
        }

        .bestseller-badge {
          top: 12px;
          right: 12px;
          padding: 6px 12px;
          background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
          color: white;
        }

        .wishlist-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: white;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          transition: all 0.3s ease;
        }

        .wishlist-btn:hover {
          background: #dc2626;
          transform: scale(1.1);
        }

        .wishlist-btn:hover svg {
          color: white;
        }

        .product-body {
          padding: 12px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .product-name {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 6px;
          line-height: 1.3;
          min-height: 26px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-category {
          font-size: 11px;
          color: #0ba0cd;
          font-weight: 600;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .product-price-section {
          margin-bottom: 6px;
        }

        .product-price {
          font-size: 15px;
          font-weight: 800;
          color: #0ba0cd;
          display: inline-block;
        }

        .product-old-price {
          font-size: 11px;
          color: #94a3b8;
          text-decoration: line-through;
          margin-left: 6px;
        }

        .product-savings {
          display: block;
          font-size: 10px;
          color: #dc2626;
          font-weight: 700;
          margin-top: 4px;
          padding-top: 4px;
          border-top: 1px solid #fee2e2;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 6px;
        }

        .stars {
          display: flex;
          gap: 2px;
          color: #fbbf24;
          font-size: 12px;
        }

        .rating-count {
          font-size: 11px;
          color: #64748b;
        }

        .product-status {
          display: inline-block;
          padding: 3px 6px;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 700;
          margin-bottom: 6px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-in-stock {
          background: #dcfce7;
          color: #166534;
        }

        .status-low-stock {
          background: #fef3c7;
          color: #92400e;
        }

        .status-out-of-stock {
          background: #fee2e2;
          color: #991b1b;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: 9px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 13px;
          margin-top: auto;
        }

        .add-to-cart-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 58, 135, 0.3);
        }

        .add-to-cart-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .empty-state {
          text-align: center;
          padding: 60px 30px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .empty-state h4 {
          color: #0f172a;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 10px;
        }

        .empty-state p {
          color: #64748b;
          margin: 0;
        }

        .loading-spinner {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 400px;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #e2e8f0;
          border-top-color: #0ba0cd;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .active-filter-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          font-size: 13px;
          font-weight: 600;
        }

        .active-filter-tag button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 16px;
          padding: 0;
          line-height: 1;
          opacity: 0.8;
        }

        .active-filter-tag button:hover {
          opacity: 1;
        }

        @media (max-width: 1200px) {
          .products-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 768px) {
          .shop-header h1 {
            font-size: 2rem;
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 15px;
          }

          .filter-section {
            flex-direction: column;
            gap: 12px;
          }

          .filter-group {
            width: 100%;
          }

          .filter-group input,
          .filter-group select {
            width: 100%;
          }

          .product-image-wrapper {
            height: 180px;
          }

          .product-body {
            padding: 11px;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .product-image-wrapper {
            height: 150px;
          }

          .product-name {
            font-size: 12px;
          }

          .product-body {
            padding: 10px;
          }
        }
      `}),r.jsxs("div",{className:"shop-container",children:[r.jsxs("div",{className:"shop-header",children:[r.jsx("h1",{children:pe?`${pe} Products`:"Shop All Products"}),r.jsx("p",{children:"Browse our complete collection of electrical products"})]}),h!=="all"&&pe&&r.jsxs("div",{style:{marginBottom:"16px",display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("span",{style:{color:"#64748b",fontSize:"14px"},children:"Filtering by:"}),r.jsxs("span",{className:"active-filter-tag",children:["📁 ",pe,r.jsx("button",{onClick:ce,title:"Clear filter",children:"×"})]})]}),r.jsxs("div",{className:"filter-section",children:[r.jsxs("div",{className:"filter-group",children:[r.jsx("label",{children:"Search"}),r.jsx("input",{type:"text",placeholder:"Search products...",value:$,onChange:Q=>N(Q.target.value)})]}),r.jsxs("div",{className:"filter-group",children:[r.jsx("label",{children:"Category"}),r.jsxs("select",{value:h,onChange:Q=>{x(Q.target.value),Q.target.value!=="all"?window.history.pushState({},"",`/shop?category=${Q.target.value}`):window.history.pushState({},"","/shop")},children:[r.jsx("option",{value:"all",children:"All Categories"}),v.map(Q=>r.jsx("option",{value:Q.slug,children:Q.name},Q.id))]})]}),r.jsxs("div",{className:"filter-group",children:[r.jsx("label",{children:"Brand"}),r.jsxs("select",{value:W,onChange:Q=>G(Q.target.value),children:[r.jsx("option",{value:"all",children:"All Brands"}),k&&k.length>0&&k.map(Q=>r.jsx("option",{value:Q.name,children:Q.name},Q.id))]})]}),r.jsxs("div",{className:"filter-group",children:[r.jsx("label",{children:"Sort By"}),r.jsxs("select",{value:d,onChange:Q=>s(Q.target.value),children:[r.jsx("option",{value:"newest",children:"Newest First"}),r.jsx("option",{value:"price-low",children:"Price: Low to High"}),r.jsx("option",{value:"price-high",children:"Price: High to Low"}),r.jsx("option",{value:"rating",children:"Top Rated"}),r.jsx("option",{value:"name",children:"Name A-Z"})]})]}),r.jsx("div",{className:"filter-spacer"}),r.jsxs("div",{className:"product-count",children:["Found: ",r.jsx("strong",{children:c.length})," products"]})]}),ne?r.jsx("div",{className:"loading-spinner",children:r.jsx("div",{className:"spinner"})}):u.length>0?r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"products-grid",children:u.map(Q=>{const X=Q.discount_percentage>0?Q.discount_percentage:Ty(Q.old_price||Q.compare_price,Q.price);return r.jsxs("div",{className:"product-card",onClick:()=>ve(Q),children:[r.jsxs("div",{className:"product-image-wrapper",children:[r.jsx("img",{src:Le(Q.image)||"https://via.placeholder.com/280x200?text=Product",alt:Q.name,className:"product-image",onError:j=>j.target.src="https://via.placeholder.com/280x200?text=Product"}),X>0&&r.jsxs("div",{className:"discount-badge",children:[r.jsxs("div",{className:"discount-percent",children:[X,"%"]}),r.jsx("div",{className:"discount-label",children:"OFF"})]}),Q.is_bestseller&&r.jsx("div",{className:"bestseller-badge",children:"BESTSELLER"}),r.jsx("button",{className:"wishlist-btn",onClick:j=>j.stopPropagation(),title:"Add to wishlist",children:r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})})]}),r.jsxs("div",{className:"product-body",children:[r.jsx("div",{className:"product-category",children:Q.category_name}),r.jsx("h5",{className:"product-name",children:Q.name}),r.jsxs("div",{className:"product-rating",children:[r.jsx("div",{className:"stars",children:[...Array(5)].map((j,O)=>r.jsx("span",{children:O<Math.floor(Q.rating||0)?"★":"☆"},O))}),r.jsx("span",{className:"rating-count",children:Q.rating||0})]}),r.jsxs("div",{className:"product-price-section",children:[r.jsxs("span",{className:"product-price",children:["₹",parseFloat(Q.price).toFixed(2)]}),(Q.old_price||Q.compare_price)&&r.jsxs("span",{className:"product-old-price",children:["₹",parseFloat(Q.old_price||Q.compare_price).toFixed(2)]}),X>0&&r.jsxs("div",{className:"product-savings",children:["Save ",_y(Q.old_price||Q.compare_price,Q.price)]})]}),r.jsx("div",{children:r.jsx("span",{className:`product-status ${Q.status==="In Stock"?"status-in-stock":Q.status==="Low Stock"?"status-low-stock":"status-out-of-stock"}`,children:Q.status})}),r.jsx("button",{className:"add-to-cart-btn",onClick:j=>U(j,Q),disabled:Q.status==="Out of Stock",children:Q.status==="Out of Stock"?"Out of Stock":"Add to Cart"})]})]},Q.id)})}),u.length<c.length&&r.jsx("div",{ref:H,style:{display:"flex",justifyContent:"center",padding:"40px 20px",marginTop:"20px"},children:r.jsxs("div",{style:{textAlign:"center"},children:[r.jsx("div",{className:"spinner",style:{width:"40px",height:"40px",margin:"0 auto 15px"}}),r.jsx("p",{style:{color:"#64748b",fontSize:"14px",margin:0},children:"Loading more products..."})]})}),u.length===c.length&&c.length>0&&r.jsxs("div",{style:{textAlign:"center",padding:"40px 20px",color:"#64748b",fontSize:"14px"},children:["✅ All ",c.length," products loaded"]})]}):r.jsxs("div",{className:"empty-state",children:[r.jsx("h4",{children:"No Products Found"}),r.jsx("p",{children:"Try adjusting your filters or search terms"})]})]})]})},By=()=>{const i=At(),[d,s]=g.useState([]);g.useEffect(()=>{const f=JSON.parse(localStorage.getItem("cart")||"[]");s(f)},[]);const c=(f,h)=>{if(h<1)return;const x=[...d];x[f].quantity=h,s(x),localStorage.setItem("cart",JSON.stringify(x))},p=f=>{const h=d.filter((x,k)=>k!==f);s(h),localStorage.setItem("cart",JSON.stringify(h))},u=d.reduce((f,h)=>f+h.price*h.quantity,0),b=u>500?0:50,v=u+b;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        * { box-sizing: border-box; }
        
        .cart-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 40px 20px;
        }
        
        .cart-container {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .cart-page h1 {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 40px;
          letter-spacing: -0.5px;
        }
        
        .cart-content {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 30px;
          align-items: start;
        }
        
        @media (max-width: 768px) {
          .cart-content {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .cart-page h1 {
            font-size: 1.8rem;
            margin-bottom: 30px;
          }
        }
        
        .cart-items {
          background: #fff;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        
        .cart-item {
          display: grid;
          grid-template-columns: 120px 1fr auto auto auto;
          gap: 20px;
          align-items: center;
          padding: 20px 0;
          border-bottom: 1px solid #ecf0f1;
          transition: background 0.3s ease;
        }
        
        .cart-item:last-child {
          border-bottom: none;
        }
        
        .cart-item:hover {
          background: #f8f9fa;
          padding: 20px 15px;
          border-radius: 8px;
          margin: 0 -15px;
          padding-left: 15px;
          padding-right: 15px;
        }
        
        .cart-item img {
          width: 120px;
          height: 120px;
          border-radius: 8px;
          object-fit: cover;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        
        .item-details {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .item-details h3 {
          margin: 0 0 8px 0;
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          line-height: 1.4;
        }
        
        .item-details p {
          margin: 0;
          color: #7f8c8d;
          font-size: 0.95rem;
        }
        
        .item-price {
          font-size: 1.4rem !important;
          font-weight: 700 !important;
          color: #0b7cd5 !important;
          margin: 0 !important;
        }
        
        .quantity-control {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 2px solid #ecf0f1;
          border-radius: 6px;
          padding: 4px;
          background: #f8f9fa;
          min-width: 120px;
          justify-content: center;
        }
        
        .quantity-control button {
          width: 36px;
          height: 36px;
          border: none;
          background: #fff;
          color: #2c3e50;
          font-weight: 600;
          font-size: 1.1rem;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .quantity-control button:hover {
          background: #0b7cd5;
          color: #fff;
        }
        
        .quantity-control span {
          min-width: 30px;
          text-align: center;
          font-weight: 600;
          color: #2c3e50;
        }
        
        .btn-remove {
          background: #e74c3c;
          color: #fff;
          border: none;
          padding: 10px 20px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        
        .btn-remove:hover {
          background: #c0392b;
          box-shadow: 0 4px 12px rgba(231, 76, 60, 0.3);
          transform: translateY(-2px);
        }
        
        .order-summary {
          background: #fff;
          border-radius: 12px;
          padding: 30px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 20px;
        }
        
        .order-summary h2 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #2c3e50;
          margin: 0 0 20px 0;
          padding-bottom: 15px;
          border-bottom: 2px solid #ecf0f1;
        }
        
        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 0;
          font-size: 1rem;
          color: #555;
        }
        
        .summary-row span:last-child {
          font-weight: 600;
          color: #2c3e50;
        }
        
        .summary-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 0;
          margin-top: 15px;
          border-top: 2px solid #ecf0f1;
          border-bottom: 2px solid #ecf0f1;
          font-size: 1.2rem;
          font-weight: 700;
          color: #2c3e50;
        }
        
        .summary-total span:last-child {
          color: #0b7cd5;
          font-size: 1.4rem;
        }
        
        .btn-checkout {
          width: 100%;
          padding: 14px;
          margin-top: 20px;
          margin-bottom: 10px;
          background: linear-gradient(135deg, #0b7cd5 0%, #0066b3 100%);
          color: #fff;
          border: none;
          border-radius: 8px;
          font-weight: 700;
          font-size: 1.05rem;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(11, 124, 213, 0.3);
        }
        
        .btn-checkout:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(11, 124, 213, 0.4);
        }
        
        .btn-checkout:active {
          transform: translateY(0);
        }
        
        .btn-continue {
          width: 100%;
          padding: 14px;
          background: #fff;
          border: 2px solid #0b7cd5;
          color: #0b7cd5;
          border-radius: 8px;
          font-weight: 700;
          font-size: 1.05rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .btn-continue:hover {
          background: #f0f7ff;
          transform: translateY(-2px);
        }
        
        .empty-cart {
          text-align: center;
          background: #fff;
          padding: 60px 40px;
          border-radius: 12px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }
        
        .empty-cart h2 {
          font-size: 2rem;
          color: #2c3e50;
          margin-bottom: 30px;
        }
        
        .empty-cart p {
          color: #7f8c8d;
          font-size: 1.1rem;
          margin-bottom: 30px;
        }
        
        @media (max-width: 768px) {
          .cart-item {
            grid-template-columns: 100px 1fr;
            gap: 12px;
          }
          
          .cart-item img {
            width: 100px;
            height: 100px;
            grid-column: 1;
            grid-row: 1 / 4;
          }
          
          .item-details {
            grid-column: 2;
            grid-row: 1;
          }
          
          .quantity-control {
            grid-column: 2;
            grid-row: 2;
            width: 100%;
            margin-top: 10px;
          }
          
          .btn-remove {
            grid-column: 2;
            grid-row: 3;
            width: 100%;
            margin-top: 10px;
          }
          
          .order-summary {
            position: static;
          }
          
          .cart-items {
            padding: 20px;
          }
          
          .cart-item:hover {
            margin: 0;
            padding: 20px 0;
          }
        }
      `}),r.jsx("div",{className:"cart-page",children:r.jsxs("div",{className:"cart-container",children:[r.jsx("h1",{children:"🛒 Shopping Cart"}),d.length===0?r.jsxs("div",{className:"empty-cart",children:[r.jsx("h2",{children:"Cart is Empty"}),r.jsx("button",{className:"btn-checkout",onClick:()=>i("/shop"),children:"Go to Shop"})]}):r.jsxs("div",{className:"cart-content",children:[r.jsx("div",{className:"cart-items",children:d.map((f,h)=>r.jsxs("div",{className:"cart-item",children:[r.jsx("img",{src:f.image,alt:f.name}),r.jsxs("div",{className:"item-details",children:[r.jsx("h3",{children:f.name}),r.jsxs("p",{className:"item-price",children:["₹",f.price]})]}),r.jsxs("div",{className:"quantity-control",children:[r.jsx("button",{onClick:()=>c(h,f.quantity-1),children:"-"}),r.jsx("span",{children:f.quantity}),r.jsx("button",{onClick:()=>c(h,f.quantity+1),children:"+"})]}),r.jsx("button",{className:"btn-remove",onClick:()=>p(h),children:"Remove"})]},h))}),r.jsxs("div",{className:"order-summary",children:[r.jsx("h2",{children:"Order Summary"}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"Subtotal"}),r.jsxs("span",{children:["₹",u]})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"Shipping"}),r.jsx("span",{children:b===0?"FREE":`₹${b}`})]}),r.jsxs("div",{className:"summary-total",children:[r.jsx("span",{children:"Total"}),r.jsxs("span",{children:["₹",v]})]}),r.jsx("button",{className:"btn-checkout",onClick:()=>i("/checkout"),children:"Checkout"}),r.jsx("button",{className:"btn-continue",onClick:()=>i("/shop"),children:"Continue Shopping"})]})]})]})})]})},Hy=()=>{const i=At(),[d,s]=g.useState([]),[c,p]=g.useState("cod"),[u,b]=g.useState(0),[v,f]=g.useState(!1),[h,x]=g.useState(!1),[k,C]=g.useState(""),[W,G]=g.useState(""),[$,N]=g.useState(""),[P,E]=g.useState(""),[ne,R]=g.useState(""),[T,Z]=g.useState(!1),[L,z]=g.useState(!1),[H,me]=g.useState(!1),[_e,ke]=g.useState("login"),K=[{type:"Home",name:"John Doe",address:"123, Main Street, Apartment 4B",city:"Mumbai",state:"Maharashtra",pincode:"400001",phone:"+91 98765 43210"},{type:"Office",name:"John Doe",address:"456, Business Park, Tower A",city:"Mumbai",state:"Maharashtra",pincode:"400051",phone:"+91 98765 43210"}];g.useEffect(()=>{const j=JSON.parse(localStorage.getItem("cart")||"[]");if(j.length===0){alert("⚠️ Your cart is empty!"),i("/cart");return}s(j);const O=localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId");x(O)},[i]);const ye=async j=>{j.preventDefault(),z(!0);try{const O=await(await fetch(`${fe}/login.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:k,password:W})})).json();O.success?(localStorage.setItem("userLoggedIn","true"),localStorage.setItem("userId",O.user.id),localStorage.setItem("userName",O.user.name),localStorage.setItem("userEmail",O.user.email),x(!0),alert("✅ Login successful!")):alert("❌ "+(O.message||"Login failed"))}catch(O){console.error("Login error:",O),alert("❌ Login failed. Please try again.")}finally{z(!1)}},ve=async j=>{j.preventDefault(),z(!0);try{const O=await(await fetch(`${fe}/register.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:$,email:P,password:ne})})).json();O.success?(alert("✅ Account created successfully! Please login."),Z(!1),N(""),E(""),R("")):alert("❌ "+(O.message||"Signup failed"))}catch(O){console.error("Signup error:",O),alert("❌ Signup failed. Please try again.")}finally{z(!1)}},U=d.reduce((j,O)=>j+O.price*O.quantity,0),ce=U>500?0:50,pe=Math.round(U*.18),Q=U+ce+pe,X=async()=>{if(!v){if(!h){me(!0),ke("login");return}f(!0);try{const j=K[u];console.log("🔍 Testing server connection...");try{const J=await(await fetch(testUrl)).json();console.log("✅ Server is reachable:",J)}catch{console.error("❌ Server NOT reachable!"),alert(`❌ Backend server is not running!

Please check:
1. XAMPP/WAMP Apache is running
2. MySQL is running
3. Project is in correct folder`),f(!1);return}const O={user_id:3,total_amount:Q,payment_method:c.toUpperCase(),payment_status:c==="cod"?"Pending":"Paid",status:"Pending",shipping_address:j.address,shipping_city:j.city,shipping_state:j.state,shipping_pincode:j.pincode,items:d.map(J=>({product_id:J.id||1,quantity:J.quantity,price:J.price})),notes:`Payment: ${c.toUpperCase()}, Type: ${j.type}`};console.log("📤 Sending order:",O);const re=`${fe}/orders.php`;console.log("🌐 API URL:",re);const le=await fetch(re,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(O),mode:"cors"});console.log("📥 Response Status:",le.status),console.log("📥 Response Headers:",Object.fromEntries([...le.headers.entries()]));const te=await le.text();if(console.log("📄 Raw Response:",te),!te||te.trim()==="")throw new Error("Empty response from server - Check backend logs");let ge;try{ge=JSON.parse(te)}catch(J){console.error("❌ JSON Parse Error:",J),console.error("❌ Response was:",te),alert(`Server returned invalid response:

`+te.substring(0,200)),f(!1);return}if(console.log("✅ Parsed Result:",ge),ge.success){const J={id:ge.order_number,date:new Date().toISOString(),items:d,total:Q,status:"Pending"},Ee=JSON.parse(localStorage.getItem("orders")||"[]");Ee.unshift(J),localStorage.setItem("orders",JSON.stringify(Ee)),localStorage.removeItem("cart"),alert(`🎉 Order placed successfully!

Order Number: ${ge.order_number}

Check Admin Panel!`),i("/my-orders")}else alert("❌ Error: "+ge.message),f(!1)}catch(j){console.error("❌ Full Error:",j),console.error("❌ Error Name:",j.name),console.error("❌ Error Message:",j.message);let O=`❌ Failed to place order!

`;j.name==="TypeError"&&j.message.includes("fetch")?(O+=`Network Error - Server not reachable!

`,O+=`Please check:
`,O+=`1. XAMPP/WAMP is running
`,O+=`2. Apache & MySQL are started
`,O+=`3. Project folder is correct
`,O+="4. URL: http://localhost/elecrifit/"):O+=j.message,alert(O),f(!1)}}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .checkout-page{min-height:100vh;background:#f8f9fa;padding:3rem 1rem}
        .checkout-container{max-width:1200px;margin:auto}
        h1{text-align:center;margin-bottom:2rem;color:#2c3e50}

        .checkout-content{display:grid;grid-template-columns:1fr 400px;gap:2rem}
        @media(max-width:992px){.checkout-content{grid-template-columns:1fr}}

        .checkout-card{
          background:#fff;border-radius:1rem;padding:2rem;
          box-shadow:0 4px 20px rgba(0,0,0,.08);margin-bottom:2rem
        }

        .checkout-card h2{
          font-size:1.4rem;margin-bottom:1rem;
          border-bottom:2px solid #e9ecef;padding-bottom:.5rem
        }

        .saved-address{
          border:2px solid #e9ecef;border-radius:.75rem;
          padding:1.2rem;margin-bottom:1rem;cursor:pointer;position:relative;
          transition:all 0.3s ease
        }
        .saved-address:hover{border-color:#667eea;transform:translateY(-2px)}
        .saved-address.selected{
          border-color:#667eea;
          background:linear-gradient(135deg,rgba(102,126,234,.1),rgba(118,75,162,.1))
        }
        .saved-address input{position:absolute;top:1rem;right:1rem}
        .saved-address h5{margin:0 0 0.5rem;color:#2c3e50;font-weight:600}
        .saved-address p{margin:0.25rem 0;color:#666;font-size:0.9rem}

        .payment-option{
          border:2px solid #e9ecef;border-radius:.75rem;
          padding:1.2rem;margin-bottom:1rem;cursor:pointer;
          display:flex;gap:1rem;align-items:center;
          transition:all 0.3s ease
        }
        .payment-option:hover{border-color:#667eea;transform:translateY(-2px)}
        .payment-option.selected{
          border-color:#667eea;
          background:linear-gradient(135deg,rgba(102,126,234,.1),rgba(118,75,162,.1))
        }

        .payment-icon{
          width:55px;height:55px;background:#f1f3f5;
          display:flex;align-items:center;justify-content:center;
          font-size:1.8rem;border-radius:.5rem
        }

        .order-summary-box{
          background:linear-gradient(135deg,#667eea,#764ba2);
          color:#fff;border-radius:1rem;padding:2rem;position:sticky;top:90px
        }

        .order-summary-box h2{border:none;padding:0;margin-bottom:1.5rem}

        .summary-item{
          display:flex;gap:1rem;border-bottom:1px solid rgba(255,255,255,.2);
          padding-bottom:1rem;margin-bottom:1rem
        }
        .summary-item img{
          width:60px;height:60px;border-radius:.5rem;object-fit:cover;
          border:2px solid rgba(255,255,255,0.3)
        }
        .summary-item > div{flex:1}
        .summary-item > div > div:first-child{font-weight:600;margin-bottom:0.25rem}
        .summary-item small{opacity:0.8}

        .summary-row,.summary-total{
          display:flex;justify-content:space-between;margin:.5rem 0
        }
        .summary-total{
          font-size:1.4rem;font-weight:700;margin-top:1rem;
          padding-top:1rem;border-top:2px solid rgba(255,255,255,0.3)
        }

        .btn-place-order{
          width:100%;padding:1.2rem;background:#fff;color:#667eea;
          border:none;border-radius:.75rem;font-weight:700;margin-top:1.5rem;
          cursor:pointer;transition:all 0.3s;font-size:1.1rem
        }
        .btn-place-order:hover:not(:disabled){
          transform:translateY(-2px);
          box-shadow:0 8px 20px rgba(0,0,0,0.2)
        }
        .btn-place-order:disabled{
          opacity:0.6;cursor:not-allowed
        }

        .security-badge{
          border-top:2px solid rgba(255,255,255,.3);
          margin-top:1.5rem;padding-top:1.2rem;font-size:.9rem;
          text-align:center;opacity:0.9
        }

        .debug-info{
          background:#1e293b;color:#0f0;padding:1rem;
          border-radius:0.5rem;margin-top:1rem;font-family:monospace;
          font-size:0.85rem;max-height:200px;overflow-y:auto;
        }
      `}),r.jsx("div",{className:"checkout-page",children:r.jsxs("div",{className:"checkout-container",children:[r.jsxs("div",{style:{marginBottom:"1.5rem"},children:[r.jsx("h1",{style:{margin:0,background:"linear-gradient(135deg, #667eea, #764ba2)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",fontSize:"2.6rem",fontWeight:"800"},children:"🛍️ Checkout"}),r.jsxs("p",{style:{margin:"0.75rem 0 0 0",color:"#6c757d",fontSize:"1rem"},children:["Already a customer?"," ",r.jsx("button",{onClick:()=>{ke("login"),me(!0)},style:{border:"none",background:"transparent",color:"#667eea",fontWeight:"700",cursor:"pointer",textDecoration:"underline",padding:0},children:"Sign In"})," ","or"," ",r.jsx("button",{onClick:()=>{ke("signup"),me(!0)},style:{border:"none",background:"transparent",color:"#667eea",fontWeight:"700",cursor:"pointer",textDecoration:"underline",padding:0},children:"Sign Up"})," ","to complete checkout."]})]}),r.jsxs("div",{className:"checkout-content",style:{opacity:1,pointerEvents:"auto",filter:"none"},children:[r.jsxs("div",{children:[r.jsxs("div",{className:"checkout-card",children:[r.jsx("h2",{children:"📍 Delivery Address"}),K.map((j,O)=>r.jsxs("div",{className:`saved-address ${u===O?"selected":""}`,onClick:()=>b(O),children:[r.jsx("input",{type:"radio",checked:u===O,readOnly:!0}),r.jsxs("h5",{children:[j.type," - ",j.name]}),r.jsx("p",{children:j.address}),r.jsxs("p",{children:[j.city,", ",j.state," - ",j.pincode]}),r.jsxs("p",{children:["📞 ",j.phone]})]},O))]}),r.jsxs("div",{className:"checkout-card",children:[r.jsx("h2",{children:"💳 Payment Method"}),[{value:"cod",label:"Cash on Delivery",icon:"💵"},{value:"upi",label:"UPI Payment",icon:"📱"},{value:"card",label:"Credit/Debit Card",icon:"💳"},{value:"wallet",label:"Digital Wallet",icon:"👛"}].map(j=>r.jsxs("div",{className:`payment-option ${c===j.value?"selected":""}`,onClick:()=>p(j.value),children:[r.jsx("input",{type:"radio",checked:c===j.value,readOnly:!0}),r.jsx("div",{className:"payment-icon",children:j.icon}),r.jsx("div",{children:r.jsx("strong",{children:j.label})})]},j.value))]})]}),r.jsxs("div",{className:"order-summary-box",children:[r.jsx("h2",{children:"📋 Order Summary"}),d.map((j,O)=>r.jsxs("div",{className:"summary-item",children:[r.jsx("img",{src:j.image||"https://via.placeholder.com/60",alt:j.name,onError:re=>re.target.src="https://via.placeholder.com/60?text=No+Image"}),r.jsxs("div",{children:[r.jsx("div",{children:j.name}),r.jsxs("small",{children:["Qty: ",j.quantity," × ₹",j.price]}),r.jsxs("div",{style:{marginTop:"0.5rem",fontWeight:"600"},children:["₹",j.price*j.quantity]})]})]},O)),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"Subtotal"}),r.jsxs("span",{children:["₹",U]})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"Shipping"}),r.jsx("span",{children:ce===0?"FREE 🎉":`₹${ce}`})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{children:"Tax (18%)"}),r.jsxs("span",{children:["₹",pe]})]}),r.jsxs("div",{className:"summary-total",children:[r.jsx("span",{children:"Total"}),r.jsxs("span",{children:["₹",Q]})]}),r.jsx("button",{className:"btn-place-order",onClick:X,disabled:v,children:v?"⏳ Placing Order...":"🎉 Place Order"}),r.jsx("div",{className:"security-badge",children:"🔒 100% Safe & Secure Payment"})]})]})]})}),H&&r.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:9999,display:"flex",justifyContent:"center",alignItems:"center",padding:"1rem"},onClick:()=>me(!1),children:r.jsxs("div",{style:{width:"100%",maxWidth:"420px",background:"white",borderRadius:"15px",padding:"2rem",boxShadow:"0 25px 45px rgba(0,0,0,0.25)"},onClick:j=>j.stopPropagation(),children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"1.25rem"},children:[r.jsx("h2",{style:{margin:0,fontSize:"1.45rem",color:"#212529"},children:_e==="login"?"Sign In":"Register"}),r.jsx("button",{onClick:()=>me(!1),style:{background:"none",border:"none",color:"#888",fontSize:"1rem",cursor:"pointer"},children:"✕"})]}),_e==="login"?r.jsxs("form",{onSubmit:ye,style:{display:"flex",flexDirection:"column",gap:"0.9rem"},children:[r.jsx("input",{type:"email",value:k,onChange:j=>C(j.target.value),required:!0,placeholder:"Email",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),r.jsx("input",{type:"password",value:W,onChange:j=>G(j.target.value),required:!0,placeholder:"Password",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),r.jsx("button",{type:"submit",disabled:L,style:{padding:"0.8rem",borderRadius:"0.6rem",border:"none",color:"white",background:"#667eea",cursor:"pointer"},children:L?"⏳ Signing in...":"🔑 Sign In"})]}):r.jsxs("form",{onSubmit:ve,style:{display:"flex",flexDirection:"column",gap:"0.9rem"},children:[r.jsx("input",{type:"text",value:$,onChange:j=>N(j.target.value),required:!0,placeholder:"Full Name",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),r.jsx("input",{type:"email",value:P,onChange:j=>E(j.target.value),required:!0,placeholder:"Email",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),r.jsx("input",{type:"password",value:ne,onChange:j=>R(j.target.value),required:!0,minLength:"6",placeholder:"Password",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),r.jsx("button",{type:"submit",disabled:L,style:{padding:"0.8rem",borderRadius:"0.6rem",border:"none",color:"white",background:"#28a745",cursor:"pointer"},children:L?"⏳ Creating...":"📝 Create Account"})]}),r.jsx("div",{style:{marginTop:"1rem",textAlign:"center",color:"#5f646e"},children:_e==="login"?r.jsxs(r.Fragment,{children:["Don't have an account? ",r.jsx("button",{type:"button",onClick:()=>ke("signup"),style:{color:"#667eea",border:"none",background:"none",cursor:"pointer",fontWeight:"700"},children:"Sign up"})]}):r.jsxs(r.Fragment,{children:["Already have an account? ",r.jsx("button",{type:"button",onClick:()=>ke("login"),style:{color:"#667eea",border:"none",background:"none",cursor:"pointer",fontWeight:"700"},children:"Sign in"})]})})]})})]})},Uy=()=>{const i=At(),[d]=sg(),[s,c]=g.useState([]),[p,u]=g.useState("all"),[b,v]=g.useState(null),[f,h]=g.useState(!1),[x,k]=g.useState("orders"),[C,W]=g.useState({name:"",email:"",phone:"",address:""}),[G,$]=g.useState(!1),[N,P]=g.useState(!1);g.useEffect(()=>{const L=d.get("tab");L==="profile"?k("profile"):L==="orders"&&k("orders"),E(),ne()},[d]);const E=async()=>{h(!0);try{const L=localStorage.getItem("userId")||1,z=await(await fetch(`${fe}/orders.php?user_id=${L}`)).json();if(z.success){let H=z.data;p!=="all"&&(H=H.filter(me=>me.status===p)),c(H)}}catch(L){console.error("Error loading orders:",L)}finally{h(!1)}},ne=async()=>{try{const L=localStorage.getItem("userId")||1,z=await(await fetch(`${fe}/users.php?id=${L}`)).json();if(z.success&&z.data){const H=z.data;W({name:H.name||"",email:H.email||"",phone:H.phone||"",address:H.address||""})}}catch(L){console.error("Error loading user profile:",L);const z=localStorage.getItem("userName")||"",H=localStorage.getItem("userEmail")||"";W(me=>({...me,name:z,email:H}))}},R=async L=>{L.preventDefault(),P(!0);try{const z=localStorage.getItem("userId")||1,H=await(await fetch(`${fe}/users.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:z,...C})})).json();H.success?(alert("✅ Profile updated successfully!"),localStorage.setItem("userName",C.name),$(!1)):alert("Error: "+H.message)}catch(z){console.error("Error updating profile:",z),alert("Failed to update profile!")}finally{P(!1)}},T=async L=>{if(window.confirm("Are you sure you want to cancel this order?"))try{const z=await(await fetch(`${fe}/orders.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:L,status:"Cancelled"})})).json();z.success?(alert("✅ Order cancelled successfully!"),E()):alert("Error: "+z.message)}catch(z){console.error("Failed to cancel order:",z),alert("Failed to cancel order!")}},Z=async L=>{try{const z=await(await fetch(`${fe}/orders.php?id=${L}`)).json();if(z.success&&z.data.items){const H=JSON.parse(localStorage.getItem("cart")||"[]");z.data.items.forEach(me=>{H.push({id:me.product_id,name:me.product_name,price:me.price,quantity:me.quantity,image:me.product_image})}),localStorage.setItem("cart",JSON.stringify(H)),alert("✅ Items added to cart!"),i("/cart")}}catch(z){console.error("Failed to reorder:",z),alert("Failed to add items to cart!")}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .account-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 3rem 1rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .account-container {
          max-width: 1200px;
          margin: auto;
        }

        .account-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .account-header h1 {
          font-size: 2.8rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.5rem;
        }

        .account-header p {
          color: #64748b;
          font-size: 1.1rem;
        }

        .tab-navigation {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          background: white;
          border-radius: 1rem;
          padding: 1rem;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          justify-content: center;
          flex-wrap: wrap;
        }

        .tab-btn {
          padding: 0.8rem 2rem;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 600;
          font-size: 1rem;
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
          color: #64748b;
          position: relative;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .tab-btn:hover {
          color: #0ba0cd;
        }

        .tab-btn.active {
          color: #0ba0cd;
          border-bottom-color: #0ba0cd;
        }

        .tab-btn svg {
          flex-shrink: 0;
          color: inherit;
        }

        .tab-content {
          animation: fadeIn 0.3s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* ORDERS TAB */
        .filter-tabs {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2rem;
          justify-content: center;
        }

        .filter-tab {
          padding: 0.7rem 1.4rem;
          background: white;
          border: 2px solid #e2e8f0;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
          color: #64748b;
          font-size: 0.95rem;
        }

        .filter-tab:hover {
          border-color: #0ba0cd;
          color: #0ba0cd;
        }

        .filter-tab.active {
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border-color: #0ba0cd;
        }

        .order-card {
          background: white;
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          margin-bottom: 2rem;
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
        }

        .order-card:hover {
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 1.5rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .order-info h3 {
          font-size: 1.3rem;
          font-weight: 700;
          color: #0f172a;
          margin: 0 0 0.3rem;
        }

        .order-date {
          color: #94a3b8;
          font-size: 0.9rem;
        }

        .status-badge {
          padding: 0.6rem 1.5rem;
          border-radius: 2rem;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .status-pending { background: #fef3c7; color: #92400e; }
        .status-processing { background: #dbeafe; color: #0c4a6e; }
        .status-shipped { background: #cffafe; color: #164e63; }
        .status-delivered { background: #dcfce7; color: #166534; }
        .status-cancelled { background: #fee2e2; color: #7f1d1d; }

        .order-items {
          display: grid;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .order-item {
          display: flex;
          gap: 1.2rem;
          align-items: center;
          background: #f8fafc;
          padding: 1.2rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .order-item:hover {
          background: #f1f5f9;
          border-color: #0ba0cd;
        }

        .order-item img {
          width: 90px;
          height: 90px;
          border-radius: 0.75rem;
          object-fit: cover;
          border: 1px solid #e2e8f0;
        }

        .order-item-info h5 {
          font-size: 1rem;
          font-weight: 600;
          color: #0f172a;
          margin: 0 0 0.5rem;
        }

        .order-item-info p {
          margin: 0.3rem 0;
          color: #64748b;
          font-size: 0.9rem;
        }

        .item-price {
          font-weight: 700;
          color: #0ba0cd;
          font-size: 1.1rem;
        }

        .order-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 2px solid #e2e8f0;
          padding-top: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .order-total {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .order-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .order-actions button {
          padding: 0.8rem 2rem;
          border: none;
          border-radius: 0.5rem;
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.95rem;
        }

        .btn-cancel {
          background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
        }

        .btn-cancel:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(220, 53, 69, 0.3);
        }

        .btn-reorder {
          background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%);
        }

        .btn-reorder:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(40, 167, 69, 0.3);
        }

        /* ACCOUNT TAB */
        .profile-card {
          background: white;
          border-radius: 1rem;
          padding: 2.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
          max-width: 700px;
          margin: 0 auto;
        }

        .profile-header {
          text-align: center;
          margin-bottom: 2.5rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid #e2e8f0;
        }

        .profile-avatar {
          width: 120px;
          height: 120px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          margin: 0 auto 1rem;
          box-shadow: 0 4px 15px rgba(31, 58, 135, 0.3);
          color: white;
        }

        .profile-header h2 {
          font-size: 1.8rem;
          color: #0f172a;
          margin: 0 0 0.3rem;
          font-weight: 700;
        }

        .profile-header p {
          color: #64748b;
          margin: 0;
        }

        .profile-form {
          display: grid;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-weight: 600;
          color: #0f172a;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        .form-group input,
        .form-group textarea {
          padding: 0.9rem 1.2rem;
          border: 2px solid #e2e8f0;
          border-radius: 0.5rem;
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s ease;
          background: #f8fafc;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #0ba0cd;
          background: white;
          box-shadow: 0 0 0 3px rgba(11, 160, 205, 0.1);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 100px;
        }

        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 2px solid #e2e8f0;
        }

        .btn-primary {
          flex: 1;
          padding: 1rem;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(31, 58, 135, 0.3);
        }

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .btn-secondary {
          flex: 1;
          padding: 1rem;
          background: #e2e8f0;
          color: #0f172a;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1rem;
        }

        .btn-secondary:hover {
          background: #cbd5e1;
        }

        .empty-message {
          text-align: center;
          background: white;
          padding: 4rem 2rem;
          border-radius: 1rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          border: 1px solid #e2e8f0;
        }

        .empty-message .emoji {
          font-size: 5rem;
          margin-bottom: 1rem;
        }

        .empty-message h3 {
          font-size: 1.5rem;
          color: #0f172a;
          margin: 0 0 0.5rem;
        }

        .empty-message p {
          color: #64748b;
          margin: 0 0 1.5rem;
        }

        .empty-message button {
          padding: 0.9rem 2rem;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .empty-message button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 58, 135, 0.3);
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: #0ba0cd;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .info-box {
          background: #f8fafc;
          padding: 1.5rem;
          border-radius: 0.75rem;
          border: 1px solid #e2e8f0;
        }

        .info-box label {
          display: block;
          color: #94a3b8;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .info-box p {
          color: #0f172a;
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0;
        }

        @media (max-width: 768px) {
          .account-header h1 {
            font-size: 2rem;
          }

          .tab-navigation {
            gap: 0.5rem;
          }

          .tab-btn {
            padding: 0.6rem 1.2rem;
            font-size: 0.9rem;
          }

          .order-card,
          .profile-card {
            padding: 1.5rem;
          }

          .order-footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .order-actions {
            width: 100%;
          }

          .order-actions button {
            flex: 1;
          }
        }
      `}),r.jsx("div",{className:"account-page",children:r.jsxs("div",{className:"account-container",children:[r.jsxs("div",{className:"account-header",children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center"},children:[r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#0ba0cd"},children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),r.jsx("h1",{style:{margin:0},children:"My Account"})]}),r.jsx("p",{children:"Manage your orders and profile information"})]}),r.jsxs("div",{className:"tab-navigation",children:[r.jsxs("button",{className:`tab-btn ${x==="orders"?"active":""}`,onClick:()=>k("orders"),children:[r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{marginRight:"6px"},children:[r.jsx("path",{d:"M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}),r.jsx("path",{d:"M6 4h12"}),r.jsx("path",{d:"M6 20h12"})]}),"My Orders"]}),r.jsxs("button",{className:`tab-btn ${x==="profile"?"active":""}`,onClick:()=>k("profile"),children:[r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{marginRight:"6px"},children:[r.jsx("circle",{cx:"12",cy:"12",r:"1"}),r.jsx("path",{d:"M19.07 4.93a10 10 0 0 0-14.14 0M4.93 4.93a10 10 0 0 0 14.14 14.14M6.34 6.34a8 8 0 0 0 11.32 11.32"})]}),"Account Details"]})]}),x==="orders"&&r.jsxs("div",{className:"tab-content",children:[r.jsx("div",{className:"filter-tabs",children:["all","Pending","Processing","Shipped","Delivered","Cancelled"].map(L=>r.jsx("div",{className:`filter-tab ${p===L?"active":""}`,onClick:()=>u(L),children:L==="all"?"All Orders":L},L))}),f?r.jsx("div",{className:"loading-spinner",children:"⏳ Loading your orders..."}):s.length===0?r.jsxs("div",{className:"empty-message",children:[r.jsx("div",{className:"emoji",children:"📦"}),r.jsx("h3",{children:"No Orders Yet"}),r.jsx("p",{children:"Start shopping to see your orders here"}),r.jsx("button",{onClick:()=>i("/shop"),children:"Continue Shopping"})]}):s.map(L=>r.jsxs("div",{className:"order-card",children:[r.jsxs("div",{className:"order-header",children:[r.jsxs("div",{className:"order-info",children:[r.jsxs("h3",{children:["Order #",L.order_number]}),r.jsx("div",{className:"order-date",children:new Date(L.created_at).toLocaleDateString("en-IN",{year:"numeric",month:"long",day:"numeric"})})]}),r.jsx("span",{className:`status-badge status-${L.status.toLowerCase()}`,children:L.status})]}),r.jsx("div",{className:"order-items",children:L.items&&L.items.map((z,H)=>r.jsxs("div",{className:"order-item",children:[r.jsx("img",{src:z.product_image||"https://via.placeholder.com/90",alt:z.product_name,onError:me=>me.target.src="https://via.placeholder.com/90?text=No+Image"}),r.jsxs("div",{className:"order-item-info",children:[r.jsx("h5",{children:z.product_name}),r.jsxs("p",{children:["Quantity: ",r.jsx("strong",{children:z.quantity})]}),r.jsxs("p",{className:"item-price",children:["₹",parseFloat(z.subtotal).toLocaleString("en-IN")]})]})]},H))}),r.jsxs("div",{className:"order-footer",children:[r.jsxs("div",{className:"order-total",children:["₹",parseFloat(L.total_amount).toLocaleString("en-IN")]}),r.jsxs("div",{className:"order-actions",children:[L.status==="Pending"&&r.jsx("button",{className:"btn-cancel",onClick:()=>T(L.id),children:"Cancel Order"}),L.status==="Delivered"&&r.jsx("button",{className:"btn-reorder",onClick:()=>Z(L.id),children:"Reorder Items"})]})]})]},L.id))]}),x==="profile"&&r.jsx("div",{className:"tab-content",children:r.jsxs("div",{className:"profile-card",children:[r.jsxs("div",{className:"profile-header",children:[r.jsx("div",{className:"profile-avatar",children:r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"60",height:"60",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"})})}),r.jsx("h2",{children:C.name||"User"}),r.jsx("p",{children:C.email})]}),G?r.jsxs("form",{onSubmit:R,className:"profile-form",children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{children:"👤 Full Name"}),r.jsx("input",{type:"text",value:C.name,onChange:L=>W({...C,name:L.target.value})})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{children:"📧 Email (Read-only)"}),r.jsx("input",{type:"email",value:C.email,disabled:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{children:"📞 Phone"}),r.jsx("input",{type:"tel",value:C.phone,onChange:L=>W({...C,phone:L.target.value}),placeholder:"10-digit phone number"})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{children:"📍 Address"}),r.jsx("textarea",{value:C.address,onChange:L=>W({...C,address:L.target.value}),placeholder:"Enter your full address"})]}),r.jsxs("div",{className:"form-actions",children:[r.jsx("button",{type:"submit",className:"btn-primary",disabled:N,children:N?"💾 Saving...":"💾 Save Changes"}),r.jsx("button",{type:"button",className:"btn-secondary",onClick:()=>{$(!1),ne()},children:"Cancel"})]})]}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"info-grid",children:[r.jsxs("div",{className:"info-box",children:[r.jsx("label",{children:"👤 Full Name"}),r.jsx("p",{children:C.name||"-"})]}),r.jsxs("div",{className:"info-box",children:[r.jsx("label",{children:"📧 Email"}),r.jsx("p",{children:C.email||"-"})]}),r.jsxs("div",{className:"info-box",children:[r.jsx("label",{children:"📞 Phone"}),r.jsx("p",{children:C.phone||"-"})]}),r.jsxs("div",{className:"info-box",children:[r.jsx("label",{children:"📍 Address"}),r.jsx("p",{children:C.address||"-"})]})]}),r.jsx("div",{className:"form-actions",children:r.jsx("button",{className:"btn-primary",onClick:()=>$(!0),children:"✏️ Edit Profile"})})]})]})})]})})]})};function qy(){const[i,d]=g.useState([]),[s,c]=g.useState("all"),[p,u]=g.useState(null);g.useEffect(()=>{const x=localStorage.getItem("orders");x&&d(JSON.parse(x))},[]),g.useEffect(()=>{i.length>0&&localStorage.setItem("orders",JSON.stringify(i))},[i]);const b=s==="all"?i:i.filter(x=>x.status===s),v=x=>{window.confirm("Cancel this order?")&&d(k=>{const C=[...k];return C[x]={...C[x],status:"Cancelled"},C})},f=x=>{const k=i[x],C=JSON.parse(localStorage.getItem("cart")||"[]");k.items.forEach(W=>C.push(W)),localStorage.setItem("cart",JSON.stringify(C)),window.location.href="/cart"},h=p!==null?i[p]:null;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .orders-container {
          max-width: 1200px;
          margin: auto;
          padding: 2rem 1rem;
          font-family: system-ui, sans-serif;
        }

        h1 {
          text-align: center;
          margin-bottom: 2rem;
        }

        .filter-tabs {
          display: flex;
          gap: .5rem;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 2rem;
        }

        .filter-tab {
          padding: .5rem 1rem;
          border-radius: 20px;
          cursor: pointer;
          background: #eee;
        }

        .filter-tab.active {
          background: #2563eb;
          color: #fff;
        }

        .orders-list {
          display: grid;
          gap: 1.5rem;
        }

        .order-card {
          background: #fff;
          border-radius: 12px;
          padding: 1.5rem;
          box-shadow: 0 5px 20px rgba(0,0,0,.08);
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .order-id {
          font-weight: 600;
        }

        .status-badge {
          padding: .3rem .8rem;
          border-radius: 20px;
          font-size: .85rem;
          background: #eee;
        }

        .status-pending { background:#fde68a }
        .status-confirmed { background:#bfdbfe }
        .status-shipped { background:#a7f3d0 }
        .status-delivered { background:#86efac }
        .status-cancelled { background:#fecaca }

        .order-items {
          display: grid;
          gap: 1rem;
        }

        .order-item {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .order-item img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: 8px;
        }

        .order-footer {
          margin-top: 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn-action {
          padding: .5rem 1rem;
          border-radius: 8px;
          border: none;
          cursor: pointer;
        }

        .btn-track { background:#2563eb; color:#fff }
        .btn-cancel { background:#ef4444; color:#fff }
        .btn-reorder { background:#16a34a; color:#fff }

        /* MODAL */
        .order-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,.5);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
          padding: 1rem;
        }

        .modal-content {
          background: #fff;
          padding: 2rem;
          border-radius: 12px;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }

        .close-btn {
          position: absolute;
          top: 10px;
          right: 15px;
          font-size: 2rem;
          background: none;
          border: none;
          cursor: pointer;
        }

        .timeline {
          display: grid;
          gap: .75rem;
          margin: 1rem 0;
        }

        .timeline-item.completed {
          color: green;
          font-weight: 600;
        }

        .modal-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .modal-item img {
          width: 70px;
          border-radius: 8px;
        }

        .total-breakdown {
          border-top: 1px solid #ddd;
          padding-top: 1rem;
        }

        .breakdown-row,
        .total-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: .5rem;
        }

        .total-row {
          font-weight: bold;
          font-size: 1.1rem;
        }
      `}),r.jsxs("div",{className:"orders-container",children:[r.jsx("h1",{children:"📦 My Orders"}),r.jsx("div",{className:"filter-tabs",children:["all","Pending","Confirmed","Shipped","Delivered","Cancelled"].map(x=>r.jsx("div",{className:`filter-tab ${s===x?"active":""}`,onClick:()=>c(x),children:x==="all"?"All Orders":x},x))}),r.jsx("div",{className:"orders-list",children:b.map((x,k)=>{const C=i.indexOf(x);return r.jsxs("div",{className:"order-card",children:[r.jsxs("div",{className:"order-header",children:[r.jsxs("div",{children:[r.jsxs("div",{className:"order-id",children:["Order #",x.id]}),r.jsx("small",{children:new Date(x.date).toLocaleDateString()})]}),r.jsx("span",{className:`status-badge status-${x.status.toLowerCase()}`,children:x.status})]}),r.jsx("div",{className:"order-items",children:x.items.map((W,G)=>r.jsxs("div",{className:"order-item",children:[r.jsx("img",{src:W.image||"https://via.placeholder.com/80"}),r.jsxs("div",{children:[r.jsx("strong",{children:W.name}),r.jsxs("div",{children:["Qty: ",W.quantity]}),r.jsxs("div",{children:["₹",W.price*W.quantity]})]})]},G))}),r.jsxs("div",{className:"order-footer",children:[r.jsxs("strong",{children:["Total: ₹",x.total]}),r.jsxs("div",{children:[r.jsx("button",{className:"btn-action btn-track",onClick:()=>u(C),children:"View"}),x.status==="Pending"&&r.jsx("button",{className:"btn-action btn-cancel",onClick:()=>v(C),children:"Cancel"}),x.status==="Delivered"&&r.jsx("button",{className:"btn-action btn-reorder",onClick:()=>f(C),children:"Reorder"})]})]})]},x.id)})}),h&&r.jsx("div",{className:"order-modal",onClick:()=>u(null),children:r.jsxs("div",{className:"modal-content",onClick:x=>x.stopPropagation(),children:[r.jsx("button",{className:"close-btn",onClick:()=>u(null),children:"×"}),r.jsxs("h2",{children:["Order #",h.id]}),r.jsxs("div",{className:"timeline",children:[r.jsx("div",{className:"timeline-item completed",children:"Order Placed"}),r.jsx("div",{className:`timeline-item ${h.status!=="Pending"?"completed":""}`,children:"Confirmed"}),r.jsx("div",{className:`timeline-item ${["Shipped","Delivered"].includes(h.status)?"completed":""}`,children:"Shipped"}),r.jsx("div",{className:`timeline-item ${h.status==="Delivered"?"completed":""}`,children:"Delivered"})]})]})})]})]})}const Rf=({onAddToCart:i})=>{const{slug:d}=Vc(),[s,c]=g.useState([]),[p,u]=g.useState([]),[b,v]=g.useState(null),[f,h]=g.useState(!0),x=At();g.useEffect(()=>{d?W(d):k()},[d]);const k=async()=>{h(!0);try{const N=await fetch(`${mt}/categories.php?subcategories=true`);if(!N.ok)throw new Error(`HTTP ${N.status}`);const P=await N.json();P.success&&P.data&&c(P.data)}catch(N){console.error("❌ Error fetching categories:",N)}finally{h(!1)}},C=N=>N?N.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""):"",W=async N=>{h(!0);try{const P=await(await fetch(`${mt}/categories.php`)).json();if(P.success&&P.data){const R=P.data.find(Z=>(Z.slug||C(Z.name))===N||String(Z.id)===String(N)),T=R?{...R,slug:R.slug||C(R.name)}:{name:N,slug:N};v(T),R&&(N=T.slug)}const E=await fetch(`${mt}/products.php?category=${encodeURIComponent(N)}&limit=100`);if(!E.ok)throw new Error(`HTTP ${E.status}`);const ne=await E.json();ne.success&&ne.data?u(ne.data):u([])}catch(P){console.error("❌ Error fetching category products:",P),u([])}finally{h(!1)}},G=(N,P)=>{x(`/shop?category=${N}&subcategory=${P}`)},$=N=>{x(`/categories/${N}`)};return f?r.jsx("div",{style:{minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center",background:"#f8fafc"},children:r.jsx("div",{style:{width:"50px",height:"50px",border:"4px solid #e2e8f0",borderTop:"4px solid #0ba0cd",borderRadius:"50%",animation:"spin 1s linear infinite"},children:r.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})})}):d?r.jsxs("div",{style:{background:"#f8fafc",minHeight:"100vh",padding:"2rem 1rem"},children:[r.jsx("style",{children:`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(24px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .prod-card {
            background: white;
            border-radius: 14px;
            overflow: hidden;
            border: 1.5px solid #e2e8f0;
            transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1);
            display: flex;
            flex-direction: column;
            height: 100%;
            box-shadow: 0 3px 12px rgba(31,58,135,0.07);
            animation: fadeInUp 0.4s ease both;
            cursor: pointer;
          }
          .prod-card:hover {
            transform: translateY(-8px) scale(1.02);
            box-shadow: 0 16px 36px rgba(11,160,205,0.18);
            border-color: #0ba0cd;
          }
          .prod-img {
            width: 100%; aspect-ratio: 1;
            object-fit: cover; background: #f0f4f8;
          }
          .prod-info { padding: 14px; flex: 1; display: flex; flex-direction: column; }
          .prod-name {
            font-size: 14px; font-weight: 700;
            color: #0f172a; margin-bottom: 6px;
            display: -webkit-box; -webkit-line-clamp: 2;
            -webkit-box-orient: vertical; overflow: hidden;
          }
          .prod-price {
            font-size: 20px; font-weight: 800;
            color: #1f3a87; margin-bottom: 4px;
          }
          .prod-old-price {
            font-size: 13px; color: #94a3b8;
            text-decoration: line-through; margin-right: 8px;
          }
          .prod-disc {
            display: inline-block;
            background: linear-gradient(135deg, #ff6b6b, #ff5252);
            color: white; padding: 3px 8px; border-radius: 5px;
            font-size: 11px; font-weight: 700;
          }
          .prod-rating { font-size: 12px; color: #f59e0b; margin-bottom: 10px; }
          .prod-btn {
            margin-top: auto;
            background: linear-gradient(90deg, #1f3a87, #0ba0cd);
            color: white; border: none;
            padding: 10px; border-radius: 8px;
            font-weight: 700; font-size: 13px;
            cursor: pointer; transition: all 0.3s;
            width: 100%;
          }
          .prod-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 18px rgba(11,160,205,0.3);
          }
          .back-btn {
            display: inline-flex; align-items: center; gap: 8px;
            background: white; border: 2px solid #e2e8f0;
            color: #1f3a87; padding: 10px 20px; border-radius: 10px;
            font-weight: 700; font-size: 14px; cursor: pointer;
            transition: all 0.3s; margin-bottom: 28px;
          }
          .back-btn:hover {
            border-color: #0ba0cd; color: #0ba0cd;
            transform: translateX(-4px);
            box-shadow: 0 4px 12px rgba(11,160,205,0.15);
          }
        `}),r.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[r.jsx("button",{className:"back-btn",onClick:()=>x("/categories"),children:"← All Categories"}),r.jsxs("div",{style:{background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",borderRadius:"16px",padding:"40px 36px",marginBottom:"36px",position:"relative",overflow:"hidden"},children:[r.jsx("div",{style:{position:"absolute",top:-60,right:-60,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,0.07)"}}),r.jsx("div",{style:{position:"absolute",bottom:-80,left:40,width:280,height:280,borderRadius:"50%",background:"rgba(255,255,255,0.04)"}}),r.jsxs("div",{style:{position:"relative",zIndex:2},children:[r.jsx("div",{style:{display:"inline-block",background:"rgba(255,255,255,0.18)",border:"1px solid rgba(255,255,255,0.35)",color:"#fff",padding:"5px 14px",borderRadius:"20px",fontSize:"12px",fontWeight:"700",letterSpacing:"1px",marginBottom:"12px",textTransform:"uppercase"},children:"Category"}),r.jsx("h1",{style:{fontSize:"2.6rem",fontWeight:"800",color:"#fff",marginBottom:"8px",lineHeight:1.2},children:b?.name||d}),r.jsxs("p",{style:{color:"rgba(255,255,255,0.8)",fontSize:"16px",marginBottom:0},children:[p.length," product",p.length!==1?"s":""," found"]})]})]}),p.length===0?r.jsxs("div",{style:{textAlign:"center",padding:"80px 20px",background:"white",borderRadius:"16px",border:"1.5px solid #e2e8f0"},children:[r.jsx("div",{style:{fontSize:"4rem",marginBottom:"16px"},children:"📦"}),r.jsx("h3",{style:{color:"#1f3a87",fontWeight:"700",marginBottom:"8px"},children:"No Products Found"}),r.jsx("p",{style:{color:"#64748b",marginBottom:"24px"},children:"This category doesn't have any products yet."}),r.jsx("button",{onClick:()=>x("/categories"),style:{background:"linear-gradient(135deg, #1f3a87, #0ba0cd)",color:"#fff",border:"none",padding:"12px 28px",borderRadius:"10px",fontWeight:"700",cursor:"pointer",fontSize:"15px"},children:"← Back to Categories"})]}):r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:"20px"},children:p.map((N,P)=>r.jsxs("div",{className:"prod-card",style:{animationDelay:`${P*.06}s`},onClick:()=>x(`/product/${N.seo_url||N.slug||N.id}`),children:[N.discount_percentage>0&&r.jsxs("div",{style:{position:"absolute",top:10,right:10,background:"linear-gradient(135deg,#ff6b6b,#ff5252)",color:"#fff",padding:"4px 10px",borderRadius:"6px",fontSize:"11px",fontWeight:"800",zIndex:2},children:[N.discount_percentage,"% OFF"]}),N.is_bestseller==1&&r.jsx("div",{style:{position:"absolute",top:10,left:10,background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#fff",padding:"4px 10px",borderRadius:"6px",fontSize:"11px",fontWeight:"800",zIndex:2},children:"⭐ Best Seller"}),r.jsx("img",{src:Le(N.image)||"https://via.placeholder.com/300",alt:N.name,className:"prod-img",onError:E=>E.target.src="https://via.placeholder.com/300?text=No+Image"}),r.jsxs("div",{className:"prod-info",children:[r.jsx("div",{className:"prod-name",children:N.name}),N.rating>0&&r.jsxs("div",{className:"prod-rating",children:["★".repeat(Math.floor(N.rating)),"☆".repeat(5-Math.floor(N.rating))," (",N.rating,")"]}),r.jsxs("div",{style:{marginBottom:"10px"},children:[N.old_price&&r.jsxs("span",{className:"prod-old-price",children:["₹",N.old_price]}),r.jsxs("span",{className:"prod-price",children:["₹",N.price]})]}),r.jsxs("div",{style:{display:"flex",gap:"8px"},children:[r.jsx("button",{className:"prod-btn",onClick:E=>{E.stopPropagation(),x(`/product/${N.seo_url||N.slug||N.id}`)},style:{flex:1},children:"View Details"}),i&&r.jsx("button",{className:"prod-btn",onClick:E=>{E.stopPropagation(),i(N)},style:{flex:1,background:"linear-gradient(90deg, #059669, #10b981)"},children:"🛒 Cart"})]})]})]},N.id))})]})]}):r.jsx("div",{style:{background:"#f8fafc",minHeight:"100vh",padding:"2rem 1rem"},children:r.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[r.jsxs("div",{style:{textAlign:"center",marginBottom:"3rem"},children:[r.jsx("h1",{style:{fontSize:"3rem",fontWeight:"800",color:"#0f172a",marginBottom:"0.75rem",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:"Product Categories"}),r.jsx("p",{style:{fontSize:"1.1rem",color:"#64748b",marginBottom:0},children:"Browse our complete collection of electrical products by category"})]}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:"24px",marginBottom:"4rem"},children:s.map(N=>r.jsxs("div",{style:{background:"white",borderRadius:"12px",overflow:"hidden",boxShadow:"0 4px 15px rgba(0,0,0,0.08)",transition:"all 0.3s ease",border:"1px solid #e2e8f0",cursor:"pointer"},onMouseEnter:P=>{P.currentTarget.style.transform="translateY(-8px)",P.currentTarget.style.boxShadow="0 12px 30px rgba(31,58,135,0.15)"},onMouseLeave:P=>{P.currentTarget.style.transform="translateY(0)",P.currentTarget.style.boxShadow="0 4px 15px rgba(0,0,0,0.08)"},children:[r.jsxs("div",{style:{position:"relative",width:"100%",height:"240px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"},children:[N.image_url||N.image?r.jsx("img",{src:Le(N.image_url||N.image),alt:N.name,style:{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.3s ease"},onError:P=>P.target.style.display="none"}):r.jsx("div",{style:{fontSize:"4rem",color:"rgba(255,255,255,0.3)"},children:"📦"}),r.jsxs("div",{style:{position:"absolute",top:"12px",right:"12px",background:"#0ba0cd",color:"white",padding:"0.4rem 0.8rem",borderRadius:"6px",fontSize:"0.85rem",fontWeight:"700"},children:[N.product_count," Products"]})]}),r.jsxs("div",{style:{padding:"20px"},children:[r.jsx("h3",{style:{fontSize:"1.35rem",fontWeight:"700",color:"#0f172a",marginBottom:"12px",lineHeight:"1.3"},children:N.name}),N.subcategories&&N.subcategories.length>0&&r.jsx("div",{style:{marginBottom:"16px"},children:r.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px"},children:[N.subcategories.slice(0,4).map(P=>r.jsx("div",{onClick:E=>{E.stopPropagation(),G(N.slug,P.slug)},style:{background:"#f0f4f8",color:"#1f3a87",padding:"6px 12px",borderRadius:"20px",fontSize:"0.8rem",fontWeight:"600",cursor:"pointer",transition:"all 0.2s ease",border:"1px solid #e2e8f0"},onMouseEnter:E=>{E.currentTarget.style.background="#1f3a87",E.currentTarget.style.color="white"},onMouseLeave:E=>{E.currentTarget.style.background="#f0f4f8",E.currentTarget.style.color="#1f3a87"},children:P.name},P.id)),N.subcategories.length>4&&r.jsxs("div",{style:{background:"rgba(11,160,205,0.1)",color:"#0ba0cd",padding:"6px 12px",borderRadius:"20px",fontSize:"0.8rem",fontWeight:"600"},children:["+",N.subcategories.length-4," more"]})]})}),r.jsxs("button",{onClick:()=>$(N.slug),style:{width:"100%",padding:"10px 16px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",color:"white",border:"none",borderRadius:"8px",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",fontSize:"0.95rem"},onMouseEnter:P=>{P.target.style.transform="translateY(-2px)",P.target.style.boxShadow="0 6px 20px rgba(31,58,135,0.3)"},onMouseLeave:P=>{P.target.style.transform="translateY(0)",P.target.style.boxShadow="none"},children:["Shop ",N.name," →"]})]})]},N.id))}),r.jsx("div",{style:{background:"white",borderRadius:"12px",padding:"3rem 2rem",marginBottom:"2rem",boxShadow:"0 4px 15px rgba(0,0,0,0.08)"},children:r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"2rem",textAlign:"center"},children:[{val:s.length,lbl:"Categories"},{val:s.reduce((N,P)=>N+(P.subcategories?.length||0),0),lbl:"Subcategories"},{val:s.reduce((N,P)=>N+parseInt(P.product_count||0),0),lbl:"Total Products"}].map((N,P)=>r.jsxs("div",{children:[r.jsx("div",{style:{fontSize:"2.5rem",fontWeight:"800",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:"0.5rem"},children:N.val}),r.jsx("div",{style:{color:"#64748b",fontWeight:"600"},children:N.lbl})]},P))})}),r.jsxs("div",{style:{background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",borderRadius:"12px",padding:"3rem 2rem",textAlign:"center",color:"white"},children:[r.jsx("h2",{style:{fontSize:"2rem",fontWeight:"800",marginBottom:"1rem"},children:"Looking for Bulk Orders?"}),r.jsx("p",{style:{fontSize:"1.1rem",marginBottom:"2rem",opacity:.9},children:"Get special pricing for contractors, builders, and bulk purchases"}),r.jsx("button",{onClick:()=>x("/contactus"),style:{padding:"12px 32px",background:"white",color:"#1f3a87",border:"none",borderRadius:"8px",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",fontSize:"1rem"},onMouseEnter:N=>{N.target.style.transform="scale(1.05)"},onMouseLeave:N=>{N.target.style.transform="scale(1)"},children:"Contact for Wholesale"})]})]})})},Yy=()=>{const[i,d]=g.useState({name:"",phone:"",email:"",subject:"",message:""}),[s,c]=g.useState({title:"Contact Us",description:"Get in touch with our team",phone:"+91 98765 43210",email:"support@electrifit.com",address:"Main Market, Lormi, Chhattisgarh, India - 495115",hours:`Mon - Sat: 10 AM - 8 PM
Sunday: Closed`}),[p,u]=g.useState(!1);g.useEffect(()=>{v(),b()},[]);const b=()=>{if(document.getElementById("contact-responsive-styles"))return;const E=document.createElement("style");E.id="contact-responsive-styles",E.textContent=`
      .contact-grid {
        display: grid;
        grid-template-columns: 1fr 1.2fr;
        gap: 3rem;
        margin-bottom: 4rem;
      }

      .contact-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
        margin-bottom: 1.5rem;
      }

      .contact-hero h1 {
        font-size: 3.5rem;
      }

      @media (max-width: 1024px) {
        .contact-grid {
          grid-template-columns: 1fr;
          gap: 2rem;
        }
      }

      @media (max-width: 768px) {
        .contact-hero h1 {
          font-size: 2.2rem !important;
        }
        .contact-hero p {
          font-size: 1rem !important;
        }
        .contact-form-panel {
          padding: 1.5rem !important;
        }
        .contact-form-panel h2 {
          font-size: 1.5rem !important;
          margin-bottom: 1.5rem !important;
        }
        .contact-card {
          padding: 1.5rem !important;
          margin-bottom: 1rem !important;
        }
        .contact-cards-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
      }

      @media (max-width: 540px) {
        .contact-form-grid {
          grid-template-columns: 1fr !important;
        }
        .contact-cards-row {
          grid-template-columns: 1fr !important;
        }
        .contact-hero h1 {
          font-size: 1.8rem !important;
        }
        .contact-map-title {
          font-size: 1.25rem !important;
        }
      }

      .contact-card {
        transition: all 0.3s ease;
        cursor: pointer;
      }
      .contact-card:hover {
        box-shadow: 0 12px 40px rgba(31, 58, 135, 0.1) !important;
        transform: translateY(-4px);
      }
      @media (max-width: 480px) {
        .contact-card:hover {
          transform: none !important;
        }
      }
    `,document.head.appendChild(E)},v=async()=>{try{const E=await(await fetch(`${fe}/pages.php`)).json();if(E.success&&E.data.contact)try{const ne=JSON.parse(E.data.contact);c(ne)}catch{console.warn("Contact data is not JSON, using defaults")}}catch(E){console.error("Error fetching contact data:",E)}},f=E=>{const{name:ne,value:R}=E.target;d(T=>({...T,[ne]:R}))},h=E=>{E.preventDefault(),u(!0),setTimeout(()=>{u(!1),d({name:"",phone:"",email:"",subject:"",message:""})},3e3)},x={width:"100%",padding:"12px 14px",border:"2px solid #e2e8f0",borderRadius:"8px",fontSize:"1rem",transition:"all 0.3s ease",boxSizing:"border-box",color:"#0f172a",fontFamily:"inherit",background:"white"},k={display:"block",color:"#0f172a",fontWeight:"700",marginBottom:"0.6rem",fontSize:"0.95rem"},C={width:"50px",height:"50px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"white",marginBottom:"1rem",flexShrink:0},W=()=>r.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),G=()=>r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),$=()=>r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),N=()=>r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("polyline",{points:"12 6 12 12 16 14"})]}),P=({icon:E,title:ne,primary:R,secondary:T})=>r.jsxs("div",{className:"contact-card",style:{background:"white",borderRadius:"12px",padding:"1.5rem",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.06)",border:"1px solid #e2e8f0",marginBottom:"20px"},children:[r.jsx("div",{style:C,children:E}),r.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:"700",color:"#0f172a",marginBottom:"0.4rem",margin:"0 0 0.4rem 0"},children:ne}),r.jsx("p",{style:{fontSize:"1rem",color:"#1f3a87",fontWeight:"600",margin:"0.3rem 0"},children:R}),r.jsx("p",{style:{fontSize:"0.85rem",color:"#64748b",margin:0},children:T})]});return r.jsx("div",{style:{background:"#f0f4f9",minHeight:"100vh",padding:"2rem 1rem"},children:r.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[r.jsxs("div",{className:"contact-hero",style:{textAlign:"center",marginBottom:"3rem"},children:[r.jsx("div",{style:{display:"inline-block",padding:"0.6rem 1.2rem",background:"rgba(11, 160, 205, 0.1)",borderRadius:"50px",marginBottom:"1rem"},children:r.jsx("span",{style:{color:"#0ba0cd",fontWeight:"700",fontSize:"0.8rem",textTransform:"uppercase",letterSpacing:"1px"},children:s.title})}),r.jsx("h1",{style:{fontWeight:"900",color:"#0f172a",marginBottom:"1rem",lineHeight:"1.2",margin:"0 0 1rem 0"},children:"We're Here to Help"}),r.jsx("p",{style:{color:"#64748b",maxWidth:"600px",margin:"0 auto"},children:s.description})]}),r.jsxs("div",{className:"contact-grid",children:[r.jsx("div",{children:r.jsxs("div",{className:"contact-cards-row",children:[r.jsx(P,{icon:r.jsx(W,{}),title:"Phone",primary:s.phone,secondary:s.hours?s.hours.split(`
`)[0]:"Mon-Sat, 10 AM - 8 PM"}),r.jsx(P,{icon:r.jsx(G,{}),title:"Email",primary:s.email,secondary:"Response within 24 hours"}),r.jsx(P,{icon:r.jsx($,{}),title:"Location",primary:s.address?s.address.split(",")[0]:"Main Market, Lormi",secondary:s.address?s.address.split(",").slice(1).join(",").trim():"Chhattisgarh, India - 495115"}),r.jsxs("div",{className:"contact-card",style:{background:"white",borderRadius:"12px",padding:"1.5rem",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.06)",border:"1px solid #e2e8f0"},children:[r.jsx("div",{style:C,children:r.jsx(N,{})}),r.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:"700",color:"#0f172a",margin:"0 0 0.5rem 0"},children:"Business Hours"}),r.jsx("div",{style:{color:"#1f3a87",fontWeight:"600"},children:s.hours?s.hours.split(`
`).map((E,ne)=>r.jsx("p",{style:{margin:"0.3rem 0",fontSize:"0.95rem"},children:E},ne)):r.jsxs(r.Fragment,{children:[r.jsx("p",{style:{margin:"0.3rem 0",fontSize:"0.95rem"},children:"Mon - Sat: 10 AM - 8 PM"}),r.jsx("p",{style:{margin:"0.3rem 0",fontSize:"0.95rem"},children:"Sunday: Closed"})]})})]})]})}),r.jsxs("div",{className:"contact-form-panel",style:{background:"white",borderRadius:"12px",padding:"2.5rem",boxShadow:"0 8px 30px rgba(0, 0, 0, 0.08)",border:"1px solid #e2e8f0"},children:[r.jsx("h2",{style:{fontWeight:"800",color:"#0f172a",marginBottom:"2rem",margin:"0 0 2rem 0"},children:"Send us a Message"}),p&&r.jsx("div",{style:{background:"#dcfce7",color:"#166534",padding:"1rem 1.2rem",borderRadius:"10px",marginBottom:"1.5rem",border:"2px solid #86efac",fontWeight:"600",fontSize:"0.95rem"},children:"✓ Message sent successfully! We'll get back to you within 24 hours."}),r.jsxs("form",{onSubmit:h,children:[r.jsxs("div",{style:{marginBottom:"1.2rem"},children:[r.jsx("label",{style:k,children:"Full Name"}),r.jsx("input",{type:"text",name:"name",value:i.name,onChange:f,placeholder:"Enter your full name",required:!0,style:x,onFocus:E=>{E.target.style.borderColor="#0ba0cd",E.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:E=>{E.target.style.borderColor="#e2e8f0",E.target.style.boxShadow="none"}})]}),r.jsxs("div",{className:"contact-form-grid",children:[r.jsxs("div",{children:[r.jsx("label",{style:k,children:"Phone"}),r.jsx("input",{type:"tel",name:"phone",value:i.phone,onChange:f,placeholder:"+91 XXXXX XXXXX",required:!0,style:x,onFocus:E=>{E.target.style.borderColor="#0ba0cd",E.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:E=>{E.target.style.borderColor="#e2e8f0",E.target.style.boxShadow="none"}})]}),r.jsxs("div",{children:[r.jsx("label",{style:k,children:"Email"}),r.jsx("input",{type:"email",name:"email",value:i.email,onChange:f,placeholder:"your@email.com",required:!0,style:x,onFocus:E=>{E.target.style.borderColor="#0ba0cd",E.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:E=>{E.target.style.borderColor="#e2e8f0",E.target.style.boxShadow="none"}})]})]}),r.jsxs("div",{style:{marginBottom:"1.2rem"},children:[r.jsx("label",{style:k,children:"Subject"}),r.jsxs("select",{name:"subject",value:i.subject,onChange:f,required:!0,style:{...x,cursor:"pointer"},onFocus:E=>{E.target.style.borderColor="#0ba0cd",E.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:E=>{E.target.style.borderColor="#e2e8f0",E.target.style.boxShadow="none"},children:[r.jsx("option",{value:"",children:"Select subject..."}),r.jsx("option",{value:"product-inquiry",children:"Product Inquiry"}),r.jsx("option",{value:"bulk-order",children:"Bulk Order"}),r.jsx("option",{value:"technical-support",children:"Technical Support"}),r.jsx("option",{value:"complaint",children:"Complaint"}),r.jsx("option",{value:"partnership",children:"Partnership"}),r.jsx("option",{value:"other",children:"Other"})]})]}),r.jsxs("div",{style:{marginBottom:"1.5rem"},children:[r.jsx("label",{style:k,children:"Message"}),r.jsx("textarea",{name:"message",value:i.message,onChange:f,placeholder:"Tell us how we can help you...",rows:5,required:!0,style:{...x,resize:"vertical"},onFocus:E=>{E.target.style.borderColor="#0ba0cd",E.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:E=>{E.target.style.borderColor="#e2e8f0",E.target.style.boxShadow="none"}})]}),r.jsx("button",{type:"submit",style:{width:"100%",padding:"14px 24px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",color:"white",border:"none",borderRadius:"8px",fontWeight:"700",fontSize:"1rem",cursor:"pointer",transition:"all 0.3s ease",letterSpacing:"0.5px"},onMouseEnter:E=>{E.target.style.transform="translateY(-2px)",E.target.style.boxShadow="0 8px 25px rgba(31, 58, 135, 0.4)"},onMouseLeave:E=>{E.target.style.transform="translateY(0)",E.target.style.boxShadow="none"},children:"Send Message"})]}),r.jsx("p",{style:{textAlign:"center",color:"#64748b",fontSize:"0.82rem",marginTop:"1.2rem",fontStyle:"italic"},children:"We respect your privacy. Your information is secure and will not be shared."})]})]}),r.jsxs("div",{style:{background:"white",borderRadius:"12px",boxShadow:"0 8px 30px rgba(0, 0, 0, 0.08)",overflow:"hidden",border:"1px solid #e2e8f0"},children:[r.jsx("div",{style:{padding:"1.5rem 2rem",borderBottom:"1px solid #e2e8f0",background:"linear-gradient(135deg, #f8fafc 0%, #f0f4f9 100%)"},children:r.jsx("h2",{className:"contact-map-title",style:{fontWeight:"800",color:"#0f172a",margin:0},children:"Find Us On Map"})}),r.jsx("div",{style:{position:"relative",paddingBottom:"56.25%",height:0,overflow:"hidden"},children:r.jsx("iframe",{src:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.123456789!2d81.703!3d22.170!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDEwJzEyLjAiTiA4McKwNDInMTEuMCJF!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin",style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",border:"none"},allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",title:"Shop Location"})})]})]})})},Vy=({query:i,onAddToCart:d=()=>{}})=>{const[s]=sg(),[c,p]=g.useState([]),[u,b]=g.useState(!0),[v,f]=g.useState(null),h=s.get("q")||i||"";g.useEffect(()=>{(async()=>{try{b(!0);const k=await(await fetch(`${mt}/products.php?limit=1000`)).json();k.success?p(k.data||[]):p([])}catch(k){console.error("Failed to fetch products:",k),f(k.message),p([])}finally{b(!1)}})()},[]);const x=c.filter(k=>k.name&&k.name.toLowerCase().includes(h.toLowerCase())||k.sku&&k.sku.toLowerCase().includes(h.toLowerCase())||k.category_name&&k.category_name.toLowerCase().includes(h.toLowerCase()));return r.jsxs("div",{style:{minHeight:"80vh",backgroundColor:"var(--muted-bg)",padding:"40px 0"},children:[r.jsx("style",{children:`
        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid #e5e7eb;
        }
        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(31,58,135,0.15);
        }
        .product-image {
          width: 100%;
          height: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
        }
        .product-info {
          padding: 20px;
        }
        .product-name {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin-bottom: 10px;
        }
        .product-category {
          font-size: 12px;
          color: var(--primary);
          font-weight: 500;
          margin-bottom: 10px;
        }
        .product-price {
          font-size: 20px;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 15px;
        }
        .btn-add {
          width: 100%;
          padding: 10px;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          color: white;
          border: none;
          border-radius: 8px;
          cursor: 'pointer';
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-add:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(31,58,135,0.2);
        }
      `}),r.jsxs("div",{className:"container",children:[r.jsxs("div",{style:{marginBottom:"40px"},children:[r.jsx("h1",{style:{color:"var(--primary)",marginBottom:"10px",fontSize:"36px",fontWeight:"700"},children:"Search Results"}),r.jsx("p",{style:{color:"#666",fontSize:"16px"},children:u?"Loading...":x.length>0?`Found ${x.length} results for "${h}"`:`No results found for "${h}". Try different keywords.`})]}),u?r.jsx("div",{style:{textAlign:"center",padding:"40px"},children:r.jsx("p",{style:{color:"#666",fontSize:"16px"},children:"Loading results..."})}):v?r.jsx("div",{style:{textAlign:"center",padding:"40px",color:"#ef4444"},children:r.jsxs("p",{children:["Error loading results: ",v]})}):x.length>0?r.jsx("div",{className:"row g-4",children:x.map(k=>r.jsx("div",{className:"col-md-6 col-lg-4",children:r.jsx(qe,{to:`/product/${k.seo_url||k.slug||k.id}`,style:{textDecoration:"none"},children:r.jsxs("div",{className:"product-card",children:[r.jsx("div",{className:"product-image",children:k.image?r.jsx("img",{src:Le(k.image),alt:k.name,style:{width:"100%",height:"100%",objectFit:"cover"},onError:C=>{C.target.style.display="none",C.target.parentElement.innerHTML="📦"}}):r.jsx("span",{style:{fontSize:"60px"},children:"📦"})}),r.jsxs("div",{className:"product-info",children:[r.jsx("div",{className:"product-category",children:k.category_name||"Category"}),r.jsx("div",{className:"product-name",children:k.name}),r.jsxs("div",{className:"product-price",children:["₹",parseFloat(k.price).toFixed(2)]}),r.jsx("button",{className:"btn-add",onClick:C=>{C.preventDefault(),C.stopPropagation(),d(k)},children:"Add to Cart"})]})]})})},k.id))}):r.jsxs("div",{style:{textAlign:"center",padding:"80px 20px",backgroundColor:"white",borderRadius:"12px"},children:[r.jsx("div",{style:{fontSize:"80px",marginBottom:"20px"},children:"🔍"}),r.jsx("h3",{style:{color:"#333",marginBottom:"10px"},children:"No Results Found"}),r.jsx("p",{style:{color:"#666",marginBottom:"30px"},children:"We couldn't find any products matching your search."}),r.jsx(qe,{to:"/shop",style:{display:"inline-block",padding:"12px 30px",backgroundColor:"var(--primary)",color:"white",textDecoration:"none",borderRadius:"8px",fontWeight:"600",transition:"all 0.3s ease"},onMouseEnter:k=>{k.target.style.transform="translateY(-2px)",k.target.style.boxShadow="0 8px 20px rgba(31,58,135,0.2)"},onMouseLeave:k=>{k.target.style.transform="translateY(0)",k.target.style.boxShadow="none"},children:"Continue Shopping"})]})]})]})},Jy=()=>{const[i,d]=g.useState(null),[s,c]=g.useState(!0);g.useEffect(()=>{p()},[]);const p=async()=>{try{const u=await(await fetch(`${mt}/pages.php`)).json();if(u.success)try{const b=JSON.parse(u.data.about);d(b)}catch{d({title:"About ElectriFit",description:u.data.about||"Content being updated",mission:"",vision:"",image:"",team:[]})}}catch(u){console.error("Error fetching page content:",u),d({title:"About ElectriFit",description:"Error loading content. Please try again later.",mission:"",vision:"",image:"",team:[]})}finally{c(!1)}};return s?r.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("div",{children:"Loading..."})}):r.jsxs("div",{style:{minHeight:"80vh",backgroundColor:"#f8f9fa",padding:"40px 0"},children:[r.jsx("style",{children:`
        .about-section {
          background: white;
          border-radius: 12px;
          padding: 40px;
          margin-bottom: 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .about-section h1 {
          color: #ff6b35;
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 20px;
          text-align: center;
        }
        .about-section h2 {
          color: #ff6b35;
          font-size: 32px;
          font-weight: 700;
          margin-top: 30px;
          margin-bottom: 20px;
        }
        .about-section h3 {
          color: #ff6b35;
          font-size: 24px;
          font-weight: 600;
          margin-top: 20px;
          margin-bottom: 15px;
        }
        .about-section p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 15px;
          font-size: 16px;
        }
        .hero-image {
          width: 100%;
          max-height: 400px;
          object-fit: cover;
          border-radius: 8px;
          margin-bottom: 30px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }
        .mission-vision-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          margin: 30px 0;
        }
        .mission-card, .vision-card {
          background: linear-gradient(135deg, #fff5f1 0%, #ffe8e0 100%);
          padding: 25px;
          border-radius: 8px;
          border-left: 4px solid #ff6b35;
        }
        .mission-card h3, .vision-card h3 {
          color: #ff6b35;
          margin-bottom: 15px;
        }
        .team-section {
          margin-top: 40px;
        }
        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 25px;
          margin-top: 25px;
        }
        .team-member {
          background: white;
          padding: 25px 20px;
          border-radius: 12px;
          text-align: center;
          border: 2px solid #fff5f1;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        .team-member:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 24px rgba(255, 107, 53, 0.15);
          border-color: #ff6b35;
        }
        .team-member-icon {
          font-size: 48px;
          margin-bottom: 12px;
          display: block;
        }
        .team-member-image {
          width: 140px;
          height: 140px;
          border-radius: 50%;
          object-fit: cover;
          margin: 0 auto 15px;
          border: 4px solid #ff6b35;
          box-shadow: 0 4px 12px rgba(255, 107, 53, 0.2);
        }
        .team-member h4 {
          color: #ff6b35;
          font-weight: 700;
          margin: 10px 0 5px 0;
          font-size: 18px;
        }
        .team-member p {
          color: #666;
          font-size: 14px;
          margin: 0;
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .mission-vision-container {
            grid-template-columns: 1fr;
          }
          .about-section h1 {
            font-size: 32px;
          }
        }
      `}),r.jsx(dr,{children:i&&r.jsxs("div",{className:"about-section",children:[r.jsx("h1",{children:i.title||"About ElectriFit"}),i.image&&r.jsx("img",{src:i.image,alt:"About ElectriFit",className:"hero-image"}),i.description&&r.jsx("div",{children:r.jsx("p",{children:i.description})}),(i.mission||i.vision)&&r.jsxs("div",{className:"mission-vision-container",children:[i.mission&&r.jsxs("div",{className:"mission-card",children:[r.jsx("h3",{children:"🎯 Our Mission"}),r.jsx("p",{children:i.mission})]}),i.vision&&r.jsxs("div",{className:"vision-card",children:[r.jsx("h3",{children:"👁️ Our Vision"}),r.jsx("p",{children:i.vision})]})]}),i.team&&i.team.length>0&&r.jsxs("div",{className:"team-section",children:[r.jsx("h2",{children:"👥 Our Team"}),r.jsx("div",{className:"team-grid",children:i.team.map((u,b)=>r.jsxs("div",{className:"team-member",children:[u.icon&&r.jsx("span",{className:"team-member-icon",children:u.icon}),u.image&&r.jsx("img",{src:u.image,alt:u.name,className:"team-member-image"}),r.jsx("h4",{children:u.name}),r.jsx("p",{children:u.role})]},b))})]})]})})]})},Ky=()=>{const[i,d]=g.useState(null),[s,c]=g.useState(!0);g.useEffect(()=>{p()},[]);const p=async()=>{try{const u=await(await fetch(`${mt}/pages.php`)).json();if(u.success)try{const b=JSON.parse(u.data.terms);d(b)}catch{d({title:"Terms & Conditions",content:u.data.terms||"Terms & Conditions are being updated..."})}}catch(u){console.error("Error fetching terms:",u)}finally{c(!1)}};return s?r.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("div",{children:"Loading..."})}):r.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:[r.jsx("style",{children:`
        .content-section {
          background: white;
          border-radius: 12px;
          padding: 40px;
          max-width: 900px;
          margin: 0 auto 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .content-section h1 {
          color: var(--primary);
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 15px;
          text-align: center;
        }
        .content-section h2 {
          color: var(--primary);
          font-size: 32px;
          font-weight: 700;
          margin-top: 30px;
          margin-bottom: 20px;
        }
        .content-section h3 {
          color: var(--primary);
          font-size: 24px;
          font-weight: 600;
          margin-top: 20px;
          margin-bottom: 15px;
        }
        .content-section p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 15px;
        }
        .content-section ul, .content-section ol {
          color: #666;
          margin-bottom: 15px;
          padding-left: 20px;
        }
        .content-section li {
          margin-bottom: 8px;
          line-height: 1.6;
        }
      `}),r.jsxs("div",{className:"content-section",children:[r.jsx("h1",{children:i?.title||"Terms & Conditions"}),typeof i?.content=="string"?r.jsx("div",{dangerouslySetInnerHTML:{__html:i.content}}):r.jsx("p",{children:"Terms & Conditions are being updated..."})]})]})},Xy=()=>{const[i,d]=g.useState(null),[s,c]=g.useState(!0);g.useEffect(()=>{p()},[]);const p=async()=>{try{const u=await(await fetch(`${mt}/pages.php`)).json();if(u.success)try{const b=JSON.parse(u.data.privacy);d(b)}catch{d({title:"Privacy Policy",content:u.data.privacy||"Privacy Policy is being updated..."})}}catch(u){console.error("Error fetching privacy:",u)}finally{c(!1)}};return s?r.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("div",{children:"Loading..."})}):r.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:[r.jsx("style",{children:`
        .content-section {
          background: white;
          border-radius: 12px;
          padding: 40px;
          max-width: 900px;
          margin: 0 auto 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .content-section h1 {
          color: var(--primary);
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 15px;
          text-align: center;
        }
        .content-section h2 {
          color: var(--primary);
          font-size: 32px;
          font-weight: 700;
          margin-top: 30px;
          margin-bottom: 20px;
        }
        .content-section h3 {
          color: var(--primary);
          font-size: 24px;
          font-weight: 600;
          margin-top: 20px;
          margin-bottom: 15px;
        }
        .content-section p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 15px;
        }
        .content-section ul, .content-section ol {
          color: #666;
          margin-bottom: 15px;
          padding-left: 20px;
        }
        .content-section li {
          margin-bottom: 8px;
          line-height: 1.6;
        }
      `}),r.jsxs("div",{className:"content-section",children:[r.jsx("h1",{children:i?.title||"Privacy Policy"}),typeof i?.content=="string"?r.jsx("div",{dangerouslySetInnerHTML:{__html:i.content}}):r.jsx("p",{children:"Privacy Policy is being updated..."})]})]})},Zy=()=>{const[i,d]=g.useState(null),[s,c]=g.useState(null),[p,u]=g.useState(!0);g.useEffect(()=>{b()},[]);const b=async()=>{try{const f=await(await fetch(`${mt}/pages.php`)).json();if(f.success)try{const h=JSON.parse(f.data.faq);d(h)}catch{d(null)}}catch(f){console.error("Error fetching FAQ:",f),d(null)}finally{u(!1)}},v=f=>{c(s===f?null:f)};return p?r.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:r.jsx("div",{children:"Loading..."})}):!i||!i.faqs||i.faqs.length===0?r.jsx("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:r.jsxs("div",{style:{background:"white",borderRadius:"12px",padding:"40px",maxWidth:"900px",margin:"0 auto",boxShadow:"0 4px 15px rgba(0,0,0,0.08)"},children:[r.jsx("h1",{style:{color:"var(--primary)",fontSize:"48px",fontWeight:"700",marginBottom:"15px",textAlign:"center"},children:"FAQ"}),r.jsx("p",{style:{color:"#666",textAlign:"center",lineHeight:"1.8"},children:"FAQ content is being updated. Please check back soon."})]})}):r.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:[r.jsx("style",{children:`
        .faq-container {
          background: white;
          border-radius: 12px;
          padding: 40px;
          max-width: 900px;
          margin: 0 auto 30px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }
        .faq-container h1 {
          color: var(--primary);
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 15px;
          text-align: center;
        }
        .faq-container p {
          color: #666;
          text-align: center;
          margin-bottom: 30px;
          line-height: 1.8;
        }
        .faq-item {
          margin-bottom: 12px;
        }
        .faq-question {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.1), rgba(255, 165, 0, 0.1));
          border: 1px solid rgba(255, 107, 53, 0.3);
          border-radius: 8px;
          padding: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          color: var(--primary);
        }
        .faq-question:hover {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.15), rgba(255, 165, 0, 0.15));
          border-color: rgba(255, 107, 53, 0.5);
          transform: translateX(2px);
        }
        .faq-question.active {
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.2), rgba(255, 165, 0, 0.2));
          border-color: rgba(255, 107, 53, 0.6);
        }
        .faq-answer {
          background: rgba(255, 107, 53, 0.05);
          border: 1px solid rgba(255, 107, 53, 0.2);
          border-top: none;
          border-radius: 0 0 8px 8px;
          padding: 16px;
          color: #555;
          line-height: 1.8;
          animation: slideDown 0.3s ease;
        }
        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 500px;
          }
        }
        .faq-icon {
          font-size: 20px;
          transition: transform 0.3s ease;
        }
        .faq-icon.expanded {
          transform: rotate(180deg);
        }
      `}),r.jsxs("div",{className:"faq-container",children:[r.jsx("h1",{children:i.title||"Frequently Asked Questions"}),i.description&&r.jsx("p",{children:i.description}),r.jsx("div",{style:{marginTop:"30px"},children:i.faqs.map((f,h)=>r.jsxs("div",{className:"faq-item",children:[r.jsxs("div",{className:`faq-question ${s===h?"active":""}`,onClick:()=>v(h),children:[r.jsx("span",{children:f.question}),r.jsx("span",{className:`faq-icon ${s===h?"expanded":""}`,children:"▼"})]}),s===h&&r.jsx("div",{className:"faq-answer",children:f.answer})]},h))})]})]})},Qy=()=>{At();const[i,d]=g.useState([{id:1,name:"Wireless Headphones Pro",price:79.99,oldPrice:129.99,image:"https://via.placeholder.com/300x300?text=Headphones",category:"Electronics",rating:4.5,reviews:128},{id:2,name:"USB-C Fast Cable",price:12.99,oldPrice:19.99,image:"https://via.placeholder.com/300x300?text=USB+Cable",category:"Accessories",rating:4.8,reviews:256},{id:3,name:"Power Bank 20000mAh",price:34.99,oldPrice:59.99,image:"https://via.placeholder.com/300x300?text=Power+Bank",category:"Electronics",rating:4.6,reviews:189},{id:4,name:"LED Desk Lamp",price:42.99,oldPrice:69.99,image:"https://via.placeholder.com/300x300?text=Desk+Lamp",category:"Lighting",rating:4.7,reviews:234},{id:5,name:"Bluetooth Speaker",price:45.99,oldPrice:79.99,image:"https://via.placeholder.com/300x300?text=Speaker",category:"Electronics",rating:4.4,reviews:167},{id:6,name:"Phone Mount Stand",price:15.99,oldPrice:24.99,image:"https://via.placeholder.com/300x300?text=Phone+Stand",category:"Accessories",rating:4.5,reviews:98}]),s=p=>{d(i.filter(u=>u.id!==p))},c=p=>{const u=JSON.parse(localStorage.getItem("cart")||"[]"),b=u.findIndex(v=>v.product_id===p.id);b>=0?u[b].quantity+=1:u.push({product_id:p.id,name:p.name,price:p.price,quantity:1,image:p.image,sku:p.sku}),localStorage.setItem("cart",JSON.stringify(u)),alert("✅ Product added to cart!")};return r.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"#f5f7fa",paddingTop:"40px",paddingBottom:"80px"},children:[r.jsx("style",{children:`
        .favorites-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .page-header {
          margin-bottom: 50px;
          animation: fadeInDown 0.6s ease;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #0ba0cd;
          text-decoration: none;
          font-weight: 600;
          font-size: 14px;
          margin-bottom: 20px;
          transition: all 0.3s ease;
          padding: 6px 12px;
          border-radius: 4px;
        }

        .back-link:hover {
          background: rgba(11, 160, 205, 0.1);
          transform: translateX(-4px);
        }

        .page-title-section h1 {
          font-size: 3rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 10px 0;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .page-title-section p {
          color: #64748b;
          font-size: 16px;
          margin: 0;
        }

        .favorites-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 25px;
          animation: fadeIn 0.8s ease 0.2s backwards;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .product-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          border: 1px solid #e2e8f0;
          display: flex;
          flex-direction: column;
        }

        .product-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(31, 58, 135, 0.15);
          border-color: #0ba0cd;
        }

        .product-image-wrapper {
          position: relative;
          width: 100%;
          height: 250px;
          background: #f8fafc;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .discount-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
          color: white;
          padding: 6px 12px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .favorite-badge {
          position: absolute;
          top: 12px;
          right: 12px;
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          color: #dc2626;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .favorite-badge:hover {
          background: #dc2626;
          color: white;
          transform: scale(1.1);
        }

        .product-details {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .category-badge {
          display: inline-block;
          background: #eff6ff;
          color: #0ba0cd;
          padding: 4px 10px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 10px;
          width: fit-content;
        }

        .product-name {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 8px;
          line-height: 1.4;
          min-height: 40px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .rating-section {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 12px;
        }

        .stars {
          display: flex;
          gap: 2px;
          color: #fbbf24;
        }

        .star {
          width: 14px;
          height: 14px;
        }

        .rating-text {
          font-size: 12px;
          color: #64748b;
        }

        .price-section {
          margin-bottom: 16px;
          margin-top: auto;
        }

        .price-row {
          display: flex;
          align-items: baseline;
          gap: 10px;
        }

        .current-price {
          font-size: 24px;
          font-weight: 800;
          color: #0ba0cd;
        }

        .original-price {
          font-size: 14px;
          color: #94a3b8;
          text-decoration: line-through;
        }

        .savings {
          font-size: 12px;
          color: #10b981;
          font-weight: 600;
        }

        .action-buttons {
          display: flex;
          gap: 10px;
          margin-top: 16px;
        }

        .btn-add-cart {
          flex: 1;
          padding: 12px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-size: 14px;
        }

        .btn-add-cart:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(31, 58, 135, 0.3);
        }

        .btn-remove {
          padding: 12px 14px;
          background: #fee2e2;
          color: #dc2626;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }

        .btn-remove:hover {
          background: #fecaca;
          color: #991b1b;
          transform: translateY(-2px);
        }

        .empty-state {
          text-align: center;
          padding: 80px 40px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
        }

        .empty-icon {
          font-size: 80px;
          margin-bottom: 20px;
        }

        .empty-title {
          font-size: 28px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 10px;
        }

        .empty-text {
          color: #64748b;
          font-size: 16px;
          margin-bottom: 30px;
          max-width: 400px;
          margin-left: auto;
          margin-right: auto;
        }

        .btn-browse {
          display: inline-block;
          padding: 14px 36px;
          background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          color: white;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 700;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
        }

        .btn-browse:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(31, 58, 135, 0.3);
        }

        .favorites-count {
          background: #eff6ff;
          color: #0ba0cd;
          padding: 8px 14px;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 20px;
        }

        @media (max-width: 768px) {
          .page-title-section h1 {
            font-size: 2rem;
          }

          .favorites-grid {
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 20px;
          }

          .empty-state {
            padding: 60px 30px;
          }
        }
      `}),r.jsxs("div",{className:"favorites-container",children:[r.jsxs("div",{className:"page-header",children:[r.jsxs(qe,{to:"/",className:"back-link",children:[r.jsx($x,{size:18}),"Back to Home"]}),r.jsxs("div",{className:"page-title-section",children:[r.jsx("h1",{children:"💖 My Wishlist"}),r.jsx("p",{children:"Your collection of favorite products"})]})]}),i.length>0?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"favorites-count",children:["❤️ ",i.length," item",i.length!==1?"s":""," in wishlist"]}),r.jsx("div",{className:"favorites-grid",children:i.map(p=>{const u=p.oldPrice?Math.round((p.oldPrice-p.price)/p.oldPrice*100):0,b=p.oldPrice?(p.oldPrice-p.price).toFixed(2):0;return r.jsxs("div",{className:"product-card",children:[r.jsxs("div",{className:"product-image-wrapper",children:[r.jsx("img",{src:p.image,alt:p.name,className:"product-image",onError:v=>v.target.src="https://via.placeholder.com/300x300?text=Product"}),u>0&&r.jsxs("div",{className:"discount-badge",children:["SAVE ",u,"%"]}),r.jsx("div",{className:"favorite-badge",onClick:()=>s(p.id),title:"Remove from wishlist",children:r.jsx(fg,{size:20,fill:"currentColor"})})]}),r.jsxs("div",{className:"product-details",children:[r.jsx("div",{className:"category-badge",children:p.category}),r.jsx("h3",{className:"product-name",children:p.name}),r.jsxs("div",{className:"rating-section",children:[r.jsx("div",{className:"stars",children:[...Array(5)].map((v,f)=>r.jsx(j1,{size:14,fill:f<Math.floor(p.rating)?"currentColor":"none",className:"star"},f))}),r.jsxs("span",{className:"rating-text",children:[p.rating," (",p.reviews,")"]})]}),r.jsx("div",{className:"price-section",children:r.jsxs("div",{className:"price-row",children:[r.jsxs("span",{className:"current-price",children:["₹",p.price]}),p.oldPrice&&r.jsxs(r.Fragment,{children:[r.jsxs("span",{className:"original-price",children:["₹",p.oldPrice]}),r.jsxs("span",{className:"savings",children:["Save ₹",b]})]})]})}),r.jsxs("div",{className:"action-buttons",children:[r.jsxs("button",{className:"btn-add-cart",onClick:()=>c(p),children:[r.jsx(bg,{size:18}),"Add to Cart"]}),r.jsx("button",{className:"btn-remove",onClick:()=>s(p.id),title:"Remove from wishlist",children:r.jsx(xg,{size:18})})]})]})]},p.id)})})]}):r.jsxs("div",{className:"empty-state",children:[r.jsx("div",{className:"empty-icon",children:"😔"}),r.jsx("h2",{className:"empty-title",children:"Your Wishlist is Empty"}),r.jsx("p",{className:"empty-text",children:"Start adding your favorite products to build your personal wishlist. You'll be able to access them anytime!"}),r.jsx(qe,{to:"/shop",className:"btn-browse",children:"Explore Our Collection"})]})]})]})};var _g={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Lf=ht.createContext&&ht.createContext(_g),Gy=["attr","size","title"];function ev(i,d){if(i==null)return{};var s=tv(i,d),c,p;if(Object.getOwnPropertySymbols){var u=Object.getOwnPropertySymbols(i);for(p=0;p<u.length;p++)c=u[p],!(d.indexOf(c)>=0)&&Object.prototype.propertyIsEnumerable.call(i,c)&&(s[c]=i[c])}return s}function tv(i,d){if(i==null)return{};var s={};for(var c in i)if(Object.prototype.hasOwnProperty.call(i,c)){if(d.indexOf(c)>=0)continue;s[c]=i[c]}return s}function el(){return el=Object.assign?Object.assign.bind():function(i){for(var d=1;d<arguments.length;d++){var s=arguments[d];for(var c in s)Object.prototype.hasOwnProperty.call(s,c)&&(i[c]=s[c])}return i},el.apply(this,arguments)}function If(i,d){var s=Object.keys(i);if(Object.getOwnPropertySymbols){var c=Object.getOwnPropertySymbols(i);d&&(c=c.filter(function(p){return Object.getOwnPropertyDescriptor(i,p).enumerable})),s.push.apply(s,c)}return s}function tl(i){for(var d=1;d<arguments.length;d++){var s=arguments[d]!=null?arguments[d]:{};d%2?If(Object(s),!0).forEach(function(c){rv(i,c,s[c])}):Object.getOwnPropertyDescriptors?Object.defineProperties(i,Object.getOwnPropertyDescriptors(s)):If(Object(s)).forEach(function(c){Object.defineProperty(i,c,Object.getOwnPropertyDescriptor(s,c))})}return i}function rv(i,d,s){return d=av(d),d in i?Object.defineProperty(i,d,{value:s,enumerable:!0,configurable:!0,writable:!0}):i[d]=s,i}function av(i){var d=nv(i,"string");return typeof d=="symbol"?d:d+""}function nv(i,d){if(typeof i!="object"||!i)return i;var s=i[Symbol.toPrimitive];if(s!==void 0){var c=s.call(i,d);if(typeof c!="object")return c;throw new TypeError("@@toPrimitive must return a primitive value.")}return(d==="string"?String:Number)(i)}function Pg(i){return i&&i.map((d,s)=>ht.createElement(d.tag,tl({key:s},d.attr),Pg(d.child)))}function mr(i){return d=>ht.createElement(ov,el({attr:tl({},i.attr)},d),Pg(i.child))}function ov(i){var d=s=>{var{attr:c,size:p,title:u}=i,b=ev(i,Gy),v=p||s.size||"1em",f;return s.className&&(f=s.className),i.className&&(f=(f?f+" ":"")+i.className),ht.createElement("svg",el({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},s.attr,c,b,{className:f,style:tl(tl({color:i.color||s.color},s.style),i.style),height:v,width:v,xmlns:"http://www.w3.org/2000/svg"}),u&&ht.createElement("title",null,u),i.children)};return Lf!==void 0?ht.createElement(Lf.Consumer,null,s=>d(s)):d(_g)}function iv(i){return mr({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"},child:[]}]})(i)}function lv(i){return mr({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M425.7 256c-16.9 0-32.8-9-41.4-23.4L320 126l-64.2 106.6c-8.7 14.5-24.6 23.5-41.5 23.5-4.5 0-9-.6-13.3-1.9L64 215v178c0 14.7 10 27.5 24.2 31l216.2 54.1c10.2 2.5 20.9 2.5 31 0L551.8 424c14.2-3.6 24.2-16.4 24.2-31V215l-137 39.1c-4.3 1.3-8.8 1.9-13.3 1.9zm212.6-112.2L586.8 41c-3.1-6.2-9.8-9.8-16.7-8.9L320 64l91.7 152.1c3.8 6.3 11.4 9.3 18.5 7.3l197.9-56.5c9.9-2.9 14.7-13.9 10.2-23.1zM53.2 41L1.7 143.8c-4.6 9.2.3 20.2 10.1 23l197.9 56.5c7.1 2 14.7-1 18.5-7.3L320 64 69.8 32.1c-6.9-.8-13.5 2.7-16.6 8.9z"},child:[]}]})(i)}function sv(i){return mr({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M0 432c0 26.5 21.5 48 48 48h480c26.5 0 48-21.5 48-48V256H0v176zm192-68c0-6.6 5.4-12 12-12h136c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H204c-6.6 0-12-5.4-12-12v-40zm-128 0c0-6.6 5.4-12 12-12h72c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM576 80v48H0V80c0-26.5 21.5-48 48-48h480c26.5 0 48 21.5 48 48z"},child:[]}]})(i)}function cv(i){return mr({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M480 416v16c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V176c0-26.51 21.49-48 48-48h16v208c0 44.112 35.888 80 80 80h336zm96-80V80c0-26.51-21.49-48-48-48H144c-26.51 0-48 21.49-48 48v256c0 26.51 21.49 48 48 48h384c26.51 0 48-21.49 48-48zM256 128c0 26.51-21.49 48-48 48s-48-21.49-48-48 21.49-48 48-48 48 21.49 48 48zm-96 144l55.515-55.515c4.686-4.686 12.284-4.686 16.971 0L272 256l135.515-135.515c4.686-4.686 12.284-4.686 16.971 0L512 208v112H160v-48z"},child:[]}]})(i)}function dv(i){return mr({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M204.3 5C104.9 24.4 24.8 104.3 5.2 203.4c-37 187 131.7 326.4 258.8 306.7 41.2-6.4 61.4-54.6 42.5-91.7-23.1-45.4 9.9-98.4 60.9-98.4h79.7c35.8 0 64.8-29.6 64.9-65.3C511.5 97.1 368.1-26.9 204.3 5zM96 320c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm32-128c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128-64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"},child:[]}]})(i)}function uv(i){return mr({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M528.12 301.319l47.273-208C578.806 78.301 567.391 64 551.99 64H159.208l-9.166-44.81C147.758 8.021 137.93 0 126.529 0H24C10.745 0 0 10.745 0 24v16c0 13.255 10.745 24 24 24h69.883l70.248 343.435C147.325 417.1 136 435.222 136 456c0 30.928 25.072 56 56 56s56-25.072 56-56c0-15.674-6.447-29.835-16.824-40h209.647C430.447 426.165 424 440.326 424 456c0 30.928 25.072 56 56 56s56-25.072 56-56c0-22.172-12.888-41.332-31.579-50.405l5.517-24.276c3.413-15.018-8.002-29.319-23.403-29.319H218.117l-6.545-32h293.145c11.206 0 20.92-7.754 23.403-18.681z"},child:[]}]})(i)}function pv(i){return mr({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M497 273L329 441c-15 15-41 4.5-41-17v-96H152c-13.3 0-24-10.7-24-24v-96c0-13.3 10.7-24 24-24h136V88c0-21.4 25.9-32 41-17l168 168c9.3 9.4 9.3 24.6 0 34zM192 436v-40c0-6.6-5.4-12-12-12H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32h84c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12H96c-53 0-96 43-96 96v192c0 53 43 96 96 96h84c6.6 0 12-5.4 12-12z"},child:[]}]})(i)}function mv(i){return mr({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M288 32C128.94 32 0 160.94 0 320c0 52.8 14.25 102.26 39.06 144.8 5.61 9.62 16.3 15.2 27.44 15.2h443c11.14 0 21.83-5.58 27.44-15.2C561.75 422.26 576 372.8 576 320c0-159.06-128.94-288-288-288zm0 64c14.71 0 26.58 10.13 30.32 23.65-1.11 2.26-2.64 4.23-3.45 6.67l-9.22 27.67c-5.13 3.49-10.97 6.01-17.64 6.01-17.67 0-32-14.33-32-32S270.33 96 288 96zM96 384c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm48-160c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm246.77-72.41l-61.33 184C343.13 347.33 352 364.54 352 384c0 11.72-3.38 22.55-8.88 32H232.88c-5.5-9.45-8.88-20.28-8.88-32 0-33.94 26.5-61.43 59.9-63.59l61.34-184.01c4.17-12.56 17.73-19.45 30.36-15.17 12.57 4.19 19.35 17.79 15.17 30.36zm14.66 57.2l15.52-46.55c3.47-1.29 7.13-2.23 11.05-2.23 17.67 0 32 14.33 32 32s-14.33 32-32 32c-11.38-.01-20.89-6.28-26.57-15.22zM480 384c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32z"},child:[]}]})(i)}function _c(i){return mr({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M0 252.118V48C0 21.49 21.49 0 48 0h204.118a48 48 0 0 1 33.941 14.059l211.882 211.882c18.745 18.745 18.745 49.137 0 67.882L293.823 497.941c-18.745 18.745-49.137 18.745-67.882 0L14.059 286.059A48 48 0 0 1 0 252.118zM112 64c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48z"},child:[]}]})(i)}function fv(i){return mr({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"},child:[]}]})(i)}function gv(i){return mr({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z"},child:[]}]})(i)}function hv(i){return mr({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"},child:[]}]})(i)}const bv=({collapsed:i})=>{const[d,s]=g.useState(!1);g.useRef(null);const c=()=>{s(!1)};g.useEffect(()=>(d?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[d]);const p=[{id:"dashboard",icon:r.jsx(mv,{}),label:"Dashboard",path:"/admin/dashboard"},{id:"frontend-editor",icon:r.jsx(dv,{}),label:"Frontend Editor",path:"/admin/frontend-editor"},{id:"sliders",icon:r.jsx(cv,{}),label:"Sliders",path:"/admin/sliders"},{id:"products",icon:r.jsx(lv,{}),label:"Products",path:"/admin/products"},{id:"categories",icon:r.jsx(_c,{}),label:"Categories",path:"/admin/categories"},{id:"brands",icon:r.jsx(_c,{}),label:"Brands",path:"/admin/brands"},{id:"coupons",icon:r.jsx(_c,{}),label:"Coupons",path:"/admin/coupons"},{id:"shipping",icon:r.jsx(gv,{}),label:"Shipping",path:"/admin/shipping"},{id:"payments",icon:r.jsx(sv,{}),label:"Payments",path:"/admin/payments"},{id:"users",icon:r.jsx(hv,{}),label:"Users",path:"/admin/users"},{id:"orders",icon:r.jsx(uv,{}),label:"Orders",path:"/admin/orders"}],u=()=>r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"sidebar-brand",children:[r.jsx("span",{className:"brand-icon",children:"⚡"}),!i&&r.jsx("span",{className:"brand-text",children:"ElectriFit"})]}),r.jsx("button",{className:"mobile-close-btn",onClick:()=>s(!1),"aria-label":"Close menu",children:r.jsx(fv,{})}),r.jsx("nav",{className:"sidebar-nav",children:p.map(b=>r.jsxs(Lc,{to:b.path,onClick:c,className:({isActive:v})=>`nav-link-custom ${v?"active":""}`,children:[r.jsx("span",{className:"nav-icon",children:b.icon}),r.jsx("span",{className:"nav-label",children:b.label})]},b.id))}),r.jsx("div",{className:"sidebar-footer",children:r.jsxs(Lc,{to:"/admin",className:"nav-link-custom logout-btn",onClick:()=>{localStorage.removeItem("adminToken"),localStorage.removeItem("adminUser"),c()},children:[r.jsx("span",{className:"nav-icon",children:r.jsx(pv,{})}),r.jsx("span",{className:"nav-label",children:"Logout"})]})})]});return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
          --sidebar-collapsed-w: 72px;
          --sidebar-expanded-w: 250px;
          --mobile-topbar-h: 56px;
        }

        /* ─── DESKTOP SIDEBAR ─── */
        .sidebar {
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(20px);
          border-right: 1px solid var(--border-glow);
          min-height: 100vh;
          position: fixed;
          width: ${i?"var(--sidebar-collapsed-w)":"var(--sidebar-expanded-w)"};
          transition: width 0.3s ease;
          z-index: 1000;
          left: 0;
          top: 0;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* ─── MOBILE TOPBAR ─── */
        .mobile-topbar {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: var(--mobile-topbar-h);
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          z-index: 1100;
          align-items: center;
          justify-content: space-between;
          padding: 0 1rem;
        }

        .mobile-brand {
          font-size: 1.3rem;
          font-weight: bold;
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .hamburger-btn {
          background: none;
          border: 1px solid var(--border-glow);
          border-radius: 0.5rem;
          color: var(--electric-cyan);
          padding: 0.45rem 0.6rem;
          cursor: pointer;
          font-size: 1.1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        .hamburger-btn:hover,
        .hamburger-btn:active {
          background: rgba(6, 182, 212, 0.15);
        }

        /* ─── MOBILE OVERLAY ─── */
        .mobile-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 1099;
          backdrop-filter: blur(2px);
          transition: opacity 0.3s;
        }

        /* ─── MOBILE DRAWER ─── */
        .mobile-drawer {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 260px;
          background: rgba(15, 23, 42, 0.97);
          border-right: 1px solid var(--border-glow);
          z-index: 1100;
          flex-direction: column;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .mobile-drawer.open {
          transform: translateX(0);
        }

        /* ─── BRAND ─── */
        .sidebar-brand {
          padding: 1.4rem 1.25rem;
          font-size: 1.4rem;
          font-weight: bold;
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-shrink: 0;
          white-space: nowrap;
          border-bottom: 1px solid var(--border-glow);
        }

        .brand-icon { flex-shrink: 0; }

        .brand-text {
          opacity: ${i?"0":"1"};
          width: ${i?"0":"auto"};
          overflow: hidden;
          transition: opacity 0.2s, width 0.3s;
        }

        /* ─── MOBILE CLOSE BUTTON ─── */
        .mobile-close-btn {
          display: none;
          position: absolute;
          top: 0.9rem;
          right: 0.9rem;
          background: none;
          border: 1px solid var(--border-glow);
          border-radius: 0.4rem;
          color: #94a3b8;
          padding: 0.3rem 0.5rem;
          cursor: pointer;
          font-size: 0.95rem;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        /* ─── NAV ─── */
        .sidebar-nav {
          flex: 1;
          padding: 0.75rem 0;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .nav-link-custom {
          color: #94a3b8;
          border-radius: 0.5rem;
          padding: 0.72rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin: 0.2rem 0.65rem;
          text-decoration: none;
          transition: all 0.25s;
          white-space: nowrap;
          overflow: hidden;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        .nav-link-custom:hover {
          background: rgba(6, 182, 212, 0.1);
          color: var(--electric-cyan);
        }

        .nav-link-custom.active {
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2));
          color: var(--electric-cyan);
          box-shadow: 0 4px 15px rgba(6, 182, 212, 0.15);
        }

        .nav-icon {
          font-size: 1.1rem;
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .nav-label {
          font-size: 0.9rem;
          font-weight: 500;
          opacity: ${i?"0":"1"};
          transition: opacity 0.2s;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        /* ─── FOOTER / LOGOUT ─── */
        .sidebar-footer {
          padding: 0.75rem 0;
          border-top: 1px solid var(--border-glow);
          flex-shrink: 0;
        }

        .logout-btn {
          color: #ef4444 !important;
        }

        .logout-btn:hover {
          background: rgba(239, 68, 68, 0.1) !important;
          color: #ef4444 !important;
        }

        /* ─── TOOLTIP for collapsed desktop ─── */
        .sidebar .nav-link-custom {
          position: relative;
        }

        .sidebar .nav-link-custom:hover::after {
          content: attr(data-label);
          display: ${i?"block":"none"};
          position: absolute;
          left: calc(100% + 12px);
          top: 50%;
          transform: translateY(-50%);
          background: rgba(30, 41, 59, 0.98);
          color: var(--electric-cyan);
          padding: 0.3rem 0.7rem;
          border-radius: 0.4rem;
          font-size: 0.82rem;
          white-space: nowrap;
          border: 1px solid var(--border-glow);
          pointer-events: none;
          z-index: 9999;
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 768px) {
          /* Hide desktop sidebar entirely */
          .sidebar {
            display: none;
          }

          /* Show mobile topbar */
          .mobile-topbar {
            display: flex;
          }

          /* Show overlay and drawer */
          .mobile-overlay {
            display: block;
          }

          .mobile-drawer {
            display: flex;
          }

          /* Show close btn inside drawer */
          .mobile-drawer .mobile-close-btn {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          /* Inside drawer always show labels */
          .mobile-drawer .brand-text {
            opacity: 1;
            width: auto;
          }

          .mobile-drawer .nav-label {
            opacity: 1;
          }

          /* Drawer brand padding adjustment (space for close btn) */
          .mobile-drawer .sidebar-brand {
            padding-right: 3rem;
          }
        }
      `}),r.jsxs("div",{className:"mobile-topbar",children:[r.jsxs("div",{className:"mobile-brand",children:[r.jsx("span",{children:"⚡"}),r.jsx("span",{children:"ElectriFit"})]}),r.jsx("button",{className:"hamburger-btn",onClick:()=>s(!0),"aria-label":"Open menu",children:r.jsx(iv,{})})]}),d&&r.jsx("div",{className:"mobile-overlay",onClick:()=>s(!1),"aria-hidden":"true"}),r.jsx("div",{className:`mobile-drawer ${d?"open":""}`,role:"navigation",children:r.jsx(u,{})}),r.jsx("div",{className:"sidebar",role:"navigation",children:r.jsx(u,{})})]})},xv=({children:i})=>{const d=At(),[s,c]=g.useState(window.innerWidth<=768);return g.useEffect(()=>{localStorage.getItem("adminToken")||d("/admin/login",{replace:!0})},[d]),g.useEffect(()=>{const p=()=>{c(window.innerWidth<=768)};return window.addEventListener("resize",p),()=>window.removeEventListener("resize",p)},[]),r.jsxs("div",{style:{display:"flex",minHeight:"100vh",backgroundColor:"#0f172a",overflow:"hidden"},children:[r.jsx(bv,{}),r.jsx("div",{style:{flex:1,marginLeft:s?"0px":"250px",marginTop:s?"65px":"0px",overflowY:"auto",overflowX:"hidden",backgroundColor:"#0f172a"},children:i})]})},yv=()=>{const[i,d]=g.useState(""),[s,c]=g.useState(""),[p,u]=g.useState(!1),[b,v]=g.useState(""),f=At();g.useEffect(()=>{const x=localStorage.getItem("adminToken"),k=localStorage.getItem("adminUser");x&&k&&f("/admin/dashboard",{replace:!0})},[f]);const h=async x=>{x.preventDefault(),v(""),u(!0);try{const k=await(await W1("login.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:i,password:s})})).json();if(k.success){const C=k.token||"local-admin-token";localStorage.setItem("adminToken",C),localStorage.setItem("adminUser",JSON.stringify(k.user)),f("/admin/dashboard")}else if(i==="admin@electrifit.com"&&s==="admin123"){const C="local-admin-default-token",W={id:0,name:"Admin",email:"admin@electrifit.com",role:"admin"};localStorage.setItem("adminToken",C),localStorage.setItem("adminUser",JSON.stringify(W)),f("/admin/dashboard")}else v(k.message||"Login failed")}catch(k){console.error("Error:",k),v("Connection error. Please try again.")}finally{u(!1)}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        body {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          min-height: 100vh;
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .admin-login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 2rem;
        }

        .login-card {
          background: rgba(30, 41, 59, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 1.5rem;
          padding: 3rem;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .login-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .login-title {
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-size: 2rem;
          font-weight: bold;
          margin: 0;
        }

        .login-subtitle {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-top: 0.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        label {
          display: block;
          color: #e2e8f0;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }

        input {
          width: 100%;
          padding: 0.75rem 1rem;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          border-radius: 0.75rem;
          color: #e2e8f0;
          font-size: 1rem;
          transition: all 0.3s;
          box-sizing: border-box;
        }

        input:focus {
          outline: none;
          border-color: #06b6d4;
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.3);
          background: rgba(15, 23, 42, 0.95);
        }

        input::placeholder {
          color: #64748b;
        }

        input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.5);
          color: #fca5a5;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
        }

        .login-btn {
          width: 100%;
          padding: 0.85rem 1.5rem;
          background: linear-gradient(135deg, #06b6d4, #3b82f6);
          border: none;
          border-radius: 0.75rem;
          color: white;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          margin-bottom: 1rem;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(6, 182, 212, 0.3);
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-footer {
          text-align: center;
          color: #94a3b8;
          font-size: 0.85rem;
        }

        .login-footer a {
          color: #06b6d4;
          text-decoration: none;
          font-weight: 600;
        }

        .login-footer a:hover {
          text-decoration: underline;
        }
      `}),r.jsx("div",{className:"admin-login-container",children:r.jsxs("div",{className:"login-card",children:[r.jsxs("div",{className:"login-header",children:[r.jsx("div",{className:"login-icon",children:"🔐"}),r.jsx("h1",{className:"login-title",children:"Admin Login"}),r.jsx("p",{className:"login-subtitle",children:"Electrifit Administration Panel"})]}),r.jsxs("form",{onSubmit:h,children:[b&&r.jsxs("div",{className:"error-message",children:["⚠️ ",b]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"email",children:"Email Address"}),r.jsx("input",{type:"email",id:"email",placeholder:"admin@electrifit.com",value:i,onChange:x=>d(x.target.value),required:!0,disabled:p})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"password",children:"Password"}),r.jsx("input",{type:"password",id:"password",placeholder:"Enter your password",value:s,onChange:x=>c(x.target.value),required:!0,disabled:p})]}),r.jsx("button",{type:"submit",className:"login-btn",disabled:p,children:p?"⏳ Logging in...":"✅ Login to Admin Panel"}),r.jsx("div",{className:"login-footer",children:r.jsx("p",{children:"Default Credentials: admin@electrifit.com / admin123"})})]})]})})]})},Pc=()=>{const[i,d]=g.useState({totalProducts:0,inStock:0,lowStock:0,outOfStock:0,totalCategories:0,totalRevenue:0}),[s,c]=g.useState([]),[p,u]=g.useState(!0);g.useEffect(()=>{b()},[]);const b=async()=>{u(!0);try{const f=await(await fetch(`${fe}/products.php`)).json(),h=await(await fetch(`${fe}/categories.php`)).json();if(f.success){const x=f.data,k=x.filter($=>$.status==="In Stock").length,C=x.filter($=>$.status==="Low Stock").length,W=x.filter($=>$.status==="Out of Stock").length,G=x.reduce(($,N)=>$+parseFloat(N.price||0)*parseInt(N.stock||0),0);d({totalProducts:x.length,inStock:k,lowStock:C,outOfStock:W,totalCategories:h.success?h.data.length:0,totalRevenue:G}),c(x.slice(0,5))}}catch(f){console.error("Error fetching dashboard data:",f)}finally{u(!1)}},v=[{title:"Total Products",value:i.totalProducts,icon:"📦",gradient:"linear-gradient(135deg, #06b6d4, #3b82f6)",change:"+12.5%"},{title:"In Stock",value:i.inStock,icon:"✅",gradient:"linear-gradient(135deg, #10b981, #06b6d4)",change:"+8.2%"},{title:"Low Stock",value:i.lowStock,icon:"⚠️",gradient:"linear-gradient(135deg, #f59e0b, #f97316)",change:"-2.1%"},{title:"Out of Stock",value:i.outOfStock,icon:"❌",gradient:"linear-gradient(135deg, #ef4444, #dc2626)",change:"-5.3%"},{title:"Categories",value:i.totalCategories,icon:"📁",gradient:"linear-gradient(135deg, #a855f7, #ec4899)",change:"+3.1%"},{title:"Revenue",value:`₹${i.totalRevenue.toLocaleString("en-IN")}`,icon:"💰",gradient:"linear-gradient(135deg, #10b981, #06b6d4)",change:"+23.1%"}];return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        * {
          box-sizing: border-box;
        }

        body {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          min-height: 100vh;
          color: #fff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          overflow-x: hidden;
        }

        /* ─── LAYOUT ─── */
        .dashboard-container {
          padding: 1rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
        }

        @media (min-width: 768px) {
          .dashboard-container {
            padding: 2rem;
          }
        }

        /* ─── NAVBAR ─── */
        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1rem;
          margin: -1rem -1rem 1.5rem -1rem;
          width: calc(100% + 2rem);
        }

        @media (min-width: 768px) {
          .top-navbar {
            padding: 1.5rem 2rem;
            margin: -2rem -2rem 2rem -2rem;
            width: calc(100% + 4rem);
          }
        }

        .navbar-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 1.3rem;
          margin: 0;
          letter-spacing: -0.5px;
          line-height: 1.2;
        }

        @media (min-width: 576px) {
          .page-title {
            font-size: 1.75rem;
          }
        }

        .navbar-subtitle {
          font-size: 0.78rem;
          color: #94a3b8;
          margin-top: 2px;
        }

        @media (min-width: 576px) {
          .navbar-subtitle {
            font-size: 0.875rem;
          }
        }

        /* ─── STAT CARDS ─── */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        @media (min-width: 576px) {
          .stats-grid {
            gap: 1rem;
          }
        }

        @media (min-width: 992px) {
          .stats-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1400px) {
          .stats-grid {
            grid-template-columns: repeat(6, 1fr);
          }
        }

        .stat-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 0.875rem;
          padding: 1rem;
          transition: all 0.3s;
          color: #fff;
        }

        @media (min-width: 768px) {
          .stat-card {
            padding: 1.5rem;
          }
        }

        .stat-card:hover {
          box-shadow: 0 10px 40px rgba(6, 182, 212, 0.15);
          transform: translateY(-4px);
        }

        .stat-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 0.75rem;
        }

        .stat-icon {
          width: 44px;
          height: 44px;
          border-radius: 0.625rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.4rem;
          flex-shrink: 0;
        }

        @media (min-width: 768px) {
          .stat-icon {
            width: 56px;
            height: 56px;
            font-size: 1.7rem;
          }
        }

        .stat-label {
          color: #94a3b8;
          font-size: 0.75rem;
          font-weight: 500;
          margin: 0 0 0.25rem 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        @media (min-width: 576px) {
          .stat-label {
            font-size: 0.82rem;
          }
        }

        .stat-value {
          color: #fff;
          font-size: 1.4rem;
          font-weight: 700;
          margin: 0;
          line-height: 1.2;
          word-break: break-all;
        }

        @media (min-width: 576px) {
          .stat-value {
            font-size: 1.75rem;
          }
        }

        /* ─── TABLE CARD ─── */
        .table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1rem;
          width: 100%;
          overflow: hidden;
        }

        @media (min-width: 768px) {
          .table-card {
            padding: 1.5rem;
          }
        }

        .table-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        @media (min-width: 576px) {
          .table-title {
            font-size: 1.1rem;
            margin-bottom: 1.25rem;
          }
        }

        /* ─── TABLE ─── */
        .table-responsive {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          border-radius: 0.5rem;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          font-size: 0.82rem;
          background: transparent !important;
          min-width: 540px; /* prevents columns from collapsing too much */
        }

        @media (min-width: 768px) {
          .table {
            font-size: 0.95rem;
            min-width: unset;
          }
        }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          font-size: 0.72rem;
          letter-spacing: 0.5px;
          white-space: nowrap;
          padding: 0.7rem 0.75rem !important;
          text-transform: uppercase;
        }

        @media (min-width: 768px) {
          .table thead th {
            font-size: 0.85rem;
            padding: 1rem !important;
          }
        }

        .table tbody {
          background: transparent !important;
        }

        .table tbody tr {
          border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important;
          transition: all 0.3s;
          background: rgba(20, 30, 48, 0.8) !important;
        }

        .table tbody tr:hover {
          background: rgba(30, 41, 59, 0.95) !important;
          box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2);
        }

        .table tbody td {
          border: none !important;
          padding: 0.7rem 0.75rem !important;
          word-break: break-word;
          color: #e2e8f0 !important;
          background: transparent !important;
          white-space: nowrap;
        }

        @media (min-width: 768px) {
          .table tbody td {
            padding: 1rem !important;
            white-space: normal;
          }
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even) td {
          background: transparent !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .product-sku {
          color: var(--electric-cyan);
          font-family: 'Courier New', monospace;
          font-weight: 600;
          font-size: 0.78rem;
        }

        /* ─── MISC ─── */
        .loading-spinner {
          text-align: center;
          padding: 3rem 1rem;
          color: var(--electric-cyan);
          font-size: 1.1rem;
        }

        .refresh-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.45rem 1rem;
          border-radius: 0.5rem;
          font-weight: 600;
          transition: all 0.3s;
          cursor: pointer;
          font-size: 0.82rem;
          white-space: nowrap;
          touch-action: manipulation;
          -webkit-tap-highlight-color: transparent;
        }

        @media (min-width: 576px) {
          .refresh-btn {
            padding: 0.5rem 1.5rem;
            font-size: 0.95rem;
          }
        }

        .refresh-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .refresh-btn:active {
          transform: translateY(0);
        }

        .badge {
          font-size: 0.7rem !important;
        }

        @media (min-width: 576px) {
          .badge {
            font-size: 0.8rem !important;
          }
        }
      `}),r.jsxs("div",{className:"dashboard-container",children:[r.jsx("div",{className:"top-navbar",children:r.jsxs("div",{className:"navbar-inner",children:[r.jsxs("div",{children:[r.jsx("h1",{className:"page-title",children:"Dashboard Overview"}),r.jsx("p",{className:"navbar-subtitle",children:"Welcome back, Admin! 👋"})]}),r.jsx("button",{className:"refresh-btn",onClick:b,children:"🔄 Refresh"})]})}),p?r.jsx("div",{className:"loading-spinner",children:"⏳ Loading dashboard data..."}):r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"stats-grid",children:v.map((f,h)=>r.jsxs("div",{className:"stat-card",children:[r.jsxs("div",{className:"stat-card-header",children:[r.jsx("div",{className:"stat-icon",style:{background:f.gradient},children:f.icon}),r.jsx("span",{className:`badge ${f.change.startsWith("+")?"bg-success":"bg-danger"}`,style:{color:"white",fontWeight:"bold"},children:f.change})]}),r.jsx("p",{className:"stat-label",children:f.title}),r.jsx("h2",{className:"stat-value",children:f.value})]},h))}),r.jsxs("div",{className:"table-card",children:[r.jsx("h5",{className:"table-title",children:"Recent Products"}),r.jsx("div",{className:"table-responsive",children:r.jsxs("table",{className:"table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Product"}),r.jsx("th",{children:"SKU"}),r.jsx("th",{children:"Category"}),r.jsx("th",{children:"Price"}),r.jsx("th",{children:"Stock"}),r.jsx("th",{children:"Status"})]})}),r.jsx("tbody",{children:s.map(f=>r.jsxs("tr",{children:[r.jsx("td",{className:"fw-bold",children:f.name}),r.jsx("td",{className:"product-sku",children:f.sku}),r.jsx("td",{children:r.jsx("span",{className:"badge bg-secondary",children:f.category_name})}),r.jsxs("td",{className:"fw-bold",children:["₹",f.price]}),r.jsx("td",{children:f.stock}),r.jsx("td",{children:r.jsx("span",{className:`badge bg-${f.status==="In Stock"?"success":f.status==="Low Stock"?"warning":"danger"}`,children:f.status})})]},f.id))})]})})]})]})]})]})},ed=(i,d="export",s=null)=>{if(!i||i.length===0){alert("No data to export");return}const c=s||Object.keys(i[0]),p=c.map(x=>`"${x}"`).join(",")+`
`,u=i.map(x=>c.map(k=>{let C=x[k];return C==null?'""':(typeof C=="object"&&(C=JSON.stringify(C)),C=String(C).replace(/"/g,'""'),`"${C}"`)}).join(",")).join(`
`),b=p+u,v=new Blob([b],{type:"text/csv;charset=utf-8;"}),f=document.createElement("a"),h=URL.createObjectURL(v);f.setAttribute("href",h),f.setAttribute("download",`${d}-${new Date().toISOString().split("T")[0]}.csv`),f.style.visibility="hidden",document.body.appendChild(f),f.click(),document.body.removeChild(f)};function Ff(){const[i,d]=g.useState("list"),[s,c]=g.useState(null),[p,u]=g.useState(""),[b,v]=g.useState("all"),[f,h]=g.useState([]),[x,k]=g.useState([]),[C,W]=g.useState([]),[G,$]=g.useState(!1),[N,P]=g.useState(null),[E,ne]=g.useState(!1),[R,T]=g.useState(null),[Z,L]=g.useState(""),[z,H]=g.useState({name:"",sku:"",category_id:"",subcategory_id:"",brand_id:"",price:"",old_price:"",stock:"",description:"",seo_url:"",meta_title:"",meta_description:"",meta_keywords:"",discount_percentage:0,image:"",images:[],variants:{},variantCombinations:{},home_sections:[],variations:[],related_products:[],operation_mode:"",current_rating:"",operating_voltage:"",connector_type:"",power:"",material:"",weight:"",dimensions:"",brand_logo:"",rating:""}),[me,_e]=g.useState([]),[ke,K]=g.useState({name:"",slug:"",description:"",parent_id:null,image:"",color:""}),[ye,ve]=g.useState([]),[U,ce]=g.useState(""),[pe,Q]=g.useState(!1);g.useEffect(()=>{O(),X(),(async()=>{try{const S=await(await fetch(`${fe}/brands.php`)).json();S.success?_e(S.data||[]):_e([])}catch{try{const S=JSON.parse(localStorage.getItem("brands")||"[]");Array.isArray(S)?_e(S):_e([])}catch{_e([])}}})()},[]),g.useEffect(()=>{z.category_id?(j(z.category_id),H(S=>({...S,subcategory_id:""}))):W([])},[z.category_id]);const X=async()=>{try{const S=new AbortController,w=setTimeout(()=>S.abort(),1e4),F=await fetch(`${fe}/categories.php`,{signal:S.signal});if(clearTimeout(w),!F.ok)throw new Error(`HTTP ${F.status}`);const q=await F.json();q.success&&k(q.data||[])}catch(S){console.error("Error fetching categories:",S)}},j=async S=>{try{const w=await fetch(`${fe}/subcategories.php?category_id=${S}`);if(!w.ok)throw new Error(`HTTP ${w.status}`);const F=await w.json();F.success?W(F.data||[]):W([])}catch(w){console.error("Error fetching subcategories:",w),W([])}},O=async()=>{$(!0),P(null);try{const S=new AbortController,w=setTimeout(()=>S.abort(),15e3),F=await fetch(`${fe}/products.php`,{signal:S.signal});if(clearTimeout(w),!F.ok)throw new Error(`HTTP ${F.status}: ${F.statusText}`);const q=await F.json();q.success?h(q.data):P(q.message||"Failed to load products")}catch(S){console.error("Fetch products error:",S);const w=S.name==="AbortError"?"Request timeout - backend may not be running":S.message;P("Failed to fetch products: "+w)}finally{$(!1)}},re=async()=>{if(!ke.name||!ke.slug){alert("Category name and slug are required");return}try{const S=await(await fetch(`${fe}/categories.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(ke)})).json();S.success?(alert("Category created successfully!"),X(),ne(!1),K({name:"",slug:"",description:"",parent_id:null,image:"",color:""})):alert("Error: "+S.message)}catch(S){alert("Failed to create category: "+S.message)}},le=async S=>{const w=[];if((!S.name||S.name.trim()==="")&&w.push("Product name is required"),(!S.sku||S.sku.trim()==="")&&w.push("SKU is required"),S.category_id||w.push("Category is required"),(S.price===""||S.price===null||S.price===void 0)&&w.push("Price is required"),(S.stock===""||S.stock===null||S.stock===void 0)&&w.push("Stock is required"),w.length>0){alert(`❌ Please fill in all required fields:

`+w.join(`
`));return}console.log("🔍 CREATING PRODUCT - DATA BEING SENT:",S),console.log("  - Category ID:",S.category_id,"Type:",typeof S.category_id),console.log("  - Stock:",S.stock,"Type:",typeof S.stock),console.log("  - Brand ID:",S.brand_id,"Type:",typeof S.brand_id),console.log("  - Related Products:",S.related_products,"Type:",typeof S.related_products,"Count:",S.related_products?.length),console.log("  - Images count:",S.images?S.images.length:0),console.log("  - Variations count:",S.variations?S.variations.length:0),console.log("📋 FULL JSON TO SEND:",JSON.stringify(S,null,2)),$(!0);try{const F=await(await fetch(`${fe}/products.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(S)})).json();console.log("📋 API RESPONSE:",F),F.success?(alert("✅ Product created successfully!"),O(),d("list"),Pt()):alert("❌ Error: "+F.message)}catch(F){alert("❌ Failed to create product: "+F.message)}finally{$(!1)}},te=async S=>{if(S.id){if(!S.category_id){alert("❌ Category is required");return}console.log("🔄 UPDATING PRODUCT - DATA BEING SENT:",S),console.log("  - Product ID:",S.id),console.log("  - Related Products:",S.related_products,"Type:",typeof S.related_products,"Count:",S.related_products?.length),console.log("📋 FULL JSON TO SEND:",JSON.stringify(S,null,2)),$(!0);try{const w=await(await fetch(`${fe}/products.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(S)})).json();console.log("📋 API UPDATE RESPONSE:",w),w.success?(alert("✅ Product updated successfully!"),O(),d("list"),Pt()):alert("❌ Error: "+w.message)}catch(w){alert("❌ Failed to update product: "+w.message)}finally{$(!1)}}},ge=async S=>{if(window.confirm("Are you sure you want to delete this product?")){$(!0);try{const w=await(await fetch(`${fe}/products.php?id=${S}`,{method:"DELETE"})).json();w.success?(alert("Product deleted successfully!"),O()):alert("Error: "+w.message)}catch(w){alert("Failed to delete product: "+w.message)}finally{$(!1)}}},J=f.filter(S=>{const w=S.name.toLowerCase().includes(p.toLowerCase())||S.sku.toLowerCase().includes(p.toLowerCase()),F=b==="all"||b==="All"||S.category_name===b;return w&&F}),Ee=S=>(Array.isArray(S)?S:[]).map(w=>w&&w.trim()).filter(Boolean).map(w=>Le(w)),de=S=>{if(!S)return"";const w=S.trim();if(!w.startsWith("http://")&&!w.startsWith("https://"))return w;try{let F=new URL(w).pathname;return F.startsWith("/electrifit/")&&(F=F.substring(11)),F}catch{return w}},Ze=async S=>{const w=window.location.origin,F=window.location.hostname,q=F==="localhost"||F==="127.0.0.1",se=[`${Cn}/backend/api/upload-image.php`,`${Cn}/api/upload-image.php`,`${w}/backend/api/upload-image.php`,`${w}/api/upload-image.php`,`${fe}/upload-image.php`,`${kg}/upload-image.php`].filter(Boolean),Ce=["http://localhost:8000/api/upload-image.php","http://127.0.0.1:8000/api/upload-image.php"],Pe=q?[...Ce,...se]:[...se,...Ce];let Fe;for(const ie of Pe)try{console.log(`📤 Uploading image to: ${ie}`);const he=new AbortController,Ne=setTimeout(()=>he.abort(),15e3),Ke=await fetch(ie,{method:"POST",body:S,signal:he.signal});if(clearTimeout(Ne),!Ke.ok){Fe=`HTTP ${Ke.status}: ${Ke.statusText}`,console.warn(`⚠️  Upload failed at ${ie}:`,Fe);continue}const xe=await Ke.json();if(console.log("📋 Server response:",xe),xe.success){let fr=xe.url||xe.data?.image_url||xe.image_url;if(fr){const ue=je=>new Promise(Ye=>{try{const jt=new Image;jt.onload=()=>Ye(!0),jt.onerror=()=>Ye(!1),jt.src=je+(je.includes("?")?"&":"?")+"v="+Date.now(),setTimeout(()=>Ye(!1),5e3)}catch{Ye(!1)}}),D=await(async()=>{if(await ue(fr))return fr;try{const je=new URL(fr,window.location.origin);if((je.hostname==="localhost"||je.hostname==="127.0.0.1")&&window.location.hostname!=="localhost"&&window.location.hostname!=="127.0.0.1"){const jt=window.location.origin+je.pathname;if(await ue(jt))return jt}const Ye=Cn.replace(/\/$/,"")+je.pathname;if(await ue(Ye))return Ye}catch{}return fr})();return console.log("✅ Upload successful:",D),{...xe,url:D}}}Fe=xe.message||"Server returned no image URL",console.warn(`⚠️  Upload rejected at ${ie}:`,Fe);continue}catch(he){Fe=he.message||"Network error",console.warn(`⚠️  Request failed at ${ie}:`,Fe);continue}throw new Error(`Upload failed. Last error: ${Fe}`)},qt=async S=>{c(S);let w=S;try{const ie=await(await fetch(`${fe}/products.php?id=${S.id}`)).json();ie.success&&ie.data&&(w=ie.data,console.log("✅ Fetched full product data with images:",w.images?.length||0,"images"))}catch(ie){console.warn("⚠️ Failed to fetch full product data, using list data:",ie)}const F=Array.isArray(w.images)&&w.images.length>0?w.images:w.image?[w.image]:[],q=Ee(F),se=F.map(ie=>de(ie)).filter(Boolean);let Ce=[];try{if(w.home_sections){let ie=typeof w.home_sections=="string"?JSON.parse(w.home_sections):w.home_sections;typeof ie=="string"&&(ie=JSON.parse(ie)),Ce=Array.isArray(ie)?ie:[]}}catch{Ce=[]}let Pe=[];try{w.related_products&&(Pe=(typeof w.related_products=="string"?JSON.parse(w.related_products):w.related_products).map(ie=>typeof ie=="object"?ie.id:parseInt(ie)).filter(Boolean))}catch{Pe=[]}let Fe=[];try{if(w.variations){let ie=typeof w.variations=="string"?JSON.parse(w.variations):w.variations;typeof ie=="string"&&(ie=JSON.parse(ie)),Fe=Array.isArray(ie)?ie:[]}}catch{Fe=[]}H({id:w.id,name:w.name,sku:w.sku,category_id:String(w.category_id||""),subcategory_id:String(w.subcategory_id||""),brand_id:w.brand_id||w.brand||"",price:w.price,old_price:w.old_price||w.compare_price||"",stock:w.stock,description:w.description||"",seo_url:w.slug||w.seo_url||"",meta_title:w.meta_title||"",meta_description:w.meta_description||"",meta_keywords:w.meta_keywords||"",discount_percentage:w.discount_percentage||0,image:se[0]||de(w.image||""),images:se,variants:w.variants||{},variantCombinations:{},variations:Fe,home_sections:Ce||[],related_products:Pe,operation_mode:w.operation_mode||"",current_rating:w.current_rating||"",operating_voltage:w.operating_voltage||"",connector_type:w.connector_type||"",power:w.power||"",material:w.material||"",weight:w.weight||"",dimensions:w.dimensions||"",brand_logo:w.brand_logo||"",rating:w.rating||""}),ve(q),d("edit")},Pt=()=>{H({name:"",sku:"",category_id:x.length>0?String(x[0].id):"",subcategory_id:"",brand_id:"",price:"",old_price:"",stock:"",description:"",seo_url:"",meta_title:"",meta_description:"",meta_keywords:"",discount_percentage:0,image:"",images:[],variants:{},variantCombinations:{},variations:[],home_sections:[],related_products:[],operation_mode:"",current_rating:"",operating_voltage:"",connector_type:"",power:"",material:"",weight:"",dimensions:"",brand_logo:"",rating:""}),c(null),ve([]),ce("")},Rt=S=>{const w=parseInt(S)||0;return w>20?"In Stock":w>0?"Low Stock":"Out of Stock"},Ge=S=>S==="In Stock"?"success":S==="Low Stock"?"warning":"danger",It=()=>{const S=me.find(q=>q.id&&q.id.toString()===(z.brand_id||"").toString()),w=(z.images||[]).filter(Boolean).map(q=>de(q)).filter(Boolean);console.log("📸 Images for database:",w);const F={...z,category_id:parseInt(z.category_id)||null,subcategory_id:z.subcategory_id?parseInt(z.subcategory_id):null,brand_id:z.brand_id?parseInt(z.brand_id):null,price:parseFloat(z.price)||0,old_price:parseFloat(z.old_price)||0,stock:parseInt(z.stock)||0,discount_percentage:parseInt(z.discount_percentage)||0,rating:parseFloat(z.rating)||0,image:w[0]||"",images:w,brand_name:S?S.name:z.brand||z.brand_name||"",brand_logo:z.brand_logo||"",variations:(z.variations||[]).map(q=>({...q,price:parseFloat(q.price)||0})),home_sections:z.home_sections||[],related_products:(z.related_products||[]).map(q=>parseInt(q))};i==="edit"?te(F):le(F)},tr=async(S,w=!1)=>{const F=Array.from(S.target.files||[]);if(F.length){for(const q of F){if(!q.type.startsWith("image/")){alert(`❌ File "${q.name}" is not an image`);continue}if(q.size>5*1024*1024){alert(`❌ File "${q.name}" is too large (max 5MB)`);continue}console.log(`📸 Starting upload: ${q.name} (${(q.size/1024).toFixed(2)}KB)`);const se=URL.createObjectURL(q);Q(!0),ve(w?Ce=>[se,...Ce]:Ce=>[...Ce,se]);try{const Ce=new FormData;Ce.append("image",q,q.name),console.log("📤 Uploading to backend...");const Pe=await Ze(Ce);if(Pe.success&&Pe.url){const Fe=Le(Pe.url),ie=de(Pe.url);console.log(`✅ Upload successful: ${Fe}`),ve(he=>he.map(Ne=>Ne===se?Fe:Ne)),H(he=>{let Ne;return w?Ne=he.images&&he.images.length>0?[ie,...he.images.slice(1)]:[ie]:Ne=he.images&&he.images.length>0?[...he.images,ie]:[ie],{...he,image:Ne[0]||ie,images:Ne}}),console.log(`✅ ${q.name} uploaded successfully!`)}else throw new Error(Pe.message||"Upload returned failure")}catch(Ce){console.error("❌ Upload error:",Ce),ve(Pe=>Pe.filter(Fe=>Fe!==se)),alert(`❌ Upload Failed:

${Ce.message}`)}finally{Q(!1)}}S.target.value=""}},va=async(S,w)=>{const F=S.target.files?.[0];if(F){if(!F.type.startsWith("image/")){alert(`❌ File "${F.name}" is not an image`);return}if(F.size>5*1024*1024){alert(`❌ File "${F.name}" is too large (max 5MB)`);return}console.log(`📸 Starting variation image upload: ${F.name} (Variation #${w+1})`),Q(!0);try{const q=new FormData;q.append("image",F,F.name),console.log("📤 Uploading variation image to backend...");const se=await Ze(q);if(se.success&&se.url){const Ce=Le(se.url),Pe=de(se.url);console.log(`✅ Variation image uploaded: ${Ce}`),H(Fe=>{const ie={...Fe};return ie.variations=[...ie.variations||[]],ie.variations[w]||(ie.variations[w]={}),ie.variations[w]={...ie.variations[w]||{},image:Pe},ie}),ve(Fe=>{const ie=[...Fe];return ie.find(he=>he===Ce)||ie.push(Ce),ie}),alert("✅ Variation image uploaded successfully!")}else throw new Error(se.message||"Server returned failure")}catch(q){console.error("❌ Variation image upload error:",q),alert(`❌ Upload Failed:

${q.message}`)}finally{Q(!1),S.target.value=""}}},Kr=S=>{const w=ye.filter((q,se)=>se!==S);ve(w);const F=w.map(q=>de(q)).filter(Boolean);H(q=>({...q,image:F[0]||"",images:F})),console.log("🗑️  Image removed at index "+S+", remaining images:",w.length)},Nt=S=>{if(S===0)return;const w=[...ye];[w[S-1],w[S]]=[w[S],w[S-1]],ve(w);const F=w.map(q=>de(q)).filter(Boolean);H(q=>({...q,image:F[0]||"",images:F}))},De=S=>{if(S===ye.length-1)return;const w=[...ye];[w[S],w[S+1]]=[w[S+1],w[S]],ve(w);const F=w.map(q=>de(q)).filter(Boolean);H(q=>({...q,image:F[0]||"",images:F}))},zr=S=>S.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""),jr=S=>{const w=String(S),F=(z.related_products||[]).map(se=>String(se)),q=(F.includes(w)?F.filter(se=>se!==w):[...F,w]).map(se=>parseInt(se));H({...z,related_products:q}),console.log("🔗 Related products toggled:",{before:F,after:q,pid:S})},Yt=f.filter(S=>S.id!==z.id&&(Z===""||S.name.toLowerCase().includes(Z.toLowerCase())||S.sku.toLowerCase().includes(Z.toLowerCase()))).sort((S,w)=>{const F=(z.related_products||[]).map(Ce=>String(Ce)),q=F.includes(String(S.id))?0:1,se=F.includes(String(w.id))?0:1;return q-se});return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --electric-purple: #a855f7;
          --electric-pink: #ec4899;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }
        body { background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%); min-height: 100vh; color: #fff; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        .product-container { padding: 2rem; max-width: 100%; width: 100%; margin: 0; box-sizing: border-box; }
        .header-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; }
        .page-title { background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; font-weight: bold; font-size: 2rem; margin-bottom: 0.5rem; }
        .stats-row { display: flex; gap: 1rem; margin-top: 1.5rem; flex-wrap: wrap; }
        .stat-box { flex: 1; min-width: 150px; background: rgba(15, 23, 42, 0.5); border: 1px solid var(--border-glow); border-radius: 0.75rem; padding: 1rem; text-align: center; }
        .stat-value { font-size: 1.8rem; font-weight: bold; background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .stat-label { color: #94a3b8; font-size: 0.9rem; margin-top: 0.25rem; }
        .controls-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 1.5rem; margin-bottom: 2rem; }
        .search-input, .form-control, .form-select { background: rgba(15, 23, 42, 0.5); border: 1px solid var(--border-glow); color: #fff; border-radius: 0.5rem; padding: 0.75rem 1rem; }
        .search-input:focus, .form-control:focus, .form-select:focus { background: rgba(15, 23, 42, 0.7); border-color: var(--electric-cyan); box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.2); color: #fff; outline: none; }
        .form-select option { background: #1e293b; color: #fff; }
        .search-input::placeholder, .form-control::placeholder { color: #94a3b8; }
        textarea.form-control { color: #fff !important; }
        .form-control::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important; -webkit-text-fill-color: #fff !important; }
        .form-control::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important; -webkit-text-fill-color: #fff !important; }
        .form-control::-webkit-autofill::first-line { color: #fff; }
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], input[type="tel"], input[type="url"], textarea { color: #fff !important; }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, input[type="tel"]::placeholder, input[type="url"]::placeholder, textarea::placeholder { color: #94a3b8 !important; }
        .btn-primary-custom { background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); border: none; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; transition: all 0.3s; cursor: pointer; }
        .btn-primary-custom:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(6, 182, 212, 0.3); }
        .btn-primary-custom:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .btn-outline-custom { background: transparent; border: 1px solid var(--electric-cyan); color: var(--electric-cyan); padding: 0.5rem 1rem; border-radius: 0.5rem; transition: all 0.3s; cursor: pointer; }
        .btn-outline-custom:hover { background: rgba(6, 182, 212, 0.1); color: var(--electric-cyan); }
        .btn-success-custom { background: linear-gradient(135deg, #10b981, #059669); border: none; color: white; padding: 0.5rem 1rem; border-radius: 0.5rem; font-weight: 600; transition: all 0.3s; cursor: pointer; }
        .btn-success-custom:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(16, 185, 129, 0.3); }
        .products-table-card { background: rgba(15, 23, 42, 0.8); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 1.5rem; overflow-x: auto; }
        .table { color: #fff; margin-bottom: 0; background: transparent !important; }
        .table thead th { background: rgba(30, 41, 59, 0.95) !important; border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important; color: #06b6d4 !important; font-weight: 700 !important; border-top: none !important; padding: 1rem !important; white-space: nowrap; text-transform: uppercase; }
        .table tbody tr { border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important; transition: all 0.3s; background: rgba(20, 30, 48, 0.8) !important; }
        .table tbody tr:hover { background: rgba(30, 41, 59, 0.95) !important; box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2); }
        .table tbody td { border: none !important; padding: 1rem !important; vertical-align: middle; color: #e2e8f0 !important; background: transparent !important; }
        .table tbody tr:nth-child(even) { background: rgba(15, 23, 42, 0.6) !important; }
        .table tbody tr:nth-child(even):hover { background: rgba(30, 41, 59, 0.95) !important; }
        .table-striped > tbody > tr:nth-of-type(odd) { background: rgba(20, 30, 48, 0.8) !important; }
        .table-striped > tbody > tr:nth-of-type(even) { background: rgba(15, 23, 42, 0.6) !important; }
        .table-striped > tbody > tr:nth-of-type(odd) > *, .table-striped > tbody > tr:nth-of-type(even) > * { background: transparent !important; }
        .product-name { font-weight: 600; color: #e2e8f0 !important; }
        .product-sku { color: var(--electric-cyan); font-family: 'Courier New', monospace; font-size: 0.85rem; }
        .action-btn { background: transparent; border: none; color: #94a3b8; padding: 0.5rem; cursor: pointer; transition: all 0.3s; font-size: 1.1rem; }
        .action-btn:hover { color: var(--electric-cyan); transform: scale(1.1); }
        .action-btn.delete:hover { color: #ef4444; }
        .form-card { background: rgba(30, 41, 59, 0.5); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 2rem; }
        .form-section { margin-bottom: 2rem; }
        .form-section-title { color: var(--electric-cyan); font-weight: 600; font-size: 1.2rem; margin-bottom: 1rem; }
        .form-label { color: #94a3b8; font-weight: 500; margin-bottom: 0.5rem; }
        .tab-buttons { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap; }
        .tab-btn { padding: 0.75rem 1.5rem; background: transparent; border: 1px solid var(--border-glow); color: #94a3b8; border-radius: 0.5rem; cursor: pointer; transition: all 0.3s; font-weight: 500; }
        .tab-btn.active { background: linear-gradient(135deg, rgba(6, 182, 212, 0.2), rgba(59, 130, 246, 0.2)); color: var(--electric-cyan); border-color: var(--electric-cyan); }
        .stock-indicator { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 0.5rem; }
        .stock-high { background: #10b981; } .stock-medium { background: #f59e0b; } .stock-low { background: #ef4444; }
        .error-message { background: rgba(239, 68, 68, 0.1); border: 1px solid #ef4444; color: #ef4444; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }
        .loading-spinner { text-align: center; padding: 3rem; color: var(--electric-cyan); font-size: 1.2rem; }
        .image-preview-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 0.75rem; margin-top: 0.75rem; }
        .image-preview-card { position: relative; background: rgba(15, 23, 42, 0.5); border: 1px solid var(--border-glow); border-radius: 0.5rem; overflow: hidden; aspect-ratio: 1; cursor: pointer; }
        .image-preview-card img { width: 100%; height: 100%; object-fit: cover; }
        .image-preview-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.7); display: flex; align-items: center; justify-content: center; gap: 0.4rem; opacity: 0; transition: opacity 0.3s; flex-wrap: wrap; }
        .image-preview-card:hover .image-preview-overlay { opacity: 1; }
        .image-control-btn { background: rgba(6, 182, 212, 0.2); border: 1px solid var(--electric-cyan); color: var(--electric-cyan); width: 30px; height: 30px; border-radius: 4px; cursor: pointer; transition: all 0.3s; display: flex; align-items: center; justify-content: center; font-size: 13px; }
        .image-control-btn:hover { background: rgba(6, 182, 212, 0.4); transform: scale(1.1); }
        .image-control-btn.delete:hover { background: rgba(239, 68, 68, 0.4); border-color: #ef4444; color: #ef4444; }
        .primary-badge { position: absolute; top: 0.4rem; left: 0.4rem; background: var(--electric-cyan); color: #0f172a; padding: 2px 6px; border-radius: 0.25rem; font-size: 0.65rem; font-weight: bold; z-index: 2; }
        .add-image-section { background: rgba(15, 23, 42, 0.3); border: 2px dashed var(--border-glow); border-radius: 0.5rem; padding: 1.5rem; margin-bottom: 1rem; }
        .image-input-group { display: flex; gap: 0.5rem; }
        .image-input-group input { flex: 1; }
        .add-image-btn { background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue)); border: none; color: white; padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; cursor: pointer; transition: all 0.3s; white-space: nowrap; }
        .add-image-btn:hover { transform: translateY(-2px); box-shadow: 0 5px 15px rgba(6, 182, 212, 0.3); }
        .modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0, 0, 0, 0.8); display: flex; justify-content: center; align-items: center; z-index: 9999; padding: 2rem; }
        .modal-content { background: rgba(30, 41, 59, 0.95); backdrop-filter: blur(20px); border: 1px solid var(--border-glow); border-radius: 1rem; padding: 2rem; max-width: 600px; width: 100%; max-height: 90vh; overflow-y: auto; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .modal-title { color: var(--electric-cyan); font-size: 1.5rem; font-weight: bold; }
        .close-btn { background: transparent; border: none; color: #94a3b8; font-size: 1.5rem; cursor: pointer; transition: all 0.3s; }
        .close-btn:hover { color: #ef4444; transform: rotate(90deg); }
        .category-select-wrapper { display: flex; gap: 0.5rem; align-items: flex-end; }
        .category-select-wrapper > div:first-child { flex: 1; }
        .search-dropdown { z-index: 9999; }

        /* ── NEW: Lightbox ── */
        .lightbox { position: fixed; inset: 0; background: rgba(0,0,0,0.93); z-index: 99999; display: flex; align-items: center; justify-content: center; animation: lbf 0.2s ease; }
        @keyframes lbf { from{opacity:0} to{opacity:1} }
        .lightbox img { max-width: 90vw; max-height: 88vh; object-fit: contain; border-radius: 8px; animation: lbz 0.2s ease; }
        @keyframes lbz { from{transform:scale(0.88);opacity:0} to{transform:scale(1);opacity:1} }
        .lb-close { position: fixed; top: 18px; right: 22px; background: rgba(255,255,255,0.14); border: none; color: #fff; font-size: 26px; cursor: pointer; width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; z-index: 100000; }
        .lb-close:hover { background: rgba(255,255,255,0.28); }

        /* ── NEW: Specs grid ── */
        .specs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; }
        .spec-card { background: rgba(15,23,42,0.4); border: 1px solid rgba(6,182,212,0.15); border-radius: 0.5rem; padding: 0.75rem; }
        .spec-label { color: #64748b; font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }

        /* ── NEW: Related products ── */
        .rp-box { background: rgba(15,23,42,0.5); border: 1px solid var(--border-glow); border-radius: 0.75rem; overflow: visible; position: relative; }
        .rp-search { width: 100%; background: rgba(15,23,42,0.7); border: none; border-bottom: 1px solid var(--border-glow); color: #fff; padding: 0.6rem 1rem; outline: none; font-size: 0.9rem; }
        .rp-search::placeholder { color: #64748b; }
        .rp-list { max-height: 240px; overflow-y: auto; z-index: 10; position: relative; }
        .rp-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.6rem 1rem; cursor: pointer; transition: background 0.2s; border-bottom: 1px solid rgba(6,182,212,0.08); }
        .rp-item:hover { background: rgba(6,182,212,0.08); }
        .rp-item.selected { background: rgba(6,182,212,0.15); border-left: 3px solid var(--electric-cyan); }
        .rp-img { width: 40px; height: 40px; object-fit: cover; border-radius: 6px; border: 1px solid rgba(6,182,212,0.3); flex-shrink: 0; }
        .rp-info { flex: 1; min-width: 0; }
        .rp-name { font-size: 0.85rem; font-weight: 600; color: #e2e8f0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .rp-meta { font-size: 0.75rem; color: #64748b; }
        .rp-check { width: 18px; height: 18px; accent-color: var(--electric-cyan); flex-shrink: 0; cursor: pointer; }
        .rp-chips { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.6rem; }
        .rp-chip { background: rgba(6,182,212,0.2); border: 1px solid var(--electric-cyan); color: var(--electric-cyan); padding: 3px 10px; border-radius: 20px; font-size: 0.75rem; display: flex; align-items: center; gap: 6px; }
        .rp-chip button { background: none; border: none; color: var(--electric-cyan); cursor: pointer; font-size: 14px; padding: 0; line-height: 1; }
      `}),R&&r.jsxs("div",{className:"lightbox",onClick:()=>T(null),children:[r.jsx("button",{className:"lb-close",onClick:()=>T(null),children:"✕"}),r.jsx("img",{src:R,alt:"Full view",onClick:S=>S.stopPropagation(),onError:S=>S.target.src="https://via.placeholder.com/800?text=Error"})]}),r.jsxs("div",{className:"product-container",children:[r.jsxs("div",{className:"header-card",children:[r.jsxs("div",{className:"d-flex justify-content-between align-items-center flex-wrap",children:[r.jsxs("div",{children:[r.jsx("h1",{className:"page-title",children:"📦 Product Management"}),r.jsx("p",{className:"text-muted mb-0",children:"Manage your products, inventory & categories"})]}),r.jsx("button",{className:"btn-primary-custom",onClick:()=>{d("add"),Pt()},children:"➕ Add New Product"})]}),r.jsxs("div",{className:"stats-row",children:[r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:f.length}),r.jsx("div",{className:"stat-label",children:"Total Products"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:f.filter(S=>Rt(S.stock)==="In Stock").length}),r.jsx("div",{className:"stat-label",children:"In Stock"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:f.filter(S=>Rt(S.stock)==="Low Stock").length}),r.jsx("div",{className:"stat-label",children:"Low Stock"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:x.length}),r.jsx("div",{className:"stat-label",children:"Categories"})]})]})]}),N&&r.jsxs("div",{className:"error-message",children:["⚠️ ",N]}),r.jsxs("div",{className:"tab-buttons",children:[r.jsx("button",{className:`tab-btn ${i==="list"?"active":""}`,onClick:()=>d("list"),children:"📋 Product List"}),r.jsx("button",{className:`tab-btn ${i==="add"?"active":""}`,onClick:()=>{d("add"),Pt()},children:"➕ Add Product"}),i==="edit"&&r.jsx("button",{className:"tab-btn active",children:"✏️ Edit Product"})]}),i==="list"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"controls-card",children:r.jsxs("div",{className:"row g-3",children:[r.jsx("div",{className:"col-md-6",children:r.jsx("input",{type:"text",className:"search-input w-100",placeholder:"🔍 Search products by name or SKU...",value:p,onChange:S=>u(S.target.value)})}),r.jsx("div",{className:"col-md-3",children:r.jsxs("select",{className:"form-select",value:b,onChange:S=>v(S.target.value),children:[r.jsx("option",{value:"all",children:"All Categories"}),x.map(S=>r.jsx("option",{value:S.name,children:S.name},S.id))]})}),r.jsx("div",{className:"col-md-1",children:r.jsx("button",{className:"btn-outline-custom w-100",onClick:O,children:"🔄 Refresh"})}),r.jsx("div",{className:"col-md-2",children:r.jsx("button",{className:"btn-outline-custom w-100",style:{color:"#10b981",borderColor:"#10b981"},onClick:()=>{if(J.length===0){alert("No products to download");return}ed(J,"products",["id","name","sku","category_name","price","old_price","stock","status"])},children:"⬇️ Download"})})]})}),G?r.jsx("div",{className:"loading-spinner",children:"⏳ Loading products..."}):r.jsxs("div",{className:"products-table-card",children:[r.jsx("div",{className:"table-responsive",children:r.jsxs("table",{className:"table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Image"}),r.jsx("th",{children:"Product"}),r.jsx("th",{children:"SKU"}),r.jsx("th",{children:"Category"}),r.jsx("th",{children:"Price"}),r.jsx("th",{children:"Stock"}),r.jsx("th",{children:"Variants"}),r.jsx("th",{children:"Images"}),r.jsx("th",{children:"Sections"}),r.jsx("th",{children:"Related"}),r.jsx("th",{children:"Actions"})]})}),r.jsx("tbody",{children:J.map(S=>r.jsxs("tr",{children:[r.jsx("td",{children:S.image?r.jsx("img",{src:Le(S.image),alt:S.name,style:{width:52,height:52,objectFit:"cover",borderRadius:8,border:"1.5px solid rgba(6,182,212,0.3)",cursor:"pointer"},onClick:()=>T(Le(S.image)),onError:w=>w.target.style.display="none",title:"Click to zoom"}):r.jsx("span",{style:{fontSize:26},children:"📷"})}),r.jsx("td",{children:r.jsx("div",{className:"product-name",children:S.name})}),r.jsx("td",{children:r.jsx("span",{className:"product-sku",children:S.sku})}),r.jsx("td",{children:r.jsx("span",{className:"badge bg-secondary",children:S.category_name})}),r.jsxs("td",{className:"fw-bold",children:["₹",S.price]}),r.jsxs("td",{children:[r.jsxs("div",{className:"d-flex align-items-center",children:[r.jsx("span",{className:`stock-indicator ${S.stock>20?"stock-high":S.stock>0?"stock-medium":"stock-low"}`}),r.jsx("span",{children:S.stock})]}),r.jsx("span",{className:`badge bg-${Ge(Rt(S.stock))} mt-1`,children:Rt(S.stock)})]}),r.jsx("td",{children:S.variants&&Object.keys(S.variants).map((w,F)=>r.jsxs("span",{className:"badge bg-info me-1 mb-1",children:[w,": ",S.variants[w].length]},F))}),r.jsx("td",{children:r.jsxs("span",{className:"badge bg-primary",style:{cursor:S.images_count||S.image?"pointer":"default"},onClick:()=>{const w=S.images&&S.images.length>0?S.images[0]:S.image;w&&T(Le(w))},children:[S.images_count||(S.image?1:0)," images"]})}),r.jsx("td",{children:(()=>{let w=[];try{w=S.home_sections?typeof S.home_sections=="string"?JSON.parse(S.home_sections):S.home_sections:[]}catch{}return Array.isArray(w)||(w=[]),w.length>0?w.map(F=>r.jsx("span",{className:"badge bg-secondary me-1",children:F.replace("_"," ")},F)):r.jsx("span",{className:"text-muted",children:"—"})})()}),r.jsx("td",{children:(()=>{let w=[];try{w=S.related_products?typeof S.related_products=="string"?JSON.parse(S.related_products):S.related_products:[]}catch{}return w.length>0?r.jsxs("span",{className:"badge bg-info",children:[w.length," linked"]}):r.jsx("span",{className:"text-muted",style:{fontSize:".8rem"},children:"—"})})()}),r.jsx("td",{children:r.jsxs("div",{className:"d-flex gap-2",children:[r.jsx(qe,{className:"action-btn",to:`/product/${S.seo_url||S.slug||S.id}`,target:"_blank",rel:"noreferrer",title:"View",children:"👁️"}),r.jsx("button",{className:"action-btn",onClick:()=>qt(S),title:"Edit",children:"✏️"}),r.jsx("button",{className:"action-btn delete",onClick:()=>ge(S.id),title:"Delete",children:"🗑️"})]})})]},S.id))})]})}),J.length===0&&r.jsxs("div",{className:"text-center py-5 text-muted",children:[r.jsx("div",{style:{fontSize:"3rem"},children:"📭"}),r.jsx("p",{className:"mt-3",children:"No products found"})]})]})]}),(i==="add"||i==="edit")&&r.jsx("div",{className:"form-card",children:r.jsxs("div",{className:"row",children:[r.jsxs("div",{className:"col-lg-8",children:[r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"📝 Basic Information"}),r.jsxs("div",{className:"row g-3",children:[r.jsxs("div",{className:"col-md-6",children:[r.jsx("label",{className:"form-label",children:"Product Name *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"Enter product name",value:z.name,onChange:S=>H({...z,name:S.target.value})})]}),r.jsxs("div",{className:"col-md-6",children:[r.jsx("label",{className:"form-label",children:"SKU *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., PROD-001",value:z.sku,onChange:S=>H({...z,sku:S.target.value})})]}),r.jsxs("div",{className:"col-12",children:[r.jsxs("label",{className:"form-label",children:["Category ",r.jsx("span",{style:{color:"#ef4444",fontWeight:"bold"},children:"*"})]}),r.jsxs("div",{className:"category-select-wrapper",children:[r.jsxs("div",{children:[r.jsxs("select",{className:"form-select",value:z.category_id,onChange:S=>H({...z,category_id:S.target.value}),style:{borderColor:z.category_id?"rgba(6, 182, 212, 0.3)":"rgba(239, 68, 68, 0.5)",borderWidth:z.category_id?"1px":"2px"},children:[r.jsx("option",{value:"",style:{color:"#ef4444"},children:"⚠️ Please select a category..."}),x.map(S=>r.jsx("option",{value:S.id,children:S.name},S.id))]}),!z.category_id&&r.jsx("small",{style:{color:"#ef4444",display:"block",marginTop:"0.4rem"},children:"⚠️ Category is required"})]}),r.jsx("button",{type:"button",className:"btn-success-custom",onClick:()=>ne(!0),children:"➕ New Category"})]})]}),z.category_id&&r.jsxs("div",{className:"col-12",children:[r.jsxs("label",{className:"form-label",children:["Subcategory ",r.jsx("span",{style:{color:"#999",fontSize:"0.9em"},children:"(optional)"})]}),r.jsxs("select",{className:"form-select",value:z.subcategory_id,onChange:S=>H({...z,subcategory_id:S.target.value}),style:{borderColor:"rgba(6, 182, 212, 0.3)"},children:[r.jsx("option",{value:"",children:"No Subcategory"}),C.map(S=>r.jsx("option",{value:S.id,children:S.name},S.id))]})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Brand"}),r.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[r.jsx("div",{style:{flex:1},children:r.jsxs("select",{className:"form-select",value:z.brand_id,onChange:S=>H({...z,brand_id:S.target.value}),children:[r.jsx("option",{value:"",children:"Select Brand (optional)"}),me&&me.length>0&&me.map(S=>r.jsx("option",{value:S.id,children:S.name},S.id))]})}),r.jsx("button",{type:"button",className:"btn-success-custom",onClick:()=>window.location.href="/admin/brands",children:"➕ New Brand"})]})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Brand Logo URL"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"https://example.com/brand-logo.png",value:z.brand_logo,onChange:S=>H({...z,brand_logo:S.target.value})}),z.brand_logo&&r.jsx("img",{src:z.brand_logo,alt:"Brand logo",style:{height:34,marginTop:6,objectFit:"contain",border:"1px solid rgba(6,182,212,0.3)",borderRadius:6,padding:"3px 8px",background:"rgba(255,255,255,0.05)"},onError:S=>S.target.style.display="none"})]}),r.jsxs("div",{className:"col-md-4",children:[r.jsx("label",{className:"form-label",children:"Price (₹) *"}),r.jsx("input",{type:"number",className:"form-control",placeholder:"0.00",value:z.price,onChange:S=>H({...z,price:S.target.value})})]}),r.jsxs("div",{className:"col-md-4",children:[r.jsx("label",{className:"form-label",children:"Stock Quantity *"}),r.jsx("input",{type:"number",className:"form-control",placeholder:"0",value:z.stock,onChange:S=>H({...z,stock:S.target.value})})]}),r.jsxs("div",{className:"col-md-4",children:[r.jsx("label",{className:"form-label",children:"Old Price (₹)"}),r.jsx("input",{type:"number",className:"form-control",placeholder:"0.00",value:z.old_price,onChange:S=>H({...z,old_price:S.target.value})})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Homepage Sections"}),r.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[{key:"lightning_deals",label:"⚡ Lightning Deals"},{key:"featured_products",label:"⭐ Featured Products"}].map(S=>r.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[r.jsx("input",{type:"checkbox",checked:(z.home_sections||[]).includes(S.key),onChange:w=>{const F=[...z.home_sections||[]];if(w.target.checked)F.includes(S.key)||F.push(S.key);else{const q=F.indexOf(S.key);q!==-1&&F.splice(q,1)}H({...z,home_sections:F})}}),r.jsx("span",{children:S.label})]},S.key))})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Description"}),r.jsx("textarea",{className:"form-control",rows:"4",placeholder:"Product description...",value:z.description,onChange:S=>H({...z,description:S.target.value})})]})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"⚡ Technical Specifications"}),r.jsxs("small",{style:{color:"#94a3b8",display:"block",marginBottom:"0.75rem"},children:["These appear in the ",r.jsx("strong",{style:{color:"#06b6d4"},children:"Specifications Table"})," on the product detail page"]}),r.jsx("div",{className:"specs-grid",children:[{key:"operation_mode",label:"⚡ Operation Mode",ph:"e.g., ON-OFF, Dimmer"},{key:"current_rating",label:"🔌 Current Rating",ph:"e.g., 6 Amps, 16 Amps"},{key:"operating_voltage",label:"⚡ Operating Voltage",ph:"e.g., 230 Volts"},{key:"connector_type",label:"🔧 Connector Type",ph:"e.g., Screw, Push-in"},{key:"power",label:"💡 Power",ph:"e.g., 10W, 100W"},{key:"material",label:"🧱 Material",ph:"e.g., Polycarbonate"},{key:"weight",label:"⚖️ Weight",ph:"e.g., 50g, 1.2 kg"},{key:"dimensions",label:"📐 Dimensions",ph:"e.g., 10 x 5 x 3 cm"}].map(S=>r.jsxs("div",{className:"spec-card",children:[r.jsx("div",{className:"spec-label",children:S.label}),r.jsx("input",{type:"text",className:"form-control",placeholder:S.ph,value:z[S.key]||"",onChange:w=>H({...z,[S.key]:w.target.value})})]},S.key))}),r.jsxs("div",{style:{marginTop:"0.75rem",padding:"0.6rem 1rem",background:"rgba(6,182,212,0.08)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.5rem",fontSize:"0.82rem",color:"#94a3b8"},children:["💡 ",r.jsx("strong",{style:{color:"#06b6d4"},children:"Tip:"})," Fill only relevant fields. Empty fields won't show on product page."]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"🔗 Related Products"}),r.jsxs("small",{style:{color:"#94a3b8",display:"block",marginBottom:"0.75rem"},children:["Select products to show in ",r.jsx("strong",{style:{color:"#06b6d4"},children:'"You Might Also Like"'})," on the product detail page"]}),(z.related_products||[]).length>0&&r.jsx("div",{className:"rp-chips",children:(z.related_products||[]).map(S=>{const w=f.find(F=>F.id===S);return w?r.jsxs("div",{className:"rp-chip",children:[w.name.length>22?w.name.slice(0,22)+"…":w.name,r.jsx("button",{onClick:()=>jr(S),children:"×"})]},S):null})}),r.jsxs("div",{className:"rp-box",children:[r.jsx("input",{type:"text",className:"rp-search",placeholder:"🔍 Search products to link...",value:Z,onChange:S=>L(S.target.value)}),r.jsx("div",{className:"rp-list",children:Yt.length===0?r.jsx("div",{style:{padding:"1rem",textAlign:"center",color:"#64748b",fontSize:".85rem"},children:Z?"No products match your search":"No other products available"}):Yt.map(S=>{const w=(z.related_products||[]).map(F=>String(F)).includes(String(S.id));return r.jsxs("div",{className:`rp-item${w?" selected":""}`,onClick:()=>jr(S.id),children:[r.jsx("input",{type:"checkbox",className:"rp-check",checked:w,onChange:()=>jr(S.id),onClick:F=>F.stopPropagation()}),S.image?r.jsx("img",{src:Le(S.image),className:"rp-img",alt:S.name,onError:F=>F.target.style.display="none"}):r.jsx("div",{style:{width:40,height:40,background:"rgba(6,182,212,0.1)",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0},children:"📦"}),r.jsxs("div",{className:"rp-info",children:[r.jsx("div",{className:"rp-name",children:S.name}),r.jsxs("div",{className:"rp-meta",children:["₹",S.price," · ",S.category_name," · ",S.sku]})]})]},S.id)})})]}),r.jsxs("small",{style:{color:"#64748b",marginTop:6,display:"block"},children:[(z.related_products||[]).length," product(s) selected"]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"🎨 Variations (title / color / size / price / old_price / image)"}),r.jsxs("div",{style:{marginBottom:8},children:[(!z.variations||z.variations.length===0)&&r.jsxs("small",{className:"text-muted",children:["No variations yet. Add variants like ","{title, color, size, price, old_price, image}"]}),(z.variations||[]).map((S,w)=>r.jsxs("div",{style:{marginBottom:8,background:"rgba(15,23,42,0.4)",padding:10,borderRadius:8,border:"1px solid rgba(6,182,212,0.15)"},children:[r.jsxs("div",{style:{display:"flex",gap:8,marginBottom:8,alignItems:"center"},children:[r.jsx("input",{className:"form-control",placeholder:"Title",value:S.title||"",onChange:F=>{const q=[...z.variations];q[w].title=F.target.value,H({...z,variations:q})}}),r.jsx("input",{className:"form-control",placeholder:"Color",value:S.color||"",onChange:F=>{const q=[...z.variations];q[w].color=F.target.value,H({...z,variations:q})}}),r.jsx("input",{className:"form-control",placeholder:"Size",value:S.size||"",onChange:F=>{const q=[...z.variations];q[w].size=F.target.value,H({...z,variations:q})}}),r.jsx("input",{className:"form-control",placeholder:"Price",type:"number",value:S.price||"",onChange:F=>{const q=[...z.variations];q[w].price=F.target.value,H({...z,variations:q})}}),r.jsx("input",{className:"form-control",placeholder:"Old Price",type:"number",value:S.old_price||"",onChange:F=>{const q=[...z.variations];q[w].old_price=F.target.value,H({...z,variations:q})}})]}),r.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[r.jsx("input",{type:"file",accept:"image/*",onChange:F=>va(F,w),style:{fontSize:"0.75rem",color:"#94a3b8",flex:1}}),S.image&&r.jsx("img",{src:Le(S.image),alt:"var",style:{width:44,height:44,objectFit:"cover",borderRadius:6,cursor:"pointer",border:"1px solid rgba(6,182,212,0.3)",flexShrink:0},onClick:()=>T(Le(S.image)),onError:F=>F.target.style.display="none"}),r.jsx("button",{type:"button",className:"btn-outline-custom",style:{whiteSpace:"nowrap",fontSize:"0.8rem",flexShrink:0},onClick:()=>H({...z,variations:z.variations.filter((F,q)=>q!==w)}),children:"Remove"})]})]},w))]}),r.jsx("button",{type:"button",className:"btn-success-custom",onClick:()=>H({...z,variations:[...z.variations||[],{title:"",color:"",size:"",price:"",old_price:"",image:""}]}),children:"➕ Add Variation"})]})]}),r.jsxs("div",{className:"col-lg-4",children:[r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"⭐ Featured Image"}),r.jsxs("div",{className:"add-image-section mb-3",children:[r.jsx("label",{className:"form-label",children:"Upload Featured Image"}),r.jsx("input",{type:"file",className:"form-control",accept:"image/*",onChange:S=>tr(S,!0),disabled:pe}),pe&&r.jsx("small",{className:"text-warning d-block mt-2",children:"⏳ Uploading image..."}),r.jsx("small",{className:"text-muted mt-2 d-block",children:"Max size: 5MB | JPG, PNG, WebP"})]}),ye.length>0?r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsxs("div",{style:{position:"relative",borderRadius:8,overflow:"hidden",border:"2px solid #059669",cursor:"pointer"},onClick:()=>T(Le(ye[0])),children:[r.jsx("img",{src:Le(ye[0]),alt:"Featured",style:{width:"100%",height:200,objectFit:"cover"},onError:S=>S.target.src="https://via.placeholder.com/300x200?text=Image+Error"}),r.jsx("div",{style:{position:"absolute",top:6,left:6,background:"#059669",color:"#fff",padding:"2px 8px",borderRadius:20,fontSize:"0.65rem",fontWeight:"bold"},children:"⭐ FEATURED"}),r.jsx("div",{style:{position:"absolute",bottom:6,right:6,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"2px 8px",borderRadius:20,fontSize:"0.65rem"},children:"🔍 Click to zoom"})]}),r.jsxs("small",{className:"text-success d-block mt-2",children:["✓ Featured image set (",ye.length," total)"]})]}):r.jsxs("div",{className:"text-center text-muted py-3",style:{backgroundColor:"#1e293b",borderRadius:"8px"},children:[r.jsx("div",{style:{fontSize:"2rem"},children:"📷"}),r.jsx("small",{children:"No featured image yet"})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"🖼️ Images Gallery"}),r.jsxs("div",{className:"add-image-section mb-3",children:[r.jsx("label",{className:"form-label",children:"Add Gallery Images"}),r.jsx("input",{type:"file",className:"form-control",accept:"image/*",multiple:!0,onChange:S=>tr(S,!1),disabled:pe}),r.jsx("small",{className:"text-muted mt-2 d-block",children:"Upload multiple images"})]}),ye.length>1?r.jsx("div",{className:"image-preview-grid",children:ye.map((S,w)=>r.jsxs("div",{className:"image-preview-card",children:[w===0&&r.jsx("span",{className:"primary-badge",children:"PRIMARY"}),r.jsx("img",{src:Le(S),alt:`Gallery ${w+1}`,onError:F=>F.target.src="https://via.placeholder.com/150?text=Error"}),r.jsxs("div",{className:"image-preview-overlay",children:[r.jsx("button",{type:"button",className:"image-control-btn",onClick:()=>T(Le(S)),title:"View full",children:"🔍"}),w>0&&r.jsx("button",{type:"button",className:"image-control-btn",onClick:()=>Nt(w),title:"Move up",children:"⬆️"}),w<ye.length-1&&r.jsx("button",{type:"button",className:"image-control-btn",onClick:()=>De(w),title:"Move down",children:"⬇️"}),r.jsx("button",{type:"button",className:"image-control-btn delete",onClick:()=>Kr(w),title:"Remove",children:"🗑️"})]})]},w))}):r.jsxs("div",{className:"text-center text-muted py-3",style:{backgroundColor:"#1e293b",borderRadius:"8px",marginBottom:"1rem"},children:[r.jsx("div",{style:{fontSize:"1.5rem"},children:"🖼️"}),r.jsx("small",{children:"No gallery images yet"})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("h3",{className:"form-section-title",children:"🔍 SEO Optimization"}),r.jsxs("div",{className:"row g-3",children:[r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Meta Title"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., Best LED Lights - 10W Energy Efficient Bulbs",value:z.meta_title,onChange:S=>H({...z,meta_title:S.target.value}),maxLength:"255"}),r.jsx("small",{className:"text-muted mt-2 d-block",children:"ℹ️ Max 255 characters."})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Meta Description"}),r.jsx("textarea",{className:"form-control",placeholder:"e.g., High-quality LED bulbs...",value:z.meta_description,onChange:S=>H({...z,meta_description:S.target.value}),rows:"2",maxLength:"500"}),r.jsx("small",{className:"text-muted mt-2 d-block",children:"ℹ️ Max 500 characters."})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"Meta Keywords"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., LED bulbs, lights, energy efficient",value:z.meta_keywords,onChange:S=>H({...z,meta_keywords:S.target.value}),maxLength:"500"})]}),r.jsxs("div",{className:"col-12",children:[r.jsx("label",{className:"form-label",children:"SEO-Friendly URL"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., led-bulbs-10w",value:z.seo_url,onChange:S=>{let w=S.target.value.toLowerCase().trim();w=w.replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),H({...z,seo_url:w})}}),r.jsx("small",{className:"text-muted mt-2 d-block",children:"ℹ️ Use hyphens, no spaces. Auto-formatted to SEO-friendly URL."}),z.seo_url&&r.jsxs("small",{className:"text-info mt-1 d-block",children:["📝 Preview: ",r.jsxs("code",{style:{background:"rgba(6,182,212,0.15)",padding:"2px 6px",borderRadius:"3px"},children:["/product/",z.seo_url]})]})]})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{style:{color:"#94a3b8",fontSize:"0.9rem",display:"block",marginBottom:"0.75rem",fontWeight:"500"},children:"Filter by Category"}),r.jsx("div",{style:{backgroundColor:"#0f172a",border:"1px solid #334155",borderRadius:"8px",height:"120px",overflowY:"auto",padding:"10px",display:"flex",flexWrap:"wrap",gap:"8px",alignContent:"flex-start"},children:x.length>0?x.map(S=>r.jsx("button",{type:"button",onClick:()=>v(S.id.toString()),style:{padding:"8px 12px",backgroundColor:b===S.id.toString()?"#06b6d4":"#1e293b",color:b===S.id.toString()?"#000":"#fff",border:b===S.id.toString()?"2px solid #06b6d4":"1px solid #334155",borderRadius:"6px",fontSize:"0.85rem",cursor:"pointer",fontWeight:b===S.id.toString()?"bold":"normal",transition:"all 0.2s"},children:S.name},S.id)):r.jsx("small",{style:{color:"#64748b"},children:"No categories available"})})]}),r.jsxs("div",{className:"d-grid gap-2 mt-2",children:[r.jsx("button",{className:"btn-primary-custom",onClick:It,disabled:G,children:G?"⏳ Processing...":i==="edit"?"💾 Update Product":"➕ Add Product"}),r.jsx("button",{className:"btn-outline-custom",onClick:()=>d("list"),children:"❌ Cancel"})]})]})]})}),E&&r.jsx("div",{className:"modal-overlay",onClick:()=>ne(!1),children:r.jsxs("div",{className:"modal-content",onClick:S=>S.stopPropagation(),children:[r.jsxs("div",{className:"modal-header",children:[r.jsx("h2",{className:"modal-title",children:"➕ Create New Category"}),r.jsx("button",{className:"close-btn",onClick:()=>ne(!1),children:"✕"})]}),r.jsxs("div",{className:"form-section",children:[r.jsxs("div",{className:"mb-3",children:[r.jsx("label",{className:"form-label",children:"Category Name *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., LED Lights",value:ke.name,onChange:S=>{const w=S.target.value;K({...ke,name:w,slug:zr(w)})}})]}),r.jsxs("div",{className:"mb-3",children:[r.jsx("label",{className:"form-label",children:"Slug *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"led-lights",value:ke.slug,onChange:S=>K({...ke,slug:S.target.value})}),r.jsx("small",{className:"text-muted",children:"URL-friendly version of the name"})]}),r.jsxs("div",{className:"mb-3",children:[r.jsx("label",{className:"form-label",children:"Parent Category"}),r.jsxs("select",{className:"form-select",value:ke.parent_id||"",onChange:S=>K({...ke,parent_id:S.target.value||null}),children:[r.jsx("option",{value:"",children:"None (Main Category)"}),x.map(S=>r.jsx("option",{value:S.id,children:S.name},S.id))]})]}),r.jsxs("div",{className:"mb-3",children:[r.jsx("label",{className:"form-label",children:"Image URL"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"https://example.com/category.jpg",value:ke.image,onChange:S=>K({...ke,image:S.target.value})})]}),r.jsxs("div",{className:"mb-3",children:[r.jsx("label",{className:"form-label",children:"Color (CSS)"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",value:ke.color,onChange:S=>K({...ke,color:S.target.value})})]}),r.jsxs("div",{className:"mb-3",children:[r.jsx("label",{className:"form-label",children:"Description"}),r.jsx("textarea",{className:"form-control",rows:"3",placeholder:"Category description...",value:ke.description,onChange:S=>K({...ke,description:S.target.value})})]}),r.jsxs("div",{className:"d-grid gap-2",children:[r.jsx("button",{className:"btn-primary-custom",onClick:re,children:"✅ Create Category"}),r.jsx("button",{className:"btn-outline-custom",onClick:()=>ne(!1),children:"❌ Cancel"})]})]})]})})]})]})}function Df(){const[i,d]=g.useState([]),[s,c]=g.useState(!1),[p,u]=g.useState(null),[b,v]=g.useState(""),[f,h]=g.useState("All"),[x,k]=g.useState(null),[C,W]=g.useState(!1),[G,$]=g.useState(!1);g.useEffect(()=>{N()},[]);const N=async()=>{c(!0),u(null);try{console.log("Fetching orders from:",`${fe}/orders.php`);const L=await fetch(`${fe}/orders.php`);if(!L.ok)throw new Error(`HTTP ${L.status}`);const z=await L.json();console.log("Orders response:",z),z.success&&z.data?(console.log("Setting orders:",z.data.length),d(z.data)):u(z.message||"Failed to fetch orders")}catch(L){console.error("❌ Error fetching orders:",L.message),u("Failed to fetch orders: "+L.message)}finally{c(!1)}},P=async L=>{try{const z=await(await fetch(`${fe}/orders.php?id=${L}`)).json();z.success?(k(z.data),W(!0)):alert("Error: "+z.message)}catch(z){alert("Failed to fetch order details: "+z.message)}},E=async(L,z)=>{if(window.confirm(`Change order status to ${z}?`)){$(!0);try{const H=await(await fetch(`${fe}/orders.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:L,status:z})})).json();H.success?(alert("Order status updated successfully!"),N(),x&&x.id===L&&P(L)):alert("Error: "+H.message)}catch(H){alert("Failed to update status: "+H.message)}finally{$(!1)}}},ne=async L=>{if(window.confirm("Are you sure you want to delete this order?"))try{const z=await(await fetch(`${fe}/orders.php?id=${L}`,{method:"DELETE"})).json();z.success?(alert("Order deleted successfully!"),N(),W(!1)):alert("Error: "+z.message)}catch(z){alert("Failed to delete order: "+z.message)}},R=L=>({Pending:"#f59e0b",Processing:"#8b5cf6",Shipped:"#06b6d4",Delivered:"#10b981",Cancelled:"#ef4444"})[L]||"#94a3b8",T=L=>{const z=L?.toLowerCase().trim();return{pending:"📋",processing:"⚙️",shipped:"🚚",delivered:"✅",cancelled:"❌"}[z]||"📦"},Z=i.filter(L=>{const z=L.order_number?.toLowerCase().includes(b.toLowerCase())||L.customer_name?.toLowerCase().includes(b.toLowerCase())||L.customer_email?.toLowerCase().includes(b.toLowerCase()),H=f==="All"||L.status===f;return z&&H});return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --dark-bg: #0f172a;
          --dark-card: #1e293b;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        body {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
          min-height: 100vh;
          color: #fff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .order-container {
          padding: 2rem;
          max-width: 100%;
          width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .header-card {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: bold;
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .stats-row {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
          flex-wrap: wrap;
        }

        .stat-box {
          flex: 1;
          min-width: 150px;
          background: rgba(20, 30, 48, 0.6);
          border: 1px solid var(--border-glow);
          border-radius: 0.75rem;
          padding: 1rem;
          text-align: center;
          transition: all 0.3s;
        }

        .stat-box:hover {
          background: rgba(30, 41, 59, 0.8);
          border-color: var(--electric-cyan);
        }

        .stat-value {
          font-size: 1.8rem;
          font-weight: bold;
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-top: 0.25rem;
        }

        .controls-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .search-input, .form-select {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--border-glow);
          color: #fff;
          border-radius: 0.5rem;
          padding: 0.75rem 1rem;
        }

        .search-input:focus, .form-select:focus {
          background: rgba(15, 23, 42, 0.7);
          border-color: var(--electric-cyan);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.2);
          color: #fff;
          outline: none;
        }

        .form-select option {
          background: #1e293b;
          color: #fff;
        }

        .search-input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important;
          -webkit-text-fill-color: #fff !important;
        }

        .search-input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.7) inset !important;
          -webkit-text-fill-color: #fff !important;
        }

        .search-input::placeholder {
          color: #94a3b8;
        }

        .btn-outline-custom {
          background: transparent;
          border: 1px solid var(--electric-cyan);
          color: var(--electric-cyan);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          transition: all 0.3s;
          cursor: pointer;
        }

        .btn-outline-custom:hover {
          background: rgba(6, 182, 212, 0.1);
        }

        .orders-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          overflow-x: auto;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          background: transparent !important;
        }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          padding: 1rem !important;
          white-space: nowrap;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.5px;
        }

        .table tbody tr {
          border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important;
          transition: all 0.3s;
          background: rgba(20, 30, 48, 0.8) !important;
        }

        .table tbody tr:hover {
          background: rgba(30, 41, 59, 0.95) !important;
          box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2);
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .table tbody td {
          border: none !important;
          padding: 1rem !important;
          vertical-align: middle;
          color: #e2e8f0 !important;
          background: transparent !important;
        }

        .order-id {
          color: var(--electric-cyan);
          font-family: 'Courier New', monospace;
          font-weight: 600;
        }

        .customer-name {
          font-weight: 600;
          color: #fff;
        }

        .customer-email {
          color: #94a3b8;
          font-size: 0.85rem;
        }

        .status-badge {
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-size: 0.85rem;
          font-weight: 600;
          color: white;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.2);
          white-space: nowrap;
        }

        .status-badge.pending {
          background: #f59e0b !important;
        }

        .status-badge.processing {
          background: #8b5cf6 !important;
        }

        .status-badge.shipped {
          background: #06b6d4 !important;
        }

        .status-badge.delivered {
          background: #10b981 !important;
        }

        .status-badge.cancelled {
          background: #ef4444 !important;
        }

        .action-btn {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #06b6d4;
          padding: 0.5rem 0.75rem;
          border-radius: 0.4rem;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .action-btn:hover {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.6);
          color: #fff;
        }

        .action-btn.delete {
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.3);
        }

        .action-btn.delete:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.6);
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 9999;
          padding: 2rem;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 2rem;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .modal-title {
          color: var(--electric-cyan);
          font-size: 1.5rem;
          font-weight: bold;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: #94a3b8;
          font-size: 1.5rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .close-btn:hover {
          color: #ef4444;
          transform: rotate(90deg);
        }

        .detail-section {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--border-glow);
          border-radius: 0.5rem;
          padding: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .detail-title {
          color: var(--electric-cyan);
          font-weight: 600;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(6, 182, 212, 0.1);
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .detail-label {
          color: #94a3b8;
        }

        .detail-value {
          color: #fff;
          font-weight: 600;
        }

        .item-card {
          background: rgba(15, 23, 42, 0.3);
          border: 1px solid var(--border-glow);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 1rem;
          display: flex;
          gap: 1rem;
        }

        .item-image {
          width: 80px;
          height: 80px;
          border-radius: 0.5rem;
          object-fit: cover;
          border: 1px solid var(--border-glow);
        }

        .item-info {
          flex: 1;
        }

        .item-name {
          color: #fff;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .item-sku {
          color: #94a3b8;
          font-size: 0.85rem;
          font-family: 'Courier New', monospace;
        }

        .status-select {
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid var(--border-glow);
          color: #fff;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          cursor: pointer;
          font-weight: 600;
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: var(--electric-cyan);
          font-size: 1.2rem;
        }

        .error-message {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid #ef4444;
          color: #ef4444;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
        }
      `}),r.jsxs("div",{className:"order-container",children:[r.jsxs("div",{className:"header-card",children:[r.jsx("h1",{className:"page-title",children:"📦 Order Management"}),r.jsx("p",{className:"text-muted mb-0",children:"Manage all customer orders"}),r.jsxs("div",{className:"stats-row",children:[r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:i.length}),r.jsx("div",{className:"stat-label",children:"Total Orders"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:i.filter(L=>L.status==="Pending").length}),r.jsx("div",{className:"stat-label",children:"Pending"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:i.filter(L=>L.status==="Processing").length}),r.jsx("div",{className:"stat-label",children:"Processing"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsx("div",{className:"stat-value",children:i.filter(L=>L.status==="Delivered").length}),r.jsx("div",{className:"stat-label",children:"Delivered"})]}),r.jsxs("div",{className:"stat-box",children:[r.jsxs("div",{className:"stat-value",children:["₹",i.reduce((L,z)=>L+parseFloat(z.total_amount||0),0).toLocaleString()]}),r.jsx("div",{className:"stat-label",children:"Total Revenue"})]})]})]}),p&&r.jsxs("div",{className:"error-message",children:["⚠️ ",p]}),r.jsx("div",{className:"controls-card",children:r.jsxs("div",{className:"row g-3",children:[r.jsx("div",{className:"col-md-6",children:r.jsx("input",{type:"text",className:"search-input w-100",placeholder:"🔍 Search by Order ID, Customer Name or Email...",value:b,onChange:L=>v(L.target.value)})}),r.jsx("div",{className:"col-md-3",children:r.jsxs("select",{className:"form-select",value:f,onChange:L=>h(L.target.value),children:[r.jsx("option",{value:"All",children:"All Status"}),r.jsx("option",{value:"Pending",children:"Pending"}),r.jsx("option",{value:"Processing",children:"Processing"}),r.jsx("option",{value:"Shipped",children:"Shipped"}),r.jsx("option",{value:"Delivered",children:"Delivered"}),r.jsx("option",{value:"Cancelled",children:"Cancelled"})]})}),r.jsx("div",{className:"col-md-1",children:r.jsx("button",{className:"btn-outline-custom w-100",onClick:N,children:"🔄 Refresh"})}),r.jsx("div",{className:"col-md-2",children:r.jsx("button",{className:"btn-outline-custom w-100",onClick:()=>{if(Z.length===0){alert("No orders to download");return}ed(Z,"orders",["id","order_number","customer_name","customer_email","total_items","total_amount","payment_method","status","created_at"])},style:{color:"#10b981",borderColor:"#10b981"},children:"⬇️ Download"})})]})}),s?r.jsx("div",{className:"loading-spinner",children:"⏳ Loading orders..."}):r.jsxs("div",{className:"orders-table-card",children:[r.jsx("div",{className:"table-responsive",children:r.jsxs("table",{className:"table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Order ID"}),r.jsx("th",{children:"Customer"}),r.jsx("th",{children:"Items"}),r.jsx("th",{children:"Total"}),r.jsx("th",{children:"Payment"}),r.jsx("th",{children:"Date"}),r.jsx("th",{children:"Status"}),r.jsx("th",{children:"Actions"})]})}),r.jsx("tbody",{children:Z.map(L=>r.jsxs("tr",{children:[r.jsx("td",{children:r.jsx("span",{className:"order-id",children:L.order_number})}),r.jsxs("td",{children:[r.jsx("div",{className:"customer-name",children:L.customer_name}),r.jsx("div",{className:"customer-email",children:L.customer_email})]}),r.jsx("td",{children:r.jsxs("span",{className:"badge bg-secondary",children:[L.total_items," items"]})}),r.jsxs("td",{className:"fw-bold",style:{color:"#10b981"},children:["₹",parseFloat(L.total_amount).toLocaleString()]}),r.jsx("td",{children:r.jsx("span",{className:"badge bg-info",children:L.payment_method})}),r.jsx("td",{style:{color:"#94a3b8"},children:new Date(L.created_at).toLocaleDateString("en-IN")}),r.jsx("td",{children:r.jsxs("span",{className:`status-badge ${L.status?.toLowerCase()}`,children:[T(L.status)," ",L.status]})}),r.jsx("td",{children:r.jsxs("div",{className:"d-flex gap-2",children:[r.jsx("button",{className:"action-btn",onClick:()=>P(L.id),title:"View Details",children:"👁️ View"}),r.jsx("button",{className:"action-btn delete",onClick:()=>ne(L.id),title:"Delete",children:"🗑️"})]})})]},L.id))})]})}),Z.length===0&&r.jsxs("div",{className:"text-center py-5 text-muted",children:[r.jsx("div",{style:{fontSize:"3rem"},children:"📭"}),r.jsx("p",{className:"mt-3",children:"No orders found"})]})]}),C&&x&&r.jsx("div",{className:"modal-overlay",onClick:()=>W(!1),children:r.jsxs("div",{className:"modal-content",onClick:L=>L.stopPropagation(),children:[r.jsxs("div",{className:"modal-header",children:[r.jsxs("h2",{className:"modal-title",children:["Order Details - ",x.order_number]}),r.jsx("button",{className:"close-btn",onClick:()=>W(!1),children:"✕"})]}),r.jsxs("div",{className:"detail-section",children:[r.jsx("div",{className:"detail-title",children:"👤 Customer Information"}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Name:"}),r.jsx("span",{className:"detail-value",children:x.customer_name})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Email:"}),r.jsx("span",{className:"detail-value",children:x.customer_email})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Phone:"}),r.jsx("span",{className:"detail-value",children:x.customer_phone})]})]}),r.jsxs("div",{className:"detail-section",children:[r.jsx("div",{className:"detail-title",children:"📍 Shipping Address"}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Address:"}),r.jsx("span",{className:"detail-value",children:x.shipping_address})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"City:"}),r.jsx("span",{className:"detail-value",children:x.shipping_city})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"State:"}),r.jsx("span",{className:"detail-value",children:x.shipping_state})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Pincode:"}),r.jsx("span",{className:"detail-value",children:x.shipping_pincode})]})]}),r.jsxs("div",{className:"detail-section",children:[r.jsx("div",{className:"detail-title",children:"🛍️ Order Items"}),x.items&&x.items.map((L,z)=>r.jsxs("div",{className:"item-card",children:[r.jsx("img",{src:L.product_image||"https://via.placeholder.com/80",alt:L.product_name,className:"item-image",onError:H=>H.target.src="https://via.placeholder.com/80?text=No+Image"}),r.jsxs("div",{className:"item-info",children:[r.jsx("div",{className:"item-name",children:L.product_name}),r.jsxs("div",{className:"item-sku",children:["SKU: ",L.product_sku]}),r.jsxs("div",{className:"mt-2",children:[r.jsxs("span",{className:"badge bg-secondary me-2",children:["Qty: ",L.quantity]}),r.jsxs("span",{className:"badge bg-success",children:["₹",L.price," × ",L.quantity," = ₹",L.subtotal]})]})]})]},z))]}),r.jsxs("div",{className:"detail-section",children:[r.jsx("div",{className:"detail-title",children:"💳 Payment & Status"}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Payment Method:"}),r.jsx("span",{className:"detail-value",children:x.payment_method})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Payment Status:"}),r.jsx("span",{className:"detail-value",children:x.payment_status})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Total Amount:"}),r.jsxs("span",{className:"detail-value",style:{color:"#10b981",fontSize:"1.2rem"},children:["₹",parseFloat(x.total_amount).toLocaleString()]})]}),r.jsxs("div",{className:"detail-row",children:[r.jsx("span",{className:"detail-label",children:"Order Status:"}),r.jsxs("select",{className:"status-select",value:x.status,onChange:L=>E(x.id,L.target.value),disabled:G,style:{background:R(x.status)},children:[r.jsx("option",{value:"Pending",children:"Pending"}),r.jsx("option",{value:"Processing",children:"Processing"}),r.jsx("option",{value:"Shipped",children:"Shipped"}),r.jsx("option",{value:"Delivered",children:"Delivered"}),r.jsx("option",{value:"Cancelled",children:"Cancelled"})]})]})]}),x.notes&&r.jsxs("div",{className:"detail-section",children:[r.jsx("div",{className:"detail-title",children:"📝 Order Notes"}),r.jsx("p",{style:{color:"#94a3b8",margin:0},children:x.notes})]})]})})]})]})}function Wf(){const[i,d]=g.useState([]),[s,c]=g.useState(!1),[p,u]=g.useState(null),[b,v]=g.useState(""),[f,h]=g.useState("All"),[x,k]=g.useState(null),[C,W]=g.useState(!1),[G,$]=g.useState(!1),[N,P]=g.useState({name:"",email:"",password:"",phone:"",role:"customer",capabilities:[]}),[E,ne]=g.useState(!1);g.useEffect(()=>{R()},[]);const R=async()=>{c(!0),u(null);try{console.log("Fetching users from:",`${fe}/users.php`);const K=await fetch(`${fe}/users.php`);if(!K.ok)throw new Error(`HTTP ${K.status}`);const ye=await K.json();console.log("Users response:",ye),ye.success&&ye.data?(console.log("Setting users:",ye.data.length),d(ye.data)):u(ye.message||"Failed to fetch users")}catch(K){console.error("❌ Error fetching users:",K.message),u(K.message)}finally{c(!1)}},T=async K=>{const ye=await(await fetch(`${fe}/users.php?id=${K}`)).json();if(ye.success){const ve=ye.data;try{ve.capabilities=ve.capabilities?JSON.parse(ve.capabilities):[]}catch{ve.capabilities=ve.capabilities||[]}k(ve),W(!0)}},Z=async K=>{K.preventDefault(),ne(!0);const ye=await(await fetch(`${fe}/users.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)})).json();ye.success?(R(),$(!1),P({name:"",email:"",password:"",phone:"",role:"customer",capabilities:[]})):alert(ye.message),ne(!1)},L=async(K,ye)=>{confirm("Change role?")&&await z({id:K,role:ye})},z=async K=>{const ye=await(await fetch(`${fe}/users.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)})).json();ye.success?(R(),K.id&&T(K.id)):alert(ye.message||"Error updating user")},H=async(K,ye)=>{confirm("Save capabilities?")&&await z({id:K,capabilities:ye})},me=async K=>{confirm("Delete user?")&&(await(await fetch(`${fe}/users.php?id=${K}`,{method:"DELETE"})).json()).success&&(R(),W(!1))},_e=i.filter(K=>(K.name?.toLowerCase().includes(b.toLowerCase())||K.email?.toLowerCase().includes(b.toLowerCase())||K.phone?.includes(b))&&(f==="All"||K.role===f)),ke=["products","seo","pages","orders","users","settings"];return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        .user-container {
          padding: 2rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 2rem;
          margin: 0;
        }

        .add-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .search-box {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border-glow);
          color: #e2e8f0;
          padding: 0.75rem 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1.5rem;
          transition: all 0.2s;
        }

        .search-box:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .search-box::placeholder {
          color: #64748b;
        }

        .user-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          width: 100%;
          overflow-x: auto;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          background: transparent !important;
        }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          padding: 1rem !important;
          white-space: nowrap;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.5px;
        }

        .table tbody tr {
          border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important;
          transition: all 0.3s;
          background: rgba(20, 30, 48, 0.8) !important;
        }

        .table tbody tr:hover {
          background: rgba(30, 41, 59, 0.95) !important;
          box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2);
        }

        .table tbody td {
          border: none !important;
          padding: 1rem !important;
          vertical-align: middle;
          color: #e2e8f0 !important;
          background: transparent !important;
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .role-badge {
          display: inline-block;
          color: #fff;
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.85rem;
        }

        .role-admin {
          background: rgba(239, 68, 68, 0.2);
          color: #fca5a5;
          border: 1px solid rgba(239, 68, 68, 0.4);
        }

        .role-customer {
          background: rgba(59, 130, 246, 0.2);
          color: #93c5fd;
          border: 1px solid rgba(59, 130, 246, 0.4);
        }

        .role-vendor {
          background: rgba(16, 185, 129, 0.2);
          color: #86efac;
          border: 1px solid rgba(16, 185, 129, 0.4);
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .icon-btn {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #06b6d4;
          padding: 0.5rem 0.75rem;
          border-radius: 0.4rem;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          text-decoration: none;
        }

        .icon-btn:hover {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.6);
          color: #fff;
        }

        .icon-btn.danger {
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.3);
        }

        .icon-btn.danger:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.6);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid var(--border-glow);
          padding: 2rem;
          border-radius: 1rem;
          max-width: 600px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .modal-title {
          color: #e2e8f0;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          color: #cbd5e1;
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }

        .form-control-custom {
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #e2e8f0;
          padding: 0.75rem;
          border-radius: 0.5rem;
          font-family: inherit;
          transition: all 0.2s;
        }

        .form-control-custom:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .form-control-custom::placeholder {
          color: #64748b;
        }

        textarea.form-control-custom {
          color: #e2e8f0 !important;
        }

        select.form-control-custom {
          color: #e2e8f0 !important;
        }

        select.form-control-custom option {
          background: rgba(30, 41, 59, 0.95);
          color: #e2e8f0;
        }

        .form-control-custom::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .form-control-custom::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .btn-group {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn {
          flex: 1;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .btn-secondary {
          background: rgba(30, 41, 59, 0.8);
          color: #cbd5e1;
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .btn-secondary:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: rgba(6, 182, 212, 0.6);
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: var(--electric-cyan);
          font-size: 1.2rem;
        }

        .error-alert {
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #fca5a5;
          padding: 1rem;
          border-radius: 0.5rem;
          margin-bottom: 1rem;
        }

        .user-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .user-name {
          font-weight: 600;
          color: #e2e8f0;
        }

        .user-id {
          font-size: 0.85rem;
          color: #06b6d4;
          font-family: 'Courier New', monospace;
        }

        @media (max-width: 768px) {
          .user-container {
            padding: 1rem;
          }

          .table {
            font-size: 0.85rem;
          }

          .action-buttons {
            flex-wrap: wrap;
          }
        }
      `}),r.jsxs("div",{className:"user-container",children:[r.jsxs("div",{className:"top-navbar",children:[r.jsx("div",{children:r.jsx("h1",{className:"page-title",children:"👥 User Management"})}),r.jsx("button",{className:"add-btn",onClick:()=>$(!0),children:"➕ Add New User"})]}),p&&r.jsxs("div",{className:"error-alert",children:["⚠️ ",p]}),r.jsxs("div",{style:{display:"flex",gap:"1rem",marginBottom:"1.5rem"},children:[r.jsx("input",{className:"search-box",type:"text",placeholder:"🔍 Search by name, email, or phone...",value:b,onChange:K=>v(K.target.value),style:{flex:1}}),r.jsx("button",{className:"add-btn",onClick:()=>{if(_e.length===0){alert("No users to download");return}ed(_e,"users",["id","name","email","phone","role","created_at"])},style:{background:"#10b981",border:"none",whiteSpace:"nowrap"},children:"⬇️ Download"})]}),r.jsx("div",{className:"user-table-card",children:r.jsx("div",{className:"table-responsive",children:r.jsxs("table",{className:"table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{style:{width:"60px"},children:"ID"}),r.jsx("th",{style:{width:"150px"},children:"Name"}),r.jsx("th",{style:{width:"200px"},children:"Email"}),r.jsx("th",{style:{width:"120px"},children:"Phone"}),r.jsx("th",{style:{width:"100px"},children:"Role"}),r.jsx("th",{style:{width:"120px"},children:"Actions"})]})}),r.jsx("tbody",{children:s?r.jsx("tr",{children:r.jsx("td",{colSpan:"6",className:"loading-spinner",children:"⏳ Loading users..."})}):_e.length>0?_e.map(K=>r.jsxs("tr",{children:[r.jsx("td",{children:r.jsxs("span",{className:"user-id",children:["#",K.id]})}),r.jsx("td",{children:r.jsx("div",{className:"user-info",children:r.jsx("span",{className:"user-name",children:K.name})})}),r.jsx("td",{children:K.email}),r.jsx("td",{children:K.phone||"-"}),r.jsx("td",{children:r.jsx("span",{className:`role-badge role-${K.role.toLowerCase()}`,children:K.role.charAt(0).toUpperCase()+K.role.slice(1)})}),r.jsx("td",{children:r.jsxs("div",{className:"action-buttons",children:[r.jsx("button",{className:"icon-btn",onClick:()=>T(K.id),title:"View Details",children:"👁️ View"}),r.jsx("button",{className:"icon-btn danger",onClick:()=>me(K.id),title:"Delete User",children:"🗑️"})]})})]},K.id)):r.jsx("tr",{children:r.jsx("td",{colSpan:"6",style:{textAlign:"center",padding:"2rem",color:"#94a3b8"},children:"No users found"})})})]})})}),C&&x&&r.jsx("div",{className:"modal-overlay",onClick:()=>W(!1),children:r.jsxs("div",{className:"modal-content",onClick:K=>K.stopPropagation(),children:[r.jsx("h2",{className:"modal-title",children:"👤 User Details"}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Name"}),r.jsx("input",{type:"text",className:"form-control-custom",value:x.name,readOnly:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Email"}),r.jsx("input",{type:"email",className:"form-control-custom",value:x.email,readOnly:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Phone"}),r.jsx("input",{type:"text",className:"form-control-custom",value:x.phone||"-",readOnly:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Role *"}),r.jsxs("select",{className:"form-control-custom",value:x.role,onChange:K=>L(x.id,K.target.value),children:[r.jsx("option",{value:"customer",children:"Customer"}),r.jsx("option",{value:"admin",children:"Admin"}),r.jsx("option",{value:"vendor",children:"Vendor"})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Capabilities"}),r.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:ke.map(K=>r.jsxs("label",{style:{display:"flex",gap:6,alignItems:"center"},children:[r.jsx("input",{type:"checkbox",checked:(N.capabilities||[]).includes(K),onChange:ye=>{const ve=[...N.capabilities||[]];if(ye.target.checked)ve.includes(K)||ve.push(K);else{const U=ve.indexOf(K);U!==-1&&ve.splice(U,1)}P({...N,capabilities:ve})}}),r.jsx("span",{style:{textTransform:"capitalize"},children:K})]},K))})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Capabilities"}),r.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:ke.map(K=>r.jsxs("label",{style:{display:"flex",gap:6,alignItems:"center"},children:[r.jsx("input",{type:"checkbox",checked:(x.capabilities||[]).includes(K),onChange:ye=>{const ve=[...x.capabilities||[]];if(ye.target.checked)ve.includes(K)||ve.push(K);else{const U=ve.indexOf(K);U!==-1&&ve.splice(U,1)}k({...x,capabilities:ve})}}),r.jsx("span",{style:{textTransform:"capitalize"},children:K})]},K))}),r.jsx("div",{style:{marginTop:10},children:r.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>H(x.id,x.capabilities),children:"Save Capabilities"})})]}),r.jsx("div",{className:"btn-group",children:r.jsx("button",{className:"btn btn-secondary",onClick:()=>W(!1),children:"✖️ Close"})})]})}),G&&r.jsx("div",{className:"modal-overlay",onClick:()=>$(!1),children:r.jsxs("div",{className:"modal-content",onClick:K=>K.stopPropagation(),children:[r.jsx("h2",{className:"modal-title",children:"➕ Add New User"}),r.jsxs("form",{onSubmit:Z,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Name *"}),r.jsx("input",{type:"text",className:"form-control-custom",value:N.name,onChange:K=>P({...N,name:K.target.value}),placeholder:"Full name",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Email *"}),r.jsx("input",{type:"email",className:"form-control-custom",value:N.email,onChange:K=>P({...N,email:K.target.value}),placeholder:"user@example.com",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Password *"}),r.jsx("input",{type:"password",className:"form-control-custom",value:N.password,onChange:K=>P({...N,password:K.target.value}),placeholder:"••••••••",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Phone"}),r.jsx("input",{type:"tel",className:"form-control-custom",value:N.phone,onChange:K=>P({...N,phone:K.target.value}),placeholder:"+1 (555) 000-0000"})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Role *"}),r.jsxs("select",{className:"form-control-custom",value:N.role,onChange:K=>P({...N,role:K.target.value}),children:[r.jsx("option",{value:"customer",children:"Customer"}),r.jsx("option",{value:"admin",children:"Admin"}),r.jsx("option",{value:"vendor",children:"Vendor"})]})]}),r.jsxs("div",{className:"btn-group",children:[r.jsx("button",{type:"submit",className:"btn btn-primary",disabled:E,children:E?"⏳ Creating...":"✅ Create User"}),r.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>$(!1),disabled:E,children:"✖️ Cancel"})]})]})]})})]})]})}const $f=()=>{const[i,d]=g.useState([]),[s,c]=g.useState(!0),[p,u]=g.useState(!1),[b,v]=g.useState(!1),[f,h]=g.useState(!1),[x,k]=g.useState(""),[C,W]=g.useState(!1),[G,$]=g.useState(null),[N,P]=g.useState(""),[E,ne]=g.useState(""),[R,T]=g.useState(!1),[Z,L]=g.useState(null),[z,H]=g.useState({id:"",name:"",slug:"",image_url:"",description:"",parent_id:null});g.useEffect(()=>{me()},[]);const me=async()=>{c(!0);try{console.log("Fetching admin categories from:",`${fe}/categories.php?subcategories=true`);const X=await fetch(`${fe}/categories.php?subcategories=true`);if(!X.ok)throw new Error(`HTTP ${X.status}`);const j=await X.json();console.log("Admin Categories response:",j),j.success&&j.data&&(console.log("Setting admin categories:",j.data.length),d(j.data))}catch(X){console.error("❌ Error fetching admin categories:",X)}finally{c(!1)}},_e=async X=>{const j=X.target.files[0];if(j){if(!["image/jpeg","image/jpg","image/png","image/gif","image/webp","image/avif"].includes(j.type)){alert("Please select a valid image file (JPG, PNG, GIF, WebP, or AVIF)");return}if(j.size>5*1024*1024){alert("File size must be less than 5MB");return}h(!0);try{const O=new FormData;O.append("image",j),O.append("folder","categories"),console.log("Uploading image to:",`${fe}/upload-category.php`);const re=await(await fetch(`${fe}/upload-category.php`,{method:"POST",body:O})).json();if(console.log("Upload response:",re),re.success){const le=re.path||re.url;console.log("Setting image_url to:",le),H(te=>({...te,image_url:le})),k(Le(le)),alert("✅ Image uploaded successfully!")}else alert("❌ Error uploading image: "+re.message)}catch(O){console.error("Error uploading image:",O),alert("❌ Failed to upload image: "+O.message)}finally{h(!1)}}},ke=async X=>{X.preventDefault(),console.log("Submitting category:",z);try{const j=b?"PUT":"POST",O={...z,id:z.id,image_url:z.image_url||null,parent_id:z.parent_id||null};console.log("Payload:",O);const re=await(await fetch(`${fe}/categories.php`,{method:j,headers:{"Content-Type":"application/json"},body:JSON.stringify(O)})).json();console.log("Server response:",re),re.success?(alert(b?"✅ Category updated!":"✅ Category created!"),me(),u(!1),ve()):alert("❌ Error: "+re.message)}catch(j){console.error("Error:",j),alert("❌ Failed to save category: "+j.message)}},K=X=>{console.log("Editing category:",X),v(!0),H({...X,parent_id:X.parent_id?X.parent_id:null}),k(Le(X.image_url||X.image||"")),u(!0)},ye=async X=>{if(window.confirm("Are you sure you want to delete this category?"))try{const j=await(await fetch(`${fe}/categories.php?id=${X}`,{method:"DELETE"})).json();j.success?(alert("Category deleted!"),me()):alert("Error: "+j.message)}catch(j){console.error("Error deleting category:",j),alert("Failed to delete category")}},ve=()=>{H({id:"",name:"",slug:"",image_url:"",description:"",parent_id:null}),k("")},U=()=>{v(!1),ve(),u(!0)},ce=X=>{$(X),W(!0),P(""),ne("")},pe=async X=>{if(X.preventDefault(),!N.trim()){alert("Please enter a subcategory name");return}T(!0);try{const j=await(await fetch(`${fe}/subcategories.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category_id:G.id,name:N,description:E})})).json();j.success?(alert("Subcategory created!"),me(),W(!1),P(""),ne("")):alert("Error: "+j.message)}catch(j){console.error("Error creating subcategory:",j),alert("Failed to create subcategory")}finally{T(!1)}},Q=async(X,j)=>{if(window.confirm("Delete this subcategory?"))try{const O=await(await fetch(`${fe}/subcategories.php?id=${X}`,{method:"DELETE"})).json();O.success?(alert("Subcategory deleted!"),me()):alert("Error: "+O.message)}catch(O){console.error("Error deleting subcategory:",O),alert("Failed to delete subcategory")}};return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        .admin-container {
          padding: 2rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 2rem;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .add-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .category-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          width: 100%;
          overflow-x: auto;
        }

        .table {
          color: #fff;
          margin-bottom: 0;
          background: transparent !important;
        }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          padding: 1rem !important;
          white-space: nowrap;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.5px;
        }

        .table tbody tr {
          border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important;
          transition: all 0.3s;
          background: rgba(20, 30, 48, 0.8) !important;
        }

        .table tbody tr:hover {
          background: rgba(30, 41, 59, 0.95) !important;
          box-shadow: inset 0 0 15px rgba(6, 182, 212, 0.2);
        }

        .table tbody td {
          border: none !important;
          padding: 1rem !important;
          vertical-align: middle;
          color: #e2e8f0 !important;
          background: transparent !important;
        }

        .table tbody tr:nth-child(even) {
          background: rgba(15, 23, 42, 0.6) !important;
        }

        .table tbody tr:nth-child(even):hover {
          background: rgba(30, 41, 59, 0.95) !important;
        }

        .category-img {
          width: 50px;
          height: 50px;
          border-radius: 0.5rem;
          object-fit: cover;
          border: 2px solid rgba(6, 182, 212, 0.3);
        }

        .category-info {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .category-name {
          font-weight: 600;
          color: #e2e8f0;
        }

        .category-slug {
          font-size: 0.85rem;
          color: #06b6d4;
          font-family: 'Courier New', monospace;
        }

        .badge-count {
          display: inline-block;
          background: rgba(6, 182, 212, 0.2);
          border: 1px solid rgba(6, 182, 212, 0.4);
          color: #06b6d4;
          padding: 0.35rem 0.75rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .action-buttons {
          display: flex;
          gap: 0.5rem;
        }

        .icon-btn {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #06b6d4;
          padding: 0.5rem 0.75rem;
          border-radius: 0.4rem;
          cursor: pointer;
          transition: all 0.2s;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          text-decoration: none;
        }

        .icon-btn:hover {
          background: rgba(6, 182, 212, 0.2);
          border-color: rgba(6, 182, 212, 0.6);
          color: #fff;
        }

        .icon-btn.danger {
          color: #ef4444;
          border-color: rgba(239, 68, 68, 0.3);
        }

        .icon-btn.danger:hover {
          background: rgba(239, 68, 68, 0.2);
          border-color: rgba(239, 68, 68, 0.6);
        }

        .subcategory-row {
          display: none;
        }

        .subcategory-row.show {
          display: table-row;
        }

        .subcategory-content {
          padding: 1.5rem !important;
          background: rgba(15, 23, 42, 0.9) !important;
          border-left: 4px solid var(--electric-cyan);
        }

        .subcategory-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 0.5rem;
        }

        .subcategory-table thead {
          background: rgba(30, 41, 59, 0.8);
        }

        .subcategory-table th {
          color: #06b6d4;
          font-weight: 600;
          padding: 0.75rem;
          border-bottom: 1px solid rgba(6, 182, 212, 0.3);
          font-size: 0.85rem;
          text-align: left;
        }

        .subcategory-table td {
          padding: 0.75rem;
          border-bottom: 1px solid rgba(6, 182, 212, 0.1);
          color: #cbd5e1;
        }

        .subcategory-table tbody tr:hover {
          background: rgba(30, 41, 59, 0.5);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid var(--border-glow);
          padding: 2rem;
          border-radius: 1rem;
          max-width: 600px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .modal-title {
          color: #e2e8f0;
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          color: #cbd5e1;
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }

        .form-control {
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #e2e8f0;
          padding: 0.75rem;
          border-radius: 0.5rem;
          font-family: inherit;
          transition: all 0.2s;
        }

        .form-control:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .form-control::-webkit-input-placeholder {
          color: #64748b;
        }

        .form-control::placeholder {
          color: #64748b;
        }

        .form-control::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset;
          -webkit-text-fill-color: #e2e8f0;
        }

        .form-control::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset;
          -webkit-text-fill-color: #e2e8f0;
        }

        textarea.form-control {
          color: #e2e8f0 !important;
        }

        select.form-control {
          color: #e2e8f0 !important;
        }

        select.form-control option {
          background: rgba(30, 41, 59, 0.95);
          color: #e2e8f0;
        }

        .btn-group {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn {
          flex: 1;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .btn-secondary {
          background: rgba(30, 41, 59, 0.8);
          color: #cbd5e1;
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .btn-secondary:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: rgba(6, 182, 212, 0.6);
        }

        .loading-spinner {
          text-align: center;
          padding: 3rem;
          color: var(--electric-cyan);
          font-size: 1.2rem;
        }

        .expand-btn {
          background: none;
          border: none;
          color: #06b6d4;
          cursor: pointer;
          font-size: 1.2rem;
          padding: 0;
          transition: transform 0.3s;
        }

        .expand-btn.active {
          transform: rotate(180deg);
        }

        @media (max-width: 768px) {
          .admin-container {
            padding: 1rem;
          }

          .table {
            font-size: 0.85rem;
          }

          .category-img {
            width: 40px;
            height: 40px;
          }

          .action-buttons {
            flex-wrap: wrap;
          }
        }
      `}),r.jsxs("div",{className:"admin-container",children:[r.jsxs("div",{className:"top-navbar",children:[r.jsx("div",{children:r.jsx("h1",{className:"page-title",children:"📁 Category Management"})}),r.jsx("button",{className:"add-btn",onClick:U,children:"➕ Add New Category"})]}),s?r.jsx("div",{className:"loading-spinner",children:"⏳ Loading categories..."}):r.jsx("div",{className:"category-table-card",children:r.jsx("div",{className:"table-responsive",children:r.jsxs("table",{className:"table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{style:{width:"30px"}}),r.jsx("th",{style:{width:"80px"},children:"Image"}),r.jsx("th",{style:{width:"200px"},children:"Category Name"}),r.jsx("th",{style:{width:"150px"},children:"Slug"}),r.jsx("th",{style:{width:"100px"},children:"Products"}),r.jsx("th",{style:{width:"120px"},children:"Subcategories"}),r.jsx("th",{style:{width:"150px"},children:"Actions"})]})}),r.jsx("tbody",{children:i.map(X=>r.jsxs(ht.Fragment,{children:[r.jsxs("tr",{children:[r.jsx("td",{children:r.jsx("button",{className:`expand-btn ${Z===X.id?"active":""}`,onClick:()=>L(Z===X.id?null:X.id),title:Z===X.id?"Collapse":"Expand",children:"▼"})}),r.jsx("td",{children:X.image_url||X.image?r.jsx("img",{src:Le(X.image_url||X.image),alt:X.name,className:"category-img"}):r.jsx("div",{className:"category-img",style:{background:"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"},children:"No Image"})}),r.jsx("td",{children:r.jsxs("div",{className:"category-info",children:[r.jsx("span",{className:"category-name",children:X.name}),X.description&&r.jsx("small",{style:{color:"#94a3b8"},children:X.description})]})}),r.jsx("td",{children:r.jsx("code",{className:"category-slug",children:X.slug})}),r.jsx("td",{children:r.jsx("span",{className:"badge-count",children:X.product_count||0})}),r.jsx("td",{children:r.jsx("span",{className:"badge-count",children:X.subcategories?.length||0})}),r.jsx("td",{children:r.jsxs("div",{className:"action-buttons",children:[r.jsx("button",{className:"icon-btn",onClick:()=>K(X),title:"Edit",children:"✏️ Edit"}),r.jsx("button",{className:"icon-btn",onClick:()=>ce(X),title:"Add Subcategory",style:{color:"#06b6d4"},children:"➕ Subcategory"}),r.jsx("button",{className:"icon-btn danger",onClick:()=>ye(X.id),title:"Delete",children:"🗑️"})]})})]}),Z===X.id&&X.subcategories&&X.subcategories.length>0&&r.jsx("tr",{className:"subcategory-row show",children:r.jsx("td",{colSpan:"7",children:r.jsxs("div",{className:"subcategory-content",children:[r.jsx("h6",{style:{marginBottom:"1rem",color:"#06b6d4",fontWeight:"600"},children:"Subcategories"}),r.jsxs("table",{className:"subcategory-table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Name"}),r.jsx("th",{style:{width:"100px"},children:"Products"}),r.jsx("th",{style:{width:"120px"},children:"Slug"}),r.jsx("th",{style:{width:"80px"},children:"Actions"})]})}),r.jsx("tbody",{children:X.subcategories.map(j=>r.jsxs("tr",{children:[r.jsx("td",{children:j.name}),r.jsx("td",{children:r.jsx("span",{className:"badge-count",children:j.product_count||0})}),r.jsx("td",{children:r.jsx("code",{style:{color:"#06b6d4",fontSize:"0.8rem"},children:j.slug})}),r.jsx("td",{children:r.jsx("button",{className:"icon-btn danger",onClick:()=>Q(j.id,X.id),title:"Delete",style:{padding:"0.4rem 0.6rem",fontSize:"0.85rem"},children:"🗑️"})})]},j.id))})]})]})})})]},X.id))})]})})}),p&&r.jsx("div",{className:"modal-overlay",onClick:()=>!b&&u(!1),children:r.jsxs("div",{className:"modal-content",onClick:X=>X.stopPropagation(),children:[r.jsx("h2",{className:"modal-title",children:b?"✏️ Edit Category":"➕ Add New Category"}),r.jsxs("form",{onSubmit:ke,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Category Name *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., Lighting",value:z.name,onChange:X=>H({...z,name:X.target.value}),required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Slug *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., lighting",value:z.slug,onChange:X=>H({...z,slug:X.target.value}),required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Parent Category"}),r.jsxs("select",{className:"form-control",value:z.parent_id||"",onChange:X=>H({...z,parent_id:X.target.value?parseInt(X.target.value,10):null}),children:[r.jsx("option",{value:"",children:"No parent (top-level category)"}),i.filter(X=>X.id!==z.id).map(X=>r.jsx("option",{value:X.id,children:X.name},X.id))]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Description"}),r.jsx("textarea",{className:"form-control",rows:"3",placeholder:"Category description...",value:z.description,onChange:X=>H({...z,description:X.target.value})})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Category Image"}),r.jsx("input",{type:"file",className:"form-control",accept:"image/*",onChange:_e,disabled:f}),x&&r.jsxs("div",{style:{marginTop:"1rem"},children:[r.jsx("img",{src:x,alt:"Preview",style:{maxWidth:"200px",borderRadius:"0.5rem",display:"block"},onError:X=>{console.error("Image failed to load:",x)}}),r.jsxs("small",{style:{color:"#64748b",marginTop:"0.5rem",display:"block"},children:["Current image: ",x]})]})]}),r.jsxs("div",{className:"btn-group",children:[r.jsx("button",{type:"submit",className:"btn btn-primary",children:b?"✅ Update Category":"✅ Create Category"}),r.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>{u(!1),ve()},children:"✖️ Cancel"})]})]})]})}),C&&G&&r.jsx("div",{className:"modal-overlay",onClick:()=>W(!1),children:r.jsxs("div",{className:"modal-content",onClick:X=>X.stopPropagation(),children:[r.jsxs("h2",{className:"modal-title",children:['➕ Add Subcategory to "',G.name,'"']}),r.jsxs("form",{onSubmit:pe,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Subcategory Name *"}),r.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., LED Bulbs",value:N,onChange:X=>P(X.target.value),required:!0,autoFocus:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Description"}),r.jsx("textarea",{className:"form-control",rows:"3",placeholder:"Subcategory description...",value:E,onChange:X=>ne(X.target.value)})]}),r.jsxs("div",{className:"btn-group",children:[r.jsx("button",{type:"submit",className:"btn btn-primary",disabled:R,children:R?"⏳ Creating...":"✅ Create Subcategory"}),r.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>W(!1),disabled:R,children:"✖️ Cancel"})]})]})]})})]})]})};function Mf(){const[i,d]=g.useState([]),[s,c]=g.useState(!1),[p,u]=g.useState(!1),[b,v]=g.useState(null),[f,h]=g.useState({code:"",discount_type:"percentage",discount_value:"",max_use:"",min_order_amount:"",valid_from:"",valid_until:"",is_active:1});g.useEffect(()=>{x()},[]);const x=async()=>{c(!0);try{const N=await(await fetch(`${fe}/coupons.php`)).json();N.success&&d(N.data||[])}catch(N){console.error("Error fetching coupons:",N)}finally{c(!1)}},k=N=>{const{name:P,value:E,type:ne,checked:R}=N.target;h(T=>({...T,[P]:ne==="checkbox"?R?1:0:E}))},C=async N=>{N.preventDefault();try{const P=b?`${fe}/coupons.php`:`${fe}/coupons.php`,E=await(await fetch(P,{method:b?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b?{...f,id:b}:f)})).json();E.success?(alert(b?"Coupon updated successfully!":"Coupon created successfully!"),x(),G()):alert("Error: "+E.message)}catch(P){alert("Error saving coupon: "+P.message)}},W=async N=>{if(confirm("Are you sure you want to delete this coupon?"))try{(await(await fetch(`${fe}/coupons.php?id=${N}`,{method:"DELETE"})).json()).success&&(alert("Coupon deleted successfully!"),x())}catch(P){alert("Error deleting coupon: "+P.message)}},G=()=>{h({code:"",discount_type:"percentage",discount_value:"",max_use:"",min_order_amount:"",valid_from:"",valid_until:"",is_active:1}),v(null),u(!1)},$=N=>{h(N),v(N.id),u(!0)};return r.jsxs("div",{style:{padding:"2rem",minHeight:"100vh",backgroundColor:"#0f172a",color:"#fff",width:"100%",boxSizing:"border-box"},children:[r.jsx("style",{children:`
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], input[type="date"], textarea, select {
          color: #fff !important;
          background-color: rgba(15, 23, 42, 0.95) !important;
        }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, input[type="date"]::placeholder, textarea::placeholder {
          color: #94a3b8 !important;
        }
        input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        select option {
          background: rgba(30, 41, 59, 0.95);
          color: #fff;
        }
      `}),r.jsx("h1",{style:{fontSize:"2rem",marginBottom:"2rem"},children:"Coupon Management"}),r.jsx("button",{onClick:()=>u(!p),style:{padding:"10px 20px",backgroundColor:"#06b6d4",color:"#fff",border:"none",borderRadius:"8px",cursor:"pointer",marginBottom:"2rem",fontSize:"1rem"},children:p?"Close Form":"+ Add New Coupon"}),p&&r.jsxs("form",{onSubmit:C,style:{backgroundColor:"#1e293b",padding:"2rem",borderRadius:"12px",marginBottom:"2rem",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[r.jsxs("div",{children:[r.jsx("label",{children:"Coupon Code *"}),r.jsx("input",{type:"text",name:"code",value:f.code,onChange:k,placeholder:"e.g., SAVE50",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),r.jsxs("div",{children:[r.jsx("label",{children:"Discount Type *"}),r.jsxs("select",{name:"discount_type",value:f.discount_type,onChange:k,style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},children:[r.jsx("option",{value:"percentage",children:"Percentage (%)"}),r.jsx("option",{value:"fixed",children:"Fixed Amount (₹)"})]})]})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[r.jsxs("div",{children:[r.jsx("label",{children:"Discount Value *"}),r.jsx("input",{type:"number",name:"discount_value",value:f.discount_value,onChange:k,placeholder:"e.g., 50",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),r.jsxs("div",{children:[r.jsx("label",{children:"Max Usage Limit"}),r.jsx("input",{type:"number",name:"max_use",value:f.max_use,onChange:k,placeholder:"e.g., 100",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[r.jsxs("div",{children:[r.jsx("label",{children:"Minimum Order Amount (₹)"}),r.jsx("input",{type:"number",name:"min_order_amount",value:f.min_order_amount,onChange:k,placeholder:"e.g., 500",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]}),r.jsxs("div",{children:[r.jsx("label",{children:"Valid From"}),r.jsx("input",{type:"datetime-local",name:"valid_from",value:f.valid_from,onChange:k,style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[r.jsxs("div",{children:[r.jsx("label",{children:"Valid Until"}),r.jsx("input",{type:"datetime-local",name:"valid_until",value:f.valid_until,onChange:k,style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",marginTop:"1.5rem"},children:[r.jsx("input",{type:"checkbox",name:"is_active",checked:f.is_active,onChange:k,id:"is_active",style:{marginRight:"10px",cursor:"pointer"}}),r.jsx("label",{htmlFor:"is_active",style:{cursor:"pointer"},children:"Active"})]})]}),r.jsxs("div",{style:{display:"flex",gap:"1rem"},children:[r.jsx("button",{type:"submit",style:{padding:"10px 20px",backgroundColor:"#10b981",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer",fontSize:"1rem"},children:b?"Update Coupon":"Create Coupon"}),r.jsx("button",{type:"button",onClick:G,style:{padding:"10px 20px",backgroundColor:"#6b7280",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer",fontSize:"1rem"},children:"Cancel"})]})]}),s?r.jsx("p",{children:"Loading coupons..."}):r.jsxs("div",{style:{overflowX:"auto",backgroundColor:"#1e293b",borderRadius:"12px",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[r.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[r.jsx("thead",{children:r.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Code"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Type"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Value"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Status"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Actions"})]})}),r.jsx("tbody",{children:i.map(N=>r.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[r.jsx("td",{style:{padding:"1rem"},children:r.jsx("strong",{children:N.code})}),r.jsx("td",{style:{padding:"1rem"},children:N.discount_type==="percentage"?"%":"₹"}),r.jsx("td",{style:{padding:"1rem"},children:N.discount_value}),r.jsx("td",{style:{padding:"1rem"},children:r.jsx("span",{style:{padding:"4px 8px",borderRadius:"4px",backgroundColor:N.is_active?"#10b981":"#6b7280",fontSize:"0.75rem"},children:N.is_active?"Active":"Inactive"})}),r.jsxs("td",{style:{padding:"1rem"},children:[r.jsx("button",{onClick:()=>$(N),style:{marginRight:"8px",padding:"6px 12px",backgroundColor:"#3b82f6",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"Edit"}),r.jsx("button",{onClick:()=>W(N.id),style:{padding:"6px 12px",backgroundColor:"#ef4444",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"Delete"})]})]},N.id))})]}),i.length===0&&r.jsx("p",{style:{padding:"2rem",textAlign:"center"},children:"No coupons found"})]})]})}function Bf(){const[i,d]=g.useState([]),[s,c]=g.useState(!1),[p,u]=g.useState(!1),[b,v]=g.useState(null),[f,h]=g.useState({name:"",states:"",flat_rate:"",free_shipping_threshold:"",is_active:1,display_order:0});g.useEffect(()=>{x()},[]);const x=async()=>{c(!0);try{const N=await(await fetch(`${fe}/shipping.php`)).json();N.success&&d(N.data||[])}catch(N){console.error("Error fetching shipping zones:",N)}finally{c(!1)}},k=N=>{const{name:P,value:E,type:ne,checked:R}=N.target;h(T=>({...T,[P]:ne==="checkbox"?R?1:0:E}))},C=async N=>{N.preventDefault();try{const P={...f,states:f.states.split(",").map(ne=>ne.trim())},E=await(await fetch(`${fe}/shipping.php`,{method:b?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b?{...P,id:b}:P)})).json();E.success?(alert(b?"Zone updated!":"Zone created!"),x(),G()):alert("Error: "+E.message)}catch(P){alert("Error: "+P.message)}},W=async N=>{if(confirm("Delete this shipping zone?"))try{(await(await fetch(`${fe}/shipping.php?id=${N}`,{method:"DELETE"})).json()).success&&(alert("Zone deleted!"),x())}catch(P){alert("Error: "+P.message)}},G=()=>{h({name:"",states:"",flat_rate:"",free_shipping_threshold:"",is_active:1,display_order:0}),v(null),u(!1)},$=N=>{h({...N,states:Array.isArray(N.states)?N.states.join(", "):N.states}),v(N.id),u(!0)};return r.jsxs("div",{style:{padding:"2rem",minHeight:"100vh",backgroundColor:"#0f172a",color:"#fff",width:"100%",boxSizing:"border-box"},children:[r.jsx("style",{children:`
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], input[type="date"], textarea, select {
          color: #fff !important;
          background-color: rgba(15, 23, 42, 0.95) !important;
        }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, input[type="date"]::placeholder, textarea::placeholder {
          color: #94a3b8 !important;
        }
        input::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        input::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #fff !important;
        }
        select option {
          background: rgba(30, 41, 59, 0.95);
          color: #fff;
        }
      `}),r.jsx("h1",{style:{fontSize:"2rem",marginBottom:"2rem"},children:"Shipping Zones"}),r.jsx("button",{onClick:()=>u(!p),style:{padding:"10px 20px",backgroundColor:"#06b6d4",color:"#fff",border:"none",borderRadius:"8px",cursor:"pointer",marginBottom:"2rem"},children:p?"Close Form":"+ Add Shipping Zone"}),p&&r.jsxs("form",{onSubmit:C,style:{backgroundColor:"#1e293b",padding:"2rem",borderRadius:"12px",marginBottom:"2rem",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[r.jsxs("div",{children:[r.jsx("label",{children:"Zone Name *"}),r.jsx("input",{type:"text",name:"name",value:f.name,onChange:k,placeholder:"e.g., North India",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),r.jsxs("div",{children:[r.jsx("label",{children:"States (comma separated) *"}),r.jsx("input",{type:"text",name:"states",value:f.states,onChange:k,placeholder:"e.g., Delhi, Punjab, Haryana",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]})]}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[r.jsxs("div",{children:[r.jsx("label",{children:"Flat Shipping Rate (₹) *"}),r.jsx("input",{type:"number",name:"flat_rate",value:f.flat_rate,onChange:k,placeholder:"e.g., 100",step:"0.01",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),r.jsxs("div",{children:[r.jsx("label",{children:"Free Shipping Threshold (₹) *"}),r.jsx("input",{type:"number",name:"free_shipping_threshold",value:f.free_shipping_threshold,onChange:k,placeholder:"e.g., 500",step:"0.01",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]})]}),r.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center",marginBottom:"1rem"},children:[r.jsx("input",{type:"checkbox",name:"is_active",checked:f.is_active,onChange:k,id:"is_active",style:{cursor:"pointer"}}),r.jsx("label",{htmlFor:"is_active",style:{cursor:"pointer"},children:"Active"})]}),r.jsxs("div",{style:{display:"flex",gap:"1rem"},children:[r.jsx("button",{type:"submit",style:{padding:"10px 20px",backgroundColor:"#10b981",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer"},children:b?"Update Zone":"Create Zone"}),r.jsx("button",{type:"button",onClick:G,style:{padding:"10px 20px",backgroundColor:"#6b7280",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer"},children:"Cancel"})]})]}),s?r.jsx("p",{children:"Loading zones..."}):r.jsxs("div",{style:{overflowX:"auto",backgroundColor:"#1e293b",borderRadius:"12px",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[r.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[r.jsx("thead",{children:r.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Zone Name"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"States"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Rate"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Free Above"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Status"}),r.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Actions"})]})}),r.jsx("tbody",{children:i.map(N=>r.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[r.jsx("td",{style:{padding:"1rem"},children:r.jsx("strong",{children:N.name})}),r.jsx("td",{style:{padding:"1rem"},children:Array.isArray(N.states)?N.states.slice(0,3).join(", ")+(N.states.length>3?"...":""):typeof N.states=="string"?N.states.slice(0,30)+"...":"N/A"}),r.jsxs("td",{style:{padding:"1rem"},children:["₹",N.flat_rate]}),r.jsxs("td",{style:{padding:"1rem"},children:["₹",N.free_shipping_threshold]}),r.jsx("td",{style:{padding:"1rem"},children:r.jsx("span",{style:{padding:"4px 8px",borderRadius:"4px",backgroundColor:N.is_active?"#10b981":"#6b7280"},children:N.is_active?"Active":"Inactive"})}),r.jsxs("td",{style:{padding:"1rem"},children:[r.jsx("button",{onClick:()=>$(N),style:{marginRight:"8px",padding:"6px 12px",backgroundColor:"#3b82f6",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Edit"}),r.jsx("button",{onClick:()=>W(N.id),style:{padding:"6px 12px",backgroundColor:"#ef4444",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Delete"})]})]},N.id))})]}),i.length===0&&r.jsx("p",{style:{padding:"2rem",textAlign:"center"},children:"No shipping zones found"})]})]})}function Hf(){return r.jsxs("div",{style:{padding:"2rem",color:"#fff",minHeight:"100vh",width:"100%",boxSizing:"border-box"},children:[r.jsx("h1",{style:{fontSize:"2rem",marginBottom:"2rem"},children:"Payment Methods"}),r.jsxs("div",{style:{backgroundColor:"#1e293b",padding:"2rem",borderRadius:"12px",border:"1px solid rgba(6, 182, 212, 0.2)",textAlign:"center"},children:[r.jsx("h3",{children:"Payment Gateway Configuration"}),r.jsxs("div",{style:{marginTop:"2rem"},children:[r.jsx("h4",{children:"Razorpay Integration"}),r.jsx("p",{style:{color:"#94a3b8",marginTop:"1rem"},children:"To enable Razorpay payments:"}),r.jsxs("ol",{style:{textAlign:"left",maxWidth:"500px",margin:"1rem auto",color:"#cbd5e1"},children:[r.jsx("li",{children:"Set your Razorpay Key ID in environment variables"}),r.jsx("li",{children:"Set your Razorpay Key Secret in environment variables"}),r.jsxs("li",{children:["Payment API is ready at ",r.jsx("code",{style:{color:"#06b6d4"},children:"/api/payment.php"})]}),r.jsx("li",{children:"Frontend handles checkout and payment verification"})]})]}),r.jsxs("div",{style:{marginTop:"2rem"},children:[r.jsx("h4",{children:"Payment Methods Available"}),r.jsxs("ul",{style:{listStyle:"none",padding:"1rem 0"},children:[r.jsx("li",{style:{padding:"0.5rem"},children:"✅ Razorpay (Online)"}),r.jsx("li",{style:{padding:"0.5rem"},children:"✅ Bank Transfer (Offline)"}),r.jsx("li",{style:{padding:"0.5rem"},children:"✅ UPI (Online)"}),r.jsx("li",{style:{padding:"0.5rem"},children:"✅ Cash on Delivery (Offline)"})]})]})]})]})}function Uf(){const[i,d]=g.useState([{id:"order_confirmation",name:"Order Confirmation",description:"Sent when order is placed",icon:"✅",adminEmail:"admin@electrifit.com",subject:"Order Confirmation - {order_id}",body:`Hello {customer_name},

Thank you for your order!

Order Details:
- Order ID: {order_id}
- Order Total: {order_total}
- Order Date: {order_date}

Your order has been received and will be processed shortly.

Best regards,
Electrifit Team`},{id:"order_shipped",name:"Order Shipped",description:"Sent when order is shipped",icon:"🚚",adminEmail:"shipping@electrifit.com",subject:"Your Order Has Shipped - {order_id}",body:`Hello {customer_name},

Great news! Your order has been shipped!

Tracking Details:
- Order ID: {order_id}
- Tracking Link: {tracking_link}
- Expected Delivery: {delivery_date}

Track your package using the link above.

Best regards,
Electrifit Team`},{id:"order_delivered",name:"Order Delivered",description:"Sent when order is delivered",icon:"📦",adminEmail:"support@electrifit.com",subject:"Your Order Has Been Delivered - {order_id}",body:`Hello {customer_name},

Your order has been successfully delivered!

Order ID: {order_id}

Thank you for shopping with us. If you have any questions, please contact our support team.

Best regards,
Electrifit Team`},{id:"invoice",name:"Invoice",description:"Invoice with order details",icon:"🧾",adminEmail:"billing@electrifit.com",subject:"Invoice for Order {order_id}",body:`Hello {customer_name},

Here is your invoice for order {order_id}.

Order Details:
{order_details}

Thank you for your business!

Best regards,
Electrifit Team`}]),[s,c]=g.useState(null),[p,u]=g.useState(null),[b,v]=g.useState(!1),f=x=>{u({...x}),v(!0)},h=()=>{p&&(d(i.map(x=>x.id===p.id?p:x)),v(!1),u(null),alert("Email template updated successfully!"))};return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        .email-container {
          padding: 2rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 2rem;
          margin: 0;
        }

        .templates-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .template-card {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .template-card:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: var(--electric-cyan);
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.2);
        }

        .template-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .template-name {
          font-size: 1.2rem;
          font-weight: 600;
          color: #e2e8f0;
          margin-bottom: 0.5rem;
        }

        .template-description {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        .edit-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.6rem 1.2rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          width: 100%;
        }

        .edit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(6, 182, 212, 0.3);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.9);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 2rem;
        }

        .modal-content {
          background: rgba(30, 41, 59, 0.95);
          border: 1px solid var(--border-glow);
          padding: 2rem;
          border-radius: 1rem;
          max-width: 900px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .modal-title {
          color: #e2e8f0;
          font-size: 1.8rem;
          font-weight: 600;
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          color: #cbd5e1;
          font-weight: 600;
          margin-bottom: 0.5rem;
          display: block;
        }

        .form-control {
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(6, 182, 212, 0.3);
          color: #e2e8f0;
          padding: 0.75rem;
          border-radius: 0.5rem;
          font-family: inherit;
          transition: all 0.2s;
        }

        .form-control:focus {
          outline: none;
          border-color: var(--electric-cyan);
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
        }

        .form-control::placeholder {
          color: #64748b;
        }

        .form-control::-webkit-autofill {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .form-control::-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important;
          -webkit-text-fill-color: #e2e8f0 !important;
        }

        .form-control textarea {
          resize: vertical;
          min-height: 200px;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
          color: #e2e8f0 !important;
        }

        .variables-hint {
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.3);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-top: 0.5rem;
          font-size: 0.85rem;
          color: #94a3b8;
        }

        .variables-hint strong {
          color: #06b6d4;
        }

        .btn-group {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn {
          flex: 1;
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(6, 182, 212, 0.3);
        }

        .btn-secondary {
          background: rgba(30, 41, 59, 0.8);
          color: #cbd5e1;
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .btn-secondary:hover {
          background: rgba(30, 41, 59, 0.95);
          border-color: rgba(6, 182, 212, 0.6);
        }

        .close-btn {
          background: none;
          border: none;
          color: #94a3b8;
          font-size: 1.5rem;
          cursor: pointer;
          float: right;
          transition: all 0.3s;
        }

        .close-btn:hover {
          color: #ef4444;
          transform: rotate(90deg);
        }

        .info-box {
          background: rgba(6, 182, 212, 0.1);
          border: 1px solid rgba(6, 182, 212, 0.3);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 2rem;
        }

        .info-box p {
          color: #94a3b8;
          margin: 0;
        }

        .info-box strong {
          color: #06b6d4;
        }
      `}),r.jsxs("div",{className:"email-container",children:[r.jsx("div",{className:"top-navbar",children:r.jsx("h1",{className:"page-title",children:"📧 Email Templates Management"})}),r.jsx("div",{className:"info-box",children:r.jsxs("p",{children:[r.jsx("strong",{children:"📝 Note:"})," Edit email templates for different notification types. Use variables like ","{customer_name}",", ","{order_id}",", ","{order_total}"," in your templates."]})}),r.jsx("div",{className:"templates-grid",children:i.map(x=>r.jsxs("div",{className:"template-card",children:[r.jsx("div",{className:"template-icon",children:x.icon}),r.jsx("div",{className:"template-name",children:x.name}),r.jsx("div",{className:"template-description",children:x.description}),r.jsxs("div",{style:{fontSize:"0.85rem",color:"#64748b",marginBottom:"1rem"},children:[r.jsx("strong",{style:{color:"#06b6d4"},children:"Admin Email:"}),r.jsx("br",{}),x.adminEmail]}),r.jsx("button",{className:"edit-btn",onClick:()=>f(x),children:"✏️ Edit Template"})]},x.id))})]}),b&&p&&r.jsx("div",{className:"modal-overlay",onClick:()=>v(!1),children:r.jsxs("div",{className:"modal-content",onClick:x=>x.stopPropagation(),children:[r.jsx("button",{className:"close-btn",onClick:()=>v(!1),children:"✕"}),r.jsxs("div",{className:"modal-title",children:[r.jsx("span",{children:p.icon}),r.jsxs("span",{children:["Edit ",p.name," Template"]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Admin Email Address"}),r.jsx("input",{type:"email",className:"form-control",value:p.adminEmail,onChange:x=>u({...p,adminEmail:x.target.value}),placeholder:"admin@example.com"}),r.jsxs("div",{className:"variables-hint",children:[r.jsx("strong",{children:"💡 Tip:"})," This email will be used as the sender address for this template type."]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Email Subject Line"}),r.jsx("input",{type:"text",className:"form-control",value:p.subject,onChange:x=>u({...p,subject:x.target.value}),placeholder:"Email subject..."}),r.jsxs("div",{className:"variables-hint",children:[r.jsx("strong",{children:"Available Variables:"})," ","{customer_name}",", ","{order_id}",", ","{order_total}",", ","{order_date}",", ","{tracking_link}",", ","{delivery_date}",", ","{order_details}"]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Email Body"}),r.jsx("textarea",{className:"form-control",value:p.body,onChange:x=>u({...p,body:x.target.value}),placeholder:"Email body text..."}),r.jsxs("div",{className:"variables-hint",children:[r.jsx("strong",{children:"Available Variables:"})," ","{customer_name}",", ","{order_id}",", ","{order_total}",", ","{order_date}",", ","{tracking_link}",", ","{delivery_date}",", ","{order_details}"]})]}),r.jsxs("div",{className:"btn-group",children:[r.jsx("button",{className:"btn btn-primary",onClick:h,children:"💾 Save Template"}),r.jsx("button",{className:"btn btn-secondary",onClick:()=>v(!1),children:"✖️ Cancel"})]})]})})]})}const vv=()=>{const[i,d]=g.useState("home"),[s,c]=g.useState({about:"",terms:"",privacy:"",faq:"",contact:""}),[p,u]=g.useState({title:"About ElectriFit",description:"",mission:"",vision:"",image:"",team:[]}),[b,v]=g.useState({title:"Frequently Asked Questions",description:"Common questions and answers about our products and services",faqs:[]}),[f,h]=g.useState({question:"",answer:""}),[x,k]=g.useState(null),[C,W]=g.useState({question:"",answer:""}),[G,$]=g.useState({title:"Terms & Conditions",content:""}),[N,P]=g.useState({title:"Privacy Policy",content:""}),[E,ne]=g.useState({title:"Contact Us",description:"Get in touch with our team",phone:"",email:"",address:"",hours:""}),[R,T]=g.useState({name:"",role:"",icon:"",image:""}),[Z,L]=g.useState(null),[z,H]=g.useState({name:"",role:"",icon:"",image:""}),[me,_e]=g.useState(!1),[ke,K]=g.useState(""),[ye,ve]=g.useState([]),[U,ce]=g.useState([]),pe=async ue=>{const D=await ue.text();if(!D.trim())throw new Error("Empty server response");try{return JSON.parse(D)}catch(je){throw new Error(`Invalid JSON response: ${je.message} - ${D}`)}},[Q,X]=g.useState([]),[j,O]=g.useState(null),[re,le]=g.useState({name:"",slug:"",logo:"",description:"",is_featured:1,sort_order:0}),[te,ge]=g.useState([]),[J,Ee]=g.useState(null),[de,Ze]=g.useState({title:"",subtitle:"",tag_line:"",badge_text:"",button_text:"Shop Now",button_link:"/shop",image:"",bg_color:"#1e293b",text_color:"#ffffff",accent_color:"#06b6d4",position:"middle",banner_type:"promotional",is_active:1,sort_order:0});g.useEffect(()=>{qt(),Pt(),Rt(),Ge()},[]);const qt=async()=>{try{const ue=await fetch(`${fe}/products.php?featured=true&limit=10`),D=await pe(ue);D.success&&(ve(D.data||[]),D.data?.length>0&&ce(D.data.slice(0,4).map(je=>je.id)))}catch(ue){console.error("Error fetching featured products:",ue)}},Pt=async()=>{try{const ue=await fetch(`${fe}/pages.php`),D=await pe(ue);if(D.success){const je=D.data||{};c(je);try{u(JSON.parse(je.about))}catch{}try{v(JSON.parse(je.faq))}catch{}try{$(JSON.parse(je.terms))}catch{$({title:"Terms & Conditions",content:je.terms||""})}try{P(JSON.parse(je.privacy))}catch{P({title:"Privacy Policy",content:je.privacy||""})}try{ne(JSON.parse(je.contact))}catch{}}else K("❌ Error fetching pages: "+(D.error||"Unknown error"))}catch(ue){K("❌ Network error: "+ue.message)}},Rt=async()=>{try{const ue=await fetch(`${fe}/brands.php`),D=await pe(ue);D.success?X(D.data||[]):K("❌ Error fetching brands: "+(D.message||"Unknown error"))}catch(ue){K("❌ Network error: "+ue.message)}},Ge=async()=>{try{const ue=await fetch(`${fe}/Banners.php`),D=await pe(ue);D.success?ge(D.data||[]):K("❌ Error fetching banners: "+(D.message||"Unknown error"))}catch(ue){K("❌ Network error: "+ue.message)}},It=(ue,D="brand")=>{const je=ue.target.files[0];if(!je)return;const Ye=new FileReader;Ye.onload=jt=>{D==="brand"?j?O({...j,logo:jt.target.result}):le({...re,logo:jt.target.result}):D==="banner"?J?Ee({...J,image:jt.target.result}):Ze({...de,image:jt.target.result}):D==="about"?u({...p,image:jt.target.result}):D==="team"&&T({...R,image:jt.target.result})},Ye.readAsDataURL(je)},tr=async()=>{const ue=J||de;if(!ue.title.trim()){K("❌ Banner title is required");return}_e(!0),K("");try{const D=J?"PUT":"POST",je=await fetch(`${fe}/banners.php`,{method:D,headers:{"Content-Type":"application/json"},body:JSON.stringify(ue)}),Ye=await pe(je);Ye.success?(K(`✅ Banner ${J?"updated":"created"} successfully!`),Ee(null),Ze({title:"",subtitle:"",tag_line:"",badge_text:"",button_text:"Shop Now",button_link:"/shop",image:"",bg_color:"#1e293b",text_color:"#ffffff",accent_color:"#06b6d4",position:"middle",banner_type:"promotional",is_active:1,sort_order:0}),await Ge()):K("❌ Error: "+(Ye.message||"Unknown error"))}catch(D){K("❌ Connection error: "+D.message)}finally{_e(!1)}},va=async ue=>{if(window.confirm("Delete this banner?")){_e(!0);try{const D=await fetch(`${fe}/Banners.php?id=${ue}`,{method:"DELETE"}),je=await pe(D);je.success?(K("✅ Banner deleted!"),await Ge()):K("❌ Error deleting banner: "+(je.message||"Unknown error"))}catch(D){K("❌ Error deleting banner: "+D.message)}finally{_e(!1)}}},Kr=async ue=>{_e(!0);try{const D=await fetch(`${fe}/Banners.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...ue,is_active:ue.is_active?0:1})}),je=await pe(D);je.success?(await Ge(),K(`✅ Banner ${ue.is_active?"deactivated":"activated"}!`)):K("❌ Error: "+(je.message||"Unknown error"))}catch(D){K("❌ Connection error: "+D.message)}finally{_e(!1)}},Nt=(ue,D)=>u({...p,[ue]:D}),De=()=>{R.name&&R.role?(u({...p,team:[...p.team,R]}),T({name:"",role:"",icon:"",image:""}),K("✅ Team member added!")):K("❌ Please fill in name and role")},zr=ue=>{u({...p,team:p.team.filter((D,je)=>je!==ue)}),K("🗑️ Team member removed!")},jr=ue=>{L(ue),H({...p.team[ue]})},Yt=()=>{if(z.name&&z.role){const ue=[...p.team];ue[Z]=z,u({...p,team:ue}),L(null),H({name:"",role:"",icon:"",image:""}),K("✅ Team member updated!")}else K("❌ Please fill in name and role")},S=()=>{L(null),H({name:"",role:"",icon:"",image:""})},w=()=>{f.question&&f.answer?(v({...b,faqs:[...b.faqs,f]}),h({question:"",answer:""}),K("✅ FAQ item added!")):K("❌ Please fill in question and answer")},F=ue=>{v({...b,faqs:b.faqs.filter((D,je)=>je!==ue)}),K("🗑️ FAQ item removed!")},q=ue=>{k(ue),W({...b.faqs[ue]})},se=()=>{if(C.question&&C.answer){const ue=[...b.faqs];ue[x]=C,v({...b,faqs:ue}),k(null),W({question:"",answer:""}),K("✅ FAQ item updated!")}else K("❌ Please fill in question and answer")},Ce=()=>{k(null),W({question:"",answer:""})},Pe=async ue=>{_e(!0),K("");try{let D={page_type:ue,content:s[ue]};ue==="about"&&(D={page_type:ue,about_data:p}),ue==="faq"&&(D={page_type:ue,faq_data:b}),ue==="terms"&&(D={page_type:ue,terms_data:G}),ue==="privacy"&&(D={page_type:ue,privacy_data:N}),ue==="contact"&&(D={page_type:ue,contact_data:E});const je=await fetch(`${fe}/pages.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(D)}),Ye=await pe(je);Ye.success?(K(`✅ ${ue} page updated!`),await Pt()):K("❌ Error saving page: "+(Ye.error||Ye.message||"Unknown error"))}catch(D){K("❌ Connection error: "+D.message)}finally{_e(!1)}},Fe=[{id:"banners",label:"📢 Promotional Banners"},{id:"about",label:"ℹ️ About Page"},{id:"terms",label:"📋 Terms & Conditions"},{id:"privacy",label:"🔒 Privacy Policy"},{id:"faq",label:"❓ FAQ Page"},{id:"contact",label:"📧 Contact Us Page"}],ie={display:"block",marginBottom:"0.4rem",color:"#06b6d4",fontWeight:"600",fontSize:"0.9rem"},he={padding:"0.6rem 1.2rem",background:"linear-gradient(135deg,#06b6d4,#3b82f6)",color:"#fff",border:"none",borderRadius:"0.4rem",fontWeight:"600",cursor:"pointer",fontSize:"0.9rem"},Ne={...he,background:"linear-gradient(135deg,#ef4444,#dc2626)"},Ke={...he,background:"rgba(59,130,246,0.3)",border:"1px solid #3b82f6"},xe={marginBottom:"1rem"},fr={display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root { --cyan:#06b6d4; --blue:#3b82f6; --dark:#0f172a; --card:#1e293b; --glow:rgba(6,182,212,0.2); }
        .editor-wrap { padding:1.5rem; background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#0f172a 100%); min-height:100vh; color:#fff; }
        .acc-item { border:1px solid var(--glow); border-radius:0.5rem; overflow:hidden; background:rgba(30,41,59,0.3); transition:all 0.3s; margin-bottom:0.5rem; }
        .acc-item:hover { border-color:var(--cyan); }
        .acc-head { padding:1rem; background:rgba(30,41,59,0.4); border:none; color:#fff; cursor:pointer; display:flex; justify-content:space-between; align-items:center; font-size:0.95rem; font-weight:600; width:100%; text-align:left; transition:all 0.3s; }
        .acc-head:hover, .acc-head.active { background:rgba(6,182,212,0.15); color:var(--cyan); }
        .acc-head.active { border-bottom:2px solid var(--cyan); }
        .acc-toggle { transition:transform 0.3s; }
        .acc-head.active .acc-toggle { transform:rotate(180deg); }
        .acc-body { padding:1.25rem; background:rgba(15,23,42,0.5); border-top:1px solid var(--glow); }
        input[type=text].ef-inp, input[type=email].ef-inp, input[type=number].ef-inp, input[type=color].ef-inp, input[type=url].ef-inp, select.ef-inp, textarea.ef-inp { width:100%; padding:0.6rem; background:rgba(30,41,59,0.8); border:1px solid var(--glow); border-radius:0.4rem; color:#fff; font-size:0.9rem; box-sizing:border-box; font-family:inherit; transition:all 0.3s; }
        input[type=text].ef-inp:focus, textarea.ef-inp:focus, select.ef-inp:focus { outline:none; border-color:var(--cyan); box-shadow:0 0 0 3px rgba(6,182,212,0.1); }
        select.ef-inp option { background:#1e293b; color:#fff; }
        .ef-inp::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(30,41,59,0.8) inset !important; -webkit-text-fill-color: #fff !important; }
        .ef-inp::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(30,41,59,0.8) inset !important; -webkit-text-fill-color: #fff !important; }
        .ef-inp::placeholder { color: #94a3b8 !important; }
        textarea.ef-inp { color: #fff !important; }
        .section-title { font-size:1rem; font-weight:600; color:var(--cyan); margin:0 0 1rem 0; padding-bottom:0.75rem; border-bottom:1px solid var(--glow); }
        .brand-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(180px,1fr)); gap:1rem; margin-top:1rem; }
        .brand-card { background:rgba(30,41,59,0.5); border:1px solid var(--glow); border-radius:0.5rem; padding:1rem; text-align:center; transition:all 0.3s; }
        .brand-card:hover { border-color:var(--cyan); transform:translateY(-3px); box-shadow:0 8px 20px rgba(6,182,212,0.2); }
        .brand-logo { width:80px; height:80px; object-fit:contain; border-radius:0.5rem; margin:0 auto 0.75rem auto; display:block; background:rgba(255,255,255,0.05); padding:0.5rem; }
        .logo-placeholder { width:80px; height:80px; border-radius:0.5rem; margin:0 auto 0.75rem auto; background:rgba(6,182,212,0.1); border:2px dashed var(--glow); display:flex; align-items:center; justify-content:center; font-size:2rem; }
        .banner-card { background:rgba(30,41,59,0.5); border:1px solid var(--glow); border-radius:0.5rem; overflow:hidden; margin-bottom:0.75rem; transition:all 0.3s; }
        .banner-card:hover { border-color:var(--cyan); }
        .banner-preview { padding:1rem 1.25rem; display:flex; align-items:center; justify-content:space-between; gap:1rem; }
        .banner-badge { font-size:0.7rem; font-weight:700; padding:0.2rem 0.6rem; border-radius:50px; background:rgba(6,182,212,0.2); color:var(--cyan); border:1px solid var(--cyan); }
        .badge-active { background:rgba(16,185,129,0.2); color:#10b981; border-color:#10b981; }
        .badge-inactive { background:rgba(107,114,128,0.2); color:#6b7280; border-color:#6b7280; }
        .color-row { display:flex; gap:1rem; flex-wrap:wrap; }
        .color-pick { display:flex; flex-direction:column; gap:0.3rem; }
        .color-pick label { color:var(--cyan); font-size:0.8rem; font-weight:600; }
        .color-pick input[type=color] { width:48px; height:36px; border-radius:0.3rem; border:1px solid var(--glow); background:none; cursor:pointer; padding:2px; }
        .toggle-switch { position:relative; display:inline-block; width:46px; height:24px; }
        .toggle-switch input { opacity:0; width:0; height:0; }
        .toggle-slider { position:absolute; cursor:pointer; top:0; left:0; right:0; bottom:0; background:#374151; border-radius:24px; transition:.3s; }
        .toggle-slider:before { position:absolute; content:""; height:18px; width:18px; left:3px; bottom:3px; background:#fff; border-radius:50%; transition:.3s; }
        input:checked + .toggle-slider { background:var(--cyan); }
        input:checked + .toggle-slider:before { transform:translateX(22px); }
        @media(max-width:768px) { .editor-wrap { padding:1rem; } }
      `}),r.jsxs("div",{className:"editor-wrap",children:[r.jsxs("div",{style:{marginBottom:"1.5rem"},children:[r.jsx("h1",{style:{fontSize:"1.75rem",fontWeight:"bold",background:"linear-gradient(135deg,#06b6d4,#3b82f6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",margin:"0 0 0.5rem 0"},children:"🎨 Frontend Editor"}),r.jsx("p",{style:{color:"#94a3b8",fontSize:"0.9rem",margin:0},children:"Manage homepage content, banners & pages"})]}),r.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:"1rem",marginBottom:"1.5rem"},children:[{label:"Banners",value:te.length,icon:"📢"},{label:"Status",value:me?"⏳":"✅",icon:""}].map((ue,D)=>r.jsxs("div",{style:{background:"rgba(6,182,212,0.1)",border:"1px solid var(--cyan)",borderRadius:"0.5rem",padding:"1rem",textAlign:"center"},children:[r.jsx("div",{style:{fontSize:"1.75rem",color:"#06b6d4",fontWeight:"bold"},children:ue.value}),r.jsxs("div",{style:{color:"#94a3b8",fontSize:"0.85rem",marginTop:"0.3rem"},children:[ue.icon," ",ue.label]})]},D))}),ke&&r.jsx("div",{style:{padding:"0.75rem 1rem",borderRadius:"0.5rem",marginBottom:"1rem",fontWeight:"600",fontSize:"0.9rem",background:ke.includes("✅")?"rgba(16,185,129,0.2)":"rgba(239,68,68,0.2)",color:ke.includes("✅")?"#10b981":"#ef4444",border:`1px solid ${ke.includes("✅")?"#10b981":"#ef4444"}`},children:ke}),r.jsx("div",{style:{marginBottom:"1.5rem"},children:r.jsx("button",{style:{...he,fontSize:"0.85rem",padding:"0.5rem 1rem"},onClick:()=>{Pt(),Rt(),Ge(),K("✅ Content synced!")},children:"🔄 Refresh / Sync All Content"})}),Fe.map(ue=>r.jsxs("div",{className:"acc-item",children:[r.jsxs("button",{className:`acc-head ${i===ue.id?"active":""}`,onClick:()=>d(i===ue.id?null:ue.id),children:[r.jsx("span",{children:ue.label}),r.jsx("span",{className:"acc-toggle",children:"▼"})]}),i===ue.id&&r.jsxs("div",{className:"acc-body",children:[ue.id==="banners"&&r.jsxs("div",{children:[r.jsx("h3",{className:"section-title",children:J?"✏️ Edit Banner":"➕ Create New Banner"}),r.jsx("p",{style:{color:"#94a3b8",fontSize:"0.85rem",marginBottom:"1rem"},children:'Create promotional banners like "Big Savings on Premium Electricals", sale banners, etc.'}),r.jsxs("div",{style:fr,children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Banner Type"}),r.jsxs("select",{className:"ef-inp",value:J?J.banner_type:de.banner_type,onChange:D=>J?Ee({...J,banner_type:D.target.value}):Ze({...de,banner_type:D.target.value}),children:[r.jsx("option",{value:"promotional",children:"📢 Promotional"}),r.jsx("option",{value:"savings",children:"💰 Big Savings"}),r.jsx("option",{value:"sale",children:"🔥 Sale / Discount"}),r.jsx("option",{value:"featured",children:"⭐ Featured"}),r.jsx("option",{value:"custom",children:"🎨 Custom"})]})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Position"}),r.jsxs("select",{className:"ef-inp",value:J?J.position:de.position,onChange:D=>J?Ee({...J,position:D.target.value}):Ze({...de,position:D.target.value}),children:[r.jsx("option",{value:"top",children:"⬆️ Top of Page"}),r.jsx("option",{value:"middle",children:"↔️ Middle Section"}),r.jsx("option",{value:"bottom",children:"⬇️ Bottom of Page"}),r.jsx("option",{value:"sidebar",children:"📌 Sidebar"})]})]})]}),r.jsxs("div",{style:xe,children:[r.jsxs("label",{style:ie,children:["🏷️ Badge Text ",r.jsx("span",{style:{color:"#64748b",fontWeight:"400"},children:'(e.g., "LIMITED OFFER")'})]}),r.jsx("input",{type:"text",className:"ef-inp",placeholder:"SALE | OFFER | NEW | HOT DEAL",value:J?J.badge_text:de.badge_text,onChange:D=>J?Ee({...J,badge_text:D.target.value}):Ze({...de,badge_text:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📌 Main Title *"}),r.jsx("input",{type:"text",className:"ef-inp",placeholder:"e.g., Big Savings on Premium Electricals",value:J?J.title:de.title,onChange:D=>J?Ee({...J,title:D.target.value}):Ze({...de,title:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📝 Subtitle"}),r.jsx("input",{type:"text",className:"ef-inp",placeholder:"e.g., Up to 40% Off on Top Brands",value:J?J.subtitle:de.subtitle,onChange:D=>J?Ee({...J,subtitle:D.target.value}):Ze({...de,subtitle:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsxs("label",{style:ie,children:["✨ Tag Line ",r.jsx("span",{style:{color:"#64748b",fontWeight:"400"},children:"(small text below subtitle)"})]}),r.jsx("input",{type:"text",className:"ef-inp",placeholder:"e.g., Free shipping on orders above ₹999",value:J?J.tag_line:de.tag_line,onChange:D=>J?Ee({...J,tag_line:D.target.value}):Ze({...de,tag_line:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"🔗 Banner Link (clicked when user taps the image)"}),r.jsx("input",{type:"text",className:"ef-inp",placeholder:"/shop",value:J?J.button_link:de.button_link,onChange:D=>J?Ee({...J,button_link:D.target.value}):Ze({...de,button_link:D.target.value})})]}),(J?J.banner_type:de.banner_type)!=="custom"&&r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"🔘 Button Text"}),r.jsx("input",{type:"text",className:"ef-inp",placeholder:"Shop Now",value:J?J.button_text:de.button_text,onChange:D=>J?Ee({...J,button_text:D.target.value}):Ze({...de,button_text:D.target.value})}),r.jsx("small",{style:{color:"#94a3b8"},children:"Displayed as call-to-action button for non-custom banners."})]}),(J?J.banner_type:de.banner_type)==="custom"&&r.jsx("p",{style:{color:"#94a3b8",marginTop:"0.35rem"},children:"In Custom mode, click action applies to the full banner image (no separate button rendered on customer site)."}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"🎨 Banner Colors"}),r.jsx("div",{className:"color-row",children:[{key:"bg_color",label:"Background"},{key:"text_color",label:"Text Color"},{key:"accent_color",label:"Accent Color"}].map(D=>r.jsxs("div",{className:"color-pick",children:[r.jsx("label",{children:D.label}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[r.jsx("input",{type:"color",value:(J||de)[D.key],onChange:je=>J?Ee({...J,[D.key]:je.target.value}):Ze({...de,[D.key]:je.target.value}),style:{width:"48px",height:"36px",borderRadius:"0.3rem",border:"1px solid rgba(6,182,212,0.2)",background:"none",cursor:"pointer",padding:"2px"}}),r.jsx("input",{type:"text",className:"ef-inp",style:{width:"90px"},value:(J||de)[D.key],onChange:je=>J?Ee({...J,[D.key]:je.target.value}):Ze({...de,[D.key]:je.target.value})})]})]},D.key))})]}),(J||de).title&&r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsx("label",{style:ie,children:"👁️ Live Preview"}),r.jsxs("div",{style:{background:(J||de).bg_color,borderRadius:"0.5rem",padding:"1.5rem 2rem",position:"relative",overflow:"hidden",border:"1px solid rgba(255,255,255,0.1)"},children:[(J||de).badge_text&&r.jsx("span",{style:{fontSize:"0.7rem",fontWeight:"700",padding:"0.25rem 0.75rem",borderRadius:"50px",background:(J||de).accent_color,color:"#000",display:"inline-block",marginBottom:"0.75rem"},children:(J||de).badge_text}),r.jsx("h2",{style:{color:(J||de).text_color,margin:"0 0 0.5rem 0",fontSize:"1.5rem",fontWeight:"800"},children:(J||de).title}),(J||de).subtitle&&r.jsx("p",{style:{color:(J||de).accent_color,margin:"0 0 0.4rem 0",fontWeight:"600"},children:(J||de).subtitle}),(J||de).tag_line&&r.jsx("p",{style:{color:(J||de).text_color,margin:"0 0 1rem 0",opacity:.7,fontSize:"0.85rem"},children:(J||de).tag_line}),(J||de).button_text&&r.jsxs("button",{style:{padding:"0.5rem 1.25rem",background:(J||de).accent_color,color:"#000",border:"none",borderRadius:"0.3rem",fontWeight:"700",cursor:"pointer",fontSize:"0.9rem"},children:[(J||de).button_text," →"]})]})]}),r.jsxs("div",{style:fr,children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Sort Order"}),r.jsx("input",{type:"number",className:"ef-inp",min:"0",value:J?J.sort_order:de.sort_order,onChange:D=>J?Ee({...J,sort_order:D.target.value}):Ze({...de,sort_order:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Status"}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem",marginTop:"0.5rem"},children:[r.jsxs("label",{className:"toggle-switch",children:[r.jsx("input",{type:"checkbox",checked:(J||de).is_active==1,onChange:D=>J?Ee({...J,is_active:D.target.checked?1:0}):Ze({...de,is_active:D.target.checked?1:0})}),r.jsx("span",{className:"toggle-slider"})]}),r.jsx("span",{style:{color:"#94a3b8",fontSize:"0.85rem"},children:(J||de).is_active?"🟢 Active":"⚪ Inactive"})]})]})]}),r.jsxs("div",{style:xe,children:[r.jsxs("label",{style:ie,children:["🖼️ Banner Image ",r.jsx("span",{style:{color:"#64748b",fontWeight:"400"},children:"(optional)"})]}),r.jsx("input",{type:"file",accept:"image/*",className:"ef-inp",onChange:D=>It(D,"banner")}),(J?.image||de.image)&&r.jsx("img",{src:J?.image||de.image,alt:"Preview",style:{marginTop:"0.75rem",maxWidth:"250px",maxHeight:"120px",objectFit:"cover",borderRadius:"0.4rem"}})]}),r.jsxs("div",{style:{display:"flex",gap:"0.75rem"},children:[r.jsx("button",{style:he,onClick:tr,disabled:me,children:me?"⏳ Saving...":J?"✅ Update Banner":"➕ Create Banner"}),J&&r.jsx("button",{style:Ke,onClick:()=>{Ee(null),Ze({title:"",subtitle:"",tag_line:"",badge_text:"",button_text:"Shop Now",button_link:"/shop",image:"",bg_color:"#1e293b",text_color:"#ffffff",accent_color:"#06b6d4",position:"middle",banner_type:"promotional",is_active:1,sort_order:0})},children:"❌ Cancel"})]}),r.jsxs("h3",{className:"section-title",style:{marginTop:"1.5rem"},children:["📢 Existing Banners",r.jsx("span",{style:{marginLeft:"0.75rem",fontSize:"0.8rem",background:"rgba(6,182,212,0.2)",padding:"0.2rem 0.5rem",borderRadius:"12px"},children:te.length})]}),te.length>0?te.map(D=>r.jsx("div",{className:"banner-card",children:r.jsxs("div",{className:"banner-preview",style:{background:D.bg_color},children:[r.jsxs("div",{style:{flex:1},children:[D.badge_text&&r.jsx("span",{style:{fontSize:"0.65rem",fontWeight:"700",padding:"0.15rem 0.5rem",borderRadius:"50px",background:D.accent_color,color:"#000",display:"inline-block",marginBottom:"0.4rem"},children:D.badge_text}),r.jsx("h4",{style:{color:D.text_color,margin:"0 0 0.2rem 0",fontSize:"1rem"},children:D.title}),D.subtitle&&r.jsx("p",{style:{color:D.accent_color,margin:"0",fontSize:"0.8rem"},children:D.subtitle})]}),r.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexShrink:0,flexDirection:"column",alignItems:"flex-end"},children:[r.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[r.jsx("span",{className:`banner-badge ${D.is_active?"badge-active":"badge-inactive"}`,children:D.is_active?"🟢 Active":"⚪ Off"}),r.jsx("span",{className:"banner-badge",children:D.banner_type})]}),r.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[r.jsx("button",{style:{...Ke,fontSize:"0.75rem",padding:"0.3rem 0.6rem"},onClick:()=>Ee({...D}),children:"✏️ Edit"}),r.jsx("button",{style:{...he,fontSize:"0.75rem",padding:"0.3rem 0.6rem",background:D.is_active?"rgba(107,114,128,0.5)":"rgba(16,185,129,0.5)"},onClick:()=>Kr(D),children:D.is_active?"⏸️":"▶️"}),r.jsx("button",{style:{...Ne,fontSize:"0.75rem",padding:"0.3rem 0.6rem"},onClick:()=>va(D.id),children:"🗑️"})]})]})]})},D.id)):r.jsx("p",{style:{color:"#94a3b8",fontSize:"0.9rem",fontStyle:"italic",padding:"1.5rem",textAlign:"center",background:"rgba(30,41,59,0.3)",borderRadius:"0.5rem"},children:"No banners yet. Create your first promotional banner!"})]}),ue.id==="about"&&r.jsxs("div",{children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Page Title"}),r.jsx("input",{type:"text",className:"ef-inp",value:p.title,onChange:D=>Nt("title",D.target.value)})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Main Image"}),r.jsx("input",{type:"file",className:"ef-inp",onChange:D=>It(D,"about")}),p.image&&r.jsx("img",{src:p.image,alt:"About",style:{marginTop:"0.75rem",maxWidth:"300px",maxHeight:"200px",borderRadius:"0.4rem",objectFit:"cover"}})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Description"}),r.jsx("textarea",{className:"ef-inp",value:p.description,onChange:D=>Nt("description",D.target.value),rows:"4"})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"🎯 Mission"}),r.jsx("textarea",{className:"ef-inp",value:p.mission,onChange:D=>Nt("mission",D.target.value),rows:"3"})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"👁️ Vision"}),r.jsx("textarea",{className:"ef-inp",value:p.vision,onChange:D=>Nt("vision",D.target.value),rows:"3"})]}),r.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",borderTop:"1px solid rgba(6,182,212,0.2)"},children:[r.jsx("h4",{style:{color:"#06b6d4",marginBottom:"1rem"},children:"👥 Manage Team Members"}),p.team.length>0&&p.team.map((D,je)=>r.jsx("div",{children:Z===je?r.jsxs("div",{style:{background:"rgba(34,197,94,0.1)",border:"2px solid rgba(34,197,94,0.5)",borderRadius:"0.5rem",padding:"1rem",marginBottom:"0.75rem"},children:[r.jsxs("h6",{style:{color:"#22c55e",marginBottom:"0.75rem"},children:["✏️ Editing: ",D.name]}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:z.name,onChange:Ye=>H({...z,name:Ye.target.value}),placeholder:"Name"})}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:z.role,onChange:Ye=>H({...z,role:Ye.target.value}),placeholder:"Role"})}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:z.icon,onChange:Ye=>H({...z,icon:Ye.target.value}),placeholder:"Icon emoji",maxLength:"10"})}),r.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[r.jsx("button",{style:{...he,flex:1,background:"rgba(34,197,94,0.7)"},onClick:Yt,children:"✅ Save"}),r.jsx("button",{style:{...Ne,flex:1},onClick:S,children:"❌ Cancel"})]})]}):r.jsxs("div",{style:{background:"rgba(6,182,212,0.05)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.5rem",padding:"0.75rem",marginBottom:"0.75rem",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[D.icon&&r.jsx("span",{style:{fontSize:"28px"},children:D.icon}),D.image&&r.jsx("img",{src:D.image,alt:D.name,style:{width:"40px",height:"40px",borderRadius:"50%",objectFit:"cover"}}),r.jsxs("div",{children:[r.jsx("p",{style:{color:"#fff",margin:"0 0 0.25rem 0",fontWeight:"600"},children:D.name}),r.jsx("p",{style:{color:"#94a3b8",margin:0,fontSize:"0.85rem"},children:D.role})]})]}),r.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[r.jsx("button",{style:{...Ke,fontSize:"0.75rem",padding:"0.4rem 0.6rem"},onClick:()=>jr(je),children:"✏️"}),r.jsx("button",{style:{...Ne,fontSize:"0.75rem",padding:"0.4rem 0.6rem"},onClick:()=>zr(je),children:"🗑️"})]})]})},je)),r.jsxs("div",{style:{background:"rgba(6,182,212,0.1)",padding:"1rem",borderRadius:"0.5rem"},children:[r.jsx("h5",{style:{color:"#06b6d4",fontSize:"0.9rem",marginBottom:"0.75rem"},children:"➕ Add Team Member"}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:R.name,onChange:D=>T({...R,name:D.target.value}),placeholder:"Name"})}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:R.role,onChange:D=>T({...R,role:D.target.value}),placeholder:"Role"})}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:R.icon,onChange:D=>T({...R,icon:D.target.value}),placeholder:"Icon emoji",maxLength:"10"})}),r.jsxs("div",{style:xe,children:[r.jsx("input",{type:"file",className:"ef-inp",onChange:D=>It(D,"team")}),R.image&&r.jsx("img",{src:R.image,alt:"preview",style:{marginTop:"0.5rem",width:"60px",height:"60px",borderRadius:"50%",objectFit:"cover"}})]}),r.jsx("button",{style:{...he,width:"100%"},onClick:De,children:"➕ Add Member"})]})]}),r.jsx("button",{style:{...he,marginTop:"1.5rem",width:"100%"},onClick:()=>Pe("about"),disabled:me,children:me?"⏳ Saving...":"💾 Save About Page"})]}),ue.id==="terms"&&r.jsxs("div",{children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📋 Title"}),r.jsx("input",{type:"text",className:"ef-inp",value:G.title,onChange:D=>$({...G,title:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📝 Content"}),r.jsx("textarea",{className:"ef-inp",value:G.content,onChange:D=>$({...G,content:D.target.value}),rows:"10"})]}),r.jsx("button",{style:{...he,width:"100%"},onClick:()=>Pe("terms"),disabled:me,children:me?"⏳ Saving...":"💾 Save Terms"})]}),ue.id==="privacy"&&r.jsxs("div",{children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"🔒 Title"}),r.jsx("input",{type:"text",className:"ef-inp",value:N.title,onChange:D=>P({...N,title:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📝 Content"}),r.jsx("textarea",{className:"ef-inp",value:N.content,onChange:D=>P({...N,content:D.target.value}),rows:"10"})]}),r.jsx("button",{style:{...he,width:"100%"},onClick:()=>Pe("privacy"),disabled:me,children:me?"⏳ Saving...":"💾 Save Privacy Policy"})]}),ue.id==="faq"&&r.jsxs("div",{children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📌 FAQ Title"}),r.jsx("input",{type:"text",className:"ef-inp",value:b.title,onChange:D=>v({...b,title:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📝 Description"}),r.jsx("textarea",{className:"ef-inp",value:b.description,onChange:D=>v({...b,description:D.target.value}),rows:"3"})]}),r.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",borderTop:"1px solid rgba(6,182,212,0.2)"},children:[r.jsx("h4",{style:{color:"#06b6d4",marginBottom:"1rem"},children:"❓ FAQ Items"}),b.faqs.map((D,je)=>r.jsx("div",{children:x===je?r.jsxs("div",{style:{background:"rgba(34,197,94,0.1)",border:"2px solid rgba(34,197,94,0.5)",borderRadius:"0.5rem",padding:"1rem",marginBottom:"0.75rem"},children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Question"}),r.jsx("input",{type:"text",className:"ef-inp",value:C.question,onChange:Ye=>W({...C,question:Ye.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"Answer"}),r.jsx("textarea",{className:"ef-inp",value:C.answer,onChange:Ye=>W({...C,answer:Ye.target.value}),rows:"5"})]}),r.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[r.jsx("button",{style:{...he,flex:1,background:"rgba(34,197,94,0.7)"},onClick:se,children:"✅ Save"}),r.jsx("button",{style:{...Ne,flex:1},onClick:Ce,children:"❌ Cancel"})]})]}):r.jsx("div",{style:{background:"rgba(6,182,212,0.05)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.5rem",padding:"0.75rem",marginBottom:"0.75rem"},children:r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:"1rem"},children:[r.jsxs("div",{style:{flex:1},children:[r.jsxs("p",{style:{color:"#fff",margin:"0 0 0.25rem 0",fontWeight:"600"},children:["Q: ",D.question]}),r.jsxs("p",{style:{color:"#94a3b8",margin:0,fontSize:"0.85rem"},children:["A: ",D.answer.substring(0,100),"..."]})]}),r.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexShrink:0},children:[r.jsx("button",{style:{...Ke,fontSize:"0.75rem",padding:"0.4rem"},onClick:()=>q(je),children:"✏️"}),r.jsx("button",{style:{...Ne,fontSize:"0.75rem",padding:"0.4rem"},onClick:()=>F(je),children:"🗑️"})]})]})})},je)),r.jsxs("div",{style:{background:"rgba(6,182,212,0.1)",padding:"1rem",borderRadius:"0.5rem"},children:[r.jsx("h5",{style:{color:"#06b6d4",fontSize:"0.9rem",marginBottom:"0.75rem"},children:"➕ Add FAQ"}),r.jsx("div",{style:xe,children:r.jsx("input",{type:"text",className:"ef-inp",value:f.question,onChange:D=>h({...f,question:D.target.value}),placeholder:"Question?"})}),r.jsx("div",{style:xe,children:r.jsx("textarea",{className:"ef-inp",value:f.answer,onChange:D=>h({...f,answer:D.target.value}),placeholder:"Answer...",rows:"5"})}),r.jsx("button",{style:{...he,width:"100%"},onClick:w,children:"➕ Add FAQ Item"})]})]}),r.jsx("button",{style:{...he,marginTop:"1.5rem",width:"100%"},onClick:()=>Pe("faq"),disabled:me,children:me?"⏳ Saving...":"💾 Save FAQ Page"})]}),ue.id==="contact"&&r.jsxs("div",{children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📧 Title"}),r.jsx("input",{type:"text",className:"ef-inp",value:E.title,onChange:D=>ne({...E,title:D.target.value})})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📝 Description"}),r.jsx("textarea",{className:"ef-inp",value:E.description,onChange:D=>ne({...E,description:D.target.value}),rows:"3"})]}),r.jsxs("div",{style:fr,children:[r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📞 Phone"}),r.jsx("input",{type:"text",className:"ef-inp",value:E.phone,onChange:D=>ne({...E,phone:D.target.value}),placeholder:"+91 98765 43210"})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📧 Email"}),r.jsx("input",{type:"email",className:"ef-inp",value:E.email,onChange:D=>ne({...E,email:D.target.value})})]})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"📍 Address"}),r.jsx("textarea",{className:"ef-inp",value:E.address,onChange:D=>ne({...E,address:D.target.value}),rows:"3"})]}),r.jsxs("div",{style:xe,children:[r.jsx("label",{style:ie,children:"⏰ Business Hours"}),r.jsx("textarea",{className:"ef-inp",value:E.hours,onChange:D=>ne({...E,hours:D.target.value}),rows:"3"})]}),r.jsx("button",{style:{...he,width:"100%"},onClick:()=>Pe("contact"),disabled:me,children:me?"⏳ Saving...":"💾 Save Contact Page"})]})]})]},ue.id))]})]})},wv=()=>{const[i,d]=g.useState([]),[s,c]=g.useState(!0),[p,u]=g.useState(!1),[b,v]=g.useState(!1),[f,h]=g.useState(!1),[x,k]=g.useState(""),[C,W]=g.useState({id:"",name:"",slug:"",image:"",description:"",color:""});g.useEffect(()=>{G()},[]);const G=async()=>{c(!0);try{const R=await(await fetch(`${fe}/brands.php`)).json();R.success&&d(R.data||[])}catch(R){console.error("Error fetching brands",R)}finally{c(!1)}},$=async R=>{const T=R.target.files[0];if(T){if(!["image/jpeg","image/jpg","image/png","image/gif","image/webp"].includes(T.type)){alert("Invalid image type");return}if(T.size>5*1024*1024){alert("File too large");return}h(!0);try{const Z=new FormData;Z.append("image",T),Z.append("folder","brands");const L=await(await fetch(`${fe}/upload-brand.php`,{method:"POST",body:Z})).json();if(L.success){const z=L.path||L.url;W(H=>({...H,image:z})),k(Le(z)),alert("Image uploaded successfully!")}else alert("Upload failed: "+L.message)}catch(Z){console.error(Z),alert("Upload failed")}finally{h(!1)}}},N=()=>{v(!1),W({id:"",name:"",slug:"",image:"",description:"",color:""}),k(""),u(!0)},P=R=>{v(!0),W({id:R.id,name:R.name,slug:R.slug||"",image:R.image||R.logo||"",description:R.description||"",color:R.color||""});const T=R.image||R.logo||"";k(Le(T)),u(!0)},E=async R=>{if(window.confirm("Delete this brand?"))try{const T=await(await fetch(`${fe}/brands.php?id=${R}`,{method:"DELETE"})).json();T.success?(alert("Brand deleted"),G()):alert("Delete failed: "+T.message)}catch(T){alert("Delete failed: "+T.message)}},ne=async R=>{if(R.preventDefault(),!C.name.trim()){alert("Please enter brand name");return}const T=C.slug||C.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");try{if(b){const Z=await(await fetch(`${fe}/brands.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:C.id,name:C.name,slug:T,image:C.image,description:C.description,color:C.color})})).json();Z.success?(alert("Brand updated"),G(),u(!1)):alert("Update failed: "+Z.message)}else{const Z=await(await fetch(`${fe}/brands.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:C.name,slug:T,image:C.image,description:C.description,color:C.color})})).json();Z.success?(alert("Brand created"),G(),u(!1)):alert("Create failed: "+Z.message)}}catch(Z){alert("Save failed: "+Z.message)}};return r.jsxs(r.Fragment,{children:[r.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),r.jsx("style",{children:`
        :root {
          --electric-cyan: #06b6d4;
          --electric-blue: #3b82f6;
          --border-glow: rgba(6, 182, 212, 0.2);
        }

        .admin-container {
          padding: 2rem;
          width: 100%;
          max-width: 100%;
          margin: 0;
          box-sizing: border-box;
          color: #fff;
        }

        .top-navbar {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-glow);
          padding: 1.5rem 2rem;
          margin: -2rem -2rem 2rem -2rem;
          border-radius: 0;
          box-sizing: border-box;
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .page-title {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: bold;
          font-size: 2rem;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .add-btn {
          background: linear-gradient(135deg, var(--electric-cyan), var(--electric-blue));
          border: none;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }

        .add-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(6,182,212,0.3); }

        .category-table-card {
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(20px);
          border: 1px solid var(--border-glow);
          border-radius: 1rem;
          padding: 1.5rem;
          width: 100%;
          overflow-x: auto;
        }

        .table { color: #fff; margin-bottom: 0; background: transparent !important; }

        .table thead th {
          background: rgba(30, 41, 59, 0.95) !important;
          border-bottom: 2px solid rgba(6, 182, 212, 0.3) !important;
          color: #06b6d4 !important;
          font-weight: 700 !important;
          border-top: none !important;
          padding: 1rem !important;
          white-space: nowrap;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 0.5px;
        }

        .table tbody tr { border-bottom: 1px solid rgba(6, 182, 212, 0.15) !important; transition: all 0.3s; background: rgba(20, 30, 48, 0.8) !important; }
        .table tbody tr:hover { background: rgba(30, 41, 59, 0.95) !important; box-shadow: inset 0 0 15px rgba(6,182,212,0.2); }
        .table tbody td { border: none !important; padding: 1rem !important; vertical-align: middle; color: #e2e8f0 !important; background: transparent !important; }

        .category-img { width: 50px; height: 50px; border-radius: 0.5rem; object-fit: cover; border: 2px solid rgba(6,182,212,0.3); }

        .icon-btn { background: rgba(30,41,59,0.8); border: 1px solid rgba(6,182,212,0.3); color: #06b6d4; padding: 0.5rem 0.75rem; border-radius: 0.4rem; cursor: pointer; display: inline-flex; gap:0.3rem; align-items:center; }
        .icon-btn.danger { color: #ef4444; border-color: rgba(239,68,68,0.3); }
        .icon-btn:hover { background: rgba(6,182,212,0.2); border-color: rgba(6,182,212,0.6); color: #fff; }

        .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:1000 }
        .modal-content { background: rgba(30,41,59,0.95); border:1px solid var(--border-glow); padding:2rem; border-radius:1rem; max-width:600px; width:90%; max-height:90vh; overflow-y:auto }

        .form-group { margin-bottom: 1.5rem }
        .form-label { color: #cbd5e1; font-weight:600; margin-bottom:0.5rem; display:block }
        .form-control { width:100%; background: rgba(15,23,42,0.8); border:1px solid rgba(6,182,212,0.3); color:#e2e8f0; padding:0.75rem; border-radius:0.5rem }
        .form-control:focus { outline:none; border-color:var(--electric-cyan); background: rgba(15,23,42,0.95); box-shadow:0 0 0 3px rgba(6,182,212,0.1) }
        .form-control::placeholder { color: #64748b; }
        textarea.form-control { color: #e2e8f0 !important; }
        select.form-control { color: #e2e8f0 !important; }
        select.form-control option { background: rgba(30, 41, 59, 0.95); color: #e2e8f0; }
        .form-control::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #e2e8f0 !important; }
        .form-control::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #e2e8f0 !important; }

        @media (max-width:768px) { .admin-container { padding:1rem } .table { font-size:0.85rem } .category-img { width:40px; height:40px } }
      `}),r.jsxs("div",{className:"admin-container",children:[r.jsxs("div",{className:"top-navbar",children:[r.jsx("div",{children:r.jsx("h1",{className:"page-title",children:"🏷️ Brand Management"})}),r.jsx("button",{className:"add-btn",onClick:N,children:"➕ Add New Brand"})]}),s?r.jsx("div",{style:{padding:"2rem",color:"var(--electric-cyan)"},children:"⏳ Loading brands..."}):r.jsx("div",{className:"category-table-card",children:r.jsx("div",{className:"table-responsive",children:r.jsxs("table",{className:"table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{style:{width:80},children:"Image"}),r.jsx("th",{style:{width:300},children:"Brand"}),r.jsx("th",{style:{width:200},children:"Slug"}),r.jsx("th",{style:{width:200},children:"Actions"})]})}),r.jsxs("tbody",{children:[i.length===0&&r.jsx("tr",{children:r.jsx("td",{colSpan:4,style:{padding:16},children:"No brands yet"})}),i.map(R=>r.jsxs("tr",{children:[r.jsx("td",{children:R.image||R.logo?r.jsx("img",{src:Le(R.image||R.logo),alt:R.name,className:"category-img"}):r.jsx("div",{className:"category-img",style:{background:"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"},children:"No Image"})}),r.jsxs("td",{children:[r.jsx("div",{style:{fontWeight:600},children:R.name}),R.description&&r.jsx("small",{style:{color:"#94a3b8"},children:R.description})]}),r.jsx("td",{children:r.jsx("code",{style:{color:"#06b6d4"},children:R.slug})}),r.jsx("td",{children:r.jsxs("div",{style:{display:"flex",gap:8},children:[r.jsx("button",{className:"icon-btn",onClick:()=>P(R),children:"✏️ Edit"}),r.jsx("button",{className:"icon-btn danger",onClick:()=>E(R.id),children:"🗑️ Delete"})]})})]},R.id))]})]})})}),p&&r.jsx("div",{className:"modal-overlay",style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",justifyContent:"center",alignItems:"center",zIndex:1e3},onClick:()=>!b&&u(!1),children:r.jsxs("div",{className:"modal-content",style:{background:"rgba(30,41,59,0.95)",border:"1px solid var(--border-glow)",padding:24,borderRadius:12,width:"90%",maxWidth:600},onClick:R=>R.stopPropagation(),children:[r.jsx("h2",{style:{color:"#e2e8f0",marginBottom:12},children:b?"✏️ Edit Brand":"➕ Add New Brand"}),r.jsxs("form",{onSubmit:ne,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Brand Name *"}),r.jsx("input",{type:"text",className:"form-control",value:C.name,onChange:R=>W({...C,name:R.target.value}),required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Slug"}),r.jsx("input",{type:"text",className:"form-control",value:C.slug,onChange:R=>W({...C,slug:R.target.value})})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Description"}),r.jsx("textarea",{className:"form-control",rows:3,value:C.description||"",onChange:R=>W({...C,description:R.target.value})})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Brand Color"}),r.jsx("input",{type:"color",className:"form-control",style:{height:48,cursor:"pointer"},value:C.color||"",onChange:R=>W({...C,color:R.target.value})})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Image (optional)"}),r.jsx("input",{type:"file",className:"form-control",accept:"image/*",onChange:$,disabled:f}),x&&r.jsx("img",{src:x,alt:"Preview",style:{marginTop:"1rem",maxWidth:"200px",borderRadius:"0.5rem"}})]}),r.jsxs("div",{style:{display:"flex",gap:12,marginTop:16},children:[r.jsx("button",{className:"btn btn-primary",type:"submit",children:b?"Update":"Create"}),r.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>u(!1),children:"Cancel"})]})]})]})})]})]})};function jv(){const[i,d]=g.useState([]),[s,c]=g.useState(!1),[p,u]=g.useState(null),[b,v]=g.useState(!1),[f,h]=g.useState(null),[x,k]=g.useState("image"),[C,W]=g.useState(null),[G,$]=g.useState("");g.useEffect(()=>{N()},[]);const N=async()=>{c(!0),u(null);try{const H=await(await fetch(`${fe}/sliders.php`)).json();H.success?d(H.data||[]):u(H.message||"Failed to fetch sliders")}catch(H){u("Failed to fetch sliders: "+H.message)}finally{c(!1)}},P=H=>{const me=H.target.files[0];me&&(h(me),k(me.type.startsWith("video/")?"video":"image"),W(URL.createObjectURL(me)))},E=async()=>{if(!f){u("Please select a media file (image or video)");return}v(!0),u(null);try{const H=new FormData;H.append("media",f),H.append("button_link",G||"");const me=await(await fetch(`${fe}/sliders.php`,{method:"POST",body:H})).json();me.success?(h(null),W(null),k("image"),$(""),N()):u(me.error||"Failed to upload slider")}catch(H){u("Failed to upload slider: "+H.message)}finally{v(!1)}},ne=async H=>{if(window.confirm("Delete this slider?")){c(!0);try{(await(await fetch(`${fe}/sliders.php?id=${H}`,{method:"DELETE"})).json()).success&&N()}catch{u("❌ Error deleting slider")}finally{c(!1)}}},R={width:"100%",padding:"0.6rem",background:"rgba(30,41,59,0.8)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.4rem",color:"#fff",fontSize:"0.9rem",boxSizing:"border-box",fontFamily:"inherit"},T={display:"block",marginBottom:"0.4rem",color:"#06b6d4",fontWeight:"600",fontSize:"0.9rem"},Z={padding:"0.6rem 1.2rem",background:"linear-gradient(135deg,#06b6d4,#3b82f6)",color:"#fff",border:"none",borderRadius:"0.4rem",fontWeight:"600",cursor:"pointer",fontSize:"0.9rem"},L={...Z,background:"linear-gradient(135deg,#ef4444,#dc2626)"},z={marginBottom:"1rem"};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root { --cyan:#06b6d4; --blue:#3b82f6; --dark:#0f172a; --card:#1e293b; --glow:rgba(6,182,212,0.2); }
        .editor-wrap { padding:1.5rem; background:linear-gradient(135deg,#0f172a 0%,#1e293b 50%,#0f172a 100%); min-height:100vh; color:#fff; }
        .section-title { font-size:1rem; font-weight:600; color:var(--cyan); margin:0 0 1rem 0; padding-bottom:0.75rem; border-bottom:1px solid var(--glow); }
        .slider-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(250px,1fr)); gap:1rem; margin-top:1rem; }
        .slider-card { background:rgba(30,41,59,0.5); border:1px solid var(--glow); border-radius:0.5rem; overflow:hidden; transition:all 0.3s; }
        .slider-card:hover { border-color:var(--cyan); transform:translateY(-3px); box-shadow:0 8px 20px rgba(6,182,212,0.2); }
        .slider-preview { height:150px; background:#000; display:flex; align-items:center; justify-content:center; overflow:hidden; }
        .slider-preview img, .slider-preview video { width:100%; height:100%; object-fit:cover; }
        .slider-info { padding:1rem; }
        .slider-link { color:#06b6d4; text-decoration:none; font-size:0.85rem; word-break:break-all; }
        .slider-link:hover { text-decoration:underline; }
        .upload-section { background:rgba(30,41,59,0.3); border:1px solid var(--glow); border-radius:0.5rem; padding:1.5rem; margin-bottom:1.5rem; }
        .preview-box { background:#000; border-radius:0.4rem; padding:1rem; margin-top:0.75rem; }
        input[type=file] { background:rgba(30,41,59,0.8); border:1px solid rgba(6,182,212,0.2); border-radius:0.4rem; color:#fff; padding:0.5rem; width:100%; }
        input[type=file]::file-selector-button { background:linear-gradient(135deg,#06b6d4,#3b82f6); color:#fff; border:none; padding:0.4rem 0.8rem; border-radius:0.3rem; margin-right:0.5rem; cursor:pointer; }
        input[type="text"], input[type="email"], input[type="password"], input[type="number"], textarea, select { color: #fff !important; background-color: rgba(15, 23, 42, 0.8) !important; }
        input[type="text"]::placeholder, input[type="email"]::placeholder, input[type="password"]::placeholder, input[type="number"]::placeholder, textarea::placeholder { color: #94a3b8 !important; }
        input::-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #fff !important; }
        input::-webkit-autofill:focus { -webkit-box-shadow: 0 0 0 1000px rgba(15, 23, 42, 0.95) inset !important; -webkit-text-fill-color: #fff !important; }
      `}),r.jsxs("div",{className:"editor-wrap",children:[r.jsxs("div",{style:{marginBottom:"1.5rem"},children:[r.jsx("h1",{style:{color:"#06b6d4",fontSize:"1.5rem",fontWeight:"700",margin:"0 0 0.5rem 0"},children:"🖼️ Homepage Sliders"}),r.jsx("p",{style:{color:"#94a3b8",margin:"0",fontSize:"0.9rem"},children:"Manage full-screen banner images and videos for your homepage slider"})]}),p&&r.jsxs("div",{style:{padding:"0.75rem 1rem",borderRadius:"0.5rem",marginBottom:"1rem",fontWeight:"600",fontSize:"0.9rem",background:"rgba(239,68,68,0.2)",color:"#ef4444",border:"1px solid #ef4444"},children:["❌ ",p]}),r.jsxs("div",{className:"upload-section",children:[r.jsx("h3",{className:"section-title",children:"➕ Add New Slider"}),r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"},children:[r.jsxs("div",{children:[r.jsxs("div",{style:z,children:[r.jsx("label",{style:T,children:"Banner Media *"}),r.jsx("input",{type:"file",accept:"image/*,video/*",onChange:P,style:{...R,padding:"0.5rem"}}),r.jsx("small",{style:{color:"#94a3b8",fontSize:"0.8rem",display:"block",marginTop:"0.25rem"},children:"Recommended: 1920x600px images or MP4/WebM videos"})]}),r.jsxs("div",{style:z,children:[r.jsx("label",{style:T,children:"Slide Link *"}),r.jsx("input",{type:"url",placeholder:"/shop or https://site.com",value:G,onChange:H=>$(H.target.value),style:R}),r.jsx("small",{style:{color:"#94a3b8",fontSize:"0.8rem",display:"block",marginTop:"0.25rem"},children:"URL to navigate when slide is clicked"})]}),r.jsx("button",{style:Z,onClick:E,disabled:!f||b||!G,children:b?"⏳ Uploading...":"➕ Upload Banner"})]}),r.jsx("div",{children:C&&r.jsxs("div",{children:[r.jsx("label",{style:T,children:"Preview"}),r.jsx("div",{className:"preview-box",children:x==="video"?r.jsx("video",{src:C,controls:!0,style:{width:"100%",maxHeight:"200px",borderRadius:"0.3rem"}}):r.jsx("img",{src:C,alt:"Preview",style:{width:"100%",maxHeight:"200px",borderRadius:"0.3rem",objectFit:"cover"}})})]})})]})]}),r.jsxs("div",{children:[r.jsxs("h3",{className:"section-title",children:["📸 Current Sliders",r.jsx("span",{style:{fontSize:"0.8rem",background:"rgba(6,182,212,0.2)",padding:"0.2rem 0.5rem",borderRadius:"12px",marginLeft:"0.5rem"},children:i.length})]}),s?r.jsxs("div",{style:{textAlign:"center",padding:"2rem"},children:[r.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"1rem"},children:"⏳"}),r.jsx("p",{style:{color:"#94a3b8"},children:"Loading sliders..."})]}):i.length===0?r.jsxs("div",{style:{textAlign:"center",padding:"2rem",background:"rgba(30,41,59,0.3)",borderRadius:"0.5rem",border:"1px solid rgba(6,182,212,0.2)"},children:[r.jsx("div",{style:{fontSize:"2rem",marginBottom:"1rem"},children:"📭"}),r.jsx("p",{style:{color:"#94a3b8",margin:"0 0 0.5rem 0"},children:"No sliders yet"}),r.jsx("small",{style:{color:"#94a3b8"},children:"Upload your first banner above"})]}):r.jsx("div",{className:"slider-grid",children:i.map(H=>r.jsxs("div",{className:"slider-card",children:[r.jsx("div",{className:"slider-preview",children:H.video?r.jsx("video",{src:Le(H.video),muted:!0,autoPlay:!0,loop:!0,playsInline:!0,onError:()=>console.error("Video failed to load")}):r.jsx("img",{src:Le(H.image),alt:`Slider ${H.id}`,onError:me=>{me.target.src="https://via.placeholder.com/400x200?text=Image+Not+Found"}})}),r.jsxs("div",{className:"slider-info",children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.75rem"},children:[r.jsxs("small",{style:{color:"#94a3b8",fontSize:"0.75rem"},children:["ID: ",H.id]}),r.jsx("button",{style:{...L,fontSize:"0.75rem",padding:"0.3rem 0.6rem"},onClick:()=>ne(H.id),children:"🗑️ Delete"})]}),H.button_link&&r.jsx("a",{href:H.button_link,target:"_blank",rel:"noopener noreferrer",className:"slider-link",children:H.button_link})]})]},H.id))})]})]})]})}const kv=({onAddToCart:i=()=>{}})=>{const{slug:d}=Vc(),[s,c]=g.useState("newest"),[p,u]=g.useState([]),[b,v]=g.useState([]),[f,h]=g.useState(null),[x,k]=g.useState(!0),[C,W]=g.useState(!1),[G,$]=g.useState(12),N=g.useRef(null);g.useEffect(()=>{P(),E()},[d]),g.useEffect(()=>{const R=new IntersectionObserver(T=>{T[0].isIntersecting&&!C&&b.length<p.length&&(W(!0),setTimeout(()=>{$(Z=>Z+12),W(!1)},300))},{threshold:.1});return N.current&&R.observe(N.current),()=>{N.current&&R.unobserve(N.current)}},[C,b.length,p.length]),g.useEffect(()=>{let R=[...p];s==="price_low"?R.sort((T,Z)=>parseFloat(T.price)-parseFloat(Z.price)):s==="price_high"?R.sort((T,Z)=>parseFloat(Z.price)-parseFloat(T.price)):s==="rating"?R.sort((T,Z)=>(Z.rating||0)-(T.rating||0)):s==="newest"&&R.sort((T,Z)=>new Date(Z.created_at)-new Date(T.created_at)),v(R.slice(0,G))},[p,s,G]);const P=async()=>{try{const R=await(await fetch(`${mt}/brands.php?slug=${d}`)).json();R.success&&R.data&&h(R.data)}catch(R){console.error("Error fetching brand info:",R)}},E=async()=>{try{k(!0);const R=await(await fetch(`${mt}/products.php?brand=${d}&limit=1000`)).json();R.success&&Array.isArray(R.data)?(u(R.data),$(12)):u([])}catch(R){console.error("Error fetching products:",R),u([])}finally{k(!1)}},ne=(R,T)=>{R.preventDefault(),R.stopPropagation(),i(T)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .brand-hero {
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0ba0cd 100%);
          color: #fff;
          padding: 40px 20px;
          margin-bottom: 40px;
          text-align: center;
          border-radius: 8px;
        }
        .brand-hero h1 {
          font-size: 2.5rem;
          margin: 0;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
        .brand-hero-logo {
          max-height: 60px;
          margin-bottom: 15px;
          object-fit: contain;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
          margin-bottom: 40px;
        }
        .product-card {
          background: #fff;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          overflow: hidden;
          transition: all 0.3s ease;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          text-decoration: none;
          color: inherit;
          position: relative;
        }
        .product-card:hover {
          box-shadow: 0 8px 24px rgba(6, 182, 212, 0.15);
          transform: translateY(-4px);
          border-color: #06b6d4;
        }
        .product-image {
          width: 100%;
          height: 200px;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }
        .product-image img {
          max-width: 90%;
          max-height: 90%;
          object-fit: contain;
        }
        .discount-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          background: #ef4444;
          color: white;
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.75rem;
          font-weight: 700;
          z-index: 2;
        }
        .product-info {
          padding: 15px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .product-name {
          font-weight: 600;
          font-size: 0.95rem;
          margin-bottom: 8px;
          line-height: 1.3;
          color: #0f172a;
        }
        .product-price {
          font-size: 1.1rem;
          font-weight: 700;
          color: #06b6d4;
          margin-bottom: 4px;
        }
        .product-old-price {
          font-size: 0.85rem;
          color: #94a3b8;
          text-decoration: line-through;
          margin-right: 8px;
        }
        .product-rating {
          font-size: 0.8rem;
          color: #64748b;
          margin-bottom: 10px;
        }
        .product-actions {
          display: flex;
          gap: 8px;
          margin-top: auto;
        }
        .add-to-cart-btn {
          flex: 1;
          background: #06b6d4;
          color: white;
          border: none;
          padding: 8px 12px;
          border-radius: 6px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .add-to-cart-btn:hover {
          background: #0891b2;
          transform: scale(1.05);
        }
        .favorite-btn {
          width: 36px;
          height: 36px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          background: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        .favorite-btn:hover {
          border-color: #06b6d4;
          color: #06b6d4;
        }
        .loading-container {
          text-align: center;
          padding: 60px 20px;
          color: #64748b;
        }
        .no-products {
          text-align: center;
          padding: 60px 20px;
          color: #64748b;
        }
        .sort-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 30px;
          flex-wrap: wrap;
          gap: 15px;
        }
        .sort-select {
          padding: 8px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 6px;
          background: white;
          color: #0f172a;
          cursor: pointer;
          font-size: 0.9rem;
        }
        .observer-target {
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #94a3b8;
        }
      `}),r.jsxs(dr,{children:[f&&r.jsxs("div",{className:"brand-hero",children:[f.image&&r.jsx("img",{src:Le(f.image),alt:f.name,className:"brand-hero-logo",onError:R=>{R.target.style.display="none"}}),r.jsx("h1",{children:f.name}),f.description&&r.jsx("p",{style:{marginTop:"10px",marginBottom:"0",fontSize:"0.95rem",opacity:.9},children:f.description})]}),r.jsxs("div",{className:"sort-container",children:[r.jsxs("h3",{style:{margin:0,color:"#0f172a"},children:[p.length," Product",p.length!==1?"s":""]}),r.jsxs("select",{className:"sort-select",value:s,onChange:R=>c(R.target.value),children:[r.jsx("option",{value:"newest",children:"Newest"}),r.jsx("option",{value:"price_low",children:"Price: Low to High"}),r.jsx("option",{value:"price_high",children:"Price: High to Low"}),r.jsx("option",{value:"rating",children:"Highest Rated"})]})]}),x?r.jsx("div",{className:"loading-container",children:r.jsx("p",{children:"Loading products..."})}):p.length===0?r.jsx("div",{className:"no-products",children:r.jsx("p",{children:"No products found for this brand."})}):r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"products-grid",children:b.map(R=>{const T=R.seo_url||R.slug||R.id,Z=R.old_price||R.compare_price,L=R.discount_percentage>0?R.discount_percentage:Z&&R.price?Math.round((parseFloat(Z)-parseFloat(R.price))/parseFloat(Z)*100):0;return r.jsxs("a",{href:`/product/${T}`,className:"product-card",style:{textDecoration:"none"},children:[r.jsxs("div",{className:"product-image",children:[L>0&&r.jsxs("span",{className:"discount-badge",children:[L,"% OFF"]}),r.jsx("img",{src:Le(R.image)||"https://via.placeholder.com/300",alt:R.name,onError:z=>{z.target.src="https://via.placeholder.com/300"}})]}),r.jsxs("div",{className:"product-info",children:[r.jsx("div",{className:"product-name",children:R.name}),r.jsxs("div",{className:"product-price",children:["₹",parseFloat(R.price).toFixed(2),Z&&r.jsxs("span",{className:"product-old-price",children:["₹",parseFloat(Z).toFixed(2)]})]}),R.rating&&r.jsxs("div",{className:"product-rating",children:[r.jsx(Tg,{style:{color:"#fbbf24",marginRight:"4px"},size:12}),R.rating," (",R.reviews_count||0," reviews)"]}),r.jsxs("div",{className:"product-actions",children:[r.jsx("button",{className:"add-to-cart-btn",onClick:z=>ne(z,R),children:"🛒 Add to Cart"}),r.jsx("button",{className:"favorite-btn",onClick:z=>z.preventDefault(),children:r.jsx(Eg,{size:16})})]})]})]},R.id)})}),b.length<p.length&&r.jsx("div",{className:"observer-target",ref:N,children:"Loading more..."})]})]})]})},Sv=({onClose:i,items:d=[],onRemoveItem:s,onUpdateQuantity:c})=>{const p=At(),u=d.reduce((h,x)=>{const k=parseFloat(x.price)||0,C=parseInt(x.quantity)||1;return h+k*C},0),b=u>500?0:50,v=u+b,f=()=>{if(d.length===0){alert("⚠️ Your cart is empty!");return}localStorage.setItem("cart",JSON.stringify(d)),i(),p("/checkout")};return r.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:9999,display:"flex",justifyContent:"flex-end"},onClick:i,children:r.jsxs("div",{style:{background:"white",width:"100%",maxWidth:"420px",height:"100%",overflowY:"auto",animation:"slideIn 0.3s ease-out",boxShadow:"-8px 0 25px rgba(0,0,0,0.2)"},onClick:h=>h.stopPropagation(),children:[r.jsx("style",{children:`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to   { transform: translateX(0); }
          }
          .qty-btn {
            width: 34px; height: 34px;
            background: #f1f3f5; border: none;
            border-radius: 6px; font-size: 1.1rem;
            cursor: pointer; transition: 0.15s;
          }
          .qty-btn:hover { background: #e2e6ea; }
          .qty-btn:disabled { opacity: 0.4; cursor: not-allowed; }
        `}),r.jsxs("div",{style:{background:"linear-gradient(135deg, #667eea, #764ba2)",color:"white",padding:"1.2rem 1.5rem",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:5},children:[r.jsxs("h5",{style:{margin:0,fontWeight:600},children:["🛒 Your Cart (",d.length,")"]}),r.jsx("button",{onClick:i,style:{background:"none",border:"none",color:"white",cursor:"pointer",display:"flex",alignItems:"center"},children:r.jsx(yg,{size:26})})]}),r.jsx("div",{style:{padding:"1.25rem"},children:d.length===0?r.jsxs("div",{style:{textAlign:"center",padding:"3rem 1rem"},children:[r.jsx("div",{style:{fontSize:"3.5rem",marginBottom:"1.5rem",opacity:.3},children:"📦"}),r.jsx("h4",{style:{margin:"0 0 0.75rem",color:"#1f3a87",fontWeight:"700"},children:"Your Cart is Empty"}),r.jsx("p",{style:{color:"#666",fontSize:"0.95rem",marginBottom:"2rem"},children:"Browse our collection of quality electrical products"}),r.jsx("button",{onClick:()=>{i(),p("/shop")},style:{padding:"0.85rem 1.5rem",background:"linear-gradient(135deg, #1f3a87, #0ba0cd)",color:"white",border:"none",borderRadius:"6px",fontWeight:"600",cursor:"pointer",fontSize:"0.95rem",transition:"all 0.3s ease"},onMouseEnter:h=>{h.target.style.transform="translateY(-2px)",h.target.style.boxShadow="0 6px 20px rgba(31, 58, 135, 0.3)"},onMouseLeave:h=>{h.target.style.transform="translateY(0)",h.target.style.boxShadow="none"},children:"Continue Shopping"})]}):d.map((h,x)=>{const k=parseFloat(h.price)||0,C=parseInt(h.quantity)||1;return r.jsxs("div",{style:{display:"flex",gap:"1rem",padding:"1rem 0",borderBottom:"1px solid #eee"},children:[r.jsx("img",{src:h.image||"https://via.placeholder.com/90",alt:h.name||"Product",style:{width:"90px",height:"90px",objectFit:"cover",borderRadius:"10px",background:"#f8f9fa"},onError:W=>{W.target.src="https://via.placeholder.com/90?text=No+Image"}}),r.jsxs("div",{style:{flex:1},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[r.jsx("h6",{style:{margin:"0 0 0.4rem",fontSize:"1.05rem"},children:h.name||"Unknown Product"}),r.jsx("button",{onClick:()=>s(x),style:{background:"none",border:"none",color:"#e74c3c",cursor:"pointer",display:"flex",alignItems:"center"},title:"Remove item",children:r.jsx(xg,{size:18})})]}),r.jsxs("div",{style:{color:"#667eea",fontWeight:600,marginBottom:"0.6rem"},children:["₹",k.toFixed(2)]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.8rem"},children:[r.jsx("button",{className:"qty-btn",onClick:()=>c(x,Math.max(1,C-1)),disabled:C<=1,title:"Decrease quantity",children:r.jsx(p1,{size:16})}),r.jsx("span",{style:{minWidth:"30px",textAlign:"center",fontWeight:600},children:C}),r.jsx("button",{className:"qty-btn",onClick:()=>c(x,C+1),title:"Increase quantity",children:r.jsx(g1,{size:16})})]})]})]},h.id||x)})}),d.length>0&&r.jsxs("div",{style:{padding:"1.25rem",borderTop:"1px solid #e9ecef",background:"#f8f9fa",position:"sticky",bottom:0},children:[r.jsxs("div",{style:{marginBottom:"1rem"},children:[r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.4rem"},children:[r.jsx("span",{children:"Subtotal"}),r.jsxs("span",{style:{fontWeight:600},children:["₹",u.toFixed(2)]})]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.8rem"},children:[r.jsx("span",{children:"Shipping"}),r.jsx("span",{style:{color:b===0?"#27ae60":"#333",fontWeight:600},children:b===0?"FREE 🎉":`₹${b.toFixed(2)}`})]}),u<500&&u>0&&r.jsxs("small",{style:{color:"#e67e22",display:"block",marginTop:"0.5rem"},children:["💡 Add ₹",(500-u).toFixed(2)," more for free shipping!"]}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"1.35rem",fontWeight:700,marginTop:"1.2rem",paddingTop:"1rem",borderTop:"1px dashed #ccc"},children:[r.jsx("span",{children:"Total"}),r.jsxs("span",{style:{color:"#667eea"},children:["₹",v.toFixed(2)]})]})]}),r.jsx("button",{style:{width:"100%",padding:"14px",background:"linear-gradient(135deg, #667eea, #764ba2)",color:"white",border:"none",borderRadius:"10px",fontSize:"1.05rem",fontWeight:600,marginBottom:"0.8rem",cursor:"pointer",transition:"transform 0.2s, box-shadow 0.2s"},onClick:f,onMouseEnter:h=>{h.target.style.transform="translateY(-2px)",h.target.style.boxShadow="0 8px 20px rgba(102, 126, 234, 0.4)"},onMouseLeave:h=>{h.target.style.transform="translateY(0)",h.target.style.boxShadow="none"},children:"Proceed to Checkout →"}),r.jsx("button",{onClick:i,style:{width:"100%",padding:"12px",background:"white",color:"#667eea",border:"2px solid #667eea",borderRadius:"10px",fontWeight:600,cursor:"pointer",transition:"all 0.2s"},onMouseEnter:h=>{h.target.style.background="#f8f9ff"},onMouseLeave:h=>{h.target.style.background="white"},children:"Continue Shopping"})]})]})})},Nv=({onClose:i})=>{const d=At();return g.useEffect(()=>{localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId")?(i(),d("/my-orders")):(i(),d("/login"))},[d,i]),null};function Cv(){const i=At(),[d,s]=g.useState({name:"",email:"",password:"",phone:""}),[c,p]=g.useState(!1),[u,b]=g.useState(!1),v=async f=>{if(f.preventDefault(),!d.name||!d.email||!d.password||!d.phone){alert("⚠️ Please fill all fields!");return}if(d.password.length<6){alert("⚠️ Password must be at least 6 characters!");return}p(!0);try{const h=await(await fetch("http://localhost:8000/api/register.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)})).json();h.success?(alert("✅ "+h.message+`

Redirecting to login...`),s({name:"",email:"",password:"",phone:""}),setTimeout(()=>i("/login"),1500)):alert("❌ "+h.message)}catch(h){alert(`❌ Registration failed!

Please make sure:
1. PHP server is running (php -S localhost:8000)
2. MySQL is running
3. Database is set up

Error: `+h.message),console.error(h)}finally{p(!1)}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .register-page {
          min-height: 100vh;
        //   background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .register-page::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: float 20s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(-30px, -30px) rotate(90deg); }
          50% { transform: translate(-60px, 30px) rotate(180deg); }
          75% { transform: translate(-30px, 60px) rotate(270deg); }
        }

        .register-container {
          width: 100%;
          max-width: 480px;
          position: relative;
          z-index: 1;
        }

        .register-card {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 3rem 2.5rem;
          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(255, 255, 255, 0.1) inset;
          border: 2px solid rgba(255, 255, 255, 0.2);
          position: relative;
        }

        .register-card::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
        //   background: linear-gradient(135deg, #1f3a87, #0ba0cd, #1f3a87);
          border-radius: 24px;
          z-index: -1;
          opacity: 0.5;
          filter: blur(10px);
        }

        .register-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .register-icon-wrapper {
          width: 90px;
          height: 90px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(31, 58, 135, 0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .register-icon {
          color: white;
        }

        .register-title {
          font-size: 2.2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 0.5rem;
          position: relative;
          padding-bottom: 12px;
        }

        .register-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border-radius: 2px;
        }

        .register-subtitle {
          color: #666;
          font-size: 0.95rem;
          margin: 1rem 0 0;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #1f3a87;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          letter-spacing: 0.3px;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #0ba0cd;
          z-index: 1;
        }

        .form-input {
          width: 100%;
          padding: 0.95rem 1rem 0.95rem 3rem;
          border: 2px solid #e0f0f7;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
          background: white;
        }

        .form-input:focus {
          outline: none;
          border-color: #0ba0cd;
          box-shadow: 0 0 0 4px rgba(11, 160, 205, 0.1);
          transform: translateY(-1px);
        }

        .form-input:hover {
          border-color: #0ba0cd;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #666;
          padding: 0.5rem;
          transition: all 0.3s ease;
        }

        .password-toggle:hover {
          color: #0ba0cd;
          transform: translateY(-50%) scale(1.1);
        }

        .btn-register {
          width: 100%;
          padding: 1.1rem;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border: none;
          border-radius: 12px;
          color: white;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 0.5rem;
          box-shadow: 0 8px 20px rgba(31, 58, 135, 0.3);
          letter-spacing: 0.5px;
        }

        .btn-register:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(31, 58, 135, 0.4);
        }

        .btn-register:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-register:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .divider {
          text-align: center;
          margin: 2rem 0;
          position: relative;
        }

        .divider::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #e0f0f7, transparent);
        }

        .divider span {
          background: rgba(255, 255, 255, 0.98);
          padding: 0 1rem;
          color: #666;
          font-size: 0.85rem;
          position: relative;
          font-weight: 500;
        }

        .login-link {
          text-align: center;
          margin-top: 1.5rem;
          color: #666;
          font-size: 0.95rem;
        }

        .login-link a {
          color: #0ba0cd;
          text-decoration: none;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .login-link a:hover {
          color: #1f3a87;
          text-decoration: underline;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 2px solid #e0f0f7;
        }

        .feature-item {
          text-align: center;
          font-size: 0.8rem;
          color: #666;
          transition: all 0.3s ease;
          padding: 0.5rem;
          border-radius: 8px;
        }

        .feature-item:hover {
          background: #e0f0f7;
          transform: translateY(-2px);
        }

        .feature-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 0.5rem;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border-radius: 50%;
          color: white;
          box-shadow: 0 4px 12px rgba(31, 58, 135, 0.2);
        }

        .feature-text {
          font-weight: 600;
          color: #1f3a87;
        }

        @media (max-width: 576px) {
          .register-card {
            padding: 2rem 1.5rem;
          }

          .register-title {
            font-size: 1.75rem;
          }

          .features {
            grid-template-columns: 1fr;
          }
        }
      `}),r.jsx("div",{className:"register-page",children:r.jsx("div",{className:"register-container",children:r.jsxs("div",{className:"register-card",children:[r.jsxs("div",{className:"register-header",children:[r.jsx("div",{className:"register-icon-wrapper",children:r.jsx(vg,{size:48,className:"register-icon",strokeWidth:2})}),r.jsx("h1",{className:"register-title",children:"Create Account"}),r.jsx("p",{className:"register-subtitle",children:"Join Elecrifit and start shopping premium electronics!"})]}),r.jsxs("form",{onSubmit:v,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Full Name"}),r.jsxs("div",{className:"input-wrapper",children:[r.jsx(Ic,{size:20,className:"input-icon"}),r.jsx("input",{type:"text",className:"form-input",placeholder:"Enter your full name",value:d.name,onChange:f=>s({...d,name:f.target.value}),disabled:c})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Email Address"}),r.jsxs("div",{className:"input-wrapper",children:[r.jsx(Qc,{size:20,className:"input-icon"}),r.jsx("input",{type:"email",className:"form-input",placeholder:"your.email@example.com",value:d.email,onChange:f=>s({...d,email:f.target.value}),disabled:c})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Phone Number"}),r.jsxs("div",{className:"input-wrapper",children:[r.jsx(hg,{size:20,className:"input-icon"}),r.jsx("input",{type:"tel",className:"form-input",placeholder:"+91 98765 43210",value:d.phone,onChange:f=>s({...d,phone:f.target.value}),disabled:c})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Password"}),r.jsxs("div",{className:"input-wrapper",children:[r.jsx(gg,{size:20,className:"input-icon"}),r.jsx("input",{type:u?"text":"password",className:"form-input",placeholder:"Create a strong password",value:d.password,onChange:f=>s({...d,password:f.target.value}),disabled:c}),r.jsx("button",{type:"button",className:"password-toggle",onClick:()=>b(!u),children:u?r.jsx(pg,{size:20}):r.jsx(mg,{size:20})})]})]}),r.jsx("button",{type:"submit",className:"btn-register",disabled:c,children:c?"⏳ Creating Account...":"🚀 Create Account"})]}),r.jsx("div",{className:"divider",children:r.jsx("span",{children:"OR"})}),r.jsxs("div",{className:"login-link",children:["Already have an account?"," ",r.jsx("a",{onClick:()=>i("/login"),children:"Login here"})]})]})})})]})}function zv(){const i=At(),[d,s]=g.useState(""),[c,p]=g.useState(""),[u,b]=g.useState(!1),[v,f]=g.useState(!1),h=async x=>{if(x.preventDefault(),!d||!c){alert("⚠️ Please fill all fields!");return}b(!0);try{const k=await(await fetch("http://localhost:8000/api/login.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:d,password:c})})).json();k.success?(localStorage.setItem("user",JSON.stringify(k.user)),localStorage.setItem("userId",k.user.id),localStorage.setItem("userLoggedIn","true"),localStorage.setItem("userEmail",k.user.email),alert("✅ Login successful!"),k.user.role==="admin"?i("/admin/dashboard"):i("/")):alert("❌ "+k.message)}catch(k){alert(`❌ Login failed!

Please make sure:
1. PHP server is running (php -S localhost:8000)
2. MySQL is running
3. Database is set up

Error: `+k.message),console.error(k)}finally{b(!1)}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .login-page {
          min-height: 100vh;
        //   background: linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 3rem 1rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .login-page::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: float 20s infinite ease-in-out;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(90deg); }
          50% { transform: translate(60px, 30px) rotate(180deg); }
          75% { transform: translate(30px, 60px) rotate(270deg); }
        }

        .login-container {
          width: 100%;
          max-width: 450px;
          position: relative;
          z-index: 1;
        }

        .login-card {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 3rem 2.5rem;
          box-shadow:
            0 20px 60px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(255, 255, 255, 0.1) inset;
          border: 2px solid rgba(255, 255, 255, 0.2);
          position: relative;
        }

        .login-card::before {
          content: '';
          position: absolute;
          top: -2px;
          left: -2px;
          right: -2px;
          bottom: -2px;
        //   background: linear-gradient(135deg, #1f3a87, #0ba0cd, #1f3a87);
          border-radius: 24px;
          z-index: -1;
          opacity: 0.5;
          filter: blur(10px);
        }

        .login-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }

        .login-icon-wrapper {
          width: 90px;
          height: 90px;
          margin: 0 auto 1.5rem;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 24px rgba(31, 58, 135, 0.3);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }

        .login-icon {
          color: white;
        }

        .login-title {
          font-size: 2.2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0 0 0.5rem;
          position: relative;
          padding-bottom: 12px;
        }

        .login-title::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border-radius: 2px;
        }

        .login-subtitle {
          color: #666;
          font-size: 0.95rem;
          margin: 1rem 0 0;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          font-weight: 600;
          color: #1f3a87;
          margin-bottom: 0.5rem;
          font-size: 0.9rem;
          letter-spacing: 0.3px;
        }

        .input-wrapper {
          position: relative;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: #0ba0cd;
          z-index: 1;
        }

        .form-input {
          width: 100%;
          padding: 0.95rem 1rem 0.95rem 3rem;
          border: 2px solid #e0f0f7;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
          background: white;
        }

        .form-input:focus {
          outline: none;
          border-color: #0ba0cd;
          box-shadow: 0 0 0 4px rgba(11, 160, 205, 0.1);
          transform: translateY(-1px);
        }

        .form-input:hover {
          border-color: #0ba0cd;
        }

        .password-toggle {
          position: absolute;
          right: 1rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          color: #666;
          padding: 0.5rem;
          transition: all 0.3s ease;
        }

        .password-toggle:hover {
          color: #0ba0cd;
          transform: translateY(-50%) scale(1.1);
        }

        .forgot-password {
          text-align: right;
          margin-top: 0.5rem;
        }

        .forgot-password a {
          color: #0ba0cd;
          text-decoration: none;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .forgot-password a:hover {
          color: #1f3a87;
          text-decoration: underline;
        }

        .btn-login {
          width: 100%;
          padding: 1.1rem;
          background: linear-gradient(90deg, #1f3a87, #0ba0cd);
          border: none;
          border-radius: 12px;
          color: white;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 1rem;
          box-shadow: 0 8px 20px rgba(31, 58, 135, 0.3);
          letter-spacing: 0.5px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .btn-login:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 32px rgba(31, 58, 135, 0.4);
        }

        .btn-login:active:not(:disabled) {
          transform: translateY(0);
        }

        .btn-login:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .divider {
          text-align: center;
          margin: 2rem 0;
          position: relative;
        }

        .divider::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, transparent, #e0f0f7, transparent);
        }

        .divider span {
          background: rgba(255, 255, 255, 0.98);
          padding: 0 1rem;
          color: #666;
          font-size: 0.85rem;
          position: relative;
          font-weight: 500;
        }

        .register-link {
          text-align: center;
          margin-top: 1.5rem;
          color: #666;
          font-size: 0.95rem;
        }

        .register-link a {
          color: #0ba0cd;
          text-decoration: none;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .register-link a:hover {
          color: #1f3a87;
          text-decoration: underline;
        }

        .features {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 2px solid #e0f0f7;
        }

        .feature-item {
          text-align: center;
          font-size: 0.8rem;
          color: #666;
          transition: all 0.3s ease;
          padding: 0.5rem;
          border-radius: 8px;
        }

        .feature-item:hover {
          background: #e0f0f7;
          transform: translateY(-2px);
        }

        .feature-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 0.5rem;
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #1f3a87, #0ba0cd);
          border-radius: 50%;
          color: white;
          box-shadow: 0 4px 12px rgba(31, 58, 135, 0.2);
        }

        .feature-text {
          font-weight: 600;
          color: #1f3a87;
        }

        @media (max-width: 576px) {
          .login-card {
            padding: 2rem 1.5rem;
          }

          .login-title {
            font-size: 1.75rem;
          }

          .features {
            grid-template-columns: 1fr;
          }
        }
      `}),r.jsx("div",{className:"login-page",children:r.jsx("div",{className:"login-container",children:r.jsxs("div",{className:"login-card",children:[r.jsxs("div",{className:"login-header",children:[r.jsx("div",{className:"login-icon-wrapper",children:r.jsx(vg,{size:48,className:"login-icon",strokeWidth:2})}),r.jsx("h1",{className:"login-title",children:"Welcome Back"}),r.jsx("p",{className:"login-subtitle",children:"Login to continue shopping at Elecrifit!"})]}),r.jsxs("form",{onSubmit:h,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Email Address"}),r.jsxs("div",{className:"input-wrapper",children:[r.jsx(Qc,{size:20,className:"input-icon"}),r.jsx("input",{type:"email",className:"form-input",placeholder:"your.email@example.com",value:d,onChange:x=>s(x.target.value),disabled:u})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",children:"Password"}),r.jsxs("div",{className:"input-wrapper",children:[r.jsx(gg,{size:20,className:"input-icon"}),r.jsx("input",{type:v?"text":"password",className:"form-input",placeholder:"Enter your password",value:c,onChange:x=>p(x.target.value),disabled:u}),r.jsx("button",{type:"button",className:"password-toggle",onClick:()=>f(!v),children:v?r.jsx(pg,{size:20}):r.jsx(mg,{size:20})})]}),r.jsx("div",{className:"forgot-password",children:r.jsx("a",{onClick:()=>i("/forgot-password"),children:"Forgot Password?"})})]}),r.jsx("button",{type:"submit",className:"btn-login",disabled:u,children:u?r.jsx(r.Fragment,{children:"⏳ Logging in..."}):r.jsxs(r.Fragment,{children:[r.jsx(o1,{size:20}),"Login"]})})]}),r.jsx("div",{className:"divider",children:r.jsx("span",{children:"OR"})}),r.jsxs("div",{className:"register-link",children:["Don't have an account?"," ",r.jsx("a",{onClick:()=>i("/register"),children:"Register here"})]})]})})})]})}const Ev=()=>{const i=wr();return g.useEffect(()=>{window.scrollTo(0,0)},[i.pathname]),null},Tv=({children:i,...d})=>r.jsxs(r.Fragment,{children:[r.jsx(M1,{...d}),r.jsx("main",{children:i}),r.jsx(B1,{})]}),_v=()=>{const[i,d]=g.useState(!1),[s,c]=g.useState("dashboard"),[p,u]=g.useState(!1),[b,v]=g.useState(!1),[f,h]=g.useState([]),[x,k]=g.useState(""),C=$=>{const N=JSON.parse(localStorage.getItem("cart")||"[]"),P=N.findIndex(E=>E.product_id===$.id);P>=0?N[P].quantity+=1:N.push({product_id:$.id,name:$.name,price:$.price,quantity:1,image:$.image,sku:$.sku}),localStorage.setItem("cart",JSON.stringify(N)),h(N),alert("✅ Product added to cart!")},W=$=>{const N=JSON.parse(localStorage.getItem("cart")||"[]");N.splice($,1),localStorage.setItem("cart",JSON.stringify(N)),h(N)},G={onProfileClick:()=>v(!0),onSearch:$=>k($),cartCount:JSON.parse(localStorage.getItem("cart")||"[]").length};return r.jsxs(Nx,{basename:"/",children:[r.jsx(Ev,{}),r.jsx("a",{href:"https://wa.me/1234567890",target:"_blank",rel:"noopener noreferrer",style:{position:"fixed",bottom:"30px",right:"30px",width:"60px",height:"60px",borderRadius:"50%",backgroundColor:"#25d366",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"32px",textDecoration:"none",boxShadow:"0 8px 25px rgba(37, 211, 102, 0.3)",zIndex:999,transition:"all 0.3s ease",cursor:"pointer"},onMouseEnter:$=>{$.target.style.transform="scale(1.15)",$.target.style.boxShadow="0 12px 35px rgba(37, 211, 102, 0.4)"},onMouseLeave:$=>{$.target.style.transform="scale(1)",$.target.style.boxShadow="0 8px 25px rgba(37, 211, 102, 0.3)"},title:"Chat with us on WhatsApp",children:"💬"}),p&&r.jsx(Sv,{items:f,onClose:()=>u(!1),onRemoveItem:W}),b&&r.jsx(Nv,{onClose:()=>v(!1)}),r.jsxs(ex,{children:[r.jsxs(Te,{element:r.jsx(Tv,{...G,children:r.jsx(bf,{})}),children:[r.jsx(Te,{path:"/",element:r.jsx(q1,{onAddToCart:C})}),r.jsx(Te,{path:"/product/:id",element:r.jsx(Af,{onAddToCart:C})}),r.jsx(Te,{path:"/productdetail",element:r.jsx(Af,{onAddToCart:C})}),r.jsx(Te,{path:"/cart",element:r.jsx(By,{})}),r.jsx(Te,{path:"/checkout",element:r.jsx(Hy,{})}),r.jsx(Te,{path:"/my-orders",element:r.jsx(Uy,{})}),r.jsx(Te,{path:"/orderhistory",element:r.jsx(qy,{})}),r.jsx(Te,{path:"/shop",element:r.jsx(My,{onAddToCart:C})}),r.jsx(Te,{path:"/brands/:slug",element:r.jsx(kv,{onAddToCart:C})}),r.jsx(Te,{path:"/categories/:slug",element:r.jsx(Rf,{})}),r.jsx(Te,{path:"/categories",element:r.jsx(Rf,{})}),r.jsx(Te,{path:"/contactus",element:r.jsx(Yy,{})}),r.jsx(Te,{path:"/search",element:r.jsx(Vy,{query:x,onAddToCart:C})}),r.jsx(Te,{path:"/about",element:r.jsx(Jy,{})}),r.jsx(Te,{path:"/terms",element:r.jsx(Ky,{})}),r.jsx(Te,{path:"/privacy",element:r.jsx(Xy,{})}),r.jsx(Te,{path:"/faq",element:r.jsx(Zy,{})}),r.jsx(Te,{path:"/favorites",element:r.jsx(Qy,{})}),r.jsx(Te,{path:"/register",element:r.jsx(Cv,{})}),r.jsx(Te,{path:"/login",element:r.jsx(zv,{})})]}),r.jsx(Te,{path:"/manage",element:r.jsx(Qb,{to:"/admin/login",replace:!0})}),r.jsx(Te,{path:"/admin/login",element:r.jsx(yv,{})}),r.jsxs(Te,{path:"/admin/*",element:r.jsx(xv,{children:r.jsx(bf,{})}),children:[r.jsx(Te,{path:"dashboard",element:r.jsx(Pc,{})}),r.jsx(Te,{path:"frontend-editor",element:r.jsx(vv,{})}),r.jsx(Te,{path:"sliders",element:r.jsx(jv,{})}),r.jsx(Te,{path:"products",element:r.jsx(Ff,{})}),r.jsx(Te,{path:"categories",element:r.jsx($f,{})}),r.jsx(Te,{path:"orders",element:r.jsx(Df,{})}),r.jsx(Te,{path:"users",element:r.jsx(Wf,{})}),r.jsx(Te,{path:"coupons",element:r.jsx(Mf,{})}),r.jsx(Te,{path:"shipping",element:r.jsx(Bf,{})}),r.jsx(Te,{path:"payments",element:r.jsx(Hf,{})}),r.jsx(Te,{path:"emails",element:r.jsx(Uf,{})}),r.jsx(Te,{path:"brands",element:r.jsx(wv,{})})]}),r.jsx(Te,{path:"/backend",element:r.jsx(Pc,{})}),r.jsx(Te,{path:"/dashboard",element:r.jsx(Pc,{})}),r.jsx(Te,{path:"/products",element:r.jsx(Ff,{})}),r.jsx(Te,{path:"/coupons",element:r.jsx(Mf,{})}),r.jsx(Te,{path:"/shipping",element:r.jsx(Bf,{})}),r.jsx(Te,{path:"/payments",element:r.jsx(Hf,{})}),r.jsx(Te,{path:"/emails",element:r.jsx(Uf,{})}),r.jsx(Te,{path:"/orders",element:r.jsx(Df,{})}),r.jsx(Te,{path:"/user",element:r.jsx(Wf,{})}),r.jsx(Te,{path:"/category",element:r.jsx($f,{})})]})]})};eb.createRoot(document.getElementById("root")).render(r.jsx(g.StrictMode,{children:r.jsx(_v,{})}));
