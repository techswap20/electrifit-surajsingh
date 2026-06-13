(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))d(u);new MutationObserver(u=>{for(const p of u)if(p.type==="childList")for(const x of p.addedNodes)x.tagName==="LINK"&&x.rel==="modulepreload"&&d(x)}).observe(document,{childList:!0,subtree:!0});function c(u){const p={};return u.integrity&&(p.integrity=u.integrity),u.referrerPolicy&&(p.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?p.credentials="include":u.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function d(u){if(u.ep)return;u.ep=!0;const p=c(u);fetch(u.href,p)}})();function Oi(l){return l&&l.__esModule&&Object.prototype.hasOwnProperty.call(l,"default")?l.default:l}var xc={exports:{}},ki={};var af;function G0(){if(af)return ki;af=1;var l=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function c(d,u,p){var x=null;if(p!==void 0&&(x=""+p),u.key!==void 0&&(x=""+u.key),"key"in u){p={};for(var y in u)y!=="key"&&(p[y]=u[y])}else p=u;return u=p.ref,{$$typeof:l,type:d,key:x,ref:u!==void 0?u:null,props:p}}return ki.Fragment=s,ki.jsx=c,ki.jsxs=c,ki}var rf;function X0(){return rf||(rf=1,xc.exports=G0()),xc.exports}var a=X0(),yc={exports:{}},Re={};var nf;function V0(){if(nf)return Re;nf=1;var l=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),c=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),x=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),j=Symbol.for("react.activity"),k=Symbol.iterator;function D(S){return S===null||typeof S!="object"?null:(S=k&&S[k]||S["@@iterator"],typeof S=="function"?S:null)}var W={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},V=Object.assign,C={};function E(S,L,ee){this.props=S,this.context=L,this.refs=C,this.updater=ee||W}E.prototype.isReactComponent={},E.prototype.setState=function(S,L){if(typeof S!="object"&&typeof S!="function"&&S!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,S,L,"setState")},E.prototype.forceUpdate=function(S){this.updater.enqueueForceUpdate(this,S,"forceUpdate")};function T(){}T.prototype=E.prototype;function I(S,L,ee){this.props=S,this.context=L,this.refs=C,this.updater=ee||W}var O=I.prototype=new T;O.constructor=I,V(O,E.prototype),O.isPureReactComponent=!0;var z=Array.isArray;function re(){}var R={H:null,A:null,T:null,S:null},A=Object.prototype.hasOwnProperty;function Y(S,L,ee){var de=ee.ref;return{$$typeof:l,type:S,key:L,ref:de!==void 0?de:null,props:ee}}function le(S,L){return Y(S.type,L,S.props)}function je(S){return typeof S=="object"&&S!==null&&S.$$typeof===l}function Ne(S){var L={"=":"=0",":":"=2"};return"$"+S.replace(/[=:]/g,function(ee){return L[ee]})}var K=/\/+/g;function Se(S,L){return typeof S=="object"&&S!==null&&S.key!=null?Ne(""+S.key):L.toString(36)}function xe(S){switch(S.status){case"fulfilled":return S.value;case"rejected":throw S.reason;default:switch(typeof S.status=="string"?S.then(re,re):(S.status="pending",S.then(function(L){S.status==="pending"&&(S.status="fulfilled",S.value=L)},function(L){S.status==="pending"&&(S.status="rejected",S.reason=L)})),S.status){case"fulfilled":return S.value;case"rejected":throw S.reason}}throw S}function F(S,L,ee,de,X){var fe=typeof S;(fe==="undefined"||fe==="boolean")&&(S=null);var Z=!1;if(S===null)Z=!0;else switch(fe){case"bigint":case"string":case"number":Z=!0;break;case"object":switch(S.$$typeof){case l:case s:Z=!0;break;case b:return Z=S._init,F(Z(S._payload),L,ee,de,X)}}if(Z)return X=X(S),Z=de===""?"."+Se(S,0):de,z(X)?(ee="",Z!=null&&(ee=Z.replace(K,"$&/")+"/"),F(X,L,ee,"",function(Je){return Je})):X!=null&&(je(X)&&(X=le(X,ee+(X.key==null||S&&S.key===X.key?"":(""+X.key).replace(K,"$&/")+"/")+Z)),L.push(X)),1;Z=0;var Te=de===""?".":de+":";if(z(S))for(var ue=0;ue<S.length;ue++)de=S[ue],fe=Te+Se(de,ue),Z+=F(de,L,ee,fe,X);else if(ue=D(S),typeof ue=="function")for(S=ue.call(S),ue=0;!(de=S.next()).done;)de=de.value,fe=Te+Se(de,ue++),Z+=F(de,L,ee,fe,X);else if(fe==="object"){if(typeof S.then=="function")return F(xe(S),L,ee,de,X);throw L=String(S),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(S).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.")}return Z}function se(S,L,ee){if(S==null)return S;var de=[],X=0;return F(S,de,"","",function(fe){return L.call(ee,fe,X++)}),de}function me(S){if(S._status===-1){var L=S._result;L=L(),L.then(function(ee){(S._status===0||S._status===-1)&&(S._status=1,S._result=ee)},function(ee){(S._status===0||S._status===-1)&&(S._status=2,S._result=ee)}),S._status===-1&&(S._status=0,S._result=L)}if(S._status===1)return S._result.default;throw S._result}var ae=typeof reportError=="function"?reportError:function(S){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var L=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof S=="object"&&S!==null&&typeof S.message=="string"?String(S.message):String(S),error:S});if(!window.dispatchEvent(L))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",S);return}console.error(S)},J={map:se,forEach:function(S,L,ee){se(S,function(){L.apply(this,arguments)},ee)},count:function(S){var L=0;return se(S,function(){L++}),L},toArray:function(S){return se(S,function(L){return L})||[]},only:function(S){if(!je(S))throw Error("React.Children.only expected to receive a single React element child.");return S}};return Re.Activity=j,Re.Children=J,Re.Component=E,Re.Fragment=c,Re.Profiler=u,Re.PureComponent=I,Re.StrictMode=d,Re.Suspense=f,Re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=R,Re.__COMPILER_RUNTIME={__proto__:null,c:function(S){return R.H.useMemoCache(S)}},Re.cache=function(S){return function(){return S.apply(null,arguments)}},Re.cacheSignal=function(){return null},Re.cloneElement=function(S,L,ee){if(S==null)throw Error("The argument must be a React element, but you passed "+S+".");var de=V({},S.props),X=S.key;if(L!=null)for(fe in L.key!==void 0&&(X=""+L.key),L)!A.call(L,fe)||fe==="key"||fe==="__self"||fe==="__source"||fe==="ref"&&L.ref===void 0||(de[fe]=L[fe]);var fe=arguments.length-2;if(fe===1)de.children=ee;else if(1<fe){for(var Z=Array(fe),Te=0;Te<fe;Te++)Z[Te]=arguments[Te+2];de.children=Z}return Y(S.type,X,de)},Re.createContext=function(S){return S={$$typeof:x,_currentValue:S,_currentValue2:S,_threadCount:0,Provider:null,Consumer:null},S.Provider=S,S.Consumer={$$typeof:p,_context:S},S},Re.createElement=function(S,L,ee){var de,X={},fe=null;if(L!=null)for(de in L.key!==void 0&&(fe=""+L.key),L)A.call(L,de)&&de!=="key"&&de!=="__self"&&de!=="__source"&&(X[de]=L[de]);var Z=arguments.length-2;if(Z===1)X.children=ee;else if(1<Z){for(var Te=Array(Z),ue=0;ue<Z;ue++)Te[ue]=arguments[ue+2];X.children=Te}if(S&&S.defaultProps)for(de in Z=S.defaultProps,Z)X[de]===void 0&&(X[de]=Z[de]);return Y(S,fe,X)},Re.createRef=function(){return{current:null}},Re.forwardRef=function(S){return{$$typeof:y,render:S}},Re.isValidElement=je,Re.lazy=function(S){return{$$typeof:b,_payload:{_status:-1,_result:S},_init:me}},Re.memo=function(S,L){return{$$typeof:g,type:S,compare:L===void 0?null:L}},Re.startTransition=function(S){var L=R.T,ee={};R.T=ee;try{var de=S(),X=R.S;X!==null&&X(ee,de),typeof de=="object"&&de!==null&&typeof de.then=="function"&&de.then(re,ae)}catch(fe){ae(fe)}finally{L!==null&&ee.types!==null&&(L.types=ee.types),R.T=L}},Re.unstable_useCacheRefresh=function(){return R.H.useCacheRefresh()},Re.use=function(S){return R.H.use(S)},Re.useActionState=function(S,L,ee){return R.H.useActionState(S,L,ee)},Re.useCallback=function(S,L){return R.H.useCallback(S,L)},Re.useContext=function(S){return R.H.useContext(S)},Re.useDebugValue=function(){},Re.useDeferredValue=function(S,L){return R.H.useDeferredValue(S,L)},Re.useEffect=function(S,L){return R.H.useEffect(S,L)},Re.useEffectEvent=function(S){return R.H.useEffectEvent(S)},Re.useId=function(){return R.H.useId()},Re.useImperativeHandle=function(S,L,ee){return R.H.useImperativeHandle(S,L,ee)},Re.useInsertionEffect=function(S,L){return R.H.useInsertionEffect(S,L)},Re.useLayoutEffect=function(S,L){return R.H.useLayoutEffect(S,L)},Re.useMemo=function(S,L){return R.H.useMemo(S,L)},Re.useOptimistic=function(S,L){return R.H.useOptimistic(S,L)},Re.useReducer=function(S,L,ee){return R.H.useReducer(S,L,ee)},Re.useRef=function(S){return R.H.useRef(S)},Re.useState=function(S){return R.H.useState(S)},Re.useSyncExternalStore=function(S,L,ee){return R.H.useSyncExternalStore(S,L,ee)},Re.useTransition=function(){return R.H.useTransition()},Re.version="19.2.3",Re}var lf;function to(){return lf||(lf=1,yc.exports=V0()),yc.exports}var h=to();const ht=Oi(h);var vc={exports:{}},Ci={},jc={exports:{}},wc={};var of;function Q0(){return of||(of=1,(function(l){function s(F,se){var me=F.length;F.push(se);e:for(;0<me;){var ae=me-1>>>1,J=F[ae];if(0<u(J,se))F[ae]=se,F[me]=J,me=ae;else break e}}function c(F){return F.length===0?null:F[0]}function d(F){if(F.length===0)return null;var se=F[0],me=F.pop();if(me!==se){F[0]=me;e:for(var ae=0,J=F.length,S=J>>>1;ae<S;){var L=2*(ae+1)-1,ee=F[L],de=L+1,X=F[de];if(0>u(ee,me))de<J&&0>u(X,ee)?(F[ae]=X,F[de]=me,ae=de):(F[ae]=ee,F[L]=me,ae=L);else if(de<J&&0>u(X,me))F[ae]=X,F[de]=me,ae=de;else break e}}return se}function u(F,se){var me=F.sortIndex-se.sortIndex;return me!==0?me:F.id-se.id}if(l.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;l.unstable_now=function(){return p.now()}}else{var x=Date,y=x.now();l.unstable_now=function(){return x.now()-y}}var f=[],g=[],b=1,j=null,k=3,D=!1,W=!1,V=!1,C=!1,E=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function O(F){for(var se=c(g);se!==null;){if(se.callback===null)d(g);else if(se.startTime<=F)d(g),se.sortIndex=se.expirationTime,s(f,se);else break;se=c(g)}}function z(F){if(V=!1,O(F),!W)if(c(f)!==null)W=!0,re||(re=!0,Ne());else{var se=c(g);se!==null&&xe(z,se.startTime-F)}}var re=!1,R=-1,A=5,Y=-1;function le(){return C?!0:!(l.unstable_now()-Y<A)}function je(){if(C=!1,re){var F=l.unstable_now();Y=F;var se=!0;try{e:{W=!1,V&&(V=!1,T(R),R=-1),D=!0;var me=k;try{t:{for(O(F),j=c(f);j!==null&&!(j.expirationTime>F&&le());){var ae=j.callback;if(typeof ae=="function"){j.callback=null,k=j.priorityLevel;var J=ae(j.expirationTime<=F);if(F=l.unstable_now(),typeof J=="function"){j.callback=J,O(F),se=!0;break t}j===c(f)&&d(f),O(F)}else d(f);j=c(f)}if(j!==null)se=!0;else{var S=c(g);S!==null&&xe(z,S.startTime-F),se=!1}}break e}finally{j=null,k=me,D=!1}se=void 0}}finally{se?Ne():re=!1}}}var Ne;if(typeof I=="function")Ne=function(){I(je)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,Se=K.port2;K.port1.onmessage=je,Ne=function(){Se.postMessage(null)}}else Ne=function(){E(je,0)};function xe(F,se){R=E(function(){F(l.unstable_now())},se)}l.unstable_IdlePriority=5,l.unstable_ImmediatePriority=1,l.unstable_LowPriority=4,l.unstable_NormalPriority=3,l.unstable_Profiling=null,l.unstable_UserBlockingPriority=2,l.unstable_cancelCallback=function(F){F.callback=null},l.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<F?Math.floor(1e3/F):5},l.unstable_getCurrentPriorityLevel=function(){return k},l.unstable_next=function(F){switch(k){case 1:case 2:case 3:var se=3;break;default:se=k}var me=k;k=se;try{return F()}finally{k=me}},l.unstable_requestPaint=function(){C=!0},l.unstable_runWithPriority=function(F,se){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var me=k;k=F;try{return se()}finally{k=me}},l.unstable_scheduleCallback=function(F,se,me){var ae=l.unstable_now();switch(typeof me=="object"&&me!==null?(me=me.delay,me=typeof me=="number"&&0<me?ae+me:ae):me=ae,F){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=me+J,F={id:b++,callback:se,priorityLevel:F,startTime:me,expirationTime:J,sortIndex:-1},me>ae?(F.sortIndex=me,s(g,F),c(f)===null&&F===c(g)&&(V?(T(R),R=-1):V=!0,xe(z,me-ae))):(F.sortIndex=J,s(f,F),W||D||(W=!0,re||(re=!0,Ne()))),F},l.unstable_shouldYield=le,l.unstable_wrapCallback=function(F){var se=k;return function(){var me=k;k=se;try{return F.apply(this,arguments)}finally{k=me}}}})(wc)),wc}var sf;function I0(){return sf||(sf=1,jc.exports=Q0()),jc.exports}var Sc={exports:{}},Ot={};var cf;function W0(){if(cf)return Ot;cf=1;var l=to();function s(f){var g="https://react.dev/errors/"+f;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)g+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+f+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(){}var d={d:{f:c,r:function(){throw Error(s(522))},D:c,C:c,L:c,m:c,X:c,S:c,M:c},p:0,findDOMNode:null},u=Symbol.for("react.portal");function p(f,g,b){var j=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:j==null?null:""+j,children:f,containerInfo:g,implementation:b}}var x=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(f,g){if(f==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Ot.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Ot.createPortal=function(f,g){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(s(299));return p(f,g,null,b)},Ot.flushSync=function(f){var g=x.T,b=d.p;try{if(x.T=null,d.p=2,f)return f()}finally{x.T=g,d.p=b,d.d.f()}},Ot.preconnect=function(f,g){typeof f=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,d.d.C(f,g))},Ot.prefetchDNS=function(f){typeof f=="string"&&d.d.D(f)},Ot.preinit=function(f,g){if(typeof f=="string"&&g&&typeof g.as=="string"){var b=g.as,j=y(b,g.crossOrigin),k=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;b==="style"?d.d.S(f,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:j,integrity:k,fetchPriority:D}):b==="script"&&d.d.X(f,{crossOrigin:j,integrity:k,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Ot.preinitModule=function(f,g){if(typeof f=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var b=y(g.as,g.crossOrigin);d.d.M(f,{crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0})}}else g==null&&d.d.M(f)},Ot.preload=function(f,g){if(typeof f=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var b=g.as,j=y(b,g.crossOrigin);d.d.L(f,b,{crossOrigin:j,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Ot.preloadModule=function(f,g){if(typeof f=="string")if(g){var b=y(g.as,g.crossOrigin);d.d.m(f,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:b,integrity:typeof g.integrity=="string"?g.integrity:void 0})}else d.d.m(f)},Ot.requestFormReset=function(f){d.d.r(f)},Ot.unstable_batchedUpdates=function(f,g){return f(g)},Ot.useFormState=function(f,g,b){return x.H.useFormState(f,g,b)},Ot.useFormStatus=function(){return x.H.useHostTransitionStatus()},Ot.version="19.2.3",Ot}var df;function J0(){if(df)return Sc.exports;df=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(s){console.error(s)}}return l(),Sc.exports=W0(),Sc.exports}var uf;function Z0(){if(uf)return Ci;uf=1;var l=I0(),s=to(),c=J0();function d(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function x(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function y(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(p(e)!==e)throw Error(d(188))}function g(e){var t=e.alternate;if(!t){if(t=p(e),t===null)throw Error(d(188));return t!==e?null:e}for(var r=e,n=t;;){var i=r.return;if(i===null)break;var o=i.alternate;if(o===null){if(n=i.return,n!==null){r=n;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===r)return f(i),e;if(o===n)return f(i),t;o=o.sibling}throw Error(d(188))}if(r.return!==n.return)r=i,n=o;else{for(var m=!1,v=i.child;v;){if(v===r){m=!0,r=i,n=o;break}if(v===n){m=!0,n=i,r=o;break}v=v.sibling}if(!m){for(v=o.child;v;){if(v===r){m=!0,r=o,n=i;break}if(v===n){m=!0,n=o,r=i;break}v=v.sibling}if(!m)throw Error(d(189))}}if(r.alternate!==n)throw Error(d(190))}if(r.tag!==3)throw Error(d(188));return r.stateNode.current===r?e:t}function b(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=b(e),t!==null)return t;e=e.sibling}return null}var j=Object.assign,k=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),W=Symbol.for("react.portal"),V=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),E=Symbol.for("react.profiler"),T=Symbol.for("react.consumer"),I=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),z=Symbol.for("react.suspense"),re=Symbol.for("react.suspense_list"),R=Symbol.for("react.memo"),A=Symbol.for("react.lazy"),Y=Symbol.for("react.activity"),le=Symbol.for("react.memo_cache_sentinel"),je=Symbol.iterator;function Ne(e){return e===null||typeof e!="object"?null:(e=je&&e[je]||e["@@iterator"],typeof e=="function"?e:null)}var K=Symbol.for("react.client.reference");function Se(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===K?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case V:return"Fragment";case E:return"Profiler";case C:return"StrictMode";case z:return"Suspense";case re:return"SuspenseList";case Y:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case W:return"Portal";case I:return e.displayName||"Context";case T:return(e._context.displayName||"Context")+".Consumer";case O:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case R:return t=e.displayName||null,t!==null?t:Se(e.type)||"Memo";case A:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var xe=Array.isArray,F=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=c.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,me={pending:!1,data:null,method:null,action:null},ae=[],J=-1;function S(e){return{current:e}}function L(e){0>J||(e.current=ae[J],ae[J]=null,J--)}function ee(e,t){J++,ae[J]=e.current,e.current=t}var de=S(null),X=S(null),fe=S(null),Z=S(null);function Te(e,t){switch(ee(fe,t),ee(X,e),ee(de,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?km(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=km(t),e=Cm(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}L(de),ee(de,e)}function ue(){L(de),L(X),L(fe)}function Je(e){e.memoizedState!==null&&ee(Z,e);var t=de.current,r=Cm(t,e.type);t!==r&&(ee(X,e),ee(de,r))}function Lt(e){X.current===e&&(L(de),L(X)),Z.current===e&&(L(Z),ji._currentValue=me)}var kt,Bt;function bt(e){if(kt===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);kt=t&&t[1]||"",Bt=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+kt+e+Bt}var dt=!1;function Xt(e,t){if(!e||dt)return"";dt=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var ie=function(){throw Error()};if(Object.defineProperty(ie.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ie,[])}catch(Q){var G=Q}Reflect.construct(e,[],ie)}else{try{ie.call()}catch(Q){G=Q}e.call(ie.prototype)}}else{try{throw Error()}catch(Q){G=Q}(ie=e())&&typeof ie.catch=="function"&&ie.catch(function(){})}}catch(Q){if(Q&&G&&typeof Q.stack=="string")return[Q.stack,G.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=n.DetermineComponentFrameRoot(),m=o[0],v=o[1];if(m&&v){var _=m.split(`
`),$=v.split(`
`);for(i=n=0;n<_.length&&!_[n].includes("DetermineComponentFrameRoot");)n++;for(;i<$.length&&!$[i].includes("DetermineComponentFrameRoot");)i++;if(n===_.length||i===$.length)for(n=_.length-1,i=$.length-1;1<=n&&0<=i&&_[n]!==$[i];)i--;for(;1<=n&&0<=i;n--,i--)if(_[n]!==$[i]){if(n!==1||i!==1)do if(n--,i--,0>i||_[n]!==$[i]){var te=`
`+_[n].replace(" at new "," at ");return e.displayName&&te.includes("<anonymous>")&&(te=te.replace("<anonymous>",e.displayName)),te}while(1<=n&&0<=i);break}}}finally{dt=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?bt(r):""}function Ea(e,t){switch(e.tag){case 26:case 27:case 5:return bt(e.type);case 16:return bt("Lazy");case 13:return e.child!==t&&t!==null?bt("Suspense Fallback"):bt("Suspense");case 19:return bt("SuspenseList");case 0:case 15:return Xt(e.type,!1);case 11:return Xt(e.type.render,!1);case 1:return Xt(e.type,!0);case 31:return bt("Activity");default:return""}}function Ja(e){try{var t="",r=null;do t+=Ea(e,r),r=e,e=e.return;while(e);return t}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Ct=Object.prototype.hasOwnProperty,Ue=l.unstable_scheduleCallback,Ta=l.unstable_cancelCallback,wa=l.unstable_shouldYield,Vt=l.unstable_requestPaint,N=l.unstable_now,w=l.unstable_getCurrentPriorityLevel,H=l.unstable_ImmediatePriority,q=l.unstable_UserBlockingPriority,oe=l.unstable_NormalPriority,we=l.unstable_LowPriority,Ae=l.unstable_IdlePriority,He=l.log,ce=l.unstable_setDisableYieldValue,ge=null,ze=null;function Fe(e){if(typeof He=="function"&&ce(e),ze&&typeof ze.setStrictMode=="function")try{ze.setStrictMode(ge,e)}catch{}}var be=Math.clz32?Math.clz32:U,Qt=Math.log,pe=Math.LN2;function U(e){return e>>>=0,e===0?32:31-(Qt(e)/pe|0)|0}var Ce=256,Be=262144,zt=4194304;function Sa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function wr(e,t,r){var n=e.pendingLanes;if(n===0)return 0;var i=0,o=e.suspendedLanes,m=e.pingedLanes;e=e.warmLanes;var v=n&134217727;return v!==0?(n=v&~o,n!==0?i=Sa(n):(m&=v,m!==0?i=Sa(m):r||(r=v&~e,r!==0&&(i=Sa(r))))):(v=n&~o,v!==0?i=Sa(v):m!==0?i=Sa(m):r||(r=n&~e,r!==0&&(i=Sa(r)))),i===0?0:t!==0&&t!==i&&(t&o)===0&&(o=i&-i,r=t&-t,o>=r||o===32&&(r&4194048)!==0)?t:i}function Mn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Rg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ld(){var e=zt;return zt<<=1,(zt&62914560)===0&&(zt=4194304),e}function io(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Dn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Og(e,t,r,n,i,o){var m=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var v=e.entanglements,_=e.expirationTimes,$=e.hiddenUpdates;for(r=m&~r;0<r;){var te=31-be(r),ie=1<<te;v[te]=0,_[te]=-1;var G=$[te];if(G!==null)for($[te]=null,te=0;te<G.length;te++){var Q=G[te];Q!==null&&(Q.lane&=-536870913)}r&=~ie}n!==0&&od(e,n,0),o!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=o&~(m&~t))}function od(e,t,r){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-be(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|r&261930}function sd(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-be(r),i=1<<n;i&t|e[n]&t&&(e[n]|=t),r&=~i}}function cd(e,t){var r=t&-t;return r=(r&42)!==0?1:lo(r),(r&(e.suspendedLanes|t))!==0?0:r}function lo(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function oo(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function dd(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:Im(e.type))}function ud(e,t){var r=se.p;try{return se.p=e,t()}finally{se.p=r}}var Za=Math.random().toString(36).slice(2),Et="__reactFiber$"+Za,Ut="__reactProps$"+Za,Yr="__reactContainer$"+Za,so="__reactEvents$"+Za,Mg="__reactListeners$"+Za,Dg="__reactHandles$"+Za,pd="__reactResources$"+Za,Ln="__reactMarker$"+Za;function co(e){delete e[Et],delete e[Ut],delete e[so],delete e[Mg],delete e[Dg]}function Fr(e){var t=e[Et];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Yr]||r[Et]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=Om(e);e!==null;){if(r=e[Et])return r;e=Om(e)}return t}e=r,r=e.parentNode}return null}function Pr(e){if(e=e[Et]||e[Yr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Bn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(d(33))}function $r(e){var t=e[pd];return t||(t=e[pd]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function St(e){e[Ln]=!0}var md=new Set,fd={};function Sr(e,t){Gr(e,t),Gr(e+"Capture",t)}function Gr(e,t){for(fd[e]=t,e=0;e<t.length;e++)md.add(t[e])}var Lg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),gd={},hd={};function Bg(e){return Ct.call(hd,e)?!0:Ct.call(gd,e)?!1:Lg.test(e)?hd[e]=!0:(gd[e]=!0,!1)}function Li(e,t,r){if(Bg(t))if(r===null)e.removeAttribute(t);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+r)}}function Bi(e,t,r){if(r===null)e.removeAttribute(t);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+r)}}function _a(e,t,r,n){if(n===null)e.removeAttribute(r);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(t,r,""+n)}}function ra(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function bd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ug(e,t,r){var n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(m){r=""+m,o.call(this,m)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(m){r=""+m},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function uo(e){if(!e._valueTracker){var t=bd(e)?"checked":"value";e._valueTracker=Ug(e,t,""+e[t])}}function xd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=bd(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Ui(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Hg=/[\n"\\]/g;function na(e){return e.replace(Hg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function po(e,t,r,n,i,o,m,v){e.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.type=m:e.removeAttribute("type"),t!=null?m==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ra(t)):e.value!==""+ra(t)&&(e.value=""+ra(t)):m!=="submit"&&m!=="reset"||e.removeAttribute("value"),t!=null?mo(e,m,ra(t)):r!=null?mo(e,m,ra(r)):n!=null&&e.removeAttribute("value"),i==null&&o!=null&&(e.defaultChecked=!!o),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.name=""+ra(v):e.removeAttribute("name")}function yd(e,t,r,n,i,o,m,v){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||r!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){uo(e);return}r=r!=null?""+ra(r):"",t=t!=null?""+ra(t):r,v||t===e.value||(e.value=t),e.defaultValue=t}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=v?e.checked:!!n,e.defaultChecked=!!n,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.name=m),uo(e)}function mo(e,t,r){t==="number"&&Ui(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function Xr(e,t,r,n){if(e=e.options,t){t={};for(var i=0;i<r.length;i++)t["$"+r[i]]=!0;for(r=0;r<e.length;r++)i=t.hasOwnProperty("$"+e[r].value),e[r].selected!==i&&(e[r].selected=i),i&&n&&(e[r].defaultSelected=!0)}else{for(r=""+ra(r),t=null,i=0;i<e.length;i++){if(e[i].value===r){e[i].selected=!0,n&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function vd(e,t,r){if(t!=null&&(t=""+ra(t),t!==e.value&&(e.value=t),r==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=r!=null?""+ra(r):""}function jd(e,t,r,n){if(t==null){if(n!=null){if(r!=null)throw Error(d(92));if(xe(n)){if(1<n.length)throw Error(d(93));n=n[0]}r=n}r==null&&(r=""),t=r}r=ra(t),e.defaultValue=r,n=e.textContent,n===r&&n!==""&&n!==null&&(e.value=n),uo(e)}function Vr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var qg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function wd(e,t,r){var n=t.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,r):typeof r!="number"||r===0||qg.has(t)?t==="float"?e.cssFloat=r:e[t]=(""+r).trim():e[t]=r+"px"}function Sd(e,t,r){if(t!=null&&typeof t!="object")throw Error(d(62));if(e=e.style,r!=null){for(var n in r)!r.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var i in t)n=t[i],t.hasOwnProperty(i)&&r[i]!==n&&wd(e,i,n)}else for(var o in t)t.hasOwnProperty(o)&&wd(e,o,t[o])}function fo(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Fg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hi(e){return Fg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Aa(){}var go=null;function ho(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qr=null,Ir=null;function Nd(e){var t=Pr(e);if(t&&(e=t.stateNode)){var r=e[Ut]||null;e:switch(e=t.stateNode,t.type){case"input":if(po(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+na(""+t)+'"][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var i=n[Ut]||null;if(!i)throw Error(d(90));po(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<r.length;t++)n=r[t],n.form===e.form&&xd(n)}break e;case"textarea":vd(e,r.value,r.defaultValue);break e;case"select":t=r.value,t!=null&&Xr(e,!!r.multiple,t,!1)}}}var bo=!1;function kd(e,t,r){if(bo)return e(t,r);bo=!0;try{var n=e(t);return n}finally{if(bo=!1,(Qr!==null||Ir!==null)&&(Cl(),Qr&&(t=Qr,e=Ir,Ir=Qr=null,Nd(t),e)))for(t=0;t<e.length;t++)Nd(e[t])}}function Un(e,t){var r=e.stateNode;if(r===null)return null;var n=r[Ut]||null;if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(d(231,t,typeof r));return r}var Ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xo=!1;if(Ra)try{var Hn={};Object.defineProperty(Hn,"passive",{get:function(){xo=!0}}),window.addEventListener("test",Hn,Hn),window.removeEventListener("test",Hn,Hn)}catch{xo=!1}var Ka=null,yo=null,qi=null;function Cd(){if(qi)return qi;var e,t=yo,r=t.length,n,i="value"in Ka?Ka.value:Ka.textContent,o=i.length;for(e=0;e<r&&t[e]===i[e];e++);var m=r-e;for(n=1;n<=m&&t[r-n]===i[o-n];n++);return qi=i.slice(e,1<n?1-n:void 0)}function Yi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Fi(){return!0}function zd(){return!1}function Ht(e){function t(r,n,i,o,m){this._reactName=r,this._targetInst=i,this.type=n,this.nativeEvent=o,this.target=m,this.currentTarget=null;for(var v in e)e.hasOwnProperty(v)&&(r=e[v],this[v]=r?r(o):o[v]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Fi:zd,this.isPropagationStopped=zd,this}return j(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Fi)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Fi)},persist:function(){},isPersistent:Fi}),t}var Nr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pi=Ht(Nr),qn=j({},Nr,{view:0,detail:0}),Pg=Ht(qn),vo,jo,Yn,$i=j({},qn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:So,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Yn&&(Yn&&e.type==="mousemove"?(vo=e.screenX-Yn.screenX,jo=e.screenY-Yn.screenY):jo=vo=0,Yn=e),vo)},movementY:function(e){return"movementY"in e?e.movementY:jo}}),Ed=Ht($i),$g=j({},$i,{dataTransfer:0}),Gg=Ht($g),Xg=j({},qn,{relatedTarget:0}),wo=Ht(Xg),Vg=j({},Nr,{animationName:0,elapsedTime:0,pseudoElement:0}),Qg=Ht(Vg),Ig=j({},Nr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Wg=Ht(Ig),Jg=j({},Nr,{data:0}),Td=Ht(Jg),Zg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function th(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=eh[e])?!!t[e]:!1}function So(){return th}var ah=j({},qn,{key:function(e){if(e.key){var t=Zg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Yi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Kg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:So,charCode:function(e){return e.type==="keypress"?Yi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Yi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),rh=Ht(ah),nh=j({},$i,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_d=Ht(nh),ih=j({},qn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:So}),lh=Ht(ih),oh=j({},Nr,{propertyName:0,elapsedTime:0,pseudoElement:0}),sh=Ht(oh),ch=j({},$i,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dh=Ht(ch),uh=j({},Nr,{newState:0,oldState:0}),ph=Ht(uh),mh=[9,13,27,32],No=Ra&&"CompositionEvent"in window,Fn=null;Ra&&"documentMode"in document&&(Fn=document.documentMode);var fh=Ra&&"TextEvent"in window&&!Fn,Ad=Ra&&(!No||Fn&&8<Fn&&11>=Fn),Rd=" ",Od=!1;function Md(e,t){switch(e){case"keyup":return mh.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Dd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Wr=!1;function gh(e,t){switch(e){case"compositionend":return Dd(t);case"keypress":return t.which!==32?null:(Od=!0,Rd);case"textInput":return e=t.data,e===Rd&&Od?null:e;default:return null}}function hh(e,t){if(Wr)return e==="compositionend"||!No&&Md(e,t)?(e=Cd(),qi=yo=Ka=null,Wr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ad&&t.locale!=="ko"?null:t.data;default:return null}}var bh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ld(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!bh[e.type]:t==="textarea"}function Bd(e,t,r,n){Qr?Ir?Ir.push(n):Ir=[n]:Qr=n,t=Ol(t,"onChange"),0<t.length&&(r=new Pi("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Pn=null,$n=null;function xh(e){ym(e,0)}function Gi(e){var t=Bn(e);if(xd(t))return e}function Ud(e,t){if(e==="change")return t}var Hd=!1;if(Ra){var ko;if(Ra){var Co="oninput"in document;if(!Co){var qd=document.createElement("div");qd.setAttribute("oninput","return;"),Co=typeof qd.oninput=="function"}ko=Co}else ko=!1;Hd=ko&&(!document.documentMode||9<document.documentMode)}function Yd(){Pn&&(Pn.detachEvent("onpropertychange",Fd),$n=Pn=null)}function Fd(e){if(e.propertyName==="value"&&Gi($n)){var t=[];Bd(t,$n,e,ho(e)),kd(xh,t)}}function yh(e,t,r){e==="focusin"?(Yd(),Pn=t,$n=r,Pn.attachEvent("onpropertychange",Fd)):e==="focusout"&&Yd()}function vh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Gi($n)}function jh(e,t){if(e==="click")return Gi(t)}function wh(e,t){if(e==="input"||e==="change")return Gi(t)}function Sh(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var It=typeof Object.is=="function"?Object.is:Sh;function Gn(e,t){if(It(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var i=r[n];if(!Ct.call(t,i)||!It(e[i],t[i]))return!1}return!0}function Pd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function $d(e,t){var r=Pd(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Pd(r)}}function Gd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Gd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ui(e.document);t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Ui(e.document)}return t}function zo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Nh=Ra&&"documentMode"in document&&11>=document.documentMode,Jr=null,Eo=null,Xn=null,To=!1;function Vd(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;To||Jr==null||Jr!==Ui(n)||(n=Jr,"selectionStart"in n&&zo(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Xn&&Gn(Xn,n)||(Xn=n,n=Ol(Eo,"onSelect"),0<n.length&&(t=new Pi("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Jr)))}function kr(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var Zr={animationend:kr("Animation","AnimationEnd"),animationiteration:kr("Animation","AnimationIteration"),animationstart:kr("Animation","AnimationStart"),transitionrun:kr("Transition","TransitionRun"),transitionstart:kr("Transition","TransitionStart"),transitioncancel:kr("Transition","TransitionCancel"),transitionend:kr("Transition","TransitionEnd")},_o={},Qd={};Ra&&(Qd=document.createElement("div").style,"AnimationEvent"in window||(delete Zr.animationend.animation,delete Zr.animationiteration.animation,delete Zr.animationstart.animation),"TransitionEvent"in window||delete Zr.transitionend.transition);function Cr(e){if(_o[e])return _o[e];if(!Zr[e])return e;var t=Zr[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Qd)return _o[e]=t[r];return e}var Id=Cr("animationend"),Wd=Cr("animationiteration"),Jd=Cr("animationstart"),kh=Cr("transitionrun"),Ch=Cr("transitionstart"),zh=Cr("transitioncancel"),Zd=Cr("transitionend"),Kd=new Map,Ao="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ao.push("scrollEnd");function ba(e,t){Kd.set(e,t),Sr(t,[e])}var Xi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ia=[],Kr=0,Ro=0;function Vi(){for(var e=Kr,t=Ro=Kr=0;t<e;){var r=ia[t];ia[t++]=null;var n=ia[t];ia[t++]=null;var i=ia[t];ia[t++]=null;var o=ia[t];if(ia[t++]=null,n!==null&&i!==null){var m=n.pending;m===null?i.next=i:(i.next=m.next,m.next=i),n.pending=i}o!==0&&eu(r,i,o)}}function Qi(e,t,r,n){ia[Kr++]=e,ia[Kr++]=t,ia[Kr++]=r,ia[Kr++]=n,Ro|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Oo(e,t,r,n){return Qi(e,t,r,n),Ii(e)}function zr(e,t){return Qi(e,null,null,t),Ii(e)}function eu(e,t,r){e.lanes|=r;var n=e.alternate;n!==null&&(n.lanes|=r);for(var i=!1,o=e.return;o!==null;)o.childLanes|=r,n=o.alternate,n!==null&&(n.childLanes|=r),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(i=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,i&&t!==null&&(i=31-be(r),e=o.hiddenUpdates,n=e[i],n===null?e[i]=[t]:n.push(t),t.lane=r|536870912),o):null}function Ii(e){if(50<fi)throw fi=0,Fs=null,Error(d(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var en={};function Eh(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wt(e,t,r,n){return new Eh(e,t,r,n)}function Mo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Oa(e,t){var r=e.alternate;return r===null?(r=Wt(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function tu(e,t){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,t=r.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wi(e,t,r,n,i,o){var m=0;if(n=e,typeof e=="function")Mo(e)&&(m=1);else if(typeof e=="string")m=O0(e,r,de.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Y:return e=Wt(31,r,t,i),e.elementType=Y,e.lanes=o,e;case V:return Er(r.children,i,o,t);case C:m=8,i|=24;break;case E:return e=Wt(12,r,t,i|2),e.elementType=E,e.lanes=o,e;case z:return e=Wt(13,r,t,i),e.elementType=z,e.lanes=o,e;case re:return e=Wt(19,r,t,i),e.elementType=re,e.lanes=o,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case I:m=10;break e;case T:m=9;break e;case O:m=11;break e;case R:m=14;break e;case A:m=16,n=null;break e}m=29,r=Error(d(130,e===null?"null":typeof e,"")),n=null}return t=Wt(m,r,t,i),t.elementType=e,t.type=n,t.lanes=o,t}function Er(e,t,r,n){return e=Wt(7,e,n,t),e.lanes=r,e}function Do(e,t,r){return e=Wt(6,e,null,t),e.lanes=r,e}function au(e){var t=Wt(18,null,null,0);return t.stateNode=e,t}function Lo(e,t,r){return t=Wt(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var ru=new WeakMap;function la(e,t){if(typeof e=="object"&&e!==null){var r=ru.get(e);return r!==void 0?r:(t={value:e,source:t,stack:Ja(t)},ru.set(e,t),t)}return{value:e,source:t,stack:Ja(t)}}var tn=[],an=0,Ji=null,Vn=0,oa=[],sa=0,er=null,Na=1,ka="";function Ma(e,t){tn[an++]=Vn,tn[an++]=Ji,Ji=e,Vn=t}function nu(e,t,r){oa[sa++]=Na,oa[sa++]=ka,oa[sa++]=er,er=e;var n=Na;e=ka;var i=32-be(n)-1;n&=~(1<<i),r+=1;var o=32-be(t)+i;if(30<o){var m=i-i%5;o=(n&(1<<m)-1).toString(32),n>>=m,i-=m,Na=1<<32-be(t)+i|r<<i|n,ka=o+e}else Na=1<<o|r<<i|n,ka=e}function Bo(e){e.return!==null&&(Ma(e,1),nu(e,1,0))}function Uo(e){for(;e===Ji;)Ji=tn[--an],tn[an]=null,Vn=tn[--an],tn[an]=null;for(;e===er;)er=oa[--sa],oa[sa]=null,ka=oa[--sa],oa[sa]=null,Na=oa[--sa],oa[sa]=null}function iu(e,t){oa[sa++]=Na,oa[sa++]=ka,oa[sa++]=er,Na=t.id,ka=t.overflow,er=e}var Tt=null,it=null,Xe=!1,tr=null,ca=!1,Ho=Error(d(519));function ar(e){var t=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Qn(la(t,e)),Ho}function lu(e){var t=e.stateNode,r=e.type,n=e.memoizedProps;switch(t[Et]=e,t[Ut]=n,r){case"dialog":Ye("cancel",t),Ye("close",t);break;case"iframe":case"object":case"embed":Ye("load",t);break;case"video":case"audio":for(r=0;r<hi.length;r++)Ye(hi[r],t);break;case"source":Ye("error",t);break;case"img":case"image":case"link":Ye("error",t),Ye("load",t);break;case"details":Ye("toggle",t);break;case"input":Ye("invalid",t),yd(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":Ye("invalid",t);break;case"textarea":Ye("invalid",t),jd(t,n.value,n.defaultValue,n.children)}r=n.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||t.textContent===""+r||n.suppressHydrationWarning===!0||Sm(t.textContent,r)?(n.popover!=null&&(Ye("beforetoggle",t),Ye("toggle",t)),n.onScroll!=null&&Ye("scroll",t),n.onScrollEnd!=null&&Ye("scrollend",t),n.onClick!=null&&(t.onclick=Aa),t=!0):t=!1,t||ar(e,!0)}function ou(e){for(Tt=e.return;Tt;)switch(Tt.tag){case 5:case 31:case 13:ca=!1;return;case 27:case 3:ca=!0;return;default:Tt=Tt.return}}function rn(e){if(e!==Tt)return!1;if(!Xe)return ou(e),Xe=!0,!1;var t=e.tag,r;if((r=t!==3&&t!==27)&&((r=t===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||rc(e.type,e.memoizedProps)),r=!r),r&&it&&ar(e),ou(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));it=Rm(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));it=Rm(e)}else t===27?(t=it,hr(e.type)?(e=sc,sc=null,it=e):it=t):it=Tt?ua(e.stateNode.nextSibling):null;return!0}function Tr(){it=Tt=null,Xe=!1}function qo(){var e=tr;return e!==null&&(Pt===null?Pt=e:Pt.push.apply(Pt,e),tr=null),e}function Qn(e){tr===null?tr=[e]:tr.push(e)}var Yo=S(null),_r=null,Da=null;function rr(e,t,r){ee(Yo,t._currentValue),t._currentValue=r}function La(e){e._currentValue=Yo.current,L(Yo)}function Fo(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Po(e,t,r,n){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var o=i.dependencies;if(o!==null){var m=i.child;o=o.firstContext;e:for(;o!==null;){var v=o;o=i;for(var _=0;_<t.length;_++)if(v.context===t[_]){o.lanes|=r,v=o.alternate,v!==null&&(v.lanes|=r),Fo(o.return,r,e),n||(m=null);break e}o=v.next}}else if(i.tag===18){if(m=i.return,m===null)throw Error(d(341));m.lanes|=r,o=m.alternate,o!==null&&(o.lanes|=r),Fo(m,r,e),m=null}else m=i.child;if(m!==null)m.return=i;else for(m=i;m!==null;){if(m===e){m=null;break}if(i=m.sibling,i!==null){i.return=m.return,m=i;break}m=m.return}i=m}}function nn(e,t,r,n){e=null;for(var i=t,o=!1;i!==null;){if(!o){if((i.flags&524288)!==0)o=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var m=i.alternate;if(m===null)throw Error(d(387));if(m=m.memoizedProps,m!==null){var v=i.type;It(i.pendingProps.value,m.value)||(e!==null?e.push(v):e=[v])}}else if(i===Z.current){if(m=i.alternate,m===null)throw Error(d(387));m.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(ji):e=[ji])}i=i.return}e!==null&&Po(t,e,r,n),t.flags|=262144}function Zi(e){for(e=e.firstContext;e!==null;){if(!It(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ar(e){_r=e,Da=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _t(e){return su(_r,e)}function Ki(e,t){return _r===null&&Ar(e),su(e,t)}function su(e,t){var r=t._currentValue;if(t={context:t,memoizedValue:r,next:null},Da===null){if(e===null)throw Error(d(308));Da=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Da=Da.next=t;return r}var Th=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(r,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(r){return r()})}},_h=l.unstable_scheduleCallback,Ah=l.unstable_NormalPriority,xt={$$typeof:I,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $o(){return{controller:new Th,data:new Map,refCount:0}}function In(e){e.refCount--,e.refCount===0&&_h(Ah,function(){e.controller.abort()})}var Wn=null,Go=0,ln=0,on=null;function Rh(e,t){if(Wn===null){var r=Wn=[];Go=0,ln=Qs(),on={status:"pending",value:void 0,then:function(n){r.push(n)}}}return Go++,t.then(cu,cu),t}function cu(){if(--Go===0&&Wn!==null){on!==null&&(on.status="fulfilled");var e=Wn;Wn=null,ln=0,on=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Oh(e,t){var r=[],n={status:"pending",value:null,reason:null,then:function(i){r.push(i)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var i=0;i<r.length;i++)(0,r[i])(t)},function(i){for(n.status="rejected",n.reason=i,i=0;i<r.length;i++)(0,r[i])(void 0)}),n}var du=F.S;F.S=function(e,t){Vp=N(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Rh(e,t),du!==null&&du(e,t)};var Rr=S(null);function Xo(){var e=Rr.current;return e!==null?e:nt.pooledCache}function el(e,t){t===null?ee(Rr,Rr.current):ee(Rr,t.pool)}function uu(){var e=Xo();return e===null?null:{parent:xt._currentValue,pool:e}}var sn=Error(d(460)),Vo=Error(d(474)),tl=Error(d(542)),al={then:function(){}};function pu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function mu(e,t,r){switch(r=e[r],r===void 0?e.push(t):r!==t&&(t.then(Aa,Aa),t=r),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gu(e),e;default:if(typeof t.status=="string")t.then(Aa,Aa);else{if(e=nt,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=n}},function(n){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,gu(e),e}throw Mr=t,sn}}function Or(e){try{var t=e._init;return t(e._payload)}catch(r){throw r!==null&&typeof r=="object"&&typeof r.then=="function"?(Mr=r,sn):r}}var Mr=null;function fu(){if(Mr===null)throw Error(d(459));var e=Mr;return Mr=null,e}function gu(e){if(e===sn||e===tl)throw Error(d(483))}var cn=null,Jn=0;function rl(e){var t=Jn;return Jn+=1,cn===null&&(cn=[]),mu(cn,e,t)}function Zn(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function nl(e,t){throw t.$$typeof===k?Error(d(525)):(e=Object.prototype.toString.call(t),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hu(e){function t(B,M){if(e){var P=B.deletions;P===null?(B.deletions=[M],B.flags|=16):P.push(M)}}function r(B,M){if(!e)return null;for(;M!==null;)t(B,M),M=M.sibling;return null}function n(B){for(var M=new Map;B!==null;)B.key!==null?M.set(B.key,B):M.set(B.index,B),B=B.sibling;return M}function i(B,M){return B=Oa(B,M),B.index=0,B.sibling=null,B}function o(B,M,P){return B.index=P,e?(P=B.alternate,P!==null?(P=P.index,P<M?(B.flags|=67108866,M):P):(B.flags|=67108866,M)):(B.flags|=1048576,M)}function m(B){return e&&B.alternate===null&&(B.flags|=67108866),B}function v(B,M,P,ne){return M===null||M.tag!==6?(M=Do(P,B.mode,ne),M.return=B,M):(M=i(M,P),M.return=B,M)}function _(B,M,P,ne){var ke=P.type;return ke===V?te(B,M,P.props.children,ne,P.key):M!==null&&(M.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===A&&Or(ke)===M.type)?(M=i(M,P.props),Zn(M,P),M.return=B,M):(M=Wi(P.type,P.key,P.props,null,B.mode,ne),Zn(M,P),M.return=B,M)}function $(B,M,P,ne){return M===null||M.tag!==4||M.stateNode.containerInfo!==P.containerInfo||M.stateNode.implementation!==P.implementation?(M=Lo(P,B.mode,ne),M.return=B,M):(M=i(M,P.children||[]),M.return=B,M)}function te(B,M,P,ne,ke){return M===null||M.tag!==7?(M=Er(P,B.mode,ne,ke),M.return=B,M):(M=i(M,P),M.return=B,M)}function ie(B,M,P){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return M=Do(""+M,B.mode,P),M.return=B,M;if(typeof M=="object"&&M!==null){switch(M.$$typeof){case D:return P=Wi(M.type,M.key,M.props,null,B.mode,P),Zn(P,M),P.return=B,P;case W:return M=Lo(M,B.mode,P),M.return=B,M;case A:return M=Or(M),ie(B,M,P)}if(xe(M)||Ne(M))return M=Er(M,B.mode,P,null),M.return=B,M;if(typeof M.then=="function")return ie(B,rl(M),P);if(M.$$typeof===I)return ie(B,Ki(B,M),P);nl(B,M)}return null}function G(B,M,P,ne){var ke=M!==null?M.key:null;if(typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint")return ke!==null?null:v(B,M,""+P,ne);if(typeof P=="object"&&P!==null){switch(P.$$typeof){case D:return P.key===ke?_(B,M,P,ne):null;case W:return P.key===ke?$(B,M,P,ne):null;case A:return P=Or(P),G(B,M,P,ne)}if(xe(P)||Ne(P))return ke!==null?null:te(B,M,P,ne,null);if(typeof P.then=="function")return G(B,M,rl(P),ne);if(P.$$typeof===I)return G(B,M,Ki(B,P),ne);nl(B,P)}return null}function Q(B,M,P,ne,ke){if(typeof ne=="string"&&ne!==""||typeof ne=="number"||typeof ne=="bigint")return B=B.get(P)||null,v(M,B,""+ne,ke);if(typeof ne=="object"&&ne!==null){switch(ne.$$typeof){case D:return B=B.get(ne.key===null?P:ne.key)||null,_(M,B,ne,ke);case W:return B=B.get(ne.key===null?P:ne.key)||null,$(M,B,ne,ke);case A:return ne=Or(ne),Q(B,M,P,ne,ke)}if(xe(ne)||Ne(ne))return B=B.get(P)||null,te(M,B,ne,ke,null);if(typeof ne.then=="function")return Q(B,M,P,rl(ne),ke);if(ne.$$typeof===I)return Q(B,M,P,Ki(M,ne),ke);nl(M,ne)}return null}function ye(B,M,P,ne){for(var ke=null,Qe=null,ve=M,Le=M=0,$e=null;ve!==null&&Le<P.length;Le++){ve.index>Le?($e=ve,ve=null):$e=ve.sibling;var Ie=G(B,ve,P[Le],ne);if(Ie===null){ve===null&&(ve=$e);break}e&&ve&&Ie.alternate===null&&t(B,ve),M=o(Ie,M,Le),Qe===null?ke=Ie:Qe.sibling=Ie,Qe=Ie,ve=$e}if(Le===P.length)return r(B,ve),Xe&&Ma(B,Le),ke;if(ve===null){for(;Le<P.length;Le++)ve=ie(B,P[Le],ne),ve!==null&&(M=o(ve,M,Le),Qe===null?ke=ve:Qe.sibling=ve,Qe=ve);return Xe&&Ma(B,Le),ke}for(ve=n(ve);Le<P.length;Le++)$e=Q(ve,B,Le,P[Le],ne),$e!==null&&(e&&$e.alternate!==null&&ve.delete($e.key===null?Le:$e.key),M=o($e,M,Le),Qe===null?ke=$e:Qe.sibling=$e,Qe=$e);return e&&ve.forEach(function(jr){return t(B,jr)}),Xe&&Ma(B,Le),ke}function Ee(B,M,P,ne){if(P==null)throw Error(d(151));for(var ke=null,Qe=null,ve=M,Le=M=0,$e=null,Ie=P.next();ve!==null&&!Ie.done;Le++,Ie=P.next()){ve.index>Le?($e=ve,ve=null):$e=ve.sibling;var jr=G(B,ve,Ie.value,ne);if(jr===null){ve===null&&(ve=$e);break}e&&ve&&jr.alternate===null&&t(B,ve),M=o(jr,M,Le),Qe===null?ke=jr:Qe.sibling=jr,Qe=jr,ve=$e}if(Ie.done)return r(B,ve),Xe&&Ma(B,Le),ke;if(ve===null){for(;!Ie.done;Le++,Ie=P.next())Ie=ie(B,Ie.value,ne),Ie!==null&&(M=o(Ie,M,Le),Qe===null?ke=Ie:Qe.sibling=Ie,Qe=Ie);return Xe&&Ma(B,Le),ke}for(ve=n(ve);!Ie.done;Le++,Ie=P.next())Ie=Q(ve,B,Le,Ie.value,ne),Ie!==null&&(e&&Ie.alternate!==null&&ve.delete(Ie.key===null?Le:Ie.key),M=o(Ie,M,Le),Qe===null?ke=Ie:Qe.sibling=Ie,Qe=Ie);return e&&ve.forEach(function($0){return t(B,$0)}),Xe&&Ma(B,Le),ke}function rt(B,M,P,ne){if(typeof P=="object"&&P!==null&&P.type===V&&P.key===null&&(P=P.props.children),typeof P=="object"&&P!==null){switch(P.$$typeof){case D:e:{for(var ke=P.key;M!==null;){if(M.key===ke){if(ke=P.type,ke===V){if(M.tag===7){r(B,M.sibling),ne=i(M,P.props.children),ne.return=B,B=ne;break e}}else if(M.elementType===ke||typeof ke=="object"&&ke!==null&&ke.$$typeof===A&&Or(ke)===M.type){r(B,M.sibling),ne=i(M,P.props),Zn(ne,P),ne.return=B,B=ne;break e}r(B,M);break}else t(B,M);M=M.sibling}P.type===V?(ne=Er(P.props.children,B.mode,ne,P.key),ne.return=B,B=ne):(ne=Wi(P.type,P.key,P.props,null,B.mode,ne),Zn(ne,P),ne.return=B,B=ne)}return m(B);case W:e:{for(ke=P.key;M!==null;){if(M.key===ke)if(M.tag===4&&M.stateNode.containerInfo===P.containerInfo&&M.stateNode.implementation===P.implementation){r(B,M.sibling),ne=i(M,P.children||[]),ne.return=B,B=ne;break e}else{r(B,M);break}else t(B,M);M=M.sibling}ne=Lo(P,B.mode,ne),ne.return=B,B=ne}return m(B);case A:return P=Or(P),rt(B,M,P,ne)}if(xe(P))return ye(B,M,P,ne);if(Ne(P)){if(ke=Ne(P),typeof ke!="function")throw Error(d(150));return P=ke.call(P),Ee(B,M,P,ne)}if(typeof P.then=="function")return rt(B,M,rl(P),ne);if(P.$$typeof===I)return rt(B,M,Ki(B,P),ne);nl(B,P)}return typeof P=="string"&&P!==""||typeof P=="number"||typeof P=="bigint"?(P=""+P,M!==null&&M.tag===6?(r(B,M.sibling),ne=i(M,P),ne.return=B,B=ne):(r(B,M),ne=Do(P,B.mode,ne),ne.return=B,B=ne),m(B)):r(B,M)}return function(B,M,P,ne){try{Jn=0;var ke=rt(B,M,P,ne);return cn=null,ke}catch(ve){if(ve===sn||ve===tl)throw ve;var Qe=Wt(29,ve,null,B.mode);return Qe.lanes=ne,Qe.return=B,Qe}}}var Dr=hu(!0),bu=hu(!1),nr=!1;function Qo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Io(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ir(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function lr(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(We&2)!==0){var i=n.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),n.pending=t,t=Ii(e),eu(e,null,r),t}return Qi(e,n,t,r),Ii(e)}function Kn(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,sd(e,r)}}function Wo(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var i=null,o=null;if(r=r.firstBaseUpdate,r!==null){do{var m={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};o===null?i=o=m:o=o.next=m,r=r.next}while(r!==null);o===null?i=o=t:o=o.next=t}else i=o=t;r={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:n.shared,callbacks:n.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}var Jo=!1;function ei(){if(Jo){var e=on;if(e!==null)throw e}}function ti(e,t,r,n){Jo=!1;var i=e.updateQueue;nr=!1;var o=i.firstBaseUpdate,m=i.lastBaseUpdate,v=i.shared.pending;if(v!==null){i.shared.pending=null;var _=v,$=_.next;_.next=null,m===null?o=$:m.next=$,m=_;var te=e.alternate;te!==null&&(te=te.updateQueue,v=te.lastBaseUpdate,v!==m&&(v===null?te.firstBaseUpdate=$:v.next=$,te.lastBaseUpdate=_))}if(o!==null){var ie=i.baseState;m=0,te=$=_=null,v=o;do{var G=v.lane&-536870913,Q=G!==v.lane;if(Q?(Pe&G)===G:(n&G)===G){G!==0&&G===ln&&(Jo=!0),te!==null&&(te=te.next={lane:0,tag:v.tag,payload:v.payload,callback:null,next:null});e:{var ye=e,Ee=v;G=t;var rt=r;switch(Ee.tag){case 1:if(ye=Ee.payload,typeof ye=="function"){ie=ye.call(rt,ie,G);break e}ie=ye;break e;case 3:ye.flags=ye.flags&-65537|128;case 0:if(ye=Ee.payload,G=typeof ye=="function"?ye.call(rt,ie,G):ye,G==null)break e;ie=j({},ie,G);break e;case 2:nr=!0}}G=v.callback,G!==null&&(e.flags|=64,Q&&(e.flags|=8192),Q=i.callbacks,Q===null?i.callbacks=[G]:Q.push(G))}else Q={lane:G,tag:v.tag,payload:v.payload,callback:v.callback,next:null},te===null?($=te=Q,_=ie):te=te.next=Q,m|=G;if(v=v.next,v===null){if(v=i.shared.pending,v===null)break;Q=v,v=Q.next,Q.next=null,i.lastBaseUpdate=Q,i.shared.pending=null}}while(!0);te===null&&(_=ie),i.baseState=_,i.firstBaseUpdate=$,i.lastBaseUpdate=te,o===null&&(i.shared.lanes=0),ur|=m,e.lanes=m,e.memoizedState=ie}}function xu(e,t){if(typeof e!="function")throw Error(d(191,e));e.call(t)}function yu(e,t){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)xu(r[e],t)}var dn=S(null),il=S(0);function vu(e,t){e=Ga,ee(il,e),ee(dn,t),Ga=e|t.baseLanes}function Zo(){ee(il,Ga),ee(dn,dn.current)}function Ko(){Ga=il.current,L(dn),L(il)}var Jt=S(null),da=null;function or(e){var t=e.alternate;ee(ft,ft.current&1),ee(Jt,e),da===null&&(t===null||dn.current!==null||t.memoizedState!==null)&&(da=e)}function es(e){ee(ft,ft.current),ee(Jt,e),da===null&&(da=e)}function ju(e){e.tag===22?(ee(ft,ft.current),ee(Jt,e),da===null&&(da=e)):sr()}function sr(){ee(ft,ft.current),ee(Jt,Jt.current)}function Zt(e){L(Jt),da===e&&(da=null),L(ft)}var ft=S(0);function ll(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||lc(r)||oc(r)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ba=0,Me=null,tt=null,yt=null,ol=!1,un=!1,Lr=!1,sl=0,ai=0,pn=null,Mh=0;function ut(){throw Error(d(321))}function ts(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!It(e[r],t[r]))return!1;return!0}function as(e,t,r,n,i,o){return Ba=o,Me=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,F.H=e===null||e.memoizedState===null?np:bs,Lr=!1,o=r(n,i),Lr=!1,un&&(o=Su(t,r,n,i)),wu(e),o}function wu(e){F.H=ii;var t=tt!==null&&tt.next!==null;if(Ba=0,yt=tt=Me=null,ol=!1,ai=0,pn=null,t)throw Error(d(300));e===null||vt||(e=e.dependencies,e!==null&&Zi(e)&&(vt=!0))}function Su(e,t,r,n){Me=e;var i=0;do{if(un&&(pn=null),ai=0,un=!1,25<=i)throw Error(d(301));if(i+=1,yt=tt=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}F.H=ip,o=t(r,n)}while(un);return o}function Dh(){var e=F.H,t=e.useState()[0];return t=typeof t.then=="function"?ri(t):t,e=e.useState()[0],(tt!==null?tt.memoizedState:null)!==e&&(Me.flags|=1024),t}function rs(){var e=sl!==0;return sl=0,e}function ns(e,t,r){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r}function is(e){if(ol){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ol=!1}Ba=0,yt=tt=Me=null,un=!1,ai=sl=0,pn=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yt===null?Me.memoizedState=yt=e:yt=yt.next=e,yt}function gt(){if(tt===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=tt.next;var t=yt===null?Me.memoizedState:yt.next;if(t!==null)yt=t,tt=e;else{if(e===null)throw Me.alternate===null?Error(d(467)):Error(d(310));tt=e,e={memoizedState:tt.memoizedState,baseState:tt.baseState,baseQueue:tt.baseQueue,queue:tt.queue,next:null},yt===null?Me.memoizedState=yt=e:yt=yt.next=e}return yt}function cl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ri(e){var t=ai;return ai+=1,pn===null&&(pn=[]),e=mu(pn,e,t),t=Me,(yt===null?t.memoizedState:yt.next)===null&&(t=t.alternate,F.H=t===null||t.memoizedState===null?np:bs),e}function dl(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ri(e);if(e.$$typeof===I)return _t(e)}throw Error(d(438,String(e)))}function ls(e){var t=null,r=Me.updateQueue;if(r!==null&&(t=r.memoCache),t==null){var n=Me.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),r===null&&(r=cl(),Me.updateQueue=r),r.memoCache=t,r=t.data[t.index],r===void 0)for(r=t.data[t.index]=Array(e),n=0;n<e;n++)r[n]=le;return t.index++,r}function Ua(e,t){return typeof t=="function"?t(e):t}function ul(e){var t=gt();return os(t,tt,e)}function os(e,t,r){var n=e.queue;if(n===null)throw Error(d(311));n.lastRenderedReducer=r;var i=e.baseQueue,o=n.pending;if(o!==null){if(i!==null){var m=i.next;i.next=o.next,o.next=m}t.baseQueue=i=o,n.pending=null}if(o=e.baseState,i===null)e.memoizedState=o;else{t=i.next;var v=m=null,_=null,$=t,te=!1;do{var ie=$.lane&-536870913;if(ie!==$.lane?(Pe&ie)===ie:(Ba&ie)===ie){var G=$.revertLane;if(G===0)_!==null&&(_=_.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),ie===ln&&(te=!0);else if((Ba&G)===G){$=$.next,G===ln&&(te=!0);continue}else ie={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},_===null?(v=_=ie,m=o):_=_.next=ie,Me.lanes|=G,ur|=G;ie=$.action,Lr&&r(o,ie),o=$.hasEagerState?$.eagerState:r(o,ie)}else G={lane:ie,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},_===null?(v=_=G,m=o):_=_.next=G,Me.lanes|=ie,ur|=ie;$=$.next}while($!==null&&$!==t);if(_===null?m=o:_.next=v,!It(o,e.memoizedState)&&(vt=!0,te&&(r=on,r!==null)))throw r;e.memoizedState=o,e.baseState=m,e.baseQueue=_,n.lastRenderedState=o}return i===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function ss(e){var t=gt(),r=t.queue;if(r===null)throw Error(d(311));r.lastRenderedReducer=e;var n=r.dispatch,i=r.pending,o=t.memoizedState;if(i!==null){r.pending=null;var m=i=i.next;do o=e(o,m.action),m=m.next;while(m!==i);It(o,t.memoizedState)||(vt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),r.lastRenderedState=o}return[o,n]}function Nu(e,t,r){var n=Me,i=gt(),o=Xe;if(o){if(r===void 0)throw Error(d(407));r=r()}else r=t();var m=!It((tt||i).memoizedState,r);if(m&&(i.memoizedState=r,vt=!0),i=i.queue,us(zu.bind(null,n,i,e),[e]),i.getSnapshot!==t||m||yt!==null&&yt.memoizedState.tag&1){if(n.flags|=2048,mn(9,{destroy:void 0},Cu.bind(null,n,i,r,t),null),nt===null)throw Error(d(349));o||(Ba&127)!==0||ku(n,t,r)}return r}function ku(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=Me.updateQueue,t===null?(t=cl(),Me.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function Cu(e,t,r,n){t.value=r,t.getSnapshot=n,Eu(t)&&Tu(e)}function zu(e,t,r){return r(function(){Eu(t)&&Tu(e)})}function Eu(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!It(e,r)}catch{return!0}}function Tu(e){var t=zr(e,2);t!==null&&$t(t,e,2)}function cs(e){var t=Dt();if(typeof e=="function"){var r=e;if(e=r(),Lr){Fe(!0);try{r()}finally{Fe(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:e},t}function _u(e,t,r,n){return e.baseState=r,os(e,tt,typeof n=="function"?n:Ua)}function Lh(e,t,r,n,i){if(fl(e))throw Error(d(485));if(e=t.action,e!==null){var o={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){o.listeners.push(m)}};F.T!==null?r(!0):o.isTransition=!1,n(o),r=t.pending,r===null?(o.next=t.pending=o,Au(t,o)):(o.next=r.next,t.pending=r.next=o)}}function Au(e,t){var r=t.action,n=t.payload,i=e.state;if(t.isTransition){var o=F.T,m={};F.T=m;try{var v=r(i,n),_=F.S;_!==null&&_(m,v),Ru(e,t,v)}catch($){ds(e,t,$)}finally{o!==null&&m.types!==null&&(o.types=m.types),F.T=o}}else try{o=r(i,n),Ru(e,t,o)}catch($){ds(e,t,$)}}function Ru(e,t,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(n){Ou(e,t,n)},function(n){return ds(e,t,n)}):Ou(e,t,r)}function Ou(e,t,r){t.status="fulfilled",t.value=r,Mu(t),e.state=r,t=e.pending,t!==null&&(r=t.next,r===t?e.pending=null:(r=r.next,t.next=r,Au(e,r)))}function ds(e,t,r){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=r,Mu(t),t=t.next;while(t!==n)}e.action=null}function Mu(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Du(e,t){return t}function Lu(e,t){if(Xe){var r=nt.formState;if(r!==null){e:{var n=Me;if(Xe){if(it){t:{for(var i=it,o=ca;i.nodeType!==8;){if(!o){i=null;break t}if(i=ua(i.nextSibling),i===null){i=null;break t}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){it=ua(i.nextSibling),n=i.data==="F!";break e}}ar(n)}n=!1}n&&(t=r[0])}}return r=Dt(),r.memoizedState=r.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Du,lastRenderedState:t},r.queue=n,r=tp.bind(null,Me,n),n.dispatch=r,n=cs(!1),o=hs.bind(null,Me,!1,n.queue),n=Dt(),i={state:t,dispatch:null,action:e,pending:null},n.queue=i,r=Lh.bind(null,Me,i,o,r),i.dispatch=r,n.memoizedState=e,[t,r,!1]}function Bu(e){var t=gt();return Uu(t,tt,e)}function Uu(e,t,r){if(t=os(e,t,Du)[0],e=ul(Ua)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=ri(t)}catch(m){throw m===sn?tl:m}else n=t;t=gt();var i=t.queue,o=i.dispatch;return r!==t.memoizedState&&(Me.flags|=2048,mn(9,{destroy:void 0},Bh.bind(null,i,r),null)),[n,o,e]}function Bh(e,t){e.action=t}function Hu(e){var t=gt(),r=tt;if(r!==null)return Uu(t,r,e);gt(),t=t.memoizedState,r=gt();var n=r.queue.dispatch;return r.memoizedState=e,[t,n,!1]}function mn(e,t,r,n){return e={tag:e,create:r,deps:n,inst:t,next:null},t=Me.updateQueue,t===null&&(t=cl(),Me.updateQueue=t),r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e),e}function qu(){return gt().memoizedState}function pl(e,t,r,n){var i=Dt();Me.flags|=e,i.memoizedState=mn(1|t,{destroy:void 0},r,n===void 0?null:n)}function ml(e,t,r,n){var i=gt();n=n===void 0?null:n;var o=i.memoizedState.inst;tt!==null&&n!==null&&ts(n,tt.memoizedState.deps)?i.memoizedState=mn(t,o,r,n):(Me.flags|=e,i.memoizedState=mn(1|t,o,r,n))}function Yu(e,t){pl(8390656,8,e,t)}function us(e,t){ml(2048,8,e,t)}function Uh(e){Me.flags|=4;var t=Me.updateQueue;if(t===null)t=cl(),Me.updateQueue=t,t.events=[e];else{var r=t.events;r===null?t.events=[e]:r.push(e)}}function Fu(e){var t=gt().memoizedState;return Uh({ref:t,nextImpl:e}),function(){if((We&2)!==0)throw Error(d(440));return t.impl.apply(void 0,arguments)}}function Pu(e,t){return ml(4,2,e,t)}function $u(e,t){return ml(4,4,e,t)}function Gu(e,t){if(typeof t=="function"){e=e();var r=t(e);return function(){typeof r=="function"?r():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xu(e,t,r){r=r!=null?r.concat([e]):null,ml(4,4,Gu.bind(null,t,e),r)}function ps(){}function Vu(e,t){var r=gt();t=t===void 0?null:t;var n=r.memoizedState;return t!==null&&ts(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function Qu(e,t){var r=gt();t=t===void 0?null:t;var n=r.memoizedState;if(t!==null&&ts(t,n[1]))return n[0];if(n=e(),Lr){Fe(!0);try{e()}finally{Fe(!1)}}return r.memoizedState=[n,t],n}function ms(e,t,r){return r===void 0||(Ba&1073741824)!==0&&(Pe&261930)===0?e.memoizedState=t:(e.memoizedState=r,e=Ip(),Me.lanes|=e,ur|=e,r)}function Iu(e,t,r,n){return It(r,t)?r:dn.current!==null?(e=ms(e,r,n),It(e,t)||(vt=!0),e):(Ba&42)===0||(Ba&1073741824)!==0&&(Pe&261930)===0?(vt=!0,e.memoizedState=r):(e=Ip(),Me.lanes|=e,ur|=e,t)}function Wu(e,t,r,n,i){var o=se.p;se.p=o!==0&&8>o?o:8;var m=F.T,v={};F.T=v,hs(e,!1,t,r);try{var _=i(),$=F.S;if($!==null&&$(v,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var te=Oh(_,n);ni(e,t,te,ta(e))}else ni(e,t,n,ta(e))}catch(ie){ni(e,t,{then:function(){},status:"rejected",reason:ie},ta())}finally{se.p=o,m!==null&&v.types!==null&&(m.types=v.types),F.T=m}}function Hh(){}function fs(e,t,r,n){if(e.tag!==5)throw Error(d(476));var i=Ju(e).queue;Wu(e,i,t,me,r===null?Hh:function(){return Zu(e),r(n)})}function Ju(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:me,baseState:me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:me},next:null};var r={};return t.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:r},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Zu(e){var t=Ju(e);t.next===null&&(t=e.alternate.memoizedState),ni(e,t.next.queue,{},ta())}function gs(){return _t(ji)}function Ku(){return gt().memoizedState}function ep(){return gt().memoizedState}function qh(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var r=ta();e=ir(r);var n=lr(t,e,r);n!==null&&($t(n,t,r),Kn(n,t,r)),t={cache:$o()},e.payload=t;return}t=t.return}}function Yh(e,t,r){var n=ta();r={lane:n,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fl(e)?ap(t,r):(r=Oo(e,t,r,n),r!==null&&($t(r,e,n),rp(r,t,n)))}function tp(e,t,r){var n=ta();ni(e,t,r,n)}function ni(e,t,r,n){var i={lane:n,revertLane:0,gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null};if(fl(e))ap(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var m=t.lastRenderedState,v=o(m,r);if(i.hasEagerState=!0,i.eagerState=v,It(v,m))return Qi(e,t,i,0),nt===null&&Vi(),!1}catch{}if(r=Oo(e,t,i,n),r!==null)return $t(r,e,n),rp(r,t,n),!0}return!1}function hs(e,t,r,n){if(n={lane:2,revertLane:Qs(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},fl(e)){if(t)throw Error(d(479))}else t=Oo(e,r,n,2),t!==null&&$t(t,e,2)}function fl(e){var t=e.alternate;return e===Me||t!==null&&t===Me}function ap(e,t){un=ol=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function rp(e,t,r){if((r&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,sd(e,r)}}var ii={readContext:_t,use:dl,useCallback:ut,useContext:ut,useEffect:ut,useImperativeHandle:ut,useLayoutEffect:ut,useInsertionEffect:ut,useMemo:ut,useReducer:ut,useRef:ut,useState:ut,useDebugValue:ut,useDeferredValue:ut,useTransition:ut,useSyncExternalStore:ut,useId:ut,useHostTransitionStatus:ut,useFormState:ut,useActionState:ut,useOptimistic:ut,useMemoCache:ut,useCacheRefresh:ut};ii.useEffectEvent=ut;var np={readContext:_t,use:dl,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:_t,useEffect:Yu,useImperativeHandle:function(e,t,r){r=r!=null?r.concat([e]):null,pl(4194308,4,Gu.bind(null,t,e),r)},useLayoutEffect:function(e,t){return pl(4194308,4,e,t)},useInsertionEffect:function(e,t){pl(4,2,e,t)},useMemo:function(e,t){var r=Dt();t=t===void 0?null:t;var n=e();if(Lr){Fe(!0);try{e()}finally{Fe(!1)}}return r.memoizedState=[n,t],n},useReducer:function(e,t,r){var n=Dt();if(r!==void 0){var i=r(t);if(Lr){Fe(!0);try{r(t)}finally{Fe(!1)}}}else i=t;return n.memoizedState=n.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},n.queue=e,e=e.dispatch=Yh.bind(null,Me,e),[n.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=cs(e);var t=e.queue,r=tp.bind(null,Me,t);return t.dispatch=r,[e.memoizedState,r]},useDebugValue:ps,useDeferredValue:function(e,t){var r=Dt();return ms(r,e,t)},useTransition:function(){var e=cs(!1);return e=Wu.bind(null,Me,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,r){var n=Me,i=Dt();if(Xe){if(r===void 0)throw Error(d(407));r=r()}else{if(r=t(),nt===null)throw Error(d(349));(Pe&127)!==0||ku(n,t,r)}i.memoizedState=r;var o={value:r,getSnapshot:t};return i.queue=o,Yu(zu.bind(null,n,o,e),[e]),n.flags|=2048,mn(9,{destroy:void 0},Cu.bind(null,n,o,r,t),null),r},useId:function(){var e=Dt(),t=nt.identifierPrefix;if(Xe){var r=ka,n=Na;r=(n&~(1<<32-be(n)-1)).toString(32)+r,t="_"+t+"R_"+r,r=sl++,0<r&&(t+="H"+r.toString(32)),t+="_"}else r=Mh++,t="_"+t+"r_"+r.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:gs,useFormState:Lu,useActionState:Lu,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=r,t=hs.bind(null,Me,!0,r),r.dispatch=t,[e,t]},useMemoCache:ls,useCacheRefresh:function(){return Dt().memoizedState=qh.bind(null,Me)},useEffectEvent:function(e){var t=Dt(),r={impl:e};return t.memoizedState=r,function(){if((We&2)!==0)throw Error(d(440));return r.impl.apply(void 0,arguments)}}},bs={readContext:_t,use:dl,useCallback:Vu,useContext:_t,useEffect:us,useImperativeHandle:Xu,useInsertionEffect:Pu,useLayoutEffect:$u,useMemo:Qu,useReducer:ul,useRef:qu,useState:function(){return ul(Ua)},useDebugValue:ps,useDeferredValue:function(e,t){var r=gt();return Iu(r,tt.memoizedState,e,t)},useTransition:function(){var e=ul(Ua)[0],t=gt().memoizedState;return[typeof e=="boolean"?e:ri(e),t]},useSyncExternalStore:Nu,useId:Ku,useHostTransitionStatus:gs,useFormState:Bu,useActionState:Bu,useOptimistic:function(e,t){var r=gt();return _u(r,tt,e,t)},useMemoCache:ls,useCacheRefresh:ep};bs.useEffectEvent=Fu;var ip={readContext:_t,use:dl,useCallback:Vu,useContext:_t,useEffect:us,useImperativeHandle:Xu,useInsertionEffect:Pu,useLayoutEffect:$u,useMemo:Qu,useReducer:ss,useRef:qu,useState:function(){return ss(Ua)},useDebugValue:ps,useDeferredValue:function(e,t){var r=gt();return tt===null?ms(r,e,t):Iu(r,tt.memoizedState,e,t)},useTransition:function(){var e=ss(Ua)[0],t=gt().memoizedState;return[typeof e=="boolean"?e:ri(e),t]},useSyncExternalStore:Nu,useId:Ku,useHostTransitionStatus:gs,useFormState:Hu,useActionState:Hu,useOptimistic:function(e,t){var r=gt();return tt!==null?_u(r,tt,e,t):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:ls,useCacheRefresh:ep};ip.useEffectEvent=Fu;function xs(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:j({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ys={enqueueSetState:function(e,t,r){e=e._reactInternals;var n=ta(),i=ir(n);i.payload=t,r!=null&&(i.callback=r),t=lr(e,i,n),t!==null&&($t(t,e,n),Kn(t,e,n))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=ta(),i=ir(n);i.tag=1,i.payload=t,r!=null&&(i.callback=r),t=lr(e,i,n),t!==null&&($t(t,e,n),Kn(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=ta(),n=ir(r);n.tag=2,t!=null&&(n.callback=t),t=lr(e,n,r),t!==null&&($t(t,e,r),Kn(t,e,r))}};function lp(e,t,r,n,i,o,m){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,o,m):t.prototype&&t.prototype.isPureReactComponent?!Gn(r,n)||!Gn(i,o):!0}function op(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ys.enqueueReplaceState(t,t.state,null)}function Br(e,t){var r=t;if("ref"in t){r={};for(var n in t)n!=="ref"&&(r[n]=t[n])}if(e=e.defaultProps){r===t&&(r=j({},r));for(var i in e)r[i]===void 0&&(r[i]=e[i])}return r}function sp(e){Xi(e)}function cp(e){console.error(e)}function dp(e){Xi(e)}function gl(e,t){try{var r=e.onUncaughtError;r(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function up(e,t,r){try{var n=e.onCaughtError;n(r.value,{componentStack:r.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function vs(e,t,r){return r=ir(r),r.tag=3,r.payload={element:null},r.callback=function(){gl(e,t)},r}function pp(e){return e=ir(e),e.tag=3,e}function mp(e,t,r,n){var i=r.type.getDerivedStateFromError;if(typeof i=="function"){var o=n.value;e.payload=function(){return i(o)},e.callback=function(){up(t,r,n)}}var m=r.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(e.callback=function(){up(t,r,n),typeof i!="function"&&(pr===null?pr=new Set([this]):pr.add(this));var v=n.stack;this.componentDidCatch(n.value,{componentStack:v!==null?v:""})})}function Fh(e,t,r,n,i){if(r.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=r.alternate,t!==null&&nn(t,r,i,!0),r=Jt.current,r!==null){switch(r.tag){case 31:case 13:return da===null?zl():r.alternate===null&&pt===0&&(pt=3),r.flags&=-257,r.flags|=65536,r.lanes=i,n===al?r.flags|=16384:(t=r.updateQueue,t===null?r.updateQueue=new Set([n]):t.add(n),Gs(e,n,i)),!1;case 22:return r.flags|=65536,n===al?r.flags|=16384:(t=r.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},r.updateQueue=t):(r=t.retryQueue,r===null?t.retryQueue=new Set([n]):r.add(n)),Gs(e,n,i)),!1}throw Error(d(435,r.tag))}return Gs(e,n,i),zl(),!1}if(Xe)return t=Jt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,n!==Ho&&(e=Error(d(422),{cause:n}),Qn(la(e,r)))):(n!==Ho&&(t=Error(d(423),{cause:n}),Qn(la(t,r))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,n=la(n,r),i=vs(e.stateNode,n,i),Wo(e,i),pt!==4&&(pt=2)),!1;var o=Error(d(520),{cause:n});if(o=la(o,r),mi===null?mi=[o]:mi.push(o),pt!==4&&(pt=2),t===null)return!0;n=la(n,r),r=t;do{switch(r.tag){case 3:return r.flags|=65536,e=i&-i,r.lanes|=e,e=vs(r.stateNode,n,e),Wo(r,e),!1;case 1:if(t=r.type,o=r.stateNode,(r.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(pr===null||!pr.has(o))))return r.flags|=65536,i&=-i,r.lanes|=i,i=pp(i),mp(i,e,r,n),Wo(r,i),!1}r=r.return}while(r!==null);return!1}var js=Error(d(461)),vt=!1;function At(e,t,r,n){t.child=e===null?bu(t,null,r,n):Dr(t,e.child,r,n)}function fp(e,t,r,n,i){r=r.render;var o=t.ref;if("ref"in n){var m={};for(var v in n)v!=="ref"&&(m[v]=n[v])}else m=n;return Ar(t),n=as(e,t,r,m,o,i),v=rs(),e!==null&&!vt?(ns(e,t,i),Ha(e,t,i)):(Xe&&v&&Bo(t),t.flags|=1,At(e,t,n,i),t.child)}function gp(e,t,r,n,i){if(e===null){var o=r.type;return typeof o=="function"&&!Mo(o)&&o.defaultProps===void 0&&r.compare===null?(t.tag=15,t.type=o,hp(e,t,o,n,i)):(e=Wi(r.type,null,n,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!Ts(e,i)){var m=o.memoizedProps;if(r=r.compare,r=r!==null?r:Gn,r(m,n)&&e.ref===t.ref)return Ha(e,t,i)}return t.flags|=1,e=Oa(o,n),e.ref=t.ref,e.return=t,t.child=e}function hp(e,t,r,n,i){if(e!==null){var o=e.memoizedProps;if(Gn(o,n)&&e.ref===t.ref)if(vt=!1,t.pendingProps=n=o,Ts(e,i))(e.flags&131072)!==0&&(vt=!0);else return t.lanes=e.lanes,Ha(e,t,i)}return ws(e,t,r,n,i)}function bp(e,t,r,n){var i=n.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|r:r,e!==null){for(n=t.child=e.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~o}else n=0,t.child=null;return xp(e,t,o,r,n)}if((r&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&el(t,o!==null?o.cachePool:null),o!==null?vu(t,o):Zo(),ju(t);else return n=t.lanes=536870912,xp(e,t,o!==null?o.baseLanes|r:r,r,n)}else o!==null?(el(t,o.cachePool),vu(t,o),sr(),t.memoizedState=null):(e!==null&&el(t,null),Zo(),sr());return At(e,t,i,r),t.child}function li(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function xp(e,t,r,n,i){var o=Xo();return o=o===null?null:{parent:xt._currentValue,pool:o},t.memoizedState={baseLanes:r,cachePool:o},e!==null&&el(t,null),Zo(),ju(t),e!==null&&nn(e,t,n,!0),t.childLanes=i,null}function hl(e,t){return t=xl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function yp(e,t,r){return Dr(t,e.child,null,r),e=hl(t,t.pendingProps),e.flags|=2,Zt(t),t.memoizedState=null,e}function Ph(e,t,r){var n=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Xe){if(n.mode==="hidden")return e=hl(t,n),t.lanes=536870912,li(null,e);if(es(t),(e=it)?(e=Am(e,ca),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:er!==null?{id:Na,overflow:ka}:null,retryLane:536870912,hydrationErrors:null},r=au(e),r.return=t,t.child=r,Tt=t,it=null)):e=null,e===null)throw ar(t);return t.lanes=536870912,null}return hl(t,n)}var o=e.memoizedState;if(o!==null){var m=o.dehydrated;if(es(t),i)if(t.flags&256)t.flags&=-257,t=yp(e,t,r);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(d(558));else if(vt||nn(e,t,r,!1),i=(r&e.childLanes)!==0,vt||i){if(n=nt,n!==null&&(m=cd(n,r),m!==0&&m!==o.retryLane))throw o.retryLane=m,zr(e,m),$t(n,e,m),js;zl(),t=yp(e,t,r)}else e=o.treeContext,it=ua(m.nextSibling),Tt=t,Xe=!0,tr=null,ca=!1,e!==null&&iu(t,e),t=hl(t,n),t.flags|=4096;return t}return e=Oa(e.child,{mode:n.mode,children:n.children}),e.ref=t.ref,t.child=e,e.return=t,e}function bl(e,t){var r=t.ref;if(r===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(d(284));(e===null||e.ref!==r)&&(t.flags|=4194816)}}function ws(e,t,r,n,i){return Ar(t),r=as(e,t,r,n,void 0,i),n=rs(),e!==null&&!vt?(ns(e,t,i),Ha(e,t,i)):(Xe&&n&&Bo(t),t.flags|=1,At(e,t,r,i),t.child)}function vp(e,t,r,n,i,o){return Ar(t),t.updateQueue=null,r=Su(t,n,r,i),wu(e),n=rs(),e!==null&&!vt?(ns(e,t,o),Ha(e,t,o)):(Xe&&n&&Bo(t),t.flags|=1,At(e,t,r,o),t.child)}function jp(e,t,r,n,i){if(Ar(t),t.stateNode===null){var o=en,m=r.contextType;typeof m=="object"&&m!==null&&(o=_t(m)),o=new r(n,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=ys,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=n,o.state=t.memoizedState,o.refs={},Qo(t),m=r.contextType,o.context=typeof m=="object"&&m!==null?_t(m):en,o.state=t.memoizedState,m=r.getDerivedStateFromProps,typeof m=="function"&&(xs(t,r,m,n),o.state=t.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(m=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),m!==o.state&&ys.enqueueReplaceState(o,o.state,null),ti(t,n,o,i),ei(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){o=t.stateNode;var v=t.memoizedProps,_=Br(r,v);o.props=_;var $=o.context,te=r.contextType;m=en,typeof te=="object"&&te!==null&&(m=_t(te));var ie=r.getDerivedStateFromProps;te=typeof ie=="function"||typeof o.getSnapshotBeforeUpdate=="function",v=t.pendingProps!==v,te||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(v||$!==m)&&op(t,o,n,m),nr=!1;var G=t.memoizedState;o.state=G,ti(t,n,o,i),ei(),$=t.memoizedState,v||G!==$||nr?(typeof ie=="function"&&(xs(t,r,ie,n),$=t.memoizedState),(_=nr||lp(t,r,_,n,G,$,m))?(te||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=$),o.props=n,o.state=$,o.context=m,n=_):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{o=t.stateNode,Io(e,t),m=t.memoizedProps,te=Br(r,m),o.props=te,ie=t.pendingProps,G=o.context,$=r.contextType,_=en,typeof $=="object"&&$!==null&&(_=_t($)),v=r.getDerivedStateFromProps,($=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(m!==ie||G!==_)&&op(t,o,n,_),nr=!1,G=t.memoizedState,o.state=G,ti(t,n,o,i),ei();var Q=t.memoizedState;m!==ie||G!==Q||nr||e!==null&&e.dependencies!==null&&Zi(e.dependencies)?(typeof v=="function"&&(xs(t,r,v,n),Q=t.memoizedState),(te=nr||lp(t,r,te,n,G,Q,_)||e!==null&&e.dependencies!==null&&Zi(e.dependencies))?($||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(n,Q,_),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(n,Q,_)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||m===e.memoizedProps&&G===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&G===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=Q),o.props=n,o.state=Q,o.context=_,n=te):(typeof o.componentDidUpdate!="function"||m===e.memoizedProps&&G===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||m===e.memoizedProps&&G===e.memoizedState||(t.flags|=1024),n=!1)}return o=n,bl(e,t),n=(t.flags&128)!==0,o||n?(o=t.stateNode,r=n&&typeof r.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&n?(t.child=Dr(t,e.child,null,i),t.child=Dr(t,null,r,i)):At(e,t,r,i),t.memoizedState=o.state,e=t.child):e=Ha(e,t,i),e}function wp(e,t,r,n){return Tr(),t.flags|=256,At(e,t,r,n),t.child}var Ss={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ns(e){return{baseLanes:e,cachePool:uu()}}function ks(e,t,r){return e=e!==null?e.childLanes&~r:0,t&&(e|=ea),e}function Sp(e,t,r){var n=t.pendingProps,i=!1,o=(t.flags&128)!==0,m;if((m=o)||(m=e!==null&&e.memoizedState===null?!1:(ft.current&2)!==0),m&&(i=!0,t.flags&=-129),m=(t.flags&32)!==0,t.flags&=-33,e===null){if(Xe){if(i?or(t):sr(),(e=it)?(e=Am(e,ca),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:er!==null?{id:Na,overflow:ka}:null,retryLane:536870912,hydrationErrors:null},r=au(e),r.return=t,t.child=r,Tt=t,it=null)):e=null,e===null)throw ar(t);return oc(e)?t.lanes=32:t.lanes=536870912,null}var v=n.children;return n=n.fallback,i?(sr(),i=t.mode,v=xl({mode:"hidden",children:v},i),n=Er(n,i,r,null),v.return=t,n.return=t,v.sibling=n,t.child=v,n=t.child,n.memoizedState=Ns(r),n.childLanes=ks(e,m,r),t.memoizedState=Ss,li(null,n)):(or(t),Cs(t,v))}var _=e.memoizedState;if(_!==null&&(v=_.dehydrated,v!==null)){if(o)t.flags&256?(or(t),t.flags&=-257,t=zs(e,t,r)):t.memoizedState!==null?(sr(),t.child=e.child,t.flags|=128,t=null):(sr(),v=n.fallback,i=t.mode,n=xl({mode:"visible",children:n.children},i),v=Er(v,i,r,null),v.flags|=2,n.return=t,v.return=t,n.sibling=v,t.child=n,Dr(t,e.child,null,r),n=t.child,n.memoizedState=Ns(r),n.childLanes=ks(e,m,r),t.memoizedState=Ss,t=li(null,n));else if(or(t),oc(v)){if(m=v.nextSibling&&v.nextSibling.dataset,m)var $=m.dgst;m=$,n=Error(d(419)),n.stack="",n.digest=m,Qn({value:n,source:null,stack:null}),t=zs(e,t,r)}else if(vt||nn(e,t,r,!1),m=(r&e.childLanes)!==0,vt||m){if(m=nt,m!==null&&(n=cd(m,r),n!==0&&n!==_.retryLane))throw _.retryLane=n,zr(e,n),$t(m,e,n),js;lc(v)||zl(),t=zs(e,t,r)}else lc(v)?(t.flags|=192,t.child=e.child,t=null):(e=_.treeContext,it=ua(v.nextSibling),Tt=t,Xe=!0,tr=null,ca=!1,e!==null&&iu(t,e),t=Cs(t,n.children),t.flags|=4096);return t}return i?(sr(),v=n.fallback,i=t.mode,_=e.child,$=_.sibling,n=Oa(_,{mode:"hidden",children:n.children}),n.subtreeFlags=_.subtreeFlags&65011712,$!==null?v=Oa($,v):(v=Er(v,i,r,null),v.flags|=2),v.return=t,n.return=t,n.sibling=v,t.child=n,li(null,n),n=t.child,v=e.child.memoizedState,v===null?v=Ns(r):(i=v.cachePool,i!==null?(_=xt._currentValue,i=i.parent!==_?{parent:_,pool:_}:i):i=uu(),v={baseLanes:v.baseLanes|r,cachePool:i}),n.memoizedState=v,n.childLanes=ks(e,m,r),t.memoizedState=Ss,li(e.child,n)):(or(t),r=e.child,e=r.sibling,r=Oa(r,{mode:"visible",children:n.children}),r.return=t,r.sibling=null,e!==null&&(m=t.deletions,m===null?(t.deletions=[e],t.flags|=16):m.push(e)),t.child=r,t.memoizedState=null,r)}function Cs(e,t){return t=xl({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function xl(e,t){return e=Wt(22,e,null,t),e.lanes=0,e}function zs(e,t,r){return Dr(t,e.child,null,r),e=Cs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Np(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Fo(e.return,t,r)}function Es(e,t,r,n,i,o){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:i,treeForkCount:o}:(m.isBackwards=t,m.rendering=null,m.renderingStartTime=0,m.last=n,m.tail=r,m.tailMode=i,m.treeForkCount=o)}function kp(e,t,r){var n=t.pendingProps,i=n.revealOrder,o=n.tail;n=n.children;var m=ft.current,v=(m&2)!==0;if(v?(m=m&1|2,t.flags|=128):m&=1,ee(ft,m),At(e,t,n,r),n=Xe?Vn:0,!v&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Np(e,r,t);else if(e.tag===19)Np(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(r=t.child,i=null;r!==null;)e=r.alternate,e!==null&&ll(e)===null&&(i=r),r=r.sibling;r=i,r===null?(i=t.child,t.child=null):(i=r.sibling,r.sibling=null),Es(t,!1,i,r,o,n);break;case"backwards":case"unstable_legacy-backwards":for(r=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ll(e)===null){t.child=i;break}e=i.sibling,i.sibling=r,r=i,i=e}Es(t,!0,r,null,o,n);break;case"together":Es(t,!1,null,null,void 0,n);break;default:t.memoizedState=null}return t.child}function Ha(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),ur|=t.lanes,(r&t.childLanes)===0)if(e!==null){if(nn(e,t,r,!1),(r&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(d(153));if(t.child!==null){for(e=t.child,r=Oa(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=Oa(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function Ts(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Zi(e)))}function $h(e,t,r){switch(t.tag){case 3:Te(t,t.stateNode.containerInfo),rr(t,xt,e.memoizedState.cache),Tr();break;case 27:case 5:Je(t);break;case 4:Te(t,t.stateNode.containerInfo);break;case 10:rr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,es(t),null;break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(or(t),t.flags|=128,null):(r&t.child.childLanes)!==0?Sp(e,t,r):(or(t),e=Ha(e,t,r),e!==null?e.sibling:null);or(t);break;case 19:var i=(e.flags&128)!==0;if(n=(r&t.childLanes)!==0,n||(nn(e,t,r,!1),n=(r&t.childLanes)!==0),i){if(n)return kp(e,t,r);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ee(ft,ft.current),n)break;return null;case 22:return t.lanes=0,bp(e,t,r,t.pendingProps);case 24:rr(t,xt,e.memoizedState.cache)}return Ha(e,t,r)}function Cp(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps)vt=!0;else{if(!Ts(e,r)&&(t.flags&128)===0)return vt=!1,$h(e,t,r);vt=(e.flags&131072)!==0}else vt=!1,Xe&&(t.flags&1048576)!==0&&nu(t,Vn,t.index);switch(t.lanes=0,t.tag){case 16:e:{var n=t.pendingProps;if(e=Or(t.elementType),t.type=e,typeof e=="function")Mo(e)?(n=Br(e,n),t.tag=1,t=jp(null,t,e,n,r)):(t.tag=0,t=ws(null,t,e,n,r));else{if(e!=null){var i=e.$$typeof;if(i===O){t.tag=11,t=fp(null,t,e,n,r);break e}else if(i===R){t.tag=14,t=gp(null,t,e,n,r);break e}}throw t=Se(e)||e,Error(d(306,t,""))}}return t;case 0:return ws(e,t,t.type,t.pendingProps,r);case 1:return n=t.type,i=Br(n,t.pendingProps),jp(e,t,n,i,r);case 3:e:{if(Te(t,t.stateNode.containerInfo),e===null)throw Error(d(387));n=t.pendingProps;var o=t.memoizedState;i=o.element,Io(e,t),ti(t,n,null,r);var m=t.memoizedState;if(n=m.cache,rr(t,xt,n),n!==o.cache&&Po(t,[xt],r,!0),ei(),n=m.element,o.isDehydrated)if(o={element:n,isDehydrated:!1,cache:m.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=wp(e,t,n,r);break e}else if(n!==i){i=la(Error(d(424)),t),Qn(i),t=wp(e,t,n,r);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,it=ua(e.firstChild),Tt=t,Xe=!0,tr=null,ca=!0,r=bu(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(Tr(),n===i){t=Ha(e,t,r);break e}At(e,t,n,r)}t=t.child}return t;case 26:return bl(e,t),e===null?(r=Bm(t.type,null,t.pendingProps,null))?t.memoizedState=r:Xe||(r=t.type,e=t.pendingProps,n=Ml(fe.current).createElement(r),n[Et]=t,n[Ut]=e,Rt(n,r,e),St(n),t.stateNode=n):t.memoizedState=Bm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Je(t),e===null&&Xe&&(n=t.stateNode=Mm(t.type,t.pendingProps,fe.current),Tt=t,ca=!0,i=it,hr(t.type)?(sc=i,it=ua(n.firstChild)):it=i),At(e,t,t.pendingProps.children,r),bl(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Xe&&((i=n=it)&&(n=v0(n,t.type,t.pendingProps,ca),n!==null?(t.stateNode=n,Tt=t,it=ua(n.firstChild),ca=!1,i=!0):i=!1),i||ar(t)),Je(t),i=t.type,o=t.pendingProps,m=e!==null?e.memoizedProps:null,n=o.children,rc(i,o)?n=null:m!==null&&rc(i,m)&&(t.flags|=32),t.memoizedState!==null&&(i=as(e,t,Dh,null,null,r),ji._currentValue=i),bl(e,t),At(e,t,n,r),t.child;case 6:return e===null&&Xe&&((e=r=it)&&(r=j0(r,t.pendingProps,ca),r!==null?(t.stateNode=r,Tt=t,it=null,e=!0):e=!1),e||ar(t)),null;case 13:return Sp(e,t,r);case 4:return Te(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Dr(t,null,n,r):At(e,t,n,r),t.child;case 11:return fp(e,t,t.type,t.pendingProps,r);case 7:return At(e,t,t.pendingProps,r),t.child;case 8:return At(e,t,t.pendingProps.children,r),t.child;case 12:return At(e,t,t.pendingProps.children,r),t.child;case 10:return n=t.pendingProps,rr(t,t.type,n.value),At(e,t,n.children,r),t.child;case 9:return i=t.type._context,n=t.pendingProps.children,Ar(t),i=_t(i),n=n(i),t.flags|=1,At(e,t,n,r),t.child;case 14:return gp(e,t,t.type,t.pendingProps,r);case 15:return hp(e,t,t.type,t.pendingProps,r);case 19:return kp(e,t,r);case 31:return Ph(e,t,r);case 22:return bp(e,t,r,t.pendingProps);case 24:return Ar(t),n=_t(xt),e===null?(i=Xo(),i===null&&(i=nt,o=$o(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=r),i=o),t.memoizedState={parent:n,cache:i},Qo(t),rr(t,xt,i)):((e.lanes&r)!==0&&(Io(e,t),ti(t,null,null,r),ei()),i=e.memoizedState,o=t.memoizedState,i.parent!==n?(i={parent:n,cache:n},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),rr(t,xt,n)):(n=o.cache,rr(t,xt,n),n!==i.cache&&Po(t,[xt],r,!0))),At(e,t,t.pendingProps.children,r),t.child;case 29:throw t.pendingProps}throw Error(d(156,t.tag))}function qa(e){e.flags|=4}function _s(e,t,r,n,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Kp())e.flags|=8192;else throw Mr=al,Vo}else e.flags&=-16777217}function zp(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Fm(t))if(Kp())e.flags|=8192;else throw Mr=al,Vo}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ld():536870912,e.lanes|=t,bn|=t)}function oi(e,t){if(!Xe)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function lt(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags&65011712,n|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)r|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function Gh(e,t,r){var n=t.pendingProps;switch(Uo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(t),null;case 1:return lt(t),null;case 3:return r=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),La(xt),ue(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(rn(t)?qa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,qo())),lt(t),null;case 26:var i=t.type,o=t.memoizedState;return e===null?(qa(t),o!==null?(lt(t),zp(t,o)):(lt(t),_s(t,i,null,n,r))):o?o!==e.memoizedState?(qa(t),lt(t),zp(t,o)):(lt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==n&&qa(t),lt(t),_s(t,i,e,n,r)),null;case 27:if(Lt(t),r=fe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&qa(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return lt(t),null}e=de.current,rn(t)?lu(t):(e=Mm(i,n,r),t.stateNode=e,qa(t))}return lt(t),null;case 5:if(Lt(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&qa(t);else{if(!n){if(t.stateNode===null)throw Error(d(166));return lt(t),null}if(o=de.current,rn(t))lu(t);else{var m=Ml(fe.current);switch(o){case 1:o=m.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:o=m.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":o=m.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":o=m.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":o=m.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof n.is=="string"?m.createElement("select",{is:n.is}):m.createElement("select"),n.multiple?o.multiple=!0:n.size&&(o.size=n.size);break;default:o=typeof n.is=="string"?m.createElement(i,{is:n.is}):m.createElement(i)}}o[Et]=t,o[Ut]=n;e:for(m=t.child;m!==null;){if(m.tag===5||m.tag===6)o.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;m=m.return}m.sibling.return=m.return,m=m.sibling}t.stateNode=o;e:switch(Rt(o,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&qa(t)}}return lt(t),_s(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,r),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&qa(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(d(166));if(e=fe.current,rn(t)){if(e=t.stateNode,r=t.memoizedProps,n=null,i=Tt,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}e[Et]=t,e=!!(e.nodeValue===r||n!==null&&n.suppressHydrationWarning===!0||Sm(e.nodeValue,r)),e||ar(t,!0)}else e=Ml(e).createTextNode(n),e[Et]=t,t.stateNode=e}return lt(t),null;case 31:if(r=t.memoizedState,e===null||e.memoizedState!==null){if(n=rn(t),r!==null){if(e===null){if(!n)throw Error(d(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Et]=t}else Tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;lt(t),e=!1}else r=qo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),e=!0;if(!e)return t.flags&256?(Zt(t),t):(Zt(t),null);if((t.flags&128)!==0)throw Error(d(558))}return lt(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=rn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(d(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(d(317));i[Et]=t}else Tr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;lt(t),i=!1}else i=qo(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Zt(t),t):(Zt(t),null)}return Zt(t),(t.flags&128)!==0?(t.lanes=r,t):(r=n!==null,e=e!==null&&e.memoizedState!==null,r&&(n=t.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),o=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(o=n.memoizedState.cachePool.pool),o!==i&&(n.flags|=2048)),r!==e&&r&&(t.child.flags|=8192),yl(t,t.updateQueue),lt(t),null);case 4:return ue(),e===null&&Zs(t.stateNode.containerInfo),lt(t),null;case 10:return La(t.type),lt(t),null;case 19:if(L(ft),n=t.memoizedState,n===null)return lt(t),null;if(i=(t.flags&128)!==0,o=n.rendering,o===null)if(i)oi(n,!1);else{if(pt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=ll(e),o!==null){for(t.flags|=128,oi(n,!1),e=o.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=r,r=t.child;r!==null;)tu(r,e),r=r.sibling;return ee(ft,ft.current&1|2),Xe&&Ma(t,n.treeForkCount),t.child}e=e.sibling}n.tail!==null&&N()>Nl&&(t.flags|=128,i=!0,oi(n,!1),t.lanes=4194304)}else{if(!i)if(e=ll(o),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),oi(n,!0),n.tail===null&&n.tailMode==="hidden"&&!o.alternate&&!Xe)return lt(t),null}else 2*N()-n.renderingStartTime>Nl&&r!==536870912&&(t.flags|=128,i=!0,oi(n,!1),t.lanes=4194304);n.isBackwards?(o.sibling=t.child,t.child=o):(e=n.last,e!==null?e.sibling=o:t.child=o,n.last=o)}return n.tail!==null?(e=n.tail,n.rendering=e,n.tail=e.sibling,n.renderingStartTime=N(),e.sibling=null,r=ft.current,ee(ft,i?r&1|2:r&1),Xe&&Ma(t,n.treeForkCount),e):(lt(t),null);case 22:case 23:return Zt(t),Ko(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(r&536870912)!==0&&(t.flags&128)===0&&(lt(t),t.subtreeFlags&6&&(t.flags|=8192)):lt(t),r=t.updateQueue,r!==null&&yl(t,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==r&&(t.flags|=2048),e!==null&&L(Rr),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),La(xt),lt(t),null;case 25:return null;case 30:return null}throw Error(d(156,t.tag))}function Xh(e,t){switch(Uo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return La(xt),ue(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Lt(t),null;case 31:if(t.memoizedState!==null){if(Zt(t),t.alternate===null)throw Error(d(340));Tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Zt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(d(340));Tr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(ft),null;case 4:return ue(),null;case 10:return La(t.type),null;case 22:case 23:return Zt(t),Ko(),e!==null&&L(Rr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return La(xt),null;case 25:return null;default:return null}}function Ep(e,t){switch(Uo(t),t.tag){case 3:La(xt),ue();break;case 26:case 27:case 5:Lt(t);break;case 4:ue();break;case 31:t.memoizedState!==null&&Zt(t);break;case 13:Zt(t);break;case 19:L(ft);break;case 10:La(t.type);break;case 22:case 23:Zt(t),Ko(),e!==null&&L(Rr);break;case 24:La(xt)}}function si(e,t){try{var r=t.updateQueue,n=r!==null?r.lastEffect:null;if(n!==null){var i=n.next;r=i;do{if((r.tag&e)===e){n=void 0;var o=r.create,m=r.inst;n=o(),m.destroy=n}r=r.next}while(r!==i)}}catch(v){et(t,t.return,v)}}function cr(e,t,r){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var o=i.next;n=o;do{if((n.tag&e)===e){var m=n.inst,v=m.destroy;if(v!==void 0){m.destroy=void 0,i=t;var _=r,$=v;try{$()}catch(te){et(i,_,te)}}}n=n.next}while(n!==o)}}catch(te){et(t,t.return,te)}}function Tp(e){var t=e.updateQueue;if(t!==null){var r=e.stateNode;try{yu(t,r)}catch(n){et(e,e.return,n)}}}function _p(e,t,r){r.props=Br(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(n){et(e,t,n)}}function ci(e,t){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof r=="function"?e.refCleanup=r(n):r.current=n}}catch(i){et(e,t,i)}}function Ca(e,t){var r=e.ref,n=e.refCleanup;if(r!==null)if(typeof n=="function")try{n()}catch(i){et(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(i){et(e,t,i)}else r.current=null}function Ap(e){var t=e.type,r=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":r.autoFocus&&n.focus();break e;case"img":r.src?n.src=r.src:r.srcSet&&(n.srcset=r.srcSet)}}catch(i){et(e,e.return,i)}}function As(e,t,r){try{var n=e.stateNode;f0(n,e.type,r,t),n[Ut]=t}catch(i){et(e,e.return,i)}}function Rp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hr(e.type)||e.tag===4}function Rs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Rp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Os(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,t):(t=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,t.appendChild(e),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Aa));else if(n!==4&&(n===27&&hr(e.type)&&(r=e.stateNode,t=null),e=e.child,e!==null))for(Os(e,t,r),e=e.sibling;e!==null;)Os(e,t,r),e=e.sibling}function vl(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(n===27&&hr(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(vl(e,t,r),e=e.sibling;e!==null;)vl(e,t,r),e=e.sibling}function Op(e){var t=e.stateNode,r=e.memoizedProps;try{for(var n=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Rt(t,n,r),t[Et]=e,t[Ut]=r}catch(o){et(e,e.return,o)}}var Ya=!1,jt=!1,Ms=!1,Mp=typeof WeakSet=="function"?WeakSet:Set,Nt=null;function Vh(e,t){if(e=e.containerInfo,tc=Yl,e=Xd(e),zo(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var i=n.anchorOffset,o=n.focusNode;n=n.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var m=0,v=-1,_=-1,$=0,te=0,ie=e,G=null;t:for(;;){for(var Q;ie!==r||i!==0&&ie.nodeType!==3||(v=m+i),ie!==o||n!==0&&ie.nodeType!==3||(_=m+n),ie.nodeType===3&&(m+=ie.nodeValue.length),(Q=ie.firstChild)!==null;)G=ie,ie=Q;for(;;){if(ie===e)break t;if(G===r&&++$===i&&(v=m),G===o&&++te===n&&(_=m),(Q=ie.nextSibling)!==null)break;ie=G,G=ie.parentNode}ie=Q}r=v===-1||_===-1?null:{start:v,end:_}}else r=null}r=r||{start:0,end:0}}else r=null;for(ac={focusedElem:e,selectionRange:r},Yl=!1,Nt=t;Nt!==null;)if(t=Nt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Nt=e;else for(;Nt!==null;){switch(t=Nt,o=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(r=0;r<e.length;r++)i=e[r],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&o!==null){e=void 0,r=t,i=o.memoizedProps,o=o.memoizedState,n=r.stateNode;try{var ye=Br(r.type,i);e=n.getSnapshotBeforeUpdate(ye,o),n.__reactInternalSnapshotBeforeUpdate=e}catch(Ee){et(r,r.return,Ee)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,r=e.nodeType,r===9)ic(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ic(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(d(163))}if(e=t.sibling,e!==null){e.return=t.return,Nt=e;break}Nt=t.return}}function Dp(e,t,r){var n=r.flags;switch(r.tag){case 0:case 11:case 15:Pa(e,r),n&4&&si(5,r);break;case 1:if(Pa(e,r),n&4)if(e=r.stateNode,t===null)try{e.componentDidMount()}catch(m){et(r,r.return,m)}else{var i=Br(r.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(m){et(r,r.return,m)}}n&64&&Tp(r),n&512&&ci(r,r.return);break;case 3:if(Pa(e,r),n&64&&(e=r.updateQueue,e!==null)){if(t=null,r.child!==null)switch(r.child.tag){case 27:case 5:t=r.child.stateNode;break;case 1:t=r.child.stateNode}try{yu(e,t)}catch(m){et(r,r.return,m)}}break;case 27:t===null&&n&4&&Op(r);case 26:case 5:Pa(e,r),t===null&&n&4&&Ap(r),n&512&&ci(r,r.return);break;case 12:Pa(e,r);break;case 31:Pa(e,r),n&4&&Up(e,r);break;case 13:Pa(e,r),n&4&&Hp(e,r),n&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=a0.bind(null,r),w0(e,r))));break;case 22:if(n=r.memoizedState!==null||Ya,!n){t=t!==null&&t.memoizedState!==null||jt,i=Ya;var o=jt;Ya=n,(jt=t)&&!o?$a(e,r,(r.subtreeFlags&8772)!==0):Pa(e,r),Ya=i,jt=o}break;case 30:break;default:Pa(e,r)}}function Lp(e){var t=e.alternate;t!==null&&(e.alternate=null,Lp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&co(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ot=null,qt=!1;function Fa(e,t,r){for(r=r.child;r!==null;)Bp(e,t,r),r=r.sibling}function Bp(e,t,r){if(ze&&typeof ze.onCommitFiberUnmount=="function")try{ze.onCommitFiberUnmount(ge,r)}catch{}switch(r.tag){case 26:jt||Ca(r,t),Fa(e,t,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:jt||Ca(r,t);var n=ot,i=qt;hr(r.type)&&(ot=r.stateNode,qt=!1),Fa(e,t,r),xi(r.stateNode),ot=n,qt=i;break;case 5:jt||Ca(r,t);case 6:if(n=ot,i=qt,ot=null,Fa(e,t,r),ot=n,qt=i,ot!==null)if(qt)try{(ot.nodeType===9?ot.body:ot.nodeName==="HTML"?ot.ownerDocument.body:ot).removeChild(r.stateNode)}catch(o){et(r,t,o)}else try{ot.removeChild(r.stateNode)}catch(o){et(r,t,o)}break;case 18:ot!==null&&(qt?(e=ot,Tm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),kn(e)):Tm(ot,r.stateNode));break;case 4:n=ot,i=qt,ot=r.stateNode.containerInfo,qt=!0,Fa(e,t,r),ot=n,qt=i;break;case 0:case 11:case 14:case 15:cr(2,r,t),jt||cr(4,r,t),Fa(e,t,r);break;case 1:jt||(Ca(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"&&_p(r,t,n)),Fa(e,t,r);break;case 21:Fa(e,t,r);break;case 22:jt=(n=jt)||r.memoizedState!==null,Fa(e,t,r),jt=n;break;default:Fa(e,t,r)}}function Up(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kn(e)}catch(r){et(t,t.return,r)}}}function Hp(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kn(e)}catch(r){et(t,t.return,r)}}function Qh(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Mp),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Mp),t;default:throw Error(d(435,e.tag))}}function jl(e,t){var r=Qh(e);t.forEach(function(n){if(!r.has(n)){r.add(n);var i=r0.bind(null,e,n);n.then(i,i)}})}function Yt(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var i=r[n],o=e,m=t,v=m;e:for(;v!==null;){switch(v.tag){case 27:if(hr(v.type)){ot=v.stateNode,qt=!1;break e}break;case 5:ot=v.stateNode,qt=!1;break e;case 3:case 4:ot=v.stateNode.containerInfo,qt=!0;break e}v=v.return}if(ot===null)throw Error(d(160));Bp(o,m,i),ot=null,qt=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)qp(t,e),t=t.sibling}var xa=null;function qp(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Yt(t,e),Ft(e),n&4&&(cr(3,e,e.return),si(3,e),cr(5,e,e.return));break;case 1:Yt(t,e),Ft(e),n&512&&(jt||r===null||Ca(r,r.return)),n&64&&Ya&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?n:r.concat(n))));break;case 26:var i=xa;if(Yt(t,e),Ft(e),n&512&&(jt||r===null||Ca(r,r.return)),n&4){var o=r!==null?r.memoizedState:null;if(n=e.memoizedState,r===null)if(n===null)if(e.stateNode===null){e:{n=e.type,r=e.memoizedProps,i=i.ownerDocument||i;t:switch(n){case"title":o=i.getElementsByTagName("title")[0],(!o||o[Ln]||o[Et]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(n),i.head.insertBefore(o,i.querySelector("head > title"))),Rt(o,n,r),o[Et]=e,St(o),n=o;break e;case"link":var m=qm("link","href",i).get(n+(r.href||""));if(m){for(var v=0;v<m.length;v++)if(o=m[v],o.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&o.getAttribute("rel")===(r.rel==null?null:r.rel)&&o.getAttribute("title")===(r.title==null?null:r.title)&&o.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){m.splice(v,1);break t}}o=i.createElement(n),Rt(o,n,r),i.head.appendChild(o);break;case"meta":if(m=qm("meta","content",i).get(n+(r.content||""))){for(v=0;v<m.length;v++)if(o=m[v],o.getAttribute("content")===(r.content==null?null:""+r.content)&&o.getAttribute("name")===(r.name==null?null:r.name)&&o.getAttribute("property")===(r.property==null?null:r.property)&&o.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&o.getAttribute("charset")===(r.charSet==null?null:r.charSet)){m.splice(v,1);break t}}o=i.createElement(n),Rt(o,n,r),i.head.appendChild(o);break;default:throw Error(d(468,n))}o[Et]=e,St(o),n=o}e.stateNode=n}else Ym(i,e.type,e.stateNode);else e.stateNode=Hm(i,n,e.memoizedProps);else o!==n?(o===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):o.count--,n===null?Ym(i,e.type,e.stateNode):Hm(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&As(e,e.memoizedProps,r.memoizedProps)}break;case 27:Yt(t,e),Ft(e),n&512&&(jt||r===null||Ca(r,r.return)),r!==null&&n&4&&As(e,e.memoizedProps,r.memoizedProps);break;case 5:if(Yt(t,e),Ft(e),n&512&&(jt||r===null||Ca(r,r.return)),e.flags&32){i=e.stateNode;try{Vr(i,"")}catch(ye){et(e,e.return,ye)}}n&4&&e.stateNode!=null&&(i=e.memoizedProps,As(e,i,r!==null?r.memoizedProps:i)),n&1024&&(Ms=!0);break;case 6:if(Yt(t,e),Ft(e),n&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,r=e.stateNode;try{r.nodeValue=n}catch(ye){et(e,e.return,ye)}}break;case 3:if(Bl=null,i=xa,xa=Dl(t.containerInfo),Yt(t,e),xa=i,Ft(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{kn(t.containerInfo)}catch(ye){et(e,e.return,ye)}Ms&&(Ms=!1,Yp(e));break;case 4:n=xa,xa=Dl(e.stateNode.containerInfo),Yt(t,e),Ft(e),xa=n;break;case 12:Yt(t,e),Ft(e);break;case 31:Yt(t,e),Ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,jl(e,n)));break;case 13:Yt(t,e),Ft(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Sl=N()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,jl(e,n)));break;case 22:i=e.memoizedState!==null;var _=r!==null&&r.memoizedState!==null,$=Ya,te=jt;if(Ya=$||i,jt=te||_,Yt(t,e),jt=te,Ya=$,Ft(e),n&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(r===null||_||Ya||jt||Ur(e)),r=null,t=e;;){if(t.tag===5||t.tag===26){if(r===null){_=r=t;try{if(o=_.stateNode,i)m=o.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none";else{v=_.stateNode;var ie=_.memoizedProps.style,G=ie!=null&&ie.hasOwnProperty("display")?ie.display:null;v.style.display=G==null||typeof G=="boolean"?"":(""+G).trim()}}catch(ye){et(_,_.return,ye)}}}else if(t.tag===6){if(r===null){_=t;try{_.stateNode.nodeValue=i?"":_.memoizedProps}catch(ye){et(_,_.return,ye)}}}else if(t.tag===18){if(r===null){_=t;try{var Q=_.stateNode;i?_m(Q,!0):_m(_.stateNode,!1)}catch(ye){et(_,_.return,ye)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;r===t&&(r=null),t=t.return}r===t&&(r=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(r=n.retryQueue,r!==null&&(n.retryQueue=null,jl(e,r))));break;case 19:Yt(t,e),Ft(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,jl(e,n)));break;case 30:break;case 21:break;default:Yt(t,e),Ft(e)}}function Ft(e){var t=e.flags;if(t&2){try{for(var r,n=e.return;n!==null;){if(Rp(n)){r=n;break}n=n.return}if(r==null)throw Error(d(160));switch(r.tag){case 27:var i=r.stateNode,o=Rs(e);vl(e,o,i);break;case 5:var m=r.stateNode;r.flags&32&&(Vr(m,""),r.flags&=-33);var v=Rs(e);vl(e,v,m);break;case 3:case 4:var _=r.stateNode.containerInfo,$=Rs(e);Os(e,$,_);break;default:throw Error(d(161))}}catch(te){et(e,e.return,te)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Yp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Yp(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Pa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Dp(e,t.alternate,t),t=t.sibling}function Ur(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:cr(4,t,t.return),Ur(t);break;case 1:Ca(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&_p(t,t.return,r),Ur(t);break;case 27:xi(t.stateNode);case 26:case 5:Ca(t,t.return),Ur(t);break;case 22:t.memoizedState===null&&Ur(t);break;case 30:Ur(t);break;default:Ur(t)}e=e.sibling}}function $a(e,t,r){for(r=r&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,i=e,o=t,m=o.flags;switch(o.tag){case 0:case 11:case 15:$a(i,o,r),si(4,o);break;case 1:if($a(i,o,r),n=o,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch($){et(n,n.return,$)}if(n=o,i=n.updateQueue,i!==null){var v=n.stateNode;try{var _=i.shared.hiddenCallbacks;if(_!==null)for(i.shared.hiddenCallbacks=null,i=0;i<_.length;i++)xu(_[i],v)}catch($){et(n,n.return,$)}}r&&m&64&&Tp(o),ci(o,o.return);break;case 27:Op(o);case 26:case 5:$a(i,o,r),r&&n===null&&m&4&&Ap(o),ci(o,o.return);break;case 12:$a(i,o,r);break;case 31:$a(i,o,r),r&&m&4&&Up(i,o);break;case 13:$a(i,o,r),r&&m&4&&Hp(i,o);break;case 22:o.memoizedState===null&&$a(i,o,r),ci(o,o.return);break;case 30:break;default:$a(i,o,r)}t=t.sibling}}function Ds(e,t){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&In(r))}function Ls(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&In(e))}function ya(e,t,r,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Fp(e,t,r,n),t=t.sibling}function Fp(e,t,r,n){var i=t.flags;switch(t.tag){case 0:case 11:case 15:ya(e,t,r,n),i&2048&&si(9,t);break;case 1:ya(e,t,r,n);break;case 3:ya(e,t,r,n),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&In(e)));break;case 12:if(i&2048){ya(e,t,r,n),e=t.stateNode;try{var o=t.memoizedProps,m=o.id,v=o.onPostCommit;typeof v=="function"&&v(m,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(_){et(t,t.return,_)}}else ya(e,t,r,n);break;case 31:ya(e,t,r,n);break;case 13:ya(e,t,r,n);break;case 23:break;case 22:o=t.stateNode,m=t.alternate,t.memoizedState!==null?o._visibility&2?ya(e,t,r,n):di(e,t):o._visibility&2?ya(e,t,r,n):(o._visibility|=2,fn(e,t,r,n,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Ds(m,t);break;case 24:ya(e,t,r,n),i&2048&&Ls(t.alternate,t);break;default:ya(e,t,r,n)}}function fn(e,t,r,n,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,m=t,v=r,_=n,$=m.flags;switch(m.tag){case 0:case 11:case 15:fn(o,m,v,_,i),si(8,m);break;case 23:break;case 22:var te=m.stateNode;m.memoizedState!==null?te._visibility&2?fn(o,m,v,_,i):di(o,m):(te._visibility|=2,fn(o,m,v,_,i)),i&&$&2048&&Ds(m.alternate,m);break;case 24:fn(o,m,v,_,i),i&&$&2048&&Ls(m.alternate,m);break;default:fn(o,m,v,_,i)}t=t.sibling}}function di(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var r=e,n=t,i=n.flags;switch(n.tag){case 22:di(r,n),i&2048&&Ds(n.alternate,n);break;case 24:di(r,n),i&2048&&Ls(n.alternate,n);break;default:di(r,n)}t=t.sibling}}var ui=8192;function gn(e,t,r){if(e.subtreeFlags&ui)for(e=e.child;e!==null;)Pp(e,t,r),e=e.sibling}function Pp(e,t,r){switch(e.tag){case 26:gn(e,t,r),e.flags&ui&&e.memoizedState!==null&&M0(r,xa,e.memoizedState,e.memoizedProps);break;case 5:gn(e,t,r);break;case 3:case 4:var n=xa;xa=Dl(e.stateNode.containerInfo),gn(e,t,r),xa=n;break;case 22:e.memoizedState===null&&(n=e.alternate,n!==null&&n.memoizedState!==null?(n=ui,ui=16777216,gn(e,t,r),ui=n):gn(e,t,r));break;default:gn(e,t,r)}}function $p(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function pi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var r=0;r<t.length;r++){var n=t[r];Nt=n,Xp(n,e)}$p(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Gp(e),e=e.sibling}function Gp(e){switch(e.tag){case 0:case 11:case 15:pi(e),e.flags&2048&&cr(9,e,e.return);break;case 3:pi(e);break;case 12:pi(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,wl(e)):pi(e);break;default:pi(e)}}function wl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var r=0;r<t.length;r++){var n=t[r];Nt=n,Xp(n,e)}$p(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:cr(8,t,t.return),wl(t);break;case 22:r=t.stateNode,r._visibility&2&&(r._visibility&=-3,wl(t));break;default:wl(t)}e=e.sibling}}function Xp(e,t){for(;Nt!==null;){var r=Nt;switch(r.tag){case 0:case 11:case 15:cr(8,r,t);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var n=r.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:In(r.memoizedState.cache)}if(n=r.child,n!==null)n.return=r,Nt=n;else e:for(r=e;Nt!==null;){n=Nt;var i=n.sibling,o=n.return;if(Lp(n),n===r){Nt=null;break e}if(i!==null){i.return=o,Nt=i;break e}Nt=o}}}var Ih={getCacheForType:function(e){var t=_t(xt),r=t.data.get(e);return r===void 0&&(r=e(),t.data.set(e,r)),r},cacheSignal:function(){return _t(xt).controller.signal}},Wh=typeof WeakMap=="function"?WeakMap:Map,We=0,nt=null,qe=null,Pe=0,Ke=0,Kt=null,dr=!1,hn=!1,Bs=!1,Ga=0,pt=0,ur=0,Hr=0,Us=0,ea=0,bn=0,mi=null,Pt=null,Hs=!1,Sl=0,Vp=0,Nl=1/0,kl=null,pr=null,wt=0,mr=null,xn=null,Xa=0,qs=0,Ys=null,Qp=null,fi=0,Fs=null;function ta(){return(We&2)!==0&&Pe!==0?Pe&-Pe:F.T!==null?Qs():dd()}function Ip(){if(ea===0)if((Pe&536870912)===0||Xe){var e=Be;Be<<=1,(Be&3932160)===0&&(Be=262144),ea=e}else ea=536870912;return e=Jt.current,e!==null&&(e.flags|=32),ea}function $t(e,t,r){(e===nt&&(Ke===2||Ke===9)||e.cancelPendingCommit!==null)&&(yn(e,0),fr(e,Pe,ea,!1)),Dn(e,r),((We&2)===0||e!==nt)&&(e===nt&&((We&2)===0&&(Hr|=r),pt===4&&fr(e,Pe,ea,!1)),za(e))}function Wp(e,t,r){if((We&6)!==0)throw Error(d(327));var n=!r&&(t&127)===0&&(t&e.expiredLanes)===0||Mn(e,t),i=n?Kh(e,t):$s(e,t,!0),o=n;do{if(i===0){hn&&!n&&fr(e,t,0,!1);break}else{if(r=e.current.alternate,o&&!Jh(r)){i=$s(e,t,!1),o=!1;continue}if(i===2){if(o=t,e.errorRecoveryDisabledLanes&o)var m=0;else m=e.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){t=m;e:{var v=e;i=mi;var _=v.current.memoizedState.isDehydrated;if(_&&(yn(v,m).flags|=256),m=$s(v,m,!1),m!==2){if(Bs&&!_){v.errorRecoveryDisabledLanes|=o,Hr|=o,i=4;break e}o=Pt,Pt=i,o!==null&&(Pt===null?Pt=o:Pt.push.apply(Pt,o))}i=m}if(o=!1,i!==2)continue}}if(i===1){yn(e,0),fr(e,t,0,!0);break}e:{switch(n=e,o=i,o){case 0:case 1:throw Error(d(345));case 4:if((t&4194048)!==t)break;case 6:fr(n,t,ea,!dr);break e;case 2:Pt=null;break;case 3:case 5:break;default:throw Error(d(329))}if((t&62914560)===t&&(i=Sl+300-N(),10<i)){if(fr(n,t,ea,!dr),wr(n,0,!0)!==0)break e;Xa=t,n.timeoutHandle=zm(Jp.bind(null,n,r,Pt,kl,Hs,t,ea,Hr,bn,dr,o,"Throttled",-0,0),i);break e}Jp(n,r,Pt,kl,Hs,t,ea,Hr,bn,dr,o,null,-0,0)}}break}while(!0);za(e)}function Jp(e,t,r,n,i,o,m,v,_,$,te,ie,G,Q){if(e.timeoutHandle=-1,ie=t.subtreeFlags,ie&8192||(ie&16785408)===16785408){ie={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Aa},Pp(t,o,ie);var ye=(o&62914560)===o?Sl-N():(o&4194048)===o?Vp-N():0;if(ye=D0(ie,ye),ye!==null){Xa=o,e.cancelPendingCommit=ye(im.bind(null,e,t,o,r,n,i,m,v,_,te,ie,null,G,Q)),fr(e,o,m,!$);return}}im(e,t,o,r,n,i,m,v,_)}function Jh(e){for(var t=e;;){var r=t.tag;if((r===0||r===11||r===15)&&t.flags&16384&&(r=t.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var n=0;n<r.length;n++){var i=r[n],o=i.getSnapshot;i=i.value;try{if(!It(o(),i))return!1}catch{return!1}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function fr(e,t,r,n){t&=~Us,t&=~Hr,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var i=t;0<i;){var o=31-be(i),m=1<<o;n[o]=-1,i&=~m}r!==0&&od(e,r,t)}function Cl(){return(We&6)===0?(gi(0),!1):!0}function Ps(){if(qe!==null){if(Ke===0)var e=qe.return;else e=qe,Da=_r=null,is(e),cn=null,Jn=0,e=qe;for(;e!==null;)Ep(e.alternate,e),e=e.return;qe=null}}function yn(e,t){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,b0(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),Xa=0,Ps(),nt=e,qe=r=Oa(e.current,null),Pe=t,Ke=0,Kt=null,dr=!1,hn=Mn(e,t),Bs=!1,bn=ea=Us=Hr=ur=pt=0,Pt=mi=null,Hs=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-be(n),o=1<<i;t|=e[i],n&=~o}return Ga=t,Vi(),r}function Zp(e,t){Me=null,F.H=ii,t===sn||t===tl?(t=fu(),Ke=3):t===Vo?(t=fu(),Ke=4):Ke=t===js?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Kt=t,qe===null&&(pt=1,gl(e,la(t,e.current)))}function Kp(){var e=Jt.current;return e===null?!0:(Pe&4194048)===Pe?da===null:(Pe&62914560)===Pe||(Pe&536870912)!==0?e===da:!1}function em(){var e=F.H;return F.H=ii,e===null?ii:e}function tm(){var e=F.A;return F.A=Ih,e}function zl(){pt=4,dr||(Pe&4194048)!==Pe&&Jt.current!==null||(hn=!0),(ur&134217727)===0&&(Hr&134217727)===0||nt===null||fr(nt,Pe,ea,!1)}function $s(e,t,r){var n=We;We|=2;var i=em(),o=tm();(nt!==e||Pe!==t)&&(kl=null,yn(e,t)),t=!1;var m=pt;e:do try{if(Ke!==0&&qe!==null){var v=qe,_=Kt;switch(Ke){case 8:Ps(),m=6;break e;case 3:case 2:case 9:case 6:Jt.current===null&&(t=!0);var $=Ke;if(Ke=0,Kt=null,vn(e,v,_,$),r&&hn){m=0;break e}break;default:$=Ke,Ke=0,Kt=null,vn(e,v,_,$)}}Zh(),m=pt;break}catch(te){Zp(e,te)}while(!0);return t&&e.shellSuspendCounter++,Da=_r=null,We=n,F.H=i,F.A=o,qe===null&&(nt=null,Pe=0,Vi()),m}function Zh(){for(;qe!==null;)am(qe)}function Kh(e,t){var r=We;We|=2;var n=em(),i=tm();nt!==e||Pe!==t?(kl=null,Nl=N()+500,yn(e,t)):hn=Mn(e,t);e:do try{if(Ke!==0&&qe!==null){t=qe;var o=Kt;t:switch(Ke){case 1:Ke=0,Kt=null,vn(e,t,o,1);break;case 2:case 9:if(pu(o)){Ke=0,Kt=null,rm(t);break}t=function(){Ke!==2&&Ke!==9||nt!==e||(Ke=7),za(e)},o.then(t,t);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:pu(o)?(Ke=0,Kt=null,rm(t)):(Ke=0,Kt=null,vn(e,t,o,7));break;case 5:var m=null;switch(qe.tag){case 26:m=qe.memoizedState;case 5:case 27:var v=qe;if(m?Fm(m):v.stateNode.complete){Ke=0,Kt=null;var _=v.sibling;if(_!==null)qe=_;else{var $=v.return;$!==null?(qe=$,El($)):qe=null}break t}}Ke=0,Kt=null,vn(e,t,o,5);break;case 6:Ke=0,Kt=null,vn(e,t,o,6);break;case 8:Ps(),pt=6;break e;default:throw Error(d(462))}}e0();break}catch(te){Zp(e,te)}while(!0);return Da=_r=null,F.H=n,F.A=i,We=r,qe!==null?0:(nt=null,Pe=0,Vi(),pt)}function e0(){for(;qe!==null&&!wa();)am(qe)}function am(e){var t=Cp(e.alternate,e,Ga);e.memoizedProps=e.pendingProps,t===null?El(e):qe=t}function rm(e){var t=e,r=t.alternate;switch(t.tag){case 15:case 0:t=vp(r,t,t.pendingProps,t.type,void 0,Pe);break;case 11:t=vp(r,t,t.pendingProps,t.type.render,t.ref,Pe);break;case 5:is(t);default:Ep(r,t),t=qe=tu(t,Ga),t=Cp(r,t,Ga)}e.memoizedProps=e.pendingProps,t===null?El(e):qe=t}function vn(e,t,r,n){Da=_r=null,is(t),cn=null,Jn=0;var i=t.return;try{if(Fh(e,i,t,r,Pe)){pt=1,gl(e,la(r,e.current)),qe=null;return}}catch(o){if(i!==null)throw qe=i,o;pt=1,gl(e,la(r,e.current)),qe=null;return}t.flags&32768?(Xe||n===1?e=!0:hn||(Pe&536870912)!==0?e=!1:(dr=e=!0,(n===2||n===9||n===3||n===6)&&(n=Jt.current,n!==null&&n.tag===13&&(n.flags|=16384))),nm(t,e)):El(t)}function El(e){var t=e;do{if((t.flags&32768)!==0){nm(t,dr);return}e=t.return;var r=Gh(t.alternate,t,Ga);if(r!==null){qe=r;return}if(t=t.sibling,t!==null){qe=t;return}qe=t=e}while(t!==null);pt===0&&(pt=5)}function nm(e,t){do{var r=Xh(e.alternate,e);if(r!==null){r.flags&=32767,qe=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!t&&(e=e.sibling,e!==null)){qe=e;return}qe=e=r}while(e!==null);pt=6,qe=null}function im(e,t,r,n,i,o,m,v,_){e.cancelPendingCommit=null;do Tl();while(wt!==0);if((We&6)!==0)throw Error(d(327));if(t!==null){if(t===e.current)throw Error(d(177));if(o=t.lanes|t.childLanes,o|=Ro,Og(e,r,o,m,v,_),e===nt&&(qe=nt=null,Pe=0),xn=t,mr=e,Xa=r,qs=o,Ys=i,Qp=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,n0(oe,function(){return dm(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=F.T,F.T=null,i=se.p,se.p=2,m=We,We|=4;try{Vh(e,t,r)}finally{We=m,se.p=i,F.T=n}}wt=1,lm(),om(),sm()}}function lm(){if(wt===1){wt=0;var e=mr,t=xn,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=F.T,F.T=null;var n=se.p;se.p=2;var i=We;We|=4;try{qp(t,e);var o=ac,m=Xd(e.containerInfo),v=o.focusedElem,_=o.selectionRange;if(m!==v&&v&&v.ownerDocument&&Gd(v.ownerDocument.documentElement,v)){if(_!==null&&zo(v)){var $=_.start,te=_.end;if(te===void 0&&(te=$),"selectionStart"in v)v.selectionStart=$,v.selectionEnd=Math.min(te,v.value.length);else{var ie=v.ownerDocument||document,G=ie&&ie.defaultView||window;if(G.getSelection){var Q=G.getSelection(),ye=v.textContent.length,Ee=Math.min(_.start,ye),rt=_.end===void 0?Ee:Math.min(_.end,ye);!Q.extend&&Ee>rt&&(m=rt,rt=Ee,Ee=m);var B=$d(v,Ee),M=$d(v,rt);if(B&&M&&(Q.rangeCount!==1||Q.anchorNode!==B.node||Q.anchorOffset!==B.offset||Q.focusNode!==M.node||Q.focusOffset!==M.offset)){var P=ie.createRange();P.setStart(B.node,B.offset),Q.removeAllRanges(),Ee>rt?(Q.addRange(P),Q.extend(M.node,M.offset)):(P.setEnd(M.node,M.offset),Q.addRange(P))}}}}for(ie=[],Q=v;Q=Q.parentNode;)Q.nodeType===1&&ie.push({element:Q,left:Q.scrollLeft,top:Q.scrollTop});for(typeof v.focus=="function"&&v.focus(),v=0;v<ie.length;v++){var ne=ie[v];ne.element.scrollLeft=ne.left,ne.element.scrollTop=ne.top}}Yl=!!tc,ac=tc=null}finally{We=i,se.p=n,F.T=r}}e.current=t,wt=2}}function om(){if(wt===2){wt=0;var e=mr,t=xn,r=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||r){r=F.T,F.T=null;var n=se.p;se.p=2;var i=We;We|=4;try{Dp(e,t.alternate,t)}finally{We=i,se.p=n,F.T=r}}wt=3}}function sm(){if(wt===4||wt===3){wt=0,Vt();var e=mr,t=xn,r=Xa,n=Qp;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?wt=5:(wt=0,xn=mr=null,cm(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(pr=null),oo(r),t=t.stateNode,ze&&typeof ze.onCommitFiberRoot=="function")try{ze.onCommitFiberRoot(ge,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=F.T,i=se.p,se.p=2,F.T=null;try{for(var o=e.onRecoverableError,m=0;m<n.length;m++){var v=n[m];o(v.value,{componentStack:v.stack})}}finally{F.T=t,se.p=i}}(Xa&3)!==0&&Tl(),za(e),i=e.pendingLanes,(r&261930)!==0&&(i&42)!==0?e===Fs?fi++:(fi=0,Fs=e):fi=0,gi(0)}}function cm(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,In(t)))}function Tl(){return lm(),om(),sm(),dm()}function dm(){if(wt!==5)return!1;var e=mr,t=qs;qs=0;var r=oo(Xa),n=F.T,i=se.p;try{se.p=32>r?32:r,F.T=null,r=Ys,Ys=null;var o=mr,m=Xa;if(wt=0,xn=mr=null,Xa=0,(We&6)!==0)throw Error(d(331));var v=We;if(We|=4,Gp(o.current),Fp(o,o.current,m,r),We=v,gi(0,!1),ze&&typeof ze.onPostCommitFiberRoot=="function")try{ze.onPostCommitFiberRoot(ge,o)}catch{}return!0}finally{se.p=i,F.T=n,cm(e,t)}}function um(e,t,r){t=la(r,t),t=vs(e.stateNode,t,2),e=lr(e,t,2),e!==null&&(Dn(e,2),za(e))}function et(e,t,r){if(e.tag===3)um(e,e,r);else for(;t!==null;){if(t.tag===3){um(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(pr===null||!pr.has(n))){e=la(r,e),r=pp(2),n=lr(t,r,2),n!==null&&(mp(r,n,t,e),Dn(n,2),za(n));break}}t=t.return}}function Gs(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new Wh;var i=new Set;n.set(t,i)}else i=n.get(t),i===void 0&&(i=new Set,n.set(t,i));i.has(r)||(Bs=!0,i.add(r),e=t0.bind(null,e,t,r),t.then(e,e))}function t0(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,nt===e&&(Pe&r)===r&&(pt===4||pt===3&&(Pe&62914560)===Pe&&300>N()-Sl?(We&2)===0&&yn(e,0):Us|=r,bn===Pe&&(bn=0)),za(e)}function pm(e,t){t===0&&(t=ld()),e=zr(e,t),e!==null&&(Dn(e,t),za(e))}function a0(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),pm(e,r)}function r0(e,t){var r=0;switch(e.tag){case 31:case 13:var n=e.stateNode,i=e.memoizedState;i!==null&&(r=i.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(d(314))}n!==null&&n.delete(t),pm(e,r)}function n0(e,t){return Ue(e,t)}var _l=null,jn=null,Xs=!1,Al=!1,Vs=!1,gr=0;function za(e){e!==jn&&e.next===null&&(jn===null?_l=jn=e:jn=jn.next=e),Al=!0,Xs||(Xs=!0,l0())}function gi(e,t){if(!Vs&&Al){Vs=!0;do for(var r=!1,n=_l;n!==null;){if(e!==0){var i=n.pendingLanes;if(i===0)var o=0;else{var m=n.suspendedLanes,v=n.pingedLanes;o=(1<<31-be(42|e)+1)-1,o&=i&~(m&~v),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(r=!0,hm(n,o))}else o=Pe,o=wr(n,n===nt?o:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(o&3)===0||Mn(n,o)||(r=!0,hm(n,o));n=n.next}while(r);Vs=!1}}function i0(){mm()}function mm(){Al=Xs=!1;var e=0;gr!==0&&h0()&&(e=gr);for(var t=N(),r=null,n=_l;n!==null;){var i=n.next,o=fm(n,t);o===0?(n.next=null,r===null?_l=i:r.next=i,i===null&&(jn=r)):(r=n,(e!==0||(o&3)!==0)&&(Al=!0)),n=i}wt!==0&&wt!==5||gi(e),gr!==0&&(gr=0)}function fm(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var m=31-be(o),v=1<<m,_=i[m];_===-1?((v&r)===0||(v&n)!==0)&&(i[m]=Rg(v,t)):_<=t&&(e.expiredLanes|=v),o&=~v}if(t=nt,r=Pe,r=wr(e,e===t?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,r===0||e===t&&(Ke===2||Ke===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&Ta(n),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Mn(e,r)){if(t=r&-r,t===e.callbackPriority)return t;switch(n!==null&&Ta(n),oo(r)){case 2:case 8:r=q;break;case 32:r=oe;break;case 268435456:r=Ae;break;default:r=oe}return n=gm.bind(null,e),r=Ue(r,n),e.callbackPriority=t,e.callbackNode=r,t}return n!==null&&n!==null&&Ta(n),e.callbackPriority=2,e.callbackNode=null,2}function gm(e,t){if(wt!==0&&wt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Tl()&&e.callbackNode!==r)return null;var n=Pe;return n=wr(e,e===nt?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(Wp(e,n,t),fm(e,N()),e.callbackNode!=null&&e.callbackNode===r?gm.bind(null,e):null)}function hm(e,t){if(Tl())return null;Wp(e,t,!0)}function l0(){x0(function(){(We&6)!==0?Ue(H,i0):mm()})}function Qs(){if(gr===0){var e=ln;e===0&&(e=Ce,Ce<<=1,(Ce&261888)===0&&(Ce=256)),gr=e}return gr}function bm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hi(""+e)}function xm(e,t){var r=t.ownerDocument.createElement("input");return r.name=t.name,r.value=t.value,e.id&&r.setAttribute("form",e.id),t.parentNode.insertBefore(r,t),e=new FormData(e),r.parentNode.removeChild(r),e}function o0(e,t,r,n,i){if(t==="submit"&&r&&r.stateNode===i){var o=bm((i[Ut]||null).action),m=n.submitter;m&&(t=(t=m[Ut]||null)?bm(t.formAction):m.getAttribute("formAction"),t!==null&&(o=t,m=null));var v=new Pi("action","action",null,n,i);e.push({event:v,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(gr!==0){var _=m?xm(i,m):new FormData(i);fs(r,{pending:!0,data:_,method:i.method,action:o},null,_)}}else typeof o=="function"&&(v.preventDefault(),_=m?xm(i,m):new FormData(i),fs(r,{pending:!0,data:_,method:i.method,action:o},o,_))},currentTarget:i}]})}}for(var Is=0;Is<Ao.length;Is++){var Ws=Ao[Is],s0=Ws.toLowerCase(),c0=Ws[0].toUpperCase()+Ws.slice(1);ba(s0,"on"+c0)}ba(Id,"onAnimationEnd"),ba(Wd,"onAnimationIteration"),ba(Jd,"onAnimationStart"),ba("dblclick","onDoubleClick"),ba("focusin","onFocus"),ba("focusout","onBlur"),ba(kh,"onTransitionRun"),ba(Ch,"onTransitionStart"),ba(zh,"onTransitionCancel"),ba(Zd,"onTransitionEnd"),Gr("onMouseEnter",["mouseout","mouseover"]),Gr("onMouseLeave",["mouseout","mouseover"]),Gr("onPointerEnter",["pointerout","pointerover"]),Gr("onPointerLeave",["pointerout","pointerover"]),Sr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Sr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Sr("onBeforeInput",["compositionend","keypress","textInput","paste"]),Sr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Sr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Sr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),d0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hi));function ym(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],i=n.event;n=n.listeners;e:{var o=void 0;if(t)for(var m=n.length-1;0<=m;m--){var v=n[m],_=v.instance,$=v.currentTarget;if(v=v.listener,_!==o&&i.isPropagationStopped())break e;o=v,i.currentTarget=$;try{o(i)}catch(te){Xi(te)}i.currentTarget=null,o=_}else for(m=0;m<n.length;m++){if(v=n[m],_=v.instance,$=v.currentTarget,v=v.listener,_!==o&&i.isPropagationStopped())break e;o=v,i.currentTarget=$;try{o(i)}catch(te){Xi(te)}i.currentTarget=null,o=_}}}}function Ye(e,t){var r=t[so];r===void 0&&(r=t[so]=new Set);var n=e+"__bubble";r.has(n)||(vm(t,e,2,!1),r.add(n))}function Js(e,t,r){var n=0;t&&(n|=4),vm(r,e,n,t)}var Rl="_reactListening"+Math.random().toString(36).slice(2);function Zs(e){if(!e[Rl]){e[Rl]=!0,md.forEach(function(r){r!=="selectionchange"&&(d0.has(r)||Js(r,!1,e),Js(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Rl]||(t[Rl]=!0,Js("selectionchange",!1,t))}}function vm(e,t,r,n){switch(Im(t)){case 2:var i=U0;break;case 8:i=H0;break;default:i=mc}r=i.bind(null,t,r,e),i=void 0,!xo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),n?i!==void 0?e.addEventListener(t,r,{capture:!0,passive:i}):e.addEventListener(t,r,!0):i!==void 0?e.addEventListener(t,r,{passive:i}):e.addEventListener(t,r,!1)}function Ks(e,t,r,n,i){var o=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var m=n.tag;if(m===3||m===4){var v=n.stateNode.containerInfo;if(v===i)break;if(m===4)for(m=n.return;m!==null;){var _=m.tag;if((_===3||_===4)&&m.stateNode.containerInfo===i)return;m=m.return}for(;v!==null;){if(m=Fr(v),m===null)return;if(_=m.tag,_===5||_===6||_===26||_===27){n=o=m;continue e}v=v.parentNode}}n=n.return}kd(function(){var $=o,te=ho(r),ie=[];e:{var G=Kd.get(e);if(G!==void 0){var Q=Pi,ye=e;switch(e){case"keypress":if(Yi(r)===0)break e;case"keydown":case"keyup":Q=rh;break;case"focusin":ye="focus",Q=wo;break;case"focusout":ye="blur",Q=wo;break;case"beforeblur":case"afterblur":Q=wo;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Q=Ed;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Q=Gg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Q=lh;break;case Id:case Wd:case Jd:Q=Qg;break;case Zd:Q=sh;break;case"scroll":case"scrollend":Q=Pg;break;case"wheel":Q=dh;break;case"copy":case"cut":case"paste":Q=Wg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Q=_d;break;case"toggle":case"beforetoggle":Q=ph}var Ee=(t&4)!==0,rt=!Ee&&(e==="scroll"||e==="scrollend"),B=Ee?G!==null?G+"Capture":null:G;Ee=[];for(var M=$,P;M!==null;){var ne=M;if(P=ne.stateNode,ne=ne.tag,ne!==5&&ne!==26&&ne!==27||P===null||B===null||(ne=Un(M,B),ne!=null&&Ee.push(bi(M,ne,P))),rt)break;M=M.return}0<Ee.length&&(G=new Q(G,ye,null,r,te),ie.push({event:G,listeners:Ee}))}}if((t&7)===0){e:{if(G=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",G&&r!==go&&(ye=r.relatedTarget||r.fromElement)&&(Fr(ye)||ye[Yr]))break e;if((Q||G)&&(G=te.window===te?te:(G=te.ownerDocument)?G.defaultView||G.parentWindow:window,Q?(ye=r.relatedTarget||r.toElement,Q=$,ye=ye?Fr(ye):null,ye!==null&&(rt=p(ye),Ee=ye.tag,ye!==rt||Ee!==5&&Ee!==27&&Ee!==6)&&(ye=null)):(Q=null,ye=$),Q!==ye)){if(Ee=Ed,ne="onMouseLeave",B="onMouseEnter",M="mouse",(e==="pointerout"||e==="pointerover")&&(Ee=_d,ne="onPointerLeave",B="onPointerEnter",M="pointer"),rt=Q==null?G:Bn(Q),P=ye==null?G:Bn(ye),G=new Ee(ne,M+"leave",Q,r,te),G.target=rt,G.relatedTarget=P,ne=null,Fr(te)===$&&(Ee=new Ee(B,M+"enter",ye,r,te),Ee.target=P,Ee.relatedTarget=rt,ne=Ee),rt=ne,Q&&ye)t:{for(Ee=u0,B=Q,M=ye,P=0,ne=B;ne;ne=Ee(ne))P++;ne=0;for(var ke=M;ke;ke=Ee(ke))ne++;for(;0<P-ne;)B=Ee(B),P--;for(;0<ne-P;)M=Ee(M),ne--;for(;P--;){if(B===M||M!==null&&B===M.alternate){Ee=B;break t}B=Ee(B),M=Ee(M)}Ee=null}else Ee=null;Q!==null&&jm(ie,G,Q,Ee,!1),ye!==null&&rt!==null&&jm(ie,rt,ye,Ee,!0)}}e:{if(G=$?Bn($):window,Q=G.nodeName&&G.nodeName.toLowerCase(),Q==="select"||Q==="input"&&G.type==="file")var Qe=Ud;else if(Ld(G))if(Hd)Qe=wh;else{Qe=vh;var ve=yh}else Q=G.nodeName,!Q||Q.toLowerCase()!=="input"||G.type!=="checkbox"&&G.type!=="radio"?$&&fo($.elementType)&&(Qe=Ud):Qe=jh;if(Qe&&(Qe=Qe(e,$))){Bd(ie,Qe,r,te);break e}ve&&ve(e,G,$),e==="focusout"&&$&&G.type==="number"&&$.memoizedProps.value!=null&&mo(G,"number",G.value)}switch(ve=$?Bn($):window,e){case"focusin":(Ld(ve)||ve.contentEditable==="true")&&(Jr=ve,Eo=$,Xn=null);break;case"focusout":Xn=Eo=Jr=null;break;case"mousedown":To=!0;break;case"contextmenu":case"mouseup":case"dragend":To=!1,Vd(ie,r,te);break;case"selectionchange":if(Nh)break;case"keydown":case"keyup":Vd(ie,r,te)}var Le;if(No)e:{switch(e){case"compositionstart":var $e="onCompositionStart";break e;case"compositionend":$e="onCompositionEnd";break e;case"compositionupdate":$e="onCompositionUpdate";break e}$e=void 0}else Wr?Md(e,r)&&($e="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&($e="onCompositionStart");$e&&(Ad&&r.locale!=="ko"&&(Wr||$e!=="onCompositionStart"?$e==="onCompositionEnd"&&Wr&&(Le=Cd()):(Ka=te,yo="value"in Ka?Ka.value:Ka.textContent,Wr=!0)),ve=Ol($,$e),0<ve.length&&($e=new Td($e,e,null,r,te),ie.push({event:$e,listeners:ve}),Le?$e.data=Le:(Le=Dd(r),Le!==null&&($e.data=Le)))),(Le=fh?gh(e,r):hh(e,r))&&($e=Ol($,"onBeforeInput"),0<$e.length&&(ve=new Td("onBeforeInput","beforeinput",null,r,te),ie.push({event:ve,listeners:$e}),ve.data=Le)),o0(ie,e,$,r,te)}ym(ie,t)})}function bi(e,t,r){return{instance:e,listener:t,currentTarget:r}}function Ol(e,t){for(var r=t+"Capture",n=[];e!==null;){var i=e,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=Un(e,r),i!=null&&n.unshift(bi(e,i,o)),i=Un(e,t),i!=null&&n.push(bi(e,i,o))),e.tag===3)return n;e=e.return}return[]}function u0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function jm(e,t,r,n,i){for(var o=t._reactName,m=[];r!==null&&r!==n;){var v=r,_=v.alternate,$=v.stateNode;if(v=v.tag,_!==null&&_===n)break;v!==5&&v!==26&&v!==27||$===null||(_=$,i?($=Un(r,o),$!=null&&m.unshift(bi(r,$,_))):i||($=Un(r,o),$!=null&&m.push(bi(r,$,_)))),r=r.return}m.length!==0&&e.push({event:t,listeners:m})}var p0=/\r\n?/g,m0=/\u0000|\uFFFD/g;function wm(e){return(typeof e=="string"?e:""+e).replace(p0,`
`).replace(m0,"")}function Sm(e,t){return t=wm(t),wm(e)===t}function at(e,t,r,n,i,o){switch(r){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||Vr(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&Vr(e,""+n);break;case"className":Bi(e,"class",n);break;case"tabIndex":Bi(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Bi(e,r,n);break;case"style":Sd(e,n,o);break;case"data":if(t!=="object"){Bi(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||r!=="href")){e.removeAttribute(r);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(r);break}n=Hi(""+n),e.setAttribute(r,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(r==="formAction"?(t!=="input"&&at(e,t,"name",i.name,i,null),at(e,t,"formEncType",i.formEncType,i,null),at(e,t,"formMethod",i.formMethod,i,null),at(e,t,"formTarget",i.formTarget,i,null)):(at(e,t,"encType",i.encType,i,null),at(e,t,"method",i.method,i,null),at(e,t,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(r);break}n=Hi(""+n),e.setAttribute(r,n);break;case"onClick":n!=null&&(e.onclick=Aa);break;case"onScroll":n!=null&&Ye("scroll",e);break;case"onScrollEnd":n!=null&&Ye("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(r=n.__html,r!=null){if(i.children!=null)throw Error(d(60));e.innerHTML=r}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}r=Hi(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(r,""+n):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":n===!0?e.setAttribute(r,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(r,n):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(r,n):e.removeAttribute(r);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(r):e.setAttribute(r,n);break;case"popover":Ye("beforetoggle",e),Ye("toggle",e),Li(e,"popover",n);break;case"xlinkActuate":_a(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":_a(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":_a(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":_a(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":_a(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":_a(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":_a(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":_a(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":_a(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Li(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=Yg.get(r)||r,Li(e,r,n))}}function ec(e,t,r,n,i,o){switch(r){case"style":Sd(e,n,o);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(d(61));if(r=n.__html,r!=null){if(i.children!=null)throw Error(d(60));e.innerHTML=r}}break;case"children":typeof n=="string"?Vr(e,n):(typeof n=="number"||typeof n=="bigint")&&Vr(e,""+n);break;case"onScroll":n!=null&&Ye("scroll",e);break;case"onScrollEnd":n!=null&&Ye("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Aa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!fd.hasOwnProperty(r))e:{if(r[0]==="o"&&r[1]==="n"&&(i=r.endsWith("Capture"),t=r.slice(2,i?r.length-7:void 0),o=e[Ut]||null,o=o!=null?o[r]:null,typeof o=="function"&&e.removeEventListener(t,o,i),typeof n=="function")){typeof o!="function"&&o!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(t,n,i);break e}r in e?e[r]=n:n===!0?e.setAttribute(r,""):Li(e,r,n)}}}function Rt(e,t,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ye("error",e),Ye("load",e);var n=!1,i=!1,o;for(o in r)if(r.hasOwnProperty(o)){var m=r[o];if(m!=null)switch(o){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:at(e,t,o,m,r,null)}}i&&at(e,t,"srcSet",r.srcSet,r,null),n&&at(e,t,"src",r.src,r,null);return;case"input":Ye("invalid",e);var v=o=m=i=null,_=null,$=null;for(n in r)if(r.hasOwnProperty(n)){var te=r[n];if(te!=null)switch(n){case"name":i=te;break;case"type":m=te;break;case"checked":_=te;break;case"defaultChecked":$=te;break;case"value":o=te;break;case"defaultValue":v=te;break;case"children":case"dangerouslySetInnerHTML":if(te!=null)throw Error(d(137,t));break;default:at(e,t,n,te,r,null)}}yd(e,o,v,_,$,m,i,!1);return;case"select":Ye("invalid",e),n=m=o=null;for(i in r)if(r.hasOwnProperty(i)&&(v=r[i],v!=null))switch(i){case"value":o=v;break;case"defaultValue":m=v;break;case"multiple":n=v;default:at(e,t,i,v,r,null)}t=o,r=m,e.multiple=!!n,t!=null?Xr(e,!!n,t,!1):r!=null&&Xr(e,!!n,r,!0);return;case"textarea":Ye("invalid",e),o=i=n=null;for(m in r)if(r.hasOwnProperty(m)&&(v=r[m],v!=null))switch(m){case"value":n=v;break;case"defaultValue":i=v;break;case"children":o=v;break;case"dangerouslySetInnerHTML":if(v!=null)throw Error(d(91));break;default:at(e,t,m,v,r,null)}jd(e,n,i,o);return;case"option":for(_ in r)r.hasOwnProperty(_)&&(n=r[_],n!=null)&&(_==="selected"?e.selected=n&&typeof n!="function"&&typeof n!="symbol":at(e,t,_,n,r,null));return;case"dialog":Ye("beforetoggle",e),Ye("toggle",e),Ye("cancel",e),Ye("close",e);break;case"iframe":case"object":Ye("load",e);break;case"video":case"audio":for(n=0;n<hi.length;n++)Ye(hi[n],e);break;case"image":Ye("error",e),Ye("load",e);break;case"details":Ye("toggle",e);break;case"embed":case"source":case"link":Ye("error",e),Ye("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in r)if(r.hasOwnProperty($)&&(n=r[$],n!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,t));default:at(e,t,$,n,r,null)}return;default:if(fo(t)){for(te in r)r.hasOwnProperty(te)&&(n=r[te],n!==void 0&&ec(e,t,te,n,r,void 0));return}}for(v in r)r.hasOwnProperty(v)&&(n=r[v],n!=null&&at(e,t,v,n,r,null))}function f0(e,t,r,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,m=null,v=null,_=null,$=null,te=null;for(Q in r){var ie=r[Q];if(r.hasOwnProperty(Q)&&ie!=null)switch(Q){case"checked":break;case"value":break;case"defaultValue":_=ie;default:n.hasOwnProperty(Q)||at(e,t,Q,null,n,ie)}}for(var G in n){var Q=n[G];if(ie=r[G],n.hasOwnProperty(G)&&(Q!=null||ie!=null))switch(G){case"type":o=Q;break;case"name":i=Q;break;case"checked":$=Q;break;case"defaultChecked":te=Q;break;case"value":m=Q;break;case"defaultValue":v=Q;break;case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(d(137,t));break;default:Q!==ie&&at(e,t,G,Q,n,ie)}}po(e,m,v,_,$,te,o,i);return;case"select":Q=m=v=G=null;for(o in r)if(_=r[o],r.hasOwnProperty(o)&&_!=null)switch(o){case"value":break;case"multiple":Q=_;default:n.hasOwnProperty(o)||at(e,t,o,null,n,_)}for(i in n)if(o=n[i],_=r[i],n.hasOwnProperty(i)&&(o!=null||_!=null))switch(i){case"value":G=o;break;case"defaultValue":v=o;break;case"multiple":m=o;default:o!==_&&at(e,t,i,o,n,_)}t=v,r=m,n=Q,G!=null?Xr(e,!!r,G,!1):!!n!=!!r&&(t!=null?Xr(e,!!r,t,!0):Xr(e,!!r,r?[]:"",!1));return;case"textarea":Q=G=null;for(v in r)if(i=r[v],r.hasOwnProperty(v)&&i!=null&&!n.hasOwnProperty(v))switch(v){case"value":break;case"children":break;default:at(e,t,v,null,n,i)}for(m in n)if(i=n[m],o=r[m],n.hasOwnProperty(m)&&(i!=null||o!=null))switch(m){case"value":G=i;break;case"defaultValue":Q=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(d(91));break;default:i!==o&&at(e,t,m,i,n,o)}vd(e,G,Q);return;case"option":for(var ye in r)G=r[ye],r.hasOwnProperty(ye)&&G!=null&&!n.hasOwnProperty(ye)&&(ye==="selected"?e.selected=!1:at(e,t,ye,null,n,G));for(_ in n)G=n[_],Q=r[_],n.hasOwnProperty(_)&&G!==Q&&(G!=null||Q!=null)&&(_==="selected"?e.selected=G&&typeof G!="function"&&typeof G!="symbol":at(e,t,_,G,n,Q));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ee in r)G=r[Ee],r.hasOwnProperty(Ee)&&G!=null&&!n.hasOwnProperty(Ee)&&at(e,t,Ee,null,n,G);for($ in n)if(G=n[$],Q=r[$],n.hasOwnProperty($)&&G!==Q&&(G!=null||Q!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(G!=null)throw Error(d(137,t));break;default:at(e,t,$,G,n,Q)}return;default:if(fo(t)){for(var rt in r)G=r[rt],r.hasOwnProperty(rt)&&G!==void 0&&!n.hasOwnProperty(rt)&&ec(e,t,rt,void 0,n,G);for(te in n)G=n[te],Q=r[te],!n.hasOwnProperty(te)||G===Q||G===void 0&&Q===void 0||ec(e,t,te,G,n,Q);return}}for(var B in r)G=r[B],r.hasOwnProperty(B)&&G!=null&&!n.hasOwnProperty(B)&&at(e,t,B,null,n,G);for(ie in n)G=n[ie],Q=r[ie],!n.hasOwnProperty(ie)||G===Q||G==null&&Q==null||at(e,t,ie,G,n,Q)}function Nm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function g0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,r=performance.getEntriesByType("resource"),n=0;n<r.length;n++){var i=r[n],o=i.transferSize,m=i.initiatorType,v=i.duration;if(o&&v&&Nm(m)){for(m=0,v=i.responseEnd,n+=1;n<r.length;n++){var _=r[n],$=_.startTime;if($>v)break;var te=_.transferSize,ie=_.initiatorType;te&&Nm(ie)&&(_=_.responseEnd,m+=te*(_<v?1:(v-$)/(_-$)))}if(--n,t+=8*(o+m)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var tc=null,ac=null;function Ml(e){return e.nodeType===9?e:e.ownerDocument}function km(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Cm(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function rc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var nc=null;function h0(){var e=window.event;return e&&e.type==="popstate"?e===nc?!1:(nc=e,!0):(nc=null,!1)}var zm=typeof setTimeout=="function"?setTimeout:void 0,b0=typeof clearTimeout=="function"?clearTimeout:void 0,Em=typeof Promise=="function"?Promise:void 0,x0=typeof queueMicrotask=="function"?queueMicrotask:typeof Em<"u"?function(e){return Em.resolve(null).then(e).catch(y0)}:zm;function y0(e){setTimeout(function(){throw e})}function hr(e){return e==="head"}function Tm(e,t){var r=t,n=0;do{var i=r.nextSibling;if(e.removeChild(r),i&&i.nodeType===8)if(r=i.data,r==="/$"||r==="/&"){if(n===0){e.removeChild(i),kn(t);return}n--}else if(r==="$"||r==="$?"||r==="$~"||r==="$!"||r==="&")n++;else if(r==="html")xi(e.ownerDocument.documentElement);else if(r==="head"){r=e.ownerDocument.head,xi(r);for(var o=r.firstChild;o;){var m=o.nextSibling,v=o.nodeName;o[Ln]||v==="SCRIPT"||v==="STYLE"||v==="LINK"&&o.rel.toLowerCase()==="stylesheet"||r.removeChild(o),o=m}}else r==="body"&&xi(e.ownerDocument.body);r=i}while(r);kn(t)}function _m(e,t){var r=e;e=0;do{var n=r.nextSibling;if(r.nodeType===1?t?(r._stashedDisplay=r.style.display,r.style.display="none"):(r.style.display=r._stashedDisplay||"",r.getAttribute("style")===""&&r.removeAttribute("style")):r.nodeType===3&&(t?(r._stashedText=r.nodeValue,r.nodeValue=""):r.nodeValue=r._stashedText||""),n&&n.nodeType===8)if(r=n.data,r==="/$"){if(e===0)break;e--}else r!=="$"&&r!=="$?"&&r!=="$~"&&r!=="$!"||e++;r=n}while(r)}function ic(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var r=t;switch(t=t.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":ic(r),co(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function v0(e,t,r,n){for(;e.nodeType===1;){var i=r;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Ln])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=ua(e.nextSibling),e===null)break}return null}function j0(e,t,r){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=ua(e.nextSibling),e===null))return null;return e}function Am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ua(e.nextSibling),e===null))return null;return e}function lc(e){return e.data==="$?"||e.data==="$~"}function oc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function w0(e,t){var r=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||r.readyState!=="loading")t();else{var n=function(){t(),r.removeEventListener("DOMContentLoaded",n)};r.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function ua(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var sc=null;function Rm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"||r==="/&"){if(t===0)return ua(e.nextSibling);t--}else r!=="$"&&r!=="$!"&&r!=="$?"&&r!=="$~"&&r!=="&"||t++}e=e.nextSibling}return null}function Om(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"||r==="$~"||r==="&"){if(t===0)return e;t--}else r!=="/$"&&r!=="/&"||t++}e=e.previousSibling}return null}function Mm(e,t,r){switch(t=Ml(r),e){case"html":if(e=t.documentElement,!e)throw Error(d(452));return e;case"head":if(e=t.head,!e)throw Error(d(453));return e;case"body":if(e=t.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function xi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);co(e)}var pa=new Map,Dm=new Set;function Dl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Va=se.d;se.d={f:S0,r:N0,D:k0,C:C0,L:z0,m:E0,X:_0,S:T0,M:A0};function S0(){var e=Va.f(),t=Cl();return e||t}function N0(e){var t=Pr(e);t!==null&&t.tag===5&&t.type==="form"?Zu(t):Va.r(e)}var wn=typeof document>"u"?null:document;function Lm(e,t,r){var n=wn;if(n&&typeof t=="string"&&t){var i=na(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof r=="string"&&(i+='[crossorigin="'+r+'"]'),Dm.has(i)||(Dm.add(i),e={rel:e,crossOrigin:r,href:t},n.querySelector(i)===null&&(t=n.createElement("link"),Rt(t,"link",e),St(t),n.head.appendChild(t)))}}function k0(e){Va.D(e),Lm("dns-prefetch",e,null)}function C0(e,t){Va.C(e,t),Lm("preconnect",e,t)}function z0(e,t,r){Va.L(e,t,r);var n=wn;if(n&&e&&t){var i='link[rel="preload"][as="'+na(t)+'"]';t==="image"&&r&&r.imageSrcSet?(i+='[imagesrcset="'+na(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(i+='[imagesizes="'+na(r.imageSizes)+'"]')):i+='[href="'+na(e)+'"]';var o=i;switch(t){case"style":o=Sn(e);break;case"script":o=Nn(e)}pa.has(o)||(e=j({rel:"preload",href:t==="image"&&r&&r.imageSrcSet?void 0:e,as:t},r),pa.set(o,e),n.querySelector(i)!==null||t==="style"&&n.querySelector(yi(o))||t==="script"&&n.querySelector(vi(o))||(t=n.createElement("link"),Rt(t,"link",e),St(t),n.head.appendChild(t)))}}function E0(e,t){Va.m(e,t);var r=wn;if(r&&e){var n=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+na(n)+'"][href="'+na(e)+'"]',o=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Nn(e)}if(!pa.has(o)&&(e=j({rel:"modulepreload",href:e},t),pa.set(o,e),r.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(vi(o)))return}n=r.createElement("link"),Rt(n,"link",e),St(n),r.head.appendChild(n)}}}function T0(e,t,r){Va.S(e,t,r);var n=wn;if(n&&e){var i=$r(n).hoistableStyles,o=Sn(e);t=t||"default";var m=i.get(o);if(!m){var v={loading:0,preload:null};if(m=n.querySelector(yi(o)))v.loading=5;else{e=j({rel:"stylesheet",href:e,"data-precedence":t},r),(r=pa.get(o))&&cc(e,r);var _=m=n.createElement("link");St(_),Rt(_,"link",e),_._p=new Promise(function($,te){_.onload=$,_.onerror=te}),_.addEventListener("load",function(){v.loading|=1}),_.addEventListener("error",function(){v.loading|=2}),v.loading|=4,Ll(m,t,n)}m={type:"stylesheet",instance:m,count:1,state:v},i.set(o,m)}}}function _0(e,t){Va.X(e,t);var r=wn;if(r&&e){var n=$r(r).hoistableScripts,i=Nn(e),o=n.get(i);o||(o=r.querySelector(vi(i)),o||(e=j({src:e,async:!0},t),(t=pa.get(i))&&dc(e,t),o=r.createElement("script"),St(o),Rt(o,"link",e),r.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},n.set(i,o))}}function A0(e,t){Va.M(e,t);var r=wn;if(r&&e){var n=$r(r).hoistableScripts,i=Nn(e),o=n.get(i);o||(o=r.querySelector(vi(i)),o||(e=j({src:e,async:!0,type:"module"},t),(t=pa.get(i))&&dc(e,t),o=r.createElement("script"),St(o),Rt(o,"link",e),r.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},n.set(i,o))}}function Bm(e,t,r,n){var i=(i=fe.current)?Dl(i):null;if(!i)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(t=Sn(r.href),r=$r(i).hoistableStyles,n=r.get(t),n||(n={type:"style",instance:null,count:0,state:null},r.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=Sn(r.href);var o=$r(i).hoistableStyles,m=o.get(e);if(m||(i=i.ownerDocument||i,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,m),(o=i.querySelector(yi(e)))&&!o._p&&(m.instance=o,m.state.loading=5),pa.has(e)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},pa.set(e,r),o||R0(i,e,r,m.state))),t&&n===null)throw Error(d(528,""));return m}if(t&&n!==null)throw Error(d(529,""));return null;case"script":return t=r.async,r=r.src,typeof r=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Nn(r),r=$r(i).hoistableScripts,n=r.get(t),n||(n={type:"script",instance:null,count:0,state:null},r.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function Sn(e){return'href="'+na(e)+'"'}function yi(e){return'link[rel="stylesheet"]['+e+"]"}function Um(e){return j({},e,{"data-precedence":e.precedence,precedence:null})}function R0(e,t,r,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),Rt(t,"link",r),St(t),e.head.appendChild(t))}function Nn(e){return'[src="'+na(e)+'"]'}function vi(e){return"script[async]"+e}function Hm(e,t,r){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+na(r.href)+'"]');if(n)return t.instance=n,St(n),n;var i=j({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),St(n),Rt(n,"style",i),Ll(n,r.precedence,e),t.instance=n;case"stylesheet":i=Sn(r.href);var o=e.querySelector(yi(i));if(o)return t.state.loading|=4,t.instance=o,St(o),o;n=Um(r),(i=pa.get(i))&&cc(n,i),o=(e.ownerDocument||e).createElement("link"),St(o);var m=o;return m._p=new Promise(function(v,_){m.onload=v,m.onerror=_}),Rt(o,"link",n),t.state.loading|=4,Ll(o,r.precedence,e),t.instance=o;case"script":return o=Nn(r.src),(i=e.querySelector(vi(o)))?(t.instance=i,St(i),i):(n=r,(i=pa.get(o))&&(n=j({},r),dc(n,i)),e=e.ownerDocument||e,i=e.createElement("script"),St(i),Rt(i,"link",n),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(d(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Ll(n,r.precedence,e));return t.instance}function Ll(e,t,r){for(var n=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,o=i,m=0;m<n.length;m++){var v=n[m];if(v.dataset.precedence===t)o=v;else if(o!==i)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=r.nodeType===9?r.head:r,t.insertBefore(e,t.firstChild))}function cc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function dc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Bl=null;function qm(e,t,r){if(Bl===null){var n=new Map,i=Bl=new Map;i.set(r,n)}else i=Bl,n=i.get(r),n||(n=new Map,i.set(r,n));if(n.has(e))return n;for(n.set(e,null),r=r.getElementsByTagName(e),i=0;i<r.length;i++){var o=r[i];if(!(o[Ln]||o[Et]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var m=o.getAttribute(t)||"";m=e+m;var v=n.get(m);v?v.push(o):n.set(m,[o])}}return n}function Ym(e,t,r){e=e.ownerDocument||e,e.head.insertBefore(r,t==="title"?e.querySelector("head > title"):null)}function O0(e,t,r){if(r===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Fm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function M0(e,t,r,n){if(r.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(r.state.loading&4)===0){if(r.instance===null){var i=Sn(n.href),o=t.querySelector(yi(i));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Ul.bind(e),t.then(e,e)),r.state.loading|=4,r.instance=o,St(o);return}o=t.ownerDocument||t,n=Um(n),(i=pa.get(i))&&cc(n,i),o=o.createElement("link"),St(o);var m=o;m._p=new Promise(function(v,_){m.onload=v,m.onerror=_}),Rt(o,"link",n),r.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(r,t),(t=r.state.preload)&&(r.state.loading&3)===0&&(e.count++,r=Ul.bind(e),t.addEventListener("load",r),t.addEventListener("error",r))}}var uc=0;function D0(e,t){return e.stylesheets&&e.count===0&&ql(e,e.stylesheets),0<e.count||0<e.imgCount?function(r){var n=setTimeout(function(){if(e.stylesheets&&ql(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&uc===0&&(uc=62500*g0());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ql(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>uc?50:800)+t);return e.unsuspend=r,function(){e.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function Ul(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ql(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Hl=null;function ql(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hl=new Map,t.forEach(L0,e),Hl=null,Ul.call(e))}function L0(e,t){if(!(t.state.loading&4)){var r=Hl.get(e);if(r)var n=r.get(null);else{r=new Map,Hl.set(e,r);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var m=i[o];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(r.set(m.dataset.precedence,m),n=m)}n&&r.set(null,n)}i=t.instance,m=i.getAttribute("data-precedence"),o=r.get(m)||n,o===n&&r.set(null,i),r.set(m,i),this.count++,n=Ul.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),o?o.parentNode.insertBefore(i,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ji={$$typeof:I,Provider:null,Consumer:null,_currentValue:me,_currentValue2:me,_threadCount:0};function B0(e,t,r,n,i,o,m,v,_){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=io(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=io(0),this.hiddenUpdates=io(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=_,this.incompleteTransitions=new Map}function Pm(e,t,r,n,i,o,m,v,_,$,te,ie){return e=new B0(e,t,r,m,_,$,te,ie,v),t=1,o===!0&&(t|=24),o=Wt(3,null,null,t),e.current=o,o.stateNode=e,t=$o(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:n,isDehydrated:r,cache:t},Qo(o),e}function $m(e){return e?(e=en,e):en}function Gm(e,t,r,n,i,o){i=$m(i),n.context===null?n.context=i:n.pendingContext=i,n=ir(t),n.payload={element:r},o=o===void 0?null:o,o!==null&&(n.callback=o),r=lr(e,n,t),r!==null&&($t(r,e,t),Kn(r,e,t))}function Xm(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function pc(e,t){Xm(e,t),(e=e.alternate)&&Xm(e,t)}function Vm(e){if(e.tag===13||e.tag===31){var t=zr(e,67108864);t!==null&&$t(t,e,67108864),pc(e,67108864)}}function Qm(e){if(e.tag===13||e.tag===31){var t=ta();t=lo(t);var r=zr(e,t);r!==null&&$t(r,e,t),pc(e,t)}}var Yl=!0;function U0(e,t,r,n){var i=F.T;F.T=null;var o=se.p;try{se.p=2,mc(e,t,r,n)}finally{se.p=o,F.T=i}}function H0(e,t,r,n){var i=F.T;F.T=null;var o=se.p;try{se.p=8,mc(e,t,r,n)}finally{se.p=o,F.T=i}}function mc(e,t,r,n){if(Yl){var i=fc(n);if(i===null)Ks(e,t,n,Fl,r),Wm(e,n);else if(Y0(i,e,t,r,n))n.stopPropagation();else if(Wm(e,n),t&4&&-1<q0.indexOf(e)){for(;i!==null;){var o=Pr(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var m=Sa(o.pendingLanes);if(m!==0){var v=o;for(v.pendingLanes|=2,v.entangledLanes|=2;m;){var _=1<<31-be(m);v.entanglements[1]|=_,m&=~_}za(o),(We&6)===0&&(Nl=N()+500,gi(0))}}break;case 31:case 13:v=zr(o,2),v!==null&&$t(v,o,2),Cl(),pc(o,2)}if(o=fc(n),o===null&&Ks(e,t,n,Fl,r),o===i)break;i=o}i!==null&&n.stopPropagation()}else Ks(e,t,n,null,r)}}function fc(e){return e=ho(e),gc(e)}var Fl=null;function gc(e){if(Fl=null,e=Fr(e),e!==null){var t=p(e);if(t===null)e=null;else{var r=t.tag;if(r===13){if(e=x(t),e!==null)return e;e=null}else if(r===31){if(e=y(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Fl=e,null}function Im(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(w()){case H:return 2;case q:return 8;case oe:case we:return 32;case Ae:return 268435456;default:return 32}default:return 32}}var hc=!1,br=null,xr=null,yr=null,wi=new Map,Si=new Map,vr=[],q0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wm(e,t){switch(e){case"focusin":case"focusout":br=null;break;case"dragenter":case"dragleave":xr=null;break;case"mouseover":case"mouseout":yr=null;break;case"pointerover":case"pointerout":wi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Si.delete(t.pointerId)}}function Ni(e,t,r,n,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:o,targetContainers:[i]},t!==null&&(t=Pr(t),t!==null&&Vm(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Y0(e,t,r,n,i){switch(t){case"focusin":return br=Ni(br,e,t,r,n,i),!0;case"dragenter":return xr=Ni(xr,e,t,r,n,i),!0;case"mouseover":return yr=Ni(yr,e,t,r,n,i),!0;case"pointerover":var o=i.pointerId;return wi.set(o,Ni(wi.get(o)||null,e,t,r,n,i)),!0;case"gotpointercapture":return o=i.pointerId,Si.set(o,Ni(Si.get(o)||null,e,t,r,n,i)),!0}return!1}function Jm(e){var t=Fr(e.target);if(t!==null){var r=p(t);if(r!==null){if(t=r.tag,t===13){if(t=x(r),t!==null){e.blockedOn=t,ud(e.priority,function(){Qm(r)});return}}else if(t===31){if(t=y(r),t!==null){e.blockedOn=t,ud(e.priority,function(){Qm(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pl(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=fc(e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);go=n,r.target.dispatchEvent(n),go=null}else return t=Pr(r),t!==null&&Vm(t),e.blockedOn=r,!1;t.shift()}return!0}function Zm(e,t,r){Pl(e)&&r.delete(t)}function F0(){hc=!1,br!==null&&Pl(br)&&(br=null),xr!==null&&Pl(xr)&&(xr=null),yr!==null&&Pl(yr)&&(yr=null),wi.forEach(Zm),Si.forEach(Zm)}function $l(e,t){e.blockedOn===t&&(e.blockedOn=null,hc||(hc=!0,l.unstable_scheduleCallback(l.unstable_NormalPriority,F0)))}var Gl=null;function Km(e){Gl!==e&&(Gl=e,l.unstable_scheduleCallback(l.unstable_NormalPriority,function(){Gl===e&&(Gl=null);for(var t=0;t<e.length;t+=3){var r=e[t],n=e[t+1],i=e[t+2];if(typeof n!="function"){if(gc(n||r)===null)continue;break}var o=Pr(r);o!==null&&(e.splice(t,3),t-=3,fs(o,{pending:!0,data:i,method:r.method,action:n},n,i))}}))}function kn(e){function t(_){return $l(_,e)}br!==null&&$l(br,e),xr!==null&&$l(xr,e),yr!==null&&$l(yr,e),wi.forEach(t),Si.forEach(t);for(var r=0;r<vr.length;r++){var n=vr[r];n.blockedOn===e&&(n.blockedOn=null)}for(;0<vr.length&&(r=vr[0],r.blockedOn===null);)Jm(r),r.blockedOn===null&&vr.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(n=0;n<r.length;n+=3){var i=r[n],o=r[n+1],m=i[Ut]||null;if(typeof o=="function")m||Km(r);else if(m){var v=null;if(o&&o.hasAttribute("formAction")){if(i=o,m=o[Ut]||null)v=m.formAction;else if(gc(i)!==null)continue}else v=m.action;typeof v=="function"?r[n+1]=v:(r.splice(n,3),n-=3),Km(r)}}}function ef(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(m){return i=m})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),n||setTimeout(r,20)}function r(){if(!n&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(r,100),function(){n=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function bc(e){this._internalRoot=e}Xl.prototype.render=bc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(d(409));var r=t.current,n=ta();Gm(r,n,e,t,null,null)},Xl.prototype.unmount=bc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Gm(e.current,2,null,e,null,null),Cl(),t[Yr]=null}};function Xl(e){this._internalRoot=e}Xl.prototype.unstable_scheduleHydration=function(e){if(e){var t=dd();e={blockedOn:null,target:e,priority:t};for(var r=0;r<vr.length&&t!==0&&t<vr[r].priority;r++);vr.splice(r,0,e),r===0&&Jm(e)}};var tf=s.version;if(tf!=="19.2.3")throw Error(d(527,tf,"19.2.3"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=g(t),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var P0={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:F,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vl.isDisabled&&Vl.supportsFiber)try{ge=Vl.inject(P0),ze=Vl}catch{}}return Ci.createRoot=function(e,t){if(!u(e))throw Error(d(299));var r=!1,n="",i=sp,o=cp,m=dp;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(m=t.onRecoverableError)),t=Pm(e,1,!1,null,null,r,n,null,i,o,m,ef),e[Yr]=t.current,Zs(e),new bc(t)},Ci.hydrateRoot=function(e,t,r){if(!u(e))throw Error(d(299));var n=!1,i="",o=sp,m=cp,v=dp,_=null;return r!=null&&(r.unstable_strictMode===!0&&(n=!0),r.identifierPrefix!==void 0&&(i=r.identifierPrefix),r.onUncaughtError!==void 0&&(o=r.onUncaughtError),r.onCaughtError!==void 0&&(m=r.onCaughtError),r.onRecoverableError!==void 0&&(v=r.onRecoverableError),r.formState!==void 0&&(_=r.formState)),t=Pm(e,1,!0,t,r??null,n,i,_,o,m,v,ef),t.context=$m(null),r=t.current,n=ta(),n=lo(n),i=ir(n),i.callback=null,lr(r,i,n),r=n,t.current.lanes=r,Dn(t,r),za(t),e[Yr]=t.current,Zs(e),new Xl(t)},Ci.version="19.2.3",Ci}var pf;function K0(){if(pf)return vc.exports;pf=1;function l(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l)}catch(s){console.error(s)}}return l(),vc.exports=Z0(),vc.exports}var eb=K0();var mf="popstate";function tb(l={}){function s(d,u){let{pathname:p,search:x,hash:y}=d.location;return Bc("",{pathname:p,search:x,hash:y},u.state&&u.state.usr||null,u.state&&u.state.key||"default")}function c(d,u){return typeof u=="string"?u:_i(u)}return rb(s,c,null,l)}function ct(l,s){if(l===!1||l===null||typeof l>"u")throw new Error(s)}function fa(l,s){if(!l){typeof console<"u"&&console.warn(s);try{throw new Error(s)}catch{}}}function ab(){return Math.random().toString(36).substring(2,10)}function ff(l,s){return{usr:l.state,key:l.key,idx:s}}function Bc(l,s,c=null,d){return{pathname:typeof l=="string"?l:l.pathname,search:"",hash:"",...typeof s=="string"?Tn(s):s,state:c,key:s&&s.key||d||ab()}}function _i({pathname:l="/",search:s="",hash:c=""}){return s&&s!=="?"&&(l+=s.charAt(0)==="?"?s:"?"+s),c&&c!=="#"&&(l+=c.charAt(0)==="#"?c:"#"+c),l}function Tn(l){let s={};if(l){let c=l.indexOf("#");c>=0&&(s.hash=l.substring(c),l=l.substring(0,c));let d=l.indexOf("?");d>=0&&(s.search=l.substring(d),l=l.substring(0,d)),l&&(s.pathname=l)}return s}function rb(l,s,c,d={}){let{window:u=document.defaultView,v5Compat:p=!1}=d,x=u.history,y="POP",f=null,g=b();g==null&&(g=0,x.replaceState({...x.state,idx:g},""));function b(){return(x.state||{idx:null}).idx}function j(){y="POP";let C=b(),E=C==null?null:C-g;g=C,f&&f({action:y,location:V.location,delta:E})}function k(C,E){y="PUSH";let T=Bc(V.location,C,E);g=b()+1;let I=ff(T,g),O=V.createHref(T);try{x.pushState(I,"",O)}catch(z){if(z instanceof DOMException&&z.name==="DataCloneError")throw z;u.location.assign(O)}p&&f&&f({action:y,location:V.location,delta:1})}function D(C,E){y="REPLACE";let T=Bc(V.location,C,E);g=b();let I=ff(T,g),O=V.createHref(T);x.replaceState(I,"",O),p&&f&&f({action:y,location:V.location,delta:0})}function W(C){return nb(C)}let V={get action(){return y},get location(){return l(u,x)},listen(C){if(f)throw new Error("A history only accepts one active listener");return u.addEventListener(mf,j),f=C,()=>{u.removeEventListener(mf,j),f=null}},createHref(C){return s(u,C)},createURL:W,encodeLocation(C){let E=W(C);return{pathname:E.pathname,search:E.search,hash:E.hash}},push:k,replace:D,go(C){return x.go(C)}};return V}function nb(l,s=!1){let c="http://localhost";typeof window<"u"&&(c=window.location.origin!=="null"?window.location.origin:window.location.href),ct(c,"No window.location.(origin|href) available to create URL");let d=typeof l=="string"?l:_i(l);return d=d.replace(/ $/,"%20"),!s&&d.startsWith("//")&&(d=c+d),new URL(d,c)}function Gf(l,s,c="/"){return ib(l,s,c,!1)}function ib(l,s,c,d){let u=typeof s=="string"?Tn(s):s,p=Wa(u.pathname||"/",c);if(p==null)return null;let x=Xf(l);lb(x);let y=null;for(let f=0;y==null&&f<x.length;++f){let g=bb(p);y=gb(x[f],g,d)}return y}function Xf(l,s=[],c=[],d="",u=!1){let p=(x,y,f=u,g)=>{let b={relativePath:g===void 0?x.path||"":g,caseSensitive:x.caseSensitive===!0,childrenIndex:y,route:x};if(b.relativePath.startsWith("/")){if(!b.relativePath.startsWith(d)&&f)return;ct(b.relativePath.startsWith(d),`Absolute route path "${b.relativePath}" nested under path "${d}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),b.relativePath=b.relativePath.slice(d.length)}let j=Ia([d,b.relativePath]),k=c.concat(b);x.children&&x.children.length>0&&(ct(x.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${j}".`),Xf(x.children,s,k,j,f)),!(x.path==null&&!x.index)&&s.push({path:j,score:mb(j,x.index),routesMeta:k})};return l.forEach((x,y)=>{if(x.path===""||!x.path?.includes("?"))p(x,y);else for(let f of Vf(x.path))p(x,y,!0,f)}),s}function Vf(l){let s=l.split("/");if(s.length===0)return[];let[c,...d]=s,u=c.endsWith("?"),p=c.replace(/\?$/,"");if(d.length===0)return u?[p,""]:[p];let x=Vf(d.join("/")),y=[];return y.push(...x.map(f=>f===""?p:[p,f].join("/"))),u&&y.push(...x),y.map(f=>l.startsWith("/")&&f===""?"/":f)}function lb(l){l.sort((s,c)=>s.score!==c.score?c.score-s.score:fb(s.routesMeta.map(d=>d.childrenIndex),c.routesMeta.map(d=>d.childrenIndex)))}var ob=/^:[\w-]+$/,sb=3,cb=2,db=1,ub=10,pb=-2,gf=l=>l==="*";function mb(l,s){let c=l.split("/"),d=c.length;return c.some(gf)&&(d+=pb),s&&(d+=cb),c.filter(u=>!gf(u)).reduce((u,p)=>u+(ob.test(p)?sb:p===""?db:ub),d)}function fb(l,s){return l.length===s.length&&l.slice(0,-1).every((d,u)=>d===s[u])?l[l.length-1]-s[s.length-1]:0}function gb(l,s,c=!1){let{routesMeta:d}=l,u={},p="/",x=[];for(let y=0;y<d.length;++y){let f=d[y],g=y===d.length-1,b=p==="/"?s:s.slice(p.length)||"/",j=Jl({path:f.relativePath,caseSensitive:f.caseSensitive,end:g},b),k=f.route;if(!j&&g&&c&&!d[d.length-1].route.index&&(j=Jl({path:f.relativePath,caseSensitive:f.caseSensitive,end:!1},b)),!j)return null;Object.assign(u,j.params),x.push({params:u,pathname:Ia([p,j.pathname]),pathnameBase:jb(Ia([p,j.pathnameBase])),route:k}),j.pathnameBase!=="/"&&(p=Ia([p,j.pathnameBase]))}return x}function Jl(l,s){typeof l=="string"&&(l={path:l,caseSensitive:!1,end:!0});let[c,d]=hb(l.path,l.caseSensitive,l.end),u=s.match(c);if(!u)return null;let p=u[0],x=p.replace(/(.)\/+$/,"$1"),y=u.slice(1);return{params:d.reduce((g,{paramName:b,isOptional:j},k)=>{if(b==="*"){let W=y[k]||"";x=p.slice(0,p.length-W.length).replace(/(.)\/+$/,"$1")}const D=y[k];return j&&!D?g[b]=void 0:g[b]=(D||"").replace(/%2F/g,"/"),g},{}),pathname:p,pathnameBase:x,pattern:l}}function hb(l,s=!1,c=!0){fa(l==="*"||!l.endsWith("*")||l.endsWith("/*"),`Route path "${l}" will be treated as if it were "${l.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${l.replace(/\*$/,"/*")}".`);let d=[],u="^"+l.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(x,y,f)=>(d.push({paramName:y,isOptional:f!=null}),f?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return l.endsWith("*")?(d.push({paramName:"*"}),u+=l==="*"||l==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):c?u+="\\/*$":l!==""&&l!=="/"&&(u+="(?:(?=\\/|$))"),[new RegExp(u,s?void 0:"i"),d]}function bb(l){try{return l.split("/").map(s=>decodeURIComponent(s).replace(/\//g,"%2F")).join("/")}catch(s){return fa(!1,`The URL path "${l}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${s}).`),l}}function Wa(l,s){if(s==="/")return l;if(!l.toLowerCase().startsWith(s.toLowerCase()))return null;let c=s.endsWith("/")?s.length-1:s.length,d=l.charAt(c);return d&&d!=="/"?null:l.slice(c)||"/"}var xb=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function yb(l,s="/"){let{pathname:c,search:d="",hash:u=""}=typeof l=="string"?Tn(l):l,p;return c?(c=c.replace(/\/\/+/g,"/"),c.startsWith("/")?p=hf(c.substring(1),"/"):p=hf(c,s)):p=s,{pathname:p,search:wb(d),hash:Sb(u)}}function hf(l,s){let c=s.replace(/\/+$/,"").split("/");return l.split("/").forEach(u=>{u===".."?c.length>1&&c.pop():u!=="."&&c.push(u)}),c.length>1?c.join("/"):"/"}function Nc(l,s,c,d){return`Cannot include a '${l}' character in a manually specified \`to.${s}\` field [${JSON.stringify(d)}].  Please separate it out to the \`to.${c}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function vb(l){return l.filter((s,c)=>c===0||s.route.path&&s.route.path.length>0)}function Ic(l){let s=vb(l);return s.map((c,d)=>d===s.length-1?c.pathname:c.pathnameBase)}function Wc(l,s,c,d=!1){let u;typeof l=="string"?u=Tn(l):(u={...l},ct(!u.pathname||!u.pathname.includes("?"),Nc("?","pathname","search",u)),ct(!u.pathname||!u.pathname.includes("#"),Nc("#","pathname","hash",u)),ct(!u.search||!u.search.includes("#"),Nc("#","search","hash",u)));let p=l===""||u.pathname==="",x=p?"/":u.pathname,y;if(x==null)y=c;else{let j=s.length-1;if(!d&&x.startsWith("..")){let k=x.split("/");for(;k[0]==="..";)k.shift(),j-=1;u.pathname=k.join("/")}y=j>=0?s[j]:"/"}let f=yb(u,y),g=x&&x!=="/"&&x.endsWith("/"),b=(p||x===".")&&c.endsWith("/");return!f.pathname.endsWith("/")&&(g||b)&&(f.pathname+="/"),f}var Ia=l=>l.join("/").replace(/\/\/+/g,"/"),jb=l=>l.replace(/\/+$/,"").replace(/^\/*/,"/"),wb=l=>!l||l==="?"?"":l.startsWith("?")?l:"?"+l,Sb=l=>!l||l==="#"?"":l.startsWith("#")?l:"#"+l,Nb=class{constructor(l,s,c,d=!1){this.status=l,this.statusText=s||"",this.internal=d,c instanceof Error?(this.data=c.toString(),this.error=c):this.data=c}};function kb(l){return l!=null&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.internal=="boolean"&&"data"in l}function Cb(l){return l.map(s=>s.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var Qf=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function If(l,s){let c=l;if(typeof c!="string"||!xb.test(c))return{absoluteURL:void 0,isExternal:!1,to:c};let d=c,u=!1;if(Qf)try{let p=new URL(window.location.href),x=c.startsWith("//")?new URL(p.protocol+c):new URL(c),y=Wa(x.pathname,s);x.origin===p.origin&&y!=null?c=y+x.search+x.hash:u=!0}catch{fa(!1,`<Link to="${c}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:d,isExternal:u,to:c}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var Wf=["POST","PUT","PATCH","DELETE"];new Set(Wf);var zb=["GET",...Wf];new Set(zb);var _n=h.createContext(null);_n.displayName="DataRouter";var ao=h.createContext(null);ao.displayName="DataRouterState";var Eb=h.createContext(!1),Jf=h.createContext({isTransitioning:!1});Jf.displayName="ViewTransition";var Tb=h.createContext(new Map);Tb.displayName="Fetchers";var _b=h.createContext(null);_b.displayName="Await";var aa=h.createContext(null);aa.displayName="Navigation";var Mi=h.createContext(null);Mi.displayName="Location";var ga=h.createContext({outlet:null,matches:[],isDataRoute:!1});ga.displayName="Route";var Jc=h.createContext(null);Jc.displayName="RouteError";var Zf="REACT_ROUTER_ERROR",Ab="REDIRECT",Rb="ROUTE_ERROR_RESPONSE";function Ob(l){if(l.startsWith(`${Zf}:${Ab}:{`))try{let s=JSON.parse(l.slice(28));if(typeof s=="object"&&s&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.location=="string"&&typeof s.reloadDocument=="boolean"&&typeof s.replace=="boolean")return s}catch{}}function Mb(l){if(l.startsWith(`${Zf}:${Rb}:{`))try{let s=JSON.parse(l.slice(40));if(typeof s=="object"&&s&&typeof s.status=="number"&&typeof s.statusText=="string")return new Nb(s.status,s.statusText,s.data)}catch{}}function Db(l,{relative:s}={}){ct(An(),"useHref() may be used only in the context of a <Router> component.");let{basename:c,navigator:d}=h.useContext(aa),{hash:u,pathname:p,search:x}=Di(l,{relative:s}),y=p;return c!=="/"&&(y=p==="/"?c:Ia([c,p])),d.createHref({pathname:y,search:x,hash:u})}function An(){return h.useContext(Mi)!=null}function ja(){return ct(An(),"useLocation() may be used only in the context of a <Router> component."),h.useContext(Mi).location}var Kf="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function eg(l){h.useContext(aa).static||h.useLayoutEffect(l)}function Mt(){let{isDataRoute:l}=h.useContext(ga);return l?Wb():Lb()}function Lb(){ct(An(),"useNavigate() may be used only in the context of a <Router> component.");let l=h.useContext(_n),{basename:s,navigator:c}=h.useContext(aa),{matches:d}=h.useContext(ga),{pathname:u}=ja(),p=JSON.stringify(Ic(d)),x=h.useRef(!1);return eg(()=>{x.current=!0}),h.useCallback((f,g={})=>{if(fa(x.current,Kf),!x.current)return;if(typeof f=="number"){c.go(f);return}let b=Wc(f,JSON.parse(p),u,g.relative==="path");l==null&&s!=="/"&&(b.pathname=b.pathname==="/"?s:Ia([s,b.pathname])),(g.replace?c.replace:c.push)(b,g.state,g)},[s,c,p,u,l])}var Bb=h.createContext(null);function Ub(l){let s=h.useContext(ga).outlet;return h.useMemo(()=>s&&h.createElement(Bb.Provider,{value:l},s),[s,l])}function Zc(){let{matches:l}=h.useContext(ga),s=l[l.length-1];return s?s.params:{}}function Di(l,{relative:s}={}){let{matches:c}=h.useContext(ga),{pathname:d}=ja(),u=JSON.stringify(Ic(c));return h.useMemo(()=>Wc(l,JSON.parse(u),d,s==="path"),[l,u,d,s])}function Hb(l,s){return tg(l,s)}function tg(l,s,c,d,u){ct(An(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:p}=h.useContext(aa),{matches:x}=h.useContext(ga),y=x[x.length-1],f=y?y.params:{},g=y?y.pathname:"/",b=y?y.pathnameBase:"/",j=y&&y.route;{let T=j&&j.path||"";rg(g,!j||T.endsWith("*")||T.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${g}" (under <Route path="${T}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${T}"> to <Route path="${T==="/"?"*":`${T}/*`}">.`)}let k=ja(),D;if(s){let T=typeof s=="string"?Tn(s):s;ct(b==="/"||T.pathname?.startsWith(b),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${T.pathname}" was given in the \`location\` prop.`),D=T}else D=k;let W=D.pathname||"/",V=W;if(b!=="/"){let T=b.replace(/^\//,"").split("/");V="/"+W.replace(/^\//,"").split("/").slice(T.length).join("/")}let C=Gf(l,{pathname:V});fa(j||C!=null,`No routes matched location "${D.pathname}${D.search}${D.hash}" `),fa(C==null||C[C.length-1].route.element!==void 0||C[C.length-1].route.Component!==void 0||C[C.length-1].route.lazy!==void 0,`Matched leaf route at location "${D.pathname}${D.search}${D.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let E=$b(C&&C.map(T=>Object.assign({},T,{params:Object.assign({},f,T.params),pathname:Ia([b,p.encodeLocation?p.encodeLocation(T.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?b:Ia([b,p.encodeLocation?p.encodeLocation(T.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:T.pathnameBase])})),x,c,d,u);return s&&E?h.createElement(Mi.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...D},navigationType:"POP"}},E):E}function qb(){let l=Ib(),s=kb(l)?`${l.status} ${l.statusText}`:l instanceof Error?l.message:JSON.stringify(l),c=l instanceof Error?l.stack:null,d="rgba(200,200,200, 0.5)",u={padding:"0.5rem",backgroundColor:d},p={padding:"2px 4px",backgroundColor:d},x=null;return console.error("Error handled by React Router default ErrorBoundary:",l),x=h.createElement(h.Fragment,null,h.createElement("p",null,"💿 Hey developer 👋"),h.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",h.createElement("code",{style:p},"ErrorBoundary")," or"," ",h.createElement("code",{style:p},"errorElement")," prop on your route.")),h.createElement(h.Fragment,null,h.createElement("h2",null,"Unexpected Application Error!"),h.createElement("h3",{style:{fontStyle:"italic"}},s),c?h.createElement("pre",{style:u},c):null,x)}var Yb=h.createElement(qb,null),ag=class extends h.Component{constructor(l){super(l),this.state={location:l.location,revalidation:l.revalidation,error:l.error}}static getDerivedStateFromError(l){return{error:l}}static getDerivedStateFromProps(l,s){return s.location!==l.location||s.revalidation!=="idle"&&l.revalidation==="idle"?{error:l.error,location:l.location,revalidation:l.revalidation}:{error:l.error!==void 0?l.error:s.error,location:s.location,revalidation:l.revalidation||s.revalidation}}componentDidCatch(l,s){this.props.onError?this.props.onError(l,s):console.error("React Router caught the following error during render",l)}render(){let l=this.state.error;if(this.context&&typeof l=="object"&&l&&"digest"in l&&typeof l.digest=="string"){const c=Mb(l.digest);c&&(l=c)}let s=l!==void 0?h.createElement(ga.Provider,{value:this.props.routeContext},h.createElement(Jc.Provider,{value:l,children:this.props.component})):this.props.children;return this.context?h.createElement(Fb,{error:l},s):s}};ag.contextType=Eb;var kc=new WeakMap;function Fb({children:l,error:s}){let{basename:c}=h.useContext(aa);if(typeof s=="object"&&s&&"digest"in s&&typeof s.digest=="string"){let d=Ob(s.digest);if(d){let u=kc.get(s);if(u)throw u;let p=If(d.location,c);if(Qf&&!kc.get(s))if(p.isExternal||d.reloadDocument)window.location.href=p.absoluteURL||p.to;else{const x=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(p.to,{replace:d.replace}));throw kc.set(s,x),x}return h.createElement("meta",{httpEquiv:"refresh",content:`0;url=${p.absoluteURL||p.to}`})}}return l}function Pb({routeContext:l,match:s,children:c}){let d=h.useContext(_n);return d&&d.static&&d.staticContext&&(s.route.errorElement||s.route.ErrorBoundary)&&(d.staticContext._deepestRenderedBoundaryId=s.route.id),h.createElement(ga.Provider,{value:l},c)}function $b(l,s=[],c=null,d=null,u=null){if(l==null){if(!c)return null;if(c.errors)l=c.matches;else if(s.length===0&&!c.initialized&&c.matches.length>0)l=c.matches;else return null}let p=l,x=c?.errors;if(x!=null){let b=p.findIndex(j=>j.route.id&&x?.[j.route.id]!==void 0);ct(b>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(x).join(",")}`),p=p.slice(0,Math.min(p.length,b+1))}let y=!1,f=-1;if(c)for(let b=0;b<p.length;b++){let j=p[b];if((j.route.HydrateFallback||j.route.hydrateFallbackElement)&&(f=b),j.route.id){let{loaderData:k,errors:D}=c,W=j.route.loader&&!k.hasOwnProperty(j.route.id)&&(!D||D[j.route.id]===void 0);if(j.route.lazy||W){y=!0,f>=0?p=p.slice(0,f+1):p=[p[0]];break}}}let g=c&&d?(b,j)=>{d(b,{location:c.location,params:c.matches?.[0]?.params??{},unstable_pattern:Cb(c.matches),errorInfo:j})}:void 0;return p.reduceRight((b,j,k)=>{let D,W=!1,V=null,C=null;c&&(D=x&&j.route.id?x[j.route.id]:void 0,V=j.route.errorElement||Yb,y&&(f<0&&k===0?(rg("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),W=!0,C=null):f===k&&(W=!0,C=j.route.hydrateFallbackElement||null)));let E=s.concat(p.slice(0,k+1)),T=()=>{let I;return D?I=V:W?I=C:j.route.Component?I=h.createElement(j.route.Component,null):j.route.element?I=j.route.element:I=b,h.createElement(Pb,{match:j,routeContext:{outlet:b,matches:E,isDataRoute:c!=null},children:I})};return c&&(j.route.ErrorBoundary||j.route.errorElement||k===0)?h.createElement(ag,{location:c.location,revalidation:c.revalidation,component:V,error:D,children:T(),routeContext:{outlet:null,matches:E,isDataRoute:!0},onError:g}):T()},null)}function Kc(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Gb(l){let s=h.useContext(_n);return ct(s,Kc(l)),s}function Xb(l){let s=h.useContext(ao);return ct(s,Kc(l)),s}function Vb(l){let s=h.useContext(ga);return ct(s,Kc(l)),s}function ed(l){let s=Vb(l),c=s.matches[s.matches.length-1];return ct(c.route.id,`${l} can only be used on routes that contain a unique "id"`),c.route.id}function Qb(){return ed("useRouteId")}function Ib(){let l=h.useContext(Jc),s=Xb("useRouteError"),c=ed("useRouteError");return l!==void 0?l:s.errors?.[c]}function Wb(){let{router:l}=Gb("useNavigate"),s=ed("useNavigate"),c=h.useRef(!1);return eg(()=>{c.current=!0}),h.useCallback(async(u,p={})=>{fa(c.current,Kf),c.current&&(typeof u=="number"?await l.navigate(u):await l.navigate(u,{fromRouteId:s,...p}))},[l,s])}var bf={};function rg(l,s,c){!s&&!bf[l]&&(bf[l]=!0,fa(!1,c))}h.memo(Jb);function Jb({routes:l,future:s,state:c,onError:d}){return tg(l,void 0,c,d,s)}function Zb({to:l,replace:s,state:c,relative:d}){ct(An(),"<Navigate> may be used only in the context of a <Router> component.");let{static:u}=h.useContext(aa);fa(!u,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:p}=h.useContext(ga),{pathname:x}=ja(),y=Mt(),f=Wc(l,Ic(p),x,d==="path"),g=JSON.stringify(f);return h.useEffect(()=>{y(JSON.parse(g),{replace:s,state:c,relative:d})},[y,g,d,s,c]),null}function xf(l){return Ub(l.context)}function _e(l){ct(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Kb({basename:l="/",children:s=null,location:c,navigationType:d="POP",navigator:u,static:p=!1,unstable_useTransitions:x}){ct(!An(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let y=l.replace(/^\/*/,"/"),f=h.useMemo(()=>({basename:y,navigator:u,static:p,unstable_useTransitions:x,future:{}}),[y,u,p,x]);typeof c=="string"&&(c=Tn(c));let{pathname:g="/",search:b="",hash:j="",state:k=null,key:D="default"}=c,W=h.useMemo(()=>{let V=Wa(g,y);return V==null?null:{location:{pathname:V,search:b,hash:j,state:k,key:D},navigationType:d}},[y,g,b,j,k,D,d]);return fa(W!=null,`<Router basename="${y}"> is not able to match the URL "${g}${b}${j}" because it does not start with the basename, so the <Router> won't render anything.`),W==null?null:h.createElement(aa.Provider,{value:f},h.createElement(Mi.Provider,{children:s,value:W}))}function ex({children:l,location:s}){return Hb(Uc(l),s)}function Uc(l,s=[]){let c=[];return h.Children.forEach(l,(d,u)=>{if(!h.isValidElement(d))return;let p=[...s,u];if(d.type===h.Fragment){c.push.apply(c,Uc(d.props.children,p));return}ct(d.type===_e,`[${typeof d.type=="string"?d.type:d.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),ct(!d.props.index||!d.props.children,"An index route cannot have child routes.");let x={id:d.props.id||p.join("-"),caseSensitive:d.props.caseSensitive,element:d.props.element,Component:d.props.Component,index:d.props.index,path:d.props.path,middleware:d.props.middleware,loader:d.props.loader,action:d.props.action,hydrateFallbackElement:d.props.hydrateFallbackElement,HydrateFallback:d.props.HydrateFallback,errorElement:d.props.errorElement,ErrorBoundary:d.props.ErrorBoundary,hasErrorBoundary:d.props.hasErrorBoundary===!0||d.props.ErrorBoundary!=null||d.props.errorElement!=null,shouldRevalidate:d.props.shouldRevalidate,handle:d.props.handle,lazy:d.props.lazy};d.props.children&&(x.children=Uc(d.props.children,p)),c.push(x)}),c}var Il="get",Wl="application/x-www-form-urlencoded";function ro(l){return typeof HTMLElement<"u"&&l instanceof HTMLElement}function tx(l){return ro(l)&&l.tagName.toLowerCase()==="button"}function ax(l){return ro(l)&&l.tagName.toLowerCase()==="form"}function rx(l){return ro(l)&&l.tagName.toLowerCase()==="input"}function nx(l){return!!(l.metaKey||l.altKey||l.ctrlKey||l.shiftKey)}function ix(l,s){return l.button===0&&(!s||s==="_self")&&!nx(l)}function Hc(l=""){return new URLSearchParams(typeof l=="string"||Array.isArray(l)||l instanceof URLSearchParams?l:Object.keys(l).reduce((s,c)=>{let d=l[c];return s.concat(Array.isArray(d)?d.map(u=>[c,u]):[[c,d]])},[]))}function lx(l,s){let c=Hc(l);return s&&s.forEach((d,u)=>{c.has(u)||s.getAll(u).forEach(p=>{c.append(u,p)})}),c}var Ql=null;function ox(){if(Ql===null)try{new FormData(document.createElement("form"),0),Ql=!1}catch{Ql=!0}return Ql}var sx=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Cc(l){return l!=null&&!sx.has(l)?(fa(!1,`"${l}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Wl}"`),null):l}function cx(l,s){let c,d,u,p,x;if(ax(l)){let y=l.getAttribute("action");d=y?Wa(y,s):null,c=l.getAttribute("method")||Il,u=Cc(l.getAttribute("enctype"))||Wl,p=new FormData(l)}else if(tx(l)||rx(l)&&(l.type==="submit"||l.type==="image")){let y=l.form;if(y==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let f=l.getAttribute("formaction")||y.getAttribute("action");if(d=f?Wa(f,s):null,c=l.getAttribute("formmethod")||y.getAttribute("method")||Il,u=Cc(l.getAttribute("formenctype"))||Cc(y.getAttribute("enctype"))||Wl,p=new FormData(y,l),!ox()){let{name:g,type:b,value:j}=l;if(b==="image"){let k=g?`${g}.`:"";p.append(`${k}x`,"0"),p.append(`${k}y`,"0")}else g&&p.append(g,j)}}else{if(ro(l))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');c=Il,d=null,u=Wl,x=l}return p&&u==="text/plain"&&(x=p,p=void 0),{action:d,method:c.toLowerCase(),encType:u,formData:p,body:x}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function td(l,s){if(l===!1||l===null||typeof l>"u")throw new Error(s)}function dx(l,s,c,d){let u=typeof l=="string"?new URL(l,typeof window>"u"?"server://singlefetch/":window.location.origin):l;return c?u.pathname.endsWith("/")?u.pathname=`${u.pathname}_.${d}`:u.pathname=`${u.pathname}.${d}`:u.pathname==="/"?u.pathname=`_root.${d}`:s&&Wa(u.pathname,s)==="/"?u.pathname=`${s.replace(/\/$/,"")}/_root.${d}`:u.pathname=`${u.pathname.replace(/\/$/,"")}.${d}`,u}async function ux(l,s){if(l.id in s)return s[l.id];try{let c=await import(l.module);return s[l.id]=c,c}catch(c){return console.error(`Error loading route module \`${l.module}\`, reloading page...`),console.error(c),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function px(l){return l==null?!1:l.href==null?l.rel==="preload"&&typeof l.imageSrcSet=="string"&&typeof l.imageSizes=="string":typeof l.rel=="string"&&typeof l.href=="string"}async function mx(l,s,c){let d=await Promise.all(l.map(async u=>{let p=s.routes[u.route.id];if(p){let x=await ux(p,c);return x.links?x.links():[]}return[]}));return bx(d.flat(1).filter(px).filter(u=>u.rel==="stylesheet"||u.rel==="preload").map(u=>u.rel==="stylesheet"?{...u,rel:"prefetch",as:"style"}:{...u,rel:"prefetch"}))}function yf(l,s,c,d,u,p){let x=(f,g)=>c[g]?f.route.id!==c[g].route.id:!0,y=(f,g)=>c[g].pathname!==f.pathname||c[g].route.path?.endsWith("*")&&c[g].params["*"]!==f.params["*"];return p==="assets"?s.filter((f,g)=>x(f,g)||y(f,g)):p==="data"?s.filter((f,g)=>{let b=d.routes[f.route.id];if(!b||!b.hasLoader)return!1;if(x(f,g)||y(f,g))return!0;if(f.route.shouldRevalidate){let j=f.route.shouldRevalidate({currentUrl:new URL(u.pathname+u.search+u.hash,window.origin),currentParams:c[0]?.params||{},nextUrl:new URL(l,window.origin),nextParams:f.params,defaultShouldRevalidate:!0});if(typeof j=="boolean")return j}return!0}):[]}function fx(l,s,{includeHydrateFallback:c}={}){return gx(l.map(d=>{let u=s.routes[d.route.id];if(!u)return[];let p=[u.module];return u.clientActionModule&&(p=p.concat(u.clientActionModule)),u.clientLoaderModule&&(p=p.concat(u.clientLoaderModule)),c&&u.hydrateFallbackModule&&(p=p.concat(u.hydrateFallbackModule)),u.imports&&(p=p.concat(u.imports)),p}).flat(1))}function gx(l){return[...new Set(l)]}function hx(l){let s={},c=Object.keys(l).sort();for(let d of c)s[d]=l[d];return s}function bx(l,s){let c=new Set;return new Set(s),l.reduce((d,u)=>{let p=JSON.stringify(hx(u));return c.has(p)||(c.add(p),d.push({key:p,link:u})),d},[])}function ng(){let l=h.useContext(_n);return td(l,"You must render this element inside a <DataRouterContext.Provider> element"),l}function xx(){let l=h.useContext(ao);return td(l,"You must render this element inside a <DataRouterStateContext.Provider> element"),l}var ad=h.createContext(void 0);ad.displayName="FrameworkContext";function ig(){let l=h.useContext(ad);return td(l,"You must render this element inside a <HydratedRouter> element"),l}function yx(l,s){let c=h.useContext(ad),[d,u]=h.useState(!1),[p,x]=h.useState(!1),{onFocus:y,onBlur:f,onMouseEnter:g,onMouseLeave:b,onTouchStart:j}=s,k=h.useRef(null);h.useEffect(()=>{if(l==="render"&&x(!0),l==="viewport"){let V=E=>{E.forEach(T=>{x(T.isIntersecting)})},C=new IntersectionObserver(V,{threshold:.5});return k.current&&C.observe(k.current),()=>{C.disconnect()}}},[l]),h.useEffect(()=>{if(d){let V=setTimeout(()=>{x(!0)},100);return()=>{clearTimeout(V)}}},[d]);let D=()=>{u(!0)},W=()=>{u(!1),x(!1)};return c?l!=="intent"?[p,k,{}]:[p,k,{onFocus:zi(y,D),onBlur:zi(f,W),onMouseEnter:zi(g,D),onMouseLeave:zi(b,W),onTouchStart:zi(j,D)}]:[!1,k,{}]}function zi(l,s){return c=>{l&&l(c),c.defaultPrevented||s(c)}}function vx({page:l,...s}){let{router:c}=ng(),d=h.useMemo(()=>Gf(c.routes,l,c.basename),[c.routes,l,c.basename]);return d?h.createElement(wx,{page:l,matches:d,...s}):null}function jx(l){let{manifest:s,routeModules:c}=ig(),[d,u]=h.useState([]);return h.useEffect(()=>{let p=!1;return mx(l,s,c).then(x=>{p||u(x)}),()=>{p=!0}},[l,s,c]),d}function wx({page:l,matches:s,...c}){let d=ja(),{future:u,manifest:p,routeModules:x}=ig(),{basename:y}=ng(),{loaderData:f,matches:g}=xx(),b=h.useMemo(()=>yf(l,s,g,p,d,"data"),[l,s,g,p,d]),j=h.useMemo(()=>yf(l,s,g,p,d,"assets"),[l,s,g,p,d]),k=h.useMemo(()=>{if(l===d.pathname+d.search+d.hash)return[];let V=new Set,C=!1;if(s.forEach(T=>{let I=p.routes[T.route.id];!I||!I.hasLoader||(!b.some(O=>O.route.id===T.route.id)&&T.route.id in f&&x[T.route.id]?.shouldRevalidate||I.hasClientLoader?C=!0:V.add(T.route.id))}),V.size===0)return[];let E=dx(l,y,u.unstable_trailingSlashAwareDataRequests,"data");return C&&V.size>0&&E.searchParams.set("_routes",s.filter(T=>V.has(T.route.id)).map(T=>T.route.id).join(",")),[E.pathname+E.search]},[y,u.unstable_trailingSlashAwareDataRequests,f,d,p,b,s,l,x]),D=h.useMemo(()=>fx(j,p),[j,p]),W=jx(j);return h.createElement(h.Fragment,null,k.map(V=>h.createElement("link",{key:V,rel:"prefetch",as:"fetch",href:V,...c})),D.map(V=>h.createElement("link",{key:V,rel:"modulepreload",href:V,...c})),W.map(({key:V,link:C})=>h.createElement("link",{key:V,nonce:c.nonce,...C,crossOrigin:C.crossOrigin??c.crossOrigin})))}function Sx(...l){return s=>{l.forEach(c=>{typeof c=="function"?c(s):c!=null&&(c.current=s)})}}var Nx=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Nx&&(window.__reactRouterVersion="7.13.0")}catch{}function kx({basename:l,children:s,unstable_useTransitions:c,window:d}){let u=h.useRef();u.current==null&&(u.current=tb({window:d,v5Compat:!0}));let p=u.current,[x,y]=h.useState({action:p.action,location:p.location}),f=h.useCallback(g=>{c===!1?y(g):h.startTransition(()=>y(g))},[c]);return h.useLayoutEffect(()=>p.listen(f),[p,f]),h.createElement(Kb,{basename:l,children:s,location:x.location,navigationType:x.action,navigator:p,unstable_useTransitions:c})}var lg=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Ve=h.forwardRef(function({onClick:s,discover:c="render",prefetch:d="none",relative:u,reloadDocument:p,replace:x,state:y,target:f,to:g,preventScrollReset:b,viewTransition:j,unstable_defaultShouldRevalidate:k,...D},W){let{basename:V,unstable_useTransitions:C}=h.useContext(aa),E=typeof g=="string"&&lg.test(g),T=If(g,V);g=T.to;let I=Db(g,{relative:u}),[O,z,re]=yx(d,D),R=Ex(g,{replace:x,state:y,target:f,preventScrollReset:b,relative:u,viewTransition:j,unstable_defaultShouldRevalidate:k,unstable_useTransitions:C});function A(le){s&&s(le),le.defaultPrevented||R(le)}let Y=h.createElement("a",{...D,...re,href:T.absoluteURL||I,onClick:T.isExternal||p?s:A,ref:Sx(W,z),target:f,"data-discover":!E&&c==="render"?"true":void 0});return O&&!E?h.createElement(h.Fragment,null,Y,h.createElement(vx,{page:I})):Y});Ve.displayName="Link";var qc=h.forwardRef(function({"aria-current":s="page",caseSensitive:c=!1,className:d="",end:u=!1,style:p,to:x,viewTransition:y,children:f,...g},b){let j=Di(x,{relative:g.relative}),k=ja(),D=h.useContext(ao),{navigator:W,basename:V}=h.useContext(aa),C=D!=null&&Ox(j)&&y===!0,E=W.encodeLocation?W.encodeLocation(j).pathname:j.pathname,T=k.pathname,I=D&&D.navigation&&D.navigation.location?D.navigation.location.pathname:null;c||(T=T.toLowerCase(),I=I?I.toLowerCase():null,E=E.toLowerCase()),I&&V&&(I=Wa(I,V)||I);const O=E!=="/"&&E.endsWith("/")?E.length-1:E.length;let z=T===E||!u&&T.startsWith(E)&&T.charAt(O)==="/",re=I!=null&&(I===E||!u&&I.startsWith(E)&&I.charAt(E.length)==="/"),R={isActive:z,isPending:re,isTransitioning:C},A=z?s:void 0,Y;typeof d=="function"?Y=d(R):Y=[d,z?"active":null,re?"pending":null,C?"transitioning":null].filter(Boolean).join(" ");let le=typeof p=="function"?p(R):p;return h.createElement(Ve,{...g,"aria-current":A,className:Y,ref:b,style:le,to:x,viewTransition:y},typeof f=="function"?f(R):f)});qc.displayName="NavLink";var Cx=h.forwardRef(({discover:l="render",fetcherKey:s,navigate:c,reloadDocument:d,replace:u,state:p,method:x=Il,action:y,onSubmit:f,relative:g,preventScrollReset:b,viewTransition:j,unstable_defaultShouldRevalidate:k,...D},W)=>{let{unstable_useTransitions:V}=h.useContext(aa),C=Ax(),E=Rx(y,{relative:g}),T=x.toLowerCase()==="get"?"get":"post",I=typeof y=="string"&&lg.test(y),O=z=>{if(f&&f(z),z.defaultPrevented)return;z.preventDefault();let re=z.nativeEvent.submitter,R=re?.getAttribute("formmethod")||x,A=()=>C(re||z.currentTarget,{fetcherKey:s,method:R,navigate:c,replace:u,state:p,relative:g,preventScrollReset:b,viewTransition:j,unstable_defaultShouldRevalidate:k});V&&c!==!1?h.startTransition(()=>A()):A()};return h.createElement("form",{ref:W,method:T,action:E,onSubmit:d?f:O,...D,"data-discover":!I&&l==="render"?"true":void 0})});Cx.displayName="Form";function zx(l){return`${l} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function og(l){let s=h.useContext(_n);return ct(s,zx(l)),s}function Ex(l,{target:s,replace:c,state:d,preventScrollReset:u,relative:p,viewTransition:x,unstable_defaultShouldRevalidate:y,unstable_useTransitions:f}={}){let g=Mt(),b=ja(),j=Di(l,{relative:p});return h.useCallback(k=>{if(ix(k,s)){k.preventDefault();let D=c!==void 0?c:_i(b)===_i(j),W=()=>g(l,{replace:D,state:d,preventScrollReset:u,relative:p,viewTransition:x,unstable_defaultShouldRevalidate:y});f?h.startTransition(()=>W()):W()}},[b,g,j,c,d,s,l,u,p,x,y,f])}function sg(l){fa(typeof URLSearchParams<"u","You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let s=h.useRef(Hc(l)),c=h.useRef(!1),d=ja(),u=h.useMemo(()=>lx(d.search,c.current?null:s.current),[d.search]),p=Mt(),x=h.useCallback((y,f)=>{const g=Hc(typeof y=="function"?y(new URLSearchParams(u)):y);c.current=!0,p("?"+g,f)},[p,u]);return[u,x]}var Tx=0,_x=()=>`__${String(++Tx)}__`;function Ax(){let{router:l}=og("useSubmit"),{basename:s}=h.useContext(aa),c=Qb(),d=l.fetch,u=l.navigate;return h.useCallback(async(p,x={})=>{let{action:y,method:f,encType:g,formData:b,body:j}=cx(p,s);if(x.navigate===!1){let k=x.fetcherKey||_x();await d(k,c,x.action||y,{unstable_defaultShouldRevalidate:x.unstable_defaultShouldRevalidate,preventScrollReset:x.preventScrollReset,formData:b,body:j,formMethod:x.method||f,formEncType:x.encType||g,flushSync:x.flushSync})}else await u(x.action||y,{unstable_defaultShouldRevalidate:x.unstable_defaultShouldRevalidate,preventScrollReset:x.preventScrollReset,formData:b,body:j,formMethod:x.method||f,formEncType:x.encType||g,replace:x.replace,state:x.state,fromRouteId:c,flushSync:x.flushSync,viewTransition:x.viewTransition})},[d,u,s,c])}function Rx(l,{relative:s}={}){let{basename:c}=h.useContext(aa),d=h.useContext(ga);ct(d,"useFormAction must be used inside a RouteContext");let[u]=d.matches.slice(-1),p={...Di(l||".",{relative:s})},x=ja();if(l==null){p.search=x.search;let y=new URLSearchParams(p.search),f=y.getAll("index");if(f.some(b=>b==="")){y.delete("index"),f.filter(j=>j).forEach(j=>y.append("index",j));let b=y.toString();p.search=b?`?${b}`:""}}return(!l||l===".")&&u.route.index&&(p.search=p.search?p.search.replace(/^\?/,"?index&"):"?index"),c!=="/"&&(p.pathname=p.pathname==="/"?c:Ia([c,p.pathname])),_i(p)}function Ox(l,{relative:s}={}){let c=h.useContext(Jf);ct(c!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:d}=og("useViewTransitionState"),u=Di(l,{relative:s});if(!c.isTransitioning)return!1;let p=Wa(c.currentLocation.pathname,d)||c.currentLocation.pathname,x=Wa(c.nextLocation.pathname,d)||c.nextLocation.pathname;return Jl(u.pathname,x)!=null||Jl(u.pathname,p)!=null}const Mx=l=>l.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dx=l=>l.replace(/^([A-Z])|[\s-_]+(\w)/g,(s,c,d)=>d?d.toUpperCase():c.toLowerCase()),vf=l=>{const s=Dx(l);return s.charAt(0).toUpperCase()+s.slice(1)},cg=(...l)=>l.filter((s,c,d)=>!!s&&s.trim()!==""&&d.indexOf(s)===c).join(" ").trim(),Lx=l=>{for(const s in l)if(s.startsWith("aria-")||s==="role"||s==="title")return!0};var Bx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Ux=h.forwardRef(({color:l="currentColor",size:s=24,strokeWidth:c=2,absoluteStrokeWidth:d,className:u="",children:p,iconNode:x,...y},f)=>h.createElement("svg",{ref:f,...Bx,width:s,height:s,stroke:l,strokeWidth:d?Number(c)*24/Number(s):c,className:cg("lucide",u),...!p&&!Lx(y)&&{"aria-hidden":"true"},...y},[...x.map(([g,b])=>h.createElement(g,b)),...Array.isArray(p)?p:[p]]));const Ze=(l,s)=>{const c=h.forwardRef(({className:d,...u},p)=>h.createElement(Ux,{ref:p,iconNode:s,className:cg(`lucide-${Mx(vf(l))}`,`lucide-${l}`,d),...u}));return c.displayName=vf(l),c};const Hx=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],qx=Ze("arrow-left",Hx);const Yx=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],jf=Ze("chevron-down",Yx);const Fx=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],dg=Ze("chevron-left",Fx);const Px=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],ug=Ze("chevron-right",Px);const $x=[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]],Gx=Ze("credit-card",$x);const Xx=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],pg=Ze("eye-off",Xx);const Vx=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],mg=Ze("eye",Vx);const Qx=[["path",{d:"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",key:"1jg4f8"}]],Ix=Ze("facebook",Qx);const Wx=[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]],Jx=Ze("headphones",Wx);const Zx=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],fg=Ze("heart",Zx);const Kx=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],e1=Ze("instagram",Kx);const t1=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],a1=Ze("linkedin",t1);const r1=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],gg=Ze("lock",r1);const n1=[["path",{d:"m10 17 5-5-5-5",key:"1bsop3"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}]],i1=Ze("log-in",n1);const l1=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]],rd=Ze("mail",l1);const o1=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],s1=Ze("map-pin",o1);const c1=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],d1=Ze("menu",c1);const u1=[["path",{d:"M5 12h14",key:"1ays0h"}]],p1=Ze("minus",u1);const m1=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],hg=Ze("phone",m1);const f1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],g1=Ze("plus",f1);const h1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],b1=Ze("rotate-ccw",h1);const x1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],y1=Ze("search",x1);const v1=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],bg=Ze("shopping-cart",v1);const j1=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],w1=Ze("star",j1);const S1=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],xg=Ze("trash-2",S1);const N1=[["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",key:"lysw3i"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],k1=Ze("truck",N1);const C1=[["path",{d:"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",key:"pff0z6"}]],z1=Ze("twitter",C1);const E1=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],Yc=Ze("user",E1);const T1=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],yg=Ze("x",T1);const _1=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],vg=Ze("zap",_1),A1="/electrifit/assets/logo-DnYa8Dgs.gif",wf=window.location.hostname,zc=window.location.port,R1=window.location.pathname,Rn=window.location.origin,On=wf==="localhost"||wf==="127.0.0.1",jg=zc==="5173"||zc==="4173"||zc==="5174",O1=()=>{if(R1.startsWith("/electrifit"))return"/electrifit";const l=Array.from(document.scripts).map(s=>s.src).find(s=>s.includes("/assets/"));if(l)try{const s=new URL(l,Rn),c=s.pathname.indexOf("/assets/");if(c>0)return s.pathname.slice(0,c)}catch{}return""},Ai=O1();let Fc;jg&&On?Fc="http://127.0.0.1:8000":Fc=`${Rn}${Ai}`;const nd=`${Rn}${Ai}`,M1=`${nd}/backend/api`,D1=`${nd}/api`,L1=`${Rn}/backend/api`,B1=`${Rn}/api`,U1=Ai?`${Ai}/backend/api`:"/electrifit/backend/api",wg=jg&&On?U1:`${Rn}${Ai}/backend/api`,he=On?wg:M1,Sg=On?wg:D1,mt=he;async function H1(l,s={}){const c=l.replace(/^\/+/,""),d=[he,Sg];On||d.push(L1,B1);const u=Array.from(new Set(d.filter(Boolean)));let p=null;for(const x of u){const y=`${x}/${c}`;try{const f=await fetch(y,s),g=f.headers.get("Content-Type")||"",b=/application\/json|text\/json|application\/javascript/.test(g.toLowerCase());if((f.ok||f.status===401||f.status===400||f.status===403)&&b)return f;if(f.ok&&!b){p=new Error(`Non-JSON response from ${y}`);continue}if(![404,500,502,503,504].includes(f.status))return f;p=new Error(`HTTP ${f.status} ${f.statusText} on ${y}`)}catch(f){p=f}}throw p||new Error("Unable to reach the API endpoint")}const zn=On?Fc:nd,q1=l=>{const s=l.split("/"),c=[];for(const d of s)if(!(!d||d===".")){if(d===".."){c.length>0&&c.pop();continue}c.push(d)}return"/"+c.join("/")},De=l=>{if(!l)return"";const s=l.toString().trim();if(/^https?:\/\//i.test(s))return s;const c=q1(s.startsWith("/")?s:`/${s}`),d=(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&window.location.port==="5173",u=window.location.origin;if(c.startsWith("/uploads/")||c.startsWith("/backend/uploads/")){const p=c.replace(/^\/backend/,"");return d?`${u}${p}`:`${zn}${p}`}return c.startsWith("/backend/")||c.startsWith("/api/")?d?`${u}${c}`:`${zn}${c}`:d?`${u}${c}`:`${zn}${c}`},Y1=({onProfileClick:l,onSearch:s,cartCount:c=0})=>{const[d,u]=h.useState(""),[p,x]=h.useState([]),[y,f]=h.useState(!1),[g,b]=h.useState(!1),[j,k]=h.useState(!1),[D,W]=h.useState(!1),[V,C]=h.useState(!1),[E,T]=h.useState(!1),[I,O]=h.useState([]),[z,re]=h.useState([]),[R,A]=h.useState([]),[Y,le]=h.useState(null),[je,Ne]=h.useState([]),K=Mt(),Se=()=>{Y&&(clearTimeout(Y),le(null))},xe=()=>{Se(),C(!0)},F=()=>{Se();const X=setTimeout(()=>{C(!1)},130);le(X)};ht.useEffect(()=>()=>{Se()},[]);const se=localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId"),me=localStorage.getItem("userName")||"User",ae=X=>X?X.startsWith("http")||X.startsWith("data:")?X:X.startsWith("/assets/")?X.replace("/assets/","/"):X.startsWith("/")?X:X.startsWith("uploads/")?De(X):`/${X}`:"/bulb-1.avif",J=X=>{const fe=X.slice(0,8);for(;fe.length<8;)fe.push(null);return fe},S=(X,fe)=>X?a.jsxs(Ve,{to:`/product/${X.seo_url||X.slug||X.id}`,className:"mega-product-card",onClick:()=>b(!1),children:[a.jsx("img",{src:ae(X.image),alt:X.name}),a.jsxs("div",{className:"mega-product-card-info",children:[a.jsx("div",{className:"mega-product-card-title",children:X.name}),a.jsxs("div",{className:"mega-product-card-price",children:["₹",X.price?.toFixed?X.price.toFixed(2):X.price]})]})]},X.id):a.jsxs("div",{className:"mega-product-card placeholder",children:[a.jsx("div",{className:"placeholder-image"}),a.jsx("div",{className:"placeholder-text"})]},`empty-${fe}`),L=()=>{localStorage.removeItem("userLoggedIn"),localStorage.removeItem("userId"),localStorage.removeItem("userName"),localStorage.removeItem("userEmail"),localStorage.removeItem("user"),k(!1),alert("✅ Logged out successfully!"),K("/login")},ee=X=>{X.preventDefault(),d.trim()&&(s(d),K(`/search?q=${d}`),u(""),b(!1))};ht.useEffect(()=>{const X=async()=>{try{const Te=await(await fetch(`${mt}/categories.php`)).json();Te.success&&O(Te.data||[])}catch(Z){console.error("Categories load failed",Z)}},fe=async()=>{try{const Te=await(await fetch(`${mt}/products.php?limit=1000`)).json();if(Te.success){const ue=Te.data||[];Ne(ue);const Je=(dt,Xt)=>dt?Array.isArray(dt)?dt.some(Ea=>String(Ea).toLowerCase().includes(Xt)):String(dt).toLowerCase().includes(Xt):!1,Lt=ue.filter(dt=>Je(dt.home_sections,"top")).slice(0,8),kt=ue.filter(dt=>Je(dt.home_sections,"featured")||Je(dt.home_sections,"lightning")).slice(0,8),Bt=Lt.length?Lt:ue.slice(0,8),bt=kt.length?kt:ue.filter(dt=>!Lt.includes(dt)).slice(0,8);re(Bt),A(bt.length?bt:ue.slice(0,8))}}catch(Z){console.error("Products load failed",Z)}};X(),fe()},[]),h.useEffect(()=>{if(d.trim().length>0){const X=je.filter(fe=>fe.name.toLowerCase().includes(d.toLowerCase())||fe.sku?.toLowerCase().includes(d.toLowerCase())).slice(0,8);x(X),f(!0)}else x([]),f(!1)},[d,je]);const de=X=>{K(`/product/${X.seo_url||X.slug||X.id}`),u(""),f(!1)};return a.jsxs("header",{style:{position:"sticky",top:0,zIndex:1e3,boxShadow:"0 2px 12px rgba(0,0,0,0.08)",backgroundColor:"#1f3a87"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"header-wrapper",children:[a.jsxs("div",{className:"header-top",children:[a.jsx(Ve,{to:"/",className:"logo-section",children:a.jsx("img",{src:A1,alt:"Electrifit Logo"})}),a.jsxs("form",{onSubmit:ee,className:"search-section",children:[a.jsxs("div",{className:"search-box",children:[a.jsx("input",{type:"text",placeholder:"What 4 keyword do u search",value:d,onChange:X=>u(X.target.value)}),a.jsx(y1,{size:18,className:"search-icon",onClick:ee})]}),y&&p.length>0&&a.jsx("div",{className:"search-dropdown",children:p.map(X=>a.jsxs("div",{className:"search-dropdown-item",onClick:()=>de(X),children:[a.jsx("img",{src:X.image?De(X.image):"/bulb-1.avif",alt:X.name,className:"search-dropdown-item-image"}),a.jsxs("div",{className:"search-dropdown-item-info",children:[a.jsx("div",{className:"search-dropdown-item-name",children:X.name}),a.jsxs("div",{className:"search-dropdown-item-price",children:["₹",parseFloat(X.price)?.toFixed(2)||"0.00"]})]})]},X.id))})]}),a.jsxs("div",{className:"actions-section",children:[a.jsx(Ve,{to:"/favorites",className:"action-btn",title:"Favorites",children:a.jsx(fg,{size:20})}),a.jsxs(Ve,{to:"/cart",className:"action-btn",title:"Shopping Cart",children:[a.jsx(bg,{size:20}),c>0&&a.jsx("div",{className:"cart-badge",children:c})]}),se?a.jsxs("div",{className:"user-menu-wrapper",children:[a.jsx("button",{className:"action-btn",title:"Account",onClick:()=>k(!j),children:a.jsx(Yc,{size:20})}),a.jsxs("div",{className:`user-dropdown-menu ${j?"open":""}`,children:[a.jsx("div",{className:"user-dropdown-header",children:a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[a.jsx("div",{className:"user-avatar",children:"👤"}),a.jsxs("div",{children:[a.jsx("div",{className:"user-name",children:me}),a.jsx("div",{className:"user-email",children:localStorage.getItem("userEmail")||"user@email.com"})]})]})}),a.jsxs("div",{className:"user-dropdown-links",children:[a.jsxs(Ve,{to:"/my-orders?tab=orders",onClick:()=>k(!1),children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}),a.jsx("path",{d:"M6 4h12"}),a.jsx("path",{d:"M6 20h12"})]}),"My Orders"]}),a.jsxs(Ve,{to:"/my-orders?tab=profile",onClick:()=>k(!1),children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),a.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),"Account Settings"]}),a.jsxs(Ve,{to:"/favorites",onClick:()=>k(!1),children:[a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),"My Wishlist"]}),a.jsxs("button",{className:"logout-btn",onClick:L,children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"lucide lucide-log-out",children:[a.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),a.jsx("polyline",{points:"16 17 21 12 16 7"}),a.jsx("line",{x1:"21",y1:"12",x2:"9",y2:"12"})]}),"Logout"]})]})]})]}):a.jsx("button",{className:"action-btn",onClick:l,title:"Account",children:a.jsx(Yc,{size:20})}),a.jsx("button",{className:"menu-toggle",onClick:()=>b(!g),children:g?a.jsx(yg,{size:20}):a.jsx(d1,{size:20})})]})]}),a.jsx("nav",{className:`nav-section ${g?"open":""}`,children:a.jsxs("div",{className:"nav-links",children:[a.jsx(Ve,{to:"/",onClick:()=>b(!1),children:"HOME"}),a.jsxs("div",{className:"nav-dropdown",onMouseEnter:xe,onMouseLeave:F,children:[a.jsxs("div",{className:"dropdown-toggle",children:["SHOP",a.jsx(jf,{size:14,className:"chevron-icon"})]}),V&&a.jsx("div",{className:"mega-menu",onMouseEnter:xe,onMouseLeave:F,children:a.jsxs("div",{className:"mega-menu-inner",children:[a.jsxs("div",{className:"mega-column",children:[a.jsx("div",{className:"mega-title",children:"Top Products"}),a.jsx("div",{className:"product-list",children:J(z).map((X,fe)=>S(X,fe))})]}),a.jsxs("div",{className:"mega-column",children:[a.jsx("div",{className:"mega-title",children:"Featured Products"}),a.jsx("div",{className:"product-list",children:J(R).map((X,fe)=>S(X,fe))})]}),a.jsxs("div",{className:"mega-column",children:[a.jsx("div",{className:"mega-title",children:"Quick Links"}),a.jsx(Ve,{to:"/shop",className:"mega-item",onClick:()=>b(!1),children:"All products"}),a.jsx(Ve,{to:"/categories",className:"mega-item",onClick:()=>b(!1),children:"All categories"}),a.jsx(Ve,{to:"/brands",className:"mega-item",onClick:()=>b(!1),children:"Brands"})]})]})})]}),a.jsxs("div",{className:"nav-dropdown",onMouseEnter:()=>{Se(),T(!0)},onMouseLeave:()=>{const X=setTimeout(()=>{T(!1)},130);le(X)},children:[a.jsxs("div",{className:"dropdown-toggle",children:["CATEGORIES",a.jsx(jf,{size:14,className:"chevron-icon"})]}),E&&a.jsx("div",{className:"mega-menu",onMouseEnter:()=>{Se(),T(!0)},onMouseLeave:()=>{const X=setTimeout(()=>{T(!1)},130);le(X)},children:a.jsxs("div",{className:"mega-column-full",children:[a.jsx("div",{className:"mega-title",children:"All Categories"}),I.length?a.jsx("div",{className:"categories-grid",children:I.map(X=>a.jsx(Ve,{to:`/categories/${X.slug}`,className:"category-card mega-category-card",onClick:()=>b(!1),style:{backgroundImage:`url(${ae(X.image_url)})`,backgroundSize:"cover",backgroundPosition:"center",backgroundRepeat:"no-repeat"},children:a.jsx("div",{className:"category-title",children:X.name})},X.id))}):a.jsx("div",{className:"mega-empty",children:"No categories"})]})})]}),a.jsxs("div",{className:"nav-dropdown",children:[a.jsxs("div",{className:"dropdown-toggle",children:["PAGES ",a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",className:"lucide lucide-chevron-down chevron-icon","aria-hidden":"true",children:a.jsx("path",{d:"m6 9 6 6 6-6"})})]}),a.jsxs("div",{className:"dropdown-menu-custom",children:[a.jsx(Ve,{to:"/about",onClick:()=>b(!1),children:"About Us"}),a.jsx(Ve,{to:"/faq",onClick:()=>b(!1),children:"FAQ"}),a.jsx(Ve,{to:"/terms",onClick:()=>b(!1),children:"Terms & Conditions"}),a.jsx(Ve,{to:"/privacy",onClick:()=>b(!1),children:"Privacy Policy"})]})]}),a.jsx(Ve,{to:"/contactus",onClick:()=>b(!1),children:"CONTACT US"})]})})]})]})},F1=()=>a.jsxs("footer",{className:"bg-dark text-white py-5",children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"container",children:[a.jsxs("div",{className:"row g-4 mb-4",children:[a.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[a.jsx("h5",{className:"footer-title",children:"ABOUT COMPANY"}),a.jsx("p",{className:"text-white small",children:"Premium electronics and accessories at the best prices. Your trusted source for quality products and exceptional customer service since 2020."}),a.jsxs("div",{style:{display:"flex",gap:"10px",marginTop:"15px"},children:[a.jsx("div",{className:"social-icon",children:a.jsx(Ix,{size:18})}),a.jsx("div",{className:"social-icon",children:a.jsx(z1,{size:18})}),a.jsx("div",{className:"social-icon",children:a.jsx(e1,{size:18})}),a.jsx("div",{className:"social-icon",children:a.jsx(a1,{size:18})})]})]}),a.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[a.jsx("h5",{className:"footer-title",children:"QUICK LINKS"}),a.jsxs("ul",{className:"list-unstyled",children:[a.jsx("li",{className:"mb-2",children:a.jsx(Ve,{to:"/about",className:"footer-link",children:"About Us"})}),a.jsx("li",{className:"mb-2",children:a.jsx(Ve,{to:"/shop",className:"footer-link",children:"Shop"})}),a.jsx("li",{className:"mb-2",children:a.jsx(Ve,{to:"/contactus",className:"footer-link",children:"Contact Us"})}),a.jsx("li",{className:"mb-2",children:a.jsx(Ve,{to:"/faq",className:"footer-link",children:"FAQ"})})]})]}),a.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[a.jsx("h5",{className:"footer-title",children:"POLICIES"}),a.jsxs("ul",{className:"list-unstyled",children:[a.jsx("li",{className:"mb-2",children:a.jsx(Ve,{to:"/terms",className:"footer-link",children:"Terms & Conditions"})}),a.jsx("li",{className:"mb-2",children:a.jsx(Ve,{to:"/privacy",className:"footer-link",children:"Privacy Policy"})}),a.jsx("li",{className:"mb-2",children:a.jsx("a",{href:"#",className:"footer-link",children:"Return Policy"})}),a.jsx("li",{className:"mb-2",children:a.jsx("a",{href:"#",className:"footer-link",children:"Shipping Info"})})]})]}),a.jsxs("div",{className:"col-12 col-sm-6 col-md-3",children:[a.jsx("h5",{className:"footer-title",children:"CONTACT US"}),a.jsxs("div",{className:"contact-item",children:[a.jsx(hg,{size:16}),a.jsx("span",{children:"1-800-ELECTRONICS"})]}),a.jsxs("div",{className:"contact-item",children:[a.jsx(rd,{size:16}),a.jsx("span",{children:"support@electronics.com"})]}),a.jsxs("div",{className:"contact-item",children:[a.jsx(s1,{size:16}),a.jsx("span",{children:"123 Tech Street, Innovation City"})]})]})]}),a.jsx("hr",{className:"divider my-4"}),a.jsxs("div",{style:{background:"linear-gradient(135deg, var(--primary), var(--secondary))",padding:"30px",borderRadius:"12px",marginBottom:"30px",textAlign:"center"},children:[a.jsx("h5",{style:{marginBottom:"15px"},children:"Subscribe to Our Newsletter"}),a.jsx("p",{style:{marginBottom:"20px",opacity:.9},children:"Get exclusive deals and updates delivered to your inbox"}),a.jsxs("div",{style:{display:"flex",gap:"10px",maxWidth:"400px",margin:"0 auto"},children:[a.jsx("input",{type:"email",placeholder:"Enter your email",style:{flex:1,padding:"10px 15px",border:"none",borderRadius:"6px",outline:"none"}}),a.jsx("button",{style:{padding:"10px 20px",backgroundColor:"white",color:"var(--primary)",border:"none",borderRadius:"6px",fontWeight:"600",cursor:"pointer",transition:"all 0.3s ease"},onMouseEnter:l=>l.target.style.transform="scale(1.05)",onMouseLeave:l=>l.target.style.transform="scale(1)",children:"Subscribe"})]})]}),a.jsxs("div",{className:"row align-items-center",children:[a.jsx("div",{className:"col-md-6",children:a.jsx("p",{className:"text-white small mb-0",children:"© 2026 Electronics Store. All Rights Reserved | Made with care by Your Team"})}),a.jsx("div",{className:"col-md-6 text-md-end",children:a.jsx("p",{className:"text-white small mb-0",children:"Secure Shopping | Free Shipping Over $50 | 30-Day Returns"})})]})]})]}),P1=()=>{const[l,s]=h.useState(0),[c,d]=h.useState([]),[u,p]=h.useState(!0);h.useEffect(()=>{x()},[]);const x=async()=>{p(!0);try{console.log("Fetching sliders from:",`${he}/sliders.php`);const j=await(await fetch(`${he}/sliders.php`)).json();if(console.log("Slider response:",j),j.success&&j.data&&j.data.length>0){const k=j.data.filter(D=>D.image||D.video);d(k)}}catch(b){console.error("❌ Error fetching sliders:",b)}finally{p(!1)}};h.useEffect(()=>{if(c.length>0){const b=setInterval(()=>{s(j=>(j+1)%c.length)},5e3);return()=>clearInterval(b)}},[c.length]);const y=b=>{s(b)},f=()=>{s(b=>(b+1)%c.length)},g=()=>{s(b=>(b-1+c.length)%c.length)};return u?a.jsx("div",{style:{height:"70vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f8f9fa"},children:a.jsx("div",{className:"spinner-border text-primary",role:"status",children:a.jsx("span",{className:"visually-hidden",children:"Loading..."})})}):c.length===0?a.jsx("div",{style:{height:"70vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f8f9fa"},children:a.jsxs("div",{className:"text-center",children:[a.jsx("h3",{className:"text-muted",children:"No banner images available"}),a.jsx("p",{className:"text-muted",children:"Please add slider banners from the admin panel."})]})}):a.jsxs("div",{children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"fullscreen-slider",children:[c.map((b,j)=>a.jsx("div",{className:`slide-fullscreen ${j===l?"active":""}`,children:a.jsx("a",{href:b.button_link||"#",target:"_blank",rel:"noopener noreferrer",style:{width:"100%",height:"100%",display:"block"},onClick:k=>{b.button_link||k.preventDefault()},children:b.video?a.jsx("video",{src:De(b.video),autoPlay:!0,muted:!0,loop:!0,playsInline:!0,style:{width:"100%",height:"100%",objectFit:"cover"},onError:k=>{console.error("Video load failed",k)}}):a.jsx("img",{src:De(b.image),alt:`Banner ${j+1}`,onError:k=>{k.target.src="https://via.placeholder.com/1920x600?text=Banner+Image"},style:{width:"100%",height:"100%",objectFit:"cover"}})})},b.id)),c.length>1&&a.jsxs(a.Fragment,{children:[a.jsx("button",{className:"slider-btn-fullscreen slider-prev-fullscreen",onClick:g,children:a.jsx(dg,{size:24})}),a.jsx("button",{className:"slider-btn-fullscreen slider-next-fullscreen",onClick:f,children:a.jsx(ug,{size:24})}),a.jsx("div",{className:"slider-nav-fullscreen",children:c.map((b,j)=>a.jsx("div",{className:`slider-dot-fullscreen ${j===l?"active":""}`,onClick:()=>y(j)},j))})]})]})]})},ma=({children:l,style:s={},className:c=""})=>a.jsx("div",{className:c,style:{maxWidth:"1150px",margin:"0 auto",padding:"0 20px",width:"100%",...s},children:l}),$1=({brands:l=[],minItems:s=6})=>{const[d,u]=h.useState(0),[p,x]=h.useState([]);h.useEffect(()=>{if(l&&l.length>0){let j=Array.from(new Map(l.map(k=>[k.id,k])).values()).map(k=>({...k,logo:k.logo||k.image||"",name:k.name||"Brand"}));if(j.length<s){const k=Math.ceil(s/j.length);j=Array.from({length:k}).flatMap(()=>j)}j=j.slice(0,Math.max(s,j.length)),x(j);return}const g=JSON.parse(localStorage.getItem("brands")||"null");if(g&&Array.isArray(g)&&g.length>0){const b=Array.from(new Map(g.map(j=>[j.name,j])).values());x(b)}else x([{id:1,name:"Havells",logo:"https://via.placeholder.com/300x120?text=Havells"},{id:2,name:"Philips",logo:"https://via.placeholder.com/300x120?text=Philips"},{id:3,name:"Bajaj",logo:"https://via.placeholder.com/300x120?text=Bajaj"}])},[l,s]),h.useEffect(()=>{!p||p.length===0||(d<0&&u(0),d>p.length-6&&u(Math.max(0,p.length-6)))},[d,p]);const y=()=>{u(g=>Math.max(0,g-1))},f=()=>{u(g=>Math.min(p.length-6,g+1))};return a.jsxs("div",{style:{width:"100%",overflow:"hidden",position:"relative"},children:[a.jsx("style",{children:`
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
      `}),a.jsx("button",{className:"arrow arrow-left",onClick:y,disabled:d===0,children:"‹"}),a.jsx("button",{className:"arrow arrow-right",onClick:f,disabled:d>=p.length-6,children:"›"}),a.jsx("div",{className:"track-container",children:a.jsx("div",{className:"track",style:{transform:`translateX(-${d*100/6}%)`},children:p.map((g,b)=>{const j=g.slug||(g.name?g.name.toLowerCase().replace(/\s+/g,"-"):"");return a.jsx("div",{className:"brand-card",children:a.jsx(Ve,{to:`/brands/${j}`,style:{textDecoration:"none",color:"inherit"},children:a.jsxs("div",{className:"brand-inner",children:[g.logo?a.jsx("img",{src:g.logo,alt:g.name,onError:k=>{k.target.src="https://via.placeholder.com/160x90?text=No+Logo"}}):a.jsx("div",{className:"brand-empty",children:g.name}),a.jsx("div",{className:"brand-name",children:g.name})]})})},`${g.id}-${b}`)})})})]})},G1=({onAddToCart:l})=>{const s=h.useRef(null),[c,d]=h.useState([]),[u,p]=h.useState([]),[x,y]=h.useState([]),[f,g]=h.useState([]),[b,j]=h.useState([]),[k,D]=h.useState(null),[W,V]=h.useState(null),[C,E]=h.useState(!0);h.useEffect(()=>{T()},[]);const T=async()=>{E(!0);try{console.log("API_URL:",mt);try{const z=await fetch(`${mt}/sliders.php`);if(!z.ok)throw new Error(`HTTP ${z.status}`);const re=await z.json();re.success&&d(re.data)}catch(z){console.error("❌ Sliders fetch error:",z.message)}try{const z=await fetch(`${mt}/categories.php`);if(!z.ok)throw new Error(`HTTP ${z.status}`);const re=await z.json();re.success&&p(re.data)}catch(z){console.error("❌ Categories fetch error:",z.message)}try{const z=await fetch(`${mt}/brands.php`);if(!z.ok)throw new Error(`HTTP ${z.status}`);const re=await z.json();re.success&&j(re.data||[])}catch(z){console.error("❌ Brands fetch error:",z.message)}try{const z=await fetch(`${mt}/Banners.php?active=1&type=custom`);if(!z.ok)throw new Error(`HTTP ${z.status}`);const re=await z.json();re.success&&re.data&&re.data.length>0&&D(re.data[0])}catch(z){console.error("❌ Promo hero banner fetch error:",z.message)}try{const z=await fetch(`${mt}/Banners.php?active=1&type=featured`);if(!z.ok)throw new Error(`HTTP ${z.status}`);const re=await z.json();re.success&&re.data&&re.data.length>0&&V(re.data[0])}catch(z){console.error("❌ Featured section banner fetch error:",z.message)}try{const z=`${mt}/products.php?limit=100`,re=await fetch(z);if(!re.ok)throw new Error(`HTTP ${re.status}`);const R=await re.json();if(R.success&&R.data){const A=R.data.map(Y=>{try{Y.home_sections=Y.home_sections?typeof Y.home_sections=="string"?JSON.parse(Y.home_sections):Y.home_sections:[]}catch{Y.home_sections=[]}return Y});y(A.filter(Y=>(Y.home_sections||[]).includes("lightning_deals")).slice(0,8)),g(A.filter(Y=>(Y.home_sections||[]).includes("featured")).slice(0,8))}}catch(z){console.error("❌ Products fetch error for homepage sections:",z.message)}}catch(z){console.error("❌ Error fetching home data:",z)}finally{E(!1)}},I=[{id:1,name:"Rajesh Kumar",rating:5,text:"Excellent quality products and fast delivery. Highly recommended!",location:"Mumbai"},{id:2,name:"Priya Singh",rating:5,text:"Best electrical supplies store. Great customer service and competitive prices.",location:"Delhi"},{id:3,name:"Amit Patel",rating:4.5,text:"Good variety of products. Will definitely order again.",location:"Bangalore"},{id:4,name:"Sneha Desai",rating:5,text:"Very satisfied with the purchase. Products are original and durable.",location:"Pune"}],O=z=>{s.current&&s.current.scrollBy({left:z*240,behavior:"smooth"})};return C?a.jsx("div",{style:{minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center"},children:a.jsx("div",{className:"spinner-border text-primary",role:"status",children:a.jsx("span",{className:"visually-hidden",children:"Loading..."})})}):a.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"#ffffff"},children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"hero-slider",children:a.jsx(P1,{})}),a.jsx("div",{style:{marginTop:"45px",marginBottom:"45px",backgroundColor:"#ffffff"},children:a.jsxs(ma,{children:[a.jsx("div",{className:"section-title",children:"🛍️ Shop by Category"}),a.jsxs("div",{className:"category-scroll-wrapper",children:[a.jsx("button",{className:"category-arrow left",onClick:()=>O(-1),"aria-label":"Previous",children:a.jsx(dg,{size:22})}),a.jsx("div",{className:"category-grid",ref:s,children:u.map(z=>{const re=z.slug||(z.name||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");return a.jsx(Ve,{to:`/categories/${encodeURIComponent(re)}`,style:{textDecoration:"none"},children:a.jsxs("div",{className:"category-card",style:{background:z.color||"linear-gradient(135deg, #1f3a87, #0ba0cd)"},children:[z.image_url&&a.jsx("img",{src:De(z.image_url),alt:z.name,className:"category-image"}),a.jsx("span",{className:"category-name",children:z.name})]})},z.id)})}),a.jsx("button",{className:"category-arrow right",onClick:()=>O(1),"aria-label":"Next",children:a.jsx(ug,{size:22})})]})]})}),a.jsxs(ma,{style:{marginBottom:"45px",marginTop:"45px"},children:[a.jsx("div",{className:"section-title",children:"🏢 Top Brands"}),a.jsx($1,{brands:(b||[]).map(z=>({...z,logo:De(z.logo||z.image||"")})),minItems:6})]}),a.jsx(ma,{style:{marginBottom:"45px",marginTop:"45px"},children:a.jsxs("div",{className:"lightning-deals",children:[a.jsx("div",{className:"section-title",children:"⚡ Lightning Deals"}),a.jsx("div",{className:"row g-3",children:x&&x.length>0?x.map((z,re)=>{const R=z.seo_url||z.slug||z.id,A=z.old_price||z.compare_price,Y=z.discount_percentage>0?z.discount_percentage:A&&z.price?Math.round((parseFloat(A)-parseFloat(z.price))/parseFloat(A)*100):0;return a.jsx("div",{className:"col-12 col-md-3",children:a.jsx(Ve,{to:`/product/${R}`,style:{textDecoration:"none"},children:a.jsxs("div",{className:"deal-card",style:{animationDelay:`${re*.08}s`},children:[a.jsx("img",{src:De(z.image)||"https://via.placeholder.com/300",alt:z.name,className:"deal-image"}),Y>0&&a.jsxs("div",{className:"deal-discount-badge",children:[a.jsxs("div",{className:"discount-percent",children:[Y,"%"]}),a.jsx("div",{className:"discount-label",children:"OFF"})]}),a.jsxs("div",{className:"deal-content",children:[a.jsx("span",{className:"deal-name",children:z.name}),a.jsx("div",{className:"d-flex align-items-center gap-2",children:A&&a.jsxs("span",{className:"deal-old-price",children:["₹",parseFloat(A).toFixed(2)]})}),a.jsxs("div",{className:"deal-price",children:["₹",parseFloat(z.price).toFixed(2)]}),a.jsxs("div",{className:"deal-rating",children:[z.rating||4.5," ★ (",z.reviews_count||0," reviews)"]}),a.jsx("button",{className:"deal-btn",onClick:le=>{le.preventDefault(),le.stopPropagation();const je=z.seo_url||z.slug||z.id;window.location.href=`/product/${je}`},children:"🛒 Buy Now"})]})]})})},z.id)}):a.jsx("div",{className:"col-12",children:a.jsx("p",{style:{textAlign:"center",color:"#999",padding:"40px 20px"},children:"No lightning deals available"})})})]})}),k&&k.image&&a.jsx(ma,{style:{marginBottom:"45px",marginTop:"0"},children:a.jsx("a",{className:"home-hero-banner",href:k.button_link||"/",target:"_blank",rel:"noopener noreferrer",title:k.title||"Promotional Banner",style:{display:"block",textDecoration:"none"},children:a.jsx("img",{src:De(k.image),alt:k.title||"Promotional Banner",style:{width:"100%",borderRadius:"16px",objectFit:"cover",maxHeight:"420px"}})})}),W&&W.image?a.jsx(ma,{style:{marginBottom:"35px",marginTop:"15px"},children:a.jsx("a",{className:"home-hero-banner",href:W.button_link||"/",target:"_blank",rel:"noopener noreferrer",title:W.title||"Featured Products Banner",style:{display:"block",textDecoration:"none"},children:a.jsx("img",{src:De(W.image),alt:W.title||"Featured Products Banner",style:{width:"100%",borderRadius:"16px",objectFit:"cover",maxHeight:"420px"}})})}):a.jsx(ma,{style:{marginBottom:"35px",marginTop:"15px"},children:a.jsxs("div",{style:{width:"100%",borderRadius:"16px",border:"2px dashed #94a3b8",background:"#f8fafc",color:"#334155",textAlign:"center",padding:"35px 20px"},children:[a.jsx("p",{style:{margin:"0 0 8px 0",fontSize:"1rem",fontWeight:600},children:"📢 Featured Products banner not set"}),a.jsx("p",{style:{margin:0,color:"#64748b"},children:"Add a “featured” banner in Admin (Frontend Editor → Banners, set type “featured”) to show a full-width image here."})]})}),a.jsxs(ma,{style:{marginBottom:"45px",marginTop:"0"},children:[a.jsx("div",{className:"section-title",children:"⭐ Featured Products"}),a.jsx("div",{className:"row g-3",children:f&&f.length>0?f.map((z,re)=>a.jsx("div",{className:"col-12 col-md-3",children:a.jsx(Ve,{to:`/product/${z.seo_url||z.slug||z.id}`,style:{textDecoration:"none"},children:a.jsxs("div",{className:"product-card",style:{animationDelay:`${re*.08}s`},children:[a.jsx("span",{className:"product-badge",children:"Featured"}),a.jsx("img",{src:De(z.image)||"https://via.placeholder.com/300",alt:z.name,className:"product-image"}),a.jsxs("div",{className:"product-info",children:[a.jsx("span",{className:"product-name",children:z.name}),a.jsxs("div",{className:"d-flex align-items-center gap-2",style:{marginBottom:"8px"},children:[(z.old_price||z.compare_price)&&a.jsxs("span",{className:"deal-old-price",children:["₹",parseFloat(z.old_price||z.compare_price).toFixed(2)]}),z.discount_percentage>0&&a.jsxs("span",{className:"deal-discount",children:[z.discount_percentage,"% OFF"]})]}),a.jsxs("div",{className:"product-rating",children:[z.rating||4.5," ★"]}),a.jsxs("div",{className:"product-price",children:["₹",parseFloat(z.price).toFixed(2)]}),a.jsx("button",{className:"product-btn",onClick:R=>{R.preventDefault(),R.stopPropagation(),l(z)},children:"Add to Cart"})]})]})})},z.id)):a.jsx("div",{className:"col-12",children:a.jsx("p",{style:{textAlign:"center",color:"#999",padding:"40px 20px"},children:"No featured products available"})})})]}),a.jsx(ma,{style:{marginBottom:"45px",marginTop:"45px"},children:a.jsx("div",{className:"exclusive-offers-section",children:a.jsxs("div",{className:"offers-content",children:[a.jsx("div",{className:"section-title",children:"🎉 Exclusive Offers Just For You"}),a.jsx("p",{className:"offers-subtitle",children:"Limited time deals on premium electronics and accessories"}),a.jsxs("div",{className:"offers-grid",children:[a.jsxs("div",{className:"offer-card",children:[a.jsx("div",{className:"offer-badge",children:"30% OFF"}),a.jsx("div",{className:"offer-title",children:"Smart Lighting"}),a.jsx("p",{className:"offer-desc",children:"Energy-efficient bulbs"}),a.jsx("button",{className:"offer-btn",children:"Shop Now"})]}),a.jsxs("div",{className:"offer-card",children:[a.jsx("div",{className:"offer-badge",children:"25% OFF"}),a.jsx("div",{className:"offer-title",children:"Power Solutions"}),a.jsx("p",{className:"offer-desc",children:"Extension boards & strips"}),a.jsx("button",{className:"offer-btn",children:"Shop Now"})]}),a.jsxs("div",{className:"offer-card",children:[a.jsx("div",{className:"offer-badge",children:"20% OFF"}),a.jsx("div",{className:"offer-title",children:"Premium Wiring"}),a.jsx("p",{className:"offer-desc",children:"High-quality cables"}),a.jsx("button",{className:"offer-btn",children:"Shop Now"})]})]})]})})}),a.jsx(ma,{style:{marginBottom:"40px",marginTop:"60px"},children:a.jsxs("div",{className:"features-section",children:[a.jsxs("div",{className:"feature-card",children:[a.jsx("div",{className:"feature-icon",children:a.jsx(k1,{size:40,strokeWidth:1.5})}),a.jsx("h3",{className:"feature-title",children:"Fast Delivery"}),a.jsx("p",{className:"feature-text",children:"Quick and reliable shipping to your doorstep"})]}),a.jsxs("div",{className:"feature-card",children:[a.jsx("div",{className:"feature-icon",children:a.jsx(Gx,{size:40,strokeWidth:1.5})}),a.jsx("h3",{className:"feature-title",children:"Secure Payment"}),a.jsx("p",{className:"feature-text",children:"Safe and encrypted payment options"})]}),a.jsxs("div",{className:"feature-card",children:[a.jsx("div",{className:"feature-icon",children:a.jsx(b1,{size:40,strokeWidth:1.5})}),a.jsx("h3",{className:"feature-title",children:"Easy Returns"}),a.jsx("p",{className:"feature-text",children:"Hassle-free returns within 30 days"})]}),a.jsxs("div",{className:"feature-card",children:[a.jsx("div",{className:"feature-icon",children:a.jsx(Jx,{size:40,strokeWidth:1.5})}),a.jsx("h3",{className:"feature-title",children:"24/7 Support"}),a.jsx("p",{className:"feature-text",children:"Expert customer support available anytime"})]})]})}),a.jsx(ma,{style:{marginBottom:"60px",marginTop:"60px"},children:a.jsxs("div",{className:"testimonials-section",children:[a.jsx("div",{className:"section-title",children:"💬 Customer Testimonials"}),a.jsx("div",{className:"testimonials-grid",children:I.map(z=>a.jsxs("div",{className:"testimonial-card",children:[a.jsx("div",{className:"testimonial-rating",children:"★".repeat(Math.floor(z.rating))}),a.jsxs("p",{className:"testimonial-text",children:['"',z.text,'"']}),a.jsx("div",{className:"testimonial-author",children:z.name}),a.jsxs("div",{className:"testimonial-location",children:["📍 ",z.location]})]},z.id))})]})})]})};var Ec={exports:{}},Tc,Sf;function X1(){if(Sf)return Tc;Sf=1;var l="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";return Tc=l,Tc}var _c,Nf;function V1(){if(Nf)return _c;Nf=1;var l=X1();function s(){}function c(){}return c.resetWarningCache=s,_c=function(){function d(x,y,f,g,b,j){if(j!==l){var k=new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw k.name="Invariant Violation",k}}d.isRequired=d;function u(){return d}var p={array:d,bigint:d,bool:d,func:d,number:d,object:d,string:d,symbol:d,any:d,arrayOf:u,element:d,elementType:d,instanceOf:u,node:d,objectOf:u,oneOf:u,oneOfType:u,shape:u,exact:u,checkPropTypes:c,resetWarningCache:s};return p.PropTypes=p,p},_c}var kf;function Q1(){return kf||(kf=1,Ec.exports=V1()()),Ec.exports}var I1=Q1();const Ge=Oi(I1);var Ac,Cf;function W1(){if(Cf)return Ac;Cf=1;function l(y){return y&&typeof y=="object"&&"default"in y?y.default:y}var s=to(),c=l(s);function d(y,f,g){return f in y?Object.defineProperty(y,f,{value:g,enumerable:!0,configurable:!0,writable:!0}):y[f]=g,y}function u(y,f){y.prototype=Object.create(f.prototype),y.prototype.constructor=y,y.__proto__=f}var p=!!(typeof window<"u"&&window.document&&window.document.createElement);function x(y,f,g){if(typeof y!="function")throw new Error("Expected reducePropsToState to be a function.");if(typeof f!="function")throw new Error("Expected handleStateChangeOnClient to be a function.");if(typeof g<"u"&&typeof g!="function")throw new Error("Expected mapStateOnServer to either be undefined or a function.");function b(j){return j.displayName||j.name||"Component"}return function(k){if(typeof k!="function")throw new Error("Expected WrappedComponent to be a React component.");var D=[],W;function V(){W=y(D.map(function(E){return E.props})),C.canUseDOM?f(W):g&&(W=g(W))}var C=(function(E){u(T,E);function T(){return E.apply(this,arguments)||this}T.peek=function(){return W},T.rewind=function(){if(T.canUseDOM)throw new Error("You may only call rewind() on the server. Call peek() to read the current state.");var z=W;return W=void 0,D=[],z};var I=T.prototype;return I.UNSAFE_componentWillMount=function(){D.push(this),V()},I.componentDidUpdate=function(){V()},I.componentWillUnmount=function(){var z=D.indexOf(this);D.splice(z,1),V()},I.render=function(){return c.createElement(k,this.props)},T})(s.PureComponent);return d(C,"displayName","SideEffect("+b(k)+")"),d(C,"canUseDOM",p),C}}return Ac=x,Ac}var J1=W1();const Z1=Oi(J1);var Rc,zf;function K1(){if(zf)return Rc;zf=1;var l=typeof Element<"u",s=typeof Map=="function",c=typeof Set=="function",d=typeof ArrayBuffer=="function"&&!!ArrayBuffer.isView;function u(p,x){if(p===x)return!0;if(p&&x&&typeof p=="object"&&typeof x=="object"){if(p.constructor!==x.constructor)return!1;var y,f,g;if(Array.isArray(p)){if(y=p.length,y!=x.length)return!1;for(f=y;f--!==0;)if(!u(p[f],x[f]))return!1;return!0}var b;if(s&&p instanceof Map&&x instanceof Map){if(p.size!==x.size)return!1;for(b=p.entries();!(f=b.next()).done;)if(!x.has(f.value[0]))return!1;for(b=p.entries();!(f=b.next()).done;)if(!u(f.value[1],x.get(f.value[0])))return!1;return!0}if(c&&p instanceof Set&&x instanceof Set){if(p.size!==x.size)return!1;for(b=p.entries();!(f=b.next()).done;)if(!x.has(f.value[0]))return!1;return!0}if(d&&ArrayBuffer.isView(p)&&ArrayBuffer.isView(x)){if(y=p.length,y!=x.length)return!1;for(f=y;f--!==0;)if(p[f]!==x[f])return!1;return!0}if(p.constructor===RegExp)return p.source===x.source&&p.flags===x.flags;if(p.valueOf!==Object.prototype.valueOf&&typeof p.valueOf=="function"&&typeof x.valueOf=="function")return p.valueOf()===x.valueOf();if(p.toString!==Object.prototype.toString&&typeof p.toString=="function"&&typeof x.toString=="function")return p.toString()===x.toString();if(g=Object.keys(p),y=g.length,y!==Object.keys(x).length)return!1;for(f=y;f--!==0;)if(!Object.prototype.hasOwnProperty.call(x,g[f]))return!1;if(l&&p instanceof Element)return!1;for(f=y;f--!==0;)if(!((g[f]==="_owner"||g[f]==="__v"||g[f]==="__o")&&p.$$typeof)&&!u(p[g[f]],x[g[f]]))return!1;return!0}return p!==p&&x!==x}return Rc=function(x,y){try{return u(x,y)}catch(f){if((f.message||"").match(/stack|recursion/i))return console.warn("react-fast-compare cannot handle circular refs"),!1;throw f}},Rc}var ey=K1();const ty=Oi(ey);var Oc,Ef;function ay(){if(Ef)return Oc;Ef=1;var l=Object.getOwnPropertySymbols,s=Object.prototype.hasOwnProperty,c=Object.prototype.propertyIsEnumerable;function d(p){if(p==null)throw new TypeError("Object.assign cannot be called with null or undefined");return Object(p)}function u(){try{if(!Object.assign)return!1;var p=new String("abc");if(p[5]="de",Object.getOwnPropertyNames(p)[0]==="5")return!1;for(var x={},y=0;y<10;y++)x["_"+String.fromCharCode(y)]=y;var f=Object.getOwnPropertyNames(x).map(function(b){return x[b]});if(f.join("")!=="0123456789")return!1;var g={};return"abcdefghijklmnopqrst".split("").forEach(function(b){g[b]=b}),Object.keys(Object.assign({},g)).join("")==="abcdefghijklmnopqrst"}catch{return!1}}return Oc=u()?Object.assign:function(p,x){for(var y,f=d(p),g,b=1;b<arguments.length;b++){y=Object(arguments[b]);for(var j in y)s.call(y,j)&&(f[j]=y[j]);if(l){g=l(y);for(var k=0;k<g.length;k++)c.call(y,g[k])&&(f[g[k]]=y[g[k]])}}return f},Oc}var ry=ay();const ny=Oi(ry);var qr={BODY:"bodyAttributes",HTML:"htmlAttributes",TITLE:"titleAttributes"},Oe={BASE:"base",BODY:"body",HEAD:"head",HTML:"html",LINK:"link",META:"meta",NOSCRIPT:"noscript",SCRIPT:"script",STYLE:"style",TITLE:"title"};Object.keys(Oe).map(function(l){return Oe[l]});var st={CHARSET:"charset",CSS_TEXT:"cssText",HREF:"href",HTTPEQUIV:"http-equiv",INNER_HTML:"innerHTML",ITEM_PROP:"itemprop",NAME:"name",PROPERTY:"property",REL:"rel",SRC:"src",TARGET:"target"},Zl={accesskey:"accessKey",charset:"charSet",class:"className",contenteditable:"contentEditable",contextmenu:"contextMenu","http-equiv":"httpEquiv",itemprop:"itemProp",tabindex:"tabIndex"},Ri={DEFAULT_TITLE:"defaultTitle",DEFER:"defer",ENCODE_SPECIAL_CHARACTERS:"encodeSpecialCharacters",ON_CHANGE_CLIENT_STATE:"onChangeClientState",TITLE_TEMPLATE:"titleTemplate"},iy=Object.keys(Zl).reduce(function(l,s){return l[Zl[s]]=s,l},{}),ly=[Oe.NOSCRIPT,Oe.SCRIPT,Oe.STYLE],va="data-react-helmet",oy=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(l){return typeof l}:function(l){return l&&typeof Symbol=="function"&&l.constructor===Symbol&&l!==Symbol.prototype?"symbol":typeof l},sy=function(l,s){if(!(l instanceof s))throw new TypeError("Cannot call a class as a function")},cy=(function(){function l(s,c){for(var d=0;d<c.length;d++){var u=c[d];u.enumerable=u.enumerable||!1,u.configurable=!0,"value"in u&&(u.writable=!0),Object.defineProperty(s,u.key,u)}}return function(s,c,d){return c&&l(s.prototype,c),d&&l(s,d),s}})(),Gt=Object.assign||function(l){for(var s=1;s<arguments.length;s++){var c=arguments[s];for(var d in c)Object.prototype.hasOwnProperty.call(c,d)&&(l[d]=c[d])}return l},dy=function(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Super expression must either be null or a function, not "+typeof s);l.prototype=Object.create(s&&s.prototype,{constructor:{value:l,enumerable:!1,writable:!0,configurable:!0}}),s&&(Object.setPrototypeOf?Object.setPrototypeOf(l,s):l.__proto__=s)},Tf=function(l,s){var c={};for(var d in l)s.indexOf(d)>=0||Object.prototype.hasOwnProperty.call(l,d)&&(c[d]=l[d]);return c},uy=function(l,s){if(!l)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s&&(typeof s=="object"||typeof s=="function")?s:l},Pc=function(s){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return c===!1?String(s):String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;")},py=function(s){var c=En(s,Oe.TITLE),d=En(s,Ri.TITLE_TEMPLATE);if(d&&c)return d.replace(/%s/g,function(){return Array.isArray(c)?c.join(""):c});var u=En(s,Ri.DEFAULT_TITLE);return c||u||void 0},my=function(s){return En(s,Ri.ON_CHANGE_CLIENT_STATE)||function(){}},Mc=function(s,c){return c.filter(function(d){return typeof d[s]<"u"}).map(function(d){return d[s]}).reduce(function(d,u){return Gt({},d,u)},{})},fy=function(s,c){return c.filter(function(d){return typeof d[Oe.BASE]<"u"}).map(function(d){return d[Oe.BASE]}).reverse().reduce(function(d,u){if(!d.length)for(var p=Object.keys(u),x=0;x<p.length;x++){var y=p[x],f=y.toLowerCase();if(s.indexOf(f)!==-1&&u[f])return d.concat(u)}return d},[])},Ei=function(s,c,d){var u={};return d.filter(function(p){return Array.isArray(p[s])?!0:(typeof p[s]<"u"&&xy("Helmet: "+s+' should be of type "Array". Instead found type "'+oy(p[s])+'"'),!1)}).map(function(p){return p[s]}).reverse().reduce(function(p,x){var y={};x.filter(function(k){for(var D=void 0,W=Object.keys(k),V=0;V<W.length;V++){var C=W[V],E=C.toLowerCase();c.indexOf(E)!==-1&&!(D===st.REL&&k[D].toLowerCase()==="canonical")&&!(E===st.REL&&k[E].toLowerCase()==="stylesheet")&&(D=E),c.indexOf(C)!==-1&&(C===st.INNER_HTML||C===st.CSS_TEXT||C===st.ITEM_PROP)&&(D=C)}if(!D||!k[D])return!1;var T=k[D].toLowerCase();return u[D]||(u[D]={}),y[D]||(y[D]={}),u[D][T]?!1:(y[D][T]=!0,!0)}).reverse().forEach(function(k){return p.push(k)});for(var f=Object.keys(y),g=0;g<f.length;g++){var b=f[g],j=ny({},u[b],y[b]);u[b]=j}return p},[]).reverse()},En=function(s,c){for(var d=s.length-1;d>=0;d--){var u=s[d];if(u.hasOwnProperty(c))return u[c]}return null},gy=function(s){return{baseTag:fy([st.HREF,st.TARGET],s),bodyAttributes:Mc(qr.BODY,s),defer:En(s,Ri.DEFER),encode:En(s,Ri.ENCODE_SPECIAL_CHARACTERS),htmlAttributes:Mc(qr.HTML,s),linkTags:Ei(Oe.LINK,[st.REL,st.HREF],s),metaTags:Ei(Oe.META,[st.NAME,st.CHARSET,st.HTTPEQUIV,st.PROPERTY,st.ITEM_PROP],s),noscriptTags:Ei(Oe.NOSCRIPT,[st.INNER_HTML],s),onChangeClientState:my(s),scriptTags:Ei(Oe.SCRIPT,[st.SRC,st.INNER_HTML],s),styleTags:Ei(Oe.STYLE,[st.CSS_TEXT],s),title:py(s),titleAttributes:Mc(qr.TITLE,s)}},$c=(function(){var l=Date.now();return function(s){var c=Date.now();c-l>16?(l=c,s(c)):setTimeout(function(){$c(s)},0)}})(),_f=function(s){return clearTimeout(s)},hy=typeof window<"u"?window.requestAnimationFrame&&window.requestAnimationFrame.bind(window)||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame||$c:global.requestAnimationFrame||$c,by=typeof window<"u"?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame||_f:global.cancelAnimationFrame||_f,xy=function(s){return console&&typeof console.warn=="function"&&console.warn(s)},Ti=null,yy=function(s){Ti&&by(Ti),s.defer?Ti=hy(function(){Af(s,function(){Ti=null})}):(Af(s),Ti=null)},Af=function(s,c){var d=s.baseTag,u=s.bodyAttributes,p=s.htmlAttributes,x=s.linkTags,y=s.metaTags,f=s.noscriptTags,g=s.onChangeClientState,b=s.scriptTags,j=s.styleTags,k=s.title,D=s.titleAttributes;Gc(Oe.BODY,u),Gc(Oe.HTML,p),vy(k,D);var W={baseTag:Cn(Oe.BASE,d),linkTags:Cn(Oe.LINK,x),metaTags:Cn(Oe.META,y),noscriptTags:Cn(Oe.NOSCRIPT,f),scriptTags:Cn(Oe.SCRIPT,b),styleTags:Cn(Oe.STYLE,j)},V={},C={};Object.keys(W).forEach(function(E){var T=W[E],I=T.newTags,O=T.oldTags;I.length&&(V[E]=I),O.length&&(C[E]=W[E].oldTags)}),c&&c(),g(s,V,C)},Ng=function(s){return Array.isArray(s)?s.join(""):s},vy=function(s,c){typeof s<"u"&&document.title!==s&&(document.title=Ng(s)),Gc(Oe.TITLE,c)},Gc=function(s,c){var d=document.getElementsByTagName(s)[0];if(d){for(var u=d.getAttribute(va),p=u?u.split(","):[],x=[].concat(p),y=Object.keys(c),f=0;f<y.length;f++){var g=y[f],b=c[g]||"";d.getAttribute(g)!==b&&d.setAttribute(g,b),p.indexOf(g)===-1&&p.push(g);var j=x.indexOf(g);j!==-1&&x.splice(j,1)}for(var k=x.length-1;k>=0;k--)d.removeAttribute(x[k]);p.length===x.length?d.removeAttribute(va):d.getAttribute(va)!==y.join(",")&&d.setAttribute(va,y.join(","))}},Cn=function(s,c){var d=document.head||document.querySelector(Oe.HEAD),u=d.querySelectorAll(s+"["+va+"]"),p=Array.prototype.slice.call(u),x=[],y=void 0;return c&&c.length&&c.forEach(function(f){var g=document.createElement(s);for(var b in f)if(f.hasOwnProperty(b))if(b===st.INNER_HTML)g.innerHTML=f.innerHTML;else if(b===st.CSS_TEXT)g.styleSheet?g.styleSheet.cssText=f.cssText:g.appendChild(document.createTextNode(f.cssText));else{var j=typeof f[b]>"u"?"":f[b];g.setAttribute(b,j)}g.setAttribute(va,"true"),p.some(function(k,D){return y=D,g.isEqualNode(k)})?p.splice(y,1):x.push(g)}),p.forEach(function(f){return f.parentNode.removeChild(f)}),x.forEach(function(f){return d.appendChild(f)}),{oldTags:p,newTags:x}},kg=function(s){return Object.keys(s).reduce(function(c,d){var u=typeof s[d]<"u"?d+'="'+s[d]+'"':""+d;return c?c+" "+u:u},"")},jy=function(s,c,d,u){var p=kg(d),x=Ng(c);return p?"<"+s+" "+va+'="true" '+p+">"+Pc(x,u)+"</"+s+">":"<"+s+" "+va+'="true">'+Pc(x,u)+"</"+s+">"},wy=function(s,c,d){return c.reduce(function(u,p){var x=Object.keys(p).filter(function(g){return!(g===st.INNER_HTML||g===st.CSS_TEXT)}).reduce(function(g,b){var j=typeof p[b]>"u"?b:b+'="'+Pc(p[b],d)+'"';return g?g+" "+j:j},""),y=p.innerHTML||p.cssText||"",f=ly.indexOf(s)===-1;return u+"<"+s+" "+va+'="true" '+x+(f?"/>":">"+y+"</"+s+">")},"")},Cg=function(s){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return Object.keys(s).reduce(function(d,u){return d[Zl[u]||u]=s[u],d},c)},Sy=function(s){var c=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return Object.keys(s).reduce(function(d,u){return d[iy[u]||u]=s[u],d},c)},Ny=function(s,c,d){var u,p=(u={key:c},u[va]=!0,u),x=Cg(d,p);return[ht.createElement(Oe.TITLE,x,c)]},ky=function(s,c){return c.map(function(d,u){var p,x=(p={key:u},p[va]=!0,p);return Object.keys(d).forEach(function(y){var f=Zl[y]||y;if(f===st.INNER_HTML||f===st.CSS_TEXT){var g=d.innerHTML||d.cssText;x.dangerouslySetInnerHTML={__html:g}}else x[f]=d[y]}),ht.createElement(s,x)})},Qa=function(s,c,d){switch(s){case Oe.TITLE:return{toComponent:function(){return Ny(s,c.title,c.titleAttributes)},toString:function(){return jy(s,c.title,c.titleAttributes,d)}};case qr.BODY:case qr.HTML:return{toComponent:function(){return Cg(c)},toString:function(){return kg(c)}};default:return{toComponent:function(){return ky(s,c)},toString:function(){return wy(s,c,d)}}}},zg=function(s){var c=s.baseTag,d=s.bodyAttributes,u=s.encode,p=s.htmlAttributes,x=s.linkTags,y=s.metaTags,f=s.noscriptTags,g=s.scriptTags,b=s.styleTags,j=s.title,k=j===void 0?"":j,D=s.titleAttributes;return{base:Qa(Oe.BASE,c,u),bodyAttributes:Qa(qr.BODY,d,u),htmlAttributes:Qa(qr.HTML,p,u),link:Qa(Oe.LINK,x,u),meta:Qa(Oe.META,y,u),noscript:Qa(Oe.NOSCRIPT,f,u),script:Qa(Oe.SCRIPT,g,u),style:Qa(Oe.STYLE,b,u),title:Qa(Oe.TITLE,{title:k,titleAttributes:D},u)}},Cy=function(s){var c,d;return d=c=(function(u){dy(p,u);function p(){return sy(this,p),uy(this,u.apply(this,arguments))}return p.prototype.shouldComponentUpdate=function(y){return!ty(this.props,y)},p.prototype.mapNestedChildrenToProps=function(y,f){if(!f)return null;switch(y.type){case Oe.SCRIPT:case Oe.NOSCRIPT:return{innerHTML:f};case Oe.STYLE:return{cssText:f}}throw new Error("<"+y.type+" /> elements are self-closing and can not contain children. Refer to our API for more information.")},p.prototype.flattenArrayTypeChildren=function(y){var f,g=y.child,b=y.arrayTypeChildren,j=y.newChildProps,k=y.nestedChildren;return Gt({},b,(f={},f[g.type]=[].concat(b[g.type]||[],[Gt({},j,this.mapNestedChildrenToProps(g,k))]),f))},p.prototype.mapObjectTypeChildren=function(y){var f,g,b=y.child,j=y.newProps,k=y.newChildProps,D=y.nestedChildren;switch(b.type){case Oe.TITLE:return Gt({},j,(f={},f[b.type]=D,f.titleAttributes=Gt({},k),f));case Oe.BODY:return Gt({},j,{bodyAttributes:Gt({},k)});case Oe.HTML:return Gt({},j,{htmlAttributes:Gt({},k)})}return Gt({},j,(g={},g[b.type]=Gt({},k),g))},p.prototype.mapArrayTypeChildrenToProps=function(y,f){var g=Gt({},f);return Object.keys(y).forEach(function(b){var j;g=Gt({},g,(j={},j[b]=y[b],j))}),g},p.prototype.warnOnInvalidChildren=function(y,f){return!0},p.prototype.mapChildrenToProps=function(y,f){var g=this,b={};return ht.Children.forEach(y,function(j){if(!(!j||!j.props)){var k=j.props,D=k.children,W=Tf(k,["children"]),V=Sy(W);switch(g.warnOnInvalidChildren(j,D),j.type){case Oe.LINK:case Oe.META:case Oe.NOSCRIPT:case Oe.SCRIPT:case Oe.STYLE:b=g.flattenArrayTypeChildren({child:j,arrayTypeChildren:b,newChildProps:V,nestedChildren:D});break;default:f=g.mapObjectTypeChildren({child:j,newProps:f,newChildProps:V,nestedChildren:D});break}}}),f=this.mapArrayTypeChildrenToProps(b,f),f},p.prototype.render=function(){var y=this.props,f=y.children,g=Tf(y,["children"]),b=Gt({},g);return f&&(b=this.mapChildrenToProps(f,b)),ht.createElement(s,b)},cy(p,null,[{key:"canUseDOM",set:function(y){s.canUseDOM=y}}]),p})(ht.Component),c.propTypes={base:Ge.object,bodyAttributes:Ge.object,children:Ge.oneOfType([Ge.arrayOf(Ge.node),Ge.node]),defaultTitle:Ge.string,defer:Ge.bool,encodeSpecialCharacters:Ge.bool,htmlAttributes:Ge.object,link:Ge.arrayOf(Ge.object),meta:Ge.arrayOf(Ge.object),noscript:Ge.arrayOf(Ge.object),onChangeClientState:Ge.func,script:Ge.arrayOf(Ge.object),style:Ge.arrayOf(Ge.object),title:Ge.string,titleAttributes:Ge.object,titleTemplate:Ge.string},c.defaultProps={defer:!0,encodeSpecialCharacters:!0},c.peek=s.peek,c.rewind=function(){var u=s.rewind();return u||(u=zg({baseTag:[],bodyAttributes:{},htmlAttributes:{},linkTags:[],metaTags:[],noscriptTags:[],scriptTags:[],styleTags:[],title:"",titleAttributes:{}})),u},d},zy=function(){return null},Ey=Z1(gy,yy,zg)(zy),Xc=Cy(Ey);Xc.renderStatic=Xc.rewind;const Ty=(l,s)=>{if(!l||!s)return 0;const c=parseFloat(l),d=parseFloat(s);return isNaN(c)||isNaN(d)||c<=0||d>=c?0:Math.round((c-d)/c*100)},_y=(l,s)=>{const c=parseFloat(l),d=parseFloat(s);return isNaN(c)||isNaN(d)||c<=d?"₹0":`₹${(c-d).toFixed(2)}`},Rf=l=>l?l.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""):"",Ay=(l="")=>{const s=l.toLowerCase();return/bulb|light|led|panel|downlight/.test(s)?{label:"Bulbs",slug:"bulbs"}:/switch|dimmer|regulator|bell|circuit breaker/.test(s)?{label:"Switches",slug:"switches"}:/plug|socket|extension|power strip|surge protector/.test(s)?{label:"Plugs",slug:"plugs"}:/wire|cable|conductor/.test(s)?{label:"Wires",slug:"wires"}:/safety|rccb|elcb|mcb/.test(s)?{label:"Safety",slug:"safety"}:/fan/.test(s)?{label:"Fans",slug:"fans"}:/water|heater|geyser/.test(s)?{label:"Water Heaters",slug:"water-heaters"}:/smart|wifi|home/.test(s)?{label:"Smart Devices",slug:"smart-devices"}:{label:"Uncategorized",slug:"uncategorized"}};function no({value:l,onChange:s,size:c=28}){const[d,u]=h.useState(0);return a.jsx("div",{style:{display:"flex",gap:4},children:[1,2,3,4,5].map(p=>a.jsx("span",{onClick:()=>s&&s(p),onMouseEnter:()=>s&&u(p),onMouseLeave:()=>s&&u(0),style:{fontSize:c,cursor:s?"pointer":"default",color:p<=(d||l)?"#f59e0b":"#d1d5db",transition:"color .15s",lineHeight:1},children:"★"},p))})}function Ry({review:l}){const[s,c]=h.useState(null);return a.jsxs("div",{style:{background:"#fff",border:"1px solid #e9ecef",borderRadius:12,padding:"1.25rem",boxShadow:"0 2px 8px rgba(0,0,0,.05)"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:8},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[a.jsx("div",{style:{width:42,height:42,borderRadius:"50%",background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:18,flexShrink:0},children:(l.name||"A")[0].toUpperCase()}),a.jsxs("div",{children:[a.jsx("div",{style:{fontWeight:700,color:"#1f3a87",fontSize:15},children:l.name||"Anonymous"}),a.jsx("div",{style:{fontSize:12,color:"#94a3b8"},children:l.date})]})]}),a.jsx(no,{value:l.rating,size:20})]}),l.title&&a.jsx("div",{style:{fontWeight:700,color:"#0f172a",marginTop:12,fontSize:15},children:l.title}),l.comment&&a.jsx("p",{style:{color:"#555",marginTop:6,lineHeight:1.65,fontSize:14,margin:"8px 0 0"},children:l.comment}),l.photos?.length>0&&a.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginTop:12},children:l.photos.map((d,u)=>a.jsx("div",{onClick:()=>c(d),style:{width:72,height:72,borderRadius:8,overflow:"hidden",cursor:"zoom-in",border:"1.5px solid #e2e8f0",flexShrink:0},children:a.jsx("img",{src:d,alt:"review",style:{width:"100%",height:"100%",objectFit:"cover"}})},u))}),l.verified&&a.jsx("div",{style:{marginTop:10,fontSize:12,color:"#16a34a",fontWeight:600},children:"✓ Verified Purchase"}),s&&a.jsxs("div",{onClick:()=>c(null),style:{position:"fixed",inset:0,background:"rgba(0,0,0,.9)",zIndex:999999,display:"flex",alignItems:"center",justifyContent:"center"},children:[a.jsx("img",{src:s,alt:"",style:{maxWidth:"90vw",maxHeight:"88vh",objectFit:"contain",borderRadius:8}}),a.jsx("button",{onClick:()=>c(null),style:{position:"fixed",top:18,right:22,background:"rgba(255,255,255,.15)",border:"none",color:"#fff",fontSize:24,width:46,height:46,borderRadius:"50%",cursor:"pointer"},children:"✕"})]})]})}function Oy({productId:l,onSubmitted:s}){const[c,d]=h.useState(0),[u,p]=h.useState(""),[x,y]=h.useState(""),[f,g]=h.useState(""),[b,j]=h.useState([]),[k,D]=h.useState(!1),[W,V]=h.useState(""),C=h.useRef(null),E=z=>{Array.from(z.target.files).slice(0,5).forEach(R=>{const A=new FileReader;A.onload=Y=>j(le=>[...le,Y.target.result].slice(0,5)),A.readAsDataURL(R)})},T=z=>j(re=>re.filter((R,A)=>A!==z)),I=async()=>{if(!c){V("Please select a star rating.");return}if(!f.trim()){V("Please write a review comment.");return}V(""),D(!0);try{const z={product_id:l,rating:c,name:u.trim()||"Anonymous",title:x.trim(),comment:f.trim(),photos:b};try{const R=await fetch(`${he}/reviews.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(z)})}catch{}const re={...z,id:Date.now(),date:new Date().toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}),verified:!1};s(re),d(0),p(""),y(""),g(""),j([])}finally{D(!1)}},O={width:"100%",padding:"10px 14px",border:"2px solid #cbd5e1",borderRadius:8,fontSize:14,outline:"none",boxSizing:"border-box",background:"#fff"};return a.jsxs("div",{style:{background:"linear-gradient(135deg,#f0f9ff,#e0f2fe)",border:"1.5px solid #bae6fd",borderRadius:14,padding:"1.75rem"},children:[a.jsx("h3",{style:{fontSize:"1.15rem",fontWeight:800,color:"#1f3a87",marginBottom:"1.25rem"},children:"✍️ Write a Review"}),a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Your Rating *"}),a.jsx(no,{value:c,onChange:d,size:36}),c>0&&a.jsx("div",{style:{fontSize:13,color:"#0ba0cd",marginTop:4,fontWeight:600},children:["","⭐ Poor","⭐⭐ Fair","⭐⭐⭐ Good","⭐⭐⭐⭐ Very Good","⭐⭐⭐⭐⭐ Excellent!"][c]})]}),a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Your Name"}),a.jsx("input",{value:u,onChange:z=>p(z.target.value),placeholder:"e.g. Rahul Sharma",style:O,onFocus:z=>z.target.style.borderColor="#0ba0cd",onBlur:z=>z.target.style.borderColor="#cbd5e1"})]}),a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Review Title"}),a.jsx("input",{value:x,onChange:z=>y(z.target.value),placeholder:"e.g. Great product!",style:O,onFocus:z=>z.target.style.borderColor="#0ba0cd",onBlur:z=>z.target.style.borderColor="#cbd5e1"})]}),a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Your Review *"}),a.jsx("textarea",{value:f,onChange:z=>g(z.target.value),placeholder:"Share your experience with this product...",rows:4,style:{...O,resize:"vertical",fontFamily:"inherit"},onFocus:z=>z.target.style.borderColor="#0ba0cd",onBlur:z=>z.target.style.borderColor="#cbd5e1"})]}),a.jsxs("div",{style:{marginBottom:"1.25rem"},children:[a.jsx("label",{style:{display:"block",fontWeight:700,color:"#334155",fontSize:13,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Add Photos (max 5)"}),a.jsxs("div",{onClick:()=>C.current?.click(),style:{border:"2px dashed #0ba0cd",borderRadius:10,padding:"16px 20px",textAlign:"center",cursor:"pointer",background:"#fff",color:"#0ba0cd",fontWeight:600,fontSize:14,transition:"background .2s"},onMouseEnter:z=>z.currentTarget.style.background="#e0f2fe",onMouseLeave:z=>z.currentTarget.style.background="#fff",children:["📷 Click to upload photos",a.jsx("div",{style:{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:4},children:"JPG, PNG, WEBP · Max 5 photos"})]}),a.jsx("input",{ref:C,type:"file",accept:"image/*",multiple:!0,style:{display:"none"},onChange:E}),b.length>0&&a.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap",marginTop:10},children:b.map((z,re)=>a.jsxs("div",{style:{position:"relative",width:76,height:76},children:[a.jsx("img",{src:z,alt:"",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:8,border:"2px solid #0ba0cd"}}),a.jsx("button",{onClick:()=>T(re),style:{position:"absolute",top:-8,right:-8,width:22,height:22,borderRadius:"50%",background:"#ef4444",border:"none",color:"#fff",fontSize:13,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700},children:"×"})]},re))})]}),W&&a.jsxs("div",{style:{color:"#dc2626",fontSize:13,fontWeight:600,marginBottom:12},children:["⚠️ ",W]}),a.jsx("button",{onClick:I,disabled:k,style:{width:"100%",padding:"1rem",background:k?"#94a3b8":"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",border:"none",borderRadius:10,fontWeight:800,fontSize:16,cursor:k?"not-allowed":"pointer",transition:"all .2s",textTransform:"uppercase",letterSpacing:1},children:k?"⏳ Submitting...":"🚀 Submit Review"})]})}function My({productId:l}){const[s,c]=h.useState([]),[d,u]=h.useState(!0),[p,x]=h.useState(0),[y,f]=h.useState("newest"),[g,b]=h.useState(!1);h.useEffect(()=>{j()},[l]);const j=async()=>{u(!0);try{const E=await fetch(`${he}/reviews.php?product_id=${l}`);if(E.ok){const T=await E.json();if(T.success&&Array.isArray(T.data)){c(T.data.map(I=>({...I,photos:I.photos?Array.isArray(I.photos)?I.photos:JSON.parse(I.photos):[]}))),u(!1);return}}}catch{}c([]),u(!1)},k=E=>{c(T=>[E,...T]),b(!1)},D=s.length,W=D?(s.reduce((E,T)=>E+T.rating,0)/D).toFixed(1):0,V=[5,4,3,2,1].map(E=>({star:E,count:s.filter(T=>T.rating===E).length})),C=s.filter(E=>p===0||E.rating===p).sort((E,T)=>y==="newest"?T.id-E.id:y==="highest"?T.rating-E.rating:y==="lowest"?E.rating-T.rating:y==="photos"?(T.photos?.length||0)-(E.photos?.length||0):0);return a.jsxs("div",{children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,marginBottom:"1.5rem"},children:[a.jsx("h2",{style:{fontSize:"1.75rem",fontWeight:800,color:"#1f3a87",margin:0},children:"⭐ Customer Reviews"}),a.jsx("button",{onClick:()=>b(E=>!E),style:{padding:"10px 22px",background:g?"#64748b":"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",border:"none",borderRadius:8,fontWeight:700,cursor:"pointer",fontSize:14},children:g?"✕ Cancel":"✍️ Write a Review"})]}),g&&a.jsx("div",{style:{marginBottom:"2rem"},children:a.jsx(Oy,{productId:l,onSubmitted:k})}),D>0&&a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"auto 1fr",gap:"2rem",background:"#f8fafc",borderRadius:14,padding:"1.5rem",marginBottom:"1.5rem",alignItems:"center"},children:[a.jsxs("div",{style:{textAlign:"center",minWidth:120},children:[a.jsx("div",{style:{fontSize:"4rem",fontWeight:900,color:"#1f3a87",lineHeight:1},children:W}),a.jsx(no,{value:Math.round(W),size:22}),a.jsxs("div",{style:{fontSize:13,color:"#64748b",marginTop:4},children:[D," review",D>1?"s":""]})]}),a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:V.map(({star:E,count:T})=>{const I=D?Math.round(T/D*100):0;return a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,cursor:"pointer"},onClick:()=>x(O=>O===E?0:E),children:[a.jsxs("span",{style:{fontSize:13,color:"#64748b",width:40,flexShrink:0},children:[E," ★"]}),a.jsx("div",{style:{flex:1,height:10,background:"#e2e8f0",borderRadius:20,overflow:"hidden"},children:a.jsx("div",{style:{width:`${I}%`,height:"100%",background:p===E?"#1f3a87":"#f59e0b",borderRadius:20,transition:"width .4s"}})}),a.jsx("span",{style:{fontSize:13,color:"#94a3b8",width:28,flexShrink:0},children:T})]},E)})})]}),D>0&&a.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap",alignItems:"center",marginBottom:"1.5rem"},children:[a.jsx("div",{style:{display:"flex",gap:6,flexWrap:"wrap"},children:[0,5,4,3,2,1].map(E=>a.jsx("button",{onClick:()=>x(E),style:{padding:"5px 14px",borderRadius:20,border:"1.5px solid",borderColor:p===E?"#0ba0cd":"#e2e8f0",background:p===E?"#e0f2fe":"#fff",color:p===E?"#0369a1":"#64748b",fontWeight:600,cursor:"pointer",fontSize:13},children:E===0?"All":`${E} ★`},E))}),a.jsxs("select",{value:y,onChange:E=>f(E.target.value),style:{marginLeft:"auto",padding:"6px 12px",border:"1.5px solid #e2e8f0",borderRadius:8,fontSize:13,color:"#334155",cursor:"pointer",background:"#fff"},children:[a.jsx("option",{value:"newest",children:"Newest First"}),a.jsx("option",{value:"highest",children:"Highest Rating"}),a.jsx("option",{value:"lowest",children:"Lowest Rating"}),a.jsx("option",{value:"photos",children:"With Photos"})]})]}),d?a.jsx("div",{style:{textAlign:"center",padding:"2rem",color:"#94a3b8"},children:"Loading reviews..."}):C.length===0?a.jsxs("div",{style:{textAlign:"center",padding:"3rem",background:"#f8fafc",borderRadius:14},children:[a.jsx("div",{style:{fontSize:"3rem",marginBottom:12},children:"💬"}),a.jsx("div",{style:{color:"#64748b",fontWeight:600,fontSize:16},children:D===0?"No reviews yet. Be the first to review!":"No reviews match this filter."}),D===0&&a.jsx("button",{onClick:()=>b(!0),style:{marginTop:16,padding:"10px 24px",background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",border:"none",borderRadius:8,fontWeight:700,cursor:"pointer",fontSize:14},children:"✍️ Write First Review"})]}):a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1rem"},children:C.map(E=>a.jsx(Ry,{review:E},E.id))})]})}function Of(){const{id:l}=Zc(),s=Mt(),[c,d]=h.useState(null),[u,p]=h.useState([]),[x,y]=h.useState(""),[f,g]=h.useState(""),[b,j]=h.useState(!0),[k,D]=h.useState(null),[W,V]=h.useState(0),[C,E]=h.useState(1),[T,I]=h.useState({}),[O,z]=h.useState(null),[re,R]=h.useState(null),[A,Y]=h.useState(!1),[le,je]=h.useState({x:50,y:50}),[Ne,K]=h.useState(!1),[Se,xe]=h.useState(0),[F,se]=h.useState(!1),[me,ae]=h.useState({x:0,y:0,visible:!1}),[J,S]=h.useState({width:0,height:0}),L=h.useRef(null),ee=h.useRef(null);h.useEffect(()=>{l&&de()},[l]),h.useEffect(()=>{if(!Ne)return;const w=H=>{H.key==="Escape"&&K(!1),H.key==="ArrowLeft"&&xe(q=>(q-1+Ue.length)%Ue.length),H.key==="ArrowRight"&&xe(q=>(q+1)%Ue.length)};return window.addEventListener("keydown",w),()=>window.removeEventListener("keydown",w)},[Ne]),h.useEffect(()=>(document.body.style.overflow=Ne?"hidden":"",()=>{document.body.style.overflow=""}),[Ne]);const de=async()=>{j(!0),D(null),d(null);try{const w=parseInt(l,10);let H;if(!Number.isNaN(w)&&w>0?H=await fetch(`${he}/products.php?id=${w}`):H=await fetch(`${he}/products.php?limit=200`),!H.ok)throw new Error(`HTTP ${H.status}`);const q=await H.json();let oe=null;if(q.success&&q.data&&(Array.isArray(q.data)?oe=q.data.find(we=>we.id===w||we.slug===l||we.slug===String(l)||we.seo_url===l||we.seo_url===String(l)):oe=q.data),oe){if(isNaN(w)||w<=0)try{const ge=await fetch(`${he}/products.php?id=${oe.id}`);if(ge.ok){const ze=await ge.json();ze.success&&ze.data&&(oe=ze.data)}}catch{}d(oe),V(0),R(parseFloat(oe.price)||0),E(1);let we=!1;if(oe.images)try{const ge=typeof oe.images=="string"?JSON.parse(oe.images):oe.images;we=Array.isArray(ge)&&ge.length>0}catch{we=!1}if(!we&&!oe.image&&Array.isArray(oe.variations)&&oe.variations.length>0){const ge=oe.variations[0];z(ge);const ze={};["color","size","title"].forEach(Fe=>{ge[Fe]&&(ze[Fe]=ge[Fe])}),I(ze),ge.price&&R(parseFloat(ge.price))}let Ae=oe.category_name||oe.category||oe.categoryName||"Uncategorized",He=oe.category_slug||oe.categorySlug||"";if((!Ae||Ae==="Uncategorized")&&oe.category_id)try{const ze=await(await fetch(`${he}/categories.php`)).json();if(ze.success&&Array.isArray(ze.data)){const Fe=ze.data.find(be=>be.id===oe.category_id||String(be.id)===String(oe.category_id)||be.slug===oe.category_slug);Fe&&(Ae=Fe.name||Ae,He=Fe.slug||He||Rf(Fe.name))}}catch{}if(!Ae||Ae==="Uncategorized"){const ge=Ay(oe.name);Ae=ge.label,He=He||ge.slug}He||(He=Rf(Ae)),y(Ae),g(He);let ce=[];try{ce=oe.related_products?Array.isArray(oe.related_products)?oe.related_products:JSON.parse(oe.related_products):[]}catch{}if(ce=ce.map(ge=>String(typeof ge=="object"?ge.id:ge)).filter(Boolean),ce.length>0){const ze=await(await fetch(`${he}/products.php?limit=200`)).json();if(ze.success){const Fe=ze.data.filter(be=>ce.includes(String(be.id))&&String(be.id)!==String(oe.id));p(Fe)}}else{const ze=await(await fetch(`${he}/products.php?limit=20`)).json();ze.success&&p(ze.data.filter(Fe=>Fe.id!==oe.id&&Fe.category_id===oe.category_id).slice(0,8))}}else D(q.message||"Product not found")}catch(w){D("Failed: "+w.message)}finally{j(!1)}},X=O?.title||c?.name||"",fe=O?.price?parseFloat(O.price):re||0,Z=(fe*C).toFixed(2),Te=w=>E(H=>Math.max(1,Math.min(c?.stock||99,H+w))),ue=w=>{z(w);const H={};["color","size","title"].forEach(q=>{w[q]&&(H[q]=w[q])}),I(H),w.price&&R(parseFloat(w.price))},Je=(w,H)=>{const q={...T,[w]:H};if(I(q),c?.variations?.length>0){const oe=c.variations.find(we=>Object.keys(q).every(Ae=>we[Ae]?.toString().toLowerCase()===q[Ae]?.toString().toLowerCase()));oe&&z(oe)}},Lt=w=>{if(!L.current)return;const H=L.current,q=H.querySelector(".pd-main-img");if(!q)return;H.getBoundingClientRect();const oe=q.getBoundingClientRect(),we=w.clientX-oe.left,Ae=w.clientY-oe.top,He=Math.max(0,Math.min(oe.width,we)),ce=Math.max(0,Math.min(oe.height,Ae)),ge=He/oe.width*100,ze=ce/oe.height*100;je({x:ge,y:ze})},kt=w=>{if(!F)return;const H=w.currentTarget;if(!H)return;const oe=H.parentElement.getBoundingClientRect(),we=H.getBoundingClientRect(),Ae=w.clientX-oe.left,He=w.clientY-oe.top,ce=Math.max(0,Math.min(oe.width,Ae)),ge=Math.max(0,Math.min(oe.height,He)),ze=240,Fe=160,be=Math.max(-ze/2,Math.min(oe.width-ze/2,ce-ze/2)),Qt=Math.max(-Fe/2,Math.min(oe.height-Fe/2,ge-Fe/2));ae({x:ce,y:ge,left:be,top:Qt,visible:!0,containerWidth:oe.width,containerHeight:oe.height}),S({width:we.width,height:we.height})},Bt=()=>{ae(w=>({...w,visible:!1}))},bt=()=>{Y(!A)},dt=w=>{w.stopPropagation(),se(!F),F||ae({x:0,y:0,visible:!1})},Xt=()=>{const w={product_id:c.id,name:O?.title?`${c.name} - ${O.title}`:c.name,price:fe,quantity:C,image:O?.image||c.images?.[0]||c.image,variants:T,sku:c.sku},H=JSON.parse(localStorage.getItem("cart")||"[]"),q=H.findIndex(oe=>oe.product_id===c.id);q>=0?H[q].quantity+=C:H.push(w),localStorage.setItem("cart",JSON.stringify(H)),alert("✅ Product added to cart!")},Ea=()=>{if(!(localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId"))){alert("⚠️ Please log in first!"),window.location.href="/login";return}const H={product_id:c.id,name:O?.title?`${c.name} - ${O.title}`:c.name,price:fe,quantity:C,image:O?.image||c.images?.[0]||c.image,variants:T,sku:c.sku},q=JSON.parse(localStorage.getItem("cart")||"[]"),oe=q.findIndex(we=>we.product_id===c.id);oe>=0?q[oe].quantity+=C:q.push(H),localStorage.setItem("cart",JSON.stringify(q)),s("/checkout")},Ja=w=>[{label:"Operation Mode",key:"operation_mode",icon:"⚡"},{label:"Current Rating",key:"current_rating",icon:"🔌"},{label:"Operating Voltage",key:"operating_voltage",icon:"⚡"},{label:"Connector Type",key:"connector_type",icon:"🔧"},{label:"Power",key:"power",icon:"💡"},{label:"Material",key:"material",icon:"🧱"},{label:"Weight",key:"weight",icon:"⚖️"},{label:"Dimensions",key:"dimensions",icon:"📐"},{label:"SKU",key:"sku",icon:"🏷️"},{label:"Brand",key:"brand_name",icon:"🏢"},{label:"Category",key:"category_name",icon:"📁"}].filter(q=>w[q.key]).map(q=>({...q,value:w[q.key]}));if(b)return a.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",minHeight:"80vh",background:"#f8f9fa"},children:[a.jsx("div",{style:{fontSize:"4rem",animation:"spin 1s linear infinite"},children:"⏳"}),a.jsx("p",{style:{color:"#666",marginTop:"1rem"},children:"Loading product..."}),a.jsx("style",{children:"@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}"})]});if(k||!c)return a.jsxs("div",{style:{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center",minHeight:"80vh",textAlign:"center",padding:"2rem",background:"#f8f9fa"},children:[a.jsx("div",{style:{fontSize:"5rem"},children:"⚠️"}),a.jsx("h3",{style:{color:"#2c3e50",margin:"1rem 0"},children:"Product Not Found"}),a.jsx("p",{style:{color:"#666",marginBottom:"2rem"},children:k}),a.jsx("button",{style:{padding:"1rem 2rem",background:"#0ba0cd",color:"#fff",border:"none",borderRadius:".5rem",fontWeight:"bold",cursor:"pointer"},onClick:()=>s("/shop"),children:"← Back to Shop"})]});let Ct=[];if(c.images)try{typeof c.images=="string"?Ct=JSON.parse(c.images):Array.isArray(c.images)&&(Ct=c.images)}catch{Ct=[]}const Ue=[];if(O?.image&&Ue.push(De(O.image)),Array.isArray(Ct)&&Ct.length>0&&Ct.forEach(w=>{if(w){const H=De(w);H&&!Ue.includes(H)&&Ue.push(H)}}),Ue.length===0&&c.image){const w=De(c.image);w&&!Ue.includes(w)&&Ue.push(w)}Ue.length||Ue.push("https://via.placeholder.com/500?text=No+Image");const Ta=()=>Ue[W]||Ue[0],wa=Ja(c),Vt=O?.old_price||c.old_price||c.compare_price,N=Vt&&fe?Math.round((1-fe/Vt)*100):c.discount_percentage||0;return a.jsxs("div",{style:{background:"#f8f9fa",padding:"2rem 1rem",minHeight:"100vh"},children:[a.jsxs(Xc,{children:[a.jsxs("title",{children:[c?.meta_title||c?.name||"Product Details"," | ElectriFit"]}),a.jsx("meta",{name:"description",content:c?.meta_description||c?.short_description||"High-quality electrical products"}),a.jsx("meta",{name:"keywords",content:c?.meta_keywords||c?.name}),a.jsx("meta",{property:"og:title",content:c?.meta_title||c?.name}),a.jsx("meta",{property:"og:description",content:c?.meta_description||c?.short_description||"High-quality electrical products"}),a.jsx("meta",{property:"og:image",content:Ue[0]||"https://via.placeholder.com/1200x630?text=ElectriFit"}),a.jsx("meta",{property:"og:type",content:"product"}),a.jsx("meta",{property:"og:url",content:typeof window<"u"?window.location.href:""}),c?.seo_url&&a.jsx("link",{rel:"canonical",href:`${typeof window<"u"?window.location.origin:""}/product/${c?.seo_url||c?.slug||c?.id}`})]}),a.jsx("style",{children:`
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
      `}),Ne&&a.jsxs("div",{className:"pd-lb",onClick:()=>K(!1),children:[a.jsx("button",{className:"pd-lb-x",onClick:()=>K(!1),children:"✕"}),Ue.length>1&&a.jsxs(a.Fragment,{children:[a.jsx("button",{className:"pd-lb-arr pd-lb-prev",onClick:w=>{w.stopPropagation(),xe(H=>(H-1+Ue.length)%Ue.length)},children:"‹"}),a.jsx("button",{className:"pd-lb-arr pd-lb-next",onClick:w=>{w.stopPropagation(),xe(H=>(H+1)%Ue.length)},children:"›"})]}),a.jsxs("div",{style:{position:"relative"},onClick:w=>w.stopPropagation(),children:[a.jsx("img",{className:`pd-lb-img${F?" lb-zoomed":""}`,src:Ue[Se],alt:c.name,onError:w=>w.target.src="https://via.placeholder.com/800?text=Error",onMouseMove:kt,onMouseEnter:()=>F&&ae(w=>({...w,visible:!0})),onMouseLeave:Bt,onDoubleClick:dt,style:{transform:F?"scale(2.0)":"scale(1)",transformOrigin:"center center"},ref:ee}),F&&me.visible&&a.jsx("div",{className:"pd-lb-lens",style:{left:`${me.left}px`,top:`${me.top}px`,backgroundImage:`url(${Ue[Se]})`,backgroundSize:`${J.width*2}px ${J.height*2}px`,backgroundPosition:(()=>{const w=(me.containerWidth-J.width)/2,H=(me.containerHeight-J.height)/2,q=me.x-w,oe=me.y-H;return`${-q*2+120}px ${-oe*2+80}px`})()}}),!F&&a.jsx("div",{className:"pd-lb-img-hint",children:"🔍 Double-click to zoom, then hover to magnify"}),F&&!me.visible&&a.jsx("div",{className:"pd-lb-img-hint",children:"🔍 Hover to magnify · Double-click to exit zoom"})]}),a.jsxs("div",{className:"pd-lb-ctr",children:[Se+1," / ",Ue.length]}),Ue.length>1&&a.jsx("div",{className:"pd-lb-thumbs",onClick:w=>w.stopPropagation(),children:Ue.map((w,H)=>a.jsx("div",{className:`pd-lb-th${H===Se?" active":""}`,onClick:()=>xe(H),children:a.jsx("img",{src:w,alt:"",onError:q=>q.target.src="https://via.placeholder.com/52"})},H))})]}),a.jsxs("div",{style:{maxWidth:1200,margin:"0 auto"},children:[a.jsxs("div",{style:{padding:"1rem 0",marginBottom:"1.5rem",fontSize:".9rem",color:"#666",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:".5rem"},children:[a.jsxs("div",{children:[a.jsx("span",{onClick:()=>s("/"),style:{cursor:"pointer",color:"#0ba0cd"},children:"Home"}),a.jsx("span",{style:{margin:"0 .5rem"},children:"→"}),a.jsx("span",{onClick:()=>s("/shop"),style:{cursor:"pointer",color:"#0ba0cd"},children:"Shop"}),c.category_name&&a.jsxs(a.Fragment,{children:[a.jsx("span",{style:{margin:"0 .5rem"},children:"→"}),a.jsx("span",{style:{cursor:"pointer",color:"#0ba0cd"},onClick:()=>s(`/shop?category=${c.category_slug||c.category_name}`),children:c.category_name})]}),a.jsx("span",{style:{margin:"0 .5rem"},children:"→"}),a.jsx("span",{style:{color:"#333",fontWeight:500},children:c.name})]}),c.category_name&&a.jsx("span",{style:{background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",padding:".35rem .8rem",borderRadius:"1rem",fontSize:".75rem",fontWeight:700,textTransform:"uppercase",whiteSpace:"nowrap"},children:c.category_name})]}),a.jsxs("div",{className:"pd-main-grid",style:{background:"#fff",borderRadius:".75rem",boxShadow:"0 2px 8px rgba(0,0,0,.06)",display:"grid",gridTemplateColumns:"1.2fr 1fr",gap:"2rem",padding:"1.5rem",marginBottom:"2rem"},children:[a.jsxs("div",{children:[a.jsxs("div",{ref:L,className:`pd-img-box${A?" is-zoom":""}`,onMouseMove:Lt,children:[a.jsx("img",{className:"pd-main-img",src:Ta(),alt:c.name,onError:w=>w.target.src="https://via.placeholder.com/500?text=No+Image",onClick:()=>{xe(W),K(!0)},onDoubleClick:bt,style:{"--ox":`${le.x}%`,"--oy":`${le.y}%`}}),a.jsx("div",{className:"pd-zoom-hint",children:"🔍 Double-click to zoom or click to open fullscreen"}),Ue.length>1&&a.jsxs(a.Fragment,{children:[a.jsx("button",{onClick:w=>{w.stopPropagation(),V(H=>H===0?Ue.length-1:H-1)},style:{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",background:"rgba(31,58,135,.7)",border:"none",color:"#fff",width:40,height:40,borderRadius:"50%",cursor:"pointer",fontSize:"1.2rem",fontWeight:"bold",zIndex:10,display:"flex",alignItems:"center",justifyContent:"center"},onMouseEnter:w=>w.currentTarget.style.background="#0ba0cd",onMouseLeave:w=>w.currentTarget.style.background="rgba(31,58,135,.7)",children:"❮"}),a.jsx("button",{onClick:w=>{w.stopPropagation(),V(H=>H===Ue.length-1?0:H+1)},style:{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"rgba(31,58,135,.7)",border:"none",color:"#fff",width:40,height:40,borderRadius:"50%",cursor:"pointer",fontSize:"1.2rem",fontWeight:"bold",zIndex:10,display:"flex",alignItems:"center",justifyContent:"center"},onMouseEnter:w=>w.currentTarget.style.background="#0ba0cd",onMouseLeave:w=>w.currentTarget.style.background="rgba(31,58,135,.7)",children:"❯"})]})]}),Ue.length>1&&a.jsxs(a.Fragment,{children:[a.jsx("div",{style:{display:"grid",gridTemplateColumns:`repeat(${Math.min(Ue.length,5)},1fr)`,gap:".6rem",marginTop:".75rem"},children:Ue.map((w,H)=>a.jsx("div",{className:`pd-thumb${W===H?" active":""}`,onClick:()=>V(H),children:a.jsx("img",{src:w,alt:"",onError:q=>q.target.src="https://via.placeholder.com/72"})},H))}),a.jsxs("div",{style:{marginTop:6,textAlign:"center",fontSize:11,color:"#666"},children:[W+1," / ",Ue.length," · ",a.jsx("span",{style:{color:"#0ba0cd",cursor:"pointer",fontWeight:600},onClick:()=>{xe(W),K(!0)},children:"View Full ↗"})]})]})]}),a.jsxs("div",{children:[(c.brand_logo||c.brand_name)&&a.jsx("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:12},children:c.brand_logo?a.jsx("img",{src:c.brand_logo,alt:c.brand_name,style:{height:36,maxWidth:110,objectFit:"contain",border:"1px solid #e2e8f0",borderRadius:6,padding:"4px 8px",background:"#fff"},onError:w=>w.target.style.display="none"}):a.jsx("span",{style:{fontSize:12,fontWeight:800,color:"#0ba0cd",textTransform:"uppercase",letterSpacing:1,background:"#e0f2fe",padding:"4px 12px",borderRadius:20},children:c.brand_name})}),a.jsx("h1",{style:{fontSize:"2.25rem",fontWeight:700,color:"#1f3a87",marginBottom:".5rem",lineHeight:1.3},children:X}),a.jsxs("div",{style:{display:"flex",gap:".75rem",alignItems:"center",flexWrap:"wrap",marginBottom:12},children:[a.jsx("span",{style:{background:c.stock>0?"#d4edda":"#f8d7da",color:c.stock>0?"#155724":"#721c24",padding:".45rem .9rem",borderRadius:".35rem",fontWeight:600,fontSize:".9rem"},children:c.stock>0?"✓ In Stock":"✕ Out of Stock"}),O?.title&&a.jsxs("span",{style:{background:"#e0f2fe",color:"#0f172a",padding:".45rem .9rem",borderRadius:".35rem",fontWeight:600,fontSize:".9rem"},children:["Variant: ",O.title]}),a.jsxs("span",{style:{background:"#f0f4f8",padding:".45rem .9rem",borderRadius:".35rem",fontSize:".85rem",color:"#666"},children:["SKU: ",c.sku]})]}),c.rating>0&&a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:12},children:[a.jsx(no,{value:Math.round(c.rating),size:20}),a.jsxs("span",{style:{color:"#64748b",fontSize:13},children:[c.rating,"/5"]}),c.review_count>0&&a.jsxs("span",{style:{color:"#94a3b8",fontSize:12},children:["(",c.review_count," reviews)"]})]}),a.jsxs("div",{style:{marginBottom:".75rem",background:"linear-gradient(135deg,#f0f9ff,#e0f2fe)",borderRadius:12,padding:"16px 20px"},children:[a.jsxs("div",{className:"pd-price-live",children:[a.jsxs("span",{style:{fontSize:"2.5rem",fontWeight:900,color:"#1f3a87"},children:["₹",Z]}),Vt&&a.jsxs("span",{style:{fontSize:"1.3rem",textDecoration:"line-through",color:"#999"},children:["₹",(parseFloat(Vt)*C).toFixed(2)]}),C>1&&a.jsxs("span",{className:"pd-total-tag",children:["Total for ",C]})]}),a.jsxs("div",{style:{fontSize:13,color:"#64748b",marginTop:4},children:["₹",fe.toFixed(2)," per unit",N>0&&a.jsxs("span",{style:{marginLeft:12,display:"inline-flex",alignItems:"center",gap:"4px",background:"linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",color:"#fff",padding:"4px 10px",borderRadius:20,fontWeight:700,fontSize:12,boxShadow:"0 2px 8px rgba(220, 38, 38, 0.3)"},children:[a.jsx("span",{style:{fontSize:"13px",fontWeight:900},children:"🎉"}),N,"% OFF"]})]}),Vt&&N>0&&a.jsxs("div",{style:{color:"#16a34a",fontSize:13,fontWeight:700,marginTop:8,background:"#dcfce7",padding:"8px 12px",borderRadius:6,borderLeft:"3px solid #16a34a",display:"inline-block"},children:["✅ You save ₹",((parseFloat(Vt)-fe)*C).toFixed(2)," on ",C," unit",C>1?"s":""]})]}),c.description&&a.jsxs("div",{style:{background:"#f8f9fa",padding:"1rem",borderRadius:".75rem",marginBottom:"1rem",lineHeight:1.6,color:"#555",border:"1px solid #e9ecef"},children:[a.jsx("h4",{style:{fontSize:".9rem",fontWeight:700,color:"#1f3a87",marginBottom:".5rem",textTransform:"uppercase",letterSpacing:".5px"},children:"About This Product"}),a.jsx("p",{style:{margin:0,fontSize:".9rem"},children:c.description})]}),c.variants&&Object.keys(c.variants).length>0&&a.jsxs("div",{style:{marginBottom:"1rem",padding:"1rem",background:"#f8f9fa",borderRadius:".75rem",border:"1px solid #e9ecef"},children:[a.jsx("h3",{style:{fontSize:"1rem",fontWeight:700,color:"#1f3a87",marginBottom:".75rem",textTransform:"uppercase"},children:"Choose Options"}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"},children:Object.entries(c.variants).map(([w,H])=>a.jsxs("div",{children:[a.jsx("label",{style:{display:"block",fontWeight:700,marginBottom:".3rem",color:"#1f3a87",fontSize:".85rem",textTransform:"uppercase"},children:w}),a.jsxs("select",{value:T[w]||"",onChange:q=>Je(w,q.target.value),style:{width:"100%",padding:".9rem 1rem",border:"2px solid #0ba0cd",borderRadius:".5rem",fontSize:".95rem",fontWeight:500,color:"#1f3a87",background:"#fff",cursor:"pointer"},children:[a.jsxs("option",{value:"",disabled:!0,children:["Select ",w]}),Array.isArray(H)&&H.map(q=>a.jsx("option",{value:q,children:q},q))]})]},w))})]}),c.variations?.length>0&&(()=>{const w=Array.isArray(c.variations)?c.variations:typeof c.variations=="string"?JSON.parse(c.variations):[];if(!Array.isArray(w)||w.length===0)return null;const H=w.map((q,oe)=>({...q,key:q.title||`${q.color||""}-${q.size||""}-${q.price||""}-${oe}`}));return a.jsxs("div",{style:{marginBottom:"1rem",padding:"1rem",background:"#fff7f0",borderRadius:".75rem",border:"1px solid #ffe6cc"},children:[a.jsxs("div",{style:{fontSize:13,fontWeight:700,color:"#334155",marginBottom:8},children:["Selected: ",a.jsx("strong",{style:{color:"#0ba0cd"},children:O?.title||T.color||"Not selected"})]}),a.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:H.map((q,oe)=>{const we=q.title||[q.color,q.size].filter(Boolean).join(" / ")||`Option ${oe+1}`,Ae=O&&O.title===q.title&&O.color===q.color&&O.size===q.size;return a.jsxs("button",{onClick:()=>ue(q),style:{padding:"8px 16px",borderRadius:10,cursor:"pointer",fontSize:13,fontWeight:600,display:"flex",alignItems:"center",gap:10,transition:"all .2s",border:Ae?"2px solid #0ba0cd":"2px solid #e2e8f0",background:Ae?"#e0f2fe":"white",color:Ae?"#0369a1":"#334155"},children:[q.image&&a.jsx("img",{src:De(q.image),alt:we,style:{width:28,height:28,borderRadius:6,objectFit:"cover"},onError:He=>He.target.style.display="none"}),a.jsx("span",{children:we}),q.price&&a.jsxs("span",{style:{color:"#0ba0cd",fontWeight:700},children:["₹",q.price]})]},q.key)})})]})})(),a.jsxs("div",{style:{marginBottom:"1.25rem"},children:[a.jsx("label",{style:{display:"block",fontWeight:700,marginBottom:".4rem",color:"#1f3a87",fontSize:".85rem",textTransform:"uppercase",letterSpacing:".5px"},children:"Quantity"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,flexWrap:"wrap"},children:[a.jsxs("div",{className:"pd-qty-wrap",children:[a.jsx("button",{className:"pd-qty-btn",onClick:()=>Te(-1),children:"−"}),a.jsx("input",{type:"number",className:"pd-qty-val",value:C,min:"1",max:c.stock||99,onChange:w=>E(Math.max(1,Math.min(c.stock||99,parseInt(w.target.value)||1)))}),a.jsx("button",{className:"pd-qty-btn",onClick:()=>Te(1),children:"+"})]}),C>1&&a.jsxs("div",{style:{background:"linear-gradient(135deg,#1f3a87,#0ba0cd)",color:"#fff",padding:"8px 16px",borderRadius:8,fontSize:13,fontWeight:700},children:[C," × ₹",fe.toFixed(2)," = ",a.jsxs("span",{style:{fontSize:16},children:["₹",Z]})]})]}),c.stock>0&&c.stock<=20&&a.jsxs("div",{style:{marginTop:6,color:"#d97706",fontSize:13,fontWeight:600},children:["⚠️ Only ",c.stock," left in stock!"]})]}),a.jsxs("div",{style:{display:"flex",gap:"1rem",marginBottom:"1rem",flexWrap:"wrap"},children:[a.jsx("button",{onClick:Xt,disabled:c.stock<=0,style:{flex:1,minWidth:140,padding:"1.1rem 2rem",background:"linear-gradient(135deg,#0ba0cd,#1f3a87)",color:"#fff",border:"none",borderRadius:".5rem",fontWeight:700,fontSize:"1rem",cursor:c.stock<=0?"not-allowed":"pointer",opacity:c.stock<=0?.5:1,transition:"all .3s",textTransform:"uppercase",boxShadow:"0 4px 15px rgba(31,58,135,.2)"},onMouseEnter:w=>{c.stock>0&&(w.currentTarget.style.transform="translateY(-2px)",w.currentTarget.style.boxShadow="0 6px 20px rgba(31,58,135,.35)")},onMouseLeave:w=>{w.currentTarget.style.transform="translateY(0)",w.currentTarget.style.boxShadow="0 4px 15px rgba(31,58,135,.2)"},children:"🛒 Add to Cart"}),a.jsx("button",{onClick:Ea,disabled:c.stock<=0,style:{flex:1,minWidth:120,padding:"1.1rem 2rem",background:"#fff",color:"#1f3a87",border:"2.5px solid #1f3a87",borderRadius:".5rem",fontWeight:700,fontSize:"1rem",cursor:c.stock<=0?"not-allowed":"pointer",opacity:c.stock<=0?.5:1,transition:"all .3s",textTransform:"uppercase"},onMouseEnter:w=>{c.stock>0&&(w.currentTarget.style.background="#1f3a87",w.currentTarget.style.color="#fff",w.currentTarget.style.transform="translateY(-2px)")},onMouseLeave:w=>{w.currentTarget.style.background="#fff",w.currentTarget.style.color="#1f3a87",w.currentTarget.style.transform="translateY(0)"},children:"💳 Buy Now"})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:".6rem",padding:"1rem",background:"#f8f9fa",borderRadius:".75rem"},children:["✓ 7 Days Replacement","✓ Cash on Delivery","✓ Secure Payment","✓ Free Delivery"].map(w=>a.jsx("div",{style:{fontSize:".82rem",color:"#495057",fontWeight:500},children:w},w))}),a.jsxs("div",{style:{marginTop:"1rem",padding:"1rem",background:"#f0f4f8",borderRadius:".5rem",border:"1px solid #e2e8f0"},children:[a.jsx("span",{style:{fontSize:".9rem",color:"#666",marginRight:".5rem"},children:"📂 Category:"}),a.jsx("span",{onClick:()=>s(`/categories/${f}`),style:{color:"#0ba0cd",cursor:"pointer",fontWeight:600,textDecoration:"underline",fontSize:".9rem"},children:x||"Uncategorized"})]})]})]}),wa.length>0&&a.jsxs("div",{style:{background:"#fff",borderRadius:".75rem",padding:28,marginBottom:"2rem",boxShadow:"0 4px 20px rgba(0,0,0,.06)",border:"1px solid #f1f5f9"},children:[a.jsx("h2",{style:{fontSize:"1.25rem",fontWeight:800,color:"#0f172a",marginBottom:20},children:"📋 Technical Specifications"}),a.jsx("table",{className:"pd-specs-tbl",children:a.jsx("tbody",{children:wa.map((w,H)=>a.jsxs("tr",{children:[a.jsxs("td",{children:[a.jsx("span",{style:{marginRight:6},children:w.icon}),w.label]}),a.jsx("td",{children:w.value})]},H))})})]}),a.jsx("div",{style:{background:"#fff",borderRadius:".75rem",padding:"2rem",marginBottom:"2rem",boxShadow:"0 4px 20px rgba(0,0,0,.06)"},children:a.jsx(My,{productId:l})}),u.length>0&&a.jsxs("div",{style:{background:"#fff",borderRadius:".75rem",padding:"2rem",boxShadow:"0 4px 20px rgba(0,0,0,.06)"},children:[a.jsx("h2",{style:{fontSize:"1.75rem",fontWeight:700,textAlign:"center",marginBottom:".5rem",color:"#1f3a87",textTransform:"uppercase"},children:"✨ You Might Also Like"}),a.jsxs("p",{style:{textAlign:"center",color:"#94a3b8",fontSize:14,marginBottom:0},children:[u.length," related products"]}),a.jsx("div",{className:"pd-related-grid",children:u.map(w=>{const H=w.old_price&&w.price?Math.round((1-w.price/w.old_price)*100):0,q=parseFloat(w.rating)||0,oe=w.seo_url||w.slug||w.id;return a.jsxs("div",{className:"pd-rel-card",onClick:()=>{s(`/product/${oe}`),window.scrollTo(0,0)},children:[a.jsxs("div",{style:{position:"relative"},children:[H>0&&a.jsxs("div",{style:{position:"absolute",top:8,left:8,background:"linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",color:"#fff",fontSize:11,fontWeight:900,width:48,height:48,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",zIndex:2,boxShadow:"0 4px 12px rgba(220, 38, 38, 0.3)",flexDirection:"column"},children:[a.jsxs("span",{style:{fontSize:16,fontWeight:900,lineHeight:1},children:[H,"%"]}),a.jsx("span",{style:{fontSize:9,fontWeight:700,letterSpacing:.5},children:"OFF"})]}),a.jsx("div",{style:{aspectRatio:"1",background:"#f8f9fa",borderRadius:".5rem",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:".75rem",overflow:"hidden",padding:"1rem"},children:a.jsx("img",{src:De(w.image)||"https://via.placeholder.com/200?text=Product",alt:w.name,style:{maxWidth:"100%",maxHeight:"100%",objectFit:"contain"},onError:we=>we.target.src="https://via.placeholder.com/200?text=Product"})})]}),w.category_name&&a.jsx("span",{style:{fontSize:11,color:"#0ba0cd",fontWeight:700,textTransform:"uppercase",letterSpacing:.5},children:w.category_name}),a.jsx("h5",{style:{fontWeight:600,color:"#1f3a87",margin:".4rem 0 .5rem",fontSize:".9rem",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",lineHeight:1.4,flex:1},children:w.name}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6,marginBottom:8},children:[a.jsx("div",{style:{display:"flex",gap:1},children:[1,2,3,4,5].map(we=>a.jsx("span",{style:{fontSize:15,color:we<=Math.round(q)?"#f59e0b":"#d1d5db",lineHeight:1},children:"★"},we))}),q>0?a.jsx("span",{style:{fontSize:12,color:"#64748b",fontWeight:600},children:q.toFixed(1)}):a.jsx("span",{style:{fontSize:12,color:"#94a3b8"},children:"No reviews"}),w.review_count>0&&a.jsxs("span",{style:{fontSize:11,color:"#94a3b8"},children:["(",w.review_count,")"]})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:4,marginBottom:".5rem"},children:[a.jsxs("span",{style:{fontSize:"1.2rem",fontWeight:800,color:"#0ba0cd"},children:["₹",w.price]}),w.old_price&&a.jsxs("span",{style:{fontSize:12,textDecoration:"line-through",color:"#aaa"},children:["₹",w.old_price]})]}),a.jsx("span",{style:{fontSize:11,fontWeight:600,color:w.stock>0?"#16a34a":"#dc2626",marginBottom:".6rem",display:"block"},children:w.stock>0?"✓ In Stock":"✕ Out of Stock"}),a.jsx("button",{style:{width:"100%",padding:".7rem",background:"linear-gradient(135deg,#0ba0cd,#1f3a87)",color:"#fff",border:"none",borderRadius:".5rem",fontWeight:700,cursor:"pointer",fontSize:".82rem",textTransform:"uppercase",letterSpacing:.5,marginTop:"auto"},children:"View Details →"})]},w.id)})})]})]})]})}var Dy=["color","size","title","className"];function Vc(){return Vc=Object.assign?Object.assign.bind():function(l){for(var s=1;s<arguments.length;s++){var c=arguments[s];for(var d in c)({}).hasOwnProperty.call(c,d)&&(l[d]=c[d])}return l},Vc.apply(null,arguments)}function Ly(l,s){if(l==null)return{};var c,d,u=By(l,s);if(Object.getOwnPropertySymbols){var p=Object.getOwnPropertySymbols(l);for(d=0;d<p.length;d++)c=p[d],s.indexOf(c)===-1&&{}.propertyIsEnumerable.call(l,c)&&(u[c]=l[c])}return u}function By(l,s){if(l==null)return{};var c={};for(var d in l)if({}.hasOwnProperty.call(l,d)){if(s.indexOf(d)!==-1)continue;c[d]=l[d]}return c}var Eg=h.forwardRef(function(l,s){var c=l.color,d=c===void 0?"currentColor":c,u=l.size,p=u===void 0?"1em":u,x=l.title,y=x===void 0?null:x,f=l.className,g=f===void 0?"":f,b=Ly(l,Dy);return ht.createElement("svg",Vc({ref:s,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:p,height:p,fill:d,className:["bi","bi-heart-fill",g].filter(Boolean).join(" ")},b),y?ht.createElement("title",null,y):null,ht.createElement("path",{fillRule:"evenodd",d:"M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"}))});Eg.propTypes={color:Ge.string,size:Ge.oneOfType([Ge.string,Ge.number]),title:Ge.string,className:Ge.string};var Uy=["color","size","title","className"];function Qc(){return Qc=Object.assign?Object.assign.bind():function(l){for(var s=1;s<arguments.length;s++){var c=arguments[s];for(var d in c)({}).hasOwnProperty.call(c,d)&&(l[d]=c[d])}return l},Qc.apply(null,arguments)}function Hy(l,s){if(l==null)return{};var c,d,u=qy(l,s);if(Object.getOwnPropertySymbols){var p=Object.getOwnPropertySymbols(l);for(d=0;d<p.length;d++)c=p[d],s.indexOf(c)===-1&&{}.propertyIsEnumerable.call(l,c)&&(u[c]=l[c])}return u}function qy(l,s){if(l==null)return{};var c={};for(var d in l)if({}.hasOwnProperty.call(l,d)){if(s.indexOf(d)!==-1)continue;c[d]=l[d]}return c}var Tg=h.forwardRef(function(l,s){var c=l.color,d=c===void 0?"currentColor":c,u=l.size,p=u===void 0?"1em":u,x=l.title,y=x===void 0?null:x,f=l.className,g=f===void 0?"":f,b=Hy(l,Uy);return ht.createElement("svg",Qc({ref:s,xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 16 16",width:p,height:p,fill:d,className:["bi","bi-star-fill",g].filter(Boolean).join(" ")},b),y?ht.createElement("title",null,y):null,ht.createElement("path",{d:"M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"}))});Tg.propTypes={color:Ge.string,size:Ge.oneOfType([Ge.string,Ge.number]),title:Ge.string,className:Ge.string};const Yy=({onAddToCart:l=()=>{}})=>{const[s,c]=h.useState("newest"),[d,u]=h.useState([]),[p,x]=h.useState([]),[y,f]=h.useState([]),[g,b]=h.useState("all"),[j,k]=h.useState([]),[D,W]=h.useState("all"),[V,C]=h.useState(""),[E,T]=h.useState(""),[I,O]=h.useState(!0),[z,re]=h.useState(!1),[R,A]=h.useState(12),Y=h.useRef(null),le=ja();h.useEffect(()=>{const S=new URLSearchParams(le.search).get("category")||"all";b(S),A(12)},[le.search]),h.useEffect(()=>{const ae=setTimeout(()=>{T(V)},500);return()=>clearTimeout(ae)},[V]),h.useEffect(()=>{je(),Ne()},[]),h.useEffect(()=>{Se(),A(12)},[s,g,D,E]),h.useEffect(()=>{const ae=new IntersectionObserver(J=>{J[0].isIntersecting&&!z&&p.length<d.length&&(re(!0),setTimeout(()=>{A(S=>S+12),re(!1)},300))},{threshold:.1});return Y.current&&ae.observe(Y.current),()=>{Y.current&&ae.unobserve(Y.current)}},[z,p.length,d.length]),h.useEffect(()=>{x(d.slice(0,R))},[d,R]);const je=async()=>{try{const J=await(await fetch(`${mt}/categories.php`)).json();J.success&&f(J.data)}catch(ae){console.error("Error fetching categories:",ae)}},Ne=async()=>{try{const J=await(await fetch(`${mt}/brands.php`)).json();J.success?k(J.data||[]):k(JSON.parse(localStorage.getItem("brands")||"[]"))}catch{const J=JSON.parse(localStorage.getItem("brands")||"[]");k(J||[])}},K=(ae,J)=>{const S=[...ae];switch(J){case"price-low":return S.sort((L,ee)=>parseFloat(L.price||0)-parseFloat(ee.price||0));case"price-high":return S.sort((L,ee)=>parseFloat(ee.price||0)-parseFloat(L.price||0));case"rating":return S.sort((L,ee)=>parseFloat(ee.rating||0)-parseFloat(L.rating||0));case"name":return S.sort((L,ee)=>(L.name||"").localeCompare(ee.name||""));default:return S.sort((L,ee)=>{const de=new Date(L.created_at||L.createdAt||0);return new Date(ee.created_at||ee.createdAt||0)-de})}},Se=async()=>{O(!0);try{let ae=`${mt}/products.php?sortBy=${s}`;g&&g!=="all"&&(ae+=`&category=${encodeURIComponent(g)}`),D&&D!=="all"&&(ae+=`&brand=${encodeURIComponent(D)}`),E&&(ae+=`&search=${encodeURIComponent(E)}`);const S=await(await fetch(ae)).json();if(S.success){let L=S.data;if(D&&D!=="all"){const ee=D.toLowerCase().trim();L=L.filter(de=>(de.brand||de.brand_name||de.manufacturer||"").toString().toLowerCase().trim()===ee)}if(g&&g!=="all"){const ee=g.toLowerCase().trim();L.every(X=>(X.category_slug||X.category||"").toString().toLowerCase().trim()===ee)||(L=L.filter(X=>{const fe=(X.category_slug||X.category||"").toString().toLowerCase().trim(),Z=(X.category_name||"").toString().toLowerCase().trim();return fe===ee||Z===ee}))}if(E&&E.trim()!==""){const ee=E.toLowerCase().trim(),de=L.some(X=>(X.name||"").toLowerCase().includes(ee)||(X.description||"").toLowerCase().includes(ee));L.length===S.data.length&&(L=L.filter(X=>(X.name||"").toLowerCase().includes(ee)||(X.description||"").toLowerCase().includes(ee)||(X.category_name||"").toLowerCase().includes(ee)||(X.brand||X.brand_name||"").toLowerCase().includes(ee)))}L=K(L,s),u(L)}else u([])}catch(ae){console.error("Error fetching products:",ae),u([])}finally{O(!1)}},xe=ae=>{const J=ae.seo_url||ae.slug||ae.id;window.location.href=`/product/${J}`},F=(ae,J)=>{ae.stopPropagation(),l(J)},se=()=>{b("all"),window.history.pushState({},"","/shop")},me=y.find(ae=>ae.slug===g||ae.name?.toLowerCase()===g?.toLowerCase())?.name;return a.jsxs("div",{className:"shop-page",style:{minHeight:"100vh",background:"#f5f7fa",paddingTop:"40px",paddingBottom:"60px"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"shop-container",children:[a.jsxs("div",{className:"shop-header",children:[a.jsx("h1",{children:me?`${me} Products`:"Shop All Products"}),a.jsx("p",{children:"Browse our complete collection of electrical products"})]}),g!=="all"&&me&&a.jsxs("div",{style:{marginBottom:"16px",display:"flex",alignItems:"center",gap:"10px"},children:[a.jsx("span",{style:{color:"#64748b",fontSize:"14px"},children:"Filtering by:"}),a.jsxs("span",{className:"active-filter-tag",children:["📁 ",me,a.jsx("button",{onClick:se,title:"Clear filter",children:"×"})]})]}),a.jsxs("div",{className:"filter-section",children:[a.jsxs("div",{className:"filter-group",children:[a.jsx("label",{children:"Search"}),a.jsx("input",{type:"text",placeholder:"Search products...",value:V,onChange:ae=>C(ae.target.value)})]}),a.jsxs("div",{className:"filter-group",children:[a.jsx("label",{children:"Category"}),a.jsxs("select",{value:g,onChange:ae=>{b(ae.target.value),ae.target.value!=="all"?window.history.pushState({},"",`/shop?category=${ae.target.value}`):window.history.pushState({},"","/shop")},children:[a.jsx("option",{value:"all",children:"All Categories"}),y.map(ae=>a.jsx("option",{value:ae.slug,children:ae.name},ae.id))]})]}),a.jsxs("div",{className:"filter-group",children:[a.jsx("label",{children:"Brand"}),a.jsxs("select",{value:D,onChange:ae=>W(ae.target.value),children:[a.jsx("option",{value:"all",children:"All Brands"}),j&&j.length>0&&j.map(ae=>a.jsx("option",{value:ae.name,children:ae.name},ae.id))]})]}),a.jsxs("div",{className:"filter-group",children:[a.jsx("label",{children:"Sort By"}),a.jsxs("select",{value:s,onChange:ae=>c(ae.target.value),children:[a.jsx("option",{value:"newest",children:"Newest First"}),a.jsx("option",{value:"price-low",children:"Price: Low to High"}),a.jsx("option",{value:"price-high",children:"Price: High to Low"}),a.jsx("option",{value:"rating",children:"Top Rated"}),a.jsx("option",{value:"name",children:"Name A-Z"})]})]}),a.jsx("div",{className:"filter-spacer"}),a.jsxs("div",{className:"product-count",children:["Found: ",a.jsx("strong",{children:d.length})," products"]})]}),I?a.jsx("div",{className:"loading-spinner",children:a.jsx("div",{className:"spinner"})}):p.length>0?a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"products-grid",children:p.map(ae=>{const J=ae.discount_percentage>0?ae.discount_percentage:Ty(ae.old_price||ae.compare_price,ae.price);return a.jsxs("div",{className:"product-card",onClick:()=>xe(ae),children:[a.jsxs("div",{className:"product-image-wrapper",children:[a.jsx("img",{src:De(ae.image)||"https://via.placeholder.com/280x200?text=Product",alt:ae.name,className:"product-image",onError:S=>S.target.src="https://via.placeholder.com/280x200?text=Product"}),J>0&&a.jsxs("div",{className:"discount-badge",children:[a.jsxs("div",{className:"discount-percent",children:[J,"%"]}),a.jsx("div",{className:"discount-label",children:"OFF"})]}),ae.is_bestseller&&a.jsx("div",{className:"bestseller-badge",children:"BESTSELLER"}),a.jsx("button",{className:"wishlist-btn",onClick:S=>S.stopPropagation(),title:"Add to wishlist",children:a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"20",height:"20",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})})]}),a.jsxs("div",{className:"product-body",children:[a.jsx("div",{className:"product-category",children:ae.category_name}),a.jsx("h5",{className:"product-name",children:ae.name}),a.jsxs("div",{className:"product-rating",children:[a.jsx("div",{className:"stars",children:[...Array(5)].map((S,L)=>a.jsx("span",{children:L<Math.floor(ae.rating||0)?"★":"☆"},L))}),a.jsx("span",{className:"rating-count",children:ae.rating||0})]}),a.jsxs("div",{className:"product-price-section",children:[a.jsxs("span",{className:"product-price",children:["₹",parseFloat(ae.price).toFixed(2)]}),(ae.old_price||ae.compare_price)&&a.jsxs("span",{className:"product-old-price",children:["₹",parseFloat(ae.old_price||ae.compare_price).toFixed(2)]}),J>0&&a.jsxs("div",{className:"product-savings",children:["Save ",_y(ae.old_price||ae.compare_price,ae.price)]})]}),a.jsx("div",{children:a.jsx("span",{className:`product-status ${ae.status==="In Stock"?"status-in-stock":ae.status==="Low Stock"?"status-low-stock":"status-out-of-stock"}`,children:ae.status})}),a.jsx("button",{className:"add-to-cart-btn",onClick:S=>F(S,ae),disabled:ae.status==="Out of Stock",children:ae.status==="Out of Stock"?"Out of Stock":"Add to Cart"})]})]},ae.id)})}),p.length<d.length&&a.jsx("div",{ref:Y,style:{display:"flex",justifyContent:"center",padding:"40px 20px",marginTop:"20px"},children:a.jsxs("div",{style:{textAlign:"center"},children:[a.jsx("div",{className:"spinner",style:{width:"40px",height:"40px",margin:"0 auto 15px"}}),a.jsx("p",{style:{color:"#64748b",fontSize:"14px",margin:0},children:"Loading more products..."})]})}),p.length===d.length&&d.length>0&&a.jsxs("div",{style:{textAlign:"center",padding:"40px 20px",color:"#64748b",fontSize:"14px"},children:["✅ All ",d.length," products loaded"]})]}):a.jsxs("div",{className:"empty-state",children:[a.jsx("h4",{children:"No Products Found"}),a.jsx("p",{children:"Try adjusting your filters or search terms"})]})]})]})},Fy=()=>{const l=Mt(),[s,c]=h.useState([]);h.useEffect(()=>{const f=JSON.parse(localStorage.getItem("cart")||"[]");c(f)},[]);const d=(f,g)=>{if(g<1)return;const b=[...s];b[f].quantity=g,c(b),localStorage.setItem("cart",JSON.stringify(b))},u=f=>{const g=s.filter((b,j)=>j!==f);c(g),localStorage.setItem("cart",JSON.stringify(g))},p=s.reduce((f,g)=>f+g.price*g.quantity,0),x=p>500?0:50,y=p+x;return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"cart-page",children:a.jsxs("div",{className:"cart-container",children:[a.jsx("h1",{children:"🛒 Shopping Cart"}),s.length===0?a.jsxs("div",{className:"empty-cart",children:[a.jsx("h2",{children:"Cart is Empty"}),a.jsx("button",{className:"btn-checkout",onClick:()=>l("/shop"),children:"Go to Shop"})]}):a.jsxs("div",{className:"cart-content",children:[a.jsx("div",{className:"cart-items",children:s.map((f,g)=>a.jsxs("div",{className:"cart-item",children:[a.jsx("img",{src:f.image,alt:f.name}),a.jsxs("div",{className:"item-details",children:[a.jsx("h3",{children:f.name}),a.jsxs("p",{className:"item-price",children:["₹",f.price]})]}),a.jsxs("div",{className:"quantity-control",children:[a.jsx("button",{onClick:()=>d(g,f.quantity-1),children:"-"}),a.jsx("span",{children:f.quantity}),a.jsx("button",{onClick:()=>d(g,f.quantity+1),children:"+"})]}),a.jsx("button",{className:"btn-remove",onClick:()=>u(g),children:"Remove"})]},g))}),a.jsxs("div",{className:"order-summary",children:[a.jsx("h2",{children:"Order Summary"}),a.jsxs("div",{className:"summary-row",children:[a.jsx("span",{children:"Subtotal"}),a.jsxs("span",{children:["₹",p]})]}),a.jsxs("div",{className:"summary-row",children:[a.jsx("span",{children:"Shipping"}),a.jsx("span",{children:x===0?"FREE":`₹${x}`})]}),a.jsxs("div",{className:"summary-total",children:[a.jsx("span",{children:"Total"}),a.jsxs("span",{children:["₹",y]})]}),a.jsx("button",{className:"btn-checkout",onClick:()=>l("/checkout"),children:"Checkout"}),a.jsx("button",{className:"btn-continue",onClick:()=>l("/shop"),children:"Continue Shopping"})]})]})]})})]})},Py=()=>{const l=Mt(),[s,c]=h.useState([]),[d,u]=h.useState("cod"),[p,x]=h.useState(0),[y,f]=h.useState(!1),[g,b]=h.useState(!1),[j,k]=h.useState(""),[D,W]=h.useState(""),[V,C]=h.useState(""),[E,T]=h.useState(""),[I,O]=h.useState(""),[z,re]=h.useState(!1),[R,A]=h.useState(!1),[Y,le]=h.useState(!1),[je,Ne]=h.useState("login"),K=[{type:"Home",name:"John Doe",address:"123, Main Street, Apartment 4B",city:"Mumbai",state:"Maharashtra",pincode:"400001",phone:"+91 98765 43210"},{type:"Office",name:"John Doe",address:"456, Business Park, Tower A",city:"Mumbai",state:"Maharashtra",pincode:"400051",phone:"+91 98765 43210"}];h.useEffect(()=>{const S=JSON.parse(localStorage.getItem("cart")||"[]");if(S.length===0){alert("⚠️ Your cart is empty!"),l("/cart");return}c(S);const L=localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId");b(L)},[l]);const Se=async S=>{S.preventDefault(),A(!0);try{const ee=await(await fetch(`${he}/login.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:j,password:D})})).json();ee.success?(localStorage.setItem("userLoggedIn","true"),localStorage.setItem("userId",ee.user.id),localStorage.setItem("userName",ee.user.name),localStorage.setItem("userEmail",ee.user.email),b(!0),alert("✅ Login successful!")):alert("❌ "+(ee.message||"Login failed"))}catch(L){console.error("Login error:",L),alert("❌ Login failed. Please try again.")}finally{A(!1)}},xe=async S=>{S.preventDefault(),A(!0);try{const ee=await(await fetch(`${he}/register.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:V,email:E,password:I})})).json();ee.success?(alert("✅ Account created successfully! Please login."),re(!1),C(""),T(""),O("")):alert("❌ "+(ee.message||"Signup failed"))}catch(L){console.error("Signup error:",L),alert("❌ Signup failed. Please try again.")}finally{A(!1)}},F=s.reduce((S,L)=>S+L.price*L.quantity,0),se=F>500?0:50,me=Math.round(F*.18),ae=F+se+me,J=async()=>{if(!y){if(!g){le(!0),Ne("login");return}f(!0);try{const S=K[p];console.log("🔍 Testing server connection...");try{const Te=await(await fetch(testUrl)).json();console.log("✅ Server is reachable:",Te)}catch{console.error("❌ Server NOT reachable!"),alert(`❌ Backend server is not running!

Please check:
1. XAMPP/WAMP Apache is running
2. MySQL is running
3. Project is in correct folder`),f(!1);return}const L={user_id:3,total_amount:ae,payment_method:d.toUpperCase(),payment_status:d==="cod"?"Pending":"Paid",status:"Pending",shipping_address:S.address,shipping_city:S.city,shipping_state:S.state,shipping_pincode:S.pincode,items:s.map(Z=>({product_id:Z.id||1,quantity:Z.quantity,price:Z.price})),notes:`Payment: ${d.toUpperCase()}, Type: ${S.type}`};console.log("📤 Sending order:",L);const ee=`${he}/orders.php`;console.log("🌐 API URL:",ee);const de=await fetch(ee,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(L),mode:"cors"});console.log("📥 Response Status:",de.status),console.log("📥 Response Headers:",Object.fromEntries([...de.headers.entries()]));const X=await de.text();if(console.log("📄 Raw Response:",X),!X||X.trim()==="")throw new Error("Empty response from server - Check backend logs");let fe;try{fe=JSON.parse(X)}catch(Z){console.error("❌ JSON Parse Error:",Z),console.error("❌ Response was:",X),alert(`Server returned invalid response:

`+X.substring(0,200)),f(!1);return}if(console.log("✅ Parsed Result:",fe),fe.success){const Z={id:fe.order_number,date:new Date().toISOString(),items:s,total:ae,status:"Pending"},Te=JSON.parse(localStorage.getItem("orders")||"[]");Te.unshift(Z),localStorage.setItem("orders",JSON.stringify(Te)),localStorage.removeItem("cart"),alert(`🎉 Order placed successfully!

Order Number: ${fe.order_number}

Check Admin Panel!`),l("/my-orders")}else alert("❌ Error: "+fe.message),f(!1)}catch(S){console.error("❌ Full Error:",S),console.error("❌ Error Name:",S.name),console.error("❌ Error Message:",S.message);let L=`❌ Failed to place order!

`;S.name==="TypeError"&&S.message.includes("fetch")?(L+=`Network Error - Server not reachable!

`,L+=`Please check:
`,L+=`1. XAMPP/WAMP is running
`,L+=`2. Apache & MySQL are started
`,L+=`3. Project folder is correct
`,L+="4. URL: http://localhost/elecrifit/"):L+=S.message,alert(L),f(!1)}}};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"checkout-page",children:a.jsxs("div",{className:"checkout-container",children:[a.jsxs("div",{style:{marginBottom:"1.5rem"},children:[a.jsx("h1",{style:{margin:0,background:"linear-gradient(135deg, #667eea, #764ba2)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",fontSize:"2.6rem",fontWeight:"800"},children:"🛍️ Checkout"}),a.jsxs("p",{style:{margin:"0.75rem 0 0 0",color:"#6c757d",fontSize:"1rem"},children:["Already a customer?"," ",a.jsx("button",{onClick:()=>{Ne("login"),le(!0)},style:{border:"none",background:"transparent",color:"#667eea",fontWeight:"700",cursor:"pointer",textDecoration:"underline",padding:0},children:"Sign In"})," ","or"," ",a.jsx("button",{onClick:()=>{Ne("signup"),le(!0)},style:{border:"none",background:"transparent",color:"#667eea",fontWeight:"700",cursor:"pointer",textDecoration:"underline",padding:0},children:"Sign Up"})," ","to complete checkout."]})]}),a.jsxs("div",{className:"checkout-content",style:{opacity:1,pointerEvents:"auto",filter:"none"},children:[a.jsxs("div",{children:[a.jsxs("div",{className:"checkout-card",children:[a.jsx("h2",{children:"📍 Delivery Address"}),K.map((S,L)=>a.jsxs("div",{className:`saved-address ${p===L?"selected":""}`,onClick:()=>x(L),children:[a.jsx("input",{type:"radio",checked:p===L,readOnly:!0}),a.jsxs("h5",{children:[S.type," - ",S.name]}),a.jsx("p",{children:S.address}),a.jsxs("p",{children:[S.city,", ",S.state," - ",S.pincode]}),a.jsxs("p",{children:["📞 ",S.phone]})]},L))]}),a.jsxs("div",{className:"checkout-card",children:[a.jsx("h2",{children:"💳 Payment Method"}),[{value:"cod",label:"Cash on Delivery",icon:"💵"},{value:"upi",label:"UPI Payment",icon:"📱"},{value:"card",label:"Credit/Debit Card",icon:"💳"},{value:"wallet",label:"Digital Wallet",icon:"👛"}].map(S=>a.jsxs("div",{className:`payment-option ${d===S.value?"selected":""}`,onClick:()=>u(S.value),children:[a.jsx("input",{type:"radio",checked:d===S.value,readOnly:!0}),a.jsx("div",{className:"payment-icon",children:S.icon}),a.jsx("div",{children:a.jsx("strong",{children:S.label})})]},S.value))]})]}),a.jsxs("div",{className:"order-summary-box",children:[a.jsx("h2",{children:"📋 Order Summary"}),s.map((S,L)=>a.jsxs("div",{className:"summary-item",children:[a.jsx("img",{src:S.image||"https://via.placeholder.com/60",alt:S.name,onError:ee=>ee.target.src="https://via.placeholder.com/60?text=No+Image"}),a.jsxs("div",{children:[a.jsx("div",{children:S.name}),a.jsxs("small",{children:["Qty: ",S.quantity," × ₹",S.price]}),a.jsxs("div",{style:{marginTop:"0.5rem",fontWeight:"600"},children:["₹",S.price*S.quantity]})]})]},L)),a.jsxs("div",{className:"summary-row",children:[a.jsx("span",{children:"Subtotal"}),a.jsxs("span",{children:["₹",F]})]}),a.jsxs("div",{className:"summary-row",children:[a.jsx("span",{children:"Shipping"}),a.jsx("span",{children:se===0?"FREE 🎉":`₹${se}`})]}),a.jsxs("div",{className:"summary-row",children:[a.jsx("span",{children:"Tax (18%)"}),a.jsxs("span",{children:["₹",me]})]}),a.jsxs("div",{className:"summary-total",children:[a.jsx("span",{children:"Total"}),a.jsxs("span",{children:["₹",ae]})]}),a.jsx("button",{className:"btn-place-order",onClick:J,disabled:y,children:y?"⏳ Placing Order...":"🎉 Place Order"}),a.jsx("div",{className:"security-badge",children:"🔒 100% Safe & Secure Payment"})]})]})]})}),Y&&a.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.55)",zIndex:9999,display:"flex",justifyContent:"center",alignItems:"center",padding:"1rem"},onClick:()=>le(!1),children:a.jsxs("div",{style:{width:"100%",maxWidth:"420px",background:"white",borderRadius:"15px",padding:"2rem",boxShadow:"0 25px 45px rgba(0,0,0,0.25)"},onClick:S=>S.stopPropagation(),children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"1.25rem"},children:[a.jsx("h2",{style:{margin:0,fontSize:"1.45rem",color:"#212529"},children:je==="login"?"Sign In":"Register"}),a.jsx("button",{onClick:()=>le(!1),style:{background:"none",border:"none",color:"#888",fontSize:"1rem",cursor:"pointer"},children:"✕"})]}),je==="login"?a.jsxs("form",{onSubmit:Se,style:{display:"flex",flexDirection:"column",gap:"0.9rem"},children:[a.jsx("input",{type:"email",value:j,onChange:S=>k(S.target.value),required:!0,placeholder:"Email",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),a.jsx("input",{type:"password",value:D,onChange:S=>W(S.target.value),required:!0,placeholder:"Password",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),a.jsx("button",{type:"submit",disabled:R,style:{padding:"0.8rem",borderRadius:"0.6rem",border:"none",color:"white",background:"#667eea",cursor:"pointer"},children:R?"⏳ Signing in...":"🔑 Sign In"})]}):a.jsxs("form",{onSubmit:xe,style:{display:"flex",flexDirection:"column",gap:"0.9rem"},children:[a.jsx("input",{type:"text",value:V,onChange:S=>C(S.target.value),required:!0,placeholder:"Full Name",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),a.jsx("input",{type:"email",value:E,onChange:S=>T(S.target.value),required:!0,placeholder:"Email",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),a.jsx("input",{type:"password",value:I,onChange:S=>O(S.target.value),required:!0,minLength:"6",placeholder:"Password",style:{padding:"0.8rem",borderRadius:"0.6rem",border:"1px solid #d0d6e4"}}),a.jsx("button",{type:"submit",disabled:R,style:{padding:"0.8rem",borderRadius:"0.6rem",border:"none",color:"white",background:"#28a745",cursor:"pointer"},children:R?"⏳ Creating...":"📝 Create Account"})]}),a.jsx("div",{style:{marginTop:"1rem",textAlign:"center",color:"#5f646e"},children:je==="login"?a.jsxs(a.Fragment,{children:["Don't have an account? ",a.jsx("button",{type:"button",onClick:()=>Ne("signup"),style:{color:"#667eea",border:"none",background:"none",cursor:"pointer",fontWeight:"700"},children:"Sign up"})]}):a.jsxs(a.Fragment,{children:["Already have an account? ",a.jsx("button",{type:"button",onClick:()=>Ne("login"),style:{color:"#667eea",border:"none",background:"none",cursor:"pointer",fontWeight:"700"},children:"Sign in"})]})})]})})]})},$y=()=>{const l=Mt(),[s]=sg(),[c,d]=h.useState([]),[u,p]=h.useState("all"),[x,y]=h.useState(null),[f,g]=h.useState(!1),[b,j]=h.useState("orders"),[k,D]=h.useState({name:"",email:"",phone:"",address:""}),[W,V]=h.useState(!1),[C,E]=h.useState(!1);h.useEffect(()=>{const R=s.get("tab");R==="profile"?j("profile"):R==="orders"&&j("orders"),T(),I()},[s]);const T=async()=>{g(!0);try{const R=localStorage.getItem("userId")||1,Y=await(await fetch(`${he}/orders.php?user_id=${R}`)).json();if(Y.success){let le=Y.data;u!=="all"&&(le=le.filter(je=>je.status===u)),d(le)}}catch(R){console.error("Error loading orders:",R)}finally{g(!1)}},I=async()=>{try{const R=localStorage.getItem("userId")||1,Y=await(await fetch(`${he}/users.php?id=${R}`)).json();if(Y.success&&Y.data){const le=Y.data;D({name:le.name||"",email:le.email||"",phone:le.phone||"",address:le.address||""})}}catch(R){console.error("Error loading user profile:",R);const A=localStorage.getItem("userName")||"",Y=localStorage.getItem("userEmail")||"";D(le=>({...le,name:A,email:Y}))}},O=async R=>{R.preventDefault(),E(!0);try{const A=localStorage.getItem("userId")||1,le=await(await fetch(`${he}/users.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:A,...k})})).json();le.success?(alert("✅ Profile updated successfully!"),localStorage.setItem("userName",k.name),V(!1)):alert("Error: "+le.message)}catch(A){console.error("Error updating profile:",A),alert("Failed to update profile!")}finally{E(!1)}},z=async R=>{if(window.confirm("Are you sure you want to cancel this order?"))try{const Y=await(await fetch(`${he}/orders.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:R,status:"Cancelled"})})).json();Y.success?(alert("✅ Order cancelled successfully!"),T()):alert("Error: "+Y.message)}catch(A){console.error("Failed to cancel order:",A),alert("Failed to cancel order!")}},re=async R=>{try{const Y=await(await fetch(`${he}/orders.php?id=${R}`)).json();if(Y.success&&Y.data.items){const le=JSON.parse(localStorage.getItem("cart")||"[]");Y.data.items.forEach(je=>{le.push({id:je.product_id,name:je.product_name,price:je.price,quantity:je.quantity,image:je.product_image})}),localStorage.setItem("cart",JSON.stringify(le)),alert("✅ Items added to cart!"),l("/cart")}}catch(A){console.error("Failed to reorder:",A),alert("Failed to add items to cart!")}};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"account-page",children:a.jsxs("div",{className:"account-container",children:[a.jsxs("div",{className:"account-header",children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",justifyContent:"center"},children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#0ba0cd"},children:[a.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),a.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),a.jsx("h1",{style:{margin:0},children:"My Account"})]}),a.jsx("p",{children:"Manage your orders and profile information"})]}),a.jsxs("div",{className:"tab-navigation",children:[a.jsxs("button",{className:`tab-btn ${b==="orders"?"active":""}`,onClick:()=>j("orders"),children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{marginRight:"6px"},children:[a.jsx("path",{d:"M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"}),a.jsx("path",{d:"M6 4h12"}),a.jsx("path",{d:"M6 20h12"})]}),"My Orders"]}),a.jsxs("button",{className:`tab-btn ${b==="profile"?"active":""}`,onClick:()=>j("profile"),children:[a.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{marginRight:"6px"},children:[a.jsx("circle",{cx:"12",cy:"12",r:"1"}),a.jsx("path",{d:"M19.07 4.93a10 10 0 0 0-14.14 0M4.93 4.93a10 10 0 0 0 14.14 14.14M6.34 6.34a8 8 0 0 0 11.32 11.32"})]}),"Account Details"]})]}),b==="orders"&&a.jsxs("div",{className:"tab-content",children:[a.jsx("div",{className:"filter-tabs",children:["all","Pending","Processing","Shipped","Delivered","Cancelled"].map(R=>a.jsx("div",{className:`filter-tab ${u===R?"active":""}`,onClick:()=>p(R),children:R==="all"?"All Orders":R},R))}),f?a.jsx("div",{className:"loading-spinner",children:"⏳ Loading your orders..."}):c.length===0?a.jsxs("div",{className:"empty-message",children:[a.jsx("div",{className:"emoji",children:"📦"}),a.jsx("h3",{children:"No Orders Yet"}),a.jsx("p",{children:"Start shopping to see your orders here"}),a.jsx("button",{onClick:()=>l("/shop"),children:"Continue Shopping"})]}):c.map(R=>a.jsxs("div",{className:"order-card",children:[a.jsxs("div",{className:"order-header",children:[a.jsxs("div",{className:"order-info",children:[a.jsxs("h3",{children:["Order #",R.order_number]}),a.jsx("div",{className:"order-date",children:new Date(R.created_at).toLocaleDateString("en-IN",{year:"numeric",month:"long",day:"numeric"})})]}),a.jsx("span",{className:`status-badge status-${R.status.toLowerCase()}`,children:R.status})]}),a.jsx("div",{className:"order-items",children:R.items&&R.items.map((A,Y)=>a.jsxs("div",{className:"order-item",children:[a.jsx("img",{src:A.product_image||"https://via.placeholder.com/90",alt:A.product_name,onError:le=>le.target.src="https://via.placeholder.com/90?text=No+Image"}),a.jsxs("div",{className:"order-item-info",children:[a.jsx("h5",{children:A.product_name}),a.jsxs("p",{children:["Quantity: ",a.jsx("strong",{children:A.quantity})]}),a.jsxs("p",{className:"item-price",children:["₹",parseFloat(A.subtotal).toLocaleString("en-IN")]})]})]},Y))}),a.jsxs("div",{className:"order-footer",children:[a.jsxs("div",{className:"order-total",children:["₹",parseFloat(R.total_amount).toLocaleString("en-IN")]}),a.jsxs("div",{className:"order-actions",children:[R.status==="Pending"&&a.jsx("button",{className:"btn-cancel",onClick:()=>z(R.id),children:"Cancel Order"}),R.status==="Delivered"&&a.jsx("button",{className:"btn-reorder",onClick:()=>re(R.id),children:"Reorder Items"})]})]})]},R.id))]}),b==="profile"&&a.jsx("div",{className:"tab-content",children:a.jsxs("div",{className:"profile-card",children:[a.jsxs("div",{className:"profile-header",children:[a.jsx("div",{className:"profile-avatar",children:a.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"60",height:"60",viewBox:"0 0 24 24",fill:"currentColor",children:a.jsx("path",{d:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"})})}),a.jsx("h2",{children:k.name||"User"}),a.jsx("p",{children:k.email})]}),W?a.jsxs("form",{onSubmit:O,className:"profile-form",children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"👤 Full Name"}),a.jsx("input",{type:"text",value:k.name,onChange:R=>D({...k,name:R.target.value})})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"📧 Email (Read-only)"}),a.jsx("input",{type:"email",value:k.email,disabled:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"📞 Phone"}),a.jsx("input",{type:"tel",value:k.phone,onChange:R=>D({...k,phone:R.target.value}),placeholder:"10-digit phone number"})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{children:"📍 Address"}),a.jsx("textarea",{value:k.address,onChange:R=>D({...k,address:R.target.value}),placeholder:"Enter your full address"})]}),a.jsxs("div",{className:"form-actions",children:[a.jsx("button",{type:"submit",className:"btn-primary",disabled:C,children:C?"💾 Saving...":"💾 Save Changes"}),a.jsx("button",{type:"button",className:"btn-secondary",onClick:()=>{V(!1),I()},children:"Cancel"})]})]}):a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"info-grid",children:[a.jsxs("div",{className:"info-box",children:[a.jsx("label",{children:"👤 Full Name"}),a.jsx("p",{children:k.name||"-"})]}),a.jsxs("div",{className:"info-box",children:[a.jsx("label",{children:"📧 Email"}),a.jsx("p",{children:k.email||"-"})]}),a.jsxs("div",{className:"info-box",children:[a.jsx("label",{children:"📞 Phone"}),a.jsx("p",{children:k.phone||"-"})]}),a.jsxs("div",{className:"info-box",children:[a.jsx("label",{children:"📍 Address"}),a.jsx("p",{children:k.address||"-"})]})]}),a.jsx("div",{className:"form-actions",children:a.jsx("button",{className:"btn-primary",onClick:()=>V(!0),children:"✏️ Edit Profile"})})]})]})})]})})]})};function Gy(){const[l,s]=h.useState([]),[c,d]=h.useState("all"),[u,p]=h.useState(null);h.useEffect(()=>{const b=localStorage.getItem("orders");b&&s(JSON.parse(b))},[]),h.useEffect(()=>{l.length>0&&localStorage.setItem("orders",JSON.stringify(l))},[l]);const x=c==="all"?l:l.filter(b=>b.status===c),y=b=>{window.confirm("Cancel this order?")&&s(j=>{const k=[...j];return k[b]={...k[b],status:"Cancelled"},k})},f=b=>{const j=l[b],k=JSON.parse(localStorage.getItem("cart")||"[]");j.items.forEach(D=>k.push(D)),localStorage.setItem("cart",JSON.stringify(k)),window.location.href="/cart"},g=u!==null?l[u]:null;return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"orders-container",children:[a.jsx("h1",{children:"📦 My Orders"}),a.jsx("div",{className:"filter-tabs",children:["all","Pending","Confirmed","Shipped","Delivered","Cancelled"].map(b=>a.jsx("div",{className:`filter-tab ${c===b?"active":""}`,onClick:()=>d(b),children:b==="all"?"All Orders":b},b))}),a.jsx("div",{className:"orders-list",children:x.map((b,j)=>{const k=l.indexOf(b);return a.jsxs("div",{className:"order-card",children:[a.jsxs("div",{className:"order-header",children:[a.jsxs("div",{children:[a.jsxs("div",{className:"order-id",children:["Order #",b.id]}),a.jsx("small",{children:new Date(b.date).toLocaleDateString()})]}),a.jsx("span",{className:`status-badge status-${b.status.toLowerCase()}`,children:b.status})]}),a.jsx("div",{className:"order-items",children:b.items.map((D,W)=>a.jsxs("div",{className:"order-item",children:[a.jsx("img",{src:D.image||"https://via.placeholder.com/80"}),a.jsxs("div",{children:[a.jsx("strong",{children:D.name}),a.jsxs("div",{children:["Qty: ",D.quantity]}),a.jsxs("div",{children:["₹",D.price*D.quantity]})]})]},W))}),a.jsxs("div",{className:"order-footer",children:[a.jsxs("strong",{children:["Total: ₹",b.total]}),a.jsxs("div",{children:[a.jsx("button",{className:"btn-action btn-track",onClick:()=>p(k),children:"View"}),b.status==="Pending"&&a.jsx("button",{className:"btn-action btn-cancel",onClick:()=>y(k),children:"Cancel"}),b.status==="Delivered"&&a.jsx("button",{className:"btn-action btn-reorder",onClick:()=>f(k),children:"Reorder"})]})]})]},b.id)})}),g&&a.jsx("div",{className:"order-modal",onClick:()=>p(null),children:a.jsxs("div",{className:"modal-content",onClick:b=>b.stopPropagation(),children:[a.jsx("button",{className:"close-btn",onClick:()=>p(null),children:"×"}),a.jsxs("h2",{children:["Order #",g.id]}),a.jsxs("div",{className:"timeline",children:[a.jsx("div",{className:"timeline-item completed",children:"Order Placed"}),a.jsx("div",{className:`timeline-item ${g.status!=="Pending"?"completed":""}`,children:"Confirmed"}),a.jsx("div",{className:`timeline-item ${["Shipped","Delivered"].includes(g.status)?"completed":""}`,children:"Shipped"}),a.jsx("div",{className:`timeline-item ${g.status==="Delivered"?"completed":""}`,children:"Delivered"})]})]})})]})]})}const Mf=({onAddToCart:l})=>{const{slug:s}=Zc(),[c,d]=h.useState([]),[u,p]=h.useState([]),[x,y]=h.useState(null),[f,g]=h.useState(!0),b=Mt();h.useEffect(()=>{s?D(s):j()},[s]);const j=async()=>{g(!0);try{const C=await fetch(`${mt}/categories.php?subcategories=true`);if(!C.ok)throw new Error(`HTTP ${C.status}`);const E=await C.json();E.success&&E.data&&d(E.data)}catch(C){console.error("❌ Error fetching categories:",C)}finally{g(!1)}},k=C=>C?C.toString().toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""):"",D=async C=>{g(!0);try{const T=await(await fetch(`${mt}/categories.php`)).json();if(T.success&&T.data){const z=T.data.find(R=>(R.slug||k(R.name))===C||String(R.id)===String(C)),re=z?{...z,slug:z.slug||k(z.name)}:{name:C,slug:C};y(re),z&&(C=re.slug)}const I=await fetch(`${mt}/products.php?category=${encodeURIComponent(C)}&limit=100`);if(!I.ok)throw new Error(`HTTP ${I.status}`);const O=await I.json();O.success&&O.data?p(O.data):p([])}catch(E){console.error("❌ Error fetching category products:",E),p([])}finally{g(!1)}},W=(C,E)=>{b(`/shop?category=${C}&subcategory=${E}`)},V=C=>{b(`/categories/${C}`)};return f?a.jsx("div",{style:{minHeight:"100vh",display:"flex",justifyContent:"center",alignItems:"center",background:"#f8fafc"},children:a.jsx("div",{style:{width:"50px",height:"50px",border:"4px solid #e2e8f0",borderTop:"4px solid #0ba0cd",borderRadius:"50%",animation:"spin 1s linear infinite"},children:a.jsx("style",{children:"@keyframes spin { to { transform: rotate(360deg); } }"})})}):s?a.jsxs("div",{style:{background:"#f8fafc",minHeight:"100vh",padding:"2rem 1rem"},children:[a.jsx("style",{children:`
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
        `}),a.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[a.jsx("button",{className:"back-btn",onClick:()=>b("/categories"),children:"← All Categories"}),a.jsxs("div",{style:{background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",borderRadius:"16px",padding:"40px 36px",marginBottom:"36px",position:"relative",overflow:"hidden"},children:[a.jsx("div",{style:{position:"absolute",top:-60,right:-60,width:220,height:220,borderRadius:"50%",background:"rgba(255,255,255,0.07)"}}),a.jsx("div",{style:{position:"absolute",bottom:-80,left:40,width:280,height:280,borderRadius:"50%",background:"rgba(255,255,255,0.04)"}}),a.jsxs("div",{style:{position:"relative",zIndex:2},children:[a.jsx("div",{style:{display:"inline-block",background:"rgba(255,255,255,0.18)",border:"1px solid rgba(255,255,255,0.35)",color:"#fff",padding:"5px 14px",borderRadius:"20px",fontSize:"12px",fontWeight:"700",letterSpacing:"1px",marginBottom:"12px",textTransform:"uppercase"},children:"Category"}),a.jsx("h1",{style:{fontSize:"2.6rem",fontWeight:"800",color:"#fff",marginBottom:"8px",lineHeight:1.2},children:x?.name||s}),a.jsxs("p",{style:{color:"rgba(255,255,255,0.8)",fontSize:"16px",marginBottom:0},children:[u.length," product",u.length!==1?"s":""," found"]})]})]}),u.length===0?a.jsxs("div",{style:{textAlign:"center",padding:"80px 20px",background:"white",borderRadius:"16px",border:"1.5px solid #e2e8f0"},children:[a.jsx("div",{style:{fontSize:"4rem",marginBottom:"16px"},children:"📦"}),a.jsx("h3",{style:{color:"#1f3a87",fontWeight:"700",marginBottom:"8px"},children:"No Products Found"}),a.jsx("p",{style:{color:"#64748b",marginBottom:"24px"},children:"This category doesn't have any products yet."}),a.jsx("button",{onClick:()=>b("/categories"),style:{background:"linear-gradient(135deg, #1f3a87, #0ba0cd)",color:"#fff",border:"none",padding:"12px 28px",borderRadius:"10px",fontWeight:"700",cursor:"pointer",fontSize:"15px"},children:"← Back to Categories"})]}):a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fill, minmax(220px, 1fr))",gap:"20px"},children:u.map((C,E)=>a.jsxs("div",{className:"prod-card",style:{animationDelay:`${E*.06}s`},onClick:()=>b(`/product/${C.seo_url||C.slug||C.id}`),children:[C.discount_percentage>0&&a.jsxs("div",{style:{position:"absolute",top:10,right:10,background:"linear-gradient(135deg,#ff6b6b,#ff5252)",color:"#fff",padding:"4px 10px",borderRadius:"6px",fontSize:"11px",fontWeight:"800",zIndex:2},children:[C.discount_percentage,"% OFF"]}),C.is_bestseller==1&&a.jsx("div",{style:{position:"absolute",top:10,left:10,background:"linear-gradient(135deg,#f59e0b,#d97706)",color:"#fff",padding:"4px 10px",borderRadius:"6px",fontSize:"11px",fontWeight:"800",zIndex:2},children:"⭐ Best Seller"}),a.jsx("img",{src:De(C.image)||"https://via.placeholder.com/300",alt:C.name,className:"prod-img",onError:T=>T.target.src="https://via.placeholder.com/300?text=No+Image"}),a.jsxs("div",{className:"prod-info",children:[a.jsx("div",{className:"prod-name",children:C.name}),C.rating>0&&a.jsxs("div",{className:"prod-rating",children:["★".repeat(Math.floor(C.rating)),"☆".repeat(5-Math.floor(C.rating))," (",C.rating,")"]}),a.jsxs("div",{style:{marginBottom:"10px"},children:[C.old_price&&a.jsxs("span",{className:"prod-old-price",children:["₹",C.old_price]}),a.jsxs("span",{className:"prod-price",children:["₹",C.price]})]}),a.jsxs("div",{style:{display:"flex",gap:"8px"},children:[a.jsx("button",{className:"prod-btn",onClick:T=>{T.stopPropagation(),b(`/product/${C.seo_url||C.slug||C.id}`)},style:{flex:1},children:"View Details"}),l&&a.jsx("button",{className:"prod-btn",onClick:T=>{T.stopPropagation(),l(C)},style:{flex:1,background:"linear-gradient(90deg, #059669, #10b981)"},children:"🛒 Cart"})]})]})]},C.id))})]})]}):a.jsx("div",{style:{background:"#f8fafc",minHeight:"100vh",padding:"2rem 1rem"},children:a.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[a.jsxs("div",{style:{textAlign:"center",marginBottom:"3rem"},children:[a.jsx("h1",{style:{fontSize:"3rem",fontWeight:"800",color:"#0f172a",marginBottom:"0.75rem",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text"},children:"Product Categories"}),a.jsx("p",{style:{fontSize:"1.1rem",color:"#64748b",marginBottom:0},children:"Browse our complete collection of electrical products by category"})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:"24px",marginBottom:"4rem"},children:c.map(C=>a.jsxs("div",{style:{background:"white",borderRadius:"12px",overflow:"hidden",boxShadow:"0 4px 15px rgba(0,0,0,0.08)",transition:"all 0.3s ease",border:"1px solid #e2e8f0",cursor:"pointer"},onMouseEnter:E=>{E.currentTarget.style.transform="translateY(-8px)",E.currentTarget.style.boxShadow="0 12px 30px rgba(31,58,135,0.15)"},onMouseLeave:E=>{E.currentTarget.style.transform="translateY(0)",E.currentTarget.style.boxShadow="0 4px 15px rgba(0,0,0,0.08)"},children:[a.jsxs("div",{style:{position:"relative",width:"100%",height:"240px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden"},children:[C.image_url||C.image?a.jsx("img",{src:De(C.image_url||C.image),alt:C.name,style:{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.3s ease"},onError:E=>E.target.style.display="none"}):a.jsx("div",{style:{fontSize:"4rem",color:"rgba(255,255,255,0.3)"},children:"📦"}),a.jsxs("div",{style:{position:"absolute",top:"12px",right:"12px",background:"#0ba0cd",color:"white",padding:"0.4rem 0.8rem",borderRadius:"6px",fontSize:"0.85rem",fontWeight:"700"},children:[C.product_count," Products"]})]}),a.jsxs("div",{style:{padding:"20px"},children:[a.jsx("h3",{style:{fontSize:"1.35rem",fontWeight:"700",color:"#0f172a",marginBottom:"12px",lineHeight:"1.3"},children:C.name}),C.subcategories&&C.subcategories.length>0&&a.jsx("div",{style:{marginBottom:"16px"},children:a.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"8px"},children:[C.subcategories.slice(0,4).map(E=>a.jsx("div",{onClick:T=>{T.stopPropagation(),W(C.slug,E.slug)},style:{background:"#f0f4f8",color:"#1f3a87",padding:"6px 12px",borderRadius:"20px",fontSize:"0.8rem",fontWeight:"600",cursor:"pointer",transition:"all 0.2s ease",border:"1px solid #e2e8f0"},onMouseEnter:T=>{T.currentTarget.style.background="#1f3a87",T.currentTarget.style.color="white"},onMouseLeave:T=>{T.currentTarget.style.background="#f0f4f8",T.currentTarget.style.color="#1f3a87"},children:E.name},E.id)),C.subcategories.length>4&&a.jsxs("div",{style:{background:"rgba(11,160,205,0.1)",color:"#0ba0cd",padding:"6px 12px",borderRadius:"20px",fontSize:"0.8rem",fontWeight:"600"},children:["+",C.subcategories.length-4," more"]})]})}),a.jsxs("button",{onClick:()=>V(C.slug),style:{width:"100%",padding:"10px 16px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",color:"white",border:"none",borderRadius:"8px",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",fontSize:"0.95rem"},onMouseEnter:E=>{E.target.style.transform="translateY(-2px)",E.target.style.boxShadow="0 6px 20px rgba(31,58,135,0.3)"},onMouseLeave:E=>{E.target.style.transform="translateY(0)",E.target.style.boxShadow="none"},children:["Shop ",C.name," →"]})]})]},C.id))}),a.jsx("div",{style:{background:"white",borderRadius:"12px",padding:"3rem 2rem",marginBottom:"2rem",boxShadow:"0 4px 15px rgba(0,0,0,0.08)"},children:a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"2rem",textAlign:"center"},children:[{val:c.length,lbl:"Categories"},{val:c.reduce((C,E)=>C+(E.subcategories?.length||0),0),lbl:"Subcategories"},{val:c.reduce((C,E)=>C+parseInt(E.product_count||0),0),lbl:"Total Products"}].map((C,E)=>a.jsxs("div",{children:[a.jsx("div",{style:{fontSize:"2.5rem",fontWeight:"800",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:"0.5rem"},children:C.val}),a.jsx("div",{style:{color:"#64748b",fontWeight:"600"},children:C.lbl})]},E))})}),a.jsxs("div",{style:{background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",borderRadius:"12px",padding:"3rem 2rem",textAlign:"center",color:"white"},children:[a.jsx("h2",{style:{fontSize:"2rem",fontWeight:"800",marginBottom:"1rem"},children:"Looking for Bulk Orders?"}),a.jsx("p",{style:{fontSize:"1.1rem",marginBottom:"2rem",opacity:.9},children:"Get special pricing for contractors, builders, and bulk purchases"}),a.jsx("button",{onClick:()=>b("/contactus"),style:{padding:"12px 32px",background:"white",color:"#1f3a87",border:"none",borderRadius:"8px",fontWeight:"700",cursor:"pointer",transition:"all 0.3s ease",fontSize:"1rem"},onMouseEnter:C=>{C.target.style.transform="scale(1.05)"},onMouseLeave:C=>{C.target.style.transform="scale(1)"},children:"Contact for Wholesale"})]})]})})},Xy=()=>{const[l,s]=h.useState({name:"",phone:"",email:"",subject:"",message:""}),[c,d]=h.useState({title:"Contact Us",description:"Get in touch with our team",phone:"+91 98765 43210",email:"support@electrifit.com",address:"Main Market, Lormi, Chhattisgarh, India - 495115",hours:`Mon - Sat: 10 AM - 8 PM
Sunday: Closed`}),[u,p]=h.useState(!1);h.useEffect(()=>{y(),x()},[]);const x=()=>{if(document.getElementById("contact-responsive-styles"))return;const T=document.createElement("style");T.id="contact-responsive-styles",T.textContent=`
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
    `,document.head.appendChild(T)},y=async()=>{try{const I=await(await fetch(`${he}/pages.php`)).json();if(I.success&&I.data.contact)try{const O=JSON.parse(I.data.contact);d(O)}catch{console.warn("Contact data is not JSON, using defaults")}}catch(T){console.error("Error fetching contact data:",T)}},f=T=>{const{name:I,value:O}=T.target;s(z=>({...z,[I]:O}))},g=T=>{T.preventDefault(),p(!0),setTimeout(()=>{p(!1),s({name:"",phone:"",email:"",subject:"",message:""})},3e3)},b={width:"100%",padding:"12px 14px",border:"2px solid #e2e8f0",borderRadius:"8px",fontSize:"1rem",transition:"all 0.3s ease",boxSizing:"border-box",color:"#0f172a",fontFamily:"inherit",background:"white"},j={display:"block",color:"#0f172a",fontWeight:"700",marginBottom:"0.6rem",fontSize:"0.95rem"},k={width:"50px",height:"50px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center",color:"white",marginBottom:"1rem",flexShrink:0},D=()=>a.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),W=()=>a.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),a.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),V=()=>a.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),a.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),C=()=>a.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[a.jsx("circle",{cx:"12",cy:"12",r:"10"}),a.jsx("polyline",{points:"12 6 12 12 16 14"})]}),E=({icon:T,title:I,primary:O,secondary:z})=>a.jsxs("div",{className:"contact-card",style:{background:"white",borderRadius:"12px",padding:"1.5rem",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.06)",border:"1px solid #e2e8f0",marginBottom:"20px"},children:[a.jsx("div",{style:k,children:T}),a.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:"700",color:"#0f172a",marginBottom:"0.4rem",margin:"0 0 0.4rem 0"},children:I}),a.jsx("p",{style:{fontSize:"1rem",color:"#1f3a87",fontWeight:"600",margin:"0.3rem 0"},children:O}),a.jsx("p",{style:{fontSize:"0.85rem",color:"#64748b",margin:0},children:z})]});return a.jsx("div",{style:{background:"#f0f4f9",minHeight:"100vh",padding:"2rem 1rem"},children:a.jsxs("div",{style:{maxWidth:"1400px",margin:"0 auto"},children:[a.jsxs("div",{className:"contact-hero",style:{textAlign:"center",marginBottom:"3rem"},children:[a.jsx("div",{style:{display:"inline-block",padding:"0.6rem 1.2rem",background:"rgba(11, 160, 205, 0.1)",borderRadius:"50px",marginBottom:"1rem"},children:a.jsx("span",{style:{color:"#0ba0cd",fontWeight:"700",fontSize:"0.8rem",textTransform:"uppercase",letterSpacing:"1px"},children:c.title})}),a.jsx("h1",{style:{fontWeight:"900",color:"#0f172a",marginBottom:"1rem",lineHeight:"1.2",margin:"0 0 1rem 0"},children:"We're Here to Help"}),a.jsx("p",{style:{color:"#64748b",maxWidth:"600px",margin:"0 auto"},children:c.description})]}),a.jsxs("div",{className:"contact-grid",children:[a.jsx("div",{children:a.jsxs("div",{className:"contact-cards-row",children:[a.jsx(E,{icon:a.jsx(D,{}),title:"Phone",primary:c.phone,secondary:c.hours?c.hours.split(`
`)[0]:"Mon-Sat, 10 AM - 8 PM"}),a.jsx(E,{icon:a.jsx(W,{}),title:"Email",primary:c.email,secondary:"Response within 24 hours"}),a.jsx(E,{icon:a.jsx(V,{}),title:"Location",primary:c.address?c.address.split(",")[0]:"Main Market, Lormi",secondary:c.address?c.address.split(",").slice(1).join(",").trim():"Chhattisgarh, India - 495115"}),a.jsxs("div",{className:"contact-card",style:{background:"white",borderRadius:"12px",padding:"1.5rem",boxShadow:"0 4px 20px rgba(0, 0, 0, 0.06)",border:"1px solid #e2e8f0"},children:[a.jsx("div",{style:k,children:a.jsx(C,{})}),a.jsx("h3",{style:{fontSize:"1.1rem",fontWeight:"700",color:"#0f172a",margin:"0 0 0.5rem 0"},children:"Business Hours"}),a.jsx("div",{style:{color:"#1f3a87",fontWeight:"600"},children:c.hours?c.hours.split(`
`).map((T,I)=>a.jsx("p",{style:{margin:"0.3rem 0",fontSize:"0.95rem"},children:T},I)):a.jsxs(a.Fragment,{children:[a.jsx("p",{style:{margin:"0.3rem 0",fontSize:"0.95rem"},children:"Mon - Sat: 10 AM - 8 PM"}),a.jsx("p",{style:{margin:"0.3rem 0",fontSize:"0.95rem"},children:"Sunday: Closed"})]})})]})]})}),a.jsxs("div",{className:"contact-form-panel",style:{background:"white",borderRadius:"12px",padding:"2.5rem",boxShadow:"0 8px 30px rgba(0, 0, 0, 0.08)",border:"1px solid #e2e8f0"},children:[a.jsx("h2",{style:{fontWeight:"800",color:"#0f172a",marginBottom:"2rem",margin:"0 0 2rem 0"},children:"Send us a Message"}),u&&a.jsx("div",{style:{background:"#dcfce7",color:"#166534",padding:"1rem 1.2rem",borderRadius:"10px",marginBottom:"1.5rem",border:"2px solid #86efac",fontWeight:"600",fontSize:"0.95rem"},children:"✓ Message sent successfully! We'll get back to you within 24 hours."}),a.jsxs("form",{onSubmit:g,children:[a.jsxs("div",{style:{marginBottom:"1.2rem"},children:[a.jsx("label",{style:j,children:"Full Name"}),a.jsx("input",{type:"text",name:"name",value:l.name,onChange:f,placeholder:"Enter your full name",required:!0,style:b,onFocus:T=>{T.target.style.borderColor="#0ba0cd",T.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:T=>{T.target.style.borderColor="#e2e8f0",T.target.style.boxShadow="none"}})]}),a.jsxs("div",{className:"contact-form-grid",children:[a.jsxs("div",{children:[a.jsx("label",{style:j,children:"Phone"}),a.jsx("input",{type:"tel",name:"phone",value:l.phone,onChange:f,placeholder:"+91 XXXXX XXXXX",required:!0,style:b,onFocus:T=>{T.target.style.borderColor="#0ba0cd",T.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:T=>{T.target.style.borderColor="#e2e8f0",T.target.style.boxShadow="none"}})]}),a.jsxs("div",{children:[a.jsx("label",{style:j,children:"Email"}),a.jsx("input",{type:"email",name:"email",value:l.email,onChange:f,placeholder:"your@email.com",required:!0,style:b,onFocus:T=>{T.target.style.borderColor="#0ba0cd",T.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:T=>{T.target.style.borderColor="#e2e8f0",T.target.style.boxShadow="none"}})]})]}),a.jsxs("div",{style:{marginBottom:"1.2rem"},children:[a.jsx("label",{style:j,children:"Subject"}),a.jsxs("select",{name:"subject",value:l.subject,onChange:f,required:!0,style:{...b,cursor:"pointer"},onFocus:T=>{T.target.style.borderColor="#0ba0cd",T.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:T=>{T.target.style.borderColor="#e2e8f0",T.target.style.boxShadow="none"},children:[a.jsx("option",{value:"",children:"Select subject..."}),a.jsx("option",{value:"product-inquiry",children:"Product Inquiry"}),a.jsx("option",{value:"bulk-order",children:"Bulk Order"}),a.jsx("option",{value:"technical-support",children:"Technical Support"}),a.jsx("option",{value:"complaint",children:"Complaint"}),a.jsx("option",{value:"partnership",children:"Partnership"}),a.jsx("option",{value:"other",children:"Other"})]})]}),a.jsxs("div",{style:{marginBottom:"1.5rem"},children:[a.jsx("label",{style:j,children:"Message"}),a.jsx("textarea",{name:"message",value:l.message,onChange:f,placeholder:"Tell us how we can help you...",rows:5,required:!0,style:{...b,resize:"vertical"},onFocus:T=>{T.target.style.borderColor="#0ba0cd",T.target.style.boxShadow="0 0 0 3px rgba(11, 160, 205, 0.1)"},onBlur:T=>{T.target.style.borderColor="#e2e8f0",T.target.style.boxShadow="none"}})]}),a.jsx("button",{type:"submit",style:{width:"100%",padding:"14px 24px",background:"linear-gradient(135deg, #1f3a87 0%, #0ba0cd 100%)",color:"white",border:"none",borderRadius:"8px",fontWeight:"700",fontSize:"1rem",cursor:"pointer",transition:"all 0.3s ease",letterSpacing:"0.5px"},onMouseEnter:T=>{T.target.style.transform="translateY(-2px)",T.target.style.boxShadow="0 8px 25px rgba(31, 58, 135, 0.4)"},onMouseLeave:T=>{T.target.style.transform="translateY(0)",T.target.style.boxShadow="none"},children:"Send Message"})]}),a.jsx("p",{style:{textAlign:"center",color:"#64748b",fontSize:"0.82rem",marginTop:"1.2rem",fontStyle:"italic"},children:"We respect your privacy. Your information is secure and will not be shared."})]})]}),a.jsxs("div",{style:{background:"white",borderRadius:"12px",boxShadow:"0 8px 30px rgba(0, 0, 0, 0.08)",overflow:"hidden",border:"1px solid #e2e8f0"},children:[a.jsx("div",{style:{padding:"1.5rem 2rem",borderBottom:"1px solid #e2e8f0",background:"linear-gradient(135deg, #f8fafc 0%, #f0f4f9 100%)"},children:a.jsx("h2",{className:"contact-map-title",style:{fontWeight:"800",color:"#0f172a",margin:0},children:"Find Us On Map"})}),a.jsx("div",{style:{position:"relative",paddingBottom:"56.25%",height:0,overflow:"hidden"},children:a.jsx("iframe",{src:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3680.123456789!2d81.703!3d22.170!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDEwJzEyLjAiTiA4McKwNDInMTEuMCJF!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin",style:{position:"absolute",top:0,left:0,width:"100%",height:"100%",border:"none"},allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade",title:"Shop Location"})})]})]})})},Vy=({query:l,onAddToCart:s=()=>{}})=>{const[c]=sg(),[d,u]=h.useState([]),[p,x]=h.useState(!0),[y,f]=h.useState(null),g=c.get("q")||l||"";h.useEffect(()=>{(async()=>{try{x(!0);const D=await(await fetch(`${mt}/products.php?limit=1000`)).json();D.success?u(D.data||[]):u([])}catch(k){console.error("Failed to fetch products:",k),f(k.message),u([])}finally{x(!1)}})()},[]);const b=d.filter(j=>j.name&&j.name.toLowerCase().includes(g.toLowerCase())||j.sku&&j.sku.toLowerCase().includes(g.toLowerCase())||j.category_name&&j.category_name.toLowerCase().includes(g.toLowerCase()));return a.jsxs("div",{style:{minHeight:"80vh",backgroundColor:"var(--muted-bg)",padding:"40px 0"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"container",children:[a.jsxs("div",{style:{marginBottom:"40px"},children:[a.jsx("h1",{style:{color:"var(--primary)",marginBottom:"10px",fontSize:"36px",fontWeight:"700"},children:"Search Results"}),a.jsx("p",{style:{color:"#666",fontSize:"16px"},children:p?"Loading...":b.length>0?`Found ${b.length} results for "${g}"`:`No results found for "${g}". Try different keywords.`})]}),p?a.jsx("div",{style:{textAlign:"center",padding:"40px"},children:a.jsx("p",{style:{color:"#666",fontSize:"16px"},children:"Loading results..."})}):y?a.jsx("div",{style:{textAlign:"center",padding:"40px",color:"#ef4444"},children:a.jsxs("p",{children:["Error loading results: ",y]})}):b.length>0?a.jsx("div",{className:"row g-4",children:b.map(j=>a.jsx("div",{className:"col-md-6 col-lg-4",children:a.jsx(Ve,{to:`/product/${j.seo_url||j.slug||j.id}`,style:{textDecoration:"none"},children:a.jsxs("div",{className:"product-card",children:[a.jsx("div",{className:"product-image",children:j.image?a.jsx("img",{src:De(j.image),alt:j.name,style:{width:"100%",height:"100%",objectFit:"cover"},onError:k=>{k.target.style.display="none",k.target.parentElement.innerHTML="📦"}}):a.jsx("span",{style:{fontSize:"60px"},children:"📦"})}),a.jsxs("div",{className:"product-info",children:[a.jsx("div",{className:"product-category",children:j.category_name||"Category"}),a.jsx("div",{className:"product-name",children:j.name}),a.jsxs("div",{className:"product-price",children:["₹",parseFloat(j.price).toFixed(2)]}),a.jsx("button",{className:"btn-add",onClick:k=>{k.preventDefault(),k.stopPropagation(),s(j)},children:"Add to Cart"})]})]})})},j.id))}):a.jsxs("div",{style:{textAlign:"center",padding:"80px 20px",backgroundColor:"white",borderRadius:"12px"},children:[a.jsx("div",{style:{fontSize:"80px",marginBottom:"20px"},children:"🔍"}),a.jsx("h3",{style:{color:"#333",marginBottom:"10px"},children:"No Results Found"}),a.jsx("p",{style:{color:"#666",marginBottom:"30px"},children:"We couldn't find any products matching your search."}),a.jsx(Ve,{to:"/shop",style:{display:"inline-block",padding:"12px 30px",backgroundColor:"var(--primary)",color:"white",textDecoration:"none",borderRadius:"8px",fontWeight:"600",transition:"all 0.3s ease"},onMouseEnter:j=>{j.target.style.transform="translateY(-2px)",j.target.style.boxShadow="0 8px 20px rgba(31,58,135,0.2)"},onMouseLeave:j=>{j.target.style.transform="translateY(0)",j.target.style.boxShadow="none"},children:"Continue Shopping"})]})]})]})},Qy=()=>{const[l,s]=h.useState(null),[c,d]=h.useState(!0);h.useEffect(()=>{u()},[]);const u=async()=>{try{const x=await(await fetch(`${mt}/pages.php`)).json();if(x.success)try{const y=JSON.parse(x.data.about);s(y)}catch{s({title:"About ElectriFit",description:x.data.about||"Content being updated",mission:"",vision:"",image:"",team:[]})}}catch(p){console.error("Error fetching page content:",p),s({title:"About ElectriFit",description:"Error loading content. Please try again later.",mission:"",vision:"",image:"",team:[]})}finally{d(!1)}};return c?a.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx("div",{children:"Loading..."})}):a.jsxs("div",{style:{minHeight:"80vh",backgroundColor:"#f8f9fa",padding:"40px 0"},children:[a.jsx("style",{children:`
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
      `}),a.jsx(ma,{children:l&&a.jsxs("div",{className:"about-section",children:[a.jsx("h1",{children:l.title||"About ElectriFit"}),l.image&&a.jsx("img",{src:l.image,alt:"About ElectriFit",className:"hero-image"}),l.description&&a.jsx("div",{children:a.jsx("p",{children:l.description})}),(l.mission||l.vision)&&a.jsxs("div",{className:"mission-vision-container",children:[l.mission&&a.jsxs("div",{className:"mission-card",children:[a.jsx("h3",{children:"🎯 Our Mission"}),a.jsx("p",{children:l.mission})]}),l.vision&&a.jsxs("div",{className:"vision-card",children:[a.jsx("h3",{children:"👁️ Our Vision"}),a.jsx("p",{children:l.vision})]})]}),l.team&&l.team.length>0&&a.jsxs("div",{className:"team-section",children:[a.jsx("h2",{children:"👥 Our Team"}),a.jsx("div",{className:"team-grid",children:l.team.map((p,x)=>a.jsxs("div",{className:"team-member",children:[p.icon&&a.jsx("span",{className:"team-member-icon",children:p.icon}),p.image&&a.jsx("img",{src:p.image,alt:p.name,className:"team-member-image"}),a.jsx("h4",{children:p.name}),a.jsx("p",{children:p.role})]},x))})]})]})})]})},Iy=()=>{const[l,s]=h.useState(null),[c,d]=h.useState(!0);h.useEffect(()=>{u()},[]);const u=async()=>{try{const x=await(await fetch(`${mt}/pages.php`)).json();if(x.success)try{const y=JSON.parse(x.data.terms);s(y)}catch{s({title:"Terms & Conditions",content:x.data.terms||"Terms & Conditions are being updated..."})}}catch(p){console.error("Error fetching terms:",p)}finally{d(!1)}};return c?a.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx("div",{children:"Loading..."})}):a.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"content-section",children:[a.jsx("h1",{children:l?.title||"Terms & Conditions"}),typeof l?.content=="string"?a.jsx("div",{dangerouslySetInnerHTML:{__html:l.content}}):a.jsx("p",{children:"Terms & Conditions are being updated..."})]})]})},Wy=()=>{const[l,s]=h.useState(null),[c,d]=h.useState(!0);h.useEffect(()=>{u()},[]);const u=async()=>{try{const x=await(await fetch(`${mt}/pages.php`)).json();if(x.success)try{const y=JSON.parse(x.data.privacy);s(y)}catch{s({title:"Privacy Policy",content:x.data.privacy||"Privacy Policy is being updated..."})}}catch(p){console.error("Error fetching privacy:",p)}finally{d(!1)}};return c?a.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx("div",{children:"Loading..."})}):a.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"content-section",children:[a.jsx("h1",{children:l?.title||"Privacy Policy"}),typeof l?.content=="string"?a.jsx("div",{dangerouslySetInnerHTML:{__html:l.content}}):a.jsx("p",{children:"Privacy Policy is being updated..."})]})]})},Jy=()=>{const[l,s]=h.useState(null),[c,d]=h.useState(null),[u,p]=h.useState(!0);h.useEffect(()=>{x()},[]);const x=async()=>{try{const g=await(await fetch(`${mt}/pages.php`)).json();if(g.success)try{const b=JSON.parse(g.data.faq);s(b)}catch{s(null)}}catch(f){console.error("Error fetching FAQ:",f),s(null)}finally{p(!1)}},y=f=>{d(c===f?null:f)};return u?a.jsx("div",{style:{minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center"},children:a.jsx("div",{children:"Loading..."})}):!l||!l.faqs||l.faqs.length===0?a.jsx("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:a.jsxs("div",{style:{background:"white",borderRadius:"12px",padding:"40px",maxWidth:"900px",margin:"0 auto",boxShadow:"0 4px 15px rgba(0,0,0,0.08)"},children:[a.jsx("h1",{style:{color:"var(--primary)",fontSize:"48px",fontWeight:"700",marginBottom:"15px",textAlign:"center"},children:"FAQ"}),a.jsx("p",{style:{color:"#666",textAlign:"center",lineHeight:"1.8"},children:"FAQ content is being updated. Please check back soon."})]})}):a.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"var(--muted-bg)",padding:"60px 0"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"faq-container",children:[a.jsx("h1",{children:l.title||"Frequently Asked Questions"}),l.description&&a.jsx("p",{children:l.description}),a.jsx("div",{style:{marginTop:"30px"},children:l.faqs.map((f,g)=>a.jsxs("div",{className:"faq-item",children:[a.jsxs("div",{className:`faq-question ${c===g?"active":""}`,onClick:()=>y(g),children:[a.jsx("span",{children:f.question}),a.jsx("span",{className:`faq-icon ${c===g?"expanded":""}`,children:"▼"})]}),c===g&&a.jsx("div",{className:"faq-answer",children:f.answer})]},g))})]})]})},Zy=()=>{Mt();const[l,s]=h.useState([{id:1,name:"Wireless Headphones Pro",price:79.99,oldPrice:129.99,image:"https://via.placeholder.com/300x300?text=Headphones",category:"Electronics",rating:4.5,reviews:128},{id:2,name:"USB-C Fast Cable",price:12.99,oldPrice:19.99,image:"https://via.placeholder.com/300x300?text=USB+Cable",category:"Accessories",rating:4.8,reviews:256},{id:3,name:"Power Bank 20000mAh",price:34.99,oldPrice:59.99,image:"https://via.placeholder.com/300x300?text=Power+Bank",category:"Electronics",rating:4.6,reviews:189},{id:4,name:"LED Desk Lamp",price:42.99,oldPrice:69.99,image:"https://via.placeholder.com/300x300?text=Desk+Lamp",category:"Lighting",rating:4.7,reviews:234},{id:5,name:"Bluetooth Speaker",price:45.99,oldPrice:79.99,image:"https://via.placeholder.com/300x300?text=Speaker",category:"Electronics",rating:4.4,reviews:167},{id:6,name:"Phone Mount Stand",price:15.99,oldPrice:24.99,image:"https://via.placeholder.com/300x300?text=Phone+Stand",category:"Accessories",rating:4.5,reviews:98}]),c=u=>{s(l.filter(p=>p.id!==u))},d=u=>{const p=JSON.parse(localStorage.getItem("cart")||"[]"),x=p.findIndex(y=>y.product_id===u.id);x>=0?p[x].quantity+=1:p.push({product_id:u.id,name:u.name,price:u.price,quantity:1,image:u.image,sku:u.sku}),localStorage.setItem("cart",JSON.stringify(p)),alert("✅ Product added to cart!")};return a.jsxs("div",{style:{minHeight:"100vh",backgroundColor:"#f5f7fa",paddingTop:"40px",paddingBottom:"80px"},children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"favorites-container",children:[a.jsxs("div",{className:"page-header",children:[a.jsxs(Ve,{to:"/",className:"back-link",children:[a.jsx(qx,{size:18}),"Back to Home"]}),a.jsxs("div",{className:"page-title-section",children:[a.jsx("h1",{children:"💖 My Wishlist"}),a.jsx("p",{children:"Your collection of favorite products"})]})]}),l.length>0?a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"favorites-count",children:["❤️ ",l.length," item",l.length!==1?"s":""," in wishlist"]}),a.jsx("div",{className:"favorites-grid",children:l.map(u=>{const p=u.oldPrice?Math.round((u.oldPrice-u.price)/u.oldPrice*100):0,x=u.oldPrice?(u.oldPrice-u.price).toFixed(2):0;return a.jsxs("div",{className:"product-card",children:[a.jsxs("div",{className:"product-image-wrapper",children:[a.jsx("img",{src:u.image,alt:u.name,className:"product-image",onError:y=>y.target.src="https://via.placeholder.com/300x300?text=Product"}),p>0&&a.jsxs("div",{className:"discount-badge",children:["SAVE ",p,"%"]}),a.jsx("div",{className:"favorite-badge",onClick:()=>c(u.id),title:"Remove from wishlist",children:a.jsx(fg,{size:20,fill:"currentColor"})})]}),a.jsxs("div",{className:"product-details",children:[a.jsx("div",{className:"category-badge",children:u.category}),a.jsx("h3",{className:"product-name",children:u.name}),a.jsxs("div",{className:"rating-section",children:[a.jsx("div",{className:"stars",children:[...Array(5)].map((y,f)=>a.jsx(w1,{size:14,fill:f<Math.floor(u.rating)?"currentColor":"none",className:"star"},f))}),a.jsxs("span",{className:"rating-text",children:[u.rating," (",u.reviews,")"]})]}),a.jsx("div",{className:"price-section",children:a.jsxs("div",{className:"price-row",children:[a.jsxs("span",{className:"current-price",children:["₹",u.price]}),u.oldPrice&&a.jsxs(a.Fragment,{children:[a.jsxs("span",{className:"original-price",children:["₹",u.oldPrice]}),a.jsxs("span",{className:"savings",children:["Save ₹",x]})]})]})}),a.jsxs("div",{className:"action-buttons",children:[a.jsxs("button",{className:"btn-add-cart",onClick:()=>d(u),children:[a.jsx(bg,{size:18}),"Add to Cart"]}),a.jsx("button",{className:"btn-remove",onClick:()=>c(u.id),title:"Remove from wishlist",children:a.jsx(xg,{size:18})})]})]})]},u.id)})})]}):a.jsxs("div",{className:"empty-state",children:[a.jsx("div",{className:"empty-icon",children:"😔"}),a.jsx("h2",{className:"empty-title",children:"Your Wishlist is Empty"}),a.jsx("p",{className:"empty-text",children:"Start adding your favorite products to build your personal wishlist. You'll be able to access them anytime!"}),a.jsx(Ve,{to:"/shop",className:"btn-browse",children:"Explore Our Collection"})]})]})]})};var _g={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Df=ht.createContext&&ht.createContext(_g),Ky=["attr","size","title"];function e2(l,s){if(l==null)return{};var c=t2(l,s),d,u;if(Object.getOwnPropertySymbols){var p=Object.getOwnPropertySymbols(l);for(u=0;u<p.length;u++)d=p[u],!(s.indexOf(d)>=0)&&Object.prototype.propertyIsEnumerable.call(l,d)&&(c[d]=l[d])}return c}function t2(l,s){if(l==null)return{};var c={};for(var d in l)if(Object.prototype.hasOwnProperty.call(l,d)){if(s.indexOf(d)>=0)continue;c[d]=l[d]}return c}function Kl(){return Kl=Object.assign?Object.assign.bind():function(l){for(var s=1;s<arguments.length;s++){var c=arguments[s];for(var d in c)Object.prototype.hasOwnProperty.call(c,d)&&(l[d]=c[d])}return l},Kl.apply(this,arguments)}function Lf(l,s){var c=Object.keys(l);if(Object.getOwnPropertySymbols){var d=Object.getOwnPropertySymbols(l);s&&(d=d.filter(function(u){return Object.getOwnPropertyDescriptor(l,u).enumerable})),c.push.apply(c,d)}return c}function eo(l){for(var s=1;s<arguments.length;s++){var c=arguments[s]!=null?arguments[s]:{};s%2?Lf(Object(c),!0).forEach(function(d){a2(l,d,c[d])}):Object.getOwnPropertyDescriptors?Object.defineProperties(l,Object.getOwnPropertyDescriptors(c)):Lf(Object(c)).forEach(function(d){Object.defineProperty(l,d,Object.getOwnPropertyDescriptor(c,d))})}return l}function a2(l,s,c){return s=r2(s),s in l?Object.defineProperty(l,s,{value:c,enumerable:!0,configurable:!0,writable:!0}):l[s]=c,l}function r2(l){var s=n2(l,"string");return typeof s=="symbol"?s:s+""}function n2(l,s){if(typeof l!="object"||!l)return l;var c=l[Symbol.toPrimitive];if(c!==void 0){var d=c.call(l,s);if(typeof d!="object")return d;throw new TypeError("@@toPrimitive must return a primitive value.")}return(s==="string"?String:Number)(l)}function Ag(l){return l&&l.map((s,c)=>ht.createElement(s.tag,eo({key:c},s.attr),Ag(s.child)))}function ha(l){return s=>ht.createElement(i2,Kl({attr:eo({},l.attr)},s),Ag(l.child))}function i2(l){var s=c=>{var{attr:d,size:u,title:p}=l,x=e2(l,Ky),y=u||c.size||"1em",f;return c.className&&(f=c.className),l.className&&(f=(f?f+" ":"")+l.className),ht.createElement("svg",Kl({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},c.attr,d,x,{className:f,style:eo(eo({color:l.color||c.color},c.style),l.style),height:y,width:y,xmlns:"http://www.w3.org/2000/svg"}),p&&ht.createElement("title",null,p),l.children)};return Df!==void 0?ht.createElement(Df.Consumer,null,c=>s(c)):s(_g)}function l2(l){return ha({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"},child:[]}]})(l)}function o2(l){return ha({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M425.7 256c-16.9 0-32.8-9-41.4-23.4L320 126l-64.2 106.6c-8.7 14.5-24.6 23.5-41.5 23.5-4.5 0-9-.6-13.3-1.9L64 215v178c0 14.7 10 27.5 24.2 31l216.2 54.1c10.2 2.5 20.9 2.5 31 0L551.8 424c14.2-3.6 24.2-16.4 24.2-31V215l-137 39.1c-4.3 1.3-8.8 1.9-13.3 1.9zm212.6-112.2L586.8 41c-3.1-6.2-9.8-9.8-16.7-8.9L320 64l91.7 152.1c3.8 6.3 11.4 9.3 18.5 7.3l197.9-56.5c9.9-2.9 14.7-13.9 10.2-23.1zM53.2 41L1.7 143.8c-4.6 9.2.3 20.2 10.1 23l197.9 56.5c7.1 2 14.7-1 18.5-7.3L320 64 69.8 32.1c-6.9-.8-13.5 2.7-16.6 8.9z"},child:[]}]})(l)}function s2(l){return ha({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M0 432c0 26.5 21.5 48 48 48h480c26.5 0 48-21.5 48-48V256H0v176zm192-68c0-6.6 5.4-12 12-12h136c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H204c-6.6 0-12-5.4-12-12v-40zm-128 0c0-6.6 5.4-12 12-12h72c6.6 0 12 5.4 12 12v40c0 6.6-5.4 12-12 12H76c-6.6 0-12-5.4-12-12v-40zM576 80v48H0V80c0-26.5 21.5-48 48-48h480c26.5 0 48 21.5 48 48z"},child:[]}]})(l)}function c2(l){return ha({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M480 416v16c0 26.51-21.49 48-48 48H48c-26.51 0-48-21.49-48-48V176c0-26.51 21.49-48 48-48h16v208c0 44.112 35.888 80 80 80h336zm96-80V80c0-26.51-21.49-48-48-48H144c-26.51 0-48 21.49-48 48v256c0 26.51 21.49 48 48 48h384c26.51 0 48-21.49 48-48zM256 128c0 26.51-21.49 48-48 48s-48-21.49-48-48 21.49-48 48-48 48 21.49 48 48zm-96 144l55.515-55.515c4.686-4.686 12.284-4.686 16.971 0L272 256l135.515-135.515c4.686-4.686 12.284-4.686 16.971 0L512 208v112H160v-48z"},child:[]}]})(l)}function d2(l){return ha({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M204.3 5C104.9 24.4 24.8 104.3 5.2 203.4c-37 187 131.7 326.4 258.8 306.7 41.2-6.4 61.4-54.6 42.5-91.7-23.1-45.4 9.9-98.4 60.9-98.4h79.7c35.8 0 64.8-29.6 64.9-65.3C511.5 97.1 368.1-26.9 204.3 5zM96 320c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm32-128c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128-64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32zm128 64c-17.7 0-32-14.3-32-32s14.3-32 32-32 32 14.3 32 32-14.3 32-32 32z"},child:[]}]})(l)}function u2(l){return ha({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M528.12 301.319l47.273-208C578.806 78.301 567.391 64 551.99 64H159.208l-9.166-44.81C147.758 8.021 137.93 0 126.529 0H24C10.745 0 0 10.745 0 24v16c0 13.255 10.745 24 24 24h69.883l70.248 343.435C147.325 417.1 136 435.222 136 456c0 30.928 25.072 56 56 56s56-25.072 56-56c0-15.674-6.447-29.835-16.824-40h209.647C430.447 426.165 424 440.326 424 456c0 30.928 25.072 56 56 56s56-25.072 56-56c0-22.172-12.888-41.332-31.579-50.405l5.517-24.276c3.413-15.018-8.002-29.319-23.403-29.319H218.117l-6.545-32h293.145c11.206 0 20.92-7.754 23.403-18.681z"},child:[]}]})(l)}function p2(l){return ha({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M497 273L329 441c-15 15-41 4.5-41-17v-96H152c-13.3 0-24-10.7-24-24v-96c0-13.3 10.7-24 24-24h136V88c0-21.4 25.9-32 41-17l168 168c9.3 9.4 9.3 24.6 0 34zM192 436v-40c0-6.6-5.4-12-12-12H96c-17.7 0-32-14.3-32-32V160c0-17.7 14.3-32 32-32h84c6.6 0 12-5.4 12-12V76c0-6.6-5.4-12-12-12H96c-53 0-96 43-96 96v192c0 53 43 96 96 96h84c6.6 0 12-5.4 12-12z"},child:[]}]})(l)}function m2(l){return ha({attr:{viewBox:"0 0 576 512"},child:[{tag:"path",attr:{d:"M288 32C128.94 32 0 160.94 0 320c0 52.8 14.25 102.26 39.06 144.8 5.61 9.62 16.3 15.2 27.44 15.2h443c11.14 0 21.83-5.58 27.44-15.2C561.75 422.26 576 372.8 576 320c0-159.06-128.94-288-288-288zm0 64c14.71 0 26.58 10.13 30.32 23.65-1.11 2.26-2.64 4.23-3.45 6.67l-9.22 27.67c-5.13 3.49-10.97 6.01-17.64 6.01-17.67 0-32-14.33-32-32S270.33 96 288 96zM96 384c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm48-160c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32zm246.77-72.41l-61.33 184C343.13 347.33 352 364.54 352 384c0 11.72-3.38 22.55-8.88 32H232.88c-5.5-9.45-8.88-20.28-8.88-32 0-33.94 26.5-61.43 59.9-63.59l61.34-184.01c4.17-12.56 17.73-19.45 30.36-15.17 12.57 4.19 19.35 17.79 15.17 30.36zm14.66 57.2l15.52-46.55c3.47-1.29 7.13-2.23 11.05-2.23 17.67 0 32 14.33 32 32s-14.33 32-32 32c-11.38-.01-20.89-6.28-26.57-15.22zM480 384c-17.67 0-32-14.33-32-32s14.33-32 32-32 32 14.33 32 32-14.33 32-32 32z"},child:[]}]})(l)}function Dc(l){return ha({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M0 252.118V48C0 21.49 21.49 0 48 0h204.118a48 48 0 0 1 33.941 14.059l211.882 211.882c18.745 18.745 18.745 49.137 0 67.882L293.823 497.941c-18.745 18.745-49.137 18.745-67.882 0L14.059 286.059A48 48 0 0 1 0 252.118zM112 64c-26.51 0-48 21.49-48 48s21.49 48 48 48 48-21.49 48-48-21.49-48-48-48z"},child:[]}]})(l)}function f2(l){return ha({attr:{viewBox:"0 0 352 512"},child:[{tag:"path",attr:{d:"M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"},child:[]}]})(l)}function g2(l){return ha({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M624 352h-16V243.9c0-12.7-5.1-24.9-14.1-33.9L494 110.1c-9-9-21.2-14.1-33.9-14.1H416V48c0-26.5-21.5-48-48-48H48C21.5 0 0 21.5 0 48v320c0 26.5 21.5 48 48 48h16c0 53 43 96 96 96s96-43 96-96h128c0 53 43 96 96 96s96-43 96-96h48c8.8 0 16-7.2 16-16v-32c0-8.8-7.2-16-16-16zM160 464c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm320 0c-26.5 0-48-21.5-48-48s21.5-48 48-48 48 21.5 48 48-21.5 48-48 48zm80-208H416V144h44.1l99.9 99.9V256z"},child:[]}]})(l)}function h2(l){return ha({attr:{viewBox:"0 0 640 512"},child:[{tag:"path",attr:{d:"M96 224c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm448 0c35.3 0 64-28.7 64-64s-28.7-64-64-64-64 28.7-64 64 28.7 64 64 64zm32 32h-64c-17.6 0-33.5 7.1-45.1 18.6 40.3 22.1 68.9 62 75.1 109.4h66c17.7 0 32-14.3 32-32v-32c0-35.3-28.7-64-64-64zm-256 0c61.9 0 112-50.1 112-112S381.9 32 320 32 208 82.1 208 144s50.1 112 112 112zm76.8 32h-8.3c-20.8 10-43.9 16-68.5 16s-47.6-6-68.5-16h-8.3C179.6 288 128 339.6 128 403.2V432c0 26.5 21.5 48 48 48h288c26.5 0 48-21.5 48-48v-28.8c0-63.6-51.6-115.2-115.2-115.2zm-223.7-13.4C161.5 263.1 145.6 256 128 256H64c-35.3 0-64 28.7-64 64v32c0 17.7 14.3 32 32 32h65.9c6.3-47.4 34.9-87.3 75.2-109.4z"},child:[]}]})(l)}const b2=({collapsed:l})=>{const[s,c]=h.useState(!1);h.useRef(null);const d=()=>{c(!1)};h.useEffect(()=>(s?document.body.style.overflow="hidden":document.body.style.overflow="",()=>{document.body.style.overflow=""}),[s]);const u=[{id:"dashboard",icon:a.jsx(m2,{}),label:"Dashboard",path:"/admin/dashboard"},{id:"frontend-editor",icon:a.jsx(d2,{}),label:"Frontend Editor",path:"/admin/frontend-editor"},{id:"sliders",icon:a.jsx(c2,{}),label:"Sliders",path:"/admin/sliders"},{id:"products",icon:a.jsx(o2,{}),label:"Products",path:"/admin/products"},{id:"categories",icon:a.jsx(Dc,{}),label:"Categories",path:"/admin/categories"},{id:"brands",icon:a.jsx(Dc,{}),label:"Brands",path:"/admin/brands"},{id:"coupons",icon:a.jsx(Dc,{}),label:"Coupons",path:"/admin/coupons"},{id:"shipping",icon:a.jsx(g2,{}),label:"Shipping",path:"/admin/shipping"},{id:"payments",icon:a.jsx(s2,{}),label:"Payments",path:"/admin/payments"},{id:"users",icon:a.jsx(h2,{}),label:"Users",path:"/admin/users"},{id:"orders",icon:a.jsx(u2,{}),label:"Orders",path:"/admin/orders"}],p=()=>a.jsxs(a.Fragment,{children:[a.jsxs("div",{className:"sidebar-brand",children:[a.jsx("span",{className:"brand-icon",children:"⚡"}),!l&&a.jsx("span",{className:"brand-text",children:"ElectriFit"})]}),a.jsx("button",{className:"mobile-close-btn",onClick:()=>c(!1),"aria-label":"Close menu",children:a.jsx(f2,{})}),a.jsx("nav",{className:"sidebar-nav",children:u.map(x=>a.jsxs(qc,{to:x.path,onClick:d,className:({isActive:y})=>`nav-link-custom ${y?"active":""}`,children:[a.jsx("span",{className:"nav-icon",children:x.icon}),a.jsx("span",{className:"nav-label",children:x.label})]},x.id))}),a.jsx("div",{className:"sidebar-footer",children:a.jsxs(qc,{to:"/admin",className:"nav-link-custom logout-btn",onClick:()=>{localStorage.removeItem("adminToken"),localStorage.removeItem("adminUser"),d()},children:[a.jsx("span",{className:"nav-icon",children:a.jsx(p2,{})}),a.jsx("span",{className:"nav-label",children:"Logout"})]})})]});return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
          width: ${l?"var(--sidebar-collapsed-w)":"var(--sidebar-expanded-w)"};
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
          opacity: ${l?"0":"1"};
          width: ${l?"0":"auto"};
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
          opacity: ${l?"0":"1"};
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
          display: ${l?"block":"none"};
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
      `}),a.jsxs("div",{className:"mobile-topbar",children:[a.jsxs("div",{className:"mobile-brand",children:[a.jsx("span",{children:"⚡"}),a.jsx("span",{children:"ElectriFit"})]}),a.jsx("button",{className:"hamburger-btn",onClick:()=>c(!0),"aria-label":"Open menu",children:a.jsx(l2,{})})]}),s&&a.jsx("div",{className:"mobile-overlay",onClick:()=>c(!1),"aria-hidden":"true"}),a.jsx("div",{className:`mobile-drawer ${s?"open":""}`,role:"navigation",children:a.jsx(p,{})}),a.jsx("div",{className:"sidebar",role:"navigation",children:a.jsx(p,{})})]})},x2=({children:l})=>{const s=Mt(),[c,d]=h.useState(window.innerWidth<=768);return h.useEffect(()=>{localStorage.getItem("adminToken")||s("/admin/login",{replace:!0})},[s]),h.useEffect(()=>{const u=()=>{d(window.innerWidth<=768)};return window.addEventListener("resize",u),()=>window.removeEventListener("resize",u)},[]),a.jsxs("div",{style:{display:"flex",minHeight:"100vh",backgroundColor:"#0f172a",overflow:"hidden"},children:[a.jsx(b2,{}),a.jsx("div",{style:{flex:1,marginLeft:c?"0px":"250px",marginTop:c?"65px":"0px",overflowY:"auto",overflowX:"hidden",backgroundColor:"#0f172a"},children:l})]})},y2=()=>{const[l,s]=h.useState(""),[c,d]=h.useState(""),[u,p]=h.useState(!1),[x,y]=h.useState(""),f=Mt();h.useEffect(()=>{const b=localStorage.getItem("adminToken"),j=localStorage.getItem("adminUser");b&&j&&f("/admin/dashboard",{replace:!0})},[f]);const g=async b=>{b.preventDefault(),y(""),p(!0);try{const k=await(await H1("login.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:l,password:c})})).json();if(k.success){const D=k.token||"local-admin-token";localStorage.setItem("adminToken",D),localStorage.setItem("adminUser",JSON.stringify(k.user)),f("/admin/dashboard")}else if(l==="admin@electrifit.com"&&c==="admin123"){const D="local-admin-default-token",W={id:0,name:"Admin",email:"admin@electrifit.com",role:"admin"};localStorage.setItem("adminToken",D),localStorage.setItem("adminUser",JSON.stringify(W)),f("/admin/dashboard")}else y(k.message||"Login failed")}catch(j){console.error("Error:",j),y("Connection error. Please try again.")}finally{p(!1)}};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"admin-login-container",children:a.jsxs("div",{className:"login-card",children:[a.jsxs("div",{className:"login-header",children:[a.jsx("div",{className:"login-icon",children:"🔐"}),a.jsx("h1",{className:"login-title",children:"Admin Login"}),a.jsx("p",{className:"login-subtitle",children:"Electrifit Administration Panel"})]}),a.jsxs("form",{onSubmit:g,children:[x&&a.jsxs("div",{className:"error-message",children:["⚠️ ",x]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"email",children:"Email Address"}),a.jsx("input",{type:"email",id:"email",placeholder:"admin@electrifit.com",value:l,onChange:b=>s(b.target.value),required:!0,disabled:u})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{htmlFor:"password",children:"Password"}),a.jsx("input",{type:"password",id:"password",placeholder:"Enter your password",value:c,onChange:b=>d(b.target.value),required:!0,disabled:u})]}),a.jsx("button",{type:"submit",className:"login-btn",disabled:u,children:u?"⏳ Logging in...":"✅ Login to Admin Panel"}),a.jsx("div",{className:"login-footer",children:a.jsx("p",{children:"Default Credentials: admin@electrifit.com / admin123"})})]})]})})]})},Lc=()=>{const[l,s]=h.useState({totalProducts:0,inStock:0,lowStock:0,outOfStock:0,totalCategories:0,totalRevenue:0}),[c,d]=h.useState([]),[u,p]=h.useState(!0);h.useEffect(()=>{x()},[]);const x=async()=>{p(!0);try{const g=await(await fetch(`${he}/products.php`)).json(),j=await(await fetch(`${he}/categories.php`)).json();if(g.success){const k=g.data,D=k.filter(E=>E.status==="In Stock").length,W=k.filter(E=>E.status==="Low Stock").length,V=k.filter(E=>E.status==="Out of Stock").length,C=k.reduce((E,T)=>E+parseFloat(T.price||0)*parseInt(T.stock||0),0);s({totalProducts:k.length,inStock:D,lowStock:W,outOfStock:V,totalCategories:j.success?j.data.length:0,totalRevenue:C}),d(k.slice(0,5))}}catch(f){console.error("Error fetching dashboard data:",f)}finally{p(!1)}},y=[{title:"Total Products",value:l.totalProducts,icon:"📦",gradient:"linear-gradient(135deg, #06b6d4, #3b82f6)",change:"+12.5%"},{title:"In Stock",value:l.inStock,icon:"✅",gradient:"linear-gradient(135deg, #10b981, #06b6d4)",change:"+8.2%"},{title:"Low Stock",value:l.lowStock,icon:"⚠️",gradient:"linear-gradient(135deg, #f59e0b, #f97316)",change:"-2.1%"},{title:"Out of Stock",value:l.outOfStock,icon:"❌",gradient:"linear-gradient(135deg, #ef4444, #dc2626)",change:"-5.3%"},{title:"Categories",value:l.totalCategories,icon:"📁",gradient:"linear-gradient(135deg, #a855f7, #ec4899)",change:"+3.1%"},{title:"Revenue",value:`₹${l.totalRevenue.toLocaleString("en-IN")}`,icon:"💰",gradient:"linear-gradient(135deg, #10b981, #06b6d4)",change:"+23.1%"}];return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"dashboard-container",children:[a.jsx("div",{className:"top-navbar",children:a.jsxs("div",{className:"navbar-inner",children:[a.jsxs("div",{children:[a.jsx("h1",{className:"page-title",children:"Dashboard Overview"}),a.jsx("p",{className:"navbar-subtitle",children:"Welcome back, Admin! 👋"})]}),a.jsx("button",{className:"refresh-btn",onClick:x,children:"🔄 Refresh"})]})}),u?a.jsx("div",{className:"loading-spinner",children:"⏳ Loading dashboard data..."}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"stats-grid",children:y.map((f,g)=>a.jsxs("div",{className:"stat-card",children:[a.jsxs("div",{className:"stat-card-header",children:[a.jsx("div",{className:"stat-icon",style:{background:f.gradient},children:f.icon}),a.jsx("span",{className:`badge ${f.change.startsWith("+")?"bg-success":"bg-danger"}`,style:{color:"white",fontWeight:"bold"},children:f.change})]}),a.jsx("p",{className:"stat-label",children:f.title}),a.jsx("h2",{className:"stat-value",children:f.value})]},g))}),a.jsxs("div",{className:"table-card",children:[a.jsx("h5",{className:"table-title",children:"Recent Products"}),a.jsx("div",{className:"table-responsive",children:a.jsxs("table",{className:"table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Product"}),a.jsx("th",{children:"SKU"}),a.jsx("th",{children:"Category"}),a.jsx("th",{children:"Price"}),a.jsx("th",{children:"Stock"}),a.jsx("th",{children:"Status"})]})}),a.jsx("tbody",{children:c.map(f=>a.jsxs("tr",{children:[a.jsx("td",{className:"fw-bold",children:f.name}),a.jsx("td",{className:"product-sku",children:f.sku}),a.jsx("td",{children:a.jsx("span",{className:"badge bg-secondary",children:f.category_name})}),a.jsxs("td",{className:"fw-bold",children:["₹",f.price]}),a.jsx("td",{children:f.stock}),a.jsx("td",{children:a.jsx("span",{className:`badge bg-${f.status==="In Stock"?"success":f.status==="Low Stock"?"warning":"danger"}`,children:f.status})})]},f.id))})]})})]})]})]})]})},id=(l,s="export",c=null)=>{if(!l||l.length===0){alert("No data to export");return}const d=c||Object.keys(l[0]),u=d.map(b=>`"${b}"`).join(",")+`
`,p=l.map(b=>d.map(j=>{let k=b[j];return k==null?'""':(typeof k=="object"&&(k=JSON.stringify(k)),k=String(k).replace(/"/g,'""'),`"${k}"`)}).join(",")).join(`
`),x=u+p,y=new Blob([x],{type:"text/csv;charset=utf-8;"}),f=document.createElement("a"),g=URL.createObjectURL(y);f.setAttribute("href",g),f.setAttribute("download",`${s}-${new Date().toISOString().split("T")[0]}.csv`),f.style.visibility="hidden",document.body.appendChild(f),f.click(),document.body.removeChild(f)};function Bf(){const[l,s]=h.useState("list"),[c,d]=h.useState(null),[u,p]=h.useState(""),[x,y]=h.useState("all"),[f,g]=h.useState([]),[b,j]=h.useState([]),[k,D]=h.useState([]),[W,V]=h.useState(!1),[C,E]=h.useState(null),[T,I]=h.useState(!1),[O,z]=h.useState(null),[re,R]=h.useState(""),[A,Y]=h.useState({name:"",sku:"",category_id:"",subcategory_id:"",brand_id:"",price:"",old_price:"",stock:"",description:"",seo_url:"",meta_title:"",meta_description:"",meta_keywords:"",discount_percentage:0,image:"",images:[],variants:{},variantCombinations:{},home_sections:[],variations:[],related_products:[],operation_mode:"",current_rating:"",operating_voltage:"",connector_type:"",power:"",material:"",weight:"",dimensions:"",brand_logo:"",rating:""}),[le,je]=h.useState([]),[Ne,K]=h.useState({name:"",slug:"",description:"",parent_id:null,image:"",color:""}),[Se,xe]=h.useState([]),[F,se]=h.useState(""),[me,ae]=h.useState(!1);h.useEffect(()=>{L(),J(),(async()=>{try{const H=await(await fetch(`${he}/brands.php`)).json();H.success?je(H.data||[]):je([])}catch{try{const H=JSON.parse(localStorage.getItem("brands")||"[]");Array.isArray(H)?je(H):je([])}catch{je([])}}})()},[]),h.useEffect(()=>{A.category_id?(S(A.category_id),Y(N=>({...N,subcategory_id:""}))):D([])},[A.category_id]);const J=async()=>{try{const N=new AbortController,w=setTimeout(()=>N.abort(),1e4),H=await fetch(`${he}/categories.php`,{signal:N.signal});if(clearTimeout(w),!H.ok)throw new Error(`HTTP ${H.status}`);const q=await H.json();q.success&&j(q.data||[])}catch(N){console.error("Error fetching categories:",N)}},S=async N=>{try{const w=await fetch(`${he}/subcategories.php?category_id=${N}`);if(!w.ok)throw new Error(`HTTP ${w.status}`);const H=await w.json();H.success?D(H.data||[]):D([])}catch(w){console.error("Error fetching subcategories:",w),D([])}},L=async()=>{V(!0),E(null);try{const N=new AbortController,w=setTimeout(()=>N.abort(),15e3),H=await fetch(`${he}/products.php`,{signal:N.signal});if(clearTimeout(w),!H.ok)throw new Error(`HTTP ${H.status}: ${H.statusText}`);const q=await H.json();q.success?g(q.data):E(q.message||"Failed to load products")}catch(N){console.error("Fetch products error:",N);const w=N.name==="AbortError"?"Request timeout - backend may not be running":N.message;E("Failed to fetch products: "+w)}finally{V(!1)}},ee=async()=>{if(!Ne.name||!Ne.slug){alert("Category name and slug are required");return}try{const w=await(await fetch(`${he}/categories.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Ne)})).json();w.success?(alert("Category created successfully!"),J(),I(!1),K({name:"",slug:"",description:"",parent_id:null,image:"",color:""})):alert("Error: "+w.message)}catch(N){alert("Failed to create category: "+N.message)}},de=async N=>{const w=[];if((!N.name||N.name.trim()==="")&&w.push("Product name is required"),(!N.sku||N.sku.trim()==="")&&w.push("SKU is required"),N.category_id||w.push("Category is required"),(N.price===""||N.price===null||N.price===void 0)&&w.push("Price is required"),(N.stock===""||N.stock===null||N.stock===void 0)&&w.push("Stock is required"),w.length>0){alert(`❌ Please fill in all required fields:

`+w.join(`
`));return}console.log("🔍 CREATING PRODUCT - DATA BEING SENT:",N),console.log("  - Category ID:",N.category_id,"Type:",typeof N.category_id),console.log("  - Stock:",N.stock,"Type:",typeof N.stock),console.log("  - Brand ID:",N.brand_id,"Type:",typeof N.brand_id),console.log("  - Related Products:",N.related_products,"Type:",typeof N.related_products,"Count:",N.related_products?.length),console.log("  - Images count:",N.images?N.images.length:0),console.log("  - Variations count:",N.variations?N.variations.length:0),console.log("📋 FULL JSON TO SEND:",JSON.stringify(N,null,2)),V(!0);try{const q=await(await fetch(`${he}/products.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)})).json();console.log("📋 API RESPONSE:",q),q.success?(alert("✅ Product created successfully!"),L(),s("list"),kt()):alert("❌ Error: "+q.message)}catch(H){alert("❌ Failed to create product: "+H.message)}finally{V(!1)}},X=async N=>{if(N.id){if(!N.category_id){alert("❌ Category is required");return}console.log("🔄 UPDATING PRODUCT - DATA BEING SENT:",N),console.log("  - Product ID:",N.id),console.log("  - Related Products:",N.related_products,"Type:",typeof N.related_products,"Count:",N.related_products?.length),console.log("📋 FULL JSON TO SEND:",JSON.stringify(N,null,2)),V(!0);try{const H=await(await fetch(`${he}/products.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(N)})).json();console.log("📋 API UPDATE RESPONSE:",H),H.success?(alert("✅ Product updated successfully!"),L(),s("list"),kt()):alert("❌ Error: "+H.message)}catch(w){alert("❌ Failed to update product: "+w.message)}finally{V(!1)}}},fe=async N=>{if(window.confirm("Are you sure you want to delete this product?")){V(!0);try{const H=await(await fetch(`${he}/products.php?id=${N}`,{method:"DELETE"})).json();H.success?(alert("Product deleted successfully!"),L()):alert("Error: "+H.message)}catch(w){alert("Failed to delete product: "+w.message)}finally{V(!1)}}},Z=f.filter(N=>{const w=N.name.toLowerCase().includes(u.toLowerCase())||N.sku.toLowerCase().includes(u.toLowerCase()),H=x==="all"||x==="All"||N.category_name===x;return w&&H}),Te=N=>(Array.isArray(N)?N:[]).map(w=>w&&w.trim()).filter(Boolean).map(w=>De(w)),ue=N=>{if(!N)return"";const w=N.trim();if(!w.startsWith("http://")&&!w.startsWith("https://"))return w;try{let q=new URL(w).pathname;return q.startsWith("/electrifit/")&&(q=q.substring(11)),q}catch{return w}},Je=async N=>{const w=window.location.origin,H=window.location.hostname,q=H==="localhost"||H==="127.0.0.1",oe=[`${zn}/backend/api/upload-image.php`,`${zn}/api/upload-image.php`,`${w}/backend/api/upload-image.php`,`${w}/api/upload-image.php`,`${he}/upload-image.php`,`${Sg}/upload-image.php`].filter(Boolean),we=["http://localhost:8000/api/upload-image.php","http://127.0.0.1:8000/api/upload-image.php"],Ae=q?[...we,...oe]:[...oe,...we];let He;for(const ce of Ae)try{console.log(`📤 Uploading image to: ${ce}`);const ge=new AbortController,ze=setTimeout(()=>ge.abort(),15e3),Fe=await fetch(ce,{method:"POST",body:N,signal:ge.signal});if(clearTimeout(ze),!Fe.ok){He=`HTTP ${Fe.status}: ${Fe.statusText}`,console.warn(`⚠️  Upload failed at ${ce}:`,He);continue}const be=await Fe.json();if(console.log("📋 Server response:",be),be.success){let Qt=be.url||be.data?.image_url||be.image_url;if(Qt){const pe=Ce=>new Promise(Be=>{try{const zt=new Image;zt.onload=()=>Be(!0),zt.onerror=()=>Be(!1),zt.src=Ce+(Ce.includes("?")?"&":"?")+"v="+Date.now(),setTimeout(()=>Be(!1),5e3)}catch{Be(!1)}}),U=await(async()=>{if(await pe(Qt))return Qt;try{const Be=new URL(Qt,window.location.origin);if((Be.hostname==="localhost"||Be.hostname==="127.0.0.1")&&window.location.hostname!=="localhost"&&window.location.hostname!=="127.0.0.1"){const wr=window.location.origin+Be.pathname;if(await pe(wr))return wr}const Sa=zn.replace(/\/$/,"")+Be.pathname;if(await pe(Sa))return Sa}catch{}return Qt})();return console.log("✅ Upload successful:",U),{...be,url:U}}}He=be.message||"Server returned no image URL",console.warn(`⚠️  Upload rejected at ${ce}:`,He);continue}catch(ge){He=ge.message||"Network error",console.warn(`⚠️  Request failed at ${ce}:`,He);continue}throw new Error(`Upload failed. Last error: ${He}`)},Lt=async N=>{d(N);let w=N;try{const ge=await(await fetch(`${he}/products.php?id=${N.id}`)).json();ge.success&&ge.data&&(w=ge.data,console.log("✅ Fetched full product data with images:",w.images?.length||0,"images"))}catch(ce){console.warn("⚠️ Failed to fetch full product data, using list data:",ce)}const H=Array.isArray(w.images)&&w.images.length>0?w.images:w.image?[w.image]:[],q=Te(H),oe=H.map(ce=>ue(ce)).filter(Boolean);let we=[];try{if(w.home_sections){let ce=typeof w.home_sections=="string"?JSON.parse(w.home_sections):w.home_sections;typeof ce=="string"&&(ce=JSON.parse(ce)),we=Array.isArray(ce)?ce:[]}}catch{we=[]}let Ae=[];try{w.related_products&&(Ae=(typeof w.related_products=="string"?JSON.parse(w.related_products):w.related_products).map(ge=>typeof ge=="object"?ge.id:parseInt(ge)).filter(Boolean))}catch{Ae=[]}let He=[];try{if(w.variations){let ce=typeof w.variations=="string"?JSON.parse(w.variations):w.variations;typeof ce=="string"&&(ce=JSON.parse(ce)),He=Array.isArray(ce)?ce:[]}}catch{He=[]}Y({id:w.id,name:w.name,sku:w.sku,category_id:String(w.category_id||""),subcategory_id:String(w.subcategory_id||""),brand_id:w.brand_id||w.brand||"",price:w.price,old_price:w.old_price||w.compare_price||"",stock:w.stock,description:w.description||"",seo_url:w.slug||w.seo_url||"",meta_title:w.meta_title||"",meta_description:w.meta_description||"",meta_keywords:w.meta_keywords||"",discount_percentage:w.discount_percentage||0,image:oe[0]||ue(w.image||""),images:oe,variants:w.variants||{},variantCombinations:{},variations:He,home_sections:we||[],related_products:Ae,operation_mode:w.operation_mode||"",current_rating:w.current_rating||"",operating_voltage:w.operating_voltage||"",connector_type:w.connector_type||"",power:w.power||"",material:w.material||"",weight:w.weight||"",dimensions:w.dimensions||"",brand_logo:w.brand_logo||"",rating:w.rating||""}),xe(q),s("edit")},kt=()=>{Y({name:"",sku:"",category_id:b.length>0?String(b[0].id):"",subcategory_id:"",brand_id:"",price:"",old_price:"",stock:"",description:"",seo_url:"",meta_title:"",meta_description:"",meta_keywords:"",discount_percentage:0,image:"",images:[],variants:{},variantCombinations:{},variations:[],home_sections:[],related_products:[],operation_mode:"",current_rating:"",operating_voltage:"",connector_type:"",power:"",material:"",weight:"",dimensions:"",brand_logo:"",rating:""}),d(null),xe([]),se("")},Bt=N=>{const w=parseInt(N)||0;return w>20?"In Stock":w>0?"Low Stock":"Out of Stock"},bt=N=>N==="In Stock"?"success":N==="Low Stock"?"warning":"danger",dt=()=>{const N=le.find(q=>q.id&&q.id.toString()===(A.brand_id||"").toString()),w=(A.images||[]).filter(Boolean).map(q=>ue(q)).filter(Boolean);console.log("📸 Images for database:",w);const H={...A,category_id:parseInt(A.category_id)||null,subcategory_id:A.subcategory_id?parseInt(A.subcategory_id):null,brand_id:A.brand_id?parseInt(A.brand_id):null,price:parseFloat(A.price)||0,old_price:parseFloat(A.old_price)||0,stock:parseInt(A.stock)||0,discount_percentage:parseInt(A.discount_percentage)||0,rating:parseFloat(A.rating)||0,image:w[0]||"",images:w,brand_name:N?N.name:A.brand||A.brand_name||"",brand_logo:A.brand_logo||"",variations:(A.variations||[]).map(q=>({...q,price:parseFloat(q.price)||0})),home_sections:A.home_sections||[],related_products:(A.related_products||[]).map(q=>parseInt(q))};l==="edit"?X(H):de(H)},Xt=async(N,w=!1)=>{const H=Array.from(N.target.files||[]);if(H.length){for(const q of H){if(!q.type.startsWith("image/")){alert(`❌ File "${q.name}" is not an image`);continue}if(q.size>5*1024*1024){alert(`❌ File "${q.name}" is too large (max 5MB)`);continue}console.log(`📸 Starting upload: ${q.name} (${(q.size/1024).toFixed(2)}KB)`);const oe=URL.createObjectURL(q);ae(!0),xe(w?we=>[oe,...we]:we=>[...we,oe]);try{const we=new FormData;we.append("image",q,q.name),console.log("📤 Uploading to backend...");const Ae=await Je(we);if(Ae.success&&Ae.url){const He=De(Ae.url),ce=ue(Ae.url);console.log(`✅ Upload successful: ${He}`),xe(ge=>ge.map(ze=>ze===oe?He:ze)),Y(ge=>{let ze;return w?ze=ge.images&&ge.images.length>0?[ce,...ge.images.slice(1)]:[ce]:ze=ge.images&&ge.images.length>0?[...ge.images,ce]:[ce],{...ge,image:ze[0]||ce,images:ze}}),console.log(`✅ ${q.name} uploaded successfully!`)}else throw new Error(Ae.message||"Upload returned failure")}catch(we){console.error("❌ Upload error:",we),xe(Ae=>Ae.filter(He=>He!==oe)),alert(`❌ Upload Failed:

${we.message}`)}finally{ae(!1)}}N.target.value=""}},Ea=async(N,w)=>{const H=N.target.files?.[0];if(H){if(!H.type.startsWith("image/")){alert(`❌ File "${H.name}" is not an image`);return}if(H.size>5*1024*1024){alert(`❌ File "${H.name}" is too large (max 5MB)`);return}console.log(`📸 Starting variation image upload: ${H.name} (Variation #${w+1})`),ae(!0);try{const q=new FormData;q.append("image",H,H.name),console.log("📤 Uploading variation image to backend...");const oe=await Je(q);if(oe.success&&oe.url){const we=De(oe.url),Ae=ue(oe.url);console.log(`✅ Variation image uploaded: ${we}`),Y(He=>{const ce={...He};return ce.variations=[...ce.variations||[]],ce.variations[w]||(ce.variations[w]={}),ce.variations[w]={...ce.variations[w]||{},image:Ae},ce}),xe(He=>{const ce=[...He];return ce.find(ge=>ge===we)||ce.push(we),ce}),alert("✅ Variation image uploaded successfully!")}else throw new Error(oe.message||"Server returned failure")}catch(q){console.error("❌ Variation image upload error:",q),alert(`❌ Upload Failed:

${q.message}`)}finally{ae(!1),N.target.value=""}}},Ja=N=>{const w=Se.filter((q,oe)=>oe!==N);xe(w);const H=w.map(q=>ue(q)).filter(Boolean);Y(q=>({...q,image:H[0]||"",images:H})),console.log("🗑️  Image removed at index "+N+", remaining images:",w.length)},Ct=N=>{if(N===0)return;const w=[...Se];[w[N-1],w[N]]=[w[N],w[N-1]],xe(w);const H=w.map(q=>ue(q)).filter(Boolean);Y(q=>({...q,image:H[0]||"",images:H}))},Ue=N=>{if(N===Se.length-1)return;const w=[...Se];[w[N],w[N+1]]=[w[N+1],w[N]],xe(w);const H=w.map(q=>ue(q)).filter(Boolean);Y(q=>({...q,image:H[0]||"",images:H}))},Ta=N=>N.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,""),wa=N=>{const w=String(N),H=(A.related_products||[]).map(we=>String(we)),oe=(H.includes(w)?H.filter(we=>we!==w):[...H,w]).map(we=>parseInt(we));Y({...A,related_products:oe}),console.log("🔗 Related products toggled:",{before:H,after:oe,pid:N})},Vt=f.filter(N=>N.id!==A.id&&(re===""||N.name.toLowerCase().includes(re.toLowerCase())||N.sku.toLowerCase().includes(re.toLowerCase()))).sort((N,w)=>{const H=(A.related_products||[]).map(we=>String(we)),q=H.includes(String(N.id))?0:1,oe=H.includes(String(w.id))?0:1;return q-oe});return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),O&&a.jsxs("div",{className:"lightbox",onClick:()=>z(null),children:[a.jsx("button",{className:"lb-close",onClick:()=>z(null),children:"✕"}),a.jsx("img",{src:O,alt:"Full view",onClick:N=>N.stopPropagation(),onError:N=>N.target.src="https://via.placeholder.com/800?text=Error"})]}),a.jsxs("div",{className:"product-container",children:[a.jsxs("div",{className:"header-card",children:[a.jsxs("div",{className:"d-flex justify-content-between align-items-center flex-wrap",children:[a.jsxs("div",{children:[a.jsx("h1",{className:"page-title",children:"📦 Product Management"}),a.jsx("p",{className:"text-muted mb-0",children:"Manage your products, inventory & categories"})]}),a.jsx("button",{className:"btn-primary-custom",onClick:()=>{s("add"),kt()},children:"➕ Add New Product"})]}),a.jsxs("div",{className:"stats-row",children:[a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:f.length}),a.jsx("div",{className:"stat-label",children:"Total Products"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:f.filter(N=>Bt(N.stock)==="In Stock").length}),a.jsx("div",{className:"stat-label",children:"In Stock"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:f.filter(N=>Bt(N.stock)==="Low Stock").length}),a.jsx("div",{className:"stat-label",children:"Low Stock"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:b.length}),a.jsx("div",{className:"stat-label",children:"Categories"})]})]})]}),C&&a.jsxs("div",{className:"error-message",children:["⚠️ ",C]}),a.jsxs("div",{className:"tab-buttons",children:[a.jsx("button",{className:`tab-btn ${l==="list"?"active":""}`,onClick:()=>s("list"),children:"📋 Product List"}),a.jsx("button",{className:`tab-btn ${l==="add"?"active":""}`,onClick:()=>{s("add"),kt()},children:"➕ Add Product"}),l==="edit"&&a.jsx("button",{className:"tab-btn active",children:"✏️ Edit Product"})]}),l==="list"&&a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"controls-card",children:a.jsxs("div",{className:"row g-3",children:[a.jsx("div",{className:"col-md-6",children:a.jsx("input",{type:"text",className:"search-input w-100",placeholder:"🔍 Search products by name or SKU...",value:u,onChange:N=>p(N.target.value)})}),a.jsx("div",{className:"col-md-3",children:a.jsxs("select",{className:"form-select",value:x,onChange:N=>y(N.target.value),children:[a.jsx("option",{value:"all",children:"All Categories"}),b.map(N=>a.jsx("option",{value:N.name,children:N.name},N.id))]})}),a.jsx("div",{className:"col-md-1",children:a.jsx("button",{className:"btn-outline-custom w-100",onClick:L,children:"🔄 Refresh"})}),a.jsx("div",{className:"col-md-2",children:a.jsx("button",{className:"btn-outline-custom w-100",style:{color:"#10b981",borderColor:"#10b981"},onClick:()=>{if(Z.length===0){alert("No products to download");return}id(Z,"products",["id","name","sku","category_name","price","old_price","stock","status"])},children:"⬇️ Download"})})]})}),W?a.jsx("div",{className:"loading-spinner",children:"⏳ Loading products..."}):a.jsxs("div",{className:"products-table-card",children:[a.jsx("div",{className:"table-responsive",children:a.jsxs("table",{className:"table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Image"}),a.jsx("th",{children:"Product"}),a.jsx("th",{children:"SKU"}),a.jsx("th",{children:"Category"}),a.jsx("th",{children:"Price"}),a.jsx("th",{children:"Stock"}),a.jsx("th",{children:"Variants"}),a.jsx("th",{children:"Images"}),a.jsx("th",{children:"Sections"}),a.jsx("th",{children:"Related"}),a.jsx("th",{children:"Actions"})]})}),a.jsx("tbody",{children:Z.map(N=>a.jsxs("tr",{children:[a.jsx("td",{children:N.image?a.jsx("img",{src:De(N.image),alt:N.name,style:{width:52,height:52,objectFit:"cover",borderRadius:8,border:"1.5px solid rgba(6,182,212,0.3)",cursor:"pointer"},onClick:()=>z(De(N.image)),onError:w=>w.target.style.display="none",title:"Click to zoom"}):a.jsx("span",{style:{fontSize:26},children:"📷"})}),a.jsx("td",{children:a.jsx("div",{className:"product-name",children:N.name})}),a.jsx("td",{children:a.jsx("span",{className:"product-sku",children:N.sku})}),a.jsx("td",{children:a.jsx("span",{className:"badge bg-secondary",children:N.category_name})}),a.jsxs("td",{className:"fw-bold",children:["₹",N.price]}),a.jsxs("td",{children:[a.jsxs("div",{className:"d-flex align-items-center",children:[a.jsx("span",{className:`stock-indicator ${N.stock>20?"stock-high":N.stock>0?"stock-medium":"stock-low"}`}),a.jsx("span",{children:N.stock})]}),a.jsx("span",{className:`badge bg-${bt(Bt(N.stock))} mt-1`,children:Bt(N.stock)})]}),a.jsx("td",{children:N.variants&&Object.keys(N.variants).map((w,H)=>a.jsxs("span",{className:"badge bg-info me-1 mb-1",children:[w,": ",N.variants[w].length]},H))}),a.jsx("td",{children:a.jsxs("span",{className:"badge bg-primary",style:{cursor:N.images_count||N.image?"pointer":"default"},onClick:()=>{const w=N.images&&N.images.length>0?N.images[0]:N.image;w&&z(De(w))},children:[N.images_count||(N.image?1:0)," images"]})}),a.jsx("td",{children:(()=>{let w=[];try{w=N.home_sections?typeof N.home_sections=="string"?JSON.parse(N.home_sections):N.home_sections:[]}catch{}return Array.isArray(w)||(w=[]),w.length>0?w.map(H=>a.jsx("span",{className:"badge bg-secondary me-1",children:H.replace("_"," ")},H)):a.jsx("span",{className:"text-muted",children:"—"})})()}),a.jsx("td",{children:(()=>{let w=[];try{w=N.related_products?typeof N.related_products=="string"?JSON.parse(N.related_products):N.related_products:[]}catch{}return w.length>0?a.jsxs("span",{className:"badge bg-info",children:[w.length," linked"]}):a.jsx("span",{className:"text-muted",style:{fontSize:".8rem"},children:"—"})})()}),a.jsx("td",{children:a.jsxs("div",{className:"d-flex gap-2",children:[a.jsx(Ve,{className:"action-btn",to:`/product/${N.seo_url||N.slug||N.id}`,target:"_blank",rel:"noreferrer",title:"View",children:"👁️"}),a.jsx("button",{className:"action-btn",onClick:()=>Lt(N),title:"Edit",children:"✏️"}),a.jsx("button",{className:"action-btn delete",onClick:()=>fe(N.id),title:"Delete",children:"🗑️"})]})})]},N.id))})]})}),Z.length===0&&a.jsxs("div",{className:"text-center py-5 text-muted",children:[a.jsx("div",{style:{fontSize:"3rem"},children:"📭"}),a.jsx("p",{className:"mt-3",children:"No products found"})]})]})]}),(l==="add"||l==="edit")&&a.jsx("div",{className:"form-card",children:a.jsxs("div",{className:"row",children:[a.jsxs("div",{className:"col-lg-8",children:[a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"📝 Basic Information"}),a.jsxs("div",{className:"row g-3",children:[a.jsxs("div",{className:"col-md-6",children:[a.jsx("label",{className:"form-label",children:"Product Name *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"Enter product name",value:A.name,onChange:N=>Y({...A,name:N.target.value})})]}),a.jsxs("div",{className:"col-md-6",children:[a.jsx("label",{className:"form-label",children:"SKU *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., PROD-001",value:A.sku,onChange:N=>Y({...A,sku:N.target.value})})]}),a.jsxs("div",{className:"col-12",children:[a.jsxs("label",{className:"form-label",children:["Category ",a.jsx("span",{style:{color:"#ef4444",fontWeight:"bold"},children:"*"})]}),a.jsxs("div",{className:"category-select-wrapper",children:[a.jsxs("div",{children:[a.jsxs("select",{className:"form-select",value:A.category_id,onChange:N=>Y({...A,category_id:N.target.value}),style:{borderColor:A.category_id?"rgba(6, 182, 212, 0.3)":"rgba(239, 68, 68, 0.5)",borderWidth:A.category_id?"1px":"2px"},children:[a.jsx("option",{value:"",style:{color:"#ef4444"},children:"⚠️ Please select a category..."}),b.map(N=>a.jsx("option",{value:N.id,children:N.name},N.id))]}),!A.category_id&&a.jsx("small",{style:{color:"#ef4444",display:"block",marginTop:"0.4rem"},children:"⚠️ Category is required"})]}),a.jsx("button",{type:"button",className:"btn-success-custom",onClick:()=>I(!0),children:"➕ New Category"})]})]}),A.category_id&&a.jsxs("div",{className:"col-12",children:[a.jsxs("label",{className:"form-label",children:["Subcategory ",a.jsx("span",{style:{color:"#999",fontSize:"0.9em"},children:"(optional)"})]}),a.jsxs("select",{className:"form-select",value:A.subcategory_id,onChange:N=>Y({...A,subcategory_id:N.target.value}),style:{borderColor:"rgba(6, 182, 212, 0.3)"},children:[a.jsx("option",{value:"",children:"No Subcategory"}),k.map(N=>a.jsx("option",{value:N.id,children:N.name},N.id))]})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Brand"}),a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsx("div",{style:{flex:1},children:a.jsxs("select",{className:"form-select",value:A.brand_id,onChange:N=>Y({...A,brand_id:N.target.value}),children:[a.jsx("option",{value:"",children:"Select Brand (optional)"}),le&&le.length>0&&le.map(N=>a.jsx("option",{value:N.id,children:N.name},N.id))]})}),a.jsx("button",{type:"button",className:"btn-success-custom",onClick:()=>window.location.href="/admin/brands",children:"➕ New Brand"})]})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Brand Logo URL"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"https://example.com/brand-logo.png",value:A.brand_logo,onChange:N=>Y({...A,brand_logo:N.target.value})}),A.brand_logo&&a.jsx("img",{src:A.brand_logo,alt:"Brand logo",style:{height:34,marginTop:6,objectFit:"contain",border:"1px solid rgba(6,182,212,0.3)",borderRadius:6,padding:"3px 8px",background:"rgba(255,255,255,0.05)"},onError:N=>N.target.style.display="none"})]}),a.jsxs("div",{className:"col-md-4",children:[a.jsx("label",{className:"form-label",children:"Price (₹) *"}),a.jsx("input",{type:"number",className:"form-control",placeholder:"0.00",value:A.price,onChange:N=>Y({...A,price:N.target.value})})]}),a.jsxs("div",{className:"col-md-4",children:[a.jsx("label",{className:"form-label",children:"Stock Quantity *"}),a.jsx("input",{type:"number",className:"form-control",placeholder:"0",value:A.stock,onChange:N=>Y({...A,stock:N.target.value})})]}),a.jsxs("div",{className:"col-md-4",children:[a.jsx("label",{className:"form-label",children:"Old Price (₹)"}),a.jsx("input",{type:"number",className:"form-control",placeholder:"0.00",value:A.old_price,onChange:N=>Y({...A,old_price:N.target.value})})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Homepage Sections"}),a.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap"},children:[{key:"lightning_deals",label:"⚡ Lightning Deals"},{key:"featured_products",label:"⭐ Featured Products"}].map(N=>a.jsxs("label",{style:{display:"flex",alignItems:"center",gap:8,cursor:"pointer"},children:[a.jsx("input",{type:"checkbox",checked:(A.home_sections||[]).includes(N.key),onChange:w=>{const H=[...A.home_sections||[]];if(w.target.checked)H.includes(N.key)||H.push(N.key);else{const q=H.indexOf(N.key);q!==-1&&H.splice(q,1)}Y({...A,home_sections:H})}}),a.jsx("span",{children:N.label})]},N.key))})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Description"}),a.jsx("textarea",{className:"form-control",rows:"4",placeholder:"Product description...",value:A.description,onChange:N=>Y({...A,description:N.target.value})})]})]})]}),a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"⚡ Technical Specifications"}),a.jsxs("small",{style:{color:"#94a3b8",display:"block",marginBottom:"0.75rem"},children:["These appear in the ",a.jsx("strong",{style:{color:"#06b6d4"},children:"Specifications Table"})," on the product detail page"]}),a.jsx("div",{className:"specs-grid",children:[{key:"operation_mode",label:"⚡ Operation Mode",ph:"e.g., ON-OFF, Dimmer"},{key:"current_rating",label:"🔌 Current Rating",ph:"e.g., 6 Amps, 16 Amps"},{key:"operating_voltage",label:"⚡ Operating Voltage",ph:"e.g., 230 Volts"},{key:"connector_type",label:"🔧 Connector Type",ph:"e.g., Screw, Push-in"},{key:"power",label:"💡 Power",ph:"e.g., 10W, 100W"},{key:"material",label:"🧱 Material",ph:"e.g., Polycarbonate"},{key:"weight",label:"⚖️ Weight",ph:"e.g., 50g, 1.2 kg"},{key:"dimensions",label:"📐 Dimensions",ph:"e.g., 10 x 5 x 3 cm"}].map(N=>a.jsxs("div",{className:"spec-card",children:[a.jsx("div",{className:"spec-label",children:N.label}),a.jsx("input",{type:"text",className:"form-control",placeholder:N.ph,value:A[N.key]||"",onChange:w=>Y({...A,[N.key]:w.target.value})})]},N.key))}),a.jsxs("div",{style:{marginTop:"0.75rem",padding:"0.6rem 1rem",background:"rgba(6,182,212,0.08)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.5rem",fontSize:"0.82rem",color:"#94a3b8"},children:["💡 ",a.jsx("strong",{style:{color:"#06b6d4"},children:"Tip:"})," Fill only relevant fields. Empty fields won't show on product page."]})]}),a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"🔗 Related Products"}),a.jsxs("small",{style:{color:"#94a3b8",display:"block",marginBottom:"0.75rem"},children:["Select products to show in ",a.jsx("strong",{style:{color:"#06b6d4"},children:'"You Might Also Like"'})," on the product detail page"]}),(A.related_products||[]).length>0&&a.jsx("div",{className:"rp-chips",children:(A.related_products||[]).map(N=>{const w=f.find(H=>H.id===N);return w?a.jsxs("div",{className:"rp-chip",children:[w.name.length>22?w.name.slice(0,22)+"…":w.name,a.jsx("button",{onClick:()=>wa(N),children:"×"})]},N):null})}),a.jsxs("div",{className:"rp-box",children:[a.jsx("input",{type:"text",className:"rp-search",placeholder:"🔍 Search products to link...",value:re,onChange:N=>R(N.target.value)}),a.jsx("div",{className:"rp-list",children:Vt.length===0?a.jsx("div",{style:{padding:"1rem",textAlign:"center",color:"#64748b",fontSize:".85rem"},children:re?"No products match your search":"No other products available"}):Vt.map(N=>{const H=(A.related_products||[]).map(q=>String(q)).includes(String(N.id));return a.jsxs("div",{className:`rp-item${H?" selected":""}`,onClick:()=>wa(N.id),children:[a.jsx("input",{type:"checkbox",className:"rp-check",checked:H,onChange:()=>wa(N.id),onClick:q=>q.stopPropagation()}),N.image?a.jsx("img",{src:De(N.image),className:"rp-img",alt:N.name,onError:q=>q.target.style.display="none"}):a.jsx("div",{style:{width:40,height:40,background:"rgba(6,182,212,0.1)",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0},children:"📦"}),a.jsxs("div",{className:"rp-info",children:[a.jsx("div",{className:"rp-name",children:N.name}),a.jsxs("div",{className:"rp-meta",children:["₹",N.price," · ",N.category_name," · ",N.sku]})]})]},N.id)})})]}),a.jsxs("small",{style:{color:"#64748b",marginTop:6,display:"block"},children:[(A.related_products||[]).length," product(s) selected"]})]}),a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"🎨 Variations (title / color / size / price / old_price / image)"}),a.jsxs("div",{style:{marginBottom:8},children:[(!A.variations||A.variations.length===0)&&a.jsxs("small",{className:"text-muted",children:["No variations yet. Add variants like ","{title, color, size, price, old_price, image}"]}),(A.variations||[]).map((N,w)=>a.jsxs("div",{style:{marginBottom:8,background:"rgba(15,23,42,0.4)",padding:10,borderRadius:8,border:"1px solid rgba(6,182,212,0.15)"},children:[a.jsxs("div",{style:{display:"flex",gap:8,marginBottom:8,alignItems:"center"},children:[a.jsx("input",{className:"form-control",placeholder:"Title",value:N.title||"",onChange:H=>{const q=[...A.variations];q[w].title=H.target.value,Y({...A,variations:q})}}),a.jsx("input",{className:"form-control",placeholder:"Color",value:N.color||"",onChange:H=>{const q=[...A.variations];q[w].color=H.target.value,Y({...A,variations:q})}}),a.jsx("input",{className:"form-control",placeholder:"Size",value:N.size||"",onChange:H=>{const q=[...A.variations];q[w].size=H.target.value,Y({...A,variations:q})}}),a.jsx("input",{className:"form-control",placeholder:"Price",type:"number",value:N.price||"",onChange:H=>{const q=[...A.variations];q[w].price=H.target.value,Y({...A,variations:q})}}),a.jsx("input",{className:"form-control",placeholder:"Old Price",type:"number",value:N.old_price||"",onChange:H=>{const q=[...A.variations];q[w].old_price=H.target.value,Y({...A,variations:q})}})]}),a.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[a.jsx("input",{type:"file",accept:"image/*",onChange:H=>Ea(H,w),style:{fontSize:"0.75rem",color:"#94a3b8",flex:1}}),N.image&&a.jsx("img",{src:De(N.image),alt:"var",style:{width:44,height:44,objectFit:"cover",borderRadius:6,cursor:"pointer",border:"1px solid rgba(6,182,212,0.3)",flexShrink:0},onClick:()=>z(De(N.image)),onError:H=>H.target.style.display="none"}),a.jsx("button",{type:"button",className:"btn-outline-custom",style:{whiteSpace:"nowrap",fontSize:"0.8rem",flexShrink:0},onClick:()=>Y({...A,variations:A.variations.filter((H,q)=>q!==w)}),children:"Remove"})]})]},w))]}),a.jsx("button",{type:"button",className:"btn-success-custom",onClick:()=>Y({...A,variations:[...A.variations||[],{title:"",color:"",size:"",price:"",old_price:"",image:""}]}),children:"➕ Add Variation"})]})]}),a.jsxs("div",{className:"col-lg-4",children:[a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"⭐ Featured Image"}),a.jsxs("div",{className:"add-image-section mb-3",children:[a.jsx("label",{className:"form-label",children:"Upload Featured Image"}),a.jsx("input",{type:"file",className:"form-control",accept:"image/*",onChange:N=>Xt(N,!0),disabled:me}),me&&a.jsx("small",{className:"text-warning d-block mt-2",children:"⏳ Uploading image..."}),a.jsx("small",{className:"text-muted mt-2 d-block",children:"Max size: 5MB | JPG, PNG, WebP"})]}),Se.length>0?a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsxs("div",{style:{position:"relative",borderRadius:8,overflow:"hidden",border:"2px solid #059669",cursor:"pointer"},onClick:()=>z(De(Se[0])),children:[a.jsx("img",{src:De(Se[0]),alt:"Featured",style:{width:"100%",height:200,objectFit:"cover"},onError:N=>N.target.src="https://via.placeholder.com/300x200?text=Image+Error"}),a.jsx("div",{style:{position:"absolute",top:6,left:6,background:"#059669",color:"#fff",padding:"2px 8px",borderRadius:20,fontSize:"0.65rem",fontWeight:"bold"},children:"⭐ FEATURED"}),a.jsx("div",{style:{position:"absolute",bottom:6,right:6,background:"rgba(0,0,0,0.6)",color:"#fff",padding:"2px 8px",borderRadius:20,fontSize:"0.65rem"},children:"🔍 Click to zoom"})]}),a.jsxs("small",{className:"text-success d-block mt-2",children:["✓ Featured image set (",Se.length," total)"]})]}):a.jsxs("div",{className:"text-center text-muted py-3",style:{backgroundColor:"#1e293b",borderRadius:"8px"},children:[a.jsx("div",{style:{fontSize:"2rem"},children:"📷"}),a.jsx("small",{children:"No featured image yet"})]})]}),a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"🖼️ Images Gallery"}),a.jsxs("div",{className:"add-image-section mb-3",children:[a.jsx("label",{className:"form-label",children:"Add Gallery Images"}),a.jsx("input",{type:"file",className:"form-control",accept:"image/*",multiple:!0,onChange:N=>Xt(N,!1),disabled:me}),a.jsx("small",{className:"text-muted mt-2 d-block",children:"Upload multiple images"})]}),Se.length>1?a.jsx("div",{className:"image-preview-grid",children:Se.map((N,w)=>a.jsxs("div",{className:"image-preview-card",children:[w===0&&a.jsx("span",{className:"primary-badge",children:"PRIMARY"}),a.jsx("img",{src:De(N),alt:`Gallery ${w+1}`,onError:H=>H.target.src="https://via.placeholder.com/150?text=Error"}),a.jsxs("div",{className:"image-preview-overlay",children:[a.jsx("button",{type:"button",className:"image-control-btn",onClick:()=>z(De(N)),title:"View full",children:"🔍"}),w>0&&a.jsx("button",{type:"button",className:"image-control-btn",onClick:()=>Ct(w),title:"Move up",children:"⬆️"}),w<Se.length-1&&a.jsx("button",{type:"button",className:"image-control-btn",onClick:()=>Ue(w),title:"Move down",children:"⬇️"}),a.jsx("button",{type:"button",className:"image-control-btn delete",onClick:()=>Ja(w),title:"Remove",children:"🗑️"})]})]},w))}):a.jsxs("div",{className:"text-center text-muted py-3",style:{backgroundColor:"#1e293b",borderRadius:"8px",marginBottom:"1rem"},children:[a.jsx("div",{style:{fontSize:"1.5rem"},children:"🖼️"}),a.jsx("small",{children:"No gallery images yet"})]})]}),a.jsxs("div",{className:"form-section",children:[a.jsx("h3",{className:"form-section-title",children:"🔍 SEO Optimization"}),a.jsxs("div",{className:"row g-3",children:[a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Meta Title"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., Best LED Lights - 10W Energy Efficient Bulbs",value:A.meta_title,onChange:N=>Y({...A,meta_title:N.target.value}),maxLength:"255"}),a.jsx("small",{className:"text-muted mt-2 d-block",children:"ℹ️ Max 255 characters."})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Meta Description"}),a.jsx("textarea",{className:"form-control",placeholder:"e.g., High-quality LED bulbs...",value:A.meta_description,onChange:N=>Y({...A,meta_description:N.target.value}),rows:"2",maxLength:"500"}),a.jsx("small",{className:"text-muted mt-2 d-block",children:"ℹ️ Max 500 characters."})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"Meta Keywords"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., LED bulbs, lights, energy efficient",value:A.meta_keywords,onChange:N=>Y({...A,meta_keywords:N.target.value}),maxLength:"500"})]}),a.jsxs("div",{className:"col-12",children:[a.jsx("label",{className:"form-label",children:"SEO-Friendly URL"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., led-bulbs-10w",value:A.seo_url,onChange:N=>{let w=N.target.value.toLowerCase().trim();w=w.replace(/[^a-z0-9-]/g,"-").replace(/-+/g,"-").replace(/^-|-$/g,""),Y({...A,seo_url:w})}}),a.jsx("small",{className:"text-muted mt-2 d-block",children:"ℹ️ Use hyphens, no spaces. Auto-formatted to SEO-friendly URL."}),A.seo_url&&a.jsxs("small",{className:"text-info mt-1 d-block",children:["📝 Preview: ",a.jsxs("code",{style:{background:"rgba(6,182,212,0.15)",padding:"2px 6px",borderRadius:"3px"},children:["/product/",A.seo_url]})]})]})]})]}),a.jsxs("div",{className:"form-section",children:[a.jsx("label",{style:{color:"#94a3b8",fontSize:"0.9rem",display:"block",marginBottom:"0.75rem",fontWeight:"500"},children:"Filter by Category"}),a.jsx("div",{style:{backgroundColor:"#0f172a",border:"1px solid #334155",borderRadius:"8px",height:"120px",overflowY:"auto",padding:"10px",display:"flex",flexWrap:"wrap",gap:"8px",alignContent:"flex-start"},children:b.length>0?b.map(N=>a.jsx("button",{type:"button",onClick:()=>y(N.id.toString()),style:{padding:"8px 12px",backgroundColor:x===N.id.toString()?"#06b6d4":"#1e293b",color:x===N.id.toString()?"#000":"#fff",border:x===N.id.toString()?"2px solid #06b6d4":"1px solid #334155",borderRadius:"6px",fontSize:"0.85rem",cursor:"pointer",fontWeight:x===N.id.toString()?"bold":"normal",transition:"all 0.2s"},children:N.name},N.id)):a.jsx("small",{style:{color:"#64748b"},children:"No categories available"})})]}),a.jsxs("div",{className:"d-grid gap-2 mt-2",children:[a.jsx("button",{className:"btn-primary-custom",onClick:dt,disabled:W,children:W?"⏳ Processing...":l==="edit"?"💾 Update Product":"➕ Add Product"}),a.jsx("button",{className:"btn-outline-custom",onClick:()=>s("list"),children:"❌ Cancel"})]})]})]})}),T&&a.jsx("div",{className:"modal-overlay",onClick:()=>I(!1),children:a.jsxs("div",{className:"modal-content",onClick:N=>N.stopPropagation(),children:[a.jsxs("div",{className:"modal-header",children:[a.jsx("h2",{className:"modal-title",children:"➕ Create New Category"}),a.jsx("button",{className:"close-btn",onClick:()=>I(!1),children:"✕"})]}),a.jsxs("div",{className:"form-section",children:[a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:"form-label",children:"Category Name *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., LED Lights",value:Ne.name,onChange:N=>{const w=N.target.value;K({...Ne,name:w,slug:Ta(w)})}})]}),a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:"form-label",children:"Slug *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"led-lights",value:Ne.slug,onChange:N=>K({...Ne,slug:N.target.value})}),a.jsx("small",{className:"text-muted",children:"URL-friendly version of the name"})]}),a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:"form-label",children:"Parent Category"}),a.jsxs("select",{className:"form-select",value:Ne.parent_id||"",onChange:N=>K({...Ne,parent_id:N.target.value||null}),children:[a.jsx("option",{value:"",children:"None (Main Category)"}),b.map(N=>a.jsx("option",{value:N.id,children:N.name},N.id))]})]}),a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:"form-label",children:"Image URL"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"https://example.com/category.jpg",value:Ne.image,onChange:N=>K({...Ne,image:N.target.value})})]}),a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:"form-label",children:"Color (CSS)"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"linear-gradient(135deg, #667eea 0%, #764ba2 100%)",value:Ne.color,onChange:N=>K({...Ne,color:N.target.value})})]}),a.jsxs("div",{className:"mb-3",children:[a.jsx("label",{className:"form-label",children:"Description"}),a.jsx("textarea",{className:"form-control",rows:"3",placeholder:"Category description...",value:Ne.description,onChange:N=>K({...Ne,description:N.target.value})})]}),a.jsxs("div",{className:"d-grid gap-2",children:[a.jsx("button",{className:"btn-primary-custom",onClick:ee,children:"✅ Create Category"}),a.jsx("button",{className:"btn-outline-custom",onClick:()=>I(!1),children:"❌ Cancel"})]})]})]})})]})]})}function Uf(){const[l,s]=h.useState([]),[c,d]=h.useState(!1),[u,p]=h.useState(null),[x,y]=h.useState(""),[f,g]=h.useState("All"),[b,j]=h.useState(null),[k,D]=h.useState(!1),[W,V]=h.useState(!1);h.useEffect(()=>{C()},[]);const C=async()=>{d(!0),p(null);try{console.log("Fetching orders from:",`${he}/orders.php`);const R=await fetch(`${he}/orders.php`);if(!R.ok)throw new Error(`HTTP ${R.status}`);const A=await R.json();console.log("Orders response:",A),A.success&&A.data?(console.log("Setting orders:",A.data.length),s(A.data)):p(A.message||"Failed to fetch orders")}catch(R){console.error("❌ Error fetching orders:",R.message),p("Failed to fetch orders: "+R.message)}finally{d(!1)}},E=async R=>{try{const Y=await(await fetch(`${he}/orders.php?id=${R}`)).json();Y.success?(j(Y.data),D(!0)):alert("Error: "+Y.message)}catch(A){alert("Failed to fetch order details: "+A.message)}},T=async(R,A)=>{if(window.confirm(`Change order status to ${A}?`)){V(!0);try{const le=await(await fetch(`${he}/orders.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:R,status:A})})).json();le.success?(alert("Order status updated successfully!"),C(),b&&b.id===R&&E(R)):alert("Error: "+le.message)}catch(Y){alert("Failed to update status: "+Y.message)}finally{V(!1)}}},I=async R=>{if(window.confirm("Are you sure you want to delete this order?"))try{const Y=await(await fetch(`${he}/orders.php?id=${R}`,{method:"DELETE"})).json();Y.success?(alert("Order deleted successfully!"),C(),D(!1)):alert("Error: "+Y.message)}catch(A){alert("Failed to delete order: "+A.message)}},O=R=>({Pending:"#f59e0b",Processing:"#8b5cf6",Shipped:"#06b6d4",Delivered:"#10b981",Cancelled:"#ef4444"})[R]||"#94a3b8",z=R=>{const A=R?.toLowerCase().trim();return{pending:"📋",processing:"⚙️",shipped:"🚚",delivered:"✅",cancelled:"❌"}[A]||"📦"},re=l.filter(R=>{const A=R.order_number?.toLowerCase().includes(x.toLowerCase())||R.customer_name?.toLowerCase().includes(x.toLowerCase())||R.customer_email?.toLowerCase().includes(x.toLowerCase()),Y=f==="All"||R.status===f;return A&&Y});return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"order-container",children:[a.jsxs("div",{className:"header-card",children:[a.jsx("h1",{className:"page-title",children:"📦 Order Management"}),a.jsx("p",{className:"text-muted mb-0",children:"Manage all customer orders"}),a.jsxs("div",{className:"stats-row",children:[a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:l.length}),a.jsx("div",{className:"stat-label",children:"Total Orders"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:l.filter(R=>R.status==="Pending").length}),a.jsx("div",{className:"stat-label",children:"Pending"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:l.filter(R=>R.status==="Processing").length}),a.jsx("div",{className:"stat-label",children:"Processing"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsx("div",{className:"stat-value",children:l.filter(R=>R.status==="Delivered").length}),a.jsx("div",{className:"stat-label",children:"Delivered"})]}),a.jsxs("div",{className:"stat-box",children:[a.jsxs("div",{className:"stat-value",children:["₹",l.reduce((R,A)=>R+parseFloat(A.total_amount||0),0).toLocaleString()]}),a.jsx("div",{className:"stat-label",children:"Total Revenue"})]})]})]}),u&&a.jsxs("div",{className:"error-message",children:["⚠️ ",u]}),a.jsx("div",{className:"controls-card",children:a.jsxs("div",{className:"row g-3",children:[a.jsx("div",{className:"col-md-6",children:a.jsx("input",{type:"text",className:"search-input w-100",placeholder:"🔍 Search by Order ID, Customer Name or Email...",value:x,onChange:R=>y(R.target.value)})}),a.jsx("div",{className:"col-md-3",children:a.jsxs("select",{className:"form-select",value:f,onChange:R=>g(R.target.value),children:[a.jsx("option",{value:"All",children:"All Status"}),a.jsx("option",{value:"Pending",children:"Pending"}),a.jsx("option",{value:"Processing",children:"Processing"}),a.jsx("option",{value:"Shipped",children:"Shipped"}),a.jsx("option",{value:"Delivered",children:"Delivered"}),a.jsx("option",{value:"Cancelled",children:"Cancelled"})]})}),a.jsx("div",{className:"col-md-1",children:a.jsx("button",{className:"btn-outline-custom w-100",onClick:C,children:"🔄 Refresh"})}),a.jsx("div",{className:"col-md-2",children:a.jsx("button",{className:"btn-outline-custom w-100",onClick:()=>{if(re.length===0){alert("No orders to download");return}id(re,"orders",["id","order_number","customer_name","customer_email","total_items","total_amount","payment_method","status","created_at"])},style:{color:"#10b981",borderColor:"#10b981"},children:"⬇️ Download"})})]})}),c?a.jsx("div",{className:"loading-spinner",children:"⏳ Loading orders..."}):a.jsxs("div",{className:"orders-table-card",children:[a.jsx("div",{className:"table-responsive",children:a.jsxs("table",{className:"table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Order ID"}),a.jsx("th",{children:"Customer"}),a.jsx("th",{children:"Items"}),a.jsx("th",{children:"Total"}),a.jsx("th",{children:"Payment"}),a.jsx("th",{children:"Date"}),a.jsx("th",{children:"Status"}),a.jsx("th",{children:"Actions"})]})}),a.jsx("tbody",{children:re.map(R=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("span",{className:"order-id",children:R.order_number})}),a.jsxs("td",{children:[a.jsx("div",{className:"customer-name",children:R.customer_name}),a.jsx("div",{className:"customer-email",children:R.customer_email})]}),a.jsx("td",{children:a.jsxs("span",{className:"badge bg-secondary",children:[R.total_items," items"]})}),a.jsxs("td",{className:"fw-bold",style:{color:"#10b981"},children:["₹",parseFloat(R.total_amount).toLocaleString()]}),a.jsx("td",{children:a.jsx("span",{className:"badge bg-info",children:R.payment_method})}),a.jsx("td",{style:{color:"#94a3b8"},children:new Date(R.created_at).toLocaleDateString("en-IN")}),a.jsx("td",{children:a.jsxs("span",{className:`status-badge ${R.status?.toLowerCase()}`,children:[z(R.status)," ",R.status]})}),a.jsx("td",{children:a.jsxs("div",{className:"d-flex gap-2",children:[a.jsx("button",{className:"action-btn",onClick:()=>E(R.id),title:"View Details",children:"👁️ View"}),a.jsx("button",{className:"action-btn delete",onClick:()=>I(R.id),title:"Delete",children:"🗑️"})]})})]},R.id))})]})}),re.length===0&&a.jsxs("div",{className:"text-center py-5 text-muted",children:[a.jsx("div",{style:{fontSize:"3rem"},children:"📭"}),a.jsx("p",{className:"mt-3",children:"No orders found"})]})]}),k&&b&&a.jsx("div",{className:"modal-overlay",onClick:()=>D(!1),children:a.jsxs("div",{className:"modal-content",onClick:R=>R.stopPropagation(),children:[a.jsxs("div",{className:"modal-header",children:[a.jsxs("h2",{className:"modal-title",children:["Order Details - ",b.order_number]}),a.jsx("button",{className:"close-btn",onClick:()=>D(!1),children:"✕"})]}),a.jsxs("div",{className:"detail-section",children:[a.jsx("div",{className:"detail-title",children:"👤 Customer Information"}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Name:"}),a.jsx("span",{className:"detail-value",children:b.customer_name})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Email:"}),a.jsx("span",{className:"detail-value",children:b.customer_email})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Phone:"}),a.jsx("span",{className:"detail-value",children:b.customer_phone})]})]}),a.jsxs("div",{className:"detail-section",children:[a.jsx("div",{className:"detail-title",children:"📍 Shipping Address"}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Address:"}),a.jsx("span",{className:"detail-value",children:b.shipping_address})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"City:"}),a.jsx("span",{className:"detail-value",children:b.shipping_city})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"State:"}),a.jsx("span",{className:"detail-value",children:b.shipping_state})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Pincode:"}),a.jsx("span",{className:"detail-value",children:b.shipping_pincode})]})]}),a.jsxs("div",{className:"detail-section",children:[a.jsx("div",{className:"detail-title",children:"🛍️ Order Items"}),b.items&&b.items.map((R,A)=>a.jsxs("div",{className:"item-card",children:[a.jsx("img",{src:R.product_image||"https://via.placeholder.com/80",alt:R.product_name,className:"item-image",onError:Y=>Y.target.src="https://via.placeholder.com/80?text=No+Image"}),a.jsxs("div",{className:"item-info",children:[a.jsx("div",{className:"item-name",children:R.product_name}),a.jsxs("div",{className:"item-sku",children:["SKU: ",R.product_sku]}),a.jsxs("div",{className:"mt-2",children:[a.jsxs("span",{className:"badge bg-secondary me-2",children:["Qty: ",R.quantity]}),a.jsxs("span",{className:"badge bg-success",children:["₹",R.price," × ",R.quantity," = ₹",R.subtotal]})]})]})]},A))]}),a.jsxs("div",{className:"detail-section",children:[a.jsx("div",{className:"detail-title",children:"💳 Payment & Status"}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Payment Method:"}),a.jsx("span",{className:"detail-value",children:b.payment_method})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Payment Status:"}),a.jsx("span",{className:"detail-value",children:b.payment_status})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Total Amount:"}),a.jsxs("span",{className:"detail-value",style:{color:"#10b981",fontSize:"1.2rem"},children:["₹",parseFloat(b.total_amount).toLocaleString()]})]}),a.jsxs("div",{className:"detail-row",children:[a.jsx("span",{className:"detail-label",children:"Order Status:"}),a.jsxs("select",{className:"status-select",value:b.status,onChange:R=>T(b.id,R.target.value),disabled:W,style:{background:O(b.status)},children:[a.jsx("option",{value:"Pending",children:"Pending"}),a.jsx("option",{value:"Processing",children:"Processing"}),a.jsx("option",{value:"Shipped",children:"Shipped"}),a.jsx("option",{value:"Delivered",children:"Delivered"}),a.jsx("option",{value:"Cancelled",children:"Cancelled"})]})]})]}),b.notes&&a.jsxs("div",{className:"detail-section",children:[a.jsx("div",{className:"detail-title",children:"📝 Order Notes"}),a.jsx("p",{style:{color:"#94a3b8",margin:0},children:b.notes})]})]})})]})]})}function Hf(){const[l,s]=h.useState([]),[c,d]=h.useState(!1),[u,p]=h.useState(null),[x,y]=h.useState(""),[f,g]=h.useState("All"),[b,j]=h.useState(null),[k,D]=h.useState(!1),[W,V]=h.useState(!1),[C,E]=h.useState({name:"",email:"",password:"",phone:"",role:"customer",capabilities:[]}),[T,I]=h.useState(!1);h.useEffect(()=>{O()},[]);const O=async()=>{d(!0),p(null);try{console.log("Fetching users from:",`${he}/users.php`);const K=await fetch(`${he}/users.php`);if(!K.ok)throw new Error(`HTTP ${K.status}`);const Se=await K.json();console.log("Users response:",Se),Se.success&&Se.data?(console.log("Setting users:",Se.data.length),s(Se.data)):p(Se.message||"Failed to fetch users")}catch(K){console.error("❌ Error fetching users:",K.message),p(K.message)}finally{d(!1)}},z=async K=>{const xe=await(await fetch(`${he}/users.php?id=${K}`)).json();if(xe.success){const F=xe.data;try{F.capabilities=F.capabilities?JSON.parse(F.capabilities):[]}catch{F.capabilities=F.capabilities||[]}j(F),D(!0)}},re=async K=>{K.preventDefault(),I(!0);const xe=await(await fetch(`${he}/users.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(C)})).json();xe.success?(O(),V(!1),E({name:"",email:"",password:"",phone:"",role:"customer",capabilities:[]})):alert(xe.message),I(!1)},R=async(K,Se)=>{confirm("Change role?")&&await A({id:K,role:Se})},A=async K=>{const xe=await(await fetch(`${he}/users.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(K)})).json();xe.success?(O(),K.id&&z(K.id)):alert(xe.message||"Error updating user")},Y=async(K,Se)=>{confirm("Save capabilities?")&&await A({id:K,capabilities:Se})},le=async K=>{if(!confirm("Delete user?"))return;(await(await fetch(`${he}/users.php?id=${K}`,{method:"DELETE"})).json()).success&&(O(),D(!1))},je=l.filter(K=>(K.name?.toLowerCase().includes(x.toLowerCase())||K.email?.toLowerCase().includes(x.toLowerCase())||K.phone?.includes(x))&&(f==="All"||K.role===f)),Ne=["products","seo","pages","orders","users","settings"];return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"user-container",children:[a.jsxs("div",{className:"top-navbar",children:[a.jsx("div",{children:a.jsx("h1",{className:"page-title",children:"👥 User Management"})}),a.jsx("button",{className:"add-btn",onClick:()=>V(!0),children:"➕ Add New User"})]}),u&&a.jsxs("div",{className:"error-alert",children:["⚠️ ",u]}),a.jsxs("div",{style:{display:"flex",gap:"1rem",marginBottom:"1.5rem"},children:[a.jsx("input",{className:"search-box",type:"text",placeholder:"🔍 Search by name, email, or phone...",value:x,onChange:K=>y(K.target.value),style:{flex:1}}),a.jsx("button",{className:"add-btn",onClick:()=>{if(je.length===0){alert("No users to download");return}id(je,"users",["id","name","email","phone","role","created_at"])},style:{background:"#10b981",border:"none",whiteSpace:"nowrap"},children:"⬇️ Download"})]}),a.jsx("div",{className:"user-table-card",children:a.jsx("div",{className:"table-responsive",children:a.jsxs("table",{className:"table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{width:"60px"},children:"ID"}),a.jsx("th",{style:{width:"150px"},children:"Name"}),a.jsx("th",{style:{width:"200px"},children:"Email"}),a.jsx("th",{style:{width:"120px"},children:"Phone"}),a.jsx("th",{style:{width:"100px"},children:"Role"}),a.jsx("th",{style:{width:"120px"},children:"Actions"})]})}),a.jsx("tbody",{children:c?a.jsx("tr",{children:a.jsx("td",{colSpan:"6",className:"loading-spinner",children:"⏳ Loading users..."})}):je.length>0?je.map(K=>a.jsxs("tr",{children:[a.jsx("td",{children:a.jsxs("span",{className:"user-id",children:["#",K.id]})}),a.jsx("td",{children:a.jsx("div",{className:"user-info",children:a.jsx("span",{className:"user-name",children:K.name})})}),a.jsx("td",{children:K.email}),a.jsx("td",{children:K.phone||"-"}),a.jsx("td",{children:a.jsx("span",{className:`role-badge role-${K.role.toLowerCase()}`,children:K.role.charAt(0).toUpperCase()+K.role.slice(1)})}),a.jsx("td",{children:a.jsxs("div",{className:"action-buttons",children:[a.jsx("button",{className:"icon-btn",onClick:()=>z(K.id),title:"View Details",children:"👁️ View"}),a.jsx("button",{className:"icon-btn danger",onClick:()=>le(K.id),title:"Delete User",children:"🗑️"})]})})]},K.id)):a.jsx("tr",{children:a.jsx("td",{colSpan:"6",style:{textAlign:"center",padding:"2rem",color:"#94a3b8"},children:"No users found"})})})]})})}),k&&b&&a.jsx("div",{className:"modal-overlay",onClick:()=>D(!1),children:a.jsxs("div",{className:"modal-content",onClick:K=>K.stopPropagation(),children:[a.jsx("h2",{className:"modal-title",children:"👤 User Details"}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Name"}),a.jsx("input",{type:"text",className:"form-control-custom",value:b.name,readOnly:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Email"}),a.jsx("input",{type:"email",className:"form-control-custom",value:b.email,readOnly:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Phone"}),a.jsx("input",{type:"text",className:"form-control-custom",value:b.phone||"-",readOnly:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Role *"}),a.jsxs("select",{className:"form-control-custom",value:b.role,onChange:K=>R(b.id,K.target.value),children:[a.jsx("option",{value:"customer",children:"Customer"}),a.jsx("option",{value:"admin",children:"Admin"}),a.jsx("option",{value:"vendor",children:"Vendor"})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Capabilities"}),a.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:Ne.map(K=>a.jsxs("label",{style:{display:"flex",gap:6,alignItems:"center"},children:[a.jsx("input",{type:"checkbox",checked:(C.capabilities||[]).includes(K),onChange:Se=>{const xe=[...C.capabilities||[]];if(Se.target.checked)xe.includes(K)||xe.push(K);else{const F=xe.indexOf(K);F!==-1&&xe.splice(F,1)}E({...C,capabilities:xe})}}),a.jsx("span",{style:{textTransform:"capitalize"},children:K})]},K))})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Capabilities"}),a.jsx("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:Ne.map(K=>a.jsxs("label",{style:{display:"flex",gap:6,alignItems:"center"},children:[a.jsx("input",{type:"checkbox",checked:(b.capabilities||[]).includes(K),onChange:Se=>{const xe=[...b.capabilities||[]];if(Se.target.checked)xe.includes(K)||xe.push(K);else{const F=xe.indexOf(K);F!==-1&&xe.splice(F,1)}j({...b,capabilities:xe})}}),a.jsx("span",{style:{textTransform:"capitalize"},children:K})]},K))}),a.jsx("div",{style:{marginTop:10},children:a.jsx("button",{type:"button",className:"btn btn-primary",onClick:()=>Y(b.id,b.capabilities),children:"Save Capabilities"})})]}),a.jsx("div",{className:"btn-group",children:a.jsx("button",{className:"btn btn-secondary",onClick:()=>D(!1),children:"✖️ Close"})})]})}),W&&a.jsx("div",{className:"modal-overlay",onClick:()=>V(!1),children:a.jsxs("div",{className:"modal-content",onClick:K=>K.stopPropagation(),children:[a.jsx("h2",{className:"modal-title",children:"➕ Add New User"}),a.jsxs("form",{onSubmit:re,children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Name *"}),a.jsx("input",{type:"text",className:"form-control-custom",value:C.name,onChange:K=>E({...C,name:K.target.value}),placeholder:"Full name",required:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Email *"}),a.jsx("input",{type:"email",className:"form-control-custom",value:C.email,onChange:K=>E({...C,email:K.target.value}),placeholder:"user@example.com",required:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Password *"}),a.jsx("input",{type:"password",className:"form-control-custom",value:C.password,onChange:K=>E({...C,password:K.target.value}),placeholder:"••••••••",required:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Phone"}),a.jsx("input",{type:"tel",className:"form-control-custom",value:C.phone,onChange:K=>E({...C,phone:K.target.value}),placeholder:"+1 (555) 000-0000"})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Role *"}),a.jsxs("select",{className:"form-control-custom",value:C.role,onChange:K=>E({...C,role:K.target.value}),children:[a.jsx("option",{value:"customer",children:"Customer"}),a.jsx("option",{value:"admin",children:"Admin"}),a.jsx("option",{value:"vendor",children:"Vendor"})]})]}),a.jsxs("div",{className:"btn-group",children:[a.jsx("button",{type:"submit",className:"btn btn-primary",disabled:T,children:T?"⏳ Creating...":"✅ Create User"}),a.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>V(!1),disabled:T,children:"✖️ Cancel"})]})]})]})})]})]})}const qf=()=>{const[l,s]=h.useState([]),[c,d]=h.useState(!0),[u,p]=h.useState(!1),[x,y]=h.useState(!1),[f,g]=h.useState(!1),[b,j]=h.useState(""),[k,D]=h.useState(!1),[W,V]=h.useState(null),[C,E]=h.useState(""),[T,I]=h.useState(""),[O,z]=h.useState(!1),[re,R]=h.useState(null),[A,Y]=h.useState({id:"",name:"",slug:"",image_url:"",description:"",parent_id:null});h.useEffect(()=>{le()},[]);const le=async()=>{d(!0);try{console.log("Fetching admin categories from:",`${he}/categories.php?subcategories=true`);const J=await fetch(`${he}/categories.php?subcategories=true`);if(!J.ok)throw new Error(`HTTP ${J.status}`);const S=await J.json();console.log("Admin Categories response:",S),S.success&&S.data&&(console.log("Setting admin categories:",S.data.length),s(S.data))}catch(J){console.error("❌ Error fetching admin categories:",J)}finally{d(!1)}},je=async J=>{const S=J.target.files[0];if(!S)return;if(!["image/jpeg","image/jpg","image/png","image/gif","image/webp","image/avif"].includes(S.type)){alert("Please select a valid image file (JPG, PNG, GIF, WebP, or AVIF)");return}if(S.size>5*1024*1024){alert("File size must be less than 5MB");return}g(!0);try{const ee=new FormData;ee.append("image",S),ee.append("folder","categories"),console.log("Uploading image to:",`${he}/upload-category.php`);const X=await(await fetch(`${he}/upload-category.php`,{method:"POST",body:ee})).json();if(console.log("Upload response:",X),X.success){const fe=X.path||X.url;console.log("Setting image_url to:",fe),Y(Z=>({...Z,image_url:fe})),j(De(fe)),alert("✅ Image uploaded successfully!")}else alert("❌ Error uploading image: "+X.message)}catch(ee){console.error("Error uploading image:",ee),alert("❌ Failed to upload image: "+ee.message)}finally{g(!1)}},Ne=async J=>{J.preventDefault(),console.log("Submitting category:",A);try{const S=x?"PUT":"POST",L={...A,id:A.id,image_url:A.image_url||null,parent_id:A.parent_id||null};console.log("Payload:",L);const de=await(await fetch(`${he}/categories.php`,{method:S,headers:{"Content-Type":"application/json"},body:JSON.stringify(L)})).json();console.log("Server response:",de),de.success?(alert(x?"✅ Category updated!":"✅ Category created!"),le(),p(!1),xe()):alert("❌ Error: "+de.message)}catch(S){console.error("Error:",S),alert("❌ Failed to save category: "+S.message)}},K=J=>{console.log("Editing category:",J),y(!0),Y({...J,parent_id:J.parent_id?J.parent_id:null}),j(De(J.image_url||J.image||"")),p(!0)},Se=async J=>{if(window.confirm("Are you sure you want to delete this category?"))try{const L=await(await fetch(`${he}/categories.php?id=${J}`,{method:"DELETE"})).json();L.success?(alert("Category deleted!"),le()):alert("Error: "+L.message)}catch(S){console.error("Error deleting category:",S),alert("Failed to delete category")}},xe=()=>{Y({id:"",name:"",slug:"",image_url:"",description:"",parent_id:null}),j("")},F=()=>{y(!1),xe(),p(!0)},se=J=>{V(J),D(!0),E(""),I("")},me=async J=>{if(J.preventDefault(),!C.trim()){alert("Please enter a subcategory name");return}z(!0);try{const L=await(await fetch(`${he}/subcategories.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({category_id:W.id,name:C,description:T})})).json();L.success?(alert("Subcategory created!"),le(),D(!1),E(""),I("")):alert("Error: "+L.message)}catch(S){console.error("Error creating subcategory:",S),alert("Failed to create subcategory")}finally{z(!1)}},ae=async(J,S)=>{if(window.confirm("Delete this subcategory?"))try{const ee=await(await fetch(`${he}/subcategories.php?id=${J}`,{method:"DELETE"})).json();ee.success?(alert("Subcategory deleted!"),le()):alert("Error: "+ee.message)}catch(L){console.error("Error deleting subcategory:",L),alert("Failed to delete subcategory")}};return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"admin-container",children:[a.jsxs("div",{className:"top-navbar",children:[a.jsx("div",{children:a.jsx("h1",{className:"page-title",children:"📁 Category Management"})}),a.jsx("button",{className:"add-btn",onClick:F,children:"➕ Add New Category"})]}),c?a.jsx("div",{className:"loading-spinner",children:"⏳ Loading categories..."}):a.jsx("div",{className:"category-table-card",children:a.jsx("div",{className:"table-responsive",children:a.jsxs("table",{className:"table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{width:"30px"}}),a.jsx("th",{style:{width:"80px"},children:"Image"}),a.jsx("th",{style:{width:"200px"},children:"Category Name"}),a.jsx("th",{style:{width:"150px"},children:"Slug"}),a.jsx("th",{style:{width:"100px"},children:"Products"}),a.jsx("th",{style:{width:"120px"},children:"Subcategories"}),a.jsx("th",{style:{width:"150px"},children:"Actions"})]})}),a.jsx("tbody",{children:l.map(J=>a.jsxs(ht.Fragment,{children:[a.jsxs("tr",{children:[a.jsx("td",{children:a.jsx("button",{className:`expand-btn ${re===J.id?"active":""}`,onClick:()=>R(re===J.id?null:J.id),title:re===J.id?"Collapse":"Expand",children:"▼"})}),a.jsx("td",{children:J.image_url||J.image?a.jsx("img",{src:De(J.image_url||J.image),alt:J.name,className:"category-img"}):a.jsx("div",{className:"category-img",style:{background:"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"},children:"No Image"})}),a.jsx("td",{children:a.jsxs("div",{className:"category-info",children:[a.jsx("span",{className:"category-name",children:J.name}),J.description&&a.jsx("small",{style:{color:"#94a3b8"},children:J.description})]})}),a.jsx("td",{children:a.jsx("code",{className:"category-slug",children:J.slug})}),a.jsx("td",{children:a.jsx("span",{className:"badge-count",children:J.product_count||0})}),a.jsx("td",{children:a.jsx("span",{className:"badge-count",children:J.subcategories?.length||0})}),a.jsx("td",{children:a.jsxs("div",{className:"action-buttons",children:[a.jsx("button",{className:"icon-btn",onClick:()=>K(J),title:"Edit",children:"✏️ Edit"}),a.jsx("button",{className:"icon-btn",onClick:()=>se(J),title:"Add Subcategory",style:{color:"#06b6d4"},children:"➕ Subcategory"}),a.jsx("button",{className:"icon-btn danger",onClick:()=>Se(J.id),title:"Delete",children:"🗑️"})]})})]}),re===J.id&&J.subcategories&&J.subcategories.length>0&&a.jsx("tr",{className:"subcategory-row show",children:a.jsx("td",{colSpan:"7",children:a.jsxs("div",{className:"subcategory-content",children:[a.jsx("h6",{style:{marginBottom:"1rem",color:"#06b6d4",fontWeight:"600"},children:"Subcategories"}),a.jsxs("table",{className:"subcategory-table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{children:"Name"}),a.jsx("th",{style:{width:"100px"},children:"Products"}),a.jsx("th",{style:{width:"120px"},children:"Slug"}),a.jsx("th",{style:{width:"80px"},children:"Actions"})]})}),a.jsx("tbody",{children:J.subcategories.map(S=>a.jsxs("tr",{children:[a.jsx("td",{children:S.name}),a.jsx("td",{children:a.jsx("span",{className:"badge-count",children:S.product_count||0})}),a.jsx("td",{children:a.jsx("code",{style:{color:"#06b6d4",fontSize:"0.8rem"},children:S.slug})}),a.jsx("td",{children:a.jsx("button",{className:"icon-btn danger",onClick:()=>ae(S.id,J.id),title:"Delete",style:{padding:"0.4rem 0.6rem",fontSize:"0.85rem"},children:"🗑️"})})]},S.id))})]})]})})})]},J.id))})]})})}),u&&a.jsx("div",{className:"modal-overlay",onClick:()=>!x&&p(!1),children:a.jsxs("div",{className:"modal-content",onClick:J=>J.stopPropagation(),children:[a.jsx("h2",{className:"modal-title",children:x?"✏️ Edit Category":"➕ Add New Category"}),a.jsxs("form",{onSubmit:Ne,children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Category Name *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., Lighting",value:A.name,onChange:J=>Y({...A,name:J.target.value}),required:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Slug *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., lighting",value:A.slug,onChange:J=>Y({...A,slug:J.target.value}),required:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Parent Category"}),a.jsxs("select",{className:"form-control",value:A.parent_id||"",onChange:J=>Y({...A,parent_id:J.target.value?parseInt(J.target.value,10):null}),children:[a.jsx("option",{value:"",children:"No parent (top-level category)"}),l.filter(J=>J.id!==A.id).map(J=>a.jsx("option",{value:J.id,children:J.name},J.id))]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Description"}),a.jsx("textarea",{className:"form-control",rows:"3",placeholder:"Category description...",value:A.description,onChange:J=>Y({...A,description:J.target.value})})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Category Image"}),a.jsx("input",{type:"file",className:"form-control",accept:"image/*",onChange:je,disabled:f}),b&&a.jsxs("div",{style:{marginTop:"1rem"},children:[a.jsx("img",{src:b,alt:"Preview",style:{maxWidth:"200px",borderRadius:"0.5rem",display:"block"},onError:J=>{console.error("Image failed to load:",b)}}),a.jsxs("small",{style:{color:"#64748b",marginTop:"0.5rem",display:"block"},children:["Current image: ",b]})]})]}),a.jsxs("div",{className:"btn-group",children:[a.jsx("button",{type:"submit",className:"btn btn-primary",children:x?"✅ Update Category":"✅ Create Category"}),a.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>{p(!1),xe()},children:"✖️ Cancel"})]})]})]})}),k&&W&&a.jsx("div",{className:"modal-overlay",onClick:()=>D(!1),children:a.jsxs("div",{className:"modal-content",onClick:J=>J.stopPropagation(),children:[a.jsxs("h2",{className:"modal-title",children:['➕ Add Subcategory to "',W.name,'"']}),a.jsxs("form",{onSubmit:me,children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Subcategory Name *"}),a.jsx("input",{type:"text",className:"form-control",placeholder:"e.g., LED Bulbs",value:C,onChange:J=>E(J.target.value),required:!0,autoFocus:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Description"}),a.jsx("textarea",{className:"form-control",rows:"3",placeholder:"Subcategory description...",value:T,onChange:J=>I(J.target.value)})]}),a.jsxs("div",{className:"btn-group",children:[a.jsx("button",{type:"submit",className:"btn btn-primary",disabled:O,children:O?"⏳ Creating...":"✅ Create Subcategory"}),a.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>D(!1),disabled:O,children:"✖️ Cancel"})]})]})]})})]})]})};function Yf(){const[l,s]=h.useState([]),[c,d]=h.useState(!1),[u,p]=h.useState(!1),[x,y]=h.useState(null),[f,g]=h.useState({code:"",discount_type:"percentage",discount_value:"",max_use:"",min_order_amount:"",valid_from:"",valid_until:"",is_active:1});h.useEffect(()=>{b()},[]);const b=async()=>{d(!0);try{const E=await(await fetch(`${he}/coupons.php`)).json();E.success&&s(E.data||[])}catch(C){console.error("Error fetching coupons:",C)}finally{d(!1)}},j=C=>{const{name:E,value:T,type:I,checked:O}=C.target;g(z=>({...z,[E]:I==="checkbox"?O?1:0:T}))},k=async C=>{C.preventDefault();try{const E=x?`${he}/coupons.php`:`${he}/coupons.php`,I=await(await fetch(E,{method:x?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(x?{...f,id:x}:f)})).json();I.success?(alert(x?"Coupon updated successfully!":"Coupon created successfully!"),b(),W()):alert("Error: "+I.message)}catch(E){alert("Error saving coupon: "+E.message)}},D=async C=>{if(confirm("Are you sure you want to delete this coupon?"))try{(await(await fetch(`${he}/coupons.php?id=${C}`,{method:"DELETE"})).json()).success&&(alert("Coupon deleted successfully!"),b())}catch(E){alert("Error deleting coupon: "+E.message)}},W=()=>{g({code:"",discount_type:"percentage",discount_value:"",max_use:"",min_order_amount:"",valid_from:"",valid_until:"",is_active:1}),y(null),p(!1)},V=C=>{g(C),y(C.id),p(!0)};return a.jsxs("div",{style:{padding:"2rem",minHeight:"100vh",backgroundColor:"#0f172a",color:"#fff",width:"100%",boxSizing:"border-box"},children:[a.jsx("style",{children:`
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
      `}),a.jsx("h1",{style:{fontSize:"2rem",marginBottom:"2rem"},children:"Coupon Management"}),a.jsx("button",{onClick:()=>p(!u),style:{padding:"10px 20px",backgroundColor:"#06b6d4",color:"#fff",border:"none",borderRadius:"8px",cursor:"pointer",marginBottom:"2rem",fontSize:"1rem"},children:u?"Close Form":"+ Add New Coupon"}),u&&a.jsxs("form",{onSubmit:k,style:{backgroundColor:"#1e293b",padding:"2rem",borderRadius:"12px",marginBottom:"2rem",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[a.jsxs("div",{children:[a.jsx("label",{children:"Coupon Code *"}),a.jsx("input",{type:"text",name:"code",value:f.code,onChange:j,placeholder:"e.g., SAVE50",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{children:"Discount Type *"}),a.jsxs("select",{name:"discount_type",value:f.discount_type,onChange:j,style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},children:[a.jsx("option",{value:"percentage",children:"Percentage (%)"}),a.jsx("option",{value:"fixed",children:"Fixed Amount (₹)"})]})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[a.jsxs("div",{children:[a.jsx("label",{children:"Discount Value *"}),a.jsx("input",{type:"number",name:"discount_value",value:f.discount_value,onChange:j,placeholder:"e.g., 50",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{children:"Max Usage Limit"}),a.jsx("input",{type:"number",name:"max_use",value:f.max_use,onChange:j,placeholder:"e.g., 100",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[a.jsxs("div",{children:[a.jsx("label",{children:"Minimum Order Amount (₹)"}),a.jsx("input",{type:"number",name:"min_order_amount",value:f.min_order_amount,onChange:j,placeholder:"e.g., 500",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]}),a.jsxs("div",{children:[a.jsx("label",{children:"Valid From"}),a.jsx("input",{type:"datetime-local",name:"valid_from",value:f.valid_from,onChange:j,style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[a.jsxs("div",{children:[a.jsx("label",{children:"Valid Until"}),a.jsx("input",{type:"datetime-local",name:"valid_until",value:f.valid_until,onChange:j,style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"}})]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",marginTop:"1.5rem"},children:[a.jsx("input",{type:"checkbox",name:"is_active",checked:f.is_active,onChange:j,id:"is_active",style:{marginRight:"10px",cursor:"pointer"}}),a.jsx("label",{htmlFor:"is_active",style:{cursor:"pointer"},children:"Active"})]})]}),a.jsxs("div",{style:{display:"flex",gap:"1rem"},children:[a.jsx("button",{type:"submit",style:{padding:"10px 20px",backgroundColor:"#10b981",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer",fontSize:"1rem"},children:x?"Update Coupon":"Create Coupon"}),a.jsx("button",{type:"button",onClick:W,style:{padding:"10px 20px",backgroundColor:"#6b7280",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer",fontSize:"1rem"},children:"Cancel"})]})]}),c?a.jsx("p",{children:"Loading coupons..."}):a.jsxs("div",{style:{overflowX:"auto",backgroundColor:"#1e293b",borderRadius:"12px",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[a.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[a.jsx("thead",{children:a.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Code"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Type"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Value"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Status"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Actions"})]})}),a.jsx("tbody",{children:l.map(C=>a.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[a.jsx("td",{style:{padding:"1rem"},children:a.jsx("strong",{children:C.code})}),a.jsx("td",{style:{padding:"1rem"},children:C.discount_type==="percentage"?"%":"₹"}),a.jsx("td",{style:{padding:"1rem"},children:C.discount_value}),a.jsx("td",{style:{padding:"1rem"},children:a.jsx("span",{style:{padding:"4px 8px",borderRadius:"4px",backgroundColor:C.is_active?"#10b981":"#6b7280",fontSize:"0.75rem"},children:C.is_active?"Active":"Inactive"})}),a.jsxs("td",{style:{padding:"1rem"},children:[a.jsx("button",{onClick:()=>V(C),style:{marginRight:"8px",padding:"6px 12px",backgroundColor:"#3b82f6",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"Edit"}),a.jsx("button",{onClick:()=>D(C.id),style:{padding:"6px 12px",backgroundColor:"#ef4444",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer",fontSize:"0.875rem"},children:"Delete"})]})]},C.id))})]}),l.length===0&&a.jsx("p",{style:{padding:"2rem",textAlign:"center"},children:"No coupons found"})]})]})}function Ff(){const[l,s]=h.useState([]),[c,d]=h.useState(!1),[u,p]=h.useState(!1),[x,y]=h.useState(null),[f,g]=h.useState({name:"",states:"",flat_rate:"",free_shipping_threshold:"",is_active:1,display_order:0});h.useEffect(()=>{b()},[]);const b=async()=>{d(!0);try{const E=await(await fetch(`${he}/shipping.php`)).json();E.success&&s(E.data||[])}catch(C){console.error("Error fetching shipping zones:",C)}finally{d(!1)}},j=C=>{const{name:E,value:T,type:I,checked:O}=C.target;g(z=>({...z,[E]:I==="checkbox"?O?1:0:T}))},k=async C=>{C.preventDefault();try{const E={...f,states:f.states.split(",").map(O=>O.trim())},I=await(await fetch(`${he}/shipping.php`,{method:x?"PUT":"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(x?{...E,id:x}:E)})).json();I.success?(alert(x?"Zone updated!":"Zone created!"),b(),W()):alert("Error: "+I.message)}catch(E){alert("Error: "+E.message)}},D=async C=>{if(confirm("Delete this shipping zone?"))try{(await(await fetch(`${he}/shipping.php?id=${C}`,{method:"DELETE"})).json()).success&&(alert("Zone deleted!"),b())}catch(E){alert("Error: "+E.message)}},W=()=>{g({name:"",states:"",flat_rate:"",free_shipping_threshold:"",is_active:1,display_order:0}),y(null),p(!1)},V=C=>{g({...C,states:Array.isArray(C.states)?C.states.join(", "):C.states}),y(C.id),p(!0)};return a.jsxs("div",{style:{padding:"2rem",minHeight:"100vh",backgroundColor:"#0f172a",color:"#fff",width:"100%",boxSizing:"border-box"},children:[a.jsx("style",{children:`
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
      `}),a.jsx("h1",{style:{fontSize:"2rem",marginBottom:"2rem"},children:"Shipping Zones"}),a.jsx("button",{onClick:()=>p(!u),style:{padding:"10px 20px",backgroundColor:"#06b6d4",color:"#fff",border:"none",borderRadius:"8px",cursor:"pointer",marginBottom:"2rem"},children:u?"Close Form":"+ Add Shipping Zone"}),u&&a.jsxs("form",{onSubmit:k,style:{backgroundColor:"#1e293b",padding:"2rem",borderRadius:"12px",marginBottom:"2rem",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[a.jsxs("div",{children:[a.jsx("label",{children:"Zone Name *"}),a.jsx("input",{type:"text",name:"name",value:f.name,onChange:j,placeholder:"e.g., North India",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{children:"States (comma separated) *"}),a.jsx("input",{type:"text",name:"states",value:f.states,onChange:j,placeholder:"e.g., Delhi, Punjab, Haryana",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]})]}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem",marginBottom:"1rem"},children:[a.jsxs("div",{children:[a.jsx("label",{children:"Flat Shipping Rate (₹) *"}),a.jsx("input",{type:"number",name:"flat_rate",value:f.flat_rate,onChange:j,placeholder:"e.g., 100",step:"0.01",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]}),a.jsxs("div",{children:[a.jsx("label",{children:"Free Shipping Threshold (₹) *"}),a.jsx("input",{type:"number",name:"free_shipping_threshold",value:f.free_shipping_threshold,onChange:j,placeholder:"e.g., 500",step:"0.01",style:{width:"100%",padding:"10px",backgroundColor:"#0f172a",color:"#fff",border:"1px solid #334155",borderRadius:"6px",marginTop:"0.5rem"},required:!0})]})]}),a.jsxs("div",{style:{display:"flex",gap:"1rem",alignItems:"center",marginBottom:"1rem"},children:[a.jsx("input",{type:"checkbox",name:"is_active",checked:f.is_active,onChange:j,id:"is_active",style:{cursor:"pointer"}}),a.jsx("label",{htmlFor:"is_active",style:{cursor:"pointer"},children:"Active"})]}),a.jsxs("div",{style:{display:"flex",gap:"1rem"},children:[a.jsx("button",{type:"submit",style:{padding:"10px 20px",backgroundColor:"#10b981",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer"},children:x?"Update Zone":"Create Zone"}),a.jsx("button",{type:"button",onClick:W,style:{padding:"10px 20px",backgroundColor:"#6b7280",color:"#fff",border:"none",borderRadius:"6px",cursor:"pointer"},children:"Cancel"})]})]}),c?a.jsx("p",{children:"Loading zones..."}):a.jsxs("div",{style:{overflowX:"auto",backgroundColor:"#1e293b",borderRadius:"12px",border:"1px solid rgba(6, 182, 212, 0.2)"},children:[a.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[a.jsx("thead",{children:a.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Zone Name"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"States"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Rate"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Free Above"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Status"}),a.jsx("th",{style:{padding:"1rem",textAlign:"left"},children:"Actions"})]})}),a.jsx("tbody",{children:l.map(C=>a.jsxs("tr",{style:{borderBottom:"1px solid #334155"},children:[a.jsx("td",{style:{padding:"1rem"},children:a.jsx("strong",{children:C.name})}),a.jsx("td",{style:{padding:"1rem"},children:Array.isArray(C.states)?C.states.slice(0,3).join(", ")+(C.states.length>3?"...":""):typeof C.states=="string"?C.states.slice(0,30)+"...":"N/A"}),a.jsxs("td",{style:{padding:"1rem"},children:["₹",C.flat_rate]}),a.jsxs("td",{style:{padding:"1rem"},children:["₹",C.free_shipping_threshold]}),a.jsx("td",{style:{padding:"1rem"},children:a.jsx("span",{style:{padding:"4px 8px",borderRadius:"4px",backgroundColor:C.is_active?"#10b981":"#6b7280"},children:C.is_active?"Active":"Inactive"})}),a.jsxs("td",{style:{padding:"1rem"},children:[a.jsx("button",{onClick:()=>V(C),style:{marginRight:"8px",padding:"6px 12px",backgroundColor:"#3b82f6",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Edit"}),a.jsx("button",{onClick:()=>D(C.id),style:{padding:"6px 12px",backgroundColor:"#ef4444",color:"#fff",border:"none",borderRadius:"4px",cursor:"pointer"},children:"Delete"})]})]},C.id))})]}),l.length===0&&a.jsx("p",{style:{padding:"2rem",textAlign:"center"},children:"No shipping zones found"})]})]})}function Pf(){return a.jsxs("div",{style:{padding:"2rem",color:"#fff",minHeight:"100vh",width:"100%",boxSizing:"border-box"},children:[a.jsx("h1",{style:{fontSize:"2rem",marginBottom:"2rem"},children:"Payment Methods"}),a.jsxs("div",{style:{backgroundColor:"#1e293b",padding:"2rem",borderRadius:"12px",border:"1px solid rgba(6, 182, 212, 0.2)",textAlign:"center"},children:[a.jsx("h3",{children:"Payment Gateway Configuration"}),a.jsxs("div",{style:{marginTop:"2rem"},children:[a.jsx("h4",{children:"Razorpay Integration"}),a.jsx("p",{style:{color:"#94a3b8",marginTop:"1rem"},children:"To enable Razorpay payments:"}),a.jsxs("ol",{style:{textAlign:"left",maxWidth:"500px",margin:"1rem auto",color:"#cbd5e1"},children:[a.jsx("li",{children:"Set your Razorpay Key ID in environment variables"}),a.jsx("li",{children:"Set your Razorpay Key Secret in environment variables"}),a.jsxs("li",{children:["Payment API is ready at ",a.jsx("code",{style:{color:"#06b6d4"},children:"/api/payment.php"})]}),a.jsx("li",{children:"Frontend handles checkout and payment verification"})]})]}),a.jsxs("div",{style:{marginTop:"2rem"},children:[a.jsx("h4",{children:"Payment Methods Available"}),a.jsxs("ul",{style:{listStyle:"none",padding:"1rem 0"},children:[a.jsx("li",{style:{padding:"0.5rem"},children:"✅ Razorpay (Online)"}),a.jsx("li",{style:{padding:"0.5rem"},children:"✅ Bank Transfer (Offline)"}),a.jsx("li",{style:{padding:"0.5rem"},children:"✅ UPI (Online)"}),a.jsx("li",{style:{padding:"0.5rem"},children:"✅ Cash on Delivery (Offline)"})]})]})]})]})}function $f(){const[l,s]=h.useState([{id:"order_confirmation",name:"Order Confirmation",description:"Sent when order is placed",icon:"✅",adminEmail:"admin@electrifit.com",subject:"Order Confirmation - {order_id}",body:`Hello {customer_name},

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
Electrifit Team`}]),[c,d]=h.useState(null),[u,p]=h.useState(null),[x,y]=h.useState(!1),f=b=>{p({...b}),y(!0)},g=()=>{u&&(s(l.map(b=>b.id===u.id?u:b)),y(!1),p(null),alert("Email template updated successfully!"))};return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"email-container",children:[a.jsx("div",{className:"top-navbar",children:a.jsx("h1",{className:"page-title",children:"📧 Email Templates Management"})}),a.jsx("div",{className:"info-box",children:a.jsxs("p",{children:[a.jsx("strong",{children:"📝 Note:"})," Edit email templates for different notification types. Use variables like ","{customer_name}",", ","{order_id}",", ","{order_total}"," in your templates."]})}),a.jsx("div",{className:"templates-grid",children:l.map(b=>a.jsxs("div",{className:"template-card",children:[a.jsx("div",{className:"template-icon",children:b.icon}),a.jsx("div",{className:"template-name",children:b.name}),a.jsx("div",{className:"template-description",children:b.description}),a.jsxs("div",{style:{fontSize:"0.85rem",color:"#64748b",marginBottom:"1rem"},children:[a.jsx("strong",{style:{color:"#06b6d4"},children:"Admin Email:"}),a.jsx("br",{}),b.adminEmail]}),a.jsx("button",{className:"edit-btn",onClick:()=>f(b),children:"✏️ Edit Template"})]},b.id))})]}),x&&u&&a.jsx("div",{className:"modal-overlay",onClick:()=>y(!1),children:a.jsxs("div",{className:"modal-content",onClick:b=>b.stopPropagation(),children:[a.jsx("button",{className:"close-btn",onClick:()=>y(!1),children:"✕"}),a.jsxs("div",{className:"modal-title",children:[a.jsx("span",{children:u.icon}),a.jsxs("span",{children:["Edit ",u.name," Template"]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Admin Email Address"}),a.jsx("input",{type:"email",className:"form-control",value:u.adminEmail,onChange:b=>p({...u,adminEmail:b.target.value}),placeholder:"admin@example.com"}),a.jsxs("div",{className:"variables-hint",children:[a.jsx("strong",{children:"💡 Tip:"})," This email will be used as the sender address for this template type."]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Email Subject Line"}),a.jsx("input",{type:"text",className:"form-control",value:u.subject,onChange:b=>p({...u,subject:b.target.value}),placeholder:"Email subject..."}),a.jsxs("div",{className:"variables-hint",children:[a.jsx("strong",{children:"Available Variables:"})," ","{customer_name}",", ","{order_id}",", ","{order_total}",", ","{order_date}",", ","{tracking_link}",", ","{delivery_date}",", ","{order_details}"]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Email Body"}),a.jsx("textarea",{className:"form-control",value:u.body,onChange:b=>p({...u,body:b.target.value}),placeholder:"Email body text..."}),a.jsxs("div",{className:"variables-hint",children:[a.jsx("strong",{children:"Available Variables:"})," ","{customer_name}",", ","{order_id}",", ","{order_total}",", ","{order_date}",", ","{tracking_link}",", ","{delivery_date}",", ","{order_details}"]})]}),a.jsxs("div",{className:"btn-group",children:[a.jsx("button",{className:"btn btn-primary",onClick:g,children:"💾 Save Template"}),a.jsx("button",{className:"btn btn-secondary",onClick:()=>y(!1),children:"✖️ Cancel"})]})]})})]})}const v2=()=>{const[l,s]=h.useState("home"),[c,d]=h.useState({about:"",terms:"",privacy:"",faq:"",contact:""}),[u,p]=h.useState({title:"About ElectriFit",description:"",mission:"",vision:"",image:"",team:[]}),[x,y]=h.useState({title:"Frequently Asked Questions",description:"Common questions and answers about our products and services",faqs:[]}),[f,g]=h.useState({question:"",answer:""}),[b,j]=h.useState(null),[k,D]=h.useState({question:"",answer:""}),[W,V]=h.useState({title:"Terms & Conditions",content:""}),[C,E]=h.useState({title:"Privacy Policy",content:""}),[T,I]=h.useState({title:"Contact Us",description:"Get in touch with our team",phone:"",email:"",address:"",hours:""}),[O,z]=h.useState({name:"",role:"",icon:"",image:""}),[re,R]=h.useState(null),[A,Y]=h.useState({name:"",role:"",icon:"",image:""}),[le,je]=h.useState(!1),[Ne,K]=h.useState(""),[Se,xe]=h.useState([]),[F,se]=h.useState([]),me=async pe=>{const U=await pe.text();if(!U.trim())throw new Error("Empty server response");try{return JSON.parse(U)}catch(Ce){throw new Error(`Invalid JSON response: ${Ce.message} - ${U}`)}},[ae,J]=h.useState([]),[S,L]=h.useState(null),[ee,de]=h.useState({name:"",slug:"",logo:"",description:"",is_featured:1,sort_order:0}),[X,fe]=h.useState([]),[Z,Te]=h.useState(null),[ue,Je]=h.useState({title:"",subtitle:"",tag_line:"",badge_text:"",button_text:"Shop Now",button_link:"/shop",image:"",bg_color:"#1e293b",text_color:"#ffffff",accent_color:"#06b6d4",position:"middle",banner_type:"promotional",is_active:1,sort_order:0});h.useEffect(()=>{Lt(),kt(),Bt(),bt()},[]);const Lt=async()=>{try{const pe=await fetch(`${he}/products.php?featured=true&limit=10`),U=await me(pe);U.success&&(xe(U.data||[]),U.data?.length>0&&se(U.data.slice(0,4).map(Ce=>Ce.id)))}catch(pe){console.error("Error fetching featured products:",pe)}},kt=async()=>{try{const pe=await fetch(`${he}/pages.php`),U=await me(pe);if(U.success){const Ce=U.data||{};d(Ce);try{p(JSON.parse(Ce.about))}catch{}try{y(JSON.parse(Ce.faq))}catch{}try{V(JSON.parse(Ce.terms))}catch{V({title:"Terms & Conditions",content:Ce.terms||""})}try{E(JSON.parse(Ce.privacy))}catch{E({title:"Privacy Policy",content:Ce.privacy||""})}try{I(JSON.parse(Ce.contact))}catch{}}else K("❌ Error fetching pages: "+(U.error||"Unknown error"))}catch(pe){K("❌ Network error: "+pe.message)}},Bt=async()=>{try{const pe=await fetch(`${he}/brands.php`),U=await me(pe);U.success?J(U.data||[]):K("❌ Error fetching brands: "+(U.message||"Unknown error"))}catch(pe){K("❌ Network error: "+pe.message)}},bt=async()=>{try{const pe=await fetch(`${he}/Banners.php`),U=await me(pe);U.success?fe(U.data||[]):K("❌ Error fetching banners: "+(U.message||"Unknown error"))}catch(pe){K("❌ Network error: "+pe.message)}},dt=(pe,U="brand")=>{const Ce=pe.target.files[0];if(!Ce)return;const Be=new FileReader;Be.onload=zt=>{U==="brand"?S?L({...S,logo:zt.target.result}):de({...ee,logo:zt.target.result}):U==="banner"?Z?Te({...Z,image:zt.target.result}):Je({...ue,image:zt.target.result}):U==="about"?p({...u,image:zt.target.result}):U==="team"&&z({...O,image:zt.target.result})},Be.readAsDataURL(Ce)},Xt=async()=>{const pe=Z||ue;if(!pe.title.trim()){K("❌ Banner title is required");return}je(!0),K("");try{const U=Z?"PUT":"POST",Ce=await fetch(`${he}/banners.php`,{method:U,headers:{"Content-Type":"application/json"},body:JSON.stringify(pe)}),Be=await me(Ce);Be.success?(K(`✅ Banner ${Z?"updated":"created"} successfully!`),Te(null),Je({title:"",subtitle:"",tag_line:"",badge_text:"",button_text:"Shop Now",button_link:"/shop",image:"",bg_color:"#1e293b",text_color:"#ffffff",accent_color:"#06b6d4",position:"middle",banner_type:"promotional",is_active:1,sort_order:0}),await bt()):K("❌ Error: "+(Be.message||"Unknown error"))}catch(U){K("❌ Connection error: "+U.message)}finally{je(!1)}},Ea=async pe=>{if(window.confirm("Delete this banner?")){je(!0);try{const U=await fetch(`${he}/Banners.php?id=${pe}`,{method:"DELETE"}),Ce=await me(U);Ce.success?(K("✅ Banner deleted!"),await bt()):K("❌ Error deleting banner: "+(Ce.message||"Unknown error"))}catch(U){K("❌ Error deleting banner: "+U.message)}finally{je(!1)}}},Ja=async pe=>{je(!0);try{const U=await fetch(`${he}/Banners.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({...pe,is_active:pe.is_active?0:1})}),Ce=await me(U);Ce.success?(await bt(),K(`✅ Banner ${pe.is_active?"deactivated":"activated"}!`)):K("❌ Error: "+(Ce.message||"Unknown error"))}catch(U){K("❌ Connection error: "+U.message)}finally{je(!1)}},Ct=(pe,U)=>p({...u,[pe]:U}),Ue=()=>{O.name&&O.role?(p({...u,team:[...u.team,O]}),z({name:"",role:"",icon:"",image:""}),K("✅ Team member added!")):K("❌ Please fill in name and role")},Ta=pe=>{p({...u,team:u.team.filter((U,Ce)=>Ce!==pe)}),K("🗑️ Team member removed!")},wa=pe=>{R(pe),Y({...u.team[pe]})},Vt=()=>{if(A.name&&A.role){const pe=[...u.team];pe[re]=A,p({...u,team:pe}),R(null),Y({name:"",role:"",icon:"",image:""}),K("✅ Team member updated!")}else K("❌ Please fill in name and role")},N=()=>{R(null),Y({name:"",role:"",icon:"",image:""})},w=()=>{f.question&&f.answer?(y({...x,faqs:[...x.faqs,f]}),g({question:"",answer:""}),K("✅ FAQ item added!")):K("❌ Please fill in question and answer")},H=pe=>{y({...x,faqs:x.faqs.filter((U,Ce)=>Ce!==pe)}),K("🗑️ FAQ item removed!")},q=pe=>{j(pe),D({...x.faqs[pe]})},oe=()=>{if(k.question&&k.answer){const pe=[...x.faqs];pe[b]=k,y({...x,faqs:pe}),j(null),D({question:"",answer:""}),K("✅ FAQ item updated!")}else K("❌ Please fill in question and answer")},we=()=>{j(null),D({question:"",answer:""})},Ae=async pe=>{je(!0),K("");try{let U={page_type:pe,content:c[pe]};pe==="about"&&(U={page_type:pe,about_data:u}),pe==="faq"&&(U={page_type:pe,faq_data:x}),pe==="terms"&&(U={page_type:pe,terms_data:W}),pe==="privacy"&&(U={page_type:pe,privacy_data:C}),pe==="contact"&&(U={page_type:pe,contact_data:T});const Ce=await fetch(`${he}/pages.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(U)}),Be=await me(Ce);Be.success?(K(`✅ ${pe} page updated!`),await kt()):K("❌ Error saving page: "+(Be.error||Be.message||"Unknown error"))}catch(U){K("❌ Connection error: "+U.message)}finally{je(!1)}},He=[{id:"banners",label:"📢 Promotional Banners"},{id:"about",label:"ℹ️ About Page"},{id:"terms",label:"📋 Terms & Conditions"},{id:"privacy",label:"🔒 Privacy Policy"},{id:"faq",label:"❓ FAQ Page"},{id:"contact",label:"📧 Contact Us Page"}],ce={display:"block",marginBottom:"0.4rem",color:"#06b6d4",fontWeight:"600",fontSize:"0.9rem"},ge={padding:"0.6rem 1.2rem",background:"linear-gradient(135deg,#06b6d4,#3b82f6)",color:"#fff",border:"none",borderRadius:"0.4rem",fontWeight:"600",cursor:"pointer",fontSize:"0.9rem"},ze={...ge,background:"linear-gradient(135deg,#ef4444,#dc2626)"},Fe={...ge,background:"rgba(59,130,246,0.3)",border:"1px solid #3b82f6"},be={marginBottom:"1rem"},Qt={display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"editor-wrap",children:[a.jsxs("div",{style:{marginBottom:"1.5rem"},children:[a.jsx("h1",{style:{fontSize:"1.75rem",fontWeight:"bold",background:"linear-gradient(135deg,#06b6d4,#3b82f6)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",margin:"0 0 0.5rem 0"},children:"🎨 Frontend Editor"}),a.jsx("p",{style:{color:"#94a3b8",fontSize:"0.9rem",margin:0},children:"Manage homepage content, banners & pages"})]}),a.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:"1rem",marginBottom:"1.5rem"},children:[{label:"Banners",value:X.length,icon:"📢"},{label:"Status",value:le?"⏳":"✅",icon:""}].map((pe,U)=>a.jsxs("div",{style:{background:"rgba(6,182,212,0.1)",border:"1px solid var(--cyan)",borderRadius:"0.5rem",padding:"1rem",textAlign:"center"},children:[a.jsx("div",{style:{fontSize:"1.75rem",color:"#06b6d4",fontWeight:"bold"},children:pe.value}),a.jsxs("div",{style:{color:"#94a3b8",fontSize:"0.85rem",marginTop:"0.3rem"},children:[pe.icon," ",pe.label]})]},U))}),Ne&&a.jsx("div",{style:{padding:"0.75rem 1rem",borderRadius:"0.5rem",marginBottom:"1rem",fontWeight:"600",fontSize:"0.9rem",background:Ne.includes("✅")?"rgba(16,185,129,0.2)":"rgba(239,68,68,0.2)",color:Ne.includes("✅")?"#10b981":"#ef4444",border:`1px solid ${Ne.includes("✅")?"#10b981":"#ef4444"}`},children:Ne}),a.jsx("div",{style:{marginBottom:"1.5rem"},children:a.jsx("button",{style:{...ge,fontSize:"0.85rem",padding:"0.5rem 1rem"},onClick:()=>{kt(),Bt(),bt(),K("✅ Content synced!")},children:"🔄 Refresh / Sync All Content"})}),He.map(pe=>a.jsxs("div",{className:"acc-item",children:[a.jsxs("button",{className:`acc-head ${l===pe.id?"active":""}`,onClick:()=>s(l===pe.id?null:pe.id),children:[a.jsx("span",{children:pe.label}),a.jsx("span",{className:"acc-toggle",children:"▼"})]}),l===pe.id&&a.jsxs("div",{className:"acc-body",children:[pe.id==="banners"&&a.jsxs("div",{children:[a.jsx("h3",{className:"section-title",children:Z?"✏️ Edit Banner":"➕ Create New Banner"}),a.jsx("p",{style:{color:"#94a3b8",fontSize:"0.85rem",marginBottom:"1rem"},children:'Create promotional banners like "Big Savings on Premium Electricals", sale banners, etc.'}),a.jsxs("div",{style:Qt,children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Banner Type"}),a.jsxs("select",{className:"ef-inp",value:Z?Z.banner_type:ue.banner_type,onChange:U=>Z?Te({...Z,banner_type:U.target.value}):Je({...ue,banner_type:U.target.value}),children:[a.jsx("option",{value:"promotional",children:"📢 Promotional"}),a.jsx("option",{value:"savings",children:"💰 Big Savings"}),a.jsx("option",{value:"sale",children:"🔥 Sale / Discount"}),a.jsx("option",{value:"featured",children:"⭐ Featured"}),a.jsx("option",{value:"custom",children:"🎨 Custom"})]})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Position"}),a.jsxs("select",{className:"ef-inp",value:Z?Z.position:ue.position,onChange:U=>Z?Te({...Z,position:U.target.value}):Je({...ue,position:U.target.value}),children:[a.jsx("option",{value:"top",children:"⬆️ Top of Page"}),a.jsx("option",{value:"middle",children:"↔️ Middle Section"}),a.jsx("option",{value:"bottom",children:"⬇️ Bottom of Page"}),a.jsx("option",{value:"sidebar",children:"📌 Sidebar"})]})]})]}),a.jsxs("div",{style:be,children:[a.jsxs("label",{style:ce,children:["🏷️ Badge Text ",a.jsx("span",{style:{color:"#64748b",fontWeight:"400"},children:'(e.g., "LIMITED OFFER")'})]}),a.jsx("input",{type:"text",className:"ef-inp",placeholder:"SALE | OFFER | NEW | HOT DEAL",value:Z?Z.badge_text:ue.badge_text,onChange:U=>Z?Te({...Z,badge_text:U.target.value}):Je({...ue,badge_text:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📌 Main Title *"}),a.jsx("input",{type:"text",className:"ef-inp",placeholder:"e.g., Big Savings on Premium Electricals",value:Z?Z.title:ue.title,onChange:U=>Z?Te({...Z,title:U.target.value}):Je({...ue,title:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📝 Subtitle"}),a.jsx("input",{type:"text",className:"ef-inp",placeholder:"e.g., Up to 40% Off on Top Brands",value:Z?Z.subtitle:ue.subtitle,onChange:U=>Z?Te({...Z,subtitle:U.target.value}):Je({...ue,subtitle:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsxs("label",{style:ce,children:["✨ Tag Line ",a.jsx("span",{style:{color:"#64748b",fontWeight:"400"},children:"(small text below subtitle)"})]}),a.jsx("input",{type:"text",className:"ef-inp",placeholder:"e.g., Free shipping on orders above ₹999",value:Z?Z.tag_line:ue.tag_line,onChange:U=>Z?Te({...Z,tag_line:U.target.value}):Je({...ue,tag_line:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"🔗 Banner Link (clicked when user taps the image)"}),a.jsx("input",{type:"text",className:"ef-inp",placeholder:"/shop",value:Z?Z.button_link:ue.button_link,onChange:U=>Z?Te({...Z,button_link:U.target.value}):Je({...ue,button_link:U.target.value})})]}),(Z?Z.banner_type:ue.banner_type)!=="custom"&&a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"🔘 Button Text"}),a.jsx("input",{type:"text",className:"ef-inp",placeholder:"Shop Now",value:Z?Z.button_text:ue.button_text,onChange:U=>Z?Te({...Z,button_text:U.target.value}):Je({...ue,button_text:U.target.value})}),a.jsx("small",{style:{color:"#94a3b8"},children:"Displayed as call-to-action button for non-custom banners."})]}),(Z?Z.banner_type:ue.banner_type)==="custom"&&a.jsx("p",{style:{color:"#94a3b8",marginTop:"0.35rem"},children:"In Custom mode, click action applies to the full banner image (no separate button rendered on customer site)."}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"🎨 Banner Colors"}),a.jsx("div",{className:"color-row",children:[{key:"bg_color",label:"Background"},{key:"text_color",label:"Text Color"},{key:"accent_color",label:"Accent Color"}].map(U=>a.jsxs("div",{className:"color-pick",children:[a.jsx("label",{children:U.label}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.5rem"},children:[a.jsx("input",{type:"color",value:(Z||ue)[U.key],onChange:Ce=>Z?Te({...Z,[U.key]:Ce.target.value}):Je({...ue,[U.key]:Ce.target.value}),style:{width:"48px",height:"36px",borderRadius:"0.3rem",border:"1px solid rgba(6,182,212,0.2)",background:"none",cursor:"pointer",padding:"2px"}}),a.jsx("input",{type:"text",className:"ef-inp",style:{width:"90px"},value:(Z||ue)[U.key],onChange:Ce=>Z?Te({...Z,[U.key]:Ce.target.value}):Je({...ue,[U.key]:Ce.target.value})})]})]},U.key))})]}),(Z||ue).title&&a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsx("label",{style:ce,children:"👁️ Live Preview"}),a.jsxs("div",{style:{background:(Z||ue).bg_color,borderRadius:"0.5rem",padding:"1.5rem 2rem",position:"relative",overflow:"hidden",border:"1px solid rgba(255,255,255,0.1)"},children:[(Z||ue).badge_text&&a.jsx("span",{style:{fontSize:"0.7rem",fontWeight:"700",padding:"0.25rem 0.75rem",borderRadius:"50px",background:(Z||ue).accent_color,color:"#000",display:"inline-block",marginBottom:"0.75rem"},children:(Z||ue).badge_text}),a.jsx("h2",{style:{color:(Z||ue).text_color,margin:"0 0 0.5rem 0",fontSize:"1.5rem",fontWeight:"800"},children:(Z||ue).title}),(Z||ue).subtitle&&a.jsx("p",{style:{color:(Z||ue).accent_color,margin:"0 0 0.4rem 0",fontWeight:"600"},children:(Z||ue).subtitle}),(Z||ue).tag_line&&a.jsx("p",{style:{color:(Z||ue).text_color,margin:"0 0 1rem 0",opacity:.7,fontSize:"0.85rem"},children:(Z||ue).tag_line}),(Z||ue).button_text&&a.jsxs("button",{style:{padding:"0.5rem 1.25rem",background:(Z||ue).accent_color,color:"#000",border:"none",borderRadius:"0.3rem",fontWeight:"700",cursor:"pointer",fontSize:"0.9rem"},children:[(Z||ue).button_text," →"]})]})]}),a.jsxs("div",{style:Qt,children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Sort Order"}),a.jsx("input",{type:"number",className:"ef-inp",min:"0",value:Z?Z.sort_order:ue.sort_order,onChange:U=>Z?Te({...Z,sort_order:U.target.value}):Je({...ue,sort_order:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Status"}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem",marginTop:"0.5rem"},children:[a.jsxs("label",{className:"toggle-switch",children:[a.jsx("input",{type:"checkbox",checked:(Z||ue).is_active==1,onChange:U=>Z?Te({...Z,is_active:U.target.checked?1:0}):Je({...ue,is_active:U.target.checked?1:0})}),a.jsx("span",{className:"toggle-slider"})]}),a.jsx("span",{style:{color:"#94a3b8",fontSize:"0.85rem"},children:(Z||ue).is_active?"🟢 Active":"⚪ Inactive"})]})]})]}),a.jsxs("div",{style:be,children:[a.jsxs("label",{style:ce,children:["🖼️ Banner Image ",a.jsx("span",{style:{color:"#64748b",fontWeight:"400"},children:"(optional)"})]}),a.jsx("input",{type:"file",accept:"image/*",className:"ef-inp",onChange:U=>dt(U,"banner")}),(Z?.image||ue.image)&&a.jsx("img",{src:Z?.image||ue.image,alt:"Preview",style:{marginTop:"0.75rem",maxWidth:"250px",maxHeight:"120px",objectFit:"cover",borderRadius:"0.4rem"}})]}),a.jsxs("div",{style:{display:"flex",gap:"0.75rem"},children:[a.jsx("button",{style:ge,onClick:Xt,disabled:le,children:le?"⏳ Saving...":Z?"✅ Update Banner":"➕ Create Banner"}),Z&&a.jsx("button",{style:Fe,onClick:()=>{Te(null),Je({title:"",subtitle:"",tag_line:"",badge_text:"",button_text:"Shop Now",button_link:"/shop",image:"",bg_color:"#1e293b",text_color:"#ffffff",accent_color:"#06b6d4",position:"middle",banner_type:"promotional",is_active:1,sort_order:0})},children:"❌ Cancel"})]}),a.jsxs("h3",{className:"section-title",style:{marginTop:"1.5rem"},children:["📢 Existing Banners",a.jsx("span",{style:{marginLeft:"0.75rem",fontSize:"0.8rem",background:"rgba(6,182,212,0.2)",padding:"0.2rem 0.5rem",borderRadius:"12px"},children:X.length})]}),X.length>0?X.map(U=>a.jsx("div",{className:"banner-card",children:a.jsxs("div",{className:"banner-preview",style:{background:U.bg_color},children:[a.jsxs("div",{style:{flex:1},children:[U.badge_text&&a.jsx("span",{style:{fontSize:"0.65rem",fontWeight:"700",padding:"0.15rem 0.5rem",borderRadius:"50px",background:U.accent_color,color:"#000",display:"inline-block",marginBottom:"0.4rem"},children:U.badge_text}),a.jsx("h4",{style:{color:U.text_color,margin:"0 0 0.2rem 0",fontSize:"1rem"},children:U.title}),U.subtitle&&a.jsx("p",{style:{color:U.accent_color,margin:"0",fontSize:"0.8rem"},children:U.subtitle})]}),a.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexShrink:0,flexDirection:"column",alignItems:"flex-end"},children:[a.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[a.jsx("span",{className:`banner-badge ${U.is_active?"badge-active":"badge-inactive"}`,children:U.is_active?"🟢 Active":"⚪ Off"}),a.jsx("span",{className:"banner-badge",children:U.banner_type})]}),a.jsxs("div",{style:{display:"flex",gap:"0.4rem"},children:[a.jsx("button",{style:{...Fe,fontSize:"0.75rem",padding:"0.3rem 0.6rem"},onClick:()=>Te({...U}),children:"✏️ Edit"}),a.jsx("button",{style:{...ge,fontSize:"0.75rem",padding:"0.3rem 0.6rem",background:U.is_active?"rgba(107,114,128,0.5)":"rgba(16,185,129,0.5)"},onClick:()=>Ja(U),children:U.is_active?"⏸️":"▶️"}),a.jsx("button",{style:{...ze,fontSize:"0.75rem",padding:"0.3rem 0.6rem"},onClick:()=>Ea(U.id),children:"🗑️"})]})]})]})},U.id)):a.jsx("p",{style:{color:"#94a3b8",fontSize:"0.9rem",fontStyle:"italic",padding:"1.5rem",textAlign:"center",background:"rgba(30,41,59,0.3)",borderRadius:"0.5rem"},children:"No banners yet. Create your first promotional banner!"})]}),pe.id==="about"&&a.jsxs("div",{children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Page Title"}),a.jsx("input",{type:"text",className:"ef-inp",value:u.title,onChange:U=>Ct("title",U.target.value)})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Main Image"}),a.jsx("input",{type:"file",className:"ef-inp",onChange:U=>dt(U,"about")}),u.image&&a.jsx("img",{src:u.image,alt:"About",style:{marginTop:"0.75rem",maxWidth:"300px",maxHeight:"200px",borderRadius:"0.4rem",objectFit:"cover"}})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Description"}),a.jsx("textarea",{className:"ef-inp",value:u.description,onChange:U=>Ct("description",U.target.value),rows:"4"})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"🎯 Mission"}),a.jsx("textarea",{className:"ef-inp",value:u.mission,onChange:U=>Ct("mission",U.target.value),rows:"3"})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"👁️ Vision"}),a.jsx("textarea",{className:"ef-inp",value:u.vision,onChange:U=>Ct("vision",U.target.value),rows:"3"})]}),a.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",borderTop:"1px solid rgba(6,182,212,0.2)"},children:[a.jsx("h4",{style:{color:"#06b6d4",marginBottom:"1rem"},children:"👥 Manage Team Members"}),u.team.length>0&&u.team.map((U,Ce)=>a.jsx("div",{children:re===Ce?a.jsxs("div",{style:{background:"rgba(34,197,94,0.1)",border:"2px solid rgba(34,197,94,0.5)",borderRadius:"0.5rem",padding:"1rem",marginBottom:"0.75rem"},children:[a.jsxs("h6",{style:{color:"#22c55e",marginBottom:"0.75rem"},children:["✏️ Editing: ",U.name]}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:A.name,onChange:Be=>Y({...A,name:Be.target.value}),placeholder:"Name"})}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:A.role,onChange:Be=>Y({...A,role:Be.target.value}),placeholder:"Role"})}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:A.icon,onChange:Be=>Y({...A,icon:Be.target.value}),placeholder:"Icon emoji",maxLength:"10"})}),a.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[a.jsx("button",{style:{...ge,flex:1,background:"rgba(34,197,94,0.7)"},onClick:Vt,children:"✅ Save"}),a.jsx("button",{style:{...ze,flex:1},onClick:N,children:"❌ Cancel"})]})]}):a.jsxs("div",{style:{background:"rgba(6,182,212,0.05)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.5rem",padding:"0.75rem",marginBottom:"0.75rem",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[U.icon&&a.jsx("span",{style:{fontSize:"28px"},children:U.icon}),U.image&&a.jsx("img",{src:U.image,alt:U.name,style:{width:"40px",height:"40px",borderRadius:"50%",objectFit:"cover"}}),a.jsxs("div",{children:[a.jsx("p",{style:{color:"#fff",margin:"0 0 0.25rem 0",fontWeight:"600"},children:U.name}),a.jsx("p",{style:{color:"#94a3b8",margin:0,fontSize:"0.85rem"},children:U.role})]})]}),a.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[a.jsx("button",{style:{...Fe,fontSize:"0.75rem",padding:"0.4rem 0.6rem"},onClick:()=>wa(Ce),children:"✏️"}),a.jsx("button",{style:{...ze,fontSize:"0.75rem",padding:"0.4rem 0.6rem"},onClick:()=>Ta(Ce),children:"🗑️"})]})]})},Ce)),a.jsxs("div",{style:{background:"rgba(6,182,212,0.1)",padding:"1rem",borderRadius:"0.5rem"},children:[a.jsx("h5",{style:{color:"#06b6d4",fontSize:"0.9rem",marginBottom:"0.75rem"},children:"➕ Add Team Member"}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:O.name,onChange:U=>z({...O,name:U.target.value}),placeholder:"Name"})}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:O.role,onChange:U=>z({...O,role:U.target.value}),placeholder:"Role"})}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:O.icon,onChange:U=>z({...O,icon:U.target.value}),placeholder:"Icon emoji",maxLength:"10"})}),a.jsxs("div",{style:be,children:[a.jsx("input",{type:"file",className:"ef-inp",onChange:U=>dt(U,"team")}),O.image&&a.jsx("img",{src:O.image,alt:"preview",style:{marginTop:"0.5rem",width:"60px",height:"60px",borderRadius:"50%",objectFit:"cover"}})]}),a.jsx("button",{style:{...ge,width:"100%"},onClick:Ue,children:"➕ Add Member"})]})]}),a.jsx("button",{style:{...ge,marginTop:"1.5rem",width:"100%"},onClick:()=>Ae("about"),disabled:le,children:le?"⏳ Saving...":"💾 Save About Page"})]}),pe.id==="terms"&&a.jsxs("div",{children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📋 Title"}),a.jsx("input",{type:"text",className:"ef-inp",value:W.title,onChange:U=>V({...W,title:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📝 Content"}),a.jsx("textarea",{className:"ef-inp",value:W.content,onChange:U=>V({...W,content:U.target.value}),rows:"10"})]}),a.jsx("button",{style:{...ge,width:"100%"},onClick:()=>Ae("terms"),disabled:le,children:le?"⏳ Saving...":"💾 Save Terms"})]}),pe.id==="privacy"&&a.jsxs("div",{children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"🔒 Title"}),a.jsx("input",{type:"text",className:"ef-inp",value:C.title,onChange:U=>E({...C,title:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📝 Content"}),a.jsx("textarea",{className:"ef-inp",value:C.content,onChange:U=>E({...C,content:U.target.value}),rows:"10"})]}),a.jsx("button",{style:{...ge,width:"100%"},onClick:()=>Ae("privacy"),disabled:le,children:le?"⏳ Saving...":"💾 Save Privacy Policy"})]}),pe.id==="faq"&&a.jsxs("div",{children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📌 FAQ Title"}),a.jsx("input",{type:"text",className:"ef-inp",value:x.title,onChange:U=>y({...x,title:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📝 Description"}),a.jsx("textarea",{className:"ef-inp",value:x.description,onChange:U=>y({...x,description:U.target.value}),rows:"3"})]}),a.jsxs("div",{style:{marginTop:"1.5rem",padding:"1rem",borderTop:"1px solid rgba(6,182,212,0.2)"},children:[a.jsx("h4",{style:{color:"#06b6d4",marginBottom:"1rem"},children:"❓ FAQ Items"}),x.faqs.map((U,Ce)=>a.jsx("div",{children:b===Ce?a.jsxs("div",{style:{background:"rgba(34,197,94,0.1)",border:"2px solid rgba(34,197,94,0.5)",borderRadius:"0.5rem",padding:"1rem",marginBottom:"0.75rem"},children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Question"}),a.jsx("input",{type:"text",className:"ef-inp",value:k.question,onChange:Be=>D({...k,question:Be.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"Answer"}),a.jsx("textarea",{className:"ef-inp",value:k.answer,onChange:Be=>D({...k,answer:Be.target.value}),rows:"5"})]}),a.jsxs("div",{style:{display:"flex",gap:"0.5rem"},children:[a.jsx("button",{style:{...ge,flex:1,background:"rgba(34,197,94,0.7)"},onClick:oe,children:"✅ Save"}),a.jsx("button",{style:{...ze,flex:1},onClick:we,children:"❌ Cancel"})]})]}):a.jsx("div",{style:{background:"rgba(6,182,212,0.05)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.5rem",padding:"0.75rem",marginBottom:"0.75rem"},children:a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:"1rem"},children:[a.jsxs("div",{style:{flex:1},children:[a.jsxs("p",{style:{color:"#fff",margin:"0 0 0.25rem 0",fontWeight:"600"},children:["Q: ",U.question]}),a.jsxs("p",{style:{color:"#94a3b8",margin:0,fontSize:"0.85rem"},children:["A: ",U.answer.substring(0,100),"..."]})]}),a.jsxs("div",{style:{display:"flex",gap:"0.4rem",flexShrink:0},children:[a.jsx("button",{style:{...Fe,fontSize:"0.75rem",padding:"0.4rem"},onClick:()=>q(Ce),children:"✏️"}),a.jsx("button",{style:{...ze,fontSize:"0.75rem",padding:"0.4rem"},onClick:()=>H(Ce),children:"🗑️"})]})]})})},Ce)),a.jsxs("div",{style:{background:"rgba(6,182,212,0.1)",padding:"1rem",borderRadius:"0.5rem"},children:[a.jsx("h5",{style:{color:"#06b6d4",fontSize:"0.9rem",marginBottom:"0.75rem"},children:"➕ Add FAQ"}),a.jsx("div",{style:be,children:a.jsx("input",{type:"text",className:"ef-inp",value:f.question,onChange:U=>g({...f,question:U.target.value}),placeholder:"Question?"})}),a.jsx("div",{style:be,children:a.jsx("textarea",{className:"ef-inp",value:f.answer,onChange:U=>g({...f,answer:U.target.value}),placeholder:"Answer...",rows:"5"})}),a.jsx("button",{style:{...ge,width:"100%"},onClick:w,children:"➕ Add FAQ Item"})]})]}),a.jsx("button",{style:{...ge,marginTop:"1.5rem",width:"100%"},onClick:()=>Ae("faq"),disabled:le,children:le?"⏳ Saving...":"💾 Save FAQ Page"})]}),pe.id==="contact"&&a.jsxs("div",{children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📧 Title"}),a.jsx("input",{type:"text",className:"ef-inp",value:T.title,onChange:U=>I({...T,title:U.target.value})})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📝 Description"}),a.jsx("textarea",{className:"ef-inp",value:T.description,onChange:U=>I({...T,description:U.target.value}),rows:"3"})]}),a.jsxs("div",{style:Qt,children:[a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📞 Phone"}),a.jsx("input",{type:"text",className:"ef-inp",value:T.phone,onChange:U=>I({...T,phone:U.target.value}),placeholder:"+91 98765 43210"})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📧 Email"}),a.jsx("input",{type:"email",className:"ef-inp",value:T.email,onChange:U=>I({...T,email:U.target.value})})]})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"📍 Address"}),a.jsx("textarea",{className:"ef-inp",value:T.address,onChange:U=>I({...T,address:U.target.value}),rows:"3"})]}),a.jsxs("div",{style:be,children:[a.jsx("label",{style:ce,children:"⏰ Business Hours"}),a.jsx("textarea",{className:"ef-inp",value:T.hours,onChange:U=>I({...T,hours:U.target.value}),rows:"3"})]}),a.jsx("button",{style:{...ge,width:"100%"},onClick:()=>Ae("contact"),disabled:le,children:le?"⏳ Saving...":"💾 Save Contact Page"})]})]})]},pe.id))]})]})},j2=()=>{const[l,s]=h.useState([]),[c,d]=h.useState(!0),[u,p]=h.useState(!1),[x,y]=h.useState(!1),[f,g]=h.useState(!1),[b,j]=h.useState(""),[k,D]=h.useState({id:"",name:"",slug:"",image:"",description:"",color:""});h.useEffect(()=>{W()},[]);const W=async()=>{d(!0);try{const z=await(await fetch(`${he}/brands.php`)).json();z.success&&s(z.data||[])}catch(O){console.error("Error fetching brands",O)}finally{d(!1)}},V=async O=>{const z=O.target.files[0];if(!z)return;if(!["image/jpeg","image/jpg","image/png","image/gif","image/webp"].includes(z.type)){alert("Invalid image type");return}if(z.size>5*1024*1024){alert("File too large");return}g(!0);try{const R=new FormData;R.append("image",z),R.append("folder","brands");const Y=await(await fetch(`${he}/upload-brand.php`,{method:"POST",body:R})).json();if(Y.success){const le=Y.path||Y.url;D(je=>({...je,image:le})),j(De(le)),alert("Image uploaded successfully!")}else alert("Upload failed: "+Y.message)}catch(R){console.error(R),alert("Upload failed")}finally{g(!1)}},C=()=>{y(!1),D({id:"",name:"",slug:"",image:"",description:"",color:""}),j(""),p(!0)},E=O=>{y(!0),D({id:O.id,name:O.name,slug:O.slug||"",image:O.image||O.logo||"",description:O.description||"",color:O.color||""});const z=O.image||O.logo||"";j(De(z)),p(!0)},T=async O=>{if(window.confirm("Delete this brand?"))try{const re=await(await fetch(`${he}/brands.php?id=${O}`,{method:"DELETE"})).json();re.success?(alert("Brand deleted"),W()):alert("Delete failed: "+re.message)}catch(z){alert("Delete failed: "+z.message)}},I=async O=>{if(O.preventDefault(),!k.name.trim()){alert("Please enter brand name");return}const z=k.slug||k.name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/(^-|-$)/g,"");try{if(x){const R=await(await fetch(`${he}/brands.php`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:k.id,name:k.name,slug:z,image:k.image,description:k.description,color:k.color})})).json();R.success?(alert("Brand updated"),W(),p(!1)):alert("Update failed: "+R.message)}else{const R=await(await fetch(`${he}/brands.php`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:k.name,slug:z,image:k.image,description:k.description,color:k.color})})).json();R.success?(alert("Brand created"),W(),p(!1)):alert("Create failed: "+R.message)}}catch(re){alert("Save failed: "+re.message)}};return a.jsxs(a.Fragment,{children:[a.jsx("link",{href:"https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css",rel:"stylesheet"}),a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"admin-container",children:[a.jsxs("div",{className:"top-navbar",children:[a.jsx("div",{children:a.jsx("h1",{className:"page-title",children:"🏷️ Brand Management"})}),a.jsx("button",{className:"add-btn",onClick:C,children:"➕ Add New Brand"})]}),c?a.jsx("div",{style:{padding:"2rem",color:"var(--electric-cyan)"},children:"⏳ Loading brands..."}):a.jsx("div",{className:"category-table-card",children:a.jsx("div",{className:"table-responsive",children:a.jsxs("table",{className:"table",children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx("th",{style:{width:80},children:"Image"}),a.jsx("th",{style:{width:300},children:"Brand"}),a.jsx("th",{style:{width:200},children:"Slug"}),a.jsx("th",{style:{width:200},children:"Actions"})]})}),a.jsxs("tbody",{children:[l.length===0&&a.jsx("tr",{children:a.jsx("td",{colSpan:4,style:{padding:16},children:"No brands yet"})}),l.map(O=>a.jsxs("tr",{children:[a.jsx("td",{children:O.image||O.logo?a.jsx("img",{src:De(O.image||O.logo),alt:O.name,className:"category-img"}):a.jsx("div",{className:"category-img",style:{background:"#1e293b",display:"flex",alignItems:"center",justifyContent:"center",color:"#64748b"},children:"No Image"})}),a.jsxs("td",{children:[a.jsx("div",{style:{fontWeight:600},children:O.name}),O.description&&a.jsx("small",{style:{color:"#94a3b8"},children:O.description})]}),a.jsx("td",{children:a.jsx("code",{style:{color:"#06b6d4"},children:O.slug})}),a.jsx("td",{children:a.jsxs("div",{style:{display:"flex",gap:8},children:[a.jsx("button",{className:"icon-btn",onClick:()=>E(O),children:"✏️ Edit"}),a.jsx("button",{className:"icon-btn danger",onClick:()=>T(O.id),children:"🗑️ Delete"})]})})]},O.id))]})]})})}),u&&a.jsx("div",{className:"modal-overlay",style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.8)",display:"flex",justifyContent:"center",alignItems:"center",zIndex:1e3},onClick:()=>!x&&p(!1),children:a.jsxs("div",{className:"modal-content",style:{background:"rgba(30,41,59,0.95)",border:"1px solid var(--border-glow)",padding:24,borderRadius:12,width:"90%",maxWidth:600},onClick:O=>O.stopPropagation(),children:[a.jsx("h2",{style:{color:"#e2e8f0",marginBottom:12},children:x?"✏️ Edit Brand":"➕ Add New Brand"}),a.jsxs("form",{onSubmit:I,children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Brand Name *"}),a.jsx("input",{type:"text",className:"form-control",value:k.name,onChange:O=>D({...k,name:O.target.value}),required:!0})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Slug"}),a.jsx("input",{type:"text",className:"form-control",value:k.slug,onChange:O=>D({...k,slug:O.target.value})})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Description"}),a.jsx("textarea",{className:"form-control",rows:3,value:k.description||"",onChange:O=>D({...k,description:O.target.value})})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Brand Color"}),a.jsx("input",{type:"color",className:"form-control",style:{height:48,cursor:"pointer"},value:k.color||"",onChange:O=>D({...k,color:O.target.value})})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Image (optional)"}),a.jsx("input",{type:"file",className:"form-control",accept:"image/*",onChange:V,disabled:f}),b&&a.jsx("img",{src:b,alt:"Preview",style:{marginTop:"1rem",maxWidth:"200px",borderRadius:"0.5rem"}})]}),a.jsxs("div",{style:{display:"flex",gap:12,marginTop:16},children:[a.jsx("button",{className:"btn btn-primary",type:"submit",children:x?"Update":"Create"}),a.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>p(!1),children:"Cancel"})]})]})]})})]})]})};function w2(){const[l,s]=h.useState([]),[c,d]=h.useState(!1),[u,p]=h.useState(null),[x,y]=h.useState(!1),[f,g]=h.useState(null),[b,j]=h.useState("image"),[k,D]=h.useState(null),[W,V]=h.useState("");h.useEffect(()=>{C()},[]);const C=async()=>{d(!0),p(null);try{const le=await(await fetch(`${he}/sliders.php`)).json();le.success?s(le.data||[]):p(le.message||"Failed to fetch sliders")}catch(Y){p("Failed to fetch sliders: "+Y.message)}finally{d(!1)}},E=Y=>{const le=Y.target.files[0];le&&(g(le),j(le.type.startsWith("video/")?"video":"image"),D(URL.createObjectURL(le)))},T=async()=>{if(!f){p("Please select a media file (image or video)");return}y(!0),p(null);try{const Y=new FormData;Y.append("media",f),Y.append("button_link",W||"");const je=await(await fetch(`${he}/sliders.php`,{method:"POST",body:Y})).json();je.success?(g(null),D(null),j("image"),V(""),C()):p(je.error||"Failed to upload slider")}catch(Y){p("Failed to upload slider: "+Y.message)}finally{y(!1)}},I=async Y=>{if(window.confirm("Delete this slider?")){d(!0);try{(await(await fetch(`${he}/sliders.php?id=${Y}`,{method:"DELETE"})).json()).success&&C()}catch{p("❌ Error deleting slider")}finally{d(!1)}}},O={width:"100%",padding:"0.6rem",background:"rgba(30,41,59,0.8)",border:"1px solid rgba(6,182,212,0.2)",borderRadius:"0.4rem",color:"#fff",fontSize:"0.9rem",boxSizing:"border-box",fontFamily:"inherit"},z={display:"block",marginBottom:"0.4rem",color:"#06b6d4",fontWeight:"600",fontSize:"0.9rem"},re={padding:"0.6rem 1.2rem",background:"linear-gradient(135deg,#06b6d4,#3b82f6)",color:"#fff",border:"none",borderRadius:"0.4rem",fontWeight:"600",cursor:"pointer",fontSize:"0.9rem"},R={...re,background:"linear-gradient(135deg,#ef4444,#dc2626)"},A={marginBottom:"1rem"};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsxs("div",{className:"editor-wrap",children:[a.jsxs("div",{style:{marginBottom:"1.5rem"},children:[a.jsx("h1",{style:{color:"#06b6d4",fontSize:"1.5rem",fontWeight:"700",margin:"0 0 0.5rem 0"},children:"🖼️ Homepage Sliders"}),a.jsx("p",{style:{color:"#94a3b8",margin:"0",fontSize:"0.9rem"},children:"Manage full-screen banner images and videos for your homepage slider"})]}),u&&a.jsxs("div",{style:{padding:"0.75rem 1rem",borderRadius:"0.5rem",marginBottom:"1rem",fontWeight:"600",fontSize:"0.9rem",background:"rgba(239,68,68,0.2)",color:"#ef4444",border:"1px solid #ef4444"},children:["❌ ",u]}),a.jsxs("div",{className:"upload-section",children:[a.jsx("h3",{className:"section-title",children:"➕ Add New Slider"}),a.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1.5rem"},children:[a.jsxs("div",{children:[a.jsxs("div",{style:A,children:[a.jsx("label",{style:z,children:"Banner Media *"}),a.jsx("input",{type:"file",accept:"image/*,video/*",onChange:E,style:{...O,padding:"0.5rem"}}),a.jsx("small",{style:{color:"#94a3b8",fontSize:"0.8rem",display:"block",marginTop:"0.25rem"},children:"Recommended: 1920x600px images or MP4/WebM videos"})]}),a.jsxs("div",{style:A,children:[a.jsx("label",{style:z,children:"Slide Link *"}),a.jsx("input",{type:"url",placeholder:"/shop or https://site.com",value:W,onChange:Y=>V(Y.target.value),style:O}),a.jsx("small",{style:{color:"#94a3b8",fontSize:"0.8rem",display:"block",marginTop:"0.25rem"},children:"URL to navigate when slide is clicked"})]}),a.jsx("button",{style:re,onClick:T,disabled:!f||x||!W,children:x?"⏳ Uploading...":"➕ Upload Banner"})]}),a.jsx("div",{children:k&&a.jsxs("div",{children:[a.jsx("label",{style:z,children:"Preview"}),a.jsx("div",{className:"preview-box",children:b==="video"?a.jsx("video",{src:k,controls:!0,style:{width:"100%",maxHeight:"200px",borderRadius:"0.3rem"}}):a.jsx("img",{src:k,alt:"Preview",style:{width:"100%",maxHeight:"200px",borderRadius:"0.3rem",objectFit:"cover"}})})]})})]})]}),a.jsxs("div",{children:[a.jsxs("h3",{className:"section-title",children:["📸 Current Sliders",a.jsx("span",{style:{fontSize:"0.8rem",background:"rgba(6,182,212,0.2)",padding:"0.2rem 0.5rem",borderRadius:"12px",marginLeft:"0.5rem"},children:l.length})]}),c?a.jsxs("div",{style:{textAlign:"center",padding:"2rem"},children:[a.jsx("div",{style:{fontSize:"1.5rem",marginBottom:"1rem"},children:"⏳"}),a.jsx("p",{style:{color:"#94a3b8"},children:"Loading sliders..."})]}):l.length===0?a.jsxs("div",{style:{textAlign:"center",padding:"2rem",background:"rgba(30,41,59,0.3)",borderRadius:"0.5rem",border:"1px solid rgba(6,182,212,0.2)"},children:[a.jsx("div",{style:{fontSize:"2rem",marginBottom:"1rem"},children:"📭"}),a.jsx("p",{style:{color:"#94a3b8",margin:"0 0 0.5rem 0"},children:"No sliders yet"}),a.jsx("small",{style:{color:"#94a3b8"},children:"Upload your first banner above"})]}):a.jsx("div",{className:"slider-grid",children:l.map(Y=>a.jsxs("div",{className:"slider-card",children:[a.jsx("div",{className:"slider-preview",children:Y.video?a.jsx("video",{src:De(Y.video),muted:!0,autoPlay:!0,loop:!0,playsInline:!0,onError:()=>console.error("Video failed to load")}):a.jsx("img",{src:De(Y.image),alt:`Slider ${Y.id}`,onError:le=>{le.target.src="https://via.placeholder.com/400x200?text=Image+Not+Found"}})}),a.jsxs("div",{className:"slider-info",children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"0.75rem"},children:[a.jsxs("small",{style:{color:"#94a3b8",fontSize:"0.75rem"},children:["ID: ",Y.id]}),a.jsx("button",{style:{...R,fontSize:"0.75rem",padding:"0.3rem 0.6rem"},onClick:()=>I(Y.id),children:"🗑️ Delete"})]}),Y.button_link&&a.jsx("a",{href:Y.button_link,target:"_blank",rel:"noopener noreferrer",className:"slider-link",children:Y.button_link})]})]},Y.id))})]})]})]})}const S2=({onAddToCart:l=()=>{}})=>{const{slug:s}=Zc(),[c,d]=h.useState("newest"),[u,p]=h.useState([]),[x,y]=h.useState([]),[f,g]=h.useState(null),[b,j]=h.useState(!0),[k,D]=h.useState(!1),[W,V]=h.useState(12),C=h.useRef(null);h.useEffect(()=>{E(),T()},[s]),h.useEffect(()=>{const O=new IntersectionObserver(z=>{z[0].isIntersecting&&!k&&x.length<u.length&&(D(!0),setTimeout(()=>{V(re=>re+12),D(!1)},300))},{threshold:.1});return C.current&&O.observe(C.current),()=>{C.current&&O.unobserve(C.current)}},[k,x.length,u.length]),h.useEffect(()=>{let O=[...u];c==="price_low"?O.sort((z,re)=>parseFloat(z.price)-parseFloat(re.price)):c==="price_high"?O.sort((z,re)=>parseFloat(re.price)-parseFloat(z.price)):c==="rating"?O.sort((z,re)=>(re.rating||0)-(z.rating||0)):c==="newest"&&O.sort((z,re)=>new Date(re.created_at)-new Date(z.created_at)),y(O.slice(0,W))},[u,c,W]);const E=async()=>{try{const z=await(await fetch(`${mt}/brands.php?slug=${s}`)).json();z.success&&z.data&&g(z.data)}catch(O){console.error("Error fetching brand info:",O)}},T=async()=>{try{j(!0);const z=await(await fetch(`${mt}/products.php?brand=${s}&limit=1000`)).json();z.success&&Array.isArray(z.data)?(p(z.data),V(12)):p([])}catch(O){console.error("Error fetching products:",O),p([])}finally{j(!1)}},I=(O,z)=>{O.preventDefault(),O.stopPropagation(),l(z)};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsxs(ma,{children:[f&&a.jsxs("div",{className:"brand-hero",children:[f.image&&a.jsx("img",{src:De(f.image),alt:f.name,className:"brand-hero-logo",onError:O=>{O.target.style.display="none"}}),a.jsx("h1",{children:f.name}),f.description&&a.jsx("p",{style:{marginTop:"10px",marginBottom:"0",fontSize:"0.95rem",opacity:.9},children:f.description})]}),a.jsxs("div",{className:"sort-container",children:[a.jsxs("h3",{style:{margin:0,color:"#0f172a"},children:[u.length," Product",u.length!==1?"s":""]}),a.jsxs("select",{className:"sort-select",value:c,onChange:O=>d(O.target.value),children:[a.jsx("option",{value:"newest",children:"Newest"}),a.jsx("option",{value:"price_low",children:"Price: Low to High"}),a.jsx("option",{value:"price_high",children:"Price: High to Low"}),a.jsx("option",{value:"rating",children:"Highest Rated"})]})]}),b?a.jsx("div",{className:"loading-container",children:a.jsx("p",{children:"Loading products..."})}):u.length===0?a.jsx("div",{className:"no-products",children:a.jsx("p",{children:"No products found for this brand."})}):a.jsxs(a.Fragment,{children:[a.jsx("div",{className:"products-grid",children:x.map(O=>{const z=O.seo_url||O.slug||O.id,re=O.old_price||O.compare_price,R=O.discount_percentage>0?O.discount_percentage:re&&O.price?Math.round((parseFloat(re)-parseFloat(O.price))/parseFloat(re)*100):0;return a.jsxs("a",{href:`/product/${z}`,className:"product-card",style:{textDecoration:"none"},children:[a.jsxs("div",{className:"product-image",children:[R>0&&a.jsxs("span",{className:"discount-badge",children:[R,"% OFF"]}),a.jsx("img",{src:De(O.image)||"https://via.placeholder.com/300",alt:O.name,onError:A=>{A.target.src="https://via.placeholder.com/300"}})]}),a.jsxs("div",{className:"product-info",children:[a.jsx("div",{className:"product-name",children:O.name}),a.jsxs("div",{className:"product-price",children:["₹",parseFloat(O.price).toFixed(2),re&&a.jsxs("span",{className:"product-old-price",children:["₹",parseFloat(re).toFixed(2)]})]}),O.rating&&a.jsxs("div",{className:"product-rating",children:[a.jsx(Tg,{style:{color:"#fbbf24",marginRight:"4px"},size:12}),O.rating," (",O.reviews_count||0," reviews)"]}),a.jsxs("div",{className:"product-actions",children:[a.jsx("button",{className:"add-to-cart-btn",onClick:A=>I(A,O),children:"🛒 Add to Cart"}),a.jsx("button",{className:"favorite-btn",onClick:A=>A.preventDefault(),children:a.jsx(Eg,{size:16})})]})]})]},O.id)})}),x.length<u.length&&a.jsx("div",{className:"observer-target",ref:C,children:"Loading more..."})]})]})]})},N2=({onClose:l,items:s=[],onRemoveItem:c,onUpdateQuantity:d})=>{const u=Mt(),p=s.reduce((g,b)=>{const j=parseFloat(b.price)||0,k=parseInt(b.quantity)||1;return g+j*k},0),x=p>500?0:50,y=p+x,f=()=>{if(s.length===0){alert("⚠️ Your cart is empty!");return}localStorage.setItem("cart",JSON.stringify(s)),l(),u("/checkout")};return a.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:9999,display:"flex",justifyContent:"flex-end"},onClick:l,children:a.jsxs("div",{style:{background:"white",width:"100%",maxWidth:"420px",height:"100%",overflowY:"auto",animation:"slideIn 0.3s ease-out",boxShadow:"-8px 0 25px rgba(0,0,0,0.2)"},onClick:g=>g.stopPropagation(),children:[a.jsx("style",{children:`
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
        `}),a.jsxs("div",{style:{background:"linear-gradient(135deg, #667eea, #764ba2)",color:"white",padding:"1.2rem 1.5rem",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:5},children:[a.jsxs("h5",{style:{margin:0,fontWeight:600},children:["🛒 Your Cart (",s.length,")"]}),a.jsx("button",{onClick:l,style:{background:"none",border:"none",color:"white",cursor:"pointer",display:"flex",alignItems:"center"},children:a.jsx(yg,{size:26})})]}),a.jsx("div",{style:{padding:"1.25rem"},children:s.length===0?a.jsxs("div",{style:{textAlign:"center",padding:"3rem 1rem"},children:[a.jsx("div",{style:{fontSize:"3.5rem",marginBottom:"1.5rem",opacity:.3},children:"📦"}),a.jsx("h4",{style:{margin:"0 0 0.75rem",color:"#1f3a87",fontWeight:"700"},children:"Your Cart is Empty"}),a.jsx("p",{style:{color:"#666",fontSize:"0.95rem",marginBottom:"2rem"},children:"Browse our collection of quality electrical products"}),a.jsx("button",{onClick:()=>{l(),u("/shop")},style:{padding:"0.85rem 1.5rem",background:"linear-gradient(135deg, #1f3a87, #0ba0cd)",color:"white",border:"none",borderRadius:"6px",fontWeight:"600",cursor:"pointer",fontSize:"0.95rem",transition:"all 0.3s ease"},onMouseEnter:g=>{g.target.style.transform="translateY(-2px)",g.target.style.boxShadow="0 6px 20px rgba(31, 58, 135, 0.3)"},onMouseLeave:g=>{g.target.style.transform="translateY(0)",g.target.style.boxShadow="none"},children:"Continue Shopping"})]}):s.map((g,b)=>{const j=parseFloat(g.price)||0,k=parseInt(g.quantity)||1;return a.jsxs("div",{style:{display:"flex",gap:"1rem",padding:"1rem 0",borderBottom:"1px solid #eee"},children:[a.jsx("img",{src:g.image||"https://via.placeholder.com/90",alt:g.name||"Product",style:{width:"90px",height:"90px",objectFit:"cover",borderRadius:"10px",background:"#f8f9fa"},onError:D=>{D.target.src="https://via.placeholder.com/90?text=No+Image"}}),a.jsxs("div",{style:{flex:1},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[a.jsx("h6",{style:{margin:"0 0 0.4rem",fontSize:"1.05rem"},children:g.name||"Unknown Product"}),a.jsx("button",{onClick:()=>c(b),style:{background:"none",border:"none",color:"#e74c3c",cursor:"pointer",display:"flex",alignItems:"center"},title:"Remove item",children:a.jsx(xg,{size:18})})]}),a.jsxs("div",{style:{color:"#667eea",fontWeight:600,marginBottom:"0.6rem"},children:["₹",j.toFixed(2)]}),a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.8rem"},children:[a.jsx("button",{className:"qty-btn",onClick:()=>d(b,Math.max(1,k-1)),disabled:k<=1,title:"Decrease quantity",children:a.jsx(p1,{size:16})}),a.jsx("span",{style:{minWidth:"30px",textAlign:"center",fontWeight:600},children:k}),a.jsx("button",{className:"qty-btn",onClick:()=>d(b,k+1),title:"Increase quantity",children:a.jsx(g1,{size:16})})]})]})]},g.id||b)})}),s.length>0&&a.jsxs("div",{style:{padding:"1.25rem",borderTop:"1px solid #e9ecef",background:"#f8f9fa",position:"sticky",bottom:0},children:[a.jsxs("div",{style:{marginBottom:"1rem"},children:[a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.4rem"},children:[a.jsx("span",{children:"Subtotal"}),a.jsxs("span",{style:{fontWeight:600},children:["₹",p.toFixed(2)]})]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:"0.8rem"},children:[a.jsx("span",{children:"Shipping"}),a.jsx("span",{style:{color:x===0?"#27ae60":"#333",fontWeight:600},children:x===0?"FREE 🎉":`₹${x.toFixed(2)}`})]}),p<500&&p>0&&a.jsxs("small",{style:{color:"#e67e22",display:"block",marginTop:"0.5rem"},children:["💡 Add ₹",(500-p).toFixed(2)," more for free shipping!"]}),a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"1.35rem",fontWeight:700,marginTop:"1.2rem",paddingTop:"1rem",borderTop:"1px dashed #ccc"},children:[a.jsx("span",{children:"Total"}),a.jsxs("span",{style:{color:"#667eea"},children:["₹",y.toFixed(2)]})]})]}),a.jsx("button",{style:{width:"100%",padding:"14px",background:"linear-gradient(135deg, #667eea, #764ba2)",color:"white",border:"none",borderRadius:"10px",fontSize:"1.05rem",fontWeight:600,marginBottom:"0.8rem",cursor:"pointer",transition:"transform 0.2s, box-shadow 0.2s"},onClick:f,onMouseEnter:g=>{g.target.style.transform="translateY(-2px)",g.target.style.boxShadow="0 8px 20px rgba(102, 126, 234, 0.4)"},onMouseLeave:g=>{g.target.style.transform="translateY(0)",g.target.style.boxShadow="none"},children:"Proceed to Checkout →"}),a.jsx("button",{onClick:l,style:{width:"100%",padding:"12px",background:"white",color:"#667eea",border:"2px solid #667eea",borderRadius:"10px",fontWeight:600,cursor:"pointer",transition:"all 0.2s"},onMouseEnter:g=>{g.target.style.background="#f8f9ff"},onMouseLeave:g=>{g.target.style.background="white"},children:"Continue Shopping"})]})]})})},k2=({onClose:l})=>{const s=Mt();return h.useEffect(()=>{localStorage.getItem("userLoggedIn")==="true"||localStorage.getItem("userId")?(l(),s("/my-orders")):(l(),s("/login"))},[s,l]),null};function C2(){const l=Mt(),[s,c]=h.useState({name:"",email:"",password:"",phone:""}),[d,u]=h.useState(!1),[p,x]=h.useState(!1),y=async f=>{if(f.preventDefault(),!s.name||!s.email||!s.password||!s.phone){alert("⚠️ Please fill all fields!");return}if(s.password.length<6){alert("⚠️ Password must be at least 6 characters!");return}u(!0);try{const b=await(await fetch("http://localhost:8000/api/register.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)})).json();b.success?(alert("✅ "+b.message+`

Redirecting to login...`),c({name:"",email:"",password:"",phone:""}),setTimeout(()=>l("/login"),1500)):alert("❌ "+b.message)}catch(g){alert(`❌ Registration failed!

Please make sure:
1. PHP server is running (php -S localhost:8000)
2. MySQL is running
3. Database is set up

Error: `+g.message),console.error(g)}finally{u(!1)}};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"register-page",children:a.jsx("div",{className:"register-container",children:a.jsxs("div",{className:"register-card",children:[a.jsxs("div",{className:"register-header",children:[a.jsx("div",{className:"register-icon-wrapper",children:a.jsx(vg,{size:48,className:"register-icon",strokeWidth:2})}),a.jsx("h1",{className:"register-title",children:"Create Account"}),a.jsx("p",{className:"register-subtitle",children:"Join Elecrifit and start shopping premium electronics!"})]}),a.jsxs("form",{onSubmit:y,children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Full Name"}),a.jsxs("div",{className:"input-wrapper",children:[a.jsx(Yc,{size:20,className:"input-icon"}),a.jsx("input",{type:"text",className:"form-input",placeholder:"Enter your full name",value:s.name,onChange:f=>c({...s,name:f.target.value}),disabled:d})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Email Address"}),a.jsxs("div",{className:"input-wrapper",children:[a.jsx(rd,{size:20,className:"input-icon"}),a.jsx("input",{type:"email",className:"form-input",placeholder:"your.email@example.com",value:s.email,onChange:f=>c({...s,email:f.target.value}),disabled:d})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Phone Number"}),a.jsxs("div",{className:"input-wrapper",children:[a.jsx(hg,{size:20,className:"input-icon"}),a.jsx("input",{type:"tel",className:"form-input",placeholder:"+91 98765 43210",value:s.phone,onChange:f=>c({...s,phone:f.target.value}),disabled:d})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Password"}),a.jsxs("div",{className:"input-wrapper",children:[a.jsx(gg,{size:20,className:"input-icon"}),a.jsx("input",{type:p?"text":"password",className:"form-input",placeholder:"Create a strong password",value:s.password,onChange:f=>c({...s,password:f.target.value}),disabled:d}),a.jsx("button",{type:"button",className:"password-toggle",onClick:()=>x(!p),children:p?a.jsx(pg,{size:20}):a.jsx(mg,{size:20})})]})]}),a.jsx("button",{type:"submit",className:"btn-register",disabled:d,children:d?"⏳ Creating Account...":"🚀 Create Account"})]}),a.jsx("div",{className:"divider",children:a.jsx("span",{children:"OR"})}),a.jsxs("div",{className:"login-link",children:["Already have an account?"," ",a.jsx("a",{onClick:()=>l("/login"),children:"Login here"})]})]})})})]})}function z2(){const l=Mt(),[s,c]=h.useState(""),[d,u]=h.useState(""),[p,x]=h.useState(!1),[y,f]=h.useState(!1),g=async b=>{if(b.preventDefault(),!s||!d){alert("⚠️ Please fill all fields!");return}x(!0);try{const k=await(await fetch("http://localhost:8000/api/login.php",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:s,password:d})})).json();k.success?(localStorage.setItem("user",JSON.stringify(k.user)),localStorage.setItem("userId",k.user.id),localStorage.setItem("userLoggedIn","true"),localStorage.setItem("userEmail",k.user.email),alert("✅ Login successful!"),k.user.role==="admin"?l("/admin/dashboard"):l("/")):alert("❌ "+k.message)}catch(j){alert(`❌ Login failed!

Please make sure:
1. PHP server is running (php -S localhost:8000)
2. MySQL is running
3. Database is set up

Error: `+j.message),console.error(j)}finally{x(!1)}};return a.jsxs(a.Fragment,{children:[a.jsx("style",{children:`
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
      `}),a.jsx("div",{className:"login-page",children:a.jsx("div",{className:"login-container",children:a.jsxs("div",{className:"login-card",children:[a.jsxs("div",{className:"login-header",children:[a.jsx("div",{className:"login-icon-wrapper",children:a.jsx(vg,{size:48,className:"login-icon",strokeWidth:2})}),a.jsx("h1",{className:"login-title",children:"Welcome Back"}),a.jsx("p",{className:"login-subtitle",children:"Login to continue shopping at Elecrifit!"})]}),a.jsxs("form",{onSubmit:g,children:[a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Email Address"}),a.jsxs("div",{className:"input-wrapper",children:[a.jsx(rd,{size:20,className:"input-icon"}),a.jsx("input",{type:"email",className:"form-input",placeholder:"your.email@example.com",value:s,onChange:b=>c(b.target.value),disabled:p})]})]}),a.jsxs("div",{className:"form-group",children:[a.jsx("label",{className:"form-label",children:"Password"}),a.jsxs("div",{className:"input-wrapper",children:[a.jsx(gg,{size:20,className:"input-icon"}),a.jsx("input",{type:y?"text":"password",className:"form-input",placeholder:"Enter your password",value:d,onChange:b=>u(b.target.value),disabled:p}),a.jsx("button",{type:"button",className:"password-toggle",onClick:()=>f(!y),children:y?a.jsx(pg,{size:20}):a.jsx(mg,{size:20})})]}),a.jsx("div",{className:"forgot-password",children:a.jsx("a",{onClick:()=>l("/forgot-password"),children:"Forgot Password?"})})]}),a.jsx("button",{type:"submit",className:"btn-login",disabled:p,children:p?a.jsx(a.Fragment,{children:"⏳ Logging in..."}):a.jsxs(a.Fragment,{children:[a.jsx(i1,{size:20}),"Login"]})})]}),a.jsx("div",{className:"divider",children:a.jsx("span",{children:"OR"})}),a.jsxs("div",{className:"register-link",children:["Don't have an account?"," ",a.jsx("a",{onClick:()=>l("/register"),children:"Register here"})]})]})})})]})}const E2=()=>{const l=ja();return h.useEffect(()=>{window.scrollTo(0,0)},[l.pathname]),null},T2=({children:l,...s})=>a.jsxs(a.Fragment,{children:[a.jsx(Y1,{...s}),a.jsx("main",{children:l}),a.jsx(F1,{})]}),_2=()=>{const[l,s]=h.useState(!1),[c,d]=h.useState("dashboard"),[u,p]=h.useState(!1),[x,y]=h.useState(!1),[f,g]=h.useState([]),[b,j]=h.useState(""),k=C=>{const E=JSON.parse(localStorage.getItem("cart")||"[]"),T=E.findIndex(I=>I.product_id===C.id);T>=0?E[T].quantity+=1:E.push({product_id:C.id,name:C.name,price:C.price,quantity:1,image:C.image,sku:C.sku}),localStorage.setItem("cart",JSON.stringify(E)),g(E),alert("✅ Product added to cart!")},D=C=>{const E=JSON.parse(localStorage.getItem("cart")||"[]");E.splice(C,1),localStorage.setItem("cart",JSON.stringify(E)),g(E)},W={onProfileClick:()=>y(!0),onSearch:C=>j(C),cartCount:JSON.parse(localStorage.getItem("cart")||"[]").length};return a.jsxs(kx,{basename:"/",children:[a.jsx(E2,{}),a.jsx("a",{href:"https://wa.me/1234567890",target:"_blank",rel:"noopener noreferrer",style:{position:"fixed",bottom:"30px",right:"30px",width:"60px",height:"60px",borderRadius:"50%",backgroundColor:"#25d366",display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontSize:"32px",textDecoration:"none",boxShadow:"0 8px 25px rgba(37, 211, 102, 0.3)",zIndex:999,transition:"all 0.3s ease",cursor:"pointer"},onMouseEnter:C=>{C.target.style.transform="scale(1.15)",C.target.style.boxShadow="0 12px 35px rgba(37, 211, 102, 0.4)"},onMouseLeave:C=>{C.target.style.transform="scale(1)",C.target.style.boxShadow="0 8px 25px rgba(37, 211, 102, 0.3)"},title:"Chat with us on WhatsApp",children:"💬"}),u&&a.jsx(N2,{items:f,onClose:()=>p(!1),onRemoveItem:D}),x&&a.jsx(k2,{onClose:()=>y(!1)}),a.jsxs(ex,{children:[a.jsxs(_e,{element:a.jsx(T2,{...W,children:a.jsx(xf,{})}),children:[a.jsx(_e,{path:"/",element:a.jsx(G1,{onAddToCart:k})}),a.jsx(_e,{path:"/product/:id",element:a.jsx(Of,{onAddToCart:k})}),a.jsx(_e,{path:"/productdetail",element:a.jsx(Of,{onAddToCart:k})}),a.jsx(_e,{path:"/cart",element:a.jsx(Fy,{})}),a.jsx(_e,{path:"/checkout",element:a.jsx(Py,{})}),a.jsx(_e,{path:"/my-orders",element:a.jsx($y,{})}),a.jsx(_e,{path:"/orderhistory",element:a.jsx(Gy,{})}),a.jsx(_e,{path:"/shop",element:a.jsx(Yy,{onAddToCart:k})}),a.jsx(_e,{path:"/brands/:slug",element:a.jsx(S2,{onAddToCart:k})}),a.jsx(_e,{path:"/categories/:slug",element:a.jsx(Mf,{})}),a.jsx(_e,{path:"/categories",element:a.jsx(Mf,{})}),a.jsx(_e,{path:"/contactus",element:a.jsx(Xy,{})}),a.jsx(_e,{path:"/search",element:a.jsx(Vy,{query:b,onAddToCart:k})}),a.jsx(_e,{path:"/about",element:a.jsx(Qy,{})}),a.jsx(_e,{path:"/terms",element:a.jsx(Iy,{})}),a.jsx(_e,{path:"/privacy",element:a.jsx(Wy,{})}),a.jsx(_e,{path:"/faq",element:a.jsx(Jy,{})}),a.jsx(_e,{path:"/favorites",element:a.jsx(Zy,{})}),a.jsx(_e,{path:"/register",element:a.jsx(C2,{})}),a.jsx(_e,{path:"/login",element:a.jsx(z2,{})})]}),a.jsx(_e,{path:"/manage",element:a.jsx(Zb,{to:"/admin/login",replace:!0})}),a.jsx(_e,{path:"/admin/login",element:a.jsx(y2,{})}),a.jsxs(_e,{path:"/admin/*",element:a.jsx(x2,{children:a.jsx(xf,{})}),children:[a.jsx(_e,{path:"dashboard",element:a.jsx(Lc,{})}),a.jsx(_e,{path:"frontend-editor",element:a.jsx(v2,{})}),a.jsx(_e,{path:"sliders",element:a.jsx(w2,{})}),a.jsx(_e,{path:"products",element:a.jsx(Bf,{})}),a.jsx(_e,{path:"categories",element:a.jsx(qf,{})}),a.jsx(_e,{path:"orders",element:a.jsx(Uf,{})}),a.jsx(_e,{path:"users",element:a.jsx(Hf,{})}),a.jsx(_e,{path:"coupons",element:a.jsx(Yf,{})}),a.jsx(_e,{path:"shipping",element:a.jsx(Ff,{})}),a.jsx(_e,{path:"payments",element:a.jsx(Pf,{})}),a.jsx(_e,{path:"emails",element:a.jsx($f,{})}),a.jsx(_e,{path:"brands",element:a.jsx(j2,{})})]}),a.jsx(_e,{path:"/backend",element:a.jsx(Lc,{})}),a.jsx(_e,{path:"/dashboard",element:a.jsx(Lc,{})}),a.jsx(_e,{path:"/products",element:a.jsx(Bf,{})}),a.jsx(_e,{path:"/coupons",element:a.jsx(Yf,{})}),a.jsx(_e,{path:"/shipping",element:a.jsx(Ff,{})}),a.jsx(_e,{path:"/payments",element:a.jsx(Pf,{})}),a.jsx(_e,{path:"/emails",element:a.jsx($f,{})}),a.jsx(_e,{path:"/orders",element:a.jsx(Uf,{})}),a.jsx(_e,{path:"/user",element:a.jsx(Hf,{})}),a.jsx(_e,{path:"/category",element:a.jsx(qf,{})})]})]})};eb.createRoot(document.getElementById("root")).render(a.jsx(h.StrictMode,{children:a.jsx(_2,{})}));
