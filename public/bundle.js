var Kh=()=>{};var Yh=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Kg=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},Xh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,d=l?n[i+2]:0,p=s>>2,g=(s&3)<<4|c>>4,v=(c&15)<<2|d>>6,A=d&63;l||(A=64,a||(v=64)),r.push(t[p],t[g],t[v],t[A])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Yh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Kg(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let d=i<n.length?t[n.charAt(i)]:64;++i;let g=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||d==null||g==null)throw new wa;let v=s<<2|c>>4;if(r.push(v),d!==64){let A=c<<4&240|d>>2;if(r.push(A),g!==64){let R=d<<6&192|g;r.push(R)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},wa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Qg=function(n){let e=Yh(n);return Xh.encodeByteArray(e,!0)},Pr=function(n){return Qg(n).replace(/\./g,"")},Hi=function(n){try{return Xh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Zh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Jg=()=>Zh().__FIREBASE_DEFAULTS__,Yg=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Xg=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Hi(n[1]);return e&&JSON.parse(e)},Wi=()=>{try{return Kh()||Jg()||Yg()||Xg()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ea=n=>{var e,t;return(t=(e=Wi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},ed=n=>{let e=Ea(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Ta=()=>{var n;return(n=Wi())===null||n===void 0?void 0:n.config},ba=n=>{var e;return(e=Wi())===null||e===void 0?void 0:e[`_${n}`]};var Gi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function kt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ki(n){return(await fetch(n,{credentials:"include"})).ok}function td(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Pr(JSON.stringify(t)),Pr(JSON.stringify(a)),""].join(".")}var Rr={};function Zg(){let n={prod:[],emulator:[]};for(let e of Object.keys(Rr))Rr[e]?n.emulator.push(e):n.prod.push(e);return n}function ey(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Qh=!1;function Qi(n,e){if(typeof window>"u"||typeof document>"u"||!kt(window.location.host)||Rr[n]===e||Rr[n]||Qh)return;Rr[n]=e;function t(v){return`__firebase__banner__${v}`}let r="__firebase__banner",s=Zg().prod.length>0;function a(){let v=document.getElementById(r);v&&v.remove()}function c(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function l(v,A){v.setAttribute("width","24"),v.setAttribute("id",A),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function d(){let v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Qh=!0,a()},v}function p(v,A){v.setAttribute("id",A),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function g(){let v=ey(r),A=t("text"),R=document.getElementById(A)||document.createElement("span"),D=t("learnmore"),k=document.getElementById(D)||document.createElement("a"),B=t("preprendIcon"),M=document.getElementById(B)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){let $=v.element;c($),p(k,D);let G=d();l(M,B),$.append(M,R,k,G),document.body.appendChild($)}s?(R.innerText="Preview backend disconnected.",M.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(M.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,R.innerText="Preview backend running in this workspace."),R.setAttribute("id",A)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function ye(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function nd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ye())}function ty(){var n;let e=(n=Wi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function rd(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function id(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function sd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function od(){let n=ye();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function ad(){return!ty()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Aa(){try{return typeof indexedDB=="object"}catch{return!1}}function cd(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var ny="FirebaseError",Ve=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=ny,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ht.prototype.create)}},ht=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?ry(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new Ve(i,c,r)}};function ry(n,e){return n.replace(iy,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var iy=/\{\$([^}]+)}/g;function ud(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ye(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(Jh(s)&&Jh(a)){if(!Ye(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function Jh(n){return n!==null&&typeof n=="object"}function kn(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Dn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Nn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function ld(n,e){let t=new Ia(n,e);return t.subscribe.bind(t)}var Ia=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");sy(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=va),i.error===void 0&&(i.error=va),i.complete===void 0&&(i.complete=va);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function sy(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function va(){}var PE=4*60*60*1e3;function _e(n){return n&&n._delegate?n._delegate:n}var Ue=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Zt="[DEFAULT]";var Sa=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new Gi;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ay(e))try{this.getOrInitializeService({instanceIdentifier:Zt})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Zt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Zt){return this.instances.has(e)}getOptions(e=Zt){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:oy(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Zt){return this.component?this.component.multipleInstances?e:Zt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function oy(n){return n===Zt?void 0:n}function ay(n){return n.instantiationMode==="EAGER"}var Ji=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Sa(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var cy=[],Q;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Q||(Q={}));var uy={debug:Q.DEBUG,verbose:Q.VERBOSE,info:Q.INFO,warn:Q.WARN,error:Q.ERROR,silent:Q.SILENT},ly=Q.INFO,hy={[Q.DEBUG]:"log",[Q.VERBOSE]:"log",[Q.INFO]:"info",[Q.WARN]:"warn",[Q.ERROR]:"error"},dy=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=hy[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Dt=class{constructor(e){this.name=e,this._logLevel=ly,this._logHandler=dy,this._userLogHandler=null,cy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Q))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?uy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Q.DEBUG,...e),this._logHandler(this,Q.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Q.VERBOSE,...e),this._logHandler(this,Q.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Q.INFO,...e),this._logHandler(this,Q.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Q.WARN,...e),this._logHandler(this,Q.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Q.ERROR,...e),this._logHandler(this,Q.ERROR,...e)}};var fy=(n,e)=>e.some(t=>n instanceof t),hd,dd;function py(){return hd||(hd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function my(){return dd||(dd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var fd=new WeakMap,Pa=new WeakMap,pd=new WeakMap,Ra=new WeakMap,ka=new WeakMap;function gy(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Xe(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&fd.set(t,n)}).catch(()=>{}),ka.set(e,n),e}function yy(n){if(Pa.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Pa.set(n,e)}var Ca={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Pa.get(n);if(e==="objectStoreNames")return n.objectStoreNames||pd.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Xe(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function md(n){Ca=n(Ca)}function _y(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Yi(this),e,...t);return pd.set(r,e.sort?e.sort():[e]),Xe(r)}:my().includes(n)?function(...e){return n.apply(Yi(this),e),Xe(fd.get(this))}:function(...e){return Xe(n.apply(Yi(this),e))}}function vy(n){return typeof n=="function"?_y(n):(n instanceof IDBTransaction&&yy(n),fy(n,py())?new Proxy(n,Ca):n)}function Xe(n){if(n instanceof IDBRequest)return gy(n);if(Ra.has(n))return Ra.get(n);let e=vy(n);return e!==n&&(Ra.set(n,e),ka.set(e,n)),e}var Yi=n=>ka.get(n);function yd(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Xe(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Xe(a.result),l.oldVersion,l.newVersion,Xe(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}var wy=["get","getKey","getAll","getAllKeys","count"],Iy=["put","add","delete","clear"],Da=new Map;function gd(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Da.get(e))return Da.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=Iy.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||wy.includes(t)))return;let s=async function(a,...c){let l=this.transaction(a,i?"readwrite":"readonly"),d=l.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),i&&l.done]))[0]};return Da.set(e,s),s}md(n=>({...n,get:(e,t,r)=>gd(e,t)||n.get(e,t,r),has:(e,t)=>!!gd(e,t)||n.has(e,t)}));var Oa=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Ey(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Ey(n){let e=n.getComponent();return e?.type==="VERSION"}var xa="@firebase/app",_d="0.13.2";var dt=new Dt("@firebase/app"),Ty="@firebase/app-compat",by="@firebase/analytics-compat",Ay="@firebase/analytics",Sy="@firebase/app-check-compat",Ry="@firebase/app-check",Py="@firebase/auth",Cy="@firebase/auth-compat",ky="@firebase/database",Dy="@firebase/data-connect",Ny="@firebase/database-compat",Oy="@firebase/functions",xy="@firebase/functions-compat",Vy="@firebase/installations",Ly="@firebase/installations-compat",My="@firebase/messaging",Fy="@firebase/messaging-compat",Uy="@firebase/performance",By="@firebase/performance-compat",$y="@firebase/remote-config",jy="@firebase/remote-config-compat",qy="@firebase/storage",zy="@firebase/storage-compat",Gy="@firebase/firestore",Hy="@firebase/ai",Wy="@firebase/firestore-compat",Ky="firebase",Qy="11.10.0";var Va="[DEFAULT]",Jy={[xa]:"fire-core",[Ty]:"fire-core-compat",[Ay]:"fire-analytics",[by]:"fire-analytics-compat",[Ry]:"fire-app-check",[Sy]:"fire-app-check-compat",[Py]:"fire-auth",[Cy]:"fire-auth-compat",[ky]:"fire-rtdb",[Dy]:"fire-data-connect",[Ny]:"fire-rtdb-compat",[Oy]:"fire-fn",[xy]:"fire-fn-compat",[Vy]:"fire-iid",[Ly]:"fire-iid-compat",[My]:"fire-fcm",[Fy]:"fire-fcm-compat",[Uy]:"fire-perf",[By]:"fire-perf-compat",[$y]:"fire-rc",[jy]:"fire-rc-compat",[qy]:"fire-gcs",[zy]:"fire-gcs-compat",[Gy]:"fire-fst",[Wy]:"fire-fst-compat",[Hy]:"fire-vertex","fire-js":"fire-js",[Ky]:"fire-js-all"};var Xi=new Map,Yy=new Map,La=new Map;function vd(n,e){try{n.container.addComponent(e)}catch(t){dt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Ot(n){let e=n.name;if(La.has(e))return dt.debug(`There were multiple attempts to register component ${e}.`),!1;La.set(e,n);for(let t of Xi.values())vd(t,n);for(let t of Yy.values())vd(t,n);return!0}function kr(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Le(n){return n==null?!1:n.settings!==void 0}var Xy={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Nt=new ht("app","Firebase",Xy);var Ma=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ue("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Nt.create("app-deleted",{appName:this._name})}};var xt=Qy;function Ba(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:Va,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw Nt.create("bad-app-name",{appName:String(i)});if(t||(t=Ta()),!t)throw Nt.create("no-options");let s=Xi.get(i);if(s){if(Ye(t,s.options)&&Ye(r,s.config))return s;throw Nt.create("duplicate-app",{appName:i})}let a=new Ji(i);for(let l of La.values())a.addComponent(l);let c=new Ma(t,r,a);return Xi.set(i,c),c}function Zi(n=Va){let e=Xi.get(n);if(!e&&n===Va&&Ta())return Ba();if(!e)throw Nt.create("no-app",{appName:n});return e}function qe(n,e,t){var r;let i=(r=Jy[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),dt.warn(c.join(" "));return}Ot(new Ue(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Zy="firebase-heartbeat-database",e_=1,Cr="firebase-heartbeat-store",Na=null;function Td(){return Na||(Na=yd(Zy,e_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Cr)}catch(t){console.warn(t)}}}}).catch(n=>{throw Nt.create("idb-open",{originalErrorMessage:n.message})})),Na}async function t_(n){try{let t=(await Td()).transaction(Cr),r=await t.objectStore(Cr).get(bd(n));return await t.done,r}catch(e){if(e instanceof Ve)dt.warn(e.message);else{let t=Nt.create("idb-get",{originalErrorMessage:e?.message});dt.warn(t.message)}}}async function wd(n,e){try{let r=(await Td()).transaction(Cr,"readwrite");await r.objectStore(Cr).put(e,bd(n)),await r.done}catch(t){if(t instanceof Ve)dt.warn(t.message);else{let r=Nt.create("idb-set",{originalErrorMessage:t?.message});dt.warn(r.message)}}}function bd(n){return`${n.name}!${n.options.appId}`}var n_=1024,r_=30,Fa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ua(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Id();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>r_){let a=s_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){dt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Id(),{heartbeatsToSend:r,unsentEntries:i}=i_(this._heartbeatsCache.heartbeats),s=Pr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return dt.warn(t),""}}};function Id(){return new Date().toISOString().substring(0,10)}function i_(n,e=n_){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Ed(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Ed(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Ua=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Aa()?cd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await t_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return wd(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return wd(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Ed(n){return Pr(JSON.stringify({version:2,heartbeats:n})).length}function s_(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function o_(n){Ot(new Ue("platform-logger",e=>new Oa(e),"PRIVATE")),Ot(new Ue("heartbeat",e=>new Fa(e),"PRIVATE")),qe(xa,_d,n),qe(xa,_d,"esm2017"),qe("fire-js","")}o_("");var a_="firebase",c_="11.10.0";qe(a_,c_,"app");function es(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function qd(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var zd=qd,Gd=new ht("auth","Firebase",qd());var as=new Dt("@firebase/auth");function u_(n,...e){as.logLevel<=Q.WARN&&as.warn(`Auth (${xt}): ${n}`,...e)}function ns(n,...e){as.logLevel<=Q.ERROR&&as.error(`Auth (${xt}): ${n}`,...e)}function Be(n,...e){throw hc(n,...e)}function ze(n,...e){return hc(n,...e)}function lc(n,e,t){let r=Object.assign(Object.assign({},zd()),{[e]:t});return new ht("auth","Firebase",r).create(e,{appName:n.name})}function en(n){return lc(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function l_(n,e,t){let r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&Be(n,"argument-error"),lc(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function hc(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return Gd.create(n,...e)}function F(n,e,...t){if(!n)throw hc(e,...t)}function Ze(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ns(e),new Error(e)}function pt(n,e){n||Ze(e)}function Ha(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function h_(){return Ad()==="http:"||Ad()==="https:"}function Ad(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function d_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(h_()||id()||"connection"in navigator)?navigator.onLine:!0}function f_(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var tn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,pt(t>e,"Short delay should be less than long delay!"),this.isMobile=nd()||sd()}get(){return d_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function dc(n,e){pt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var cs=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ze("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ze("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ze("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var p_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var m_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],g_=new tn(3e4,6e4);function ve(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Pe(n,e,t,r,i={}){return Hd(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=kn(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let d=Object.assign({method:e,headers:l},s);return rd()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&kt(n.emulatorConfig.host)&&(d.credentials="include"),cs.fetch()(await Wd(n,n.config.apiHost,t,c),d)})}async function Hd(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},p_),e);try{let i=new Wa(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw Nr(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Nr(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Nr(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Nr(n,"user-disabled",a);let p=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw lc(n,p,d);Be(n,p)}}catch(i){if(i instanceof Ve)throw i;Be(n,"network-request-failed",{message:String(i)})}}async function cn(n,e,t,r,i={}){let s=await Pe(n,e,t,r,i);return"mfaPendingCredential"in s&&Be(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function Wd(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?dc(n.config,i):`${n.config.apiScheme}://${i}`;return m_.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function y_(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Wa=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(ze(this.auth,"network-request-failed")),g_.get())})}};function Nr(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=ze(n,e,r);return i.customData._tokenResponse=t,i}function Sd(n){return n!==void 0&&n.enterprise!==void 0}var us=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return y_(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Kd(n,e){return Pe(n,"GET","/v2/recaptchaConfig",ve(n,e))}async function __(n,e){return Pe(n,"POST","/v1/accounts:delete",e)}async function ls(n,e){return Pe(n,"POST","/v1/accounts:lookup",e)}function Or(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Qd(n,e=!1){let t=_e(n),r=await t.getIdToken(e),i=fc(r);F(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:Or($a(i.auth_time)),issuedAtTime:Or($a(i.iat)),expirationTime:Or($a(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function $a(n){return Number(n)*1e3}function fc(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ns("JWT malformed, contained fewer than 3 sections"),null;try{let i=Hi(t);return i?JSON.parse(i):(ns("Failed to decode base64 JWT payload"),null)}catch(i){return ns("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Rd(n){let e=fc(n);return F(e,"internal-error"),F(typeof e.exp<"u","internal-error"),F(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Mr(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Ve&&v_(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function v_({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Ka=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Fr=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Or(this.lastLoginAt),this.creationTime=Or(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function hs(n){var e;let t=n.auth,r=await n.getIdToken(),i=await Mr(n,ls(t,{idToken:r}));F(i?.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?Yd(s.providerUserInfo):[],c=w_(n.providerData,a),l=n.isAnonymous,d=!(n.email&&s.passwordHash)&&!c?.length,p=l?d:!1,g={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new Fr(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(n,g)}async function Jd(n){let e=_e(n);await hs(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function w_(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function Yd(n){return n.map(e=>{var{providerId:t}=e,r=es(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function I_(n,e){let t=await Hd(n,{},async()=>{let r=kn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await Wd(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:r};return n.emulatorConfig&&kt(n.emulatorConfig.host)&&(l.credentials="include"),cs.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function E_(n,e){return Pe(n,"POST","/v2/accounts:revokeToken",ve(n,e))}var xr=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){F(e.idToken,"internal-error"),F(typeof e.idToken<"u","internal-error"),F(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Rd(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){F(e.length!==0,"internal-error");let t=Rd(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(F(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await I_(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(F(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(F(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(F(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return Ze("not implemented")}};function Vt(n,e){F(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Lt=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=es(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ka(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Fr(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await Mr(this,this.stsTokenManager.getToken(this.auth,e));return F(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Qd(this,e)}reload(){return Jd(this)}_assign(e){this!==e&&(F(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){F(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await hs(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Le(this.auth.app))return Promise.reject(en(this.auth));let e=await this.getIdToken();return await Mr(this,__(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,c,l,d,p;let g=(r=t.displayName)!==null&&r!==void 0?r:void 0,v=(i=t.email)!==null&&i!==void 0?i:void 0,A=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,R=(a=t.photoURL)!==null&&a!==void 0?a:void 0,D=(c=t.tenantId)!==null&&c!==void 0?c:void 0,k=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,B=(d=t.createdAt)!==null&&d!==void 0?d:void 0,M=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:$,emailVerified:G,isAnonymous:z,providerData:U,stsTokenManager:w}=t;F($&&w,e,"internal-error");let m=xr.fromJSON(this.name,w);F(typeof $=="string",e,"internal-error"),Vt(g,e.name),Vt(v,e.name),F(typeof G=="boolean",e,"internal-error"),F(typeof z=="boolean",e,"internal-error"),Vt(A,e.name),Vt(R,e.name),Vt(D,e.name),Vt(k,e.name),Vt(B,e.name),Vt(M,e.name);let y=new n({uid:$,auth:e,email:v,emailVerified:G,displayName:g,isAnonymous:z,photoURL:R,phoneNumber:A,tenantId:D,stsTokenManager:m,createdAt:B,lastLoginAt:M});return U&&Array.isArray(U)&&(y.providerData=U.map(I=>Object.assign({},I))),k&&(y._redirectEventId=k),y}static async _fromIdTokenResponse(e,t,r=!1){let i=new xr;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await hs(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];F(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?Yd(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new xr;c.updateFromIdToken(r);let l=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Fr(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(l,d),l}};var Pd=new Map;function ft(n){pt(n instanceof Function,"Expected a class definition");let e=Pd.get(n);return e?(pt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Pd.set(n,e),e)}var ds=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ds.type="NONE";var Qa=ds;function rs(n,e,t){return`firebase:${n}:${e}:${t}`}var fs=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=rs(this.userKey,i.apiKey,s),this.fullPersistenceKey=rs("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await ls(this.auth,{idToken:e}).catch(()=>{});return t?Lt._fromGetAccountInfoResponse(this.auth,t,e):null}return Lt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(ft(Qa),e,r);let i=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d),s=i[0]||ft(Qa),a=rs(r,e.config.apiKey,e.name),c=null;for(let d of t)try{let p=await d._get(a);if(p){let g;if(typeof p=="string"){let v=await ls(e,{idToken:p}).catch(()=>{});if(!v)break;g=await Lt._fromGetAccountInfoResponse(e,v,p)}else g=Lt._fromJSON(e,p);d!==s&&(c=g),s=d;break}}catch{}let l=i.filter(d=>d._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new n(s,e,r):(s=l[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==s)try{await d._remove(a)}catch{}})),new n(s,e,r))}};function Cd(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(tf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Xd(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(rf(e))return"Blackberry";if(sf(e))return"Webos";if(Zd(e))return"Safari";if((e.includes("chrome/")||ef(e))&&!e.includes("edge/"))return"Chrome";if(nf(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Xd(n=ye()){return/firefox\//i.test(n)}function Zd(n=ye()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ef(n=ye()){return/crios\//i.test(n)}function tf(n=ye()){return/iemobile/i.test(n)}function nf(n=ye()){return/android/i.test(n)}function rf(n=ye()){return/blackberry/i.test(n)}function sf(n=ye()){return/webos/i.test(n)}function pc(n=ye()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function T_(n=ye()){var e;return pc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function b_(){return od()&&document.documentMode===10}function of(n=ye()){return pc(n)||nf(n)||sf(n)||rf(n)||/windows phone/i.test(n)||tf(n)}function af(n,e=[]){let t;switch(n){case"Browser":t=Cd(ye());break;case"Worker":t=`${Cd(ye())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${xt}/${r}`}var Ja=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let l=e(s);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function A_(n,e={}){return Pe(n,"GET","/v2/passwordPolicy",ve(n,e))}var S_=6,Ya=class{constructor(e){var t,r,i,s;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:S_,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,c;let l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(s=l.containsUppercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var Xa=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ps(this),this.idTokenSubscription=new ps(this),this.beforeStateQueue=new Ja(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Gd,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ft(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await fs.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await ls(this,{idToken:e}),r=await Lt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Le(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i?._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&l?.user&&(i=l.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return F(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await hs(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=f_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Le(this.app))return Promise.reject(en(this));let t=e?_e(e):null;return t&&F(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&F(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Le(this.app)?Promise.reject(en(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Le(this.app)?Promise.reject(en(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ft(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await A_(this),t=new Ya(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ht("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await E_(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ft(e)||this._popupRedirectResolver;F(t,this,"argument-error"),this.redirectPersistenceManager=await fs.create(this,[ft(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(F(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,r,i);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return F(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=af(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Le(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&u_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function un(n){return _e(n)}var ps=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=ld(t=>this.observer=t)}get next(){return F(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Ns={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function R_(n){Ns=n}function cf(n){return Ns.loadJS(n)}function P_(){return Ns.recaptchaEnterpriseScript}function C_(){return Ns.gapiScript}function uf(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var Za=class{constructor(){this.enterprise=new ec}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},ec=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var k_="recaptcha-enterprise",Vr="NO_RECAPTCHA",ms=class{constructor(e){this.type=k_,this.auth=un(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{Kd(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let d=new us(l);return s.tenantId==null?s._agentRecaptchaConfig=d:s._tenantRecaptchaConfigs[s.tenantId]=d,a(d.siteKey)}}).catch(l=>{c(l)})})}function i(s,a,c){let l=window.grecaptcha;Sd(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(d=>{a(d)}).catch(()=>{a(Vr)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Za().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Sd(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=P_();l.length!==0&&(l+=c),cf(l).then(()=>{i(c,s,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}};async function Dr(n,e,t,r=!1,i=!1){let s=new ms(n),a;if(i)a=Vr;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Lr(n,e,t,r,i){var s,a;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Dr(n,e,t,t==="getOobCode");return r(n,c)}else return r(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let l=await Dr(n,e,t,t==="getOobCode");return r(n,l)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await Dr(n,e,t);return r(n,c).catch(async l=>{var d;if(((d=n._getRecaptchaConfig())===null||d===void 0?void 0:d.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let p=await Dr(n,e,t,!1,!0);return r(n,p)}return Promise.reject(l)})}else{let c=await Dr(n,e,t,!1,!0);return r(n,c)}else return Promise.reject(i+" provider is not supported.")}async function D_(n){let e=un(n),t=await Kd(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new us(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new ms(e).verify()}function lf(n,e){let t=kr(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(Ye(s,e??{}))return i;Be(i,"already-initialized")}return t.initialize({options:e})}function N_(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(ft);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function hf(n,e,t){let r=un(n);F(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=df(e),{host:a,port:c}=O_(e),l=c===null?"":`:${c}`,d={url:`${s}//${a}${l}/`},p=Object.freeze({host:a,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){F(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),F(Ye(d,r.config.emulator)&&Ye(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,kt(a)?(Ki(`${s}//${a}${l}`),Qi("Auth",!0)):i||x_()}function df(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function O_(n){let e=df(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:kd(r.substr(s.length+1))}}else{let[s,a]=r.split(":");return{host:s,port:kd(a)}}}function kd(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function x_(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var nn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Ze("not implemented")}_getIdTokenResponse(e){return Ze("not implemented")}_linkToIdToken(e,t){return Ze("not implemented")}_getReauthenticationResolver(e){return Ze("not implemented")}};async function V_(n,e){return Pe(n,"POST","/v1/accounts:signUp",e)}async function L_(n,e){return cn(n,"POST","/v1/accounts:signInWithPassword",ve(n,e))}async function M_(n,e){return cn(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}async function F_(n,e){return cn(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}var Ur=class n extends nn{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lr(e,t,"signInWithPassword",L_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return M_(e,{email:this._email,oobCode:this._password});default:Be(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Lr(e,r,"signUpPassword",V_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return F_(e,{idToken:t,email:this._email,oobCode:this._password});default:Be(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function On(n,e){return cn(n,"POST","/v1/accounts:signInWithIdp",ve(n,e))}var U_="http://localhost",rn=class n extends nn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Be("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=es(t,["providerId","signInMethod"]);if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return On(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,On(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,On(e,t)}buildRequest(){let e={requestUri:U_,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=kn(t)}return e}};async function Dd(n,e){return Pe(n,"POST","/v1/accounts:sendVerificationCode",ve(n,e))}async function B_(n,e){return cn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e))}async function $_(n,e){let t=await cn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e));if(t.temporaryProof)throw Nr(n,"account-exists-with-different-credential",t);return t}var j_={USER_NOT_FOUND:"user-not-found"};async function q_(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return cn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,t),j_)}var Br=class n extends nn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return B_(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return $_(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return q_(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function z_(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function G_(n){let e=Dn(Nn(n)).link,t=e?Dn(Nn(e)).deep_link_id:null,r=Dn(Nn(n)).deep_link_id;return(r?Dn(Nn(r)).link:null)||r||t||e||n}var gs=class n{constructor(e){var t,r,i,s,a,c;let l=Dn(Nn(e)),d=(t=l.apiKey)!==null&&t!==void 0?t:null,p=(r=l.oobCode)!==null&&r!==void 0?r:null,g=z_((i=l.mode)!==null&&i!==void 0?i:null);F(d&&p&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=p,this.continueUrl=(s=l.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=G_(e);try{return new n(t)}catch{return null}}};var xn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Ur._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=gs.parseLink(t);return F(r,"argument-error"),Ur._fromEmailAndCode(e,r.code,r.tenantId)}};xn.PROVIDER_ID="password";xn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";xn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var $r=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var sn=class extends $r{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var jr=class n extends sn{constructor(){super("facebook.com")}static credential(e){return rn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};jr.FACEBOOK_SIGN_IN_METHOD="facebook.com";jr.PROVIDER_ID="facebook.com";var on=class n extends sn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return rn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};on.GOOGLE_SIGN_IN_METHOD="google.com";on.PROVIDER_ID="google.com";var qr=class n extends sn{constructor(){super("github.com")}static credential(e){return rn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};qr.GITHUB_SIGN_IN_METHOD="github.com";qr.PROVIDER_ID="github.com";var zr=class n extends sn{constructor(){super("twitter.com")}static credential(e,t){return rn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};zr.TWITTER_SIGN_IN_METHOD="twitter.com";zr.PROVIDER_ID="twitter.com";var Gr=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Lt._fromIdTokenResponse(e,r,i),a=Nd(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Nd(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Nd(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var tc=class n extends Ve{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function ff(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?tc._fromErrorAndOperation(n,s,e,r):s})}async function H_(n,e,t=!1){let r=await Mr(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Gr._forOperation(n,"link",r)}async function W_(n,e,t=!1){let{auth:r}=n;if(Le(r.app))return Promise.reject(en(r));let i="reauthenticate";try{let s=await Mr(n,ff(r,i,e,n),t);F(s.idToken,r,"internal-error");let a=fc(s.idToken);F(a,r,"internal-error");let{sub:c}=a;return F(n.uid===c,r,"user-mismatch"),Gr._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Be(r,"user-mismatch"),s}}async function K_(n,e,t=!1){if(Le(n.app))return Promise.reject(en(n));let r="signIn",i=await ff(n,r,e),s=await Gr._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}function pf(n,e,t,r){return _e(n).onIdTokenChanged(e,t,r)}function mf(n,e,t){return _e(n).beforeAuthStateChanged(e,t)}function mc(n,e,t,r){return _e(n).onAuthStateChanged(e,t,r)}function gc(n){return _e(n).signOut()}function Od(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Q_(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}function J_(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Y_(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}var ys="__sak";var _s=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ys,"1"),this.storage.removeItem(ys),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var X_=1e3,Z_=10,vs=class extends _s{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=of(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);b_()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Z_):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},X_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};vs.type="LOCAL";var gf=vs;var ev=1e3;function ja(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function qa(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var nc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=qa(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r?.value}return ja(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=qa(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=qa(e);if(window.cookieStore){let c=d=>{let p=d.changed.find(v=>v.name===r);p&&t(p.value),d.deleted.find(v=>v.name===r)&&t(null)},l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let i=ja(r),s=setInterval(()=>{let c=ja(r);c!==i&&(t(c),i=c)},ev),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};nc.type="COOKIE";var ws=class extends _s{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};ws.type="SESSION";var yc=ws;function tv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Is=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async d=>d(t.origin,s)),l=await tv(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Is.receivers=[];function _c(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var rc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,l)=>{let d=_c("",20);i.port1.start();let p=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(g){let v=g;if(v.data.eventId===d)switch(v.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(v.data.response);break;default:clearTimeout(p),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function et(){return window}function nv(n){et().location.href=n}function yf(){return typeof et().WorkerGlobalScope<"u"&&typeof et().importScripts=="function"}async function rv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function iv(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function sv(){return yf()?self:null}var _f="firebaseLocalStorageDb",ov=1,Es="firebaseLocalStorage",vf="fbase_key",an=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Os(n,e){return n.transaction([Es],e?"readwrite":"readonly").objectStore(Es)}function av(){let n=indexedDB.deleteDatabase(_f);return new an(n).toPromise()}function ic(){let n=indexedDB.open(_f,ov);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Es,{keyPath:vf})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Es)?e(r):(r.close(),await av(),e(await ic()))})})}async function xd(n,e,t){let r=Os(n,!0).put({[vf]:e,value:t});return new an(r).toPromise()}async function cv(n,e){let t=Os(n,!1).get(e),r=await new an(t).toPromise();return r===void 0?null:r.value}function Vd(n,e){let t=Os(n,!0).delete(e);return new an(t).toPromise()}var uv=800,lv=3,Ts=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ic(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>lv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return yf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Is._getInstance(sv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await rv(),!this.activeServiceWorker)return;this.sender=new rc(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||iv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await ic();return await xd(e,ys,"1"),await Vd(e,ys),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>xd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>cv(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Vd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=Os(i,!1).getAll();return new an(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),uv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Ts.type="LOCAL";var wf=Ts;function Ld(n,e){return Pe(n,"POST","/v2/accounts/mfaSignIn:start",ve(n,e))}function hv(n,e){return Pe(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}function dv(n,e){return Pe(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}var nT=uf("rcb"),rT=new tn(3e4,6e4);var is="recaptcha";async function fv(n,e,t){var r;if(!n._getRecaptchaConfig())try{await D_(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){F(s.type==="enroll",n,"internal-error");let a={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Lr(n,a,"mfaSmsEnrollment",async(p,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Vr){F(t?.type===is,p,"argument-error");let v=await za(p,g,t);return Od(p,v)}return Od(p,g)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{F(s.type==="signin",n,"internal-error");let a=((r=i.multiFactorHint)===null||r===void 0?void 0:r.uid)||i.multiFactorUid;F(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Lr(n,c,"mfaSmsSignIn",async(g,v)=>{if(v.phoneSignInInfo.captchaResponse===Vr){F(t?.type===is,g,"argument-error");let A=await za(g,v,t);return Ld(g,A)}return Ld(g,v)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Lr(n,s,"sendVerificationCode",async(d,p)=>{if(p.captchaResponse===Vr){F(t?.type===is,d,"argument-error");let g=await za(d,p,t);return Dd(d,g)}return Dd(d,p)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).sessionInfo}}finally{t?._reset()}}async function za(n,e,t){F(t.type===is,n,"argument-error");let r=await t.verify();F(typeof r=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,l=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:l}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var Hr=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=un(e)}verifyPhoneNumber(e,t){return fv(this.auth,e,_e(t))}static credential(e,t){return Br._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?Br._fromTokenResponse(t,r):null}};Hr.PROVIDER_ID="phone";Hr.PHONE_SIGN_IN_METHOD="phone";function If(n,e){return e?ft(e):(F(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var Wr=class extends nn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return On(e,this._buildIdpRequest())}_linkToIdToken(e,t){return On(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return On(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function pv(n){return K_(n.auth,new Wr(n),n.bypassAuthState)}function mv(n){let{auth:e,user:t}=n;return F(t,e,"internal-error"),W_(t,new Wr(n),n.bypassAuthState)}async function gv(n){let{auth:e,user:t}=n;return F(t,e,"internal-error"),H_(t,new Wr(n),n.bypassAuthState)}var bs=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return pv;case"linkViaPopup":case"linkViaRedirect":return gv;case"reauthViaPopup":case"reauthViaRedirect":return mv;default:Be(this.auth,"internal-error")}}resolve(e){pt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){pt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var yv=new tn(2e3,1e4);async function vc(n,e,t){if(Le(n.app))return Promise.reject(ze(n,"operation-not-supported-in-this-environment"));let r=un(n);l_(n,e,$r);let i=If(r,t);return new As(r,"signInViaPopup",e,i).executeNotNull()}var As=class n extends bs{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return F(e,this.auth,"internal-error"),e}async onExecution(){pt(this.filter.length===1,"Popup operations only handle one event");let e=_c();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(ze(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(ze(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ze(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,yv.get())};e()}};As.currentPopupAction=null;var _v="pendingRedirect",ss=new Map,sc=class extends bs{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ss.get(this.auth._key());if(!e){try{let r=await vv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ss.set(this.auth._key(),e)}return this.bypassAuthState||ss.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function vv(n,e){let t=Ev(e),r=Iv(n);if(!await r._isAvailable())return!1;let i=await r._get(t)==="true";return await r._remove(t),i}function wv(n,e){ss.set(n._key(),e)}function Iv(n){return ft(n._redirectPersistence)}function Ev(n){return rs(_v,n.config.apiKey,n.name)}async function Tv(n,e,t=!1){if(Le(n.app))return Promise.reject(en(n));let r=un(n),i=If(r,e),a=await new sc(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}var bv=10*60*1e3,oc=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Av(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Ef(e)){let i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(ze(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=bv&&this.cachedEventUids.clear(),this.cachedEventUids.has(Md(e))}saveEventToCache(e){this.cachedEventUids.add(Md(e)),this.lastProcessedEventTime=Date.now()}};function Md(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ef({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function Av(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ef(n);default:return!1}}async function Sv(n,e={}){return Pe(n,"GET","/v1/projects",e)}var Rv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Pv=/^https?/;async function Cv(n){if(n.config.emulator)return;let{authorizedDomains:e}=await Sv(n);for(let t of e)try{if(kv(t))return}catch{}Be(n,"unauthorized-domain")}function kv(n){let e=Ha(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!Pv.test(t))return!1;if(Rv.test(n))return r===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}var Dv=new tn(3e4,6e4);function Fd(){let n=et().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Nv(n){return new Promise((e,t)=>{var r,i,s;function a(){Fd(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Fd(),t(ze(n,"network-request-failed"))},timeout:Dv.get()})}if(!((i=(r=et().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=et().gapi)===null||s===void 0)&&s.load)a();else{let c=uf("iframefcb");return et()[c]=()=>{gapi.load?a():t(ze(n,"network-request-failed"))},cf(`${C_()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw os=null,e})}var os=null;function Ov(n){return os=os||Nv(n),os}var xv=new tn(5e3,15e3),Vv="__/auth/iframe",Lv="emulator/auth/iframe",Mv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Fv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Uv(n){let e=n.config;F(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?dc(e,Lv):`https://${n.config.authDomain}/${Vv}`,r={apiKey:e.apiKey,appName:n.name,v:xt},i=Fv.get(n.config.apiHost);i&&(r.eid=i);let s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${kn(r).slice(1)}`}async function Bv(n){let e=await Ov(n),t=et().gapi;return F(t,n,"internal-error"),e.open({where:document.body,url:Uv(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Mv,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});let a=ze(n,"network-request-failed"),c=et().setTimeout(()=>{s(a)},xv.get());function l(){et().clearTimeout(c),i(r)}r.ping(l).then(l,()=>{s(a)})}))}var $v={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},jv=500,qv=600,zv="_blank",Gv="http://localhost",Ss=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Hv(n,e,t,r=jv,i=qv){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString(),c="",l=Object.assign(Object.assign({},$v),{width:r.toString(),height:i.toString(),top:s,left:a}),d=ye().toLowerCase();t&&(c=ef(d)?zv:t),Xd(d)&&(e=e||Gv,l.scrollbars="yes");let p=Object.entries(l).reduce((v,[A,R])=>`${v}${A}=${R},`,"");if(T_(d)&&c!=="_self")return Wv(e||"",c),new Ss(null);let g=window.open(e||"",c,p);F(g,n,"popup-blocked");try{g.focus()}catch{}return new Ss(g)}function Wv(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}var Kv="__/auth/handler",Qv="emulator/auth/handler",Jv=encodeURIComponent("fac");async function Ud(n,e,t,r,i,s){F(n.config.authDomain,n,"auth-domain-config-required"),F(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:xt,eventId:i};if(e instanceof $r){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",ud(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[p,g]of Object.entries(s||{}))a[p]=g}if(e instanceof sn){let p=e.getScopes().filter(g=>g!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let p of Object.keys(c))c[p]===void 0&&delete c[p];let l=await n._getAppCheckToken(),d=l?`#${Jv}=${encodeURIComponent(l)}`:"";return`${Yv(n)}?${kn(c).slice(1)}${d}`}function Yv({config:n}){return n.emulator?dc(n,Qv):`https://${n.authDomain}/${Kv}`}var Ga="webStorageSupport",ac=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=yc,this._completeRedirectFn=Tv,this._overrideRedirectResult=wv}async _openPopup(e,t,r,i){var s;pt((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");let a=await Ud(e,t,r,Ha(),i);return Hv(e,a,_c())}async _openRedirect(e,t,r,i){await this._originValidation(e);let s=await Ud(e,t,r,Ha(),i);return nv(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(pt(s,"If manager is not set, promise should be"),s)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await Bv(e),r=new oc(e);return t.register("authEvent",i=>(F(i?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ga,{type:Ga},i=>{var s;let a=(s=i?.[0])===null||s===void 0?void 0:s[Ga];a!==void 0&&t(!!a),Be(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Cv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return of()||Zd()||pc()}},Tf=ac,Rs=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return Ze("unexpected MultiFactorSessionType")}}},cc=class n extends Rs{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return Q_(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return hv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Ps=class{constructor(){}static assertion(e){return cc._fromCredential(e)}};Ps.FACTOR_ID="phone";var Cs=class{static assertionForEnrollment(e,t){return ks._fromSecret(e,t)}static assertionForSignIn(e,t){return ks._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;F(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await J_(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Ds._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};Cs.FACTOR_ID="totp";var ks=class n extends Rs{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return F(typeof this.secret<"u",e,"argument-error"),Y_(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){F(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return dv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Ds=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(ts(e)||ts(t))&&(i=!0),i&&(ts(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),ts(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ts(n){return typeof n>"u"||n?.length===0}var Bd="@firebase/auth",$d="1.10.8";var uc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){F(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Xv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Zv(n){Ot(new Ue("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;F(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:af(n)},d=new Xa(r,i,s,l);return N_(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Ot(new Ue("auth-internal",e=>{let t=un(e.getProvider("auth").getImmediate());return(r=>new uc(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),qe(Bd,$d,Xv(n)),qe(Bd,$d,"esm2017")}var ew=5*60,tw=ba("authIdTokenMaxAge")||ew,jd=null,nw=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>tw)return;let i=t?.token;jd!==i&&(jd=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function wc(n=Zi()){let e=kr(n,"auth");if(e.isInitialized())return e.getImmediate();let t=lf(n,{popupRedirectResolver:Tf,persistence:[wf,gf,yc]}),r=ba("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(r,location.origin);if(location.origin===s.origin){let a=nw(s.toString());mf(t,a,()=>a(t.currentUser)),pf(t,c=>a(c))}}let i=Ea("auth");return i&&hf(t,`http://${i}`),t}function rw(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}R_({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=ze("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",rw().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Zv("Browser");var bf=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Af={};var mt,Ic;(function(){var n;function e(w,m){function y(){}y.prototype=m.prototype,w.D=m.prototype,w.prototype=new y,w.prototype.constructor=w,w.C=function(I,E,b){for(var _=Array(arguments.length-2),ue=2;ue<arguments.length;ue++)_[ue-2]=arguments[ue];return m.prototype[E].apply(I,_)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,m,y){y||(y=0);var I=Array(16);if(typeof m=="string")for(var E=0;16>E;++E)I[E]=m.charCodeAt(y++)|m.charCodeAt(y++)<<8|m.charCodeAt(y++)<<16|m.charCodeAt(y++)<<24;else for(E=0;16>E;++E)I[E]=m[y++]|m[y++]<<8|m[y++]<<16|m[y++]<<24;m=w.g[0],y=w.g[1],E=w.g[2];var b=w.g[3],_=m+(b^y&(E^b))+I[0]+3614090360&4294967295;m=y+(_<<7&4294967295|_>>>25),_=b+(E^m&(y^E))+I[1]+3905402710&4294967295,b=m+(_<<12&4294967295|_>>>20),_=E+(y^b&(m^y))+I[2]+606105819&4294967295,E=b+(_<<17&4294967295|_>>>15),_=y+(m^E&(b^m))+I[3]+3250441966&4294967295,y=E+(_<<22&4294967295|_>>>10),_=m+(b^y&(E^b))+I[4]+4118548399&4294967295,m=y+(_<<7&4294967295|_>>>25),_=b+(E^m&(y^E))+I[5]+1200080426&4294967295,b=m+(_<<12&4294967295|_>>>20),_=E+(y^b&(m^y))+I[6]+2821735955&4294967295,E=b+(_<<17&4294967295|_>>>15),_=y+(m^E&(b^m))+I[7]+4249261313&4294967295,y=E+(_<<22&4294967295|_>>>10),_=m+(b^y&(E^b))+I[8]+1770035416&4294967295,m=y+(_<<7&4294967295|_>>>25),_=b+(E^m&(y^E))+I[9]+2336552879&4294967295,b=m+(_<<12&4294967295|_>>>20),_=E+(y^b&(m^y))+I[10]+4294925233&4294967295,E=b+(_<<17&4294967295|_>>>15),_=y+(m^E&(b^m))+I[11]+2304563134&4294967295,y=E+(_<<22&4294967295|_>>>10),_=m+(b^y&(E^b))+I[12]+1804603682&4294967295,m=y+(_<<7&4294967295|_>>>25),_=b+(E^m&(y^E))+I[13]+4254626195&4294967295,b=m+(_<<12&4294967295|_>>>20),_=E+(y^b&(m^y))+I[14]+2792965006&4294967295,E=b+(_<<17&4294967295|_>>>15),_=y+(m^E&(b^m))+I[15]+1236535329&4294967295,y=E+(_<<22&4294967295|_>>>10),_=m+(E^b&(y^E))+I[1]+4129170786&4294967295,m=y+(_<<5&4294967295|_>>>27),_=b+(y^E&(m^y))+I[6]+3225465664&4294967295,b=m+(_<<9&4294967295|_>>>23),_=E+(m^y&(b^m))+I[11]+643717713&4294967295,E=b+(_<<14&4294967295|_>>>18),_=y+(b^m&(E^b))+I[0]+3921069994&4294967295,y=E+(_<<20&4294967295|_>>>12),_=m+(E^b&(y^E))+I[5]+3593408605&4294967295,m=y+(_<<5&4294967295|_>>>27),_=b+(y^E&(m^y))+I[10]+38016083&4294967295,b=m+(_<<9&4294967295|_>>>23),_=E+(m^y&(b^m))+I[15]+3634488961&4294967295,E=b+(_<<14&4294967295|_>>>18),_=y+(b^m&(E^b))+I[4]+3889429448&4294967295,y=E+(_<<20&4294967295|_>>>12),_=m+(E^b&(y^E))+I[9]+568446438&4294967295,m=y+(_<<5&4294967295|_>>>27),_=b+(y^E&(m^y))+I[14]+3275163606&4294967295,b=m+(_<<9&4294967295|_>>>23),_=E+(m^y&(b^m))+I[3]+4107603335&4294967295,E=b+(_<<14&4294967295|_>>>18),_=y+(b^m&(E^b))+I[8]+1163531501&4294967295,y=E+(_<<20&4294967295|_>>>12),_=m+(E^b&(y^E))+I[13]+2850285829&4294967295,m=y+(_<<5&4294967295|_>>>27),_=b+(y^E&(m^y))+I[2]+4243563512&4294967295,b=m+(_<<9&4294967295|_>>>23),_=E+(m^y&(b^m))+I[7]+1735328473&4294967295,E=b+(_<<14&4294967295|_>>>18),_=y+(b^m&(E^b))+I[12]+2368359562&4294967295,y=E+(_<<20&4294967295|_>>>12),_=m+(y^E^b)+I[5]+4294588738&4294967295,m=y+(_<<4&4294967295|_>>>28),_=b+(m^y^E)+I[8]+2272392833&4294967295,b=m+(_<<11&4294967295|_>>>21),_=E+(b^m^y)+I[11]+1839030562&4294967295,E=b+(_<<16&4294967295|_>>>16),_=y+(E^b^m)+I[14]+4259657740&4294967295,y=E+(_<<23&4294967295|_>>>9),_=m+(y^E^b)+I[1]+2763975236&4294967295,m=y+(_<<4&4294967295|_>>>28),_=b+(m^y^E)+I[4]+1272893353&4294967295,b=m+(_<<11&4294967295|_>>>21),_=E+(b^m^y)+I[7]+4139469664&4294967295,E=b+(_<<16&4294967295|_>>>16),_=y+(E^b^m)+I[10]+3200236656&4294967295,y=E+(_<<23&4294967295|_>>>9),_=m+(y^E^b)+I[13]+681279174&4294967295,m=y+(_<<4&4294967295|_>>>28),_=b+(m^y^E)+I[0]+3936430074&4294967295,b=m+(_<<11&4294967295|_>>>21),_=E+(b^m^y)+I[3]+3572445317&4294967295,E=b+(_<<16&4294967295|_>>>16),_=y+(E^b^m)+I[6]+76029189&4294967295,y=E+(_<<23&4294967295|_>>>9),_=m+(y^E^b)+I[9]+3654602809&4294967295,m=y+(_<<4&4294967295|_>>>28),_=b+(m^y^E)+I[12]+3873151461&4294967295,b=m+(_<<11&4294967295|_>>>21),_=E+(b^m^y)+I[15]+530742520&4294967295,E=b+(_<<16&4294967295|_>>>16),_=y+(E^b^m)+I[2]+3299628645&4294967295,y=E+(_<<23&4294967295|_>>>9),_=m+(E^(y|~b))+I[0]+4096336452&4294967295,m=y+(_<<6&4294967295|_>>>26),_=b+(y^(m|~E))+I[7]+1126891415&4294967295,b=m+(_<<10&4294967295|_>>>22),_=E+(m^(b|~y))+I[14]+2878612391&4294967295,E=b+(_<<15&4294967295|_>>>17),_=y+(b^(E|~m))+I[5]+4237533241&4294967295,y=E+(_<<21&4294967295|_>>>11),_=m+(E^(y|~b))+I[12]+1700485571&4294967295,m=y+(_<<6&4294967295|_>>>26),_=b+(y^(m|~E))+I[3]+2399980690&4294967295,b=m+(_<<10&4294967295|_>>>22),_=E+(m^(b|~y))+I[10]+4293915773&4294967295,E=b+(_<<15&4294967295|_>>>17),_=y+(b^(E|~m))+I[1]+2240044497&4294967295,y=E+(_<<21&4294967295|_>>>11),_=m+(E^(y|~b))+I[8]+1873313359&4294967295,m=y+(_<<6&4294967295|_>>>26),_=b+(y^(m|~E))+I[15]+4264355552&4294967295,b=m+(_<<10&4294967295|_>>>22),_=E+(m^(b|~y))+I[6]+2734768916&4294967295,E=b+(_<<15&4294967295|_>>>17),_=y+(b^(E|~m))+I[13]+1309151649&4294967295,y=E+(_<<21&4294967295|_>>>11),_=m+(E^(y|~b))+I[4]+4149444226&4294967295,m=y+(_<<6&4294967295|_>>>26),_=b+(y^(m|~E))+I[11]+3174756917&4294967295,b=m+(_<<10&4294967295|_>>>22),_=E+(m^(b|~y))+I[2]+718787259&4294967295,E=b+(_<<15&4294967295|_>>>17),_=y+(b^(E|~m))+I[9]+3951481745&4294967295,w.g[0]=w.g[0]+m&4294967295,w.g[1]=w.g[1]+(E+(_<<21&4294967295|_>>>11))&4294967295,w.g[2]=w.g[2]+E&4294967295,w.g[3]=w.g[3]+b&4294967295}r.prototype.u=function(w,m){m===void 0&&(m=w.length);for(var y=m-this.blockSize,I=this.B,E=this.h,b=0;b<m;){if(E==0)for(;b<=y;)i(this,w,b),b+=this.blockSize;if(typeof w=="string"){for(;b<m;)if(I[E++]=w.charCodeAt(b++),E==this.blockSize){i(this,I),E=0;break}}else for(;b<m;)if(I[E++]=w[b++],E==this.blockSize){i(this,I),E=0;break}}this.h=E,this.o+=m},r.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var m=1;m<w.length-8;++m)w[m]=0;var y=8*this.o;for(m=w.length-8;m<w.length;++m)w[m]=y&255,y/=256;for(this.u(w),w=Array(16),m=y=0;4>m;++m)for(var I=0;32>I;I+=8)w[y++]=this.g[m]>>>I&255;return w};function s(w,m){var y=c;return Object.prototype.hasOwnProperty.call(y,w)?y[w]:y[w]=m(w)}function a(w,m){this.h=m;for(var y=[],I=!0,E=w.length-1;0<=E;E--){var b=w[E]|0;I&&b==m||(y[E]=b,I=!1)}this.g=y}var c={};function l(w){return-128<=w&&128>w?s(w,function(m){return new a([m|0],0>m?-1:0)}):new a([w|0],0>w?-1:0)}function d(w){if(isNaN(w)||!isFinite(w))return g;if(0>w)return k(d(-w));for(var m=[],y=1,I=0;w>=y;I++)m[I]=w/y|0,y*=4294967296;return new a(m,0)}function p(w,m){if(w.length==0)throw Error("number format error: empty string");if(m=m||10,2>m||36<m)throw Error("radix out of range: "+m);if(w.charAt(0)=="-")return k(p(w.substring(1),m));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var y=d(Math.pow(m,8)),I=g,E=0;E<w.length;E+=8){var b=Math.min(8,w.length-E),_=parseInt(w.substring(E,E+b),m);8>b?(b=d(Math.pow(m,b)),I=I.j(b).add(d(_))):(I=I.j(y),I=I.add(d(_)))}return I}var g=l(0),v=l(1),A=l(16777216);n=a.prototype,n.m=function(){if(D(this))return-k(this).m();for(var w=0,m=1,y=0;y<this.g.length;y++){var I=this.i(y);w+=(0<=I?I:4294967296+I)*m,m*=4294967296}return w},n.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(R(this))return"0";if(D(this))return"-"+k(this).toString(w);for(var m=d(Math.pow(w,6)),y=this,I="";;){var E=G(y,m).g;y=B(y,E.j(m));var b=((0<y.g.length?y.g[0]:y.h)>>>0).toString(w);if(y=E,R(y))return b+I;for(;6>b.length;)b="0"+b;I=b+I}},n.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function R(w){if(w.h!=0)return!1;for(var m=0;m<w.g.length;m++)if(w.g[m]!=0)return!1;return!0}function D(w){return w.h==-1}n.l=function(w){return w=B(this,w),D(w)?-1:R(w)?0:1};function k(w){for(var m=w.g.length,y=[],I=0;I<m;I++)y[I]=~w.g[I];return new a(y,~w.h).add(v)}n.abs=function(){return D(this)?k(this):this},n.add=function(w){for(var m=Math.max(this.g.length,w.g.length),y=[],I=0,E=0;E<=m;E++){var b=I+(this.i(E)&65535)+(w.i(E)&65535),_=(b>>>16)+(this.i(E)>>>16)+(w.i(E)>>>16);I=_>>>16,b&=65535,_&=65535,y[E]=_<<16|b}return new a(y,y[y.length-1]&-2147483648?-1:0)};function B(w,m){return w.add(k(m))}n.j=function(w){if(R(this)||R(w))return g;if(D(this))return D(w)?k(this).j(k(w)):k(k(this).j(w));if(D(w))return k(this.j(k(w)));if(0>this.l(A)&&0>w.l(A))return d(this.m()*w.m());for(var m=this.g.length+w.g.length,y=[],I=0;I<2*m;I++)y[I]=0;for(I=0;I<this.g.length;I++)for(var E=0;E<w.g.length;E++){var b=this.i(I)>>>16,_=this.i(I)&65535,ue=w.i(E)>>>16,At=w.i(E)&65535;y[2*I+2*E]+=_*At,M(y,2*I+2*E),y[2*I+2*E+1]+=b*At,M(y,2*I+2*E+1),y[2*I+2*E+1]+=_*ue,M(y,2*I+2*E+1),y[2*I+2*E+2]+=b*ue,M(y,2*I+2*E+2)}for(I=0;I<m;I++)y[I]=y[2*I+1]<<16|y[2*I];for(I=m;I<2*m;I++)y[I]=0;return new a(y,0)};function M(w,m){for(;(w[m]&65535)!=w[m];)w[m+1]+=w[m]>>>16,w[m]&=65535,m++}function $(w,m){this.g=w,this.h=m}function G(w,m){if(R(m))throw Error("division by zero");if(R(w))return new $(g,g);if(D(w))return m=G(k(w),m),new $(k(m.g),k(m.h));if(D(m))return m=G(w,k(m)),new $(k(m.g),m.h);if(30<w.g.length){if(D(w)||D(m))throw Error("slowDivide_ only works with positive integers.");for(var y=v,I=m;0>=I.l(w);)y=z(y),I=z(I);var E=U(y,1),b=U(I,1);for(I=U(I,2),y=U(y,2);!R(I);){var _=b.add(I);0>=_.l(w)&&(E=E.add(y),b=_),I=U(I,1),y=U(y,1)}return m=B(w,E.j(m)),new $(E,m)}for(E=g;0<=w.l(m);){for(y=Math.max(1,Math.floor(w.m()/m.m())),I=Math.ceil(Math.log(y)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),b=d(y),_=b.j(m);D(_)||0<_.l(w);)y-=I,b=d(y),_=b.j(m);R(b)&&(b=v),E=E.add(b),w=B(w,_)}return new $(E,w)}n.A=function(w){return G(this,w).h},n.and=function(w){for(var m=Math.max(this.g.length,w.g.length),y=[],I=0;I<m;I++)y[I]=this.i(I)&w.i(I);return new a(y,this.h&w.h)},n.or=function(w){for(var m=Math.max(this.g.length,w.g.length),y=[],I=0;I<m;I++)y[I]=this.i(I)|w.i(I);return new a(y,this.h|w.h)},n.xor=function(w){for(var m=Math.max(this.g.length,w.g.length),y=[],I=0;I<m;I++)y[I]=this.i(I)^w.i(I);return new a(y,this.h^w.h)};function z(w){for(var m=w.g.length+1,y=[],I=0;I<m;I++)y[I]=w.i(I)<<1|w.i(I-1)>>>31;return new a(y,w.h)}function U(w,m){var y=m>>5;m%=32;for(var I=w.g.length-y,E=[],b=0;b<I;b++)E[b]=0<m?w.i(b+y)>>>m|w.i(b+y+1)<<32-m:w.i(b+y);return new a(E,w.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Ic=Af.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=p,mt=Af.Integer=a}).apply(typeof bf<"u"?bf:typeof self<"u"?self:typeof window<"u"?window:{});var xs=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},gt={};var Ec,iw,Vn,Tc,Kr,Vs,bc,Ac,Sc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,h){return o==Array.prototype||o==Object.prototype||(o[u]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof xs=="object"&&xs];for(var u=0;u<o.length;++u){var h=o[u];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var r=t(this);function i(o,u){if(u)e:{var h=r;o=o.split(".");for(var f=0;f<o.length-1;f++){var T=o[f];if(!(T in h))break e;h=h[T]}o=o[o.length-1],f=h[o],u=u(f),u!=f&&u!=null&&e(h,o,{configurable:!0,writable:!0,value:u})}}function s(o,u){o instanceof String&&(o+="");var h=0,f=!1,T={next:function(){if(!f&&h<o.length){var S=h++;return{value:u(S,o[S]),done:!1}}return f=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}i("Array.prototype.values",function(o){return o||function(){return s(this,function(u,h){return h})}});var a=a||{},c=this||self;function l(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function d(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function p(o,u,h){return o.call.apply(o.bind,arguments)}function g(o,u,h){if(!o)throw Error();if(2<arguments.length){var f=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,f),o.apply(u,T)}}return function(){return o.apply(u,arguments)}}function v(o,u,h){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:g,v.apply(null,arguments)}function A(o,u){var h=Array.prototype.slice.call(arguments,1);return function(){var f=h.slice();return f.push.apply(f,arguments),o.apply(this,f)}}function R(o,u){function h(){}h.prototype=u.prototype,o.aa=u.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(f,T,S){for(var O=Array(arguments.length-2),te=2;te<arguments.length;te++)O[te-2]=arguments[te];return u.prototype[T].apply(f,O)}}function D(o){let u=o.length;if(0<u){let h=Array(u);for(let f=0;f<u;f++)h[f]=o[f];return h}return[]}function k(o,u){for(let h=1;h<arguments.length;h++){let f=arguments[h];if(l(f)){let T=o.length||0,S=f.length||0;o.length=T+S;for(let O=0;O<S;O++)o[T+O]=f[O]}else o.push(f)}}class B{constructor(u,h){this.i=u,this.j=h,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function M(o){return/^[\s\xa0]*$/.test(o)}function $(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function G(o){return G[" "](o),o}G[" "]=function(){};var z=$().indexOf("Gecko")!=-1&&!($().toLowerCase().indexOf("webkit")!=-1&&$().indexOf("Edge")==-1)&&!($().indexOf("Trident")!=-1||$().indexOf("MSIE")!=-1)&&$().indexOf("Edge")==-1;function U(o,u,h){for(let f in o)u.call(h,o[f],f,o)}function w(o,u){for(let h in o)u.call(void 0,o[h],h,o)}function m(o){let u={};for(let h in o)u[h]=o[h];return u}let y="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(o,u){let h,f;for(let T=1;T<arguments.length;T++){f=arguments[T];for(h in f)o[h]=f[h];for(let S=0;S<y.length;S++)h=y[S],Object.prototype.hasOwnProperty.call(f,h)&&(o[h]=f[h])}}function E(o){var u=1;o=o.split(":");let h=[];for(;0<u&&o.length;)h.push(o.shift()),u--;return o.length&&h.push(o.join(":")),h}function b(o){c.setTimeout(()=>{throw o},0)}function _(){var o=An;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class ue{constructor(){this.h=this.g=null}add(u,h){let f=At.get();f.set(u,h),this.h?this.h.next=f:this.g=f,this.h=f}}var At=new B(()=>new Z,o=>o.reset());class Z{constructor(){this.next=this.g=this.h=null}set(u,h){this.h=u,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let be,St=!1,An=new ue,lr=()=>{let o=c.Promise.resolve(void 0);be=()=>{o.then(Qe)}};var Qe=()=>{for(var o;o=_();){try{o.h.call(o.g)}catch(h){b(h)}var u=At;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}St=!1};function Je(){this.s=this.s,this.C=this.C}Je.prototype.s=!1,Je.prototype.ma=function(){this.s||(this.s=!0,this.N())},Je.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ae(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}ae.prototype.h=function(){this.defaultPrevented=!0};var Ko=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};c.addEventListener("test",h,u),c.removeEventListener("test",h,u)}catch{}return o}();function hr(o,u){if(ae.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,f=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(z){e:{try{G(u.nodeName);var T=!0;break e}catch{}T=!1}T||(u=null)}}else h=="mouseover"?u=o.fromElement:h=="mouseout"&&(u=o.toElement);this.relatedTarget=u,f?(this.clientX=f.clientX!==void 0?f.clientX:f.pageX,this.clientY=f.clientY!==void 0?f.clientY:f.pageY,this.screenX=f.screenX||0,this.screenY=f.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:yg[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&hr.aa.h.call(this)}}R(hr,ae);var yg={2:"touch",3:"pen",4:"mouse"};hr.prototype.h=function(){hr.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var dr="closure_listenable_"+(1e6*Math.random()|0),_g=0;function vg(o,u,h,f,T){this.listener=o,this.proxy=null,this.src=u,this.type=h,this.capture=!!f,this.ha=T,this.key=++_g,this.da=this.fa=!1}function Pi(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Ci(o){this.src=o,this.g={},this.h=0}Ci.prototype.add=function(o,u,h,f,T){var S=o.toString();o=this.g[S],o||(o=this.g[S]=[],this.h++);var O=Jo(o,u,f,T);return-1<O?(u=o[O],h||(u.fa=!1)):(u=new vg(u,this.src,S,!!f,T),u.fa=h,o.push(u)),u};function Qo(o,u){var h=u.type;if(h in o.g){var f=o.g[h],T=Array.prototype.indexOf.call(f,u,void 0),S;(S=0<=T)&&Array.prototype.splice.call(f,T,1),S&&(Pi(u),o.g[h].length==0&&(delete o.g[h],o.h--))}}function Jo(o,u,h,f){for(var T=0;T<o.length;++T){var S=o[T];if(!S.da&&S.listener==u&&S.capture==!!h&&S.ha==f)return T}return-1}var Yo="closure_lm_"+(1e6*Math.random()|0),Xo={};function Kl(o,u,h,f,T){if(f&&f.once)return Jl(o,u,h,f,T);if(Array.isArray(u)){for(var S=0;S<u.length;S++)Kl(o,u[S],h,f,T);return null}return h=na(h),o&&o[dr]?o.K(u,h,d(f)?!!f.capture:!!f,T):Ql(o,u,h,!1,f,T)}function Ql(o,u,h,f,T,S){if(!u)throw Error("Invalid event type");var O=d(T)?!!T.capture:!!T,te=ea(o);if(te||(o[Yo]=te=new Ci(o)),h=te.add(u,h,f,O,S),h.proxy)return h;if(f=wg(),h.proxy=f,f.src=o,f.listener=h,o.addEventListener)Ko||(T=O),T===void 0&&(T=!1),o.addEventListener(u.toString(),f,T);else if(o.attachEvent)o.attachEvent(Xl(u.toString()),f);else if(o.addListener&&o.removeListener)o.addListener(f);else throw Error("addEventListener and attachEvent are unavailable.");return h}function wg(){function o(h){return u.call(o.src,o.listener,h)}let u=Ig;return o}function Jl(o,u,h,f,T){if(Array.isArray(u)){for(var S=0;S<u.length;S++)Jl(o,u[S],h,f,T);return null}return h=na(h),o&&o[dr]?o.L(u,h,d(f)?!!f.capture:!!f,T):Ql(o,u,h,!0,f,T)}function Yl(o,u,h,f,T){if(Array.isArray(u))for(var S=0;S<u.length;S++)Yl(o,u[S],h,f,T);else f=d(f)?!!f.capture:!!f,h=na(h),o&&o[dr]?(o=o.i,u=String(u).toString(),u in o.g&&(S=o.g[u],h=Jo(S,h,f,T),-1<h&&(Pi(S[h]),Array.prototype.splice.call(S,h,1),S.length==0&&(delete o.g[u],o.h--)))):o&&(o=ea(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Jo(u,h,f,T)),(h=-1<o?u[o]:null)&&Zo(h))}function Zo(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[dr])Qo(u.i,o);else{var h=o.type,f=o.proxy;u.removeEventListener?u.removeEventListener(h,f,o.capture):u.detachEvent?u.detachEvent(Xl(h),f):u.addListener&&u.removeListener&&u.removeListener(f),(h=ea(u))?(Qo(h,o),h.h==0&&(h.src=null,u[Yo]=null)):Pi(o)}}}function Xl(o){return o in Xo?Xo[o]:Xo[o]="on"+o}function Ig(o,u){if(o.da)o=!0;else{u=new hr(u,this);var h=o.listener,f=o.ha||o.src;o.fa&&Zo(o),o=h.call(f,u)}return o}function ea(o){return o=o[Yo],o instanceof Ci?o:null}var ta="__closure_events_fn_"+(1e9*Math.random()>>>0);function na(o){return typeof o=="function"?o:(o[ta]||(o[ta]=function(u){return o.handleEvent(u)}),o[ta])}function Ae(){Je.call(this),this.i=new Ci(this),this.M=this,this.F=null}R(Ae,Je),Ae.prototype[dr]=!0,Ae.prototype.removeEventListener=function(o,u,h,f){Yl(this,o,u,h,f)};function De(o,u){var h,f=o.F;if(f)for(h=[];f;f=f.F)h.push(f);if(o=o.M,f=u.type||u,typeof u=="string")u=new ae(u,o);else if(u instanceof ae)u.target=u.target||o;else{var T=u;u=new ae(f,o),I(u,T)}if(T=!0,h)for(var S=h.length-1;0<=S;S--){var O=u.g=h[S];T=ki(O,f,!0,u)&&T}if(O=u.g=o,T=ki(O,f,!0,u)&&T,T=ki(O,f,!1,u)&&T,h)for(S=0;S<h.length;S++)O=u.g=h[S],T=ki(O,f,!1,u)&&T}Ae.prototype.N=function(){if(Ae.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var h=o.g[u],f=0;f<h.length;f++)Pi(h[f]);delete o.g[u],o.h--}}this.F=null},Ae.prototype.K=function(o,u,h,f){return this.i.add(String(o),u,!1,h,f)},Ae.prototype.L=function(o,u,h,f){return this.i.add(String(o),u,!0,h,f)};function ki(o,u,h,f){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var T=!0,S=0;S<u.length;++S){var O=u[S];if(O&&!O.da&&O.capture==h){var te=O.listener,Ee=O.ha||O.src;O.fa&&Qo(o.i,O),T=te.call(Ee,f)!==!1&&T}}return T&&!f.defaultPrevented}function Zl(o,u,h){if(typeof o=="function")h&&(o=v(o,h));else if(o&&typeof o.handleEvent=="function")o=v(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function eh(o){o.g=Zl(()=>{o.g=null,o.i&&(o.i=!1,eh(o))},o.l);let u=o.h;o.h=null,o.m.apply(null,u)}class Eg extends Je{constructor(u,h){super(),this.m=u,this.l=h,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:eh(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function fr(o){Je.call(this),this.h=o,this.g={}}R(fr,Je);var th=[];function nh(o){U(o.g,function(u,h){this.g.hasOwnProperty(h)&&Zo(u)},o),o.g={}}fr.prototype.N=function(){fr.aa.N.call(this),nh(this)},fr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ra=c.JSON.stringify,Tg=c.JSON.parse,bg=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function ia(){}ia.prototype.h=null;function rh(o){return o.h||(o.h=o.i())}function ih(){}var pr={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function sa(){ae.call(this,"d")}R(sa,ae);function oa(){ae.call(this,"c")}R(oa,ae);var Qt={},sh=null;function Di(){return sh=sh||new Ae}Qt.La="serverreachability";function oh(o){ae.call(this,Qt.La,o)}R(oh,ae);function mr(o){let u=Di();De(u,new oh(u))}Qt.STAT_EVENT="statevent";function ah(o,u){ae.call(this,Qt.STAT_EVENT,o),this.stat=u}R(ah,ae);function Ne(o){let u=Di();De(u,new ah(u,o))}Qt.Ma="timingevent";function ch(o,u){ae.call(this,Qt.Ma,o),this.size=u}R(ch,ae);function gr(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function yr(){this.g=!0}yr.prototype.xa=function(){this.g=!1};function Ag(o,u,h,f,T,S){o.info(function(){if(o.g)if(S)for(var O="",te=S.split("&"),Ee=0;Ee<te.length;Ee++){var X=te[Ee].split("=");if(1<X.length){var Se=X[0];X=X[1];var Re=Se.split("_");O=2<=Re.length&&Re[1]=="type"?O+(Se+"="+X+"&"):O+(Se+"=redacted&")}}else O=null;else O=S;return"XMLHTTP REQ ("+f+") [attempt "+T+"]: "+u+`
`+h+`
`+O})}function Sg(o,u,h,f,T,S,O){o.info(function(){return"XMLHTTP RESP ("+f+") [ attempt "+T+"]: "+u+`
`+h+`
`+S+" "+O})}function Sn(o,u,h,f){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+Pg(o,h)+(f?" "+f:"")})}function Rg(o,u){o.info(function(){return"TIMEOUT: "+u})}yr.prototype.info=function(){};function Pg(o,u){if(!o.g)return u;if(!u)return null;try{var h=JSON.parse(u);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var f=h[o];if(!(2>f.length)){var T=f[1];if(Array.isArray(T)&&!(1>T.length)){var S=T[0];if(S!="noop"&&S!="stop"&&S!="close")for(var O=1;O<T.length;O++)T[O]=""}}}}return ra(h)}catch{return u}}var Ni={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},uh={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},aa;function Oi(){}R(Oi,ia),Oi.prototype.g=function(){return new XMLHttpRequest},Oi.prototype.i=function(){return{}},aa=new Oi;function Rt(o,u,h,f){this.j=o,this.i=u,this.l=h,this.R=f||1,this.U=new fr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new lh}function lh(){this.i=null,this.g="",this.h=!1}var hh={},ca={};function ua(o,u,h){o.L=1,o.v=Mi(ut(u)),o.m=h,o.P=!0,dh(o,null)}function dh(o,u){o.F=Date.now(),xi(o),o.A=ut(o.v);var h=o.A,f=o.R;Array.isArray(f)||(f=[String(f)]),Sh(h.i,"t",f),o.C=0,h=o.j.J,o.h=new lh,o.g=zh(o.j,h?u:null,!o.m),0<o.O&&(o.M=new Eg(v(o.Y,o,o.g),o.O)),u=o.U,h=o.g,f=o.ca;var T="readystatechange";Array.isArray(T)||(T&&(th[0]=T.toString()),T=th);for(var S=0;S<T.length;S++){var O=Kl(h,T[S],f||u.handleEvent,!1,u.h||u);if(!O)break;u.g[O.key]=O}u=o.H?m(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),mr(),Ag(o.i,o.u,o.A,o.l,o.R,o.m)}Rt.prototype.ca=function(o){o=o.target;let u=this.M;u&&lt(o)==3?u.j():this.Y(o)},Rt.prototype.Y=function(o){try{if(o==this.g)e:{let Re=lt(this.g);var u=this.g.Ba();let Cn=this.g.Z();if(!(3>Re)&&(Re!=3||this.g&&(this.h.h||this.g.oa()||Oh(this.g)))){this.J||Re!=4||u==7||(u==8||0>=Cn?mr(3):mr(2)),la(this);var h=this.g.Z();this.X=h;t:if(fh(this)){var f=Oh(this.g);o="";var T=f.length,S=lt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Jt(this),_r(this);var O="";break t}this.h.i=new c.TextDecoder}for(u=0;u<T;u++)this.h.h=!0,o+=this.h.i.decode(f[u],{stream:!(S&&u==T-1)});f.length=0,this.h.g+=o,this.C=0,O=this.h.g}else O=this.g.oa();if(this.o=h==200,Sg(this.i,this.u,this.A,this.l,this.R,Re,h),this.o){if(this.T&&!this.K){t:{if(this.g){var te,Ee=this.g;if((te=Ee.g?Ee.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!M(te)){var X=te;break t}}X=null}if(h=X)Sn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ha(this,h);else{this.o=!1,this.s=3,Ne(12),Jt(this),_r(this);break e}}if(this.P){h=!0;let je;for(;!this.J&&this.C<O.length;)if(je=Cg(this,O),je==ca){Re==4&&(this.s=4,Ne(14),h=!1),Sn(this.i,this.l,null,"[Incomplete Response]");break}else if(je==hh){this.s=4,Ne(15),Sn(this.i,this.l,O,"[Invalid Chunk]"),h=!1;break}else Sn(this.i,this.l,je,null),ha(this,je);if(fh(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Re!=4||O.length!=0||this.h.h||(this.s=1,Ne(16),h=!1),this.o=this.o&&h,!h)Sn(this.i,this.l,O,"[Invalid Chunked Response]"),Jt(this),_r(this);else if(0<O.length&&!this.W){this.W=!0;var Se=this.j;Se.g==this&&Se.ba&&!Se.M&&(Se.j.info("Great, no buffering proxy detected. Bytes received: "+O.length),ya(Se),Se.M=!0,Ne(11))}}else Sn(this.i,this.l,O,null),ha(this,O);Re==4&&Jt(this),this.o&&!this.J&&(Re==4?Bh(this.j,this):(this.o=!1,xi(this)))}else Hg(this.g),h==400&&0<O.indexOf("Unknown SID")?(this.s=3,Ne(12)):(this.s=0,Ne(13)),Jt(this),_r(this)}}}catch{}finally{}};function fh(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Cg(o,u){var h=o.C,f=u.indexOf(`
`,h);return f==-1?ca:(h=Number(u.substring(h,f)),isNaN(h)?hh:(f+=1,f+h>u.length?ca:(u=u.slice(f,f+h),o.C=f+h,u)))}Rt.prototype.cancel=function(){this.J=!0,Jt(this)};function xi(o){o.S=Date.now()+o.I,ph(o,o.I)}function ph(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=gr(v(o.ba,o),u)}function la(o){o.B&&(c.clearTimeout(o.B),o.B=null)}Rt.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(Rg(this.i,this.A),this.L!=2&&(mr(),Ne(17)),Jt(this),this.s=2,_r(this)):ph(this,this.S-o)};function _r(o){o.j.G==0||o.J||Bh(o.j,o)}function Jt(o){la(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,nh(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function ha(o,u){try{var h=o.j;if(h.G!=0&&(h.g==o||da(h.h,o))){if(!o.K&&da(h.h,o)&&h.G==3){try{var f=h.Da.g.parse(u)}catch{f=null}if(Array.isArray(f)&&f.length==3){var T=f;if(T[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)ji(h),Bi(h);else break e;ga(h),Ne(18)}}else h.za=T[1],0<h.za-h.T&&37500>T[2]&&h.F&&h.v==0&&!h.C&&(h.C=gr(v(h.Za,h),6e3));if(1>=yh(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Xt(h,11)}else if((o.K||h.g==o)&&ji(h),!M(u))for(T=h.Da.g.parse(u),u=0;u<T.length;u++){let X=T[u];if(h.T=X[0],X=X[1],h.G==2)if(X[0]=="c"){h.K=X[1],h.ia=X[2];let Se=X[3];Se!=null&&(h.la=Se,h.j.info("VER="+h.la));let Re=X[4];Re!=null&&(h.Aa=Re,h.j.info("SVER="+h.Aa));let Cn=X[5];Cn!=null&&typeof Cn=="number"&&0<Cn&&(f=1.5*Cn,h.L=f,h.j.info("backChannelRequestTimeoutMs_="+f)),f=h;let je=o.g;if(je){let zi=je.g?je.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(zi){var S=f.h;S.g||zi.indexOf("spdy")==-1&&zi.indexOf("quic")==-1&&zi.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(fa(S,S.h),S.h=null))}if(f.D){let _a=je.g?je.g.getResponseHeader("X-HTTP-Session-Id"):null;_a&&(f.ya=_a,ne(f.I,f.D,_a))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),f=h;var O=o;if(f.qa=qh(f,f.J?f.ia:null,f.W),O.K){_h(f.h,O);var te=O,Ee=f.L;Ee&&(te.I=Ee),te.B&&(la(te),xi(te)),f.g=O}else Fh(f);0<h.i.length&&$i(h)}else X[0]!="stop"&&X[0]!="close"||Xt(h,7);else h.G==3&&(X[0]=="stop"||X[0]=="close"?X[0]=="stop"?Xt(h,7):ma(h):X[0]!="noop"&&h.l&&h.l.ta(X),h.v=0)}}mr(4)}catch{}}var kg=class{constructor(o,u){this.g=o,this.map=u}};function mh(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function gh(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function yh(o){return o.h?1:o.g?o.g.size:0}function da(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function fa(o,u){o.g?o.g.add(u):o.h=u}function _h(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}mh.prototype.cancel=function(){if(this.i=vh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function vh(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(let h of o.g.values())u=u.concat(h.D);return u}return D(o.i)}function Dg(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var u=[],h=o.length,f=0;f<h;f++)u.push(o[f]);return u}u=[],h=0;for(f in o)u[h++]=o[f];return u}function Ng(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var u=[];o=o.length;for(var h=0;h<o;h++)u.push(h);return u}u=[],h=0;for(let f in o)u[h++]=f;return u}}}function wh(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var h=Ng(o),f=Dg(o),T=f.length,S=0;S<T;S++)u.call(void 0,f[S],h&&h[S],o)}var Ih=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Og(o,u){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var f=o[h].indexOf("="),T=null;if(0<=f){var S=o[h].substring(0,f);T=o[h].substring(f+1)}else S=o[h];u(S,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function Yt(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Yt){this.h=o.h,Vi(this,o.j),this.o=o.o,this.g=o.g,Li(this,o.s),this.l=o.l;var u=o.i,h=new Ir;h.i=u.i,u.g&&(h.g=new Map(u.g),h.h=u.h),Eh(this,h),this.m=o.m}else o&&(u=String(o).match(Ih))?(this.h=!1,Vi(this,u[1]||"",!0),this.o=vr(u[2]||""),this.g=vr(u[3]||"",!0),Li(this,u[4]),this.l=vr(u[5]||"",!0),Eh(this,u[6]||"",!0),this.m=vr(u[7]||"")):(this.h=!1,this.i=new Ir(null,this.h))}Yt.prototype.toString=function(){var o=[],u=this.j;u&&o.push(wr(u,Th,!0),":");var h=this.g;return(h||u=="file")&&(o.push("//"),(u=this.o)&&o.push(wr(u,Th,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(wr(h,h.charAt(0)=="/"?Lg:Vg,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",wr(h,Fg)),o.join("")};function ut(o){return new Yt(o)}function Vi(o,u,h){o.j=h?vr(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Li(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Eh(o,u,h){u instanceof Ir?(o.i=u,Ug(o.i,o.h)):(h||(u=wr(u,Mg)),o.i=new Ir(u,o.h))}function ne(o,u,h){o.i.set(u,h)}function Mi(o){return ne(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function vr(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function wr(o,u,h){return typeof o=="string"?(o=encodeURI(o).replace(u,xg),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function xg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Th=/[#\/\?@]/g,Vg=/[#\?:]/g,Lg=/[#\?]/g,Mg=/[#\?@]/g,Fg=/#/g;function Ir(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function Pt(o){o.g||(o.g=new Map,o.h=0,o.i&&Og(o.i,function(u,h){o.add(decodeURIComponent(u.replace(/\+/g," ")),h)}))}n=Ir.prototype,n.add=function(o,u){Pt(this),this.i=null,o=Rn(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(u),this.h+=1,this};function bh(o,u){Pt(o),u=Rn(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function Ah(o,u){return Pt(o),u=Rn(o,u),o.g.has(u)}n.forEach=function(o,u){Pt(this),this.g.forEach(function(h,f){h.forEach(function(T){o.call(u,T,f,this)},this)},this)},n.na=function(){Pt(this);let o=Array.from(this.g.values()),u=Array.from(this.g.keys()),h=[];for(let f=0;f<u.length;f++){let T=o[f];for(let S=0;S<T.length;S++)h.push(u[f])}return h},n.V=function(o){Pt(this);let u=[];if(typeof o=="string")Ah(this,o)&&(u=u.concat(this.g.get(Rn(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)u=u.concat(o[h])}return u},n.set=function(o,u){return Pt(this),this.i=null,o=Rn(this,o),Ah(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function Sh(o,u,h){bh(o,u),0<h.length&&(o.i=null,o.g.set(Rn(o,u),D(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],u=Array.from(this.g.keys());for(var h=0;h<u.length;h++){var f=u[h];let S=encodeURIComponent(String(f)),O=this.V(f);for(f=0;f<O.length;f++){var T=S;O[f]!==""&&(T+="="+encodeURIComponent(String(O[f]))),o.push(T)}}return this.i=o.join("&")};function Rn(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function Ug(o,u){u&&!o.j&&(Pt(o),o.i=null,o.g.forEach(function(h,f){var T=f.toLowerCase();f!=T&&(bh(this,f),Sh(this,T,h))},o)),o.j=u}function Bg(o,u){let h=new yr;if(c.Image){let f=new Image;f.onload=A(Ct,h,"TestLoadImage: loaded",!0,u,f),f.onerror=A(Ct,h,"TestLoadImage: error",!1,u,f),f.onabort=A(Ct,h,"TestLoadImage: abort",!1,u,f),f.ontimeout=A(Ct,h,"TestLoadImage: timeout",!1,u,f),c.setTimeout(function(){f.ontimeout&&f.ontimeout()},1e4),f.src=o}else u(!1)}function $g(o,u){let h=new yr,f=new AbortController,T=setTimeout(()=>{f.abort(),Ct(h,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:f.signal}).then(S=>{clearTimeout(T),S.ok?Ct(h,"TestPingServer: ok",!0,u):Ct(h,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(T),Ct(h,"TestPingServer: error",!1,u)})}function Ct(o,u,h,f,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),f(h)}catch{}}function jg(){this.g=new bg}function qg(o,u,h){let f=h||"";try{wh(o,function(T,S){let O=T;d(T)&&(O=ra(T)),u.push(f+S+"="+encodeURIComponent(O))})}catch(T){throw u.push(f+"type="+encodeURIComponent("_badmap")),T}}function Er(o){this.l=o.Ub||null,this.j=o.eb||!1}R(Er,ia),Er.prototype.g=function(){return new Fi(this.l,this.j)},Er.prototype.i=function(o){return function(){return o}}({});function Fi(o,u){Ae.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(Fi,Ae),n=Fi.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,br(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Tr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,br(this)),this.g&&(this.readyState=3,br(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Rh(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Rh(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Tr(this):br(this),this.readyState==3&&Rh(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Tr(this))},n.Qa=function(o){this.g&&(this.response=o,Tr(this))},n.ga=function(){this.g&&Tr(this)};function Tr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,br(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],u=this.h.entries();for(var h=u.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=u.next();return o.join(`\r
`)};function br(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Fi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Ph(o){let u="";return U(o,function(h,f){u+=f,u+=":",u+=h,u+=`\r
`}),u}function pa(o,u,h){e:{for(f in h){var f=!1;break e}f=!0}f||(h=Ph(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):ne(o,u,h))}function se(o){Ae.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(se,Ae);var zg=/^https?$/i,Gg=["POST","PUT"];n=se.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,h,f){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():aa.g(),this.v=this.o?rh(this.o):rh(aa),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(S){Ch(this,S);return}if(o=h||"",h=new Map(this.headers),f)if(Object.getPrototypeOf(f)===Object.prototype)for(var T in f)h.set(T,f[T]);else if(typeof f.keys=="function"&&typeof f.get=="function")for(let S of f.keys())h.set(S,f.get(S));else throw Error("Unknown input type for opt_headers: "+String(f));f=Array.from(h.keys()).find(S=>S.toLowerCase()=="content-type"),T=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Gg,u,void 0))||f||T||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[S,O]of h)this.g.setRequestHeader(S,O);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Nh(this),this.u=!0,this.g.send(o),this.u=!1}catch(S){Ch(this,S)}};function Ch(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,kh(o),Ui(o)}function kh(o){o.A||(o.A=!0,De(o,"complete"),De(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,De(this,"complete"),De(this,"abort"),Ui(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ui(this,!0)),se.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Dh(this):this.bb())},n.bb=function(){Dh(this)};function Dh(o){if(o.h&&typeof a<"u"&&(!o.v[1]||lt(o)!=4||o.Z()!=2)){if(o.u&&lt(o)==4)Zl(o.Ea,0,o);else if(De(o,"readystatechange"),lt(o)==4){o.h=!1;try{let O=o.Z();e:switch(O){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var h;if(!(h=u)){var f;if(f=O===0){var T=String(o.D).match(Ih)[1]||null;!T&&c.self&&c.self.location&&(T=c.self.location.protocol.slice(0,-1)),f=!zg.test(T?T.toLowerCase():"")}h=f}if(h)De(o,"complete"),De(o,"success");else{o.m=6;try{var S=2<lt(o)?o.g.statusText:""}catch{S=""}o.l=S+" ["+o.Z()+"]",kh(o)}}finally{Ui(o)}}}}function Ui(o,u){if(o.g){Nh(o);let h=o.g,f=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||De(o,"ready");try{h.onreadystatechange=f}catch{}}}function Nh(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function lt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<lt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),Tg(u)}};function Oh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Hg(o){let u={};o=(o.g&&2<=lt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let f=0;f<o.length;f++){if(M(o[f]))continue;var h=E(o[f]);let T=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let S=u[T]||[];u[T]=S,S.push(h)}w(u,function(f){return f.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ar(o,u,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||u}function xh(o){this.Aa=0,this.i=[],this.j=new yr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ar("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ar("baseRetryDelayMs",5e3,o),this.cb=Ar("retryDelaySeedMs",1e4,o),this.Wa=Ar("forwardChannelMaxRetries",2,o),this.wa=Ar("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new mh(o&&o.concurrentRequestLimit),this.Da=new jg,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=xh.prototype,n.la=8,n.G=1,n.connect=function(o,u,h,f){Ne(0),this.W=o,this.H=u||{},h&&f!==void 0&&(this.H.OSID=h,this.H.OAID=f),this.F=this.X,this.I=qh(this,null,this.W),$i(this)};function ma(o){if(Vh(o),o.G==3){var u=o.U++,h=ut(o.I);if(ne(h,"SID",o.K),ne(h,"RID",u),ne(h,"TYPE","terminate"),Sr(o,h),u=new Rt(o,o.j,u),u.L=2,u.v=Mi(ut(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=u.v,h=!0),h||(u.g=zh(u.j,null),u.g.ea(u.v)),u.F=Date.now(),xi(u)}jh(o)}function Bi(o){o.g&&(ya(o),o.g.cancel(),o.g=null)}function Vh(o){Bi(o),o.u&&(c.clearTimeout(o.u),o.u=null),ji(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function $i(o){if(!gh(o.h)&&!o.s){o.s=!0;var u=o.Ga;be||lr(),St||(be(),St=!0),An.add(u,o),o.B=0}}function Wg(o,u){return yh(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=gr(v(o.Ga,o,u),$h(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let T=new Rt(this,this.j,o),S=this.o;if(this.S&&(S?(S=m(S),I(S,this.S)):S=this.S),this.m!==null||this.O||(T.H=S,S=null),this.P)e:{for(var u=0,h=0;h<this.i.length;h++){t:{var f=this.i[h];if("__data__"in f.map&&(f=f.map.__data__,typeof f=="string")){f=f.length;break t}f=void 0}if(f===void 0)break;if(u+=f,4096<u){u=h;break e}if(u===4096||h===this.i.length-1){u=h+1;break e}}u=1e3}else u=1e3;u=Mh(this,T,u),h=ut(this.I),ne(h,"RID",o),ne(h,"CVER",22),this.D&&ne(h,"X-HTTP-Session-Id",this.D),Sr(this,h),S&&(this.O?u="headers="+encodeURIComponent(String(Ph(S)))+"&"+u:this.m&&pa(h,this.m,S)),fa(this.h,T),this.Ua&&ne(h,"TYPE","init"),this.P?(ne(h,"$req",u),ne(h,"SID","null"),T.T=!0,ua(T,h,null)):ua(T,h,u),this.G=2}}else this.G==3&&(o?Lh(this,o):this.i.length==0||gh(this.h)||Lh(this))};function Lh(o,u){var h;u?h=u.l:h=o.U++;let f=ut(o.I);ne(f,"SID",o.K),ne(f,"RID",h),ne(f,"AID",o.T),Sr(o,f),o.m&&o.o&&pa(f,o.m,o.o),h=new Rt(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),u&&(o.i=u.D.concat(o.i)),u=Mh(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),fa(o.h,h),ua(h,f,u)}function Sr(o,u){o.H&&U(o.H,function(h,f){ne(u,f,h)}),o.l&&wh({},function(h,f){ne(u,f,h)})}function Mh(o,u,h){h=Math.min(o.i.length,h);var f=o.l?v(o.l.Na,o.l,o):null;e:{var T=o.i;let S=-1;for(;;){let O=["count="+h];S==-1?0<h?(S=T[0].g,O.push("ofs="+S)):S=0:O.push("ofs="+S);let te=!0;for(let Ee=0;Ee<h;Ee++){let X=T[Ee].g,Se=T[Ee].map;if(X-=S,0>X)S=Math.max(0,T[Ee].g-100),te=!1;else try{qg(Se,O,"req"+X+"_")}catch{f&&f(Se)}}if(te){f=O.join("&");break e}}}return o=o.i.splice(0,h),u.D=o,f}function Fh(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;be||lr(),St||(be(),St=!0),An.add(u,o),o.v=0}}function ga(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=gr(v(o.Fa,o),$h(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Uh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=gr(v(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ne(10),Bi(this),Uh(this))};function ya(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Uh(o){o.g=new Rt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=ut(o.qa);ne(u,"RID","rpc"),ne(u,"SID",o.K),ne(u,"AID",o.T),ne(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&ne(u,"TO",o.ja),ne(u,"TYPE","xmlhttp"),Sr(o,u),o.m&&o.o&&pa(u,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=Mi(ut(u)),h.m=null,h.P=!0,dh(h,o)}n.Za=function(){this.C!=null&&(this.C=null,Bi(this),ga(this),Ne(19))};function ji(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Bh(o,u){var h=null;if(o.g==u){ji(o),ya(o),o.g=null;var f=2}else if(da(o.h,u))h=u.D,_h(o.h,u),f=1;else return;if(o.G!=0){if(u.o)if(f==1){h=u.m?u.m.length:0,u=Date.now()-u.F;var T=o.B;f=Di(),De(f,new ch(f,h)),$i(o)}else Fh(o);else if(T=u.s,T==3||T==0&&0<u.X||!(f==1&&Wg(o,u)||f==2&&ga(o)))switch(h&&0<h.length&&(u=o.h,u.i=u.i.concat(h)),T){case 1:Xt(o,5);break;case 4:Xt(o,10);break;case 3:Xt(o,6);break;default:Xt(o,2)}}}function $h(o,u){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*u}function Xt(o,u){if(o.j.info("Error code "+u),u==2){var h=v(o.fb,o),f=o.Xa;let T=!f;f=new Yt(f||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Vi(f,"https"),Mi(f),T?Bg(f.toString(),h):$g(f.toString(),h)}else Ne(2);o.G=0,o.l&&o.l.sa(u),jh(o),Vh(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Ne(2)):(this.j.info("Failed to ping google.com"),Ne(1))};function jh(o){if(o.G=0,o.ka=[],o.l){let u=vh(o.h);(u.length!=0||o.i.length!=0)&&(k(o.ka,u),k(o.ka,o.i),o.h.i.length=0,D(o.i),o.i.length=0),o.l.ra()}}function qh(o,u,h){var f=h instanceof Yt?ut(h):new Yt(h);if(f.g!="")u&&(f.g=u+"."+f.g),Li(f,f.s);else{var T=c.location;f=T.protocol,u=u?u+"."+T.hostname:T.hostname,T=+T.port;var S=new Yt(null);f&&Vi(S,f),u&&(S.g=u),T&&Li(S,T),h&&(S.l=h),f=S}return h=o.D,u=o.ya,h&&u&&ne(f,h,u),ne(f,"VER",o.la),Sr(o,f),f}function zh(o,u,h){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new se(new Er({eb:h})):new se(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Gh(){}n=Gh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function qi(){}qi.prototype.g=function(o,u){return new xe(o,u)};function xe(o,u){Ae.call(this),this.g=new xh(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!M(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!M(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new Pn(this)}R(xe,Ae),xe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},xe.prototype.close=function(){ma(this.g)},xe.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=ra(o),o=h);u.i.push(new kg(u.Ya++,o)),u.G==3&&$i(u)},xe.prototype.N=function(){this.g.l=null,delete this.j,ma(this.g),delete this.g,xe.aa.N.call(this)};function Hh(o){sa.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(let h in u){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}R(Hh,sa);function Wh(){oa.call(this),this.status=1}R(Wh,oa);function Pn(o){this.g=o}R(Pn,Gh),Pn.prototype.ua=function(){De(this.g,"a")},Pn.prototype.ta=function(o){De(this.g,new Hh(o))},Pn.prototype.sa=function(o){De(this.g,new Wh)},Pn.prototype.ra=function(){De(this.g,"b")},qi.prototype.createWebChannel=qi.prototype.g,xe.prototype.send=xe.prototype.o,xe.prototype.open=xe.prototype.m,xe.prototype.close=xe.prototype.close,Sc=gt.createWebChannelTransport=function(){return new qi},Ac=gt.getStatEventTarget=function(){return Di()},bc=gt.Event=Qt,Vs=gt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Ni.NO_ERROR=0,Ni.TIMEOUT=8,Ni.HTTP_ERROR=6,Kr=gt.ErrorCode=Ni,uh.COMPLETE="complete",Tc=gt.EventType=uh,ih.EventType=pr,pr.OPEN="a",pr.CLOSE="b",pr.ERROR="c",pr.MESSAGE="d",Ae.prototype.listen=Ae.prototype.K,Vn=gt.WebChannel=ih,iw=gt.FetchXmlHttpFactory=Er,se.prototype.listenOnce=se.prototype.L,se.prototype.getLastError=se.prototype.Ka,se.prototype.getLastErrorCode=se.prototype.Ba,se.prototype.getStatus=se.prototype.Z,se.prototype.getResponseJson=se.prototype.Oa,se.prototype.getResponseText=se.prototype.oa,se.prototype.send=se.prototype.ea,se.prototype.setWithCredentials=se.prototype.Ha,Ec=gt.XhrIo=se}).apply(typeof xs<"u"?xs:typeof self<"u"?self:typeof window<"u"?window:{});var Sf="@firebase/firestore",Rf="4.8.0";var we=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};we.UNAUTHENTICATED=new we(null),we.GOOGLE_CREDENTIALS=new we("google-credentials-uid"),we.FIRST_PARTY=new we("first-party-uid"),we.MOCK_USER=new we("mock-user");var rr="11.10.0";var mn=new Dt("@firebase/firestore");function Ln(){return mn.logLevel}function L(n,...e){if(mn.logLevel<=Q.DEBUG){let t=e.map(fl);mn.debug(`Firestore (${rr}): ${n}`,...t)}}function _t(n,...e){if(mn.logLevel<=Q.ERROR){let t=e.map(fl);mn.error(`Firestore (${rr}): ${n}`,...t)}}function jt(n,...e){if(mn.logLevel<=Q.WARN){let t=e.map(fl);mn.warn(`Firestore (${rr}): ${n}`,...t)}}function fl(n){if(typeof n=="string")return n;try{return function(t){return JSON.stringify(t)}(n)}catch{return n}}function q(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,vp(n,r,t)}function vp(n,e,t){let r=`FIRESTORE (${rr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw _t(r),new Error(r)}function ee(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||vp(e,i,r)}function H(n,e){return n}var P={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},V=class extends Ve{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var nt=class{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}};var js=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Dc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(we.UNAUTHENTICATED))}shutdown(){}},Nc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}},Oc=class{constructor(e){this.t=e,this.currentUser=we.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ee(this.o===void 0,42304);let r=this.i,i=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve(),s=new nt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new nt,e.enqueueRetryable(()=>i(this.currentUser))};let a=()=>{let l=s;e.enqueueRetryable(async()=>{await l.promise,await i(this.currentUser)})},c=l=>{L("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(l=>c(l)),setTimeout(()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(L("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new nt)}},0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(L("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ee(typeof r.accessToken=="string",31837,{l:r}),new js(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ee(e===null||typeof e=="string",2055,{h:e}),new we(e)}},xc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=we.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Vc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new xc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(we.FIRST_PARTY))}shutdown(){}invalidateToken(){}},qs=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Lc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Le(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ee(this.o===void 0,3512);let r=s=>{s.error!=null&&L("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,L("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};let i=s=>{L("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):L("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new qs(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ee(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new qs(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function sw(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function wp(){return new TextEncoder}var ei=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=sw(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function K(n,e){return n<e?-1:n>e?1:0}function Mc(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return K(r,i);{let s=wp(),a=ow(s.encode(Pf(n,t)),s.encode(Pf(e,t)));return a!==0?a:K(r,i)}}t+=r>65535?2:1}return K(n.length,e.length)}function Pf(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function ow(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return K(n[t],e[t]);return K(n.length,e.length)}function qn(n,e,t){return n.length===e.length&&n.every((r,i)=>t(r,e[i]))}var Cf="__name__",zs=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&q(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&q(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return K(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):Mc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return mt.fromString(e.substring(4,e.length-2))}},ie=class n extends zs{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new V(P.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(i=>i.length>0))}return new n(t)}static emptyPath(){return new n([])}},aw=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Me=class n extends zs{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return aw.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Cf}static keyField(){return new n([Cf])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new V(P.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new V(P.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new V(P.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new V(P.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var j=class n{constructor(e){this.path=e}static fromPath(e){return new n(ie.fromString(e))}static fromName(e){return new n(ie.fromString(e).popFirst(5))}static empty(){return new n(ie.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ie.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ie.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ie(e.slice()))}};function Ip(n,e,t){if(!t)throw new V(P.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function cw(n,e,t,r){if(e===!0&&r===!0)throw new V(P.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function kf(n){if(!j.isDocumentKey(n))throw new V(P.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Df(n){if(j.isDocumentKey(n))throw new V(P.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Ep(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function bo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":q(12329,{type:typeof n})}function yt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new V(P.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=bo(n);throw new V(P.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function uw(n,e){if(e<=0)throw new V(P.INVALID_ARGUMENT,`Function ${n}() requires a positive number, but it was: ${e}.`)}function fe(n,e){let t={typeString:n};return e&&(t.value=e),t}function pi(n,e){if(!Ep(n))throw new V(P.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new V(P.INVALID_ARGUMENT,t);return!0}var Nf=-62135596800,Of=1e6,pe=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Of);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new V(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new V(P.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Nf)throw new V(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new V(P.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Of}_compareTo(e){return this.seconds===e.seconds?K(this.nanoseconds,e.nanoseconds):K(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(pi(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Nf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};pe._jsonSchemaVersion="firestore/timestamp/1.0",pe._jsonSchema={type:fe("string",pe._jsonSchemaVersion),seconds:fe("number"),nanoseconds:fe("number")};var W=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new pe(0,0))}static max(){return new n(new pe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var ti=-1,Fc=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};Fc.UNKNOWN_ID=-1;function lw(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=W.fromTimestamp(r===1e9?new pe(t+1,0):new pe(t,r));return new gn(i,j.empty(),e)}function hw(n){return new gn(n.readTime,n.key,ti)}var gn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(W.min(),j.empty(),ti)}static max(){return new n(W.max(),j.empty(),ti)}};function dw(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=j.comparator(n.documentKey,e.documentKey),t!==0?t:K(n.largestBatchId,e.largestBatchId))}var fw="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Uc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}};async function ir(n){if(n.code!==P.FAILED_PRECONDITION||n.message!==fw)throw n;L("LocalStore","Unexpectedly lost primary lease")}var C=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&q(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):n.reject(t)}static resolve(e){return new n((t,r)=>{t(e)})}static reject(e){return new n((t,r)=>{r(e)})}static waitFor(e){return new n((t,r)=>{let i=0,s=0,a=!1;e.forEach(c=>{++i,c.next(()=>{++s,a&&s===i&&t()},l=>r(l))}),a=!0,s===i&&t()})}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next(i=>i?n.resolve(i):r());return t}static forEach(e,t){let r=[];return e.forEach((i,s)=>{r.push(t.call(this,i,s))}),this.waitFor(r)}static mapArray(e,t){return new n((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let l=0;l<s;l++){let d=l;t(e[d]).next(p=>{a[d]=p,++c,c===s&&r(a)},p=>i(p))}})}static doWhile(e,t){return new n((r,i)=>{let s=()=>{e()===!0?t().next(()=>{s()},i):r()};s()})}};function pw(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function sr(n){return n.name==="IndexedDbTransactionError"}var zn=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};zn.ue=-1;var pl=-1;function Ao(n){return n==null}function ni(n){return n===0&&1/n==-1/0}function mw(n){return typeof n=="number"&&Number.isInteger(n)&&!ni(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Tp="";function gw(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=xf(e)),e=yw(n.get(t),e);return xf(e)}function yw(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Tp:t+="";break;default:t+=s}}return t}function xf(n){return n+Tp+""}var _w="remoteDocuments",bp="owner";var Ap="mutationQueues";var Sp="mutations";var Rp="documentMutations",vw="remoteDocumentsV14";var Pp="remoteDocumentGlobal";var Cp="targets";var kp="targetDocuments";var Dp="targetGlobal",Np="collectionParents";var Op="clientMetadata";var xp="bundles";var Vp="namedQueries";var ww="indexConfiguration";var Iw="indexState";var Ew="indexEntries";var Lp="documentOverlays";var Tw="globals";var bw=[Ap,Sp,Rp,_w,Cp,bp,Dp,kp,Op,Pp,Np,xp,Vp],Sb=[...bw,Lp],Aw=[Ap,Sp,Rp,vw,Cp,bp,Dp,kp,Op,Pp,Np,xp,Vp,Lp],Sw=Aw,Rw=[...Sw,ww,Iw,Ew];var Rb=[...Rw,Tw];function Vf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function En(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Mp(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var oe=class n{constructor(e,t){this.comparator=e,this.root=t||rt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,rt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,rt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){let e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Bn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Bn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Bn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Bn(this.root,e,this.comparator,!0)}},Bn=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},rt=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw q(43730,{key:this.key,value:this.value});if(this.right.isRed())throw q(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw q(27949);return e+(this.isRed()?0:1)}};rt.EMPTY=null,rt.RED=!0,rt.BLACK=!1;rt.EMPTY=new class{constructor(){this.size=0}get key(){throw q(57766)}get value(){throw q(16141)}get color(){throw q(16727)}get left(){throw q(29726)}get right(){throw q(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new rt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ie=class n{constructor(e){this.comparator=e,this.data=new oe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Gs(this.data.getIterator())}getIteratorFrom(e){return new Gs(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach(t=>{e.push(t)}),e}toString(){let e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Gs=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var tt=class n{constructor(e){this.fields=e,e.sort(Me.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ie(Me.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return qn(this.fields,e.fields,(t,r)=>t.isEqual(r))}};var Hs=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var ke=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Hs("Invalid base64 string: "+s):s}}(e);return new n(t)}static fromUint8Array(e){let t=function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s}(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return K(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ke.EMPTY_BYTE_STRING=new ke("");var Pw=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function vt(n){if(ee(!!n,39018),typeof n=="string"){let e=0,t=Pw.exec(n);if(ee(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:re(n.seconds),nanos:re(n.nanos)}}function re(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function wt(n){return typeof n=="string"?ke.fromBase64String(n):ke.fromUint8Array(n)}var Fp="server_timestamp",Up="__type__",Bp="__previous_value__",$p="__local_write_time__";function ml(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Up])===null||t===void 0?void 0:t.stringValue)===Fp}function So(n){let e=n.mapValue.fields[Bp];return ml(e)?So(e):e}function ri(n){let e=vt(n.mapValue.fields[$p].timestampValue);return new pe(e.seconds,e.nanos)}var Bc=class{constructor(e,t,r,i,s,a,c,l,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=p}},Ws="(default)",Ks=class n{constructor(e,t){this.projectId=e,this.database=t||Ws}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ws}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var gl="__type__",jp="__max__",Ls={mapValue:{fields:{__type__:{stringValue:jp}}}},yl="__vector__",Gn="value";function qt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?ml(n)?4:zp(n)?9007199254740991:qp(n)?10:11:q(28295,{value:n})}function ot(n,e){if(n===e)return!0;let t=qt(n);if(t!==qt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ri(n).isEqual(ri(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=vt(i.timestampValue),c=vt(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(i,s){return wt(i.bytesValue).isEqual(wt(s.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(i,s){return re(i.geoPointValue.latitude)===re(s.geoPointValue.latitude)&&re(i.geoPointValue.longitude)===re(s.geoPointValue.longitude)}(n,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return re(i.integerValue)===re(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=re(i.doubleValue),c=re(s.doubleValue);return a===c?ni(a)===ni(c):isNaN(a)&&isNaN(c)}return!1}(n,e);case 9:return qn(n.arrayValue.values||[],e.arrayValue.values||[],ot);case 10:case 11:return function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(Vf(a)!==Vf(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!ot(a[l],c[l])))return!1;return!0}(n,e);default:return q(52216,{left:n})}}function ii(n,e){return(n.values||[]).find(t=>ot(t,e))!==void 0}function Hn(n,e){if(n===e)return 0;let t=qt(n),r=qt(e);if(t!==r)return K(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return K(n.booleanValue,e.booleanValue);case 2:return function(s,a){let c=re(s.integerValue||s.doubleValue),l=re(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1}(n,e);case 3:return Lf(n.timestampValue,e.timestampValue);case 4:return Lf(ri(n),ri(e));case 5:return Mc(n.stringValue,e.stringValue);case 6:return function(s,a){let c=wt(s),l=wt(a);return c.compareTo(l)}(n.bytesValue,e.bytesValue);case 7:return function(s,a){let c=s.split("/"),l=a.split("/");for(let d=0;d<c.length&&d<l.length;d++){let p=K(c[d],l[d]);if(p!==0)return p}return K(c.length,l.length)}(n.referenceValue,e.referenceValue);case 8:return function(s,a){let c=K(re(s.latitude),re(a.latitude));return c!==0?c:K(re(s.longitude),re(a.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Mf(n.arrayValue,e.arrayValue);case 10:return function(s,a){var c,l,d,p;let g=s.fields||{},v=a.fields||{},A=(c=g[Gn])===null||c===void 0?void 0:c.arrayValue,R=(l=v[Gn])===null||l===void 0?void 0:l.arrayValue,D=K(((d=A?.values)===null||d===void 0?void 0:d.length)||0,((p=R?.values)===null||p===void 0?void 0:p.length)||0);return D!==0?D:Mf(A,R)}(n.mapValue,e.mapValue);case 11:return function(s,a){if(s===Ls.mapValue&&a===Ls.mapValue)return 0;if(s===Ls.mapValue)return 1;if(a===Ls.mapValue)return-1;let c=s.fields||{},l=Object.keys(c),d=a.fields||{},p=Object.keys(d);l.sort(),p.sort();for(let g=0;g<l.length&&g<p.length;++g){let v=Mc(l[g],p[g]);if(v!==0)return v;let A=Hn(c[l[g]],d[p[g]]);if(A!==0)return A}return K(l.length,p.length)}(n.mapValue,e.mapValue);default:throw q(23264,{le:t})}}function Lf(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return K(n,e);let t=vt(n),r=vt(e),i=K(t.seconds,r.seconds);return i!==0?i:K(t.nanos,r.nanos)}function Mf(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=Hn(t[i],r[i]);if(s)return s}return K(t.length,r.length)}function Wn(n){return $c(n)}function $c(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){let r=vt(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return wt(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return j.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=$c(s);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${$c(t.fields[a])}`;return i+"}"}(n.mapValue):q(61005,{value:n})}function Us(n){switch(qt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=So(n);return e?16+Us(e):16;case 5:return 2*n.stringValue.length;case 6:return wt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((i,s)=>i+Us(s),0)}(n.arrayValue);case 10:case 11:return function(r){let i=0;return En(r.fields,(s,a)=>{i+=s.length+Us(a)}),i}(n.mapValue);default:throw q(13486,{value:n})}}function Ff(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function jc(n){return!!n&&"integerValue"in n}function _l(n){return!!n&&"arrayValue"in n}function Uf(n){return!!n&&"nullValue"in n}function Bf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Bs(n){return!!n&&"mapValue"in n}function qp(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[gl])===null||t===void 0?void 0:t.stringValue)===yl}function Jr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return En(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Jr(r)),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Jr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function zp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===jp}var Cb={mapValue:{fields:{[gl]:{stringValue:yl},[Gn]:{arrayValue:{}}}}};var Ge=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Bs(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Jr(t)}setAll(e){let t=Me.emptyPath(),r={},i=[];e.forEach((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=Jr(a):i.push(c.lastSegment())});let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());Bs(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ot(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];Bs(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){En(t,(i,s)=>e[i]=s);for(let i of r)delete e[i]}clone(){return new n(Jr(this.value))}};function Gp(n){let e=[];return En(n.fields,(t,r)=>{let i=new Me([t]);if(Bs(r)){let s=Gp(r.mapValue).fields;if(s.length===0)e.push(i);else for(let a of s)e.push(i.child(a))}else e.push(i)}),new tt(e)}var He=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,W.min(),W.min(),W.min(),Ge.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,W.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,W.min(),W.min(),Ge.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,W.min(),W.min(),Ge.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(W.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ge.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ge.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=W.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Kn=class{constructor(e,t){this.position=e,this.inclusive=t}};function $f(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=j.comparator(j.fromName(a.referenceValue),t.key):r=Hn(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function jf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ot(n.position[t],e.position[t]))return!1;return!0}var Qn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Cw(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Qs=class{},de=class n extends Qs{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new zc(e,t,r):t==="array-contains"?new Wc(e,r):t==="in"?new Kc(e,r):t==="not-in"?new Qc(e,r):t==="array-contains-any"?new Jc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Gc(e,r):new Hc(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Hn(t,this.value)):t!==null&&qt(this.value)===qt(t)&&this.matchesComparison(Hn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return q(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},We=class n extends Qs{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return Hp(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Hp(n){return n.op==="and"}function Wp(n){return kw(n)&&Hp(n)}function kw(n){for(let e of n.filters)if(e instanceof We)return!1;return!0}function qc(n){if(n instanceof de)return n.field.canonicalString()+n.op.toString()+Wn(n.value);if(Wp(n))return n.filters.map(e=>qc(e)).join(",");{let e=n.filters.map(t=>qc(t)).join(",");return`${n.op}(${e})`}}function Kp(n,e){return n instanceof de?function(r,i){return i instanceof de&&r.op===i.op&&r.field.isEqual(i.field)&&ot(r.value,i.value)}(n,e):n instanceof We?function(r,i){return i instanceof We&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,a,c)=>s&&Kp(a,i.filters[c]),!0):!1}(n,e):void q(19439)}function Qp(n){return n instanceof de?function(t){return`${t.field.canonicalString()} ${t.op} ${Wn(t.value)}`}(n):n instanceof We?function(t){return t.op.toString()+" {"+t.getFilters().map(Qp).join(" ,")+"}"}(n):"Filter"}var zc=class extends de{constructor(e,t,r){super(e,t,r),this.key=j.fromName(r.referenceValue)}matches(e){let t=j.comparator(e.key,this.key);return this.matchesComparison(t)}},Gc=class extends de{constructor(e,t){super(e,"in",t),this.keys=Jp("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}},Hc=class extends de{constructor(e,t){super(e,"not-in",t),this.keys=Jp("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}};function Jp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>j.fromName(r.referenceValue))}var Wc=class extends de{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return _l(t)&&ii(t.arrayValue,this.value)}},Kc=class extends de{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&ii(this.value.arrayValue,t)}},Qc=class extends de{constructor(e,t){super(e,"not-in",t)}matches(e){if(ii(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ii(this.value.arrayValue,t)}},Jc=class extends de{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!_l(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>ii(this.value.arrayValue,r))}};var Yc=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Pe=null}};function qf(n,e=null,t=[],r=[],i=null,s=null,a=null){return new Yc(n,e,t,r,i,s,a)}function vl(n){let e=H(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>qc(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),Ao(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Wn(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Wn(r)).join(",")),e.Pe=t}return e.Pe}function wl(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Cw(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Kp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!jf(n.startAt,e.startAt)&&jf(n.endAt,e.endAt)}function Xc(n){return j.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var yn=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Dw(n,e,t,r,i,s,a,c){return new yn(n,e,t,r,i,s,a,c)}function Il(n){return new yn(n)}function zf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Yp(n){return n.collectionGroup!==null}function Yr(n){let e=H(n);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ie(Me.comparator);return a.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new Qn(s,r))}),t.has(Me.keyField().canonicalString())||e.Te.push(new Qn(Me.keyField(),r))}return e.Te}function it(n){let e=H(n);return e.Ie||(e.Ie=Nw(e,Yr(n))),e.Ie}function Nw(n,e){if(n.limitType==="F")return qf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(i=>{let s=i.dir==="desc"?"asc":"desc";return new Qn(i.field,s)});let t=n.endAt?new Kn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Kn(n.startAt.position,n.startAt.inclusive):null;return qf(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Zc(n,e){let t=n.filters.concat([e]);return new yn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Js(n,e,t){return new yn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ro(n,e){return wl(it(n),it(e))&&n.limitType===e.limitType}function Xp(n){return`${vl(it(n))}|lt:${n.limitType}`}function Mn(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(i=>Qp(i)).join(", ")}]`),Ao(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(i=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(i)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(i=>Wn(i)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(i=>Wn(i)).join(",")),`Target(${r})`}(it(n))}; limitType=${n.limitType})`}function Po(n,e){return e.isFoundDocument()&&function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):j.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(n,e)&&function(r,i){for(let s of Yr(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(n,e)&&function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0}(n,e)&&function(r,i){return!(r.startAt&&!function(a,c,l){let d=$f(a,c,l);return a.inclusive?d<=0:d<0}(r.startAt,Yr(r),i)||r.endAt&&!function(a,c,l){let d=$f(a,c,l);return a.inclusive?d>=0:d>0}(r.endAt,Yr(r),i))}(n,e)}function Ow(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Zp(n){return(e,t)=>{let r=!1;for(let i of Yr(n)){let s=xw(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function xw(n,e,t){let r=n.field.isKeyField()?j.comparator(e.key,t.key):function(s,a,c){let l=a.data.field(s),d=c.data.field(s);return l!==null&&d!==null?Hn(l,d):q(42886)}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return q(19790,{direction:n.dir})}}var It=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){En(this.inner,(t,r)=>{for(let[i,s]of r)e(i,s)})}isEmpty(){return Mp(this.inner)}size(){return this.innerSize}};var Vw=new oe(j.comparator);function Et(){return Vw}var em=new oe(j.comparator);function Qr(...n){let e=em;for(let t of n)e=e.insert(t.key,t);return e}function tm(n){let e=em;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function ln(){return Xr()}function nm(){return Xr()}function Xr(){return new It(n=>n.toString(),(n,e)=>n.isEqual(e))}var Lw=new oe(j.comparator),Mw=new Ie(j.comparator);function J(...n){let e=Mw;for(let t of n)e=e.add(t);return e}var Fw=new Ie(K);function Uw(){return Fw}function El(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ni(e)?"-0":e}}function rm(n){return{integerValue:""+n}}function Bw(n,e){return mw(e)?rm(e):El(n,e)}var Jn=class{constructor(){this._=void 0}};function $w(n,e,t){return n instanceof Yn?function(i,s){let a={fields:{[Up]:{stringValue:Fp},[$p]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&ml(s)&&(s=So(s)),s&&(a.fields[Bp]=s),{mapValue:a}}(t,e):n instanceof _n?sm(n,e):n instanceof vn?om(n,e):function(i,s){let a=im(i,s),c=Gf(a)+Gf(i.Ee);return jc(a)&&jc(i.Ee)?rm(c):El(i.serializer,c)}(n,e)}function jw(n,e,t){return n instanceof _n?sm(n,e):n instanceof vn?om(n,e):t}function im(n,e){return n instanceof Xn?function(r){return jc(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}var Yn=class extends Jn{},_n=class extends Jn{constructor(e){super(),this.elements=e}};function sm(n,e){let t=am(e);for(let r of n.elements)t.some(i=>ot(i,r))||t.push(r);return{arrayValue:{values:t}}}var vn=class extends Jn{constructor(e){super(),this.elements=e}};function om(n,e){let t=am(e);for(let r of n.elements)t=t.filter(i=>!ot(i,r));return{arrayValue:{values:t}}}var Xn=class extends Jn{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function Gf(n){return re(n.integerValue||n.doubleValue)}function am(n){return _l(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function qw(n,e){return n.field.isEqual(e.field)&&function(r,i){return r instanceof _n&&i instanceof _n||r instanceof vn&&i instanceof vn?qn(r.elements,i.elements,ot):r instanceof Xn&&i instanceof Xn?ot(r.Ee,i.Ee):r instanceof Yn&&i instanceof Yn}(n.transform,e.transform)}var eu=class{constructor(e,t){this.version=e,this.transformResults=t}},Mt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function $s(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Zn=class{};function cm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new si(n.key,Mt.none()):new wn(n.key,n.data,Mt.none());{let t=n.data,r=Ge.empty(),i=new Ie(Me.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Tt(n.key,r,new tt(i.toArray()),Mt.none())}}function zw(n,e,t){n instanceof wn?function(i,s,a){let c=i.value.clone(),l=Wf(i.fieldTransforms,s,a.transformResults);c.setAll(l),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()}(n,e,t):n instanceof Tt?function(i,s,a){if(!$s(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=Wf(i.fieldTransforms,s,a.transformResults),l=s.data;l.setAll(um(i)),l.setAll(c),s.convertToFoundDocument(a.version,l).setHasCommittedMutations()}(n,e,t):function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function Zr(n,e,t,r){return n instanceof wn?function(s,a,c,l){if(!$s(s.precondition,a))return c;let d=s.value.clone(),p=Kf(s.fieldTransforms,l,a);return d.setAll(p),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null}(n,e,t,r):n instanceof Tt?function(s,a,c,l){if(!$s(s.precondition,a))return c;let d=Kf(s.fieldTransforms,l,a),p=a.data;return p.setAll(um(s)),p.setAll(d),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(g=>g.field))}(n,e,t,r):function(s,a,c){return $s(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c}(n,e,t)}function Gw(n,e){let t=null;for(let r of n.fieldTransforms){let i=e.data.field(r.field),s=im(r.transform,i||null);s!=null&&(t===null&&(t=Ge.empty()),t.set(r.field,s))}return t||null}function Hf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&qn(r,i,(s,a)=>qw(s,a))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var wn=class extends Zn{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Tt=class extends Zn{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function um(n){let e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}}),e}function Wf(n,e,t){let r=new Map;ee(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,jw(a,c,t[i]))}return r}function Kf(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,$w(s,a,e))}return r}var si=class extends Zn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},tu=class extends Zn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var nu=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&zw(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Zr(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Zr(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=nm();return this.mutations.forEach(i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let l=cm(a,c);l!==null&&r.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(W.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),J())}isEqual(e){return this.batchId===e.batchId&&qn(this.mutations,e.mutations,(t,r)=>Hf(t,r))&&qn(this.baseMutations,e.baseMutations,(t,r)=>Hf(t,r))}},ru=class n{constructor(e,t,r,i){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=i}static from(e,t,r){ee(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let i=function(){return Lw}(),s=e.mutations;for(let a=0;a<s.length;a++)i=i.insert(s[a].key,r[a].version);return new n(e,t,r,i)}};var iu=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var su=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var le,Y;function Hw(n){switch(n){case P.OK:return q(64938);case P.CANCELLED:case P.UNKNOWN:case P.DEADLINE_EXCEEDED:case P.RESOURCE_EXHAUSTED:case P.INTERNAL:case P.UNAVAILABLE:case P.UNAUTHENTICATED:return!1;case P.INVALID_ARGUMENT:case P.NOT_FOUND:case P.ALREADY_EXISTS:case P.PERMISSION_DENIED:case P.FAILED_PRECONDITION:case P.ABORTED:case P.OUT_OF_RANGE:case P.UNIMPLEMENTED:case P.DATA_LOSS:return!0;default:return q(15467,{code:n})}}function lm(n){if(n===void 0)return _t("GRPC error has no .code"),P.UNKNOWN;switch(n){case le.OK:return P.OK;case le.CANCELLED:return P.CANCELLED;case le.UNKNOWN:return P.UNKNOWN;case le.DEADLINE_EXCEEDED:return P.DEADLINE_EXCEEDED;case le.RESOURCE_EXHAUSTED:return P.RESOURCE_EXHAUSTED;case le.INTERNAL:return P.INTERNAL;case le.UNAVAILABLE:return P.UNAVAILABLE;case le.UNAUTHENTICATED:return P.UNAUTHENTICATED;case le.INVALID_ARGUMENT:return P.INVALID_ARGUMENT;case le.NOT_FOUND:return P.NOT_FOUND;case le.ALREADY_EXISTS:return P.ALREADY_EXISTS;case le.PERMISSION_DENIED:return P.PERMISSION_DENIED;case le.FAILED_PRECONDITION:return P.FAILED_PRECONDITION;case le.ABORTED:return P.ABORTED;case le.OUT_OF_RANGE:return P.OUT_OF_RANGE;case le.UNIMPLEMENTED:return P.UNIMPLEMENTED;case le.DATA_LOSS:return P.DATA_LOSS;default:return q(39323,{code:n})}}(Y=le||(le={}))[Y.OK=0]="OK",Y[Y.CANCELLED=1]="CANCELLED",Y[Y.UNKNOWN=2]="UNKNOWN",Y[Y.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Y[Y.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Y[Y.NOT_FOUND=5]="NOT_FOUND",Y[Y.ALREADY_EXISTS=6]="ALREADY_EXISTS",Y[Y.PERMISSION_DENIED=7]="PERMISSION_DENIED",Y[Y.UNAUTHENTICATED=16]="UNAUTHENTICATED",Y[Y.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Y[Y.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Y[Y.ABORTED=10]="ABORTED",Y[Y.OUT_OF_RANGE=11]="OUT_OF_RANGE",Y[Y.UNIMPLEMENTED=12]="UNIMPLEMENTED",Y[Y.INTERNAL=13]="INTERNAL",Y[Y.UNAVAILABLE=14]="UNAVAILABLE",Y[Y.DATA_LOSS=15]="DATA_LOSS";var Qf=null;var Ww=new mt([4294967295,4294967295],0);function Jf(n){let e=wp().encode(n),t=new Ic;return t.update(e),new Uint8Array(t.digest())}function Yf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new mt([t,r],0),new mt([i,s],0)]}var ou=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new hn(`Invalid padding: ${t}`);if(r<0)throw new hn(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new hn(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new hn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=mt.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(mt.fromNumber(r)));return i.compare(Ww)===1&&(i=new mt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Jf(e),[r,i]=Yf(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach(c=>a.insert(c)),a}insert(e){if(this.fe===0)return;let t=Jf(e),[r,i]=Yf(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);this.we(a)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},hn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Ys=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,oi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(W.min(),i,new oe(K),Et(),J())}},oi=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,J(),J(),J())}};var $n=class{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}},Xs=class{constructor(e,t){this.targetId=e,this.De=t}},Zs=class{constructor(e,t,r=ke.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},eo=class{constructor(){this.ve=0,this.Ce=Xf(),this.Fe=ke.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=J(),t=J(),r=J();return this.Ce.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:q(38017,{changeType:s})}}),new oi(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=Xf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ee(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},au=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Et(),this.je=Ms(),this.Je=Ms(),this.He=new oe(K)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:q(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach((r,i)=>{this.nt(i)&&t(i)})}it(e){let t=e.targetId,r=e.De.count,i=this.st(t);if(i){let s=i.target;if(Xc(s))if(r===0){let a=new j(s.path);this.Xe(t,a,He.newNoDocument(a,W.min()))}else ee(r===1,20013,{expectedCount:r});else{let a=this.ot(t);if(a!==r){let c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);let d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}Qf?.ct(function(p,g,v,A,R){var D,k,B,M,$,G;let z={localCacheCount:p,existenceFilterCount:g.count,databaseId:v.database,projectId:v.projectId},U=g.unchangedNames;return U&&(z.bloomFilter={applied:R===0,hashCount:(D=U?.hashCount)!==null&&D!==void 0?D:0,bitmapLength:(M=(B=(k=U?.bits)===null||k===void 0?void 0:k.bitmap)===null||B===void 0?void 0:B.length)!==null&&M!==void 0?M:0,padding:(G=($=U?.bits)===null||$===void 0?void 0:$.padding)!==null&&G!==void 0?G:0,mightContain:w=>{var m;return(m=A?.mightContain(w))!==null&&m!==void 0&&m}}),z}(a,e.De,this.We.lt(),c,l))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=wt(r).toUint8Array()}catch(l){if(l instanceof Hs)return jt("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new ou(a,i,s)}catch(l){return jt(l instanceof hn?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),i=0;return r.forEach(s=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)}),i}Pt(e){let t=new Map;this.Ge.forEach((s,a)=>{let c=this.st(a);if(c){if(s.current&&Xc(c.target)){let l=new j(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,He.newNoDocument(l,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}});let r=J();this.Je.forEach((s,a)=>{let c=!0;a.forEachWhile(l=>{let d=this.st(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(s))}),this.ze.forEach((s,a)=>a.setReadTime(e));let i=new Ys(e,t,this.He,this.ze,r);return this.ze=Et(),this.je=Ms(),this.Je=Ms(),this.He=new oe(K),i}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new eo,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ie(K),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ie(K),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||L("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new eo),this.We.getRemoteKeysForTarget(e).forEach(t=>{this.Xe(e,t,null)})}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Ms(){return new oe(j.comparator)}function Xf(){return new oe(j.comparator)}var Kw={asc:"ASCENDING",desc:"DESCENDING"},Qw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Jw={and:"AND",or:"OR"},cu=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function uu(n,e){return n.useProto3Json||Ao(e)?e:{value:e}}function to(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function hm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Yw(n,e){return to(n,e.toTimestamp())}function st(n){return ee(!!n,49232),W.fromTimestamp(function(t){let r=vt(t);return new pe(r.seconds,r.nanos)}(n))}function Tl(n,e){return lu(n,e).canonicalString()}function lu(n,e){let t=function(i){return new ie(["projects",i.projectId,"databases",i.database])}(n).child("documents");return e===void 0?t:t.child(e)}function dm(n){let e=ie.fromString(n);return ee(ym(e),10190,{key:e.toString()}),e}function hu(n,e){return Tl(n.databaseId,e.path)}function Rc(n,e){let t=dm(e);if(t.get(1)!==n.databaseId.projectId)throw new V(P.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new V(P.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new j(pm(t))}function fm(n,e){return Tl(n.databaseId,e)}function Xw(n){let e=dm(n);return e.length===4?ie.emptyPath():pm(e)}function du(n){return new ie(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function pm(n){return ee(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Zf(n,e,t){return{name:hu(n,e),fields:t.value.mapValue.fields}}function Zw(n,e){let t;if("targetChange"in e){e.targetChange;let r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:q(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(d,p){return d.useProto3Json?(ee(p===void 0||typeof p=="string",58123),ke.fromBase64String(p||"")):(ee(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),ke.fromUint8Array(p||new Uint8Array))}(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&function(d){let p=d.code===void 0?P.UNKNOWN:lm(d.code);return new V(p,d.message||"")}(a);t=new Zs(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Rc(n,r.document.name),s=st(r.document.updateTime),a=r.document.createTime?st(r.document.createTime):W.min(),c=new Ge({mapValue:{fields:r.document.fields}}),l=He.newFoundDocument(i,s,a,c),d=r.targetIds||[],p=r.removedTargetIds||[];t=new $n(d,p,l.key,l)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Rc(n,r.document),s=r.readTime?st(r.readTime):W.min(),a=He.newNoDocument(i,s),c=r.removedTargetIds||[];t=new $n([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Rc(n,r.document),s=r.removedTargetIds||[];t=new $n([],s,i,null)}else{if(!("filter"in e))return q(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new su(i,s),c=r.targetId;t=new Xs(c,a)}}return t}function eI(n,e){let t;if(e instanceof wn)t={update:Zf(n,e.key,e.value)};else if(e instanceof si)t={delete:hu(n,e.key)};else if(e instanceof Tt)t={update:Zf(n,e.key,e.data),updateMask:uI(e.fieldMask)};else{if(!(e instanceof tu))return q(16599,{Rt:e.type});t={verify:hu(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(s,a){let c=a.transform;if(c instanceof Yn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof _n)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof vn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Xn)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw q(20930,{transform:a.transform})}(0,r))),e.precondition.isNone||(t.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Yw(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:q(27497)}(n,e.precondition)),t}function tI(n,e){return n&&n.length>0?(ee(e!==void 0,14353),n.map(t=>function(i,s){let a=i.updateTime?st(i.updateTime):st(s);return a.isEqual(W.min())&&(a=st(s)),new eu(a,i.transformResults||[])}(t,e))):[]}function nI(n,e){return{documents:[fm(n,e.path)]}}function rI(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=fm(n,i);let s=function(d){if(d.length!==0)return gm(We.create(d,"and"))}(e.filters);s&&(t.structuredQuery.where=s);let a=function(d){if(d.length!==0)return d.map(p=>function(v){return{field:Fn(v.field),direction:oI(v.dir)}}(p))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=uu(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{Vt:t,parent:i}}function iI(n){let e=Xw(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){ee(r===1,65062);let p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];t.where&&(s=function(g){let v=mm(g);return v instanceof We&&Wp(v)?v.getFilters():[v]}(t.where));let a=[];t.orderBy&&(a=function(g){return g.map(v=>function(R){return new Qn(Un(R.field),function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(R.direction))}(v))}(t.orderBy));let c=null;t.limit&&(c=function(g){let v;return v=typeof g=="object"?g.value:g,Ao(v)?null:v}(t.limit));let l=null;t.startAt&&(l=function(g){let v=!!g.before,A=g.values||[];return new Kn(A,v)}(t.startAt));let d=null;return t.endAt&&(d=function(g){let v=!g.before,A=g.values||[];return new Kn(A,v)}(t.endAt)),Dw(e,i,a,s,c,"F",l,d)}function sI(n,e){let t=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return q(28987,{purpose:i})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function mm(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=Un(t.unaryFilter.field);return de.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=Un(t.unaryFilter.field);return de.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=Un(t.unaryFilter.field);return de.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Un(t.unaryFilter.field);return de.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return q(61313);default:return q(60726)}}(n):n.fieldFilter!==void 0?function(t){return de.create(Un(t.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return q(58110);default:return q(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return We.create(t.compositeFilter.filters.map(r=>mm(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return q(1026)}}(t.compositeFilter.op))}(n):q(30097,{filter:n})}function oI(n){return Kw[n]}function aI(n){return Qw[n]}function cI(n){return Jw[n]}function Fn(n){return{fieldPath:n.canonicalString()}}function Un(n){return Me.fromServerFormat(n.fieldPath)}function gm(n){return n instanceof de?function(t){if(t.op==="=="){if(Bf(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NAN"}};if(Uf(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Bf(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NAN"}};if(Uf(t.value))return{unaryFilter:{field:Fn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Fn(t.field),op:aI(t.op),value:t.value}}}(n):n instanceof We?function(t){let r=t.getFilters().map(i=>gm(i));return r.length===1?r[0]:{compositeFilter:{op:cI(t.op),filters:r}}}(n):q(54877,{filter:n})}function uI(n){let e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function ym(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var ai=class n{constructor(e,t,r,i,s=W.min(),a=W.min(),c=ke.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var fu=class{constructor(e){this.gt=e}};function lI(n){let e=iI({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Js(e,e.limit,"L"):e}var no=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(re(e.integerValue));else if("doubleValue"in e){let r=re(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),ni(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=vt(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(wt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?zp(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):qp(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):q(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let i of Object.keys(r))this.xt(i,t),this.Dt(r[i],t)}Lt(e,t){var r,i;let s=e.fields||{};this.Ct(t,53);let a=Gn,c=((i=(r=s[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(re(c)),this.xt(a,t),this.Dt(s[a],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let i of r)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),j.fromName(e).path.forEach(r=>{this.Ct(t,60),this.$t(r,t)})}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};no.Ut=new no;var pu=class{constructor(){this.Dn=new mu}addToCollectionParentIndex(e,t){return this.Dn.add(t),C.resolve()}getCollectionParents(e,t){return C.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return C.resolve()}deleteFieldIndex(e,t){return C.resolve()}deleteAllFieldIndexes(e){return C.resolve()}createTargetIndexes(e,t){return C.resolve()}getDocumentsMatchingTarget(e,t){return C.resolve(null)}getIndexType(e,t){return C.resolve(0)}getFieldIndexes(e,t){return C.resolve([])}getNextCollectionGroupToUpdate(e){return C.resolve(null)}getMinOffset(e,t){return C.resolve(gn.min())}getMinOffsetFromCollectionGroup(e,t){return C.resolve(gn.min())}updateCollectionGroup(e,t,r){return C.resolve()}updateIndexEntries(e,t){return C.resolve()}},mu=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new Ie(ie.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new Ie(ie.comparator)).toArray()}};var kb=new Uint8Array(0);var ep={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},_m=41943040,$e=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};$e.DEFAULT_COLLECTION_PERCENTILE=10,$e.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,$e.DEFAULT=new $e(_m,$e.DEFAULT_COLLECTION_PERCENTILE,$e.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),$e.DISABLED=new $e(-1,0,0);var ci=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var tp="LruGarbageCollector",hI=1048576;function np([n,e],[t,r]){let i=K(n,t);return i===0?K(e,r):i}var gu=class{constructor(e){this.Tr=e,this.buffer=new Ie(np),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();np(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},yu=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){L(tp,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){sr(t)?L(tp,"Ignoring IndexedDB error during garbage collection: ",t):await ir(t)}await this.Rr(3e5)})}},_u=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next(r=>Math.floor(t/100*r))}nthSequenceNumber(e,t){if(t===0)return C.resolve(zn.ue);let r=new gu(t);return this.Vr.forEachTarget(e,i=>r.Er(i.sequenceNumber)).next(()=>this.Vr.gr(e,i=>r.Er(i))).next(()=>r.maxValue)}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(L("LruGarbageCollector","Garbage collection skipped; disabled"),C.resolve(ep)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(L("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),ep):this.pr(e,t))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,c,l,d,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(g=>(g>this.params.maximumSequenceNumbersToCollect?(L("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i))).next(g=>(r=g,c=Date.now(),this.removeTargets(e,r,t))).next(g=>(s=g,l=Date.now(),this.removeOrphanedDocuments(e,r))).next(g=>(d=Date.now(),Ln()<=Q.DEBUG&&L("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(l-c)+`ms
	Removed ${g} documents in `+(d-l)+`ms
Total Duration: ${d-p}ms`),C.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:g})))}};function dI(n,e){return new _u(n,e)}var vu=class{constructor(){this.changes=new It(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,He.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?C.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var wu=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Iu=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,t))).next(i=>(r!==null&&Zr(r.mutation,i,tt.empty(),pe.now()),i))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,J()).next(()=>r))}getLocalViewOfDocuments(e,t,r=J()){let i=ln();return this.populateOverlays(e,i,t).next(()=>this.computeViews(e,t,i,r).next(s=>{let a=Qr();return s.forEach((c,l)=>{a=a.insert(c,l.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){let r=ln();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,J()))}populateOverlays(e,t,r){let i=[];return r.forEach(s=>{t.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((a,c)=>{t.set(a,c)})})}computeViews(e,t,r,i){let s=Et(),a=Xr(),c=function(){return Xr()}();return t.forEach((l,d)=>{let p=r.get(d.key);i.has(d.key)&&(p===void 0||p.mutation instanceof Tt)?s=s.insert(d.key,d):p!==void 0?(a.set(d.key,p.mutation.getFieldMask()),Zr(p.mutation,d,p.mutation.getFieldMask(),pe.now())):a.set(d.key,tt.empty())}),this.recalculateAndSaveOverlays(e,s).next(l=>(l.forEach((d,p)=>a.set(d,p)),t.forEach((d,p)=>{var g;return c.set(d,new wu(p,(g=a.get(d))!==null&&g!==void 0?g:null))}),c))}recalculateAndSaveOverlays(e,t){let r=Xr(),i=new oe((a,c)=>a-c),s=J();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(let c of a)c.keys().forEach(l=>{let d=t.get(l);if(d===null)return;let p=r.get(l)||tt.empty();p=c.applyToLocalView(d,p),r.set(l,p);let g=(i.get(c.batchId)||J()).add(l);i=i.insert(c.batchId,g)})}).next(()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),d=l.key,p=l.value,g=nm();p.forEach(v=>{if(!s.has(v)){let A=cm(t.get(v),r.get(v));A!==null&&g.set(v,A),s=s.add(v)}}),a.push(this.documentOverlayCache.saveOverlays(e,d,g))}return C.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,i){return function(a){return j.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Yp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next(s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):C.resolve(ln()),c=ti,l=s;return a.next(d=>C.forEach(d,(p,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),s.get(p)?C.resolve():this.remoteDocumentCache.getEntry(e,p).next(v=>{l=l.insert(p,v)}))).next(()=>this.populateOverlays(e,d,s)).next(()=>this.computeViews(e,l,d,J())).next(p=>({batchId:c,changes:tm(p)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new j(t)).next(r=>{let i=Qr();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=Qr();return this.indexManager.getCollectionParents(e,s).next(c=>C.forEach(c,l=>{let d=function(g,v){return new yn(v,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)}(t,l.child(s));return this.getDocumentsMatchingCollectionQuery(e,d,r,i).next(p=>{p.forEach((g,v)=>{a=a.insert(g,v)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i))).next(a=>{s.forEach((l,d)=>{let p=d.getKey();a.get(p)===null&&(a=a.insert(p,He.newInvalidDocument(p)))});let c=Qr();return a.forEach((l,d)=>{let p=s.get(l);p!==void 0&&Zr(p.mutation,d,tt.empty(),pe.now()),Po(t,d)&&(c=c.insert(l,d))}),c})}};var Eu=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return C.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,function(i){return{id:i.id,version:i.version,createTime:st(i.createTime)}}(t)),C.resolve()}getNamedQuery(e,t){return C.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,function(i){return{name:i.name,query:lI(i.bundledQuery),readTime:st(i.readTime)}}(t)),C.resolve()}};var Tu=class{constructor(){this.overlays=new oe(j.comparator),this.kr=new Map}getOverlay(e,t){return C.resolve(this.overlays.get(t))}getOverlays(e,t){let r=ln();return C.forEach(t,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((i,s)=>{this.wt(e,t,s)}),C.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.kr.delete(r)),C.resolve()}getOverlaysForCollection(e,t,r){let i=ln(),s=t.length+1,a=new j(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===s&&l.largestBatchId>r&&i.set(l.getKey(),l)}return C.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new oe((d,p)=>d-p),a=this.overlays.getIterator();for(;a.hasNext();){let d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let p=s.get(d.largestBatchId);p===null&&(p=ln(),s=s.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}let c=ln(),l=s.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,p)=>c.set(d,p)),!(c.size()>=i)););return C.resolve(c)}wt(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new iu(t,r));let s=this.kr.get(t);s===void 0&&(s=J(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}};var bu=class{constructor(){this.sessionToken=ke.EMPTY_BYTE_STRING}getSessionToken(e){return C.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,C.resolve()}};var ui=class{constructor(){this.qr=new Ie(he.Qr),this.$r=new Ie(he.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new he(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Wr(new he(e,t))}Gr(e,t){e.forEach(r=>this.removeReference(r,t))}zr(e){let t=new j(new ie([])),r=new he(t,e),i=new he(t,e+1),s=[];return this.$r.forEachInRange([r,i],a=>{this.Wr(a),s.push(a.key)}),s}jr(){this.qr.forEach(e=>this.Wr(e))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new j(new ie([])),r=new he(t,e),i=new he(t,e+1),s=J();return this.$r.forEachInRange([r,i],a=>{s=s.add(a.key)}),s}containsKey(e){let t=new he(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},he=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return j.comparator(e.key,t.key)||K(e.Hr,t.Hr)}static Ur(e,t){return K(e.Hr,t.Hr)||j.comparator(e.key,t.key)}};var Au=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ie(he.Qr)}checkEmpty(e){return C.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new nu(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Yr=this.Yr.add(new he(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return C.resolve(a)}lookupMutationBatch(e,t){return C.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.Xr(r),s=i<0?0:i;return C.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return C.resolve(this.mutationQueue.length===0?pl:this.er-1)}getAllMutationBatches(e){return C.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new he(t,0),i=new he(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],a=>{let c=this.Zr(a.Hr);s.push(c)}),C.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ie(K);return t.forEach(i=>{let s=new he(i,0),a=new he(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],c=>{r=r.add(c.Hr)})}),C.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;j.isDocumentKey(s)||(s=s.child(""));let a=new he(new j(s),0),c=new Ie(K);return this.Yr.forEachWhile(l=>{let d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===i&&(c=c.add(l.Hr)),!0)},a),C.resolve(this.ei(c))}ei(e){let t=[];return e.forEach(r=>{let i=this.Zr(r);i!==null&&t.push(i)}),t}removeMutationBatch(e,t){ee(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return C.forEach(t.mutations,i=>{let s=new he(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.Yr=r})}rr(e){}containsKey(e,t){let r=new he(t,0),i=this.Yr.firstAfterOrEqual(r);return C.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,C.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Su=class{constructor(e){this.ni=e,this.docs=function(){return new oe(j.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return C.resolve(r?r.document.mutableCopy():He.newInvalidDocument(t))}getEntries(e,t){let r=Et();return t.forEach(i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():He.newInvalidDocument(i))}),C.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Et(),a=t.path,c=new j(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:d,value:{document:p}}=l.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||dw(hw(p),r)<=0||(i.has(p.key)||Po(t,p))&&(s=s.insert(p.key,p.mutableCopy()))}return C.resolve(s)}getAllFromCollectionGroup(e,t,r,i){q(9500)}ri(e,t){return C.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Ru(this)}getSize(e){return C.resolve(this.size)}},Ru=class extends vu{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)}),C.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Pu=class{constructor(e){this.persistence=e,this.ii=new It(t=>vl(t),wl),this.lastRemoteSnapshotVersion=W.min(),this.highestTargetId=0,this.si=0,this.oi=new ui,this.targetCount=0,this._i=ci.ar()}forEachTarget(e,t){return this.ii.forEach((r,i)=>t(i)),C.resolve()}getLastRemoteSnapshotVersion(e){return C.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return C.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),C.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),C.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new ci(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,C.resolve()}updateTargetData(e,t){return this.hr(t),C.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,C.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.ii.forEach((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)}),C.waitFor(s).next(()=>i)}getTargetCount(e){return C.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return C.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),C.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach(a=>{s.push(i.markPotentiallyOrphaned(e,a))}),C.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),C.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return C.resolve(r)}containsKey(e,t){return C.resolve(this.oi.containsKey(t))}};var ro=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new zn(0),this.ci=!1,this.ci=!0,this.li=new bu,this.referenceDelegate=e(this),this.hi=new Pu(this),this.indexManager=new pu,this.remoteDocumentCache=function(i){return new Su(i)}(r=>this.referenceDelegate.Pi(r)),this.serializer=new fu(t),this.Ti=new Eu(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Tu,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new Au(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){L("MemoryPersistence","Starting transaction:",e);let i=new Cu(this.ui.next());return this.referenceDelegate.Ii(),r(i).next(s=>this.referenceDelegate.di(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Ei(e,t){return C.or(Object.values(this.ai).map(r=>()=>r.containsKey(e,t)))}},Cu=class extends Uc{constructor(e){super(),this.currentSequenceNumber=e}},ku=class n{constructor(e){this.persistence=e,this.Ai=new ui,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw q(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),C.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),C.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),C.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach(i=>this.mi.add(i.toString()));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(i=>{i.forEach(s=>this.mi.add(s.toString()))}).next(()=>r.removeTargetData(e,t))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return C.forEach(this.mi,r=>{let i=j.fromPath(r);return this.fi(e,i).next(s=>{s||t.removeEntry(i,W.min())})}).next(()=>(this.Ri=null,t.apply(e)))}updateLimboDocument(e,t){return this.fi(e,t).next(r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())})}Pi(e){return 0}fi(e,t){return C.or([()=>C.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},io=class n{constructor(e,t){this.persistence=e,this.gi=new It(r=>gw(r.path),(r,i)=>r.isEqual(i)),this.garbageCollector=dI(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return C.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>t.next(i=>r+i))}yr(e){let t=0;return this.gr(e,r=>{t++}).next(()=>t)}gr(e,t){return C.forEach(this.gi,(r,i)=>this.Sr(e,r,i).next(s=>s?C.resolve():t(i)))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,a=>this.Sr(e,a,t).next(c=>{c||(r++,s.removeEntry(a,W.min()))})).next(()=>s.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),C.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),C.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),C.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),C.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Us(e.data.value)),t}Sr(e,t,r){return C.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return C.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Du=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=J(),i=J();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var Nu=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Ou=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=function(){return ad()?8:pw(ye())>0?6:4}()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ps(e,t).next(a=>{s.result=a}).next(()=>{if(!s.result)return this.ys(e,t,i,r).next(a=>{s.result=a})}).next(()=>{if(s.result)return;let a=new Nu;return this.ws(e,t,a).next(c=>{if(s.result=c,this.Rs)return this.Ss(e,t,a,c.size)})}).next(()=>s.result)}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(Ln()<=Q.DEBUG&&L("QueryEngine","SDK will not create cache indexes for query:",Mn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),C.resolve()):(Ln()<=Q.DEBUG&&L("QueryEngine","Query:",Mn(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(Ln()<=Q.DEBUG&&L("QueryEngine","The SDK decides to create cache indexes for query:",Mn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,it(t))):C.resolve())}ps(e,t){if(zf(t))return C.resolve(null);let r=it(t);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(t.limit!==null&&i===1&&(t=Js(t,null,"F"),r=it(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{let a=J(...s);return this.gs.getDocuments(e,a).next(c=>this.indexManager.getMinOffset(e,r).next(l=>{let d=this.bs(t,c);return this.Ds(t,d,a,l.readTime)?this.ps(e,Js(t,null,"F")):this.vs(e,d,t,l)}))})))}ys(e,t,r,i){return zf(t)||i.isEqual(W.min())?C.resolve(null):this.gs.getDocuments(e,r).next(s=>{let a=this.bs(t,s);return this.Ds(t,a,r,i)?C.resolve(null):(Ln()<=Q.DEBUG&&L("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Mn(t)),this.vs(e,a,t,lw(i,ti)).next(c=>c))})}bs(e,t){let r=new Ie(Zp(e));return t.forEach((i,s)=>{Po(e,s)&&(r=r.add(s))}),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return Ln()<=Q.DEBUG&&L("QueryEngine","Using full collection scan to execute query:",Mn(t)),this.gs.getDocumentsMatchingQuery(e,t,gn.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next(s=>(t.forEach(a=>{s=s.insert(a.key,a)}),s))}};var bl="LocalStore",fI=3e8,xu=class{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new oe(K),this.Ms=new It(s=>vl(s),wl),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Iu(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Fs))}};function pI(n,e,t,r){return new xu(n,e,t,r)}async function vm(n,e){let t=H(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r))).next(s=>{let a=[],c=[],l=J();for(let d of i){a.push(d.batchId);for(let p of d.mutations)l=l.add(p.key)}for(let d of s){c.push(d.batchId);for(let p of d.mutations)l=l.add(p.key)}return t.localDocuments.getDocuments(r,l).next(d=>({Bs:d,removedBatchIds:a,addedBatchIds:c}))})})}function mI(n,e){let t=H(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{let i=e.batch.keys(),s=t.Os.newChangeBuffer({trackRemovals:!0});return function(c,l,d,p){let g=d.batch,v=g.keys(),A=C.resolve();return v.forEach(R=>{A=A.next(()=>p.getEntry(l,R)).next(D=>{let k=d.docVersions.get(R);ee(k!==null,48541),D.version.compareTo(k)<0&&(g.applyToRemoteDocument(D,d),D.isValidDocument()&&(D.setReadTime(d.commitVersion),p.addEntry(D)))})}),A.next(()=>c.mutationQueue.removeMutationBatch(l,g))}(t,r,e,s).next(()=>s.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let l=J();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(l=l.add(c.batch.mutations[d].key));return l}(e))).next(()=>t.localDocuments.getDocuments(r,i))})}function wm(n){let e=H(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.hi.getLastRemoteSnapshotVersion(t))}function gI(n,e){let t=H(n),r=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach((p,g)=>{let v=i.get(g);if(!v)return;c.push(t.hi.removeMatchingKeys(s,p.removedDocuments,g).next(()=>t.hi.addMatchingKeys(s,p.addedDocuments,g)));let A=v.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(g)!==null?A=A.withResumeToken(ke.EMPTY_BYTE_STRING,W.min()).withLastLimboFreeSnapshotVersion(W.min()):p.resumeToken.approximateByteSize()>0&&(A=A.withResumeToken(p.resumeToken,r)),i=i.insert(g,A),function(D,k,B){return D.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=fI?!0:B.addedDocuments.size+B.modifiedDocuments.size+B.removedDocuments.size>0}(v,A,p)&&c.push(t.hi.updateTargetData(s,A))});let l=Et(),d=J();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,p))}),c.push(yI(s,a,e.documentUpdates).next(p=>{l=p.Ls,d=p.ks})),!r.isEqual(W.min())){let p=t.hi.getLastRemoteSnapshotVersion(s).next(g=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r));c.push(p)}return C.waitFor(c).next(()=>a.apply(s)).next(()=>t.localDocuments.getLocalViewOfDocuments(s,l,d)).next(()=>l)}).then(s=>(t.Fs=i,s))}function yI(n,e,t){let r=J(),i=J();return t.forEach(s=>r=r.add(s)),e.getEntries(n,r).next(s=>{let a=Et();return t.forEach((c,l)=>{let d=s.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(W.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):L(bl,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)}),{Ls:a,ks:i}})}function _I(n,e){let t=H(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=pl),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function vI(n,e){let t=H(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return t.hi.getTargetData(r,e).next(s=>s?(i=s,C.resolve(i)):t.hi.allocateTargetId(r).next(a=>(i=new ai(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next(()=>i))))}).then(r=>{let i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r})}async function Vu(n,e,t){let r=H(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,a=>r.persistence.referenceDelegate.removeTarget(a,i))}catch(a){if(!sr(a))throw a;L(bl,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function rp(n,e,t){let r=H(n),i=W.min(),s=J();return r.persistence.runTransaction("Execute query","readwrite",a=>function(l,d,p){let g=H(l),v=g.Ms.get(p);return v!==void 0?C.resolve(g.Fs.get(v)):g.hi.getTargetData(d,p)}(r,a,it(e)).next(c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next(l=>{s=l})}).next(()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:W.min(),t?s:J())).next(c=>(wI(r,Ow(e),c),{documents:c,qs:s})))}function wI(n,e,t){let r=n.xs.get(e)||W.min();t.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),n.xs.set(e,r)}var so=class{constructor(){this.activeTargetIds=Uw()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Lu=class{constructor(){this.Fo=new so,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new so,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Mu=class{xo(e){}shutdown(){}};var ip="ConnectivityMonitor",oo=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){L(ip,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){L(ip,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Fs=null;function Fu(){return Fs===null?Fs=function(){return 268435456+Math.round(2147483648*Math.random())}():Fs++,"0x"+Fs.toString(16)}var Pc="RestConnection",II={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Uu=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Ws?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){let a=Fu(),c=this.Go(e,t.toUriEncodedString());L(Pc,`Sending RPC '${e}' ${a}:`,c,r);let l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,i,s);let{host:d}=new URL(c),p=kt(d);return this.jo(e,c,l,r,p).then(g=>(L(Pc,`Received RPC '${e}' ${a}: `,g),g),g=>{throw jt(Pc,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",r),g})}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+rr}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((i,s)=>e[s]=i),r&&r.headers.forEach((i,s)=>e[s]=i)}Go(e,t){let r=II[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var Bu=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Ce="WebChannelConnection",$u=class extends Uu{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){let a=Fu();return new Promise((c,l)=>{let d=new Ec;d.setWithCredentials(!0),d.listenOnce(Tc.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Kr.NO_ERROR:let g=d.getResponseJson();L(Ce,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case Kr.TIMEOUT:L(Ce,`RPC '${e}' ${a} timed out`),l(new V(P.DEADLINE_EXCEEDED,"Request time out"));break;case Kr.HTTP_ERROR:let v=d.getStatus();if(L(Ce,`RPC '${e}' ${a} failed with status:`,v,"response text:",d.getResponseText()),v>0){let A=d.getResponseJson();Array.isArray(A)&&(A=A[0]);let R=A?.error;if(R&&R.status&&R.message){let D=function(B){let M=B.toLowerCase().replace(/_/g,"-");return Object.values(P).indexOf(M)>=0?M:P.UNKNOWN}(R.status);l(new V(D,R.message))}else l(new V(P.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new V(P.UNAVAILABLE,"Connection failed."));break;default:q(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{L(Ce,`RPC '${e}' ${a} completed.`)}});let p=JSON.stringify(i);L(Ce,`RPC '${e}' ${a} sending request:`,i),d.send(t,"POST",p,r,15)})}P_(e,t,r){let i=Fu(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Sc(),c=Ac(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;let p=s.join("");L(Ce,`Creating RPC '${e}' stream ${i}: ${p}`,l);let g=a.createWebChannel(p,l);this.T_(g);let v=!1,A=!1,R=new Bu({Ho:k=>{A?L(Ce,`Not sending because RPC '${e}' stream ${i} is closed:`,k):(v||(L(Ce,`Opening RPC '${e}' stream ${i} transport.`),g.open(),v=!0),L(Ce,`RPC '${e}' stream ${i} sending:`,k),g.send(k))},Yo:()=>g.close()}),D=(k,B,M)=>{k.listen(B,$=>{try{M($)}catch(G){setTimeout(()=>{throw G},0)}})};return D(g,Vn.EventType.OPEN,()=>{A||(L(Ce,`RPC '${e}' stream ${i} transport opened.`),R.s_())}),D(g,Vn.EventType.CLOSE,()=>{A||(A=!0,L(Ce,`RPC '${e}' stream ${i} transport closed`),R.__(),this.I_(g))}),D(g,Vn.EventType.ERROR,k=>{A||(A=!0,jt(Ce,`RPC '${e}' stream ${i} transport errored. Name:`,k.name,"Message:",k.message),R.__(new V(P.UNAVAILABLE,"The operation could not be completed")))}),D(g,Vn.EventType.MESSAGE,k=>{var B;if(!A){let M=k.data[0];ee(!!M,16349);let $=M,G=$?.error||((B=$[0])===null||B===void 0?void 0:B.error);if(G){L(Ce,`RPC '${e}' stream ${i} received error:`,G);let z=G.status,U=function(y){let I=le[y];if(I!==void 0)return lm(I)}(z),w=G.message;U===void 0&&(U=P.INTERNAL,w="Unknown error status: "+z+" with message "+G.message),A=!0,R.__(new V(U,w)),g.close()}else L(Ce,`RPC '${e}' stream ${i} received:`,M),R.a_(M)}}),D(c,bc.STAT_EVENT,k=>{k.stat===Vs.PROXY?L(Ce,`RPC '${e}' stream ${i} detected buffering proxy`):k.stat===Vs.NOPROXY&&L(Ce,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{R.o_()},0),R}terminate(){this.u_.forEach(e=>e.close()),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter(t=>t===e)}};function Cc(){return typeof document<"u"?document:null}function Co(n){return new cu(n,!0)}var ao=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&L("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,()=>(this.m_=Date.now(),e())),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var sp="PersistentStream",co=class{constructor(e,t,r,i,s,a,c,l){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new ao(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,()=>this.L_()))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===P.RESOURCE_EXHAUSTED?(_t(t.toString()),_t("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===P.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.b_===t&&this.W_(r,i)},r=>{e(()=>{let i=new V(P.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)})})}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.e_(()=>{r(()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,()=>(this.x_()&&(this.state=3),Promise.resolve())),this.listener.e_()))}),this.stream.n_(i=>{r(()=>this.G_(i))}),this.stream.onMessage(i=>{r(()=>++this.C_==1?this.j_(i):this.onNext(i))})}O_(){this.state=5,this.F_.g_(async()=>{this.state=0,this.start()})}G_(e){return L(sp,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget(()=>this.b_===e?t():(L(sp,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}},ju=class extends co{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=Zw(this.serializer,e),r=function(s){if(!("targetChange"in s))return W.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?W.min():a.readTime?st(a.readTime):W.min()}(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=du(this.serializer),t.addTarget=function(s,a){let c,l=a.target;if(c=Xc(l)?{documents:nI(s,l)}:{query:rI(s,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=hm(s,a.resumeToken);let d=uu(s,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(W.min())>0){c.readTime=to(s,a.snapshotVersion.toTimestamp());let d=uu(s,a.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);let r=sI(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=du(this.serializer),t.removeTarget=e,this.k_(t)}},qu=class extends co{constructor(e,t,r,i,s,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return ee(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ee(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){ee(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=tI(e.writeResults,e.commitTime),r=st(e.commitTime);return this.listener.ta(r,t)}na(){let e={};e.database=du(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map(r=>eI(this.serializer,r))};this.k_(t)}};var zu=class{},Gu=class extends zu{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new V(P.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,a])=>this.connection.Wo(e,lu(t,r),i,s,a)).catch(s=>{throw s.name==="FirebaseError"?(s.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new V(P.UNKNOWN,s.toString())})}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.Jo(e,lu(t,r),i,a,c,s)).catch(a=>{throw a.name==="FirebaseError"?(a.code===P.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new V(P.UNKNOWN,a.toString())})}terminate(){this.ra=!0,this.connection.terminate()}},Hu=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve())))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(_t(t),this._a=!1):L("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var In="RemoteStore",Wu=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo(a=>{r.enqueueAndForget(async()=>{Tn(this)&&(L(In,"Restarting streams for network reachability change."),await async function(l){let d=H(l);d.Ia.add(4),await mi(d),d.Aa.set("Unknown"),d.Ia.delete(4),await ko(d)}(this))})}),this.Aa=new Hu(r,i)}};async function ko(n){if(Tn(n))for(let e of n.da)await e(!0)}async function mi(n){for(let e of n.da)await e(!1)}function Im(n,e){let t=H(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Pl(t)?Rl(t):or(t).x_()&&Sl(t,e))}function Al(n,e){let t=H(n),r=or(t);t.Ta.delete(e),r.x_()&&Em(t,e),t.Ta.size===0&&(r.x_()?r.B_():Tn(t)&&t.Aa.set("Unknown"))}function Sl(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(W.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}or(n).H_(e)}function Em(n,e){n.Ra.$e(e),or(n).Y_(e)}function Rl(n){n.Ra=new au({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),or(n).start(),n.Aa.aa()}function Pl(n){return Tn(n)&&!or(n).M_()&&n.Ta.size>0}function Tn(n){return H(n).Ia.size===0}function Tm(n){n.Ra=void 0}async function EI(n){n.Aa.set("Online")}async function TI(n){n.Ta.forEach((e,t)=>{Sl(n,e)})}async function bI(n,e){Tm(n),Pl(n)?(n.Aa.la(e),Rl(n)):n.Aa.set("Unknown")}async function AI(n,e,t){if(n.Aa.set("Online"),e instanceof Zs&&e.state===2&&e.cause)try{await async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ta.delete(c),i.Ra.removeTarget(c))}(n,e)}catch(r){L(In,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await uo(n,r)}else if(e instanceof $n?n.Ra.Ye(e):e instanceof Xs?n.Ra.it(e):n.Ra.et(e),!t.isEqual(W.min()))try{let r=await wm(n.localStore);t.compareTo(r)>=0&&await function(s,a){let c=s.Ra.Pt(a);return c.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){let p=s.Ta.get(d);p&&s.Ta.set(d,p.withResumeToken(l.resumeToken,a))}}),c.targetMismatches.forEach((l,d)=>{let p=s.Ta.get(l);if(!p)return;s.Ta.set(l,p.withResumeToken(ke.EMPTY_BYTE_STRING,p.snapshotVersion)),Em(s,l);let g=new ai(p.target,l,d,p.sequenceNumber);Sl(s,g)}),s.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){L(In,"Failed to raise snapshot:",r),await uo(n,r)}}async function uo(n,e,t){if(!sr(e))throw e;n.Ia.add(1),await mi(n),n.Aa.set("Offline"),t||(t=()=>wm(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{L(In,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await ko(n)})}function bm(n,e){return e().catch(t=>uo(n,t,e))}async function Do(n){let e=H(n),t=zt(e),r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:pl;for(;SI(e);)try{let i=await _I(e.localStore,r);if(i===null){e.Pa.length===0&&t.B_();break}r=i.batchId,RI(e,i)}catch(i){await uo(e,i)}Am(e)&&Sm(e)}function SI(n){return Tn(n)&&n.Pa.length<10}function RI(n,e){n.Pa.push(e);let t=zt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Am(n){return Tn(n)&&!zt(n).M_()&&n.Pa.length>0}function Sm(n){zt(n).start()}async function PI(n){zt(n).na()}async function CI(n){let e=zt(n);for(let t of n.Pa)e.X_(t.mutations)}async function kI(n,e,t){let r=n.Pa.shift(),i=ru.from(r,e,t);await bm(n,()=>n.remoteSyncer.applySuccessfulWrite(i)),await Do(n)}async function DI(n,e){e&&zt(n).Z_&&await async function(r,i){if(function(a){return Hw(a)&&a!==P.ABORTED}(i.code)){let s=r.Pa.shift();zt(r).N_(),await bm(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await Do(r)}}(n,e),Am(n)&&Sm(n)}async function op(n,e){let t=H(n);t.asyncQueue.verifyOperationInProgress(),L(In,"RemoteStore received new credentials");let r=Tn(t);t.Ia.add(3),await mi(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await ko(t)}async function NI(n,e){let t=H(n);e?(t.Ia.delete(2),await ko(t)):e||(t.Ia.add(2),await mi(t),t.Aa.set("Unknown"))}function or(n){return n.Va||(n.Va=function(t,r,i){let s=H(t);return s.ia(),new ju(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Zo:EI.bind(null,n),e_:TI.bind(null,n),n_:bI.bind(null,n),J_:AI.bind(null,n)}),n.da.push(async e=>{e?(n.Va.N_(),Pl(n)?Rl(n):n.Aa.set("Unknown")):(await n.Va.stop(),Tm(n))})),n.Va}function zt(n){return n.ma||(n.ma=function(t,r,i){let s=H(t);return s.ia(),new qu(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:PI.bind(null,n),n_:DI.bind(null,n),ea:CI.bind(null,n),ta:kI.bind(null,n)}),n.da.push(async e=>{e?(n.ma.N_(),await Do(n)):(await n.ma.stop(),n.Pa.length>0&&(L(In,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))})),n.ma}var Ku=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new nt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new V(P.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Cl(n,e){if(_t("AsyncQueue",`${e}: ${n}`),sr(n))return new V(P.UNAVAILABLE,`${e}: ${n}`);throw n}var lo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||j.comparator(t.key,r.key):(t,r)=>j.comparator(t.key,r.key),this.keyedMap=Qr(),this.sortedSet=new oe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var ho=class{constructor(){this.fa=new oe(j.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):q(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal((t,r)=>{e.push(r)}),e}},er=class n{constructor(e,t,r,i,s,a,c,l,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach(c=>{a.push({type:0,doc:c})}),new n(e,t,lo.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ro(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var Qu=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some(e=>e.ba())}},Ju=class{constructor(){this.queries=ap(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let i=H(t),s=i.queries;i.queries=ap(),s.forEach((a,c)=>{for(let l of c.wa)l.onError(r)})})(this,new V(P.ABORTED,"Firestore shutting down"))}};function ap(){return new It(n=>Xp(n),Ro)}async function Rm(n,e){let t=H(n),r=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new Qu,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Cl(a,`Initialization of query '${Mn(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&kl(t)}async function Pm(n,e){let t=H(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function OI(n,e){let t=H(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.wa)c.Ca(i)&&(r=!0);a.ya=i}}r&&kl(t)}function xI(n,e,t){let r=H(n),i=r.queries.get(e);if(i)for(let s of i.wa)s.onError(t);r.queries.delete(e)}function kl(n){n.Da.forEach(e=>{e.next()})}var Yu,cp;(cp=Yu||(Yu={})).Fa="default",cp.Cache="cache";var fo=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new er(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=er.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Yu.Cache}};var po=class{constructor(e){this.key=e}},mo=class{constructor(e){this.key=e}},Xu=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=J(),this.mutatedKeys=J(),this.Xa=Zp(e),this.eu=new lo(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new ho,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,d=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((p,g)=>{let v=i.get(p),A=Po(this.query,g)?g:null,R=!!v&&this.mutatedKeys.has(v.key),D=!!A&&(A.hasLocalMutations||this.mutatedKeys.has(A.key)&&A.hasCommittedMutations),k=!1;v&&A?v.data.isEqual(A.data)?R!==D&&(r.track({type:3,doc:A}),k=!0):this.iu(v,A)||(r.track({type:2,doc:A}),k=!0,(l&&this.Xa(A,l)>0||d&&this.Xa(A,d)<0)&&(c=!0)):!v&&A?(r.track({type:0,doc:A}),k=!0):v&&!A&&(r.track({type:1,doc:v}),k=!0,(l||d)&&(c=!0)),k&&(A?(a=a.add(A),s=D?s.add(p):s.delete(p)):(a=a.delete(p),s=s.delete(p)))}),this.query.limit!==null)for(;a.size>this.query.limit;){let p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{eu:a,ru:r,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort((p,g)=>function(A,R){let D=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return q(20277,{At:k})}};return D(A)-D(R)}(p.type,g.type)||this.Xa(p.doc,g.doc)),this.su(r),i=i!=null&&i;let c=t&&!i?this.ou():[],l=this.Za.size===0&&this.current&&!i?1:0,d=l!==this.Ya;return this.Ya=l,a.length!==0||d?{snapshot:new er(this.query,e.eu,s,a,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new ho,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach(t=>this.Ha=this.Ha.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ha=this.Ha.delete(t)),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=J(),this.eu.forEach(r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))});let t=[];return e.forEach(r=>{this.Za.has(r)||t.push(new mo(r))}),this.Za.forEach(r=>{e.has(r)||t.push(new po(r))}),t}uu(e){this.Ha=e.qs,this.Za=J();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return er.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Dl="SyncEngine",Zu=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},el=class{constructor(e){this.key=e,this.lu=!1}},tl=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new It(c=>Xp(c),Ro),this.Tu=new Map,this.Iu=new Set,this.du=new oe(j.comparator),this.Eu=new Map,this.Au=new ui,this.Ru={},this.Vu=new Map,this.mu=ci.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function VI(n,e,t=!0){let r=xm(n),i,s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Cm(r,e,t,!0),i}async function LI(n,e){let t=xm(n);await Cm(t,e,!0,!1)}async function Cm(n,e,t,r){let i=await vI(n.localStore,it(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await MI(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Im(n.remoteStore,i),c}async function MI(n,e,t,r,i){n.gu=(g,v,A)=>async function(D,k,B,M){let $=k.view.nu(B);$.Ds&&($=await rp(D.localStore,k.query,!1).then(({documents:w})=>k.view.nu(w,$)));let G=M&&M.targetChanges.get(k.targetId),z=M&&M.targetMismatches.get(k.targetId)!=null,U=k.view.applyChanges($,D.isPrimaryClient,G,z);return lp(D,k.targetId,U._u),U.snapshot}(n,g,v,A);let s=await rp(n.localStore,e,!0),a=new Xu(e,s.qs),c=a.nu(s.documents),l=oi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),d=a.applyChanges(c,n.isPrimaryClient,l);lp(n,t,d._u);let p=new Zu(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function FI(n,e,t){let r=H(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter(a=>!Ro(a,e))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Vu(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Al(r.remoteStore,i.targetId),nl(r,i.targetId)}).catch(ir)):(nl(r,i.targetId),await Vu(r.localStore,i.targetId,!0))}async function UI(n,e){let t=H(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Al(t.remoteStore,r.targetId))}async function BI(n,e,t){let r=WI(n);try{let i=await function(a,c){let l=H(a),d=pe.now(),p=c.reduce((A,R)=>A.add(R.key),J()),g,v;return l.persistence.runTransaction("Locally write mutations","readwrite",A=>{let R=Et(),D=J();return l.Os.getEntries(A,p).next(k=>{R=k,R.forEach((B,M)=>{M.isValidDocument()||(D=D.add(B))})}).next(()=>l.localDocuments.getOverlayedDocuments(A,R)).next(k=>{g=k;let B=[];for(let M of c){let $=Gw(M,g.get(M.key).overlayedDocument);$!=null&&B.push(new Tt(M.key,$,Gp($.value.mapValue),Mt.exists(!0)))}return l.mutationQueue.addMutationBatch(A,d,B,c)}).next(k=>{v=k;let B=k.applyToLocalDocumentSet(g,D);return l.documentOverlayCache.saveOverlays(A,k.batchId,B)})}).then(()=>({batchId:v.batchId,changes:tm(g)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(a,c,l){let d=a.Ru[a.currentUser.toKey()];d||(d=new oe(K)),d=d.insert(c,l),a.Ru[a.currentUser.toKey()]=d}(r,i.batchId,t),await gi(r,i.changes),await Do(r.remoteStore)}catch(i){let s=Cl(i,"Failed to persist write");t.reject(s)}}async function km(n,e){let t=H(n);try{let r=await gI(t.localStore,e);e.targetChanges.forEach((i,s)=>{let a=t.Eu.get(s);a&&(ee(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?ee(a.lu,14607):i.removedDocuments.size>0&&(ee(a.lu,42227),a.lu=!1))}),await gi(t,r,e)}catch(r){await ir(r)}}function up(n,e,t){let r=H(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Pu.forEach((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)}),function(a,c){let l=H(a);l.onlineState=c;let d=!1;l.queries.forEach((p,g)=>{for(let v of g.wa)v.va(c)&&(d=!0)}),d&&kl(l)}(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function $I(n,e,t){let r=H(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Eu.get(e),s=i&&i.key;if(s){let a=new oe(j.comparator);a=a.insert(s,He.newNoDocument(s,W.min()));let c=J().add(s),l=new Ys(W.min(),new Map,new oe(K),a,c);await km(r,l),r.du=r.du.remove(s),r.Eu.delete(e),Nl(r)}else await Vu(r.localStore,e,!1).then(()=>nl(r,e,t)).catch(ir)}async function jI(n,e){let t=H(n),r=e.batch.batchId;try{let i=await mI(t.localStore,e);Nm(t,r,null),Dm(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await gi(t,i)}catch(i){await ir(i)}}async function qI(n,e,t){let r=H(n);try{let i=await function(a,c){let l=H(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let p;return l.mutationQueue.lookupMutationBatch(d,c).next(g=>(ee(g!==null,37113),p=g.keys(),l.mutationQueue.removeMutationBatch(d,g))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,p,c)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p)).next(()=>l.localDocuments.getDocuments(d,p))})}(r.localStore,e);Nm(r,e,t),Dm(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await gi(r,i)}catch(i){await ir(i)}}function Dm(n,e){(n.Vu.get(e)||[]).forEach(t=>{t.resolve()}),n.Vu.delete(e)}function Nm(n,e,t){let r=H(n),i=r.Ru[r.currentUser.toKey()];if(i){let s=i.get(e);s&&(t?s.reject(t):s.resolve(),i=i.remove(e)),r.Ru[r.currentUser.toKey()]=i}}function nl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach(r=>{n.Au.containsKey(r)||Om(n,r)})}function Om(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Al(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Nl(n))}function lp(n,e,t){for(let r of t)r instanceof po?(n.Au.addReference(r.key,e),zI(n,r)):r instanceof mo?(L(Dl,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Om(n,r.key)):q(19791,{yu:r})}function zI(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(L(Dl,"New document in limbo: "+t),n.Iu.add(r),Nl(n))}function Nl(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new j(ie.fromString(e)),r=n.mu.next();n.Eu.set(r,new el(t)),n.du=n.du.insert(t,r),Im(n.remoteStore,new ai(it(Il(t.path)),r,"TargetPurposeLimboResolution",zn.ue))}}async function gi(n,e,t){let r=H(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach((c,l)=>{a.push(r.gu(l,e,t).then(d=>{var p;if((d||t)&&r.isPrimaryClient){let g=d?!d.fromCache:(p=t?.targetChanges.get(l.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){i.push(d);let g=Du.Es(l.targetId,d);s.push(g)}}))}),await Promise.all(a),r.hu.J_(i),await async function(l,d){let p=H(l);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",g=>C.forEach(d,v=>C.forEach(v.Is,A=>p.persistence.referenceDelegate.addReference(g,v.targetId,A)).next(()=>C.forEach(v.ds,A=>p.persistence.referenceDelegate.removeReference(g,v.targetId,A)))))}catch(g){if(!sr(g))throw g;L(bl,"Failed to update sequence numbers: "+g)}for(let g of d){let v=g.targetId;if(!g.fromCache){let A=p.Fs.get(v),R=A.snapshotVersion,D=A.withLastLimboFreeSnapshotVersion(R);p.Fs=p.Fs.insert(v,D)}}}(r.localStore,s))}async function GI(n,e){let t=H(n);if(!t.currentUser.isEqual(e)){L(Dl,"User change. New user:",e.toKey());let r=await vm(t.localStore,e);t.currentUser=e,function(s,a){s.Vu.forEach(c=>{c.forEach(l=>{l.reject(new V(P.CANCELLED,a))})}),s.Vu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await gi(t,r.Bs)}}function HI(n,e){let t=H(n),r=t.Eu.get(e);if(r&&r.lu)return J().add(r.key);{let i=J(),s=t.Tu.get(e);if(!s)return i;for(let a of s){let c=t.Pu.get(a);i=i.unionWith(c.view.tu)}return i}}function xm(n){let e=H(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=km.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=HI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=$I.bind(null,e),e.hu.J_=OI.bind(null,e.eventManager),e.hu.pu=xI.bind(null,e.eventManager),e}function WI(n){let e=H(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=jI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=qI.bind(null,e),e}var tr=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Co(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return pI(this.persistence,new Ou,e.initialUser,this.serializer)}Du(e){return new ro(ku.Vi,this.serializer)}bu(e){return new Lu}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};tr.provider={build:()=>new tr};var rl=class extends tr{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ee(this.persistence.referenceDelegate instanceof io,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new yu(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?$e.withCacheSize(this.cacheSizeBytes):$e.DEFAULT;return new ro(r=>io.Vi(r,t),this.serializer)}};var li=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>up(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=GI.bind(null,this.syncEngine),await NI(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new Ju}()}createDatastore(e){let t=Co(e.databaseInfo.databaseId),r=function(s){return new $u(s)}(e.databaseInfo);return function(s,a,c,l){return new Gu(s,a,c,l)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,i,s,a,c){return new Wu(r,i,s,a,c)}(this.localStore,this.datastore,e.asyncQueue,t=>up(this.syncEngine,t,0),function(){return oo.C()?new oo:new Mu}())}createSyncEngine(e,t){return function(i,s,a,c,l,d,p){let g=new tl(i,s,a,c,l,d);return p&&(g.fu=!0),g}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(i){let s=H(i);L(In,"RemoteStore shutting down."),s.Ia.add(5),await mi(s),s.Ea.shutdown(),s.Aa.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};li.provider={build:()=>new li};var go=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):_t("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout(()=>{this.muted||e(t)},0)}};var Gt="FirestoreClient",il=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=we.UNAUTHENTICATED,this.clientId=ei.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async a=>{L(Gt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(L(Gt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new nt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Cl(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}};async function kc(n,e){n.asyncQueue.verifyOperationInProgress(),L(Gt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async i=>{r.isEqual(i)||(await vm(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>{jt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then(()=>{L("Terminating Firestore due to IndexedDb database deletion completed successfully")}).catch(i=>{jt("Terminating Firestore due to IndexedDb database deletion failed",i)})}),n._offlineComponents=e}async function hp(n,e){n.asyncQueue.verifyOperationInProgress();let t=await KI(n);L(Gt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>op(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,i)=>op(e.remoteStore,i)),n._onlineComponents=e}async function KI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){L(Gt,"Using user provided OfflineComponentProvider");try{await kc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!function(i){return i.name==="FirebaseError"?i.code===P.FAILED_PRECONDITION||i.code===P.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(t))throw t;jt("Error using user provided cache. Falling back to memory cache: "+t),await kc(n,new tr)}}else L(Gt,"Using default OfflineComponentProvider"),await kc(n,new rl(void 0));return n._offlineComponents}async function Vm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(L(Gt,"Using user provided OnlineComponentProvider"),await hp(n,n._uninitializedComponentsProvider._online)):(L(Gt,"Using default OnlineComponentProvider"),await hp(n,new li))),n._onlineComponents}function QI(n){return Vm(n).then(e=>e.syncEngine)}async function sl(n){let e=await Vm(n),t=e.eventManager;return t.onListen=VI.bind(null,e.syncEngine),t.onUnlisten=FI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=LI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=UI.bind(null,e.syncEngine),t}function JI(n,e,t={}){let r=new nt;return n.asyncQueue.enqueueAndForget(async()=>function(s,a,c,l,d){let p=new go({next:v=>{p.Ou(),a.enqueueAndForget(()=>Pm(s,g)),v.fromCache&&l.source==="server"?d.reject(new V(P.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(v)},error:v=>d.reject(v)}),g=new fo(c,p,{includeMetadataChanges:!0,ka:!0});return Rm(s,g)}(await sl(n),n.asyncQueue,e,t,r)),r.promise}function Lm(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var dp=new Map;var Mm="firestore.googleapis.com",fp=!0,yo=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new V(P.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Mm,this.ssl=fp}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:fp;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=_m;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<hI)throw new V(P.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}cw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Lm((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new V(P.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new V(P.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new V(P.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},nr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new yo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new V(P.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new V(P.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new yo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Dc;switch(r.type){case"firstParty":return new Vc(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new V(P.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){let r=dp.get(t);r&&(L("ComponentProvider","Removing Datastore"),dp.delete(t),r.terminate())}(this),Promise.resolve()}};function YI(n,e,t,r={}){var i;n=yt(n,nr);let s=kt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;s&&(Ki(`https://${l}`),Qi("Firestore",!0)),a.host!==Mm&&a.host!==l&&jt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let d=Object.assign(Object.assign({},a),{host:l,ssl:s,emulatorOptions:r});if(!Ye(d,c)&&(n._setSettings(d),r.mockUserToken)){let p,g;if(typeof r.mockUserToken=="string")p=r.mockUserToken,g=we.MOCK_USER;else{p=td(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let v=r.mockUserToken.sub||r.mockUserToken.user_id;if(!v)throw new V(P.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new we(v)}n._authCredentials=new Nc(new js(p,g))}}var Ht=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Te=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ft(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(pi(t,n._jsonSchema))return new n(e,r||null,new j(ie.fromString(t.referencePath)))}};Te._jsonSchemaVersion="firestore/documentReference/1.0",Te._jsonSchema={type:fe("string",Te._jsonSchemaVersion),referencePath:fe("string")};var Ft=class n extends Ht{constructor(e,t,r){super(e,t,Il(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Te(this.firestore,null,new j(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function No(n,e,...t){if(n=_e(n),Ip("collection","path",e),n instanceof nr){let r=ie.fromString(e,...t);return Df(r),new Ft(n,null,r)}{if(!(n instanceof Te||n instanceof Ft))throw new V(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ie.fromString(e,...t));return Df(r),new Ft(n.firestore,null,r)}}function Ol(n,e,...t){if(n=_e(n),arguments.length===1&&(e=ei.newId()),Ip("doc","path",e),n instanceof nr){let r=ie.fromString(e,...t);return kf(r),new Te(n,null,new j(r))}{if(!(n instanceof Te||n instanceof Ft))throw new V(P.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ie.fromString(e,...t));return kf(r),new Te(n.firestore,n instanceof Ft?n.converter:null,new j(r))}}var pp="AsyncQueue",_o=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new ao(this,"async_queue_retry"),this.oc=()=>{let r=Cc();r&&L(pp,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=Cc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Cc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise(()=>{});let t=new nt;return this.uc(()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Zu.push(e),this.cc()))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!sr(e))throw e;L(pp,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_(()=>this.cc())}}uc(e){let t=this._c.then(()=>(this.nc=!0,e().catch(r=>{throw this.tc=r,this.nc=!1,_t("INTERNAL UNHANDLED ERROR: ",mp(r)),r}).then(r=>(this.nc=!1,r))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=Ku.createAndSchedule(this,e,t,r,s=>this.lc(s));return this.ec.push(i),i}ac(){this.tc&&q(47125,{hc:mp(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then(()=>{this.ec.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()})}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function mp(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function gp(n){return function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(n,["next","error","complete"])}var Wt=class extends nr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new _o,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new _o(e),this._firestoreClient=void 0,await e}}};function Fm(n,e){let t=typeof n=="object"?n:Zi(),r=typeof n=="string"?n:e||Ws,i=kr(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=ed("firestore");s&&YI(i,...s)}return i}function xl(n){if(n._terminated)throw new V(P.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||XI(n),n._firestoreClient}function XI(n){var e,t,r;let i=n._freezeSettings(),s=function(c,l,d,p){return new Bc(c,l,d,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Lm(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new il(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&function(c){let l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}}(n._componentsProvider))}var Ut=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(ke.fromBase64String(e))}catch(t){throw new V(P.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(ke.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(pi(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Ut._jsonSchemaVersion="firestore/bytes/1.0",Ut._jsonSchema={type:fe("string",Ut._jsonSchemaVersion),bytes:fe("string")};var hi=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new V(P.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Me(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var vo=class{constructor(e){this._methodName=e}};var Bt=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new V(P.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new V(P.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return K(this._lat,e._lat)||K(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(pi(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Bt._jsonSchemaVersion="firestore/geoPoint/1.0",Bt._jsonSchema={type:fe("string",Bt._jsonSchemaVersion),latitude:fe("number"),longitude:fe("number")};var $t=class n{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(pi(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new n(e.vectorValues);throw new V(P.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};$t._jsonSchemaVersion="firestore/vectorValue/1.0",$t._jsonSchema={type:fe("string",$t._jsonSchemaVersion),vectorValues:fe("object")};var ZI=/^__.*__$/,ol=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Tt(e,this.data,this.fieldMask,t,this.fieldTransforms):new wn(e,this.data,t,this.fieldTransforms)}};function Um(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw q(40011,{Ec:n})}}var al=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return wo(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Um(this.Ec)&&ZI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},cl=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Co(e)}Dc(e,t,r,i=!1){return new al({Ec:e,methodName:t,bc:r,path:Me.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Bm(n){let e=n._freezeSettings(),t=Co(n._databaseId);return new cl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function eE(n,e,t,r,i,s={}){let a=n.Dc(s.merge||s.mergeFields?2:0,e,t,i);qm("Data must be an object, but it was:",a,r);let c=$m(r,a),l,d;if(s.merge)l=new tt(a.fieldMask),d=a.fieldTransforms;else if(s.mergeFields){let p=[];for(let g of s.mergeFields){let v=nE(e,g,t);if(!a.contains(v))throw new V(P.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);iE(p,v)||p.push(v)}l=new tt(p),d=a.fieldTransforms.filter(g=>l.covers(g.field))}else l=null,d=a.fieldTransforms;return new ol(new Ge(c),l,d)}function tE(n,e,t,r=!1){return Vl(t,n.Dc(r?4:3,e))}function Vl(n,e){if(jm(n=_e(n)))return qm("Unsupported field value:",e,n),$m(n,e);if(n instanceof vo)return function(r,i){if(!Um(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return function(r,i){let s=[],a=0;for(let c of r){let l=Vl(c,i.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),s.push(l),a++}return{arrayValue:{values:s}}}(n,e)}return function(r,i){if((r=_e(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Bw(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=pe.fromDate(r);return{timestampValue:to(i.serializer,s)}}if(r instanceof pe){let s=new pe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:to(i.serializer,s)}}if(r instanceof Bt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Ut)return{bytesValue:hm(i.serializer,r._byteString)};if(r instanceof Te){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:Tl(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof $t)return function(a,c){return{mapValue:{fields:{[gl]:{stringValue:yl},[Gn]:{arrayValue:{values:a.toArray().map(d=>{if(typeof d!="number")throw c.wc("VectorValues must only contain numeric values.");return El(c.serializer,d)})}}}}}}(r,i);throw i.wc(`Unsupported field value: ${bo(r)}`)}(n,e)}function $m(n,e){let t={};return Mp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):En(n,(r,i)=>{let s=Vl(i,e.Vc(r));s!=null&&(t[r]=s)}),{mapValue:{fields:t}}}function jm(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof pe||n instanceof Bt||n instanceof Ut||n instanceof Te||n instanceof vo||n instanceof $t)}function qm(n,e,t){if(!jm(t)||!Ep(t)){let r=bo(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function nE(n,e,t){if((e=_e(e))instanceof hi)return e._internalPath;if(typeof e=="string")return zm(n,e);throw wo("Field path arguments must be of type string or ",n,!1,void 0,t)}var rE=new RegExp("[~\\*/\\[\\]]");function zm(n,e,t){if(e.search(rE)>=0)throw wo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new hi(...e.split("."))._internalPath}catch{throw wo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function wo(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(s||a)&&(l+=" (found",s&&(l+=` in field ${r}`),a&&(l+=` in document ${i}`),l+=")"),new V(P.INVALID_ARGUMENT,c+n+l)}function iE(n,e){return n.some(t=>t.isEqual(e))}var Io=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Te(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new ul(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Ll("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},ul=class extends Io{data(){return super.data()}};function Ll(n,e){return typeof e=="string"?zm(n,e):e instanceof hi?e._internalPath:e._delegate._internalPath}function Gm(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new V(P.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var di=class{},Eo=class extends di{};function Oo(n,e,...t){let r=[];e instanceof di&&r.push(e),r=r.concat(t),function(s){let a=s.filter(l=>l instanceof ll).length,c=s.filter(l=>l instanceof To).length;if(a>1||a>0&&c>0)throw new V(P.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(let i of r)n=i._apply(n);return n}var To=class n extends Eo{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return Wm(e._query,t),new Ht(e.firestore,e.converter,Zc(e._query,t))}_parse(e){let t=Bm(e.firestore);return function(s,a,c,l,d,p,g){let v;if(d.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new V(P.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){_p(g,p);let R=[];for(let D of g)R.push(yp(l,s,D));v={arrayValue:{values:R}}}else v=yp(l,s,g)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||_p(g,p),v=tE(c,a,g,p==="in"||p==="not-in");return de.create(d,p,v)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Ml(n,e,t){let r=e,i=Ll("where",n);return To._create(i,r,t)}var ll=class n extends di{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:We.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:(function(i,s){let a=i,c=s.getFlattenedFilters();for(let l of c)Wm(a,l),a=Zc(a,l)}(e._query,t),new Ht(e.firestore,e.converter,Zc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};var hl=class n extends Eo{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new n(e,t,r)}_apply(e){return new Ht(e.firestore,e.converter,Js(e._query,this._limit,this._limitType))}};function Hm(n){return uw("limit",n),hl._create("limit",n,"F")}function yp(n,e,t){if(typeof(t=_e(t))=="string"){if(t==="")throw new V(P.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Yp(e)&&t.indexOf("/")!==-1)throw new V(P.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ie.fromString(t));if(!j.isDocumentKey(r))throw new V(P.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Ff(n,new j(r))}if(t instanceof Te)return Ff(n,t._key);throw new V(P.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${bo(t)}.`)}function _p(n,e){if(!Array.isArray(n)||n.length===0)throw new V(P.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Wm(n,e){let t=function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new V(P.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new V(P.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var dl=class{convertValue(e,t="none"){switch(qt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return re(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(wt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw q(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return En(e,(i,s)=>{r[i]=this.convertValue(s,t)}),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Gn].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(a=>re(a.doubleValue));return new $t(s)}convertGeoPoint(e){return new Bt(re(e.latitude),re(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":let r=So(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(ri(e));default:return null}}convertTimestamp(e){let t=vt(e);return new pe(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ie.fromString(e);ee(ym(r),9688,{name:e});let i=new Ks(r.get(1),r.get(3)),s=new j(r.popFirst(5));return i.isEqual(t)||_t(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};function sE(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var dn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},fn=class n extends Io{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new jn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Ll("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new V(P.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};fn._jsonSchemaVersion="firestore/documentSnapshot/1.0",fn._jsonSchema={type:fe("string",fn._jsonSchemaVersion),bundleSource:fe("string","DocumentSnapshot"),bundleName:fe("string"),bundle:fe("string")};var jn=class extends fn{data(e={}){return super.data(e)}},pn=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new dn(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new jn(this._firestore,this._userDataWriter,r.key,r,new dn(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new V(P.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map(c=>{let l=new jn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new dn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}})}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(c=>s||c.type!==3).map(c=>{let l=new jn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new dn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),d=-1,p=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:oE(c.type),doc:l,oldIndex:d,newIndex:p}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new V(P.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ei.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach(s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function oE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return q(61501,{type:n})}}pn._jsonSchemaVersion="firestore/querySnapshot/1.0",pn._jsonSchema={type:fe("string",pn._jsonSchemaVersion),bundleSource:fe("string","QuerySnapshot"),bundleName:fe("string"),bundle:fe("string")};var fi=class extends dl{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ut(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Te(this.firestore,null,t)}};function Km(n){n=yt(n,Ht);let e=yt(n.firestore,Wt),t=xl(e),r=new fi(e);return Gm(n._query),JI(t,n._query).then(i=>new pn(e,r,n,i))}function Qm(n,e,t){n=yt(n,Te);let r=yt(n.firestore,Wt),i=sE(n.converter,e,t);return Ym(r,[eE(Bm(r),"setDoc",n._key,i,n.converter!==null,t).toMutation(n._key,Mt.none())])}function Jm(n){return Ym(yt(n.firestore,Wt),[new si(n._key,Mt.none())])}function Fl(n,...e){var t,r,i;n=_e(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||gp(e[a])||(s=e[a++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(gp(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[a+2]=(i=g.complete)===null||i===void 0?void 0:i.bind(g)}let l,d,p;if(n instanceof Te)d=yt(n.firestore,Wt),p=Il(n._key.path),l={next:g=>{e[a]&&e[a](aE(d,n,g))},error:e[a+1],complete:e[a+2]};else{let g=yt(n,Ht);d=yt(g.firestore,Wt),p=g._query;let v=new fi(d);l={next:A=>{e[a]&&e[a](new pn(d,v,g,A))},error:e[a+1],complete:e[a+2]},Gm(n._query)}return function(v,A,R,D){let k=new go(D),B=new fo(A,k,R);return v.asyncQueue.enqueueAndForget(async()=>Rm(await sl(v),B)),()=>{k.Ou(),v.asyncQueue.enqueueAndForget(async()=>Pm(await sl(v),B))}}(xl(d),p,c,l)}function Ym(n,e){return function(r,i){let s=new nt;return r.asyncQueue.enqueueAndForget(async()=>BI(await QI(r),i,s)),s.promise}(xl(n),e)}function aE(n,e,t){let r=t.docs.get(e._key),i=new fi(n);return new fn(n,i,e._key,r,new dn(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(i){rr=i})(xt),Ot(new Ue("firestore",(r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Wt(new Oc(r.getProvider("auth-internal")),new Lc(a,r.getProvider("app-check-internal")),function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new V(P.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ks(d.options.projectId,p)}(a,i),a);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c},"PUBLIC").setMultipleInstances(!0)),qe(Sf,Rf,e),qe(Sf,Rf,"esm2017")})();var Ul={apiKey:"AIzaSyCh4VQjzCQS9q6na3rLvGe0KK5izm1vECw",appId:"1:40954878823:web:969d0ef9cf84bce181adc2",authDomain:"impactful-fort-5tpdm.firebaseapp.com",messagingSenderId:"40954878823",projectId:"impactful-fort-5tpdm",projectNumber:"40954878823",storageBucket:"impactful-fort-5tpdm.firebasestorage.app",version:"2",firestoreDatabaseId:"marah-kfula-db"};var Bl=new URL(window.location.href);Bl.hostname==="127.0.0.1"&&(Bl.hostname="localhost",window.location.replace(Bl.toString()));var rg=Ba(Ul),wi=Fm(rg,Ul.firestoreDatabaseId),ct=wc(rg),Ii={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function Ei(n,e,t){let r=ct.currentUser,i={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:r?r.uid:null,email:r?r.email:null,emailVerified:r?r.emailVerified:null,isAnonymous:r?r.isAnonymous:null,tenantId:r?r.tenantId:null,providerInfo:r?r.providerData.map(s=>({providerId:s.providerId,email:s.email})):[]}};throw console.error("Firestore Error: ",JSON.stringify(i)),new Error(JSON.stringify(i))}var ce=[],bt=[],me=new URL(window.location.href).searchParams.get("day")||"",Ke=new URL(window.location.href).searchParams.get("story")||"",at="",Bo="",$o="",_i="daily",bn=!1,cr=[],Ti=[],bi=[],Uo=new Set,ql=new Map,xo=null,Vo=null;function ig(n=window.location){let e=new URL(n.href);return e.pathname==="/about"||e.pathname==="/about/"||e.searchParams.get("page")==="about"}var Go=ig()?"about":"reader";function Wl(){return new URL(window.location.href).searchParams.get("editor")==="1"}var jo=["\u05D0","\u05D1","\u05D2","\u05D3","\u05D4","\u05D5"],uE=["\u05DB\u05EA\u05D1\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4","\u05DB\u05EA\u05D1\u05D4 \u05E9\u05E0\u05D9\u05D9\u05D4","\u05DB\u05EA\u05D1\u05D4 \u05E9\u05DC\u05D9\u05E9\u05D9\u05EA","\u05DB\u05EA\u05D1\u05D4 \u05E8\u05D1\u05D9\u05E2\u05D9\u05EA","\u05DB\u05EA\u05D1\u05D4 \u05D7\u05DE\u05D9\u05E9\u05D9\u05EA","\u05DB\u05EA\u05D1\u05D4 \u05E9\u05D9\u05E9\u05D9\u05EA"],lE=["\u05D9\u05E0\u05D5\u05F3","\u05E4\u05D1\u05E8\u05F3","\u05DE\u05E8\u05E5","\u05D0\u05E4\u05E8\u05F3","\u05DE\u05D0\u05D9","\u05D9\u05D5\u05E0\u05D9","\u05D9\u05D5\u05DC\u05D9","\u05D0\u05D5\u05D2\u05F3","\u05E1\u05E4\u05D8\u05F3","\u05D0\u05D5\u05E7\u05F3","\u05E0\u05D5\u05D1\u05F3","\u05D3\u05E6\u05DE\u05F3"],zl={right:{field:"rightFeed",name:"\u05D0\u05D1\u05D9",isFemale:!1,sideKicker:"\u05DE\u05D4\u05E6\u05D3 \u05D4\u05D9\u05DE\u05E0\u05D9",img:"/images/avi-right.jpg?v=2"},left:{field:"leftFeed",name:"\u05E0\u05D5\u05E2\u05D4",isFemale:!0,sideKicker:"\u05DE\u05D4\u05E6\u05D3 \u05D4\u05DE\u05E8\u05DB\u05D6\u05D9-\u05E9\u05DE\u05D0\u05DC\u05D9",img:"/images/noa-left.jpg?v=2"},haredi:{field:"harediFeed",name:"\u05D7\u05E0\u05D9",isFemale:!0,sideKicker:"\u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05D7\u05E8\u05D3\u05D9\u05EA",img:"/images/chani-haredi.jpg?v=2"},arab:{field:"arabFeed",name:"\u05E8\u05D0\u05DE\u05D9",isFemale:!1,sideKicker:"\u05DE\u05D4\u05D6\u05D5\u05D5\u05D9\u05EA \u05D4\u05E2\u05E8\u05D1\u05D9\u05EA-\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05EA",img:"/images/rami-arab.jpg?v=2"},world:{field:"worldFeed",name:"\u05E7\u05DC\u05E8\u05D4 \u05DE\u05E4\u05E8\u05D9\u05D6",isFemale:!0,sideKicker:"\u05DE\u05D1\u05D8 \u05DE\u05D1\u05D7\u05D5\u05E5 \xB7 \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05D4\u05D0\u05D9\u05E8\u05D5\u05E4\u05D9\u05EA",clippingsCaption:"\u05D2\u05D6\u05D9\u05E8\u05D9 \u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05DE\u05D4\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D4\u05D0\u05D9\u05E8\u05D5\u05E4\u05D9\u05EA \u05D5\u05D4\u05D1\u05D9\u05E0\u05DC\u05D0\u05D5\u05DE\u05D9\u05EA (\u05D1\u05EA\u05E8\u05D2\u05D5\u05DD \u05DC\u05E2\u05D1\u05E8\u05D9\u05EA):",img:"/images/clara-world.jpg?v=1"}};function N(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function vi(n){let[e,t,r]=String(n||"").split("-").map(i=>Number(i));return!e||!t||!r?new Date:new Date(Date.UTC(e,t-1,r,12,0,0))}function sg(n){let e=n.getUTCFullYear(),t=String(n.getUTCMonth()+1).padStart(2,"0"),r=String(n.getUTCDate()).padStart(2,"0");return`${e}-${t}-${r}`}function Lo(n,e){let t=vi(n);return t.setUTCDate(t.getUTCDate()+e),sg(t)}function Mo(n){let[,e,t]=String(n||"").split("-");return!e||!t?n:`${Number(t)}.${Number(e)}`}function og(n){return!n||!/^\d{4}-\d{2}-\d{2}$/.test(String(n))?!1:vi(n).getUTCDay()===5}function yi(n){return n?n.editionType==="shabbat"||(Number(n.count)||0)>3?!0:n.editionType==="daily"?!1:og(n.day):!1}function Ho(){return _i==="shabbat"||ce.length>3||ce[0]?.editionType==="shabbat"?!0:_i==="daily"&&ce[0]?.editionType==="daily"?!1:og(me)&&_i!=="daily"}function ge(n){let e=document.getElementById("global-toast");e&&(e.textContent=n,e.classList.remove("hidden"),clearTimeout(window.__toastTimer),window.__toastTimer=setTimeout(()=>{e.classList.add("hidden")},3800))}function ag(){if(!Wl())return;let n=document.getElementById("iframe-auth-banner"),e=document.getElementById("open-external-auth-link");if(!n||!e)return;let t=new URL(window.location.href);t.hostname==="127.0.0.1"&&(t.hostname="localhost"),t.searchParams.set("editor","1"),e.href=t.toString(),n.classList.remove("hidden")}window.self!==window.top&&Wl()&&ag();async function qo(){if(ct.currentUser)return ct.currentUser;let n=new URL(window.location.href);if(n.hostname==="127.0.0.1")return n.hostname="localhost",window.location.replace(n.toString()),null;try{let e=new on;return e.setCustomParameters({prompt:"select_account"}),(await vc(ct,e)).user}catch(e){let t=e&&e.code?String(e.code):"";return(window.self!==window.top||t==="auth/unauthorized-domain")&&ag(),t!=="auth/popup-closed-by-user"&&t!=="auth/cancelled-popup-request"&&ge("\u05D4\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5\u05EA \u05DC\u05D0 \u05D4\u05D5\u05E9\u05DC\u05DE\u05D4. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D0\u05D5 \u05D5\u05D3\u05D0\u05D5 \u05E9\u05D7\u05DC\u05D5\u05E0\u05D5\u05EA \u05E7\u05D5\u05E4\u05E6\u05D9\u05DD \u05DE\u05D0\u05D5\u05E9\u05E8\u05D9\u05DD \u05D1\u05DB\u05E8\u05D5\u05DD."),null}}function hE(n){let e=new URL(window.location.origin+"/"),t=n&&n.editionDay||me;return t&&e.searchParams.set("day",t),n&&n.id&&e.searchParams.set("story",n.id),e.toString()}function cg(){if(Go==="about")return;let n=new URL(window.location.href);n.pathname="/",n.searchParams.delete("page"),me&&n.searchParams.set("day",me),Ke?n.searchParams.set("story",Ke):n.searchParams.delete("story"),window.history.replaceState({},"",n.toString())}async function Xm(n){if(navigator.clipboard&&navigator.clipboard.writeText)try{return await navigator.clipboard.writeText(n),!0}catch{}let e=document.createElement("textarea");e.value=n,e.setAttribute("readonly","true"),e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();let t=!1;try{t=document.execCommand("copy")}catch{}return document.body.removeChild(e),t}function Zm(n,e="\u2713 \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7!"){n&&(n.dataset.originalLabel||(n.dataset.originalLabel=n.textContent.trim()),n.textContent=e,n.classList.add("is-copied"),clearTimeout(n.__copyFeedbackTimer),n.__copyFeedbackTimer=setTimeout(()=>{n.classList.remove("is-copied"),n.dataset.originalLabel&&(n.textContent=n.dataset.originalLabel)},2600))}function ug(n){return Array.isArray(n)?n.filter(e=>e&&(e.headline||e.quote)):[]}function dE(n){let e=String(n||"").trim();return e?/^(בהיעדר|הנושא לא|לא נמצאו)/.test(e)?e:`\u05DE\u05E7\u05D5\u05E8\u05D5\u05EA: ${e}`:""}function fE(n,{forPrint:e=!1}={}){let t=ug(n);return t.length?t.map(r=>{let i=r.quote;return`
      <div class="press-clipping">
        <div class="clipping-outlet-bar">
          <span class="clipping-outlet-name">${N(r.outlet)}</span>
          ${r.stanceTag?`<span class="clipping-stance">${N(r.stanceTag)}</span>`:""}
        </div>
        <h5 class="clipping-headline">\u05F4${N(r.headline)}\u05F4</h5>
        ${i?`<blockquote class="clipping-quote">\u05F4${N(i)}\u05F4</blockquote>`:""}
        ${!e&&r.url?`<a class="clipping-link" href="${N(r.url)}" target="_blank" rel="noopener noreferrer">\u05DC\u05E7\u05E8\u05D9\u05D0\u05EA \u05D4\u05D9\u05D3\u05D9\u05E2\u05D4 \u05D4\u05DE\u05DC\u05D0\u05D4 \u05D1\u05DE\u05E7\u05D5\u05E8 \u2197</a>`:""}
      </div>
    `}).join(""):""}function Kt(n,e,{forPrint:t=!1}={}){let r=zl[e]||zl.right,i=n[r.field]||{},s=r.isFemale?"\u05E9\u05DC\u05D4":"\u05E9\u05DC\u05D5",a=r.isFemale?"\u05D0\u05E6\u05DC\u05D4":"\u05D0\u05E6\u05DC\u05D5",c=ug(i.quotes),l=r.clippingsCaption||`\u05D2\u05D6\u05D9\u05E8\u05D9 \u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05D5\u05E6\u05D9\u05D8\u05D5\u05D8\u05D9\u05DD \u05DE\u05D9\u05DC\u05D5\u05DC\u05D9\u05D9\u05DD \u05DE\u05EA\u05D5\u05DA \u05D4\u05E4\u05D9\u05D3 \u05E9\u05DC ${r.name}:`,d=dE(i.outletsSummary);return`
    <div class="exposure-column">
      <div class="exposure-persona-banner">
        <div class="exposure-portrait-box">
          <img src="${r.img}" alt="${r.name}" class="exposure-portrait-img" />
        </div>
        <div>
          <div class="rubric-kicker" style="margin-bottom:2px">${r.sideKicker}</div>
          <h4 class="exposure-title">\u05DE\u05D4 ${r.name} \u05E8\u05D5\u05D0\u05D4 \u05D1\u05E4\u05D9\u05D3 ${s}</h4>
          ${d?`<div class="exposure-outlets-line">${N(d)}</div>`:""}
        </div>
      </div>

      <p class="exposure-narrative">${N(i.summary||"")}</p>

      <div class="exposure-insights-stack">
        <div class="exposure-insight-item">
          <div class="insight-label">\u05DE\u05D4 \u05DB\u05DE\u05E2\u05D8 \u05DC\u05D0 \u05DE\u05D5\u05E4\u05D9\u05E2 ${a} \u05D1\u05E4\u05D9\u05D3 (\u05D4\u05E9\u05D8\u05D7 \u05D4\u05DE\u05EA)</div>
          <p>${N(i.blindspot||"")}</p>
        </div>
        <div class="exposure-insight-item">
          <div class="insight-label">\u05DE\u05D4 \u05D1\u05D0\u05DE\u05EA \u05DB\u05D5\u05D0\u05D1 \u05D5\u05DE\u05D3\u05D0\u05D9\u05D2 \u05DE\u05EA\u05D7\u05EA \u05DC\u05DB\u05D5\u05EA\u05E8\u05D5\u05EA</div>
          <p>${N(i.pain||"")}</p>
        </div>
      </div>

      ${c.length>0?`<div class="clippings-header">${N(l)}</div>
             <div class="clippings-stack">
               ${fE(c,{forPrint:t})}
             </div>`:""}
    </div>
  `}var ur=[1,1.15,1.3],x={storyId:null,status:"idle",speedIdx:0,currentTime:0,duration:0,audioEl:null};function $l(n){if(!Number.isFinite(n)||n<0)return"00:00";let e=Math.floor(n),t=Math.floor(e/60),r=e%60;return`${String(t).padStart(2,"0")}:${String(r).padStart(2,"0")}`}function eg(){if(x.audioEl)return x.audioEl;let n=new Audio;return n.preload="auto",n.addEventListener("playing",()=>{x.storyId&&(x.status="playing",Oe())}),n.addEventListener("canplay",()=>{x.storyId&&x.status==="loading"&&!n.paused&&(x.status="playing",Oe())}),n.addEventListener("pause",()=>{!x.storyId||n.ended||x.status==="playing"&&(x.status="paused",Oe())}),n.addEventListener("timeupdate",()=>{x.currentTime=n.currentTime||0,Number.isFinite(n.duration)&&n.duration>0&&(x.duration=n.duration),zo()}),n.addEventListener("loadedmetadata",()=>{Number.isFinite(n.duration)&&n.duration>0&&(x.duration=n.duration,zo())}),n.addEventListener("ended",()=>{x.status="paused",x.currentTime=0,n.currentTime=0,Oe()}),n.addEventListener("error",()=>{if(!x.storyId)return;let e=ce.find(t=>t.id===x.storyId);e&&lg(e)||(Ai(),ge("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D4\u05D9\u05D4 \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05D0\u05EA \u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4 \u05DB\u05E8\u05D2\u05E2. \u05E0\u05E1\u05D5 \u05E9\u05D5\u05D1 \u05D1\u05E2\u05D5\u05D3 \u05E8\u05D2\u05E2."))}),x.audioEl=n,n}function pE(n){let e=Ho()||n?.editionType==="shabbat";return[`\u05DE\u05E8\u05D0\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4. ${n.category||""}. ${n.title||""}. \u05DE\u05D3\u05D3 \u05E4\u05E2\u05E8 \u05D4\u05DE\u05E6\u05D9\u05D0\u05D5\u05EA: ${n.gapScore||75} \u05D0\u05D7\u05D5\u05D6\u05D9\u05DD.`,`\u05D4\u05D3\u05D9\u05D5\u05D5\u05D7 \u05D4\u05E2\u05D5\u05D1\u05D3\u05EA\u05D9 \u05D4\u05DE\u05D5\u05E1\u05DB\u05DD: ${(n.agreedFacts||[]).join(" ")}`,n.disputedFacts?`\u05D1\u05DE\u05D7\u05DC\u05D5\u05E7\u05EA \u05E2\u05D5\u05D1\u05D3\u05EA\u05D9\u05EA: ${n.disputedFacts}`:"",n.rightFeed?.summary?`\u05DE\u05D4 \u05D0\u05D1\u05D9 \u05E8\u05D5\u05D0\u05D4 \u05D1\u05E4\u05D9\u05D3 \u05E9\u05DC\u05D5 \u05DE\u05D9\u05DE\u05D9\u05DF: ${n.rightFeed.summary}`:"",n.leftFeed?.summary?`\u05DE\u05D4 \u05E0\u05D5\u05E2\u05D4 \u05E8\u05D5\u05D0\u05D4 \u05D1\u05E4\u05D9\u05D3 \u05E9\u05DC\u05D4 \u05DE\u05D4\u05DE\u05E8\u05DB\u05D6 \u05E9\u05DE\u05D0\u05DC: ${n.leftFeed.summary}`:"",n.commonGround?`${e?"\u05E1\u05D1\u05D9\u05D1 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA":"\u05D4\u05DE\u05E9\u05DA \u05DC\u05E9\u05D9\u05D7\u05EA \u05D0\u05DE\u05EA"}: ${n.commonGround}`:"",n.shabbatQuestion?`${e?"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA":"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05DC\u05E9\u05D9\u05D7\u05EA \u05D0\u05DE\u05EA"}: ${n.shabbatQuestion}`:""].filter(Boolean).join(" ")}function lg(n){if(!("speechSynthesis"in window))return!1;try{window.speechSynthesis.cancel();let e=new SpeechSynthesisUtterance(pE(n));e.lang="he-IL",e.rate=.92*ur[x.speedIdx],e.pitch=.85;let t=window.speechSynthesis.getVoices()||[],r=t.find(i=>/he[-_]/i.test(i.lang)&&/avri|male/i.test(i.name))||t.find(i=>/he[-_]/i.test(i.lang));return r&&(e.voice=r),e.onend=()=>{x.status="idle",x.storyId=null,Oe()},x.storyId=n.id,x.status="fallback",window.speechSynthesis.speak(e),Oe(),!0}catch{return!1}}function Ai(){if(x.audioEl)try{x.audioEl.pause(),x.audioEl.removeAttribute("src"),x.audioEl.load()}catch{}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}x.storyId=null,x.status="idle",x.currentTime=0,x.duration=0,Oe()}async function tg(n){let e=ce.find(i=>i.id===n);if(!e)return;if(x.storyId===n){if(x.status==="fallback"&&"speechSynthesis"in window){window.speechSynthesis.paused?window.speechSynthesis.resume():window.speechSynthesis.speaking?window.speechSynthesis.pause():Ai(),Oe();return}let i=eg();if(x.status==="playing"||x.status==="loading"){i.pause(),x.status="paused",Oe();return}if(x.status==="paused"&&i.src){x.status="playing",Oe(),i.play().catch(()=>{});return}}if("speechSynthesis"in window)try{window.speechSynthesis.cancel()}catch{}let t=eg();try{t.pause()}catch{}let r=`/api/stories/${encodeURIComponent(n)}/audio`;x.storyId=n,x.status="loading",x.currentTime=0,x.duration=0,Oe(),t.src=r,t.playbackRate=ur[x.speedIdx];try{await t.play(),x.status="playing",Oe()}catch(i){if(i&&i.name==="AbortError")return;lg(e)||(Ai(),ge("\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D4\u05D9\u05D4 \u05DC\u05D4\u05E4\u05E2\u05D9\u05DC \u05D0\u05EA \u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4."))}}function mE(){x.speedIdx=(x.speedIdx+1)%ur.length;let n=ur[x.speedIdx];x.audioEl&&(x.audioEl.playbackRate=n),Oe()}function zo(){let n=x.storyId;if(!n)return;let e=document.getElementById(`audio-progress-fill-${n}`),t=document.getElementById(`audio-time-label-${n}`),r=x.duration,i=x.currentTime;if(e){let s=r>0?Math.min(100,Math.max(0,i/r*100)):0;e.style.width=`${s.toFixed(1)}%`}t&&(t.textContent=r>0?`${$l(i)} / ${$l(r)}`:$l(i))}function Oe(){document.querySelectorAll("[data-listen-story]").forEach(n=>{let e=n.getAttribute("data-listen-story"),t=e&&x.storyId===e&&x.status!=="idle";n.classList.toggle("is-active",!!t),t?x.status==="loading"?n.textContent="\u25CC \u05E4\u05D5\u05EA\u05D7 \u05D4\u05E7\u05E8\u05D0\u05D4...":x.status==="playing"||x.status==="fallback"?n.textContent="\u23F8 \u05D4\u05E9\u05D4\u05D4 \u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA":n.textContent="\u25B6 \u05D4\u05DE\u05E9\u05DA \u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA":n.textContent="\u25B6 \u05E9\u05DE\u05D9\u05E2\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4"}),document.querySelectorAll(".article-audio-bar").forEach(n=>{let e=n.getAttribute("data-audio-bar-story"),t=e&&x.storyId===e&&x.status!=="idle";if(n.classList.toggle("hidden",!t),!t)return;let r=n.querySelector("[data-audio-playpause]"),i=n.querySelector("[data-audio-status]"),s=n.querySelector("[data-audio-speed]");r&&(r.textContent=x.status==="playing"||x.status==="loading"||x.status==="fallback"?"\u23F8 \u05D4\u05E9\u05D4\u05D4":"\u25B6 \u05D4\u05DE\u05E9\u05DA"),i&&(x.status==="loading"?i.textContent="\u05D8\u05D5\u05E2\u05DF \u05D4\u05E7\u05E8\u05D0\u05D4 \u05DE\u05D5\u05DB\u05E0\u05D4...":x.status==="playing"||x.status==="fallback"?i.textContent="\u05DE\u05E7\u05E8\u05D9\u05D0 \u05DB\u05E2\u05EA \u05D0\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4":i.textContent="\u05D4\u05D4\u05E7\u05E8\u05D0\u05D4 \u05DE\u05D5\u05E9\u05D4\u05D9\u05EA"),s&&(s.textContent=`\u05DE\u05D4\u05D9\u05E8\u05D5\u05EA ${ur[x.speedIdx]}\xD7`),zo()})}function jl({isShabbat:n,isFirstPage:e,storyOrdLabel:t,totalStories:r}){let i=$o||(n?"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA":"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D9\u05D5\u05DE\u05D9"),s=Bo||(n?"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA \xB7 \u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05E9\u05D1\u05D5\u05E2":"\u05DE\u05D4\u05D3\u05D5\u05E8\u05EA \u05E1\u05D5\u05E3 \u05D4\u05D9\u05D5\u05DD");return`
    <header class="print-page-masthead ${n?"is-shabbat":""} ${e?"is-first-page":"is-inner-page"}">
      <div class="print-masthead-centerpiece">
        ${n?'<div class="print-masthead-shabbat-ribbon">\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA \xB7 \u05DE\u05D5\u05E1\u05E3 \u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05E9\u05D1\u05D5\u05E2</div>':""}
        <div class="print-masthead-logo">\u05DE\u05B7\u05E8\u05B0\u05D0\u05B8\u05D4 \u05DB\u05B0\u05BC\u05E4\u05D5\u05BC\u05DC\u05B8\u05D4</div>
      </div>
      <div class="print-masthead-dateline">
        <span>${N(i)}</span>
        <span class="print-masthead-edition">${N(s)}</span>
        <span class="print-masthead-folio" data-print-folio="1" data-story-ord="${N(t)}" data-total-stories="${r}">${N(t)} \u05DE\u05EA\u05D5\u05DA ${r}</span>
      </div>
    </header>
  `}function gE(n,e,t,r){let i=uE[e]||`\u05DB\u05EA\u05D1\u05D4 ${e+1}`,s=n.agreedFacts||[],a=Math.ceil(s.length/2),c=(z,U)=>`
    <p class="news-fact-paragraph">
      <span class="fact-hebrew-letter">${jo[U]||U+1}.</span>
      ${N(z)}
    </p>
  `,l=s.slice(0,a).map((z,U)=>c(z,U)).join(""),d=s.slice(a).map((z,U)=>c(z,a+U)).join(""),p=d.length>0?`<div class="newspaper-fact-col">${l}</div><div class="newspaper-fact-col">${d}</div>`:`<div class="newspaper-fact-col">${l}</div>`,v=(n.gapFactors||[]).map((z,U)=>`${jo[U]||U+1}. ${N(z.title)}: ${Number(z.score)}%`).join(" \xB7 "),A=`
    <div class="print-atomic-block print-block-part-a" data-block-kind="part-a">
      <div class="print-story-header">
        <div>
          <div class="rubric-kicker">
            ${N(i)} \u05DE\u05EA\u05D5\u05DA ${t} \xB7 ${N(n.category)}
          </div>
          <h2 class="print-story-headline">${N(n.title)}</h2>
        </div>
        <div class="print-gap-box">
          <div class="print-gap-label">\u05DE\u05D3\u05D3 \u05E4\u05E2\u05E8 \u05D4\u05DE\u05E6\u05D9\u05D0\u05D5\u05EA</div>
          <div class="print-gap-score">${Number(n.gapScore)}% \xB7 ${N(n.gapLabel||"\u05E4\u05E2\u05E8 \u05D2\u05D1\u05D5\u05D4")}</div>
          ${v?`<div class="print-gap-factors">${v}</div>`:""}
        </div>
      </div>

      <section class="print-facts-section">
        <div class="print-section-head">
          <h3>\u05D0. \u05D4\u05D3\u05D9\u05D5\u05D5\u05D7 \u05D4\u05E2\u05D5\u05D1\u05D3\u05EA\u05D9 \u05D4\u05DE\u05D5\u05E1\u05DB\u05DD</h3>
          <span>\u05E2\u05D5\u05D1\u05D3\u05D5\u05EA \u05DE\u05EA\u05D5\u05E2\u05D3\u05D5\u05EA \u05D4\u05DE\u05D5\u05E4\u05D9\u05E2\u05D5\u05EA \u05D1\u05DB\u05DC \u05DB\u05DC\u05D9 \u05D4\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u2014 \u05DC\u05DC\u05D0 \u05E4\u05E8\u05E9\u05E0\u05D5\u05EA</span>
        </div>
        <div class="newspaper-two-cols">${p}</div>
        ${n.disputedFacts?`<div class="disputed-footnote"><strong>\u05D1\u05DE\u05D7\u05DC\u05D5\u05E7\u05EA \u05E2\u05D5\u05D1\u05D3\u05EA\u05D9\u05EA:</strong> ${N(n.disputedFacts)}</div>`:""}
      </section>
    </div>
  `,R=`
    <div class="print-atomic-block print-block-part-b-main" data-block-kind="part-b-main">
      <div class="print-major-divider" aria-hidden="true"></div>
      <div class="print-coverage-band-header">
        <h3>\u05D1. \u05D4\u05E1\u05D9\u05E7\u05D5\u05E8 \u05D4\u05D7\u05D3\u05E9\u05D5\u05EA\u05D9 \u05DE\u05DB\u05DC \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD \u2014 \u05D0\u05D5\u05EA\u05D5 \u05D0\u05D9\u05E8\u05D5\u05E2 \u05D1\u05E2\u05D5\u05DC\u05DE\u05D5\u05EA \u05E9\u05D5\u05E0\u05D9\u05DD</h3>
        <span>\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05DE\u05DC\u05D0\u05D4 \u05D1\u05D9\u05DF \u05D4\u05DE\u05E1\u05D2\u05D5\u05E8, \u05D4\u05E9\u05D8\u05D7\u05D9\u05DD \u05D4\u05DE\u05EA\u05D9\u05DD \u05D5\u05D2\u05D6\u05D9\u05E8\u05D9 \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05D1\u05DB\u05DC \u05E6\u05D3</span>
      </div>
      <div class="persona-exposure-dual print-dual-cols">
        ${Kt(n,"right",{forPrint:!0})}
        ${Kt(n,"left",{forPrint:!0})}
      </div>
    </div>
  `,D=[];n.harediFeed&&n.harediFeed.summary&&D.push("haredi"),n.arabFeed&&n.arabFeed.summary&&D.push("arab"),n.worldFeed&&n.worldFeed.summary&&D.push("world");let k="";if(D.length>0){let z=D.map(w=>zl[w].name).join(", "),U=D.length===1?"print-extras-cols-1":D.length===3?"print-extras-cols-3":"print-extras-cols-2";k=`
      <div class="print-atomic-block print-block-part-b-extras" data-block-kind="part-b-extras">
        <div class="print-extras-subbanner">
          <strong>\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05D1\u05D8 \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA \u05D1\u05E1\u05D9\u05E7\u05D5\u05E8 \u05D4\u05D0\u05D9\u05E8\u05D5\u05E2 (${N(z)})</strong>
          <span>\u05DE\u05E1\u05D2\u05D5\u05E8 \u05D4\u05E1\u05D9\u05E4\u05D5\u05E8, \u05D4\u05E9\u05D8\u05D7\u05D9\u05DD \u05D4\u05DE\u05EA\u05D9\u05DD \u05D5\u05D2\u05D6\u05D9\u05E8\u05D9 \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05D1\u05DB\u05DC \u05D6\u05D5\u05D5\u05D9\u05EA</span>
        </div>
        <div class="print-extras-full-grid ${U}">
          ${D.map(w=>Kt(n,w,{forPrint:!0})).join("")}
        </div>
      </div>
    `}let B=r?"\u05D2. \u05E1\u05D1\u05D9\u05D1 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA \u2014 \u05DE\u05D4 \u05E8\u05D5\u05D0\u05D9\u05DD \u05DB\u05E9\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA?":"\u05D2. \u05D4\u05DE\u05E9\u05DA \u05DC\u05E9\u05D9\u05D7\u05EA \u05D0\u05DE\u05EA \u2014 \u05DE\u05D4 \u05E8\u05D5\u05D0\u05D9\u05DD \u05DB\u05E9\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA?",M=r?"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05D1\u05D0\u05DE\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05D0\u05D5\u05DC \u05E1\u05D1\u05D9\u05D1 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA:":"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05D1\u05D0\u05DE\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05D0\u05D5\u05DC \u05D1\u05E9\u05D9\u05D7\u05EA \u05D0\u05DE\u05EA:",$=r?"\u05DE\u05B7\u05E8\u05B0\u05D0\u05B8\u05D4 \u05DB\u05B0\u05BC\u05E4\u05D5\u05BC\u05DC\u05B8\u05D4 \u2014 \u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D3\u05E4\u05D5\u05E1 \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA \xB7 \u05DE\u05D9\u05D6\u05DD \u05D7\u05D1\u05E8\u05EA\u05D9 \u05E2\u05E6\u05DE\u05D0\u05D9 \u05DC\u05DC\u05D0 \u05DE\u05D8\u05E8\u05D5\u05EA \u05E8\u05D5\u05D5\u05D7":"\u05DE\u05B7\u05E8\u05B0\u05D0\u05B8\u05D4 \u05DB\u05B0\u05BC\u05E4\u05D5\u05BC\u05DC\u05B8\u05D4 \u2014 \u05DE\u05D4\u05D3\u05D5\u05E8\u05EA \u05D3\u05E4\u05D5\u05E1 \u05E9\u05DC \u05D4\u05D9\u05D5\u05DE\u05D5\u05DF \xB7 \u05DE\u05D9\u05D6\u05DD \u05D7\u05D1\u05E8\u05EA\u05D9 \u05E2\u05E6\u05DE\u05D0\u05D9 \u05DC\u05DC\u05D0 \u05DE\u05D8\u05E8\u05D5\u05EA \u05E8\u05D5\u05D5\u05D7",G=`
    <div class="print-atomic-block print-block-part-c" data-block-kind="part-c">
      <div class="print-major-divider print-major-divider-before-c" aria-hidden="true"></div>
      <footer class="print-part-c-box">
        <div>
          <h3 class="synthesis-heading">${B}</h3>
          <p class="synthesis-text">${N(n.commonGround||"")}</p>
        </div>
        ${n.shabbatQuestion?`<div class="shabbat-question-callout">
                <div class="shabbat-question-kicker">${M}</div>
                <p class="shabbat-question-text">\u05F4${N(n.shabbatQuestion)}\u05F4</p>
              </div>`:""}
      </footer>
      ${e===t-1?`<div class="print-edition-footer">
               <span>${$}</span>
               <span>\u05DC\u05E7\u05E8\u05D9\u05D0\u05D4 \u05D0\u05D9\u05E0\u05D8\u05E8\u05D0\u05E7\u05D8\u05D9\u05D1\u05D9\u05EA \u05D5\u05E7\u05D9\u05E9\u05D5\u05E8\u05D9\u05DD \u05DC\u05DB\u05EA\u05D1\u05D5\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8: ${N(window.location.origin)}</span>
             </div>`:""}
    </div>
  `;return{ordLabel:i,title:n.title||"",blocksHtml:[A,R,k,G].filter(Boolean)}}function hg(){let n=document.getElementById("print-edition-sheet");if(!n)return!1;let e=Ho(),t=e?6:3,r=ce.slice(0,t);if(!r.length)return n.innerHTML="",!1;let i=r.map((c,l)=>gE(c,l,r.length,e));n.classList.add("is-measuring-print");let s=[];try{n.innerHTML=`
      <div id="print-a4-ruler" style="height:267mm;width:100%"></div>
      <div id="print-measure-first-masthead">${jl({isShabbat:e,isFirstPage:!0,storyOrdLabel:i[0].ordLabel,totalStories:r.length})}</div>
      <div id="print-measure-inner-masthead">${jl({isShabbat:e,isFirstPage:!1,storyOrdLabel:i[0].ordLabel,totalStories:r.length})}</div>
      <div id="print-measure-cont-bar">
        <div class="print-story-cont-strip">
          <span>\u05D4\u05DE\u05E9\u05DA \u05DB\u05EA\u05D1\u05D4 \u05E8\u05D0\u05E9\u05D5\u05E0\u05D4: ${N(i[0].title)}</span>
          <span>\u05D4\u05DE\u05E9\u05DA \u05D4\u05DB\u05EA\u05D1\u05D4</span>
        </div>
      </div>
      <div id="print-measure-staging"></div>
    `;let c=document.getElementById("print-a4-ruler")?.getBoundingClientRect().height||1008,l=document.getElementById("print-measure-first-masthead")?.getBoundingClientRect().height||86,d=document.getElementById("print-measure-inner-masthead")?.getBoundingClientRect().height||66,p=document.getElementById("print-measure-cont-bar")?.getBoundingClientRect().height||24,g=document.getElementById("print-measure-staging"),v=A=>{let R=A.getBoundingClientRect(),D=window.getComputedStyle(A);return R.height+(parseFloat(D.marginTop)||0)+(parseFloat(D.marginBottom)||0)};i.forEach(A=>{g.innerHTML=A.blocksHtml.join("");let R=Array.from(g.children),D=s.length===0,k=c-(D?l:d),B=c-d-p;if(R.length>=2){let z=v(R[0]),U=v(R[1]);if(z+U>k){R[0].classList.add("is-tight-print"),R[1].classList.add("is-tight-print");let w=v(R[0]),m=v(R[1]);w+m>k&&(R[0].classList.remove("is-tight-print"),U>B?R[1].classList.add("is-tight-print"):R[1].classList.remove("is-tight-print"))}}if(R.length===4){let z=v(R[2]),U=v(R[3]);if(z+U>B){R[2].classList.add("is-tight-print"),R[3].classList.add("is-tight-print");let w=v(R[2]),m=v(R[3]);w+m>B&&(R[2].classList.remove("is-tight-print"),R[3].classList.remove("is-tight-print"))}}R.forEach((z,U)=>{let w=U===0?k:B;v(z)>w&&z.classList.add("is-tight-print")});let M={isFirstPage:s.length===0,isContinuation:!1,ordLabel:A.ordLabel,storyTitle:A.title,blocksHtml:[]},$=0,G=M.isFirstPage?c-l:c-d;R.forEach(z=>{let U=v(z);M.blocksHtml.length>0&&$+U>G?(s.push(M),M={isFirstPage:!1,isContinuation:!0,ordLabel:A.ordLabel,storyTitle:A.title,blocksHtml:[z.outerHTML]},$=U,G=B):(M.blocksHtml.push(z.outerHTML),$+=U)}),M.blocksHtml.length>0&&s.push(M)})}finally{n.classList.remove("is-measuring-print")}let a=s.length;return n.innerHTML=s.map((c,l)=>{let d=jl({isShabbat:e,isFirstPage:c.isFirstPage,storyOrdLabel:c.ordLabel,totalStories:r.length}),p=c.isContinuation?`<div class="print-story-cont-strip">
             <span>\u05D4\u05DE\u05E9\u05DA ${N(c.ordLabel)}: ${N(c.storyTitle)}</span>
             <span>\u05D4\u05DE\u05E9\u05DA \u05D4\u05DB\u05EA\u05D1\u05D4</span>
           </div>`:"";return`
        <section class="print-a4-page ${l===a-1?"is-last-print-page":""}" data-print-page-num="${l+1}">
          ${d}
          <div class="print-page-body">
            ${p}
            ${c.blocksHtml.join("")}
          </div>
        </section>
      `}).join(""),n.querySelectorAll('[data-print-folio="1"]').forEach((c,l)=>{let d=c.getAttribute("data-story-ord")||"",p=c.getAttribute("data-total-stories")||"";c.textContent=`${d} \u05DE\u05EA\u05D5\u05DA ${p} \xB7 \u05E2\u05DE\u05D5\u05D3 ${l+1} \u05DE\u05EA\u05D5\u05DA ${a}`}),!0}function yE(){if(mg(),(x.status==="playing"||x.status==="fallback")&&(x.audioEl&&x.audioEl.pause(),"speechSynthesis"in window))try{window.speechSynthesis.cancel()}catch{}if(!hg()){ge("\u05D4\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E2\u05D3\u05D9\u05D9\u05DF \u05E0\u05D8\u05E2\u05DF \u2014 \u05E0\u05E1\u05D5 \u05DC\u05D4\u05D3\u05E4\u05D9\u05E1 \u05E9\u05D5\u05D1 \u05D1\u05E2\u05D5\u05D3 \u05E9\u05E0\u05D9\u05D9\u05D4.");return}requestAnimationFrame(()=>{window.print()})}window.addEventListener("beforeprint",()=>{hg()});function _E(n){let e=!!(n.harediFeed&&n.harediFeed.summary),t=!!(n.arabFeed&&n.arabFeed.summary),r=!!(n.worldFeed&&n.worldFeed.summary);if(!e&&!t&&!r)return"";let i=ql.get(n.id)||new Set,s=e&&i.has("haredi"),a=t&&i.has("arab"),c=r&&i.has("world"),l=(s?1:0)+(a?1:0)+(c?1:0),d=l===1?"single-extra-col":l===3?"triple-extra-col":"";return`
    <div class="extra-perspectives-bar" aria-label="\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05D1\u05D8 \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA">
      <div class="extra-perspectives-label">
        <span>\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05DE\u05D1\u05D8 \u05E0\u05D5\u05E1\u05E4\u05D5\u05EA \u05E2\u05DC \u05D4\u05D0\u05D9\u05E8\u05D5\u05E2:</span>
      </div>
      <div class="extra-perspectives-chips">
        ${e?`<button
                type="button"
                id="extra-haredi-${N(n.id)}"
                class="extra-persona-chip ${s?"is-active":""}"
                data-extra-story="${N(n.id)}"
                data-extra-persona="haredi"
                aria-pressed="${s?"true":"false"}"
              >
                <span class="extra-chip-avatar">
                  <img src="/images/chani-haredi.jpg?v=2" alt="\u05D7\u05E0\u05D9" />
                </span>
                <span class="extra-chip-text">
                  <span class="extra-chip-name">\u05D7\u05E0\u05D9</span>
                  <span class="extra-chip-sub">\u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05D4\u05D7\u05E8\u05D3\u05D9\u05EA</span>
                </span>
                <span class="extra-chip-state" aria-hidden="true">${s?"\u2715":"+"}</span>
              </button>`:""}
        ${t?`<button
                type="button"
                id="extra-arab-${N(n.id)}"
                class="extra-persona-chip ${a?"is-active":""}"
                data-extra-story="${N(n.id)}"
                data-extra-persona="arab"
                aria-pressed="${a?"true":"false"}"
              >
                <span class="extra-chip-avatar">
                  <img src="/images/rami-arab.jpg?v=2" alt="\u05E8\u05D0\u05DE\u05D9" />
                </span>
                <span class="extra-chip-text">
                  <span class="extra-chip-name">\u05E8\u05D0\u05DE\u05D9</span>
                  <span class="extra-chip-sub">\u05D4\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05D4\u05E2\u05E8\u05D1\u05D9\u05EA-\u05D9\u05E9\u05E8\u05D0\u05DC\u05D9\u05EA</span>
                </span>
                <span class="extra-chip-state" aria-hidden="true">${a?"\u2715":"+"}</span>
              </button>`:""}
        ${r?`<button
                type="button"
                id="extra-world-${N(n.id)}"
                class="extra-persona-chip ${c?"is-active":""}"
                data-extra-story="${N(n.id)}"
                data-extra-persona="world"
                aria-pressed="${c?"true":"false"}"
              >
                <span class="extra-chip-avatar">
                  <img src="/images/clara-world.jpg?v=1" alt="\u05E7\u05DC\u05E8\u05D4 \u05DE\u05E4\u05E8\u05D9\u05D6" />
                </span>
                <span class="extra-chip-text">
                  <span class="extra-chip-name">\u05E7\u05DC\u05E8\u05D4</span>
                  <span class="extra-chip-sub">\u05E4\u05E8\u05D9\u05D6 \xB7 \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA \u05D4\u05D0\u05D9\u05E8\u05D5\u05E4\u05D9\u05EA</span>
                </span>
                <span class="extra-chip-state" aria-hidden="true">${c?"\u2715":"+"}</span>
              </button>`:""}
      </div>
    </div>
    ${l>0?`<div class="persona-exposure-extra ${d}">
            ${s?Kt(n,"haredi"):""}
            ${a?Kt(n,"arab"):""}
            ${c?Kt(n,"world"):""}
          </div>`:""}
  `}function Gl(){let n=document.querySelector(".broadsheet-header"),e=document.getElementById("masthead-shabbat-ribbon"),t=document.getElementById("edition-date-label"),r=document.getElementById("edition-hebrew-date"),i=document.getElementById("edition-index-kicker"),s=document.getElementById("prev-edition-btn"),a=document.getElementById("next-edition-btn"),c=document.getElementById("toggle-calendar-btn"),l=document.getElementById("archive-current-label"),d=document.getElementById("calendar-chevron"),p=document.getElementById("jump-latest-edition-btn"),g=document.getElementById("archive-calendar-drawer"),v=document.getElementById("calendar-range-label"),A=document.getElementById("archive-calendar-grid"),R=document.getElementById("archive-editions-quicklist");t&&Bo&&(t.textContent=Bo),r&&$o&&(r.textContent=$o);let D=new Map(bt.map(Z=>[Z.day,Z])),k=D.get(me),B=!at||me===at,M=Ho()||yi(k),$=ce.length||(M?6:3);n&&n.classList.toggle("is-shabbat-edition",M),e&&(e.classList.toggle("hidden",!M),M&&(e.textContent=`\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA \xB7 \u05DE\u05D5\u05E1\u05E3 \u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05E9\u05D1\u05D5\u05E2 (${$} \u05DB\u05EA\u05D1\u05D5\u05EA)`)),i&&(M?i.textContent=`\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA \xB7 \u05D1\u05D7\u05E8\u05D5 \u05DB\u05EA\u05D1\u05D4 \u05DE\u05EA\u05D5\u05DA ${$} \u05DB\u05EA\u05D1\u05D5\u05EA \u05D4\u05E9\u05D1\u05D5\u05E2 \u05D4\u05D1\u05D5\u05DC\u05D8\u05D5\u05EA \u05D5\u05D4\u05DE\u05E7\u05D8\u05D1\u05D5\u05EA \u05D1\u05D9\u05D5\u05EA\u05E8:`:B?i.textContent=`\u05D1\u05D7\u05E8\u05D5 \u05DB\u05EA\u05D1\u05D4 \u05DC\u05E7\u05E8\u05D9\u05D0\u05D4 \u05DE\u05EA\u05D5\u05DA ${$} \u05D4\u05DB\u05EA\u05D1\u05D5\u05EA \u05D4\u05DE\u05D4\u05D5\u05EA\u05D9\u05D5\u05EA \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05D9\u05D5\u05DD:`:i.textContent=`\u05D1\u05D7\u05E8\u05D5 \u05DB\u05EA\u05D1\u05D4 \u05DC\u05E7\u05E8\u05D9\u05D0\u05D4 \u05DE\u05EA\u05D5\u05DA ${$} \u05D4\u05DB\u05EA\u05D1\u05D5\u05EA \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF ${k?k.dateLabel:me}:`);let G=null,z=null,U=bt.findIndex(Z=>Z.day===me);if(U!==-1)G=bt[U+1]||null,z=U>0?bt[U-1]:null;else{G=bt.find(be=>be.day<me)||null;let Z=bt.filter(be=>be.day>me);z=Z.length?Z[Z.length-1]:null}if(s)if(s.disabled=!G,s.dataset.targetDay=G?G.day:"",G){let Z=yi(G)?"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E9\u05D1\u05EA \u05E7\u05D5\u05D3\u05DD":"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E7\u05D5\u05D3\u05DD";s.textContent=`\u2192 ${Z} (${Mo(G.day)})`}else s.textContent="\u2192 \u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E7\u05D5\u05D3\u05DD";if(a)if(a.disabled=!z,a.dataset.targetDay=z?z.day:"",z){let Z=yi(z)?"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E9\u05D1\u05EA \u05D4\u05D1\u05D0":"\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05D1\u05D0";a.textContent=`${Z} (${Mo(z.day)}) \u2190`}else a.textContent="\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05D1\u05D0 \u2190";if(c&&(c.setAttribute("aria-expanded",bn?"true":"false"),c.classList.toggle("is-shabbat-active",M)),l){let Z=k?k.dateLabel:me;M&&Z?l.innerHTML=`<span class="trigger-shabbat-tag">\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA</span> <span>\u05D9\u05D5\u05DE\u05DF \u05D2\u05D9\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA \xB7 ${N(Z)}</span>`:l.textContent=Z?`\u05D9\u05D5\u05DE\u05DF \u05D2\u05D9\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA (30 \u05D9\u05D5\u05DD) \xB7 ${Z}`:"\u05D9\u05D5\u05DE\u05DF \u05D2\u05D9\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA (30 \u05D9\u05D5\u05DD)"}if(d&&(d.textContent=bn?"\u25B4":"\u25BE"),g&&g.classList.toggle("hidden",!bn),p&&p.classList.toggle("hidden",B),!A)return;let w=at||me||sg(new Date),m=Lo(w,-29);v&&(v.textContent=`\u05D7\u05DC\u05D5\u05DF \u05E9\u05DE\u05D9\u05E8\u05D4: ${Mo(m)} \u05E2\u05D3 ${Mo(w)}`);let y=vi(m),I=Lo(m,-y.getUTCDay()),E=vi(w),b=Lo(w,6-E.getUTCDay()),_=[],ue=I,At=0;for(;ue<=b&&At<49;){At+=1;let Z=vi(ue),be=Z.getUTCDate(),St=lE[Z.getUTCMonth()]||"",An=be===1||ue===m,lr=ue>=m&&ue<=w,Qe=D.get(ue),Je=ue===me;if(lr&&Qe){let ae=yi(Qe),Ko=ae?`\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA (${Qe.dateLabel}) \u2014 ${Qe.leadTitle||"\u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05E9\u05D1\u05D5\u05E2"}`:Qe.leadTitle||Qe.dateLabel;_.push(`
        <button
          type="button"
          class="calendar-cell calendar-cell-btn ${ae?"calendar-cell-shabbat":""} ${Je?"is-selected":""}"
          data-pick-day="${N(ue)}"
          title="${N(Ko)}"
        >
          <span class="calendar-day-num">
            <span>${be}${An?` <span class="calendar-month-tag">${St}</span>`:""}</span>
            ${ae?'<span class="calendar-shabbat-pill">\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05E9\u05D1\u05EA</span>':""}
          </span>
          <span class="calendar-edition-badge">${ae?`\u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA \xB7 ${Qe.count} \u05DB\u05EA\u05D1\u05D5\u05EA`:`\u25CF ${Qe.count} \u05DB\u05EA\u05D1\u05D5\u05EA`}</span>
        </button>
      `)}else _.push(`
        <div class="calendar-cell ${lr?"no-edition":"outside-window"}">
          <span class="calendar-day-num">
            <span>${be}</span>
            ${An?`<span class="calendar-month-tag">${St}</span>`:""}
          </span>
          <span></span>
        </div>
      `);ue=Lo(ue,1)}A.innerHTML=_.join(""),R&&(bt.length>0?R.innerHTML="<strong>\u05D2\u05D9\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA \u05D6\u05DE\u05D9\u05E0\u05D9\u05DD \u05DC\u05E7\u05E8\u05D9\u05D0\u05D4:</strong>"+bt.map(Z=>{let be=yi(Z);return`
            <button
              type="button"
              class="quick-edition-btn ${be?"is-shabbat-quick":""} ${Z.day===me?"is-selected":""}"
              data-pick-day="${N(Z.day)}"
            >
              ${be?`<span class="quick-shabbat-badge">\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05D9\u05D5\u05D7\u05D3 \u05DC\u05E9\u05D1\u05EA</span><span>${N(Z.dateLabel)} (${Z.count} \u05DB\u05EA\u05D1\u05D5\u05EA)</span>`:`<span>${N(Z.dateLabel)} (${Z.count} \u05DB\u05EA\u05D1\u05D5\u05EA)</span>`}
            </button>
          `}).join(""):R.innerHTML="")}function Si(){let n=document.getElementById("stories-container"),e=document.getElementById("story-jump-links"),t=document.getElementById("active-story-counter");if(!n||!e)return;let r=Ho(),i=r?6:3,s=ce.slice(0,i);if(!s.length){n.innerHTML='<div class="loading-notice">\u05DC\u05D0 \u05E4\u05D5\u05E8\u05E1\u05DE\u05D5 \u05DB\u05EA\u05D1\u05D5\u05EA \u05D1\u05EA\u05D0\u05E8\u05D9\u05DA \u05D6\u05D4. \u05D1\u05D7\u05E8\u05D5 \u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DE\u05E1\u05D5\u05DE\u05DF \u05DE\u05EA\u05D5\u05DA \u05D9\u05D5\u05DE\u05DF \u05D4\u05D2\u05D9\u05DC\u05D9\u05D5\u05E0\u05D5\u05EA \u05DC\u05DE\u05E2\u05DC\u05D4.</div>',e.innerHTML="",t&&(t.textContent="");return}let a=s.findIndex(m=>m.id===Ke);a===-1&&(a=0,Ke=s[0].id);let c=s.length;t&&(t.textContent=`\u05DE\u05D5\u05E6\u05D2\u05EA \u05DB\u05E2\u05EA: \u05DB\u05EA\u05D1\u05D4 ${a+1} \u05DE\u05EA\u05D5\u05DA ${c}`),e.innerHTML=s.map((m,y)=>{let I=y===a;return`
        <button
          type="button"
          role="tab"
          aria-selected="${I?"true":"false"}"
          id="story-tab-${N(m.id)}"
          class="story-tab-card ${I?"is-active":""}"
          data-select-story="${N(m.id)}"
        >
          <div class="story-tab-top">
            <span class="story-tab-num">\u05DB\u05EA\u05D1\u05D4 ${y+1} \u05DE\u05EA\u05D5\u05DA ${c}</span>
            <span class="story-tab-gap">\u05E4\u05E2\u05E8 \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA ${Number(m.gapScore)}%</span>
          </div>
          <div class="story-tab-body">
            <span class="story-tab-cat">${N(m.category)}</span>
            <span class="story-tab-headline">${N(m.title)}</span>
          </div>
          <div class="story-tab-cta">
            ${I?'<span class="story-tab-status-active">\u25CF \u05E4\u05EA\u05D5\u05D7\u05D4 \u05DB\u05E2\u05EA \u05DC\u05E7\u05E8\u05D9\u05D0\u05D4</span>':'<span class="story-tab-status-idle">\u05DC\u05D7\u05E6\u05D5 \u05DC\u05E4\u05EA\u05D9\u05D7\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4 \u2193</span>'}
          </div>
        </button>
      `}).join("");let l=s[a],d=Uo.has(l.id),p=(l.gapFactors||[]).map((m,y)=>`
      <div class="gap-drawer-col">
        <div class="gap-col-head">
          <span>${jo[y]||y+1}. ${N(m.title)}</span>
          <span class="gap-col-score">${Number(m.score)}%</span>
        </div>
        <p class="gap-col-text">${N(m.detail)}</p>
      </div>
    `).join(""),g=l.agreedFacts||[],v=Math.ceil(g.length/2),A=(m,y)=>`
    <p class="news-fact-paragraph">
      <span class="fact-hebrew-letter">${jo[y]||y+1}.</span>
      ${N(m)}
    </p>
  `,R=g.slice(0,v).map((m,y)=>A(m,y)).join(""),D=g.slice(v).map((m,y)=>A(m,v+y)).join(""),k=D.length>0?`<div class="newspaper-fact-col">${R}</div><div class="newspaper-fact-col">${D}</div>`:`<div class="newspaper-fact-col">${R}</div>`,B=s.map((m,y)=>({story:m,idx:y})).filter(m=>m.idx!==a),M=r?"\u05E2\u05D5\u05D3 \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05E9\u05D1\u05EA \u05D4\u05DE\u05D9\u05D5\u05D7\u05D3 \u2014 \u05DC\u05D7\u05E6\u05D5 \u05DC\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D4 \u05E0\u05D5\u05E1\u05E4\u05EA \u05DE\u05E1\u05D9\u05DB\u05D5\u05DD \u05D4\u05E9\u05D1\u05D5\u05E2:":"\u05E2\u05D5\u05D3 \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D6\u05D4 \u2014 \u05DC\u05D7\u05E6\u05D5 \u05DC\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D4 \u05D0\u05D7\u05E8\u05EA \u05E9\u05DC \u05D4\u05D9\u05D5\u05DD:",$=B.length>0?`
      <div class="bottom-story-switcher" aria-label="\u05DE\u05E2\u05D1\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D5\u05EA \u05D4\u05E0\u05D5\u05E1\u05E4\u05D5\u05EA \u05D1\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D6\u05D4">
        <div class="bottom-switcher-label">${M}</div>
        <div class="bottom-switcher-grid">
          ${B.map(({story:m,idx:y})=>`
            <button
              type="button"
              class="bottom-switcher-btn"
              data-select-story="${N(m.id)}"
              data-scroll-to-article="1"
            >
              <span class="bottom-switcher-meta">\u05DB\u05EA\u05D1\u05D4 ${y+1} \u05DE\u05EA\u05D5\u05DA ${c} \xB7 \u05E4\u05E2\u05E8 \u05DE\u05E6\u05D9\u05D0\u05D5\u05EA ${Number(m.gapScore)}% \xB7 \u05DC\u05D7\u05E6\u05D5 \u05DC\u05E4\u05EA\u05D9\u05D7\u05D4 \u2191</span>
              <span class="bottom-switcher-title">${N(m.title)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `:"",G=x.storyId===l.id&&x.status!=="idle",z=r?"\u05D2. \u05E1\u05D1\u05D9\u05D1 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA \u2014 \u05DE\u05D4 \u05E8\u05D5\u05D0\u05D9\u05DD \u05DB\u05E9\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA?":"\u05D2. \u05D4\u05DE\u05E9\u05DA \u05DC\u05E9\u05D9\u05D7\u05EA \u05D0\u05DE\u05EA \u2014 \u05DE\u05D4 \u05E8\u05D5\u05D0\u05D9\u05DD \u05DB\u05E9\u05DE\u05D7\u05D1\u05E8\u05D9\u05DD \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA?",U=r?"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05D1\u05D0\u05DE\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05D0\u05D5\u05DC \u05E1\u05D1\u05D9\u05D1 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA:":"\u05D4\u05E9\u05D0\u05DC\u05D4 \u05E9\u05D1\u05D0\u05DE\u05EA \u05E6\u05E8\u05D9\u05DA \u05DC\u05E9\u05D0\u05D5\u05DC \u05D1\u05E9\u05D9\u05D7\u05EA \u05D0\u05DE\u05EA:",w=r?"\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05E9\u05DC\u05D5\u05D7 \u05DC\u05D7\u05D1\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D3\u05E4\u05D9\u05E1 \u05D0\u05EA \u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05E9\u05D1\u05EA \u05D4\u05DE\u05DC\u05D0 \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA?":"\u05E8\u05D5\u05E6\u05D9\u05DD \u05DC\u05E9\u05DC\u05D5\u05D7 \u05D0\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4 \u05DC\u05D7\u05D1\u05E8 \u05D0\u05D5 \u05DC\u05D4\u05D3\u05E4\u05D9\u05E1 \u05D0\u05EA \u05D4\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05D9\u05D5\u05DE\u05D9?";n.innerHTML=`
    <article class="broadsheet-article" id="story-${N(l.id)}">
      <!-- Broadsheet Article Header -->
      <div class="article-header-grid">
        <div>
          <div class="article-kicker-row">
            <div class="rubric-kicker">
              \u05DB\u05EA\u05D1\u05D4 ${a+1} \u05DE\u05EA\u05D5\u05DA ${c} \xB7 ${N(l.category)} \xB7 ${N(l.editionDate)}
            </div>
            <div class="article-header-actions">
              <button
                type="button"
                class="article-listen-btn ${G?"is-active":""}"
                data-listen-story="${N(l.id)}"
                title="\u05D4\u05D0\u05D6\u05E0\u05D4 \u05DC\u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA \u05DE\u05DC\u05D0\u05D4 \u05E9\u05DC \u05D4\u05DB\u05EA\u05D1\u05D4 \u05D1\u05E7\u05D5\u05DC \u05E7\u05E8\u05D9\u05D9\u05DF \u05D4\u05E2\u05D9\u05EA\u05D5\u05DF"
              >
                \u25B6 \u05E9\u05DE\u05D9\u05E2\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4
              </button>
              <button
                type="button"
                class="article-permalink-btn"
                data-copy-link-story="${N(l.id)}"
                title="\u05D4\u05E2\u05EA\u05E7\u05EA \u05E7\u05D9\u05E9\u05D5\u05E8 \u05D9\u05E9\u05D9\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D4 \u05D6\u05D5 (\u05DB\u05D5\u05DC\u05DC \u05D4\u05EA\u05D0\u05E8\u05D9\u05DA \u05E9\u05DC\u05D4)"
              >
                \u05D4\u05E2\u05EA\u05E7 \u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D4 \u2197
              </button>
            </div>
          </div>
          <h2 class="article-main-headline">${N(l.title)}</h2>
        </div>

        <button
          type="button"
          id="gap-btn-${N(l.id)}"
          class="gap-stamp-btn"
          data-gap-toggle="${N(l.id)}"
          aria-expanded="${d?"true":"false"}"
        >
          <div class="gap-stamp-label">\u05DE\u05D3\u05D3 \u05E4\u05E2\u05E8 \u05D4\u05DE\u05E6\u05D9\u05D0\u05D5\u05EA</div>
          <div class="gap-stamp-number">${Number(l.gapScore)}% \xB7 ${N(l.gapLabel||"\u05E4\u05E2\u05E8 \u05D2\u05D1\u05D5\u05D4")}</div>
          <div class="gap-ink-bar">
            <div class="gap-ink-fill" style="width:${Math.min(100,Number(l.gapScore)||0)}%"></div>
          </div>
          <div class="gap-stamp-toggle-cue">
            <span>\u05DC\u05DE\u05D4 ${Number(l.gapScore)}%? \u05E4\u05D9\u05E8\u05D5\u05D8 \u05D4\u05D7\u05D9\u05E9\u05D5\u05D1</span>
            <span>${d?"\u25B4":"\u25BE"}</span>
          </div>
        </button>
      </div>

      <!-- Inline Broadsheet Audio Narration Bar -->
      <div
        class="article-audio-bar ${G?"":"hidden"}"
        data-audio-bar-story="${N(l.id)}"
        role="region"
        aria-label="\u05E0\u05D2\u05DF \u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4"
      >
        <div class="audio-bar-controls">
          <button
            type="button"
            class="audio-bar-btn"
            data-audio-playpause="${N(l.id)}"
          >
            \u23F8 \u05D4\u05E9\u05D4\u05D4
          </button>
          <div class="audio-bar-meta">
            <span class="audio-bar-title">\u05E7\u05E8\u05D9\u05D9\u05E0\u05D5\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4 \xB7 \u05DE\u05D4\u05D3\u05D5\u05E8\u05D4 \u05E7\u05D5\u05DC\u05D9\u05EA</span>
            <span class="audio-bar-status" data-audio-status="1">\u05DE\u05E7\u05E8\u05D9\u05D0 \u05DB\u05E2\u05EA \u05D0\u05EA \u05D4\u05DB\u05EA\u05D1\u05D4</span>
          </div>
        </div>

        <div class="audio-bar-progress-group">
          <div
            class="audio-progress-track"
            data-audio-seek="${N(l.id)}"
            title="\u05DC\u05D7\u05E6\u05D5 \u05DC\u05D3\u05D9\u05DC\u05D5\u05D2 \u05D1\u05E0\u05E7\u05D5\u05D3\u05EA \u05D4\u05D6\u05DE\u05DF"
          >
            <div id="audio-progress-fill-${N(l.id)}" class="audio-progress-fill"></div>
          </div>
          <span id="audio-time-label-${N(l.id)}" class="audio-time-label">00:00</span>
        </div>

        <div class="audio-bar-controls">
          <button
            type="button"
            class="audio-bar-btn audio-bar-btn-ghost"
            data-audio-speed="1"
            title="\u05E9\u05D9\u05E0\u05D5\u05D9 \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA \u05D4\u05D4\u05E7\u05E8\u05D0\u05D4"
          >
            \u05DE\u05D4\u05D9\u05E8\u05D5\u05EA ${ur[x.speedIdx]}\xD7
          </button>
          <button
            type="button"
            class="audio-bar-btn audio-bar-btn-ghost"
            data-audio-stop="1"
            title="\u05E2\u05E6\u05D9\u05E8\u05D4 \u05D5\u05E1\u05D2\u05D9\u05E8\u05EA \u05D4\u05E0\u05D2\u05DF"
          >
            \u2715 \u05E1\u05D9\u05D5\u05DD
          </button>
        </div>
      </div>

      <!-- Expandable 3-Column Print Breakdown of Reality Gap -->
      <div id="gap-panel-${N(l.id)}" class="gap-print-drawer ${d?"":"hidden"}">
        <div class="gap-drawer-title">
          <span>\u05E0\u05D9\u05EA\u05D5\u05D7 \u05E4\u05E2\u05E8\u05D9 \u05D4\u05E1\u05D9\u05E7\u05D5\u05E8 (${Number(l.gapScore)}%)</span>
          <span class="small-meta">\u05D4\u05E9\u05D5\u05D5\u05D0\u05EA \u05D4\u05DB\u05D5\u05EA\u05E8\u05D5\u05EA, \u05D4\u05E4\u05EA\u05D9\u05D7\u05D9\u05DD \u05D5\u05D4\u05E6\u05D9\u05D8\u05D5\u05D8\u05D9\u05DD \u05D1\u05D9\u05DF \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D9\u05DD \u05D5\u05D4\u05E2\u05E8\u05D5\u05E6\u05D9\u05DD</span>
        </div>
        <div class="gap-drawer-columns">${p}</div>
      </div>

      <!-- PART 1: AGREED DRY FACTS FIRST -->
      <section class="agreed-report-section" aria-label="\u05D4\u05D3\u05D9\u05D5\u05D5\u05D7 \u05D4\u05E2\u05D5\u05D1\u05D3\u05EA\u05D9 \u05D4\u05DE\u05D5\u05E1\u05DB\u05DD">
        <div class="section-overline">
          <h3>\u05D0. \u05D4\u05D3\u05D9\u05D5\u05D5\u05D7 \u05D4\u05E2\u05D5\u05D1\u05D3\u05EA\u05D9 \u05D4\u05DE\u05D5\u05E1\u05DB\u05DD</h3>
          <span class="small-meta">\u05E2\u05D5\u05D1\u05D3\u05D5\u05EA \u05DE\u05EA\u05D5\u05E2\u05D3\u05D5\u05EA \u05D4\u05DE\u05D5\u05E4\u05D9\u05E2\u05D5\u05EA \u05D1\u05DB\u05DC \u05DB\u05DC\u05D9 \u05D4\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05DE\u05D9\u05DE\u05D9\u05DF \u05D5\u05DE\u05E9\u05DE\u05D0\u05DC \u2014 \u05DC\u05DC\u05D0 \u05E4\u05E8\u05E9\u05E0\u05D5\u05EA</span>
        </div>
        <div class="newspaper-two-cols">${k}</div>
        ${l.disputedFacts?`<div class="disputed-footnote"><strong>\u05D1\u05DE\u05D7\u05DC\u05D5\u05E7\u05EA \u05E2\u05D5\u05D1\u05D3\u05EA\u05D9\u05EA:</strong> ${N(l.disputedFacts)}</div>`:""}
      </section>

      <!-- PART 2: DEFAULT SIDE-BY-SIDE DUAL COMPARISON (AVI & NOA) + SUBTLE BOTTOM EXTRA PERSPECTIVES BAR -->
      <section class="dual-mirror-section" aria-label="\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u05D1\u05D9\u05DF \u05E9\u05E0\u05D9 \u05E6\u05D9\u05D3\u05D9 \u05D4\u05DE\u05EA\u05E8\u05E1">
        <div class="section-overline">
          <h3>\u05D1. \u05D0\u05D5\u05EA\u05D5 \u05D0\u05D9\u05E8\u05D5\u05E2, \u05E9\u05E0\u05D9 \u05E2\u05D5\u05DC\u05DE\u05D5\u05EA \u2014 \u05D4\u05E4\u05D9\u05D3 \u05E9\u05DC \u05D0\u05D1\u05D9 \u05DE\u05D5\u05DC \u05D4\u05E4\u05D9\u05D3 \u05E9\u05DC \u05E0\u05D5\u05E2\u05D4</h3>
          <span class="small-meta">\u05D4\u05E9\u05D5\u05D5\u05D0\u05D4 \u05D9\u05E9\u05D9\u05E8\u05D4 \u05D1\u05D9\u05DF \u05D4\u05DE\u05E1\u05D2\u05D5\u05E8, \u05D4\u05E9\u05D8\u05D7\u05D9\u05DD \u05D4\u05DE\u05EA\u05D9\u05DD \u05D5\u05D4\u05E6\u05D9\u05D8\u05D5\u05D8\u05D9\u05DD \u05D1\u05DB\u05DC \u05E6\u05D3</span>
        </div>

        <div class="persona-exposure-dual">
          ${Kt(l,"right")}
          ${Kt(l,"left")}
        </div>

        ${_E(l)}
      </section>

      <!-- PART 3: SYNTHESIS, HIGHLIGHTED QUESTION & SHARE / PRINT -->
      <footer class="synthesis-box">
        <div>
          <h3 class="synthesis-heading">${z}</h3>
          <p class="synthesis-text">${N(l.commonGround||"")}</p>
        </div>

        ${l.shabbatQuestion?`<div class="shabbat-question-callout">
                <div class="shabbat-question-kicker">${U}</div>
                <p class="shabbat-question-text">\u05F4${N(l.shabbatQuestion)}\u05F4</p>
              </div>`:""}

        <div class="synthesis-footer-actions">
          <span class="small-meta">${w}</span>
          <div class="share-buttons-group">
            <button
              type="button"
              class="print-btn"
              data-print-edition="1"
            >
              \u2399 \u05D4\u05D3\u05E4\u05E1\u05EA \u05D4\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05DE\u05DC\u05D0
            </button>
            <button
              type="button"
              id="copy-link-${N(l.id)}"
              class="print-btn print-btn-solid"
              data-copy-link-story="${N(l.id)}"
            >
              \u05D4\u05E2\u05EA\u05E7 \u05E7\u05D9\u05E9\u05D5\u05E8 \u05D9\u05E9\u05D9\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D4
            </button>
          </div>
        </div>
      </footer>

      ${$}
    </article>
  `,Oe()}function ng(n,{scrollToArticle:e=!1}={}){n&&(Ke=n,cg(),Si(),(e||window.innerWidth<=900)&&document.getElementById("stories-container")?.scrollIntoView({behavior:"smooth",block:"start"}))}async function Fo(n,{closeCalendar:e=!1}={}){if(!n)return;e&&(bn=!1),Ke="";let t=new URL(window.location.href);t.searchParams.set("day",n),t.searchParams.delete("story"),window.history.replaceState({},"",t.toString()),await Wo(n)}async function Wo(n){try{let e=new URL(window.location.href),t=n??e.searchParams.get("day")??"",r=e.searchParams.get("story")||"",i=new URLSearchParams;t&&i.set("day",t),r&&i.set("story",r);let s=i.toString()?`/api/stories?${i.toString()}`:"/api/stories",a=await fetch(s);if(!a.ok)throw new Error("Failed loading daily edition");let c=await a.json();me=c.selectedDay||t||"",at=c.latestDay||me,bt=Array.isArray(c.availableDays)?c.availableDays:[],Bo=c.editionTitle||"",$o=c.editionHebrewDay||"",ce=c.stories||[],_i=c.editionType||(ce.length>3||ce[0]?.editionType==="shabbat"?"shabbat":"daily"),r&&ce.some(v=>v.id===r)?Ke=r:ce.length>0&&!ce.some(v=>v.id===Ke)&&(Ke=ce[0].id);let l=document.getElementById("editor-model-badge"),d=document.getElementById("editor-model-dot"),p=c.generatedByModel||ce[0]?.generatedByModel||"",g=c.proofreadByModel||ce[0]?.proofreadByModel||"";l&&(p?(l.textContent=g&&g!==p?`\u05DE\u05D5\u05D3\u05DC \u05D2\u05D9\u05DC\u05D9\u05D5\u05DF: ${p} (\u05D4\u05D2\u05D4\u05D4: ${g})`:`\u05DE\u05D5\u05D3\u05DC \u05D2\u05D9\u05DC\u05D9\u05D5\u05DF: ${p}`,d?.classList.remove("hidden")):(l.textContent="",d?.classList.add("hidden"))),cg(),Gl(),Si()}catch(e){console.error(e);let t=document.getElementById("stories-container");t&&(t.innerHTML='<div class="loading-notice">\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05D4\u05D9\u05D4 \u05DC\u05D8\u05E2\u05D5\u05DF \u05D0\u05EA \u05D4\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05DB\u05E8\u05D2\u05E2. \u05E0\u05E1\u05D5 \u05DC\u05E8\u05E2\u05E0\u05DF \u05D0\u05EA \u05D4\u05D3\u05E3.</div>')}}function dg(){let n=document.getElementById("draft-right-quotes-preview"),e=document.getElementById("draft-left-quotes-preview");n&&(n.innerHTML=Ti.length?Ti.map(t=>`<div class="mini-clip"><strong>${N(t.outlet)}:</strong> ${N(t.headline)}</div>`).join(""):"<span>\u05D9\u05EA\u05D5\u05D5\u05E1\u05E4\u05D5 \u05D1\u05D1\u05D7\u05D9\u05E8\u05EA \u05D0\u05E9\u05DB\u05D5\u05DC \u05DE\u05E1\u05E8\u05D9\u05E7\u05EA \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA</span>"),e&&(e.innerHTML=bi.length?bi.map(t=>`<div class="mini-clip"><strong>${N(t.outlet)}:</strong> ${N(t.headline)}</div>`).join(""):"<span>\u05D9\u05EA\u05D5\u05D5\u05E1\u05E4\u05D5 \u05D1\u05D1\u05D7\u05D9\u05E8\u05EA \u05D0\u05E9\u05DB\u05D5\u05DC \u05DE\u05E1\u05E8\u05D9\u05E7\u05EA \u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA</span>")}function Ri(n){document.getElementById("draft-id-input").value=n.id||"",document.getElementById("draft-date-input").value=n.editionDate||"\u05DE\u05D4\u05D3\u05D5\u05E8\u05EA \u05D4\u05D9\u05D5\u05DD \xB7 \u05D3\u05E6\u05DE\u05D1\u05E8 2026",document.getElementById("draft-category-input").value=n.category||"\u05E4\u05D5\u05DC\u05D9\u05D8\u05D9\u05E7\u05D4 \u05D5\u05D7\u05D1\u05E8\u05D4",document.getElementById("draft-title-input").value=n.title||"",document.getElementById("draft-gap-input").value=n.gapScore??78,document.getElementById("draft-facts-input").value=n.agreedFactsText||"",document.getElementById("draft-disputed-input").value=n.disputedFacts||"",document.getElementById("draft-right-summary").value=n.rightSummary||"",document.getElementById("draft-right-blindspot").value=n.rightBlindspot||"",document.getElementById("draft-right-pain").value=n.rightPain||"",document.getElementById("draft-left-summary").value=n.leftSummary||"",document.getElementById("draft-left-blindspot").value=n.leftBlindspot||"",document.getElementById("draft-left-pain").value=n.leftPain||"",document.getElementById("draft-common-input").value=n.commonGround||"",document.getElementById("draft-question-input").value=n.shabbatQuestion||"";try{Ti=JSON.parse(n.rightQuotesJson||"[]")}catch{Ti=[]}try{bi=JSON.parse(n.leftQuotesJson||"[]")}catch{bi=[]}dg();let e=document.getElementById("delete-draft-btn"),t=document.getElementById("draft-save-indicator");n.id?(e.classList.remove("hidden"),t.textContent="\u05E9\u05DE\u05D5\u05E8 \u05D1\u05DE\u05D2\u05D9\u05E8\u05D4"):(e.classList.add("hidden"),t.textContent="\u05D8\u05D9\u05D5\u05D8\u05D4 \u05D7\u05D3\u05E9\u05D4"),Hl()}function Hl(){let n=document.getElementById("drafts-list");if(!n)return;let e=document.getElementById("draft-id-input")?.value||"";if(!cr.length){n.innerHTML='<p class="small-meta">\u05D0\u05D9\u05DF \u05D8\u05D9\u05D5\u05D8\u05D5\u05EA \u05E9\u05DE\u05D5\u05E8\u05D5\u05EA \u05DB\u05E8\u05D2\u05E2.</p>';return}n.innerHTML=cr.map(t=>`
      <button
        type="button"
        class="draft-row-btn ${t.id===e?"active":""}"
        data-select-draft="${N(t.id)}"
      >
        <strong>${N(t.title||"\u05DC\u05DC\u05D0 \u05DB\u05D5\u05EA\u05E8\u05EA")}</strong>
        <div class="small-meta">\u05E4\u05E2\u05E8: ${Number(t.gapScore)}% \xB7 ${N(t.category)}</div>
      </button>
    `).join("")}function fg(n){let e=document.getElementById("live-clusters-grid");if(e){if(!n||!n.length){e.innerHTML='<p class="small-meta">\u05DC\u05D7\u05E5 \u05E2\u05DC \u05F4\u05E1\u05E8\u05D5\u05E7 \u05DB\u05E2\u05EA\u05F4 \u05DC\u05DE\u05E9\u05D9\u05DB\u05EA \u05DB\u05EA\u05D1\u05D5\u05EA \u05D7\u05D9\u05D5\u05EA.</p>';return}e.innerHTML=n.map((t,r)=>`
      <div class="cluster-item">
        <div>
          <div class="rubric-kicker">\u05E4\u05E2\u05E8 \u05DE\u05E9\u05D5\u05E2\u05E8: ${Number(t.estimatedGap)}% \xB7 ${t.rightArticles?.length||0} \u05DE\u05D9\u05DE\u05D9\u05DF \u05DE\u05D5\u05DC ${t.leftArticles?.length||0} \u05DE\u05DE\u05E8\u05DB\u05D6-\u05E9\u05DE\u05D0\u05DC</div>
          <h4 style="font-size:1.08rem;font-weight:700">${N(t.topicTitle)}</h4>
        </div>
        <div class="cluster-split">
          <div>
            <strong>\u05D1\u05E4\u05D9\u05D3 \u05E9\u05DC \u05D0\u05D1\u05D9:</strong>
            ${(t.rightArticles||[]).slice(0,2).map(i=>`<div>\u2022 ${N(i.outlet)}: ${N(i.headline)}</div>`).join("")}
          </div>
          <div>
            <strong>\u05D1\u05E4\u05D9\u05D3 \u05E9\u05DC \u05E0\u05D5\u05E2\u05D4:</strong>
            ${(t.leftArticles||[]).slice(0,2).map(i=>`<div>\u2022 ${N(i.outlet)}: ${N(i.headline)}</div>`).join("")}
          </div>
        </div>
        <button
          type="button"
          id="create-draft-from-cluster-${r}"
          class="print-btn print-btn-sm"
          data-use-cluster="${N(t.id||String(r))}"
        >
          \u05E2\u05E8\u05D5\u05DA \u05DB\u05EA\u05D1\u05D4 \u05DE\u05D0\u05E9\u05DB\u05D5\u05DC \u05D6\u05D4 \u2199
        </button>
      </div>
    `).join(""),window.__latestClusters=n}}async function vE(){if(ct.currentUser)try{let e=(await Km(Oo(No(wi,"liveClusters"),Hm(10)))).docs.map(t=>({id:t.id,...t.data()}));e.length&&fg(e)}catch(n){Ei(n,Ii.LIST,"liveClusters")}}async function wE(){let n=await qo();if(!n)return;let e=document.getElementById("scan-live-rss-btn"),t=document.getElementById("scan-meta-label"),r=document.getElementById("feed-health-strip");e.disabled=!0,e.textContent="\u05E1\u05D5\u05E8\u05E7 \u05DB\u05E2\u05EA 10 \u05DE\u05E2\u05E8\u05DB\u05D5\u05EA \u05E2\u05D9\u05EA\u05D5\u05E0\u05D9\u05DD...";try{let i=await n.getIdToken(),s=await fetch("/api/scan-feeds",{method:"POST",headers:{Authorization:`Bearer ${i}`}}),a=await s.json();if(!s.ok){ge(a.error||"\u05E9\u05D2\u05D9\u05D0\u05D4 \u05D1\u05E1\u05E8\u05D9\u05E7\u05D4");return}t.textContent=`\u05E0\u05E1\u05E8\u05E7\u05D5 ${a.totalArticlesFetched} \u05D9\u05D3\u05D9\u05E2\u05D5\u05EA \xB7 \u05D6\u05D5\u05D4\u05D5 ${a.clusters.length} \u05D0\u05D9\u05E8\u05D5\u05E2\u05D9\u05DD \u05D4\u05DE\u05D5\u05E4\u05D9\u05E2\u05D9\u05DD \u05D1\u05DE\u05E7\u05D1\u05D9\u05DC \u05D0\u05E6\u05DC \u05D0\u05D1\u05D9 \u05D5\u05E0\u05D5\u05E2\u05D4`,r&&Array.isArray(a.feedHealth)&&(r.classList.remove("hidden"),r.innerHTML=a.feedHealth.map(c=>`<span class="feed-tag">${c.ok?"\u2713":"\u2715"} ${N(c.feed)} (${c.count})</span>`).join("")),fg(a.clusters),ge(`\u05E0\u05E1\u05E8\u05E7\u05D5 ${a.totalArticlesFetched} \u05D9\u05D3\u05D9\u05E2\u05D5\u05EA \u05D5\u05D6\u05D5\u05D4\u05D5 ${a.clusters.length} \u05E0\u05D5\u05E9\u05D0\u05D9\u05DD \u05DE\u05E9\u05D5\u05EA\u05E4\u05D9\u05DD.`)}catch(i){console.error(i),ge("\u05EA\u05E7\u05DC\u05D4 \u05D1\u05EA\u05E7\u05E9\u05D5\u05E8\u05EA \u05E2\u05DD \u05DE\u05E0\u05D5\u05E2 \u05D4\u05E1\u05E8\u05D9\u05E7\u05D4.")}finally{e.disabled=!1,e.textContent="\u05E1\u05E8\u05D5\u05E7 \u05DB\u05E2\u05EA \u05DB\u05D5\u05EA\u05E8\u05D5\u05EA \u05D7\u05D9\u05D5\u05EA \u05DE\u05D4\u05E2\u05D9\u05EA\u05D5\u05E0\u05D5\u05EA"}}function IE(n){let e=(n.rightArticles||[]).map(i=>({outlet:i.outlet,stanceTag:i.stanceTag||"\u05E1\u05D9\u05E7\u05D5\u05E8 \u05D9\u05DE\u05D9\u05DF",headline:i.headline,quote:i.snippet||i.headline,url:i.url})),t=(n.leftArticles||[]).map(i=>({outlet:i.outlet,stanceTag:i.stanceTag||"\u05E1\u05D9\u05E7\u05D5\u05E8 \u05DE\u05E8\u05DB\u05D6-\u05E9\u05DE\u05D0\u05DC",headline:i.headline,quote:i.snippet||i.headline,url:i.url})),r=new Date().toLocaleDateString("he-IL",{day:"numeric",month:"long",year:"numeric"});Ri({id:"",editionDate:`\u05DE\u05D4\u05D3\u05D5\u05E8\u05EA \u05D4\u05D9\u05D5\u05DD \xB7 ${r}`,category:"\u05D0\u05E7\u05D8\u05D5\u05D0\u05DC\u05D9\u05D4",title:n.topicTitle,gapScore:n.estimatedGap||78,agreedFactsText:[`\u05D4\u05D0\u05D9\u05E8\u05D5\u05E2 \u05D3\u05D5\u05D5\u05D7 \u05D1\u05DE\u05E7\u05D1\u05D9\u05DC \u05D1-${e.length} \u05DE\u05E7\u05D5\u05E8\u05D5\u05EA \u05DE\u05D9\u05DE\u05D9\u05DF \u05D5\u05D1-${t.length} \u05DE\u05E7\u05D5\u05E8\u05D5\u05EA \u05DE\u05DE\u05E8\u05DB\u05D6-\u05E9\u05DE\u05D0\u05DC.`,"\u05DB\u05D5\u05EA\u05E8\u05D5\u05EA \u05D4\u05DE\u05E7\u05D5\u05E8 \u05DE\u05D0\u05D5\u05DE\u05EA\u05D5\u05EA \u05D5\u05DE\u05E7\u05D5\u05E9\u05E8\u05D5\u05EA \u05DC\u05DE\u05D8\u05D4."].join(`
`),disputedFacts:"\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA \u05D1\u05DE\u05D7\u05DC\u05D5\u05E7\u05EA \u05E2\u05D5\u05D1\u05D3\u05EA\u05D9\u05EA \u05DC\u05D1\u05D3\u05D9\u05E7\u05EA \u05D4\u05E2\u05D5\u05E8\u05DA \u05DE\u05D5\u05DC \u05D2\u05D5\u05E3 \u05D4\u05D9\u05D3\u05D9\u05E2\u05D5\u05EA.",rightSummary:e.map(i=>`${i.outlet}: "${i.headline}"`).join(" | "),rightBlindspot:"\u05DE\u05D4 \u05DE\u05D5\u05E6\u05E0\u05E2 \u05D1\u05E1\u05D9\u05E7\u05D5\u05E8 \u05E9\u05D0\u05D1\u05D9 \u05E8\u05D5\u05D0\u05D4?",rightPain:"\u05DE\u05D4 \u05D4\u05D7\u05E9\u05E9 \u05D4\u05DE\u05D4\u05D5\u05EA\u05D9 \u05E9\u05DC \u05D0\u05D1\u05D9 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05D0\u05D9\u05E8\u05D5\u05E2?",rightQuotesJson:JSON.stringify(e),leftSummary:t.map(i=>`${i.outlet}: "${i.headline}"`).join(" | "),leftBlindspot:"\u05DE\u05D4 \u05DE\u05D5\u05E6\u05E0\u05E2 \u05D1\u05E1\u05D9\u05E7\u05D5\u05E8 \u05E9\u05E0\u05D5\u05E2\u05D4 \u05E8\u05D5\u05D0\u05D4?",leftPain:"\u05DE\u05D4 \u05D4\u05D7\u05E9\u05E9 \u05D4\u05DE\u05D4\u05D5\u05EA\u05D9 \u05E9\u05DC \u05E0\u05D5\u05E2\u05D4 \u05E1\u05D1\u05D9\u05D1 \u05D4\u05D0\u05D9\u05E8\u05D5\u05E2?",leftQuotesJson:JSON.stringify(t),commonGround:"\u05DE\u05E9\u05E4\u05D8 \u05DE\u05E1\u05DB\u05DD \u05E9\u05DE\u05D7\u05D1\u05E8 \u05D0\u05EA \u05E9\u05EA\u05D9 \u05D4\u05EA\u05DE\u05D5\u05E0\u05D5\u05EA.",shabbatQuestion:"\u05D0\u05D9\u05D6\u05D4 \u05E4\u05EA\u05E8\u05D5\u05DF \u05DE\u05E2\u05E9\u05D9 \u05D0\u05D5 \u05DB\u05DC\u05DC \u05D4\u05D5\u05D2\u05DF \u05E9\u05E0\u05D9 \u05D4\u05E6\u05D3\u05D3\u05D9\u05DD \u05D4\u05D9\u05D5 \u05DE\u05D5\u05DB\u05E0\u05D9\u05DD \u05DC\u05E7\u05D1\u05DC \u05E1\u05D1\u05D9\u05D1 \u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E9\u05D1\u05EA?"}),document.getElementById("draft-editor-form")?.scrollIntoView({behavior:"smooth"}),ge("\u05D4\u05D0\u05E9\u05DB\u05D5\u05DC \u05E0\u05D8\u05E2\u05DF \u05DC\u05E9\u05D5\u05DC\u05D7\u05DF \u05D4\u05E2\u05E8\u05D9\u05DB\u05D4.")}async function pg(n){n&&n.preventDefault();let e=await qo();if(!e)return null;let r=document.getElementById("draft-id-input").value.trim()||`draft_${Date.now()}`,i=cr.find(c=>c.id===r),s=Date.now(),a={ownerId:e.uid,editionDate:document.getElementById("draft-date-input").value.trim().slice(0,80),category:document.getElementById("draft-category-input").value.trim().slice(0,80),title:document.getElementById("draft-title-input").value.trim().slice(0,240),gapScore:Math.min(100,Math.max(0,Number(document.getElementById("draft-gap-input").value)||75)),agreedFactsText:document.getElementById("draft-facts-input").value.trim().slice(0,3e3),disputedFacts:document.getElementById("draft-disputed-input").value.trim().slice(0,1200),rightSummary:document.getElementById("draft-right-summary").value.trim().slice(0,1500),rightBlindspot:document.getElementById("draft-right-blindspot").value.trim().slice(0,1e3),rightPain:document.getElementById("draft-right-pain").value.trim().slice(0,1e3),rightQuotesJson:JSON.stringify(Ti).slice(0,6e3),leftSummary:document.getElementById("draft-left-summary").value.trim().slice(0,1500),leftBlindspot:document.getElementById("draft-left-blindspot").value.trim().slice(0,1e3),leftPain:document.getElementById("draft-left-pain").value.trim().slice(0,1e3),leftQuotesJson:JSON.stringify(bi).slice(0,6e3),commonGround:document.getElementById("draft-common-input").value.trim().slice(0,1200),shabbatQuestion:document.getElementById("draft-question-input").value.trim().slice(0,600),createdAt:i?i.createdAt:s,updatedAt:s};if(!a.title||!a.agreedFactsText||!a.rightSummary||!a.leftSummary||!a.commonGround||!a.shabbatQuestion)return ge("\u05E0\u05D0 \u05DC\u05DE\u05DC\u05D0 \u05D0\u05EA \u05DB\u05DC \u05E9\u05D3\u05D5\u05EA \u05D4\u05D7\u05D5\u05D1\u05D4 \u05E9\u05DC \u05D4\u05DB\u05EA\u05D1\u05D4."),null;try{return await Qm(Ol(wi,"editorDrafts",r),a),document.getElementById("draft-id-input").value=r,document.getElementById("delete-draft-btn").classList.remove("hidden"),document.getElementById("draft-save-indicator").textContent="\u05E0\u05E9\u05DE\u05E8 \u05D1\u05DE\u05D2\u05D9\u05E8\u05D4",ge("\u05D4\u05D8\u05D9\u05D5\u05D8\u05D4 \u05E0\u05E9\u05DE\u05E8\u05D4."),r}catch(c){return Ei(c,Ii.WRITE,`editorDrafts/${r}`),null}}async function EE(){let n=await pg(null);if(!n||!ct.currentUser)return;let e=document.getElementById("publish-draft-btn");e.disabled=!0;try{let t=await ct.currentUser.getIdToken(),r=await fetch("/api/stories/publish",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({draftId:n})}),i=await r.json();if(!r.ok){ge(i.error||"\u05DC\u05D0 \u05E0\u05D9\u05EA\u05DF \u05DC\u05E4\u05E8\u05E1\u05DD \u05D0\u05EA \u05D4\u05D8\u05D9\u05D5\u05D8\u05D4");return}Ri({}),Fe("reader"),await Wo(),ge("\u05D4\u05DB\u05EA\u05D1\u05D4 \u05E4\u05D5\u05E8\u05E1\u05DE\u05D4 \u05DC\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05D7\u05D9!")}catch(t){console.error(t),ge("\u05E9\u05D2\u05D9\u05D0\u05D4 \u05D1\u05E4\u05E8\u05E1\u05D5\u05DD \u05D4\u05DB\u05EA\u05D1\u05D4.")}finally{e.disabled=!1}}async function TE(){let n=document.getElementById("draft-id-input").value.trim();if(!(!n||!ct.currentUser))try{await Jm(Ol(wi,"editorDrafts",n)),Ri({}),ge("\u05D4\u05D8\u05D9\u05D5\u05D8\u05D4 \u05E0\u05DE\u05D7\u05E7\u05D4.")}catch(e){Ei(e,Ii.DELETE,`editorDrafts/${n}`)}}function mg(){let n=document.getElementById("about-manifesto-video");n&&typeof n.pause=="function"&&!n.paused&&n.pause()}function Fe(n,{updateHistory:e=!0,scrollTop:t=!1}={}){let r=document.querySelector(".broadsheet-header"),i=document.getElementById("reader-view"),s=document.getElementById("about-view"),a=document.getElementById("editor-view"),c=document.getElementById("toggle-view-btn"),l=document.getElementById("nav-about-link");if(n!=="about"&&mg(),n!=="reader"&&Ai(),Go=n,r?.classList.toggle("is-about-view",n==="about"),document.title=n==="about"?"\u05D0\u05D5\u05D3\u05D5\u05EA \u05DE\u05E8\u05D0\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u2014 \u05D9\u05D5\u05DE\u05D5\u05DF \u05E2\u05E6\u05DE\u05D0\u05D9 \u05DC\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05E6\u05D9\u05D0\u05D5\u05EA \u05D4\u05DE\u05DC\u05D0\u05D4 \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC":"\u05DE\u05E8\u05D0\u05D4 \u05DB\u05E4\u05D5\u05DC\u05D4 \u2014 \u05D9\u05D5\u05DE\u05D5\u05DF \u05E2\u05E6\u05DE\u05D0\u05D9 \u05DC\u05EA\u05DE\u05D5\u05E0\u05EA \u05D4\u05DE\u05E6\u05D9\u05D0\u05D5\u05EA \u05D4\u05DE\u05DC\u05D0\u05D4 \u05D1\u05D9\u05E9\u05E8\u05D0\u05DC",n==="editor")i?.classList.add("hidden"),s?.classList.add("hidden"),a?.classList.remove("hidden"),c&&(c.textContent="\u05D7\u05D6\u05E8\u05D4 \u05DC\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05E7\u05D5\u05E8\u05D0\u05D9\u05DD"),l&&(l.textContent="\u05D0\u05D5\u05D3\u05D5\u05EA \u05D4\u05E4\u05E8\u05D5\u05D9\u05D9\u05E7\u05D8",l.classList.remove("is-active")),vE();else if(n==="about"){if(i?.classList.add("hidden"),a?.classList.add("hidden"),s?.classList.remove("hidden"),c&&(c.textContent="\u05DE\u05D3\u05D5\u05E8 \u05E2\u05E8\u05D9\u05DB\u05D4 (\u05D8\u05D9\u05D9\u05E1 \u05DE\u05E9\u05E0\u05D4)"),l&&(l.textContent="\u2190 \u05D7\u05D6\u05E8\u05D4 \u05DC\u05D2\u05D9\u05DC\u05D9\u05D5\u05DF \u05D4\u05D9\u05D5\u05DE\u05D9",l.classList.add("is-active")),e){let d=new URL(window.location.href);d.pathname="/about",d.searchParams.delete("day"),d.searchParams.delete("story"),d.searchParams.delete("page"),window.history.pushState({view:"about"},"",d.toString())}}else if(a?.classList.add("hidden"),s?.classList.add("hidden"),i?.classList.remove("hidden"),c&&(c.textContent="\u05DE\u05D3\u05D5\u05E8 \u05E2\u05E8\u05D9\u05DB\u05D4 (\u05D8\u05D9\u05D9\u05E1 \u05DE\u05E9\u05E0\u05D4)"),l&&(l.textContent="\u05D0\u05D5\u05D3\u05D5\u05EA \u05D4\u05E4\u05E8\u05D5\u05D9\u05D9\u05E7\u05D8",l.classList.remove("is-active")),e){let d=new URL(window.location.href);d.pathname="/",d.searchParams.delete("page"),me&&d.searchParams.set("day",me),Ke&&d.searchParams.set("story",Ke),window.history.pushState({view:"reader"},"",d.toString())}t&&window.scrollTo({top:0,behavior:"smooth"})}window.addEventListener("popstate",()=>{ig()?Fe("about",{updateHistory:!1}):(Fe("reader",{updateHistory:!1}),Wo())});mc(ct,n=>{xo&&(xo(),xo=null),Vo&&(Vo(),Vo=null);let e=document.getElementById("auth-status-box");if(!n){cr=[],Hl(),e&&(e.innerHTML='<button id="sign-in-btn" type="button" class="text-action-btn">\u05D4\u05EA\u05D7\u05D1\u05E8\u05D5\u05EA \u05E2\u05DD Google</button>');return}let t=document.getElementById("iframe-auth-banner");if(t&&t.classList.add("hidden"),e){let r=n.displayName||n.email||"\u05DE\u05D7\u05D5\u05D1\u05E8";e.innerHTML=`
      <span class="auth-user-inline">
        <span>${N(r)}</span>
        <button id="sign-out-btn" type="button" class="text-action-btn">(\u05D9\u05E6\u05D9\u05D0\u05D4)</button>
      </span>
    `}xo=Fl(Oo(No(wi,"editorDrafts"),Ml("ownerId","==",n.uid)),r=>{cr=r.docs.map(i=>({id:i.id,...i.data()})).sort((i,s)=>(s.updatedAt||0)-(i.updatedAt||0)),Hl()},r=>Ei(r,Ii.LIST,"editorDrafts")),Vo=Fl(Oo(No(wi,"stories"),Ml("status","==","published")),r=>{if(r.empty)return;let i=r.docs.map(d=>({id:d.id,...d.data()})),s=me||at;if(!s)return;let a=i.filter(d=>d.editionDay===s).sort((d,p)=>(d.order||99)-(p.order||99)||(p.createdAt||0)-(d.createdAt||0)),c=a[0]?.editionType==="shabbat"||a.length>3,l=a.slice(0,c?6:3);l.length>0&&(_i=c?"shabbat":"daily",ce=l,Si())},r=>Ei(r,Ii.LIST,"stories"))});document.addEventListener("click",async n=>{let e=n.target.closest("[data-audio-seek]");if(e){let A=x.audioEl;if(A&&Number.isFinite(A.duration)&&A.duration>0){let R=e.getBoundingClientRect(),D=Math.min(1,Math.max(0,(R.right-n.clientX)/Math.max(1,R.width)));A.currentTime=D*A.duration,x.currentTime=A.currentTime,zo()}return}let t=n.target.closest("button, a");if(!t)return;if(t.getAttribute("data-print-edition")==="1"){n.preventDefault(),yE();return}let r=t.getAttribute("data-listen-story");if(r){await tg(r);return}let i=t.getAttribute("data-audio-playpause");if(i){await tg(i);return}if(t.getAttribute("data-audio-speed")==="1"){mE();return}if(t.getAttribute("data-audio-stop")==="1"){Ai();return}if(t.id==="nav-about-link"){n.preventDefault(),Go==="about"?Fe("reader",{updateHistory:!0,scrollTop:!0}):Fe("about",{updateHistory:!0,scrollTop:!0});return}if(t.getAttribute("data-open-about")==="1"){n.preventDefault(),Fe("about",{updateHistory:!0,scrollTop:!0});return}if(t.getAttribute("data-return-edition")==="1"){n.preventDefault(),Fe("reader",{updateHistory:!0,scrollTop:!0});return}if(t.id==="copy-about-link-btn"){let A=new URL("/about",window.location.origin).toString();await Xm(A)&&(Zm(t,"\u2713 \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7!"),ge("\u2713 \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05DC\u05D3\u05E3 \u05D0\u05D5\u05D3\u05D5\u05EA \u05D4\u05E4\u05E8\u05D5\u05D9\u05D9\u05E7\u05D8 \u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DC\u05D5\u05D7."));return}if(t.id==="nav-home-link"){n.preventDefault(),Fe("reader",{updateHistory:!0}),at&&me!==at?await Fo(at,{closeCalendar:!0}):ce.length>0&&(bn=!1,Gl(),ng(ce[0].id));return}if(t.id==="prev-edition-btn"||t.id==="next-edition-btn"){let A=t.dataset.targetDay;A&&await Fo(A,{closeCalendar:!1});return}if(t.id==="toggle-calendar-btn"){bn=!bn,Gl();return}if(t.id==="jump-latest-edition-btn"){at&&await Fo(at,{closeCalendar:!0});return}let s=t.getAttribute("data-select-story");if(s){ng(s,{scrollToArticle:t.getAttribute("data-scroll-to-article")==="1"});return}let a=t.getAttribute("data-pick-day");if(a){await Fo(a,{closeCalendar:!0});return}let c=t.getAttribute("data-extra-story"),l=t.getAttribute("data-extra-persona");if(c&&(l==="haredi"||l==="arab"||l==="world")){let A=ql.get(c)||new Set;A.has(l)?A.delete(l):A.add(l),ql.set(c,A),Si();return}if(t.id==="sign-in-btn"){await qo();return}if(t.id==="sign-out-btn"){await gc(ct),Fe("reader"),ge("\u05D4\u05EA\u05E0\u05EA\u05E7\u05EA \u05DE\u05D4\u05D7\u05E9\u05D1\u05D5\u05DF.");return}if(t.id==="toggle-view-btn"){document.getElementById("editor-view").classList.contains("hidden")?await qo()&&Fe("editor"):Fe("reader");return}if(t.id==="back-to-edition-btn"){Fe("reader");return}if(t.id==="scan-live-rss-btn"){await wE();return}if(t.id==="new-empty-draft-btn"){Ri({});return}if(t.id==="publish-draft-btn"){await EE();return}if(t.id==="delete-draft-btn"){await TE();return}let d=t.getAttribute("data-gap-toggle");if(d){Uo.has(d)?Uo.delete(d):Uo.add(d),Si();return}let p=t.getAttribute("data-copy-link-story");if(p){let A=ce.find(R=>R.id===p);if(A){let R=hE(A);await Xm(R)&&(Zm(t,"\u2713 \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D5\u05E2\u05EA\u05E7!"),ge("\u2713 \u05D4\u05E7\u05D9\u05E9\u05D5\u05E8 \u05D4\u05D9\u05E9\u05D9\u05E8 \u05DC\u05DB\u05EA\u05D1\u05D4 \u05D4\u05D5\u05E2\u05EA\u05E7 \u05DC\u05DC\u05D5\u05D7."))}return}let g=t.getAttribute("data-use-cluster");if(g&&Array.isArray(window.__latestClusters)){let A=window.__latestClusters.find(R=>R.id===g)||window.__latestClusters[Number(g)];A&&IE(A);return}let v=t.getAttribute("data-select-draft");if(v){let A=cr.find(R=>R.id===v);A&&Ri(A)}});var ar=null;function bE(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||new URL(window.location.href).searchParams.get("source")==="pwa"}function AE(){let n=document.getElementById("editor-utility-controls");n&&n.classList.toggle("hidden",!Wl())}function gg(){let n=document.getElementById("install-pwa-btn"),e=document.getElementById("about-pwa-dot");if(!n)return;let t=!bE()&&window.self===window.top;n.classList.toggle("hidden",!t),e&&e.classList.toggle("hidden",!t)}window.addEventListener("beforeinstallprompt",n=>{n.preventDefault(),ar=n,gg()});window.addEventListener("appinstalled",()=>{ar=null;let n=document.getElementById("install-pwa-btn"),e=document.getElementById("about-pwa-dot");n&&n.classList.add("hidden"),e&&e.classList.add("hidden"),ge("\u05D4\u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D4 \u05D4\u05D5\u05EA\u05E7\u05E0\u05D4 \u05D1\u05D4\u05E6\u05DC\u05D7\u05D4 \u05D1\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05D4\u05D8\u05DC\u05E4\u05D5\u05DF.")});document.getElementById("install-pwa-btn")?.addEventListener("click",async()=>{if(ar){ar.prompt();try{let n=await ar.userChoice;n&&n.outcome==="accepted"&&(ar=null)}catch{}return}ge("\u05DC\u05D4\u05EA\u05E7\u05E0\u05D4 \u05DE\u05D4\u05D9\u05E8\u05D4 \u05D1\u05D0\u05E0\u05D3\u05E8\u05D5\u05D0\u05D9\u05D3: \u05D4\u05E7\u05D9\u05E9\u05D5 \u05E2\u05DC \u05EA\u05E4\u05E8\u05D9\u05D8 \u05E9\u05DC\u05D5\u05E9 \u05D4\u05E0\u05E7\u05D5\u05D3\u05D5\u05EA (\u22EE) \u05D1\u05DB\u05E8\u05D5\u05DD \u05D5\u05D1\u05D7\u05E8\u05D5 \u05F4\u05D4\u05EA\u05E7\u05DF \u05D0\u05E4\u05DC\u05D9\u05E7\u05E6\u05D9\u05D4\u05F4 \u05D0\u05D5 \u05F4\u05D4\u05D5\u05E1\u05E3 \u05DC\u05DE\u05E1\u05DA \u05D4\u05D1\u05D9\u05EA\u05F4.")});"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(n=>{console.warn("Service worker registration skipped:",n)})});document.getElementById("draft-editor-form")?.addEventListener("submit",pg);AE();gg();dg();Go==="about"&&Fe("about",{updateHistory:!1});Wo();
/*! Bundled license information:

@firebase/util/dist/postinstall.mjs:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/component/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/logger/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

firebase/app/dist/esm/index.esm.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
