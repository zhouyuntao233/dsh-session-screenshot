/*!
 * Built from src/client by scripts/build.mjs.
 * Bundles modern-screenshot 4.7.0 (https://github.com/qq15725/modern-screenshot).
 * Copyright (c) 2021-present wxm. MIT License.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
 * IN THE SOFTWARE. Full notice: THIRD_PARTY_NOTICES.md.
 */
var __DSH_SESSION_SCREENSHOT__=(()=>{var ue=Object.defineProperty;var Qe=Object.getOwnPropertyDescriptor;var et=Object.getOwnPropertyNames;var tt=Object.prototype.hasOwnProperty;var rt=(e,t)=>{for(var r in t)ue(e,r,{get:t[r],enumerable:!0})},ot=(e,t,r,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of et(t))!tt.call(e,n)&&n!==r&&ue(e,n,{get:()=>t[n],enumerable:!(o=Qe(t,n))||o.enumerable});return e};var nt=e=>ot(ue({},"__esModule",{value:!0}),e);var Cr={};rt(Cr,{createClient:()=>Er});var Ae="[modern-screenshot]",R=typeof window<"u",st=R&&"Worker"in window,Nr=R&&"atob"in window,Ar=R&&"btoa"in window,pe=R?window.navigator?.userAgent:"",Te=pe.includes("Chrome"),re=pe.includes("AppleWebKit")&&!Te,ge=pe.includes("Firefox"),it=e=>e&&"__CONTEXT__"in e,at=e=>e.constructor.name==="CSSFontFaceRule",lt=e=>e.constructor.name==="CSSImportRule",ct=e=>e.constructor.name==="CSSLayerBlockRule",U=e=>e.nodeType===1,te=e=>typeof e.className=="object",Pe=e=>e.tagName==="image",dt=e=>e.tagName==="use",Z=e=>U(e)&&typeof e.style<"u"&&!te(e),ut=e=>e.nodeType===8,ft=e=>e.nodeType===3,X=e=>e.tagName==="IMG",oe=e=>e.tagName==="VIDEO",ht=e=>e.tagName==="CANVAS",pt=e=>e.tagName==="TEXTAREA",gt=e=>e.tagName==="INPUT",mt=e=>e.tagName==="STYLE",wt=e=>e.tagName==="SCRIPT",yt=e=>e.tagName==="SELECT",bt=e=>e.tagName==="SLOT",vt=e=>e.tagName==="IFRAME",xt=(...e)=>console.warn(Ae,...e);function St(e){let t=e?.createElement?.("canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}var fe=e=>e.startsWith("data:");function De(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(R&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!R)return e;let r=ne().implementation.createHTMLDocument(),o=r.createElement("base"),n=r.createElement("a");return r.head.appendChild(o),r.body.appendChild(n),t&&(o.href=t),n.href=e,n.href}function ne(e){return(e&&U(e)?e?.ownerDocument:e)??window.document}var se="http://www.w3.org/2000/svg";function Et(e,t,r){let o=ne(r).createElementNS(se,"svg");return o.setAttributeNS(null,"width",e.toString()),o.setAttributeNS(null,"height",t.toString()),o.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),o}function Ct(e,t){let r=new XMLSerializer().serializeToString(e);return t&&(r=r.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`}function kt(e,t){return new Promise((r,o)=>{let n=new FileReader;n.onload=()=>r(n.result),n.onerror=()=>o(n.error),n.onabort=()=>o(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?n.readAsDataURL(e):t==="arrayBuffer"&&n.readAsArrayBuffer(e)})}var Nt=e=>kt(e,"dataUrl");function K(e,t){let r=ne(t).createElement("img");return r.decoding="sync",r.loading="eager",r.src=e,r}function Q(e,t){return new Promise(r=>{let{timeout:o,ownerDocument:n,onError:s,onWarn:a}=t??{},i=typeof e=="string"?K(e,ne(n)):e,p=null,d=null;function c(){r(i),p&&clearTimeout(p),d?.()}if(o&&(p=setTimeout(c,o)),oe(i)){let h=i.currentSrc||i.src;if(!h)return i.poster?Q(i.poster,t).then(r):c();if(i.readyState>=2)return c();let g=c,m=y=>{a?.("Failed video load",h,y),s?.(y),c()};d=()=>{i.removeEventListener("loadeddata",g),i.removeEventListener("error",m)},i.addEventListener("loadeddata",g,{once:!0}),i.addEventListener("error",m,{once:!0})}else{let h=Pe(i)?i.href.baseVal:i.currentSrc||i.src;if(!h)return c();let g=async()=>{if(X(i)&&"decode"in i)try{await i.decode()}catch(y){a?.("Failed to decode image, trying to render anyway",i.dataset.originalSrc||h,y)}c()},m=y=>{a?.("Failed image load",i.dataset.originalSrc||h,y),c()};if(X(i)&&i.complete)return g();d=()=>{i.removeEventListener("load",g),i.removeEventListener("error",m)},i.addEventListener("load",g,{once:!0}),i.addEventListener("error",m,{once:!0})}})}async function At(e,t){Z(e)&&(X(e)||oe(e)?await Q(e,t):await Promise.all(["img","video"].flatMap(r=>Array.from(e.querySelectorAll(r)).map(o=>Q(o,t)))))}var Ie=(function(){let t=0,r=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${r()}${t}`)})();function Fe(e){return e?.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}var xe=0;function Tt(e){let t=`${Ae}[#${xe}]`;return xe++,{time:r=>e&&console.time(`${t} ${r}`),timeEnd:r=>e&&console.timeEnd(`${t} ${r}`),warn:(...r)=>e&&xt(...r)}}function Pt(e){return{cache:e?"no-cache":"force-cache"}}async function Le(e,t){return it(e)?e:Dt(e,{...t,autoDestruct:!0})}async function Dt(e,t){let{scale:r=1,workerUrl:o,workerNumber:n=1}=t||{},s=!!t?.debug,a=t?.features??!0,i=e.ownerDocument??(R?window.document:void 0),p=e.ownerDocument?.defaultView??(R?window:void 0),d=new Map,c={width:0,height:0,quality:1,type:"image/png",scale:r,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:s,fetch:{requestInit:Pt(t?.fetch?.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t?.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:n,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:Tt(s),node:e,ownerDocument:i,ownerWindow:p,dpi:r===1?null:96*r,svgStyleElement:_e(i),svgDefsElement:i?.createElementNS(se,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:st&&o&&n?n:0})].map(()=>{try{let m=new Worker(o);return m.onmessage=async y=>{let{url:l,result:w}=y.data;w?d.get(l)?.resolve?.(w):d.get(l)?.reject?.(new Error(`Error receiving message from worker: ${l}`))},m.onmessageerror=y=>{let{url:l}=y.data;d.get(l)?.reject?.(new Error(`Error receiving message from worker: ${l}`))},m}catch(m){return c.log.warn("Failed to new Worker",m),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[St(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:a,isEnable:m=>m==="restoreScrollPosition"?typeof a=="boolean"?!1:a[m]??!1:typeof a=="boolean"?a:a[m]??!0,shadowRoots:[]};c.log.time("wait until load"),await At(e,{timeout:c.timeout,onWarn:c.log.warn}),c.log.timeEnd("wait until load");let{width:h,height:g}=It(e,c);return c.width=h,c.height=g,c}function _e(e){if(!e)return;let t=e.createElement("style"),r=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(r),t}function It(e,t){let{width:r,height:o}=t;if(U(e)&&(!r||!o)){let n=e.getBoundingClientRect();r=r||n.width||Number(e.getAttribute("width"))||0,o=o||n.height||Number(e.getAttribute("height"))||0}return{width:r,height:o}}async function Ft(e,t){let{log:r,timeout:o,drawImageCount:n,drawImageInterval:s}=t;r.time("image to canvas");let a=await Q(e,{timeout:o,onWarn:t.log.warn}),{canvas:i,context2d:p}=Lt(e.ownerDocument,t),d=()=>{try{p?.drawImage(a,0,0,i.width,i.height)}catch(c){t.log.warn("Failed to drawImage",c)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let c=0;c<n;c++)await new Promise(h=>{setTimeout(()=>{p?.clearRect(0,0,i.width,i.height),d(),h()},c+s)});return t.drawImageCount=0,r.timeEnd("image to canvas"),i}function Lt(e,t){let{width:r,height:o,scale:n,backgroundColor:s,maximumCanvasSize:a}=t,i=e.createElement("canvas");i.width=Math.floor(r*n),i.height=Math.floor(o*n),i.style.width=`${r}px`,i.style.height=`${o}px`,a&&(i.width>a||i.height>a)&&(i.width>a&&i.height>a?i.width>i.height?(i.height*=a/i.width,i.width=a):(i.width*=a/i.height,i.height=a):i.width>a?(i.height*=a/i.width,i.width=a):(i.width*=a/i.height,i.height=a));let p=i.getContext("2d");return p&&s&&(p.fillStyle=s,p.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:p}}function Me(e,t){if(e.ownerDocument)try{let s=e.toDataURL();if(s!=="data:,")return K(s,e.ownerDocument)}catch(s){t.log.warn("Failed to clone canvas",s)}let r=e.cloneNode(!1),o=e.getContext("2d"),n=r.getContext("2d");try{return o&&n&&n.putImageData(o.getImageData(0,0,e.width,e.height),0,0),r}catch(s){t.log.warn("Failed to clone canvas",s)}return r}function _t(e,t){try{if(e?.contentDocument?.documentElement)return me(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function Mt(e){let t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function Ut(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return K(e.poster,e.ownerDocument);let r=e.cloneNode(!1);r.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(r.src=e.currentSrc);let o=r.ownerDocument;if(o){let n=!0;if(await Q(r,{onError:()=>n=!1,onWarn:t.log.warn}),!n)return e.poster?K(e.poster,e.ownerDocument):r;r.currentTime=e.currentTime,await new Promise(a=>{r.addEventListener("seeked",a,{once:!0})});let s=o.createElement("canvas");s.width=e.offsetWidth,s.height=e.offsetHeight;try{let a=s.getContext("2d");a&&a.drawImage(r,0,0,s.width,s.height)}catch(a){return t.log.warn("Failed to clone video",a),e.poster?K(e.poster,e.ownerDocument):r}return Me(s,t)}return r}function $t(e,t){return ht(e)?Me(e,t):vt(e)?_t(e,t):X(e)?Mt(e):oe(e)?Ut(e,t):e.cloneNode(!1)}function Ot(e){let t=e.sandbox;if(!t){let{ownerDocument:r}=e;try{r&&(t=r.createElement("iframe"),t.id=`__SANDBOX__${Ie()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",r.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(o){e.log.warn("Failed to getSandBox",o)}}return t}var Rt=["width","height","-webkit-text-fill-color"],Bt=["stroke","fill"];function Ue(e,t,r){let{defaultComputedStyles:o}=r,n=e.nodeName.toLowerCase(),s=te(e)&&n!=="svg",a=s?Bt.map(l=>[l,e.getAttribute(l)]).filter(([,l])=>l!==null):[],i=[s&&"svg",n,a.map((l,w)=>`${l}=${w}`).join(","),t].filter(Boolean).join(":");if(o.has(i))return o.get(i);let d=Ot(r)?.contentWindow;if(!d)return new Map;let c=d?.document,h,g;s?(h=c.createElementNS(se,"svg"),g=h.ownerDocument.createElementNS(h.namespaceURI,n),a.forEach(([l,w])=>{g.setAttributeNS(null,l,w)}),h.appendChild(g)):h=g=c.createElement(n),g.textContent=" ",c.body.appendChild(h);let m=d.getComputedStyle(g,t),y=new Map;for(let l=m.length,w=0;w<l;w++){let u=m.item(w);Rt.includes(u)||y.set(u,m.getPropertyValue(u))}return c.body.removeChild(h),o.set(i,y),y}function $e(e,t,r){let o=new Map,n=[],s=new Map;if(r)for(let i of r)a(i);else for(let i=e.length,p=0;p<i;p++){let d=e.item(p);a(d)}for(let i=n.length,p=0;p<i;p++)s.get(n[p])?.forEach((d,c)=>o.set(c,d));function a(i){let p=e.getPropertyValue(i),d=e.getPropertyPriority(i),c=i.lastIndexOf("-"),h=c>-1?i.substring(0,c):void 0;if(h){let g=s.get(h);g||(g=new Map,s.set(h,g)),g.set(i,[p,d])}t.get(i)===p&&!d||(h?n.push(h):o.set(i,[p,d]))}return o}function zt(e,t,r,o){let{ownerWindow:n,includeStyleProperties:s,currentParentNodeStyle:a}=o,i=t.style,p=n.getComputedStyle(e),d=Ue(e,null,o);a?.forEach((h,g)=>{d.delete(g)});let c=$e(p,d,s);c.delete("transition-property"),c.delete("all"),c.delete("d"),c.delete("content"),r&&(c.delete("position"),c.delete("margin-top"),c.delete("margin-right"),c.delete("margin-bottom"),c.delete("margin-left"),c.delete("margin-block-start"),c.delete("margin-block-end"),c.delete("margin-inline-start"),c.delete("margin-inline-end"),c.set("box-sizing",["border-box",""])),c.get("background-clip")?.[0]==="text"&&t.classList.add("______background-clip--text"),Te&&(c.has("font-kerning")||c.set("font-kerning",["normal",""]),(c.get("overflow-x")?.[0]==="hidden"||c.get("overflow-y")?.[0]==="hidden")&&c.get("text-overflow")?.[0]==="ellipsis"&&e.scrollWidth===e.clientWidth&&c.set("text-overflow",["clip",""]));for(let h=i.length,g=0;g<h;g++)i.removeProperty(i.item(g));return c.forEach(([h,g],m)=>{i.setProperty(m,h,g)}),c}function jt(e,t){(pt(e)||gt(e)||yt(e))&&t.setAttribute("value",e.value)}var qt=["::before","::after"],Ht=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Wt(e,t,r,o,n){let{ownerWindow:s,svgStyleElement:a,svgStyles:i,currentNodeStyle:p}=o;if(!a||!s)return;function d(c){let h=s.getComputedStyle(e,c),g=h.getPropertyValue("content");if(!g||g==="none")return;n?.(g),g=g.replace(/(')|(")|(counter\(.+\))/g,"");let m=[Ie()],y=Ue(e,c,o);p?.forEach((v,x)=>{y.delete(x)});let l=$e(h,y,o.includeStyleProperties);l.delete("content"),l.delete("-webkit-locale"),l.get("background-clip")?.[0]==="text"&&t.classList.add("______background-clip--text");let w=[`content: '${g}';`];if(l.forEach(([v,x],A)=>{w.push(`${A}: ${v}${x?" !important":""};`)}),w.length===1)return;try{t.className=[t.className,...m].join(" ")}catch(v){o.log.warn("Failed to copyPseudoClass",v);return}let u=w.join(`
  `),f=i.get(u);f||(f=[],i.set(u,f)),f.push(`.${m[0]}${c}`)}qt.forEach(d),r&&Ht.forEach(d)}var Se=new Set(["symbol"]);async function Ee(e,t,r,o,n){if(U(r)&&(mt(r)||wt(r))||o.filter&&!o.filter(r))return;Se.has(t.nodeName)||Se.has(r.nodeName)?o.currentParentNodeStyle=void 0:o.currentParentNodeStyle=o.currentNodeStyle;let s=await me(r,o,!1,n);o.isEnable("restoreScrollPosition")&&Vt(e,s),t.appendChild(s)}async function Ce(e,t,r,o){let n=e.firstChild;U(e)&&e.shadowRoot&&(n=e.shadowRoot?.firstChild,r.shadowRoots.push(e.shadowRoot));for(let s=n;s;s=s.nextSibling)if(!ut(s))if(U(s)&&bt(s)&&typeof s.assignedNodes=="function"){let a=s.assignedNodes();for(let i=0;i<a.length;i++)await Ee(e,t,a[i],r,o)}else await Ee(e,t,s,r,o)}function Vt(e,t){if(!Z(e)||!Z(t))return;let{scrollTop:r,scrollLeft:o}=e;if(!r&&!o)return;let{transform:n}=t.style,s=new DOMMatrix(n),{a,b:i,c:p,d}=s;s.a=1,s.b=0,s.c=0,s.d=1,s.translateSelf(-o,-r),s.a=a,s.b=i,s.c=p,s.d=d,t.style.transform=s.toString()}function Kt(e,t){let{backgroundColor:r,width:o,height:n,style:s}=t,a=e.style;if(r&&a.setProperty("background-color",r,"important"),o&&a.setProperty("width",`${o}px`,"important"),n&&a.setProperty("height",`${n}px`,"important"),s)for(let i in s)a[i]=s[i]}var Xt=/^[\w-:]+$/;async function me(e,t,r=!1,o){let{ownerDocument:n,ownerWindow:s,fontFamilies:a,onCloneEachNode:i}=t;if(n&&ft(e))return o&&/\S/.test(e.data)&&o(e.data),n.createTextNode(e.data);if(n&&s&&U(e)&&(Z(e)||te(e))){let d=await $t(e,t);if(t.isEnable("removeAbnormalAttributes")){let l=d.getAttributeNames();for(let w=l.length,u=0;u<w;u++){let f=l[u];Xt.test(f)||d.removeAttribute(f)}}let c=t.currentNodeStyle=zt(e,d,r,t);r&&Kt(d,t);let h=!1;if(t.isEnable("copyScrollbar")){let l=[c.get("overflow-x")?.[0],c.get("overflow-y")?.[0]];h=l.includes("scroll")||(l.includes("auto")||l.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}let g=c.get("text-transform")?.[0],m=Fe(c.get("font-family")?.[0]),y=m?l=>{g==="uppercase"?l=l.toUpperCase():g==="lowercase"?l=l.toLowerCase():g==="capitalize"&&(l=l[0].toUpperCase()+l.substring(1)),m.forEach(w=>{let u=a.get(w);u||a.set(w,u=new Set),l.split("").forEach(f=>u.add(f))})}:void 0;return Wt(e,d,h,t,y),jt(e,d),oe(e)||await Ce(e,d,t,y),await i?.(d),d}let p=e.cloneNode(!1);return await Ce(e,p,t),await i?.(p),p}function Gt(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Yt(e){let{url:t,timeout:r,responseType:o,...n}=e,s=new AbortController,a=r?setTimeout(()=>s.abort(),r):void 0;return fetch(t,{signal:s.signal,...n}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(o){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then(Nt);default:return i.text()}}).finally(()=>clearTimeout(a))}function ee(e,t){let{url:r,requestType:o="text",responseType:n="text",imageDom:s}=t,a=r,{timeout:i,acceptOfImage:p,requests:d,fetchFn:c,fetch:{requestInit:h,bypassingCache:g,placeholderImage:m},font:y,workers:l,fontFamilies:w}=e;o==="image"&&(re||ge)&&e.drawImageCount++;let u=d.get(r);if(!u){g&&g instanceof RegExp&&g.test(a)&&(a+=(/\?/.test(a)?"&":"?")+new Date().getTime());let f=o.startsWith("font")&&y&&y.minify,v=new Set;f&&o.split(";")[1].split(",").forEach(I=>{w.has(I)&&w.get(I).forEach(L=>v.add(L))});let x=f&&v.size,A={url:a,timeout:i,responseType:x?"arrayBuffer":n,headers:o==="image"?{accept:p}:void 0,...h};u={type:o,resolve:void 0,reject:void 0,response:null},u.response=(async()=>{if(c&&o==="image"){let N=await c(r);if(N)return N}return!re&&r.startsWith("http")&&l.length?new Promise((N,I)=>{l[d.size&l.length-1].postMessage({rawUrl:r,...A}),u.resolve=N,u.reject=I}):Yt(A)})().catch(N=>{if(d.delete(r),o==="image"&&m)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",a),typeof m=="string"?m:m(s);throw N}),d.set(r,u)}return u.response}async function Oe(e,t,r,o){if(!Re(e))return e;for(let[n,s]of Jt(e,t))try{let a=await ee(r,{url:s,requestType:o?"image":"text",responseType:"dataUrl"});e=e.replace(Zt(n),`$1${a}$3`)}catch(a){r.log.warn("Failed to fetch css data url",n,a)}return e}function Re(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}var Be=/url\((['"]?)([^'"]+?)\1\)/g;function Jt(e,t){let r=[];return e.replace(Be,(o,n,s)=>(r.push([s,De(s,t)]),o)),r.filter(([o])=>!fe(o))}function Zt(e){let t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}var Qt=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function er(e,t){return Qt.map(r=>{let o=e.getPropertyValue(r);return!o||o==="none"?null:((re||ge)&&t.drawImageCount++,Oe(o,null,t,!0).then(n=>{!n||o===n||e.setProperty(r,n,e.getPropertyPriority(r))}))}).filter(Boolean)}function tr(e,t){if(X(e)){let r=e.currentSrc||e.src;if(!fe(r))return[ee(t,{url:r,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(o=>{o&&(e.srcset="",e.dataset.originalSrc=r,e.src=o||"")})];(re||ge)&&t.drawImageCount++}else if(te(e)&&!fe(e.href.baseVal)){let r=e.href.baseVal;return[ee(t,{url:r,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(o=>{o&&(e.dataset.originalSrc=r,e.href.baseVal=o||"")})]}return[]}function rr(e,t){let{ownerDocument:r,svgDefsElement:o}=t,n=e.getAttribute("href")??e.getAttribute("xlink:href");if(!n)return[];let[s,a]=n.split("#");if(a){let i=`#${a}`,p=t.shadowRoots.reduce((d,c)=>d??c.querySelector(`svg ${i}`),r?.querySelector(`svg ${i}`));if(s&&e.setAttribute("href",i),o?.querySelector(i))return[];if(p)return o?.appendChild(p.cloneNode(!0)),[];if(s)return[ee(t,{url:s,responseType:"text"}).then(d=>{o?.insertAdjacentHTML("beforeend",d)})]}return[]}function ze(e,t){let{tasks:r}=t;U(e)&&((X(e)||Pe(e))&&r.push(...tr(e,t)),dt(e)&&r.push(...rr(e,t))),Z(e)&&r.push(...er(e.style,t)),e.childNodes.forEach(o=>{ze(o,t)})}async function or(e,t){let{ownerDocument:r,svgStyleElement:o,fontFamilies:n,fontCssTexts:s,tasks:a,font:i}=t;if(!(!r||!o||!n.size))if(i&&i.cssText){let p=Ne(i.cssText,t);o.appendChild(r.createTextNode(`${p}
`))}else{let p=Array.from(r.styleSheets).filter(m=>{try{return"cssRules"in m&&!!m.cssRules.length}catch(y){return t.log.warn(`Error while reading CSS rules from ${m.href}`,y),!1}}),d=r.implementation.createHTMLDocument(""),c=d.createElement("style");d.head.appendChild(c);let h=c.sheet;await Promise.all(p.flatMap(m=>Array.from(m.cssRules).map(async y=>{if(lt(y)){let l=y.href,w="";try{w=await ee(t,{url:l,requestType:"text",responseType:"text"})}catch(f){t.log.warn(`Error fetch remote css import from ${l}`,f)}let u=w.replace(Be,(f,v,x)=>f.replace(x,De(x,l)));for(let f of sr(u))try{h.insertRule(f,h.cssRules.length)}catch(v){t.log.warn("Error inserting rule from remote css import",{rule:f,error:v})}}}))),h.cssRules.length&&p.push(h);let g=[];p.forEach(m=>{he(m.cssRules,g)}),g.filter(m=>at(m)&&Re(m.style.getPropertyValue("src"))&&Fe(m.style.getPropertyValue("font-family"))?.some(y=>n.has(y))).forEach(m=>{let y=m,l=s.get(y.cssText);l?o.appendChild(r.createTextNode(`${l}
`)):a.push(Oe(y.cssText,y.parentStyleSheet?y.parentStyleSheet.href:null,t).then(w=>{w=Ne(w,t),s.set(y.cssText,w),o.appendChild(r.createTextNode(`${w}
`))}))})}}var nr=/(\/\*[\s\S]*?\*\/)/g,ke=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function sr(e){if(e==null)return[];let t=[],r=e.replace(nr,"");for(;;){let s=ke.exec(r);if(!s)break;t.push(s[0])}r=r.replace(ke,"");let o=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,n=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let s=o.exec(r);if(s)n.lastIndex=o.lastIndex;else if(s=n.exec(r),s)o.lastIndex=n.lastIndex;else break;t.push(s[0])}return t}var ir=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,ar=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Ne(e,t){let{font:r}=t,o=r?r?.preferredFormat:void 0;return o?e.replace(ar,n=>{for(;;){let[s,,a]=ir.exec(n)||[];if(!a)return"";if(a===o)return`src: ${s};`}}):e}function he(e,t=[]){for(let r of Array.from(e))ct(r)?t.push(...he(r.cssRules)):"cssRules"in r?he(r.cssRules,t):t.push(r);return t}var lr=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function cr(e){return lr.test(e.innerHTML)}async function dr(e,t){let r=await Le(e,t);if(U(r.node)&&te(r.node)&&!cr(r.node))return r.node;let{ownerDocument:o,log:n,tasks:s,svgStyleElement:a,svgDefsElement:i,svgStyles:p,font:d,progress:c,autoDestruct:h,onCloneNode:g,onEmbedNode:m,onCreateForeignObjectSvg:y}=r;n.time("clone node");let l=await me(r.node,r,!0);if(a&&o){let x="";p.forEach((A,N)=>{x+=`${A.join(`,
`)} {
  ${N}
}
`}),a.appendChild(o.createTextNode(x))}n.timeEnd("clone node"),await g?.(l),d!==!1&&U(l)&&(n.time("embed web font"),await or(l,r),n.timeEnd("embed web font")),n.time("embed node"),ze(l,r);let w=s.length,u=0,f=async()=>{for(;;){let x=s.pop();if(!x)break;try{await x}catch(A){r.log.warn("Failed to run task",A)}c?.(++u,w)}};c?.(u,w),await Promise.all([...Array.from({length:4})].map(f)),n.timeEnd("embed node"),await m?.(l);let v=ur(l,r);return i&&v.insertBefore(i,v.children[0]),a&&v.insertBefore(a,v.children[0]),h&&Gt(r),await y?.(v),v}function ur(e,t){let{width:r,height:o}=t,n=Et(r,o,e.ownerDocument),s=n.ownerDocument.createElementNS(n.namespaceURI,"foreignObject");return s.setAttributeNS(null,"x","0%"),s.setAttributeNS(null,"y","0%"),s.setAttributeNS(null,"width","100%"),s.setAttributeNS(null,"height","100%"),s.append(e),n.appendChild(s),n}async function je(e,t){let r=await Le(e,t),o=await dr(r),n=Ct(o,r.isEnable("removeControlCharacter"));r.autoDestruct||(r.svgStyleElement=_e(r.ownerDocument),r.svgDefsElement=r.ownerDocument?.createElementNS(se,"defs"),r.svgStyles.clear());let s=K(n,o.ownerDocument);return await Ft(s,r)}function He(e,t,r=1){if(!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<=0)return null;let o=Number.isFinite(r)&&r>0?Math.min(2,Math.max(1,r)):1,n=e*t,s=Math.min(o,3e4/e,3e4/t,Math.sqrt(1e8/n));return!Number.isFinite(s)||s<.5?null:Math.max(.5,Math.floor(s*100)/100)}function qe(e){return String(e??"").replace(/[\u0000-\u001f\u007f]/gu," ").replace(/[\\/:*?"<>|]/gu," ").replace(/\s+/gu," ").replace(/^[.\s]+|[.\s]+$/gu,"").slice(0,48).trim()}function We(e,t,r=new Date){let o=qe(e),n=qe(t).replace(/[^A-Za-z0-9._-]/gu,""),s=o||n||"session",a=p=>String(p).padStart(2,"0"),i=`${r.getFullYear()}${a(r.getMonth()+1)}${a(r.getDate())}-${a(r.getHours())}${a(r.getMinutes())}${a(r.getSeconds())}`;return`${s}-${i}.png`}var fr=`
display position top right bottom left inset-block-start inset-block-end inset-inline-start inset-inline-end
z-index box-sizing float clear vertical-align isolation overflow-x overflow-y overflow-clip-margin clip clip-path
width height min-width min-height max-width max-height inline-size block-size min-inline-size min-block-size max-inline-size max-block-size
aspect-ratio object-fit object-position
margin-top margin-right margin-bottom margin-left margin-block-start margin-block-end margin-inline-start margin-inline-end
padding-top padding-right padding-bottom padding-left padding-block-start padding-block-end padding-inline-start padding-inline-end
row-gap column-gap gap
flex-direction flex-wrap flex-grow flex-shrink flex-basis order align-items align-content align-self
justify-content justify-items justify-self place-content place-items place-self
grid-template-columns grid-template-rows grid-template-areas grid-auto-columns grid-auto-rows grid-auto-flow
grid-column-start grid-column-end grid-row-start grid-row-end grid-column grid-row
border-top-width border-top-style border-top-color border-right-width border-right-style border-right-color
border-bottom-width border-bottom-style border-bottom-color border-left-width border-left-style border-left-color
border-block-start-width border-block-start-style border-block-start-color border-block-end-width border-block-end-style border-block-end-color
border-inline-start-width border-inline-start-style border-inline-start-color border-inline-end-width border-inline-end-style border-inline-end-color
border-top-left-radius border-top-right-radius border-bottom-right-radius border-bottom-left-radius
border-start-start-radius border-start-end-radius border-end-start-radius border-end-end-radius
border-collapse border-spacing table-layout caption-side empty-cells
border-image-source border-image-slice border-image-width border-image-outset border-image-repeat
box-shadow outline-width outline-style outline-color outline-offset
background-color background-image background-attachment background-clip background-origin
background-position-x background-position-y background-size background-repeat background-blend-mode
color opacity
font-family font-size font-weight font-style font-stretch font-kerning font-feature-settings font-variation-settings
font-optical-sizing font-variant-ligatures font-variant-caps font-variant-numeric font-variant-east-asian font-synthesis
line-height letter-spacing word-spacing text-align text-align-last text-indent text-justify text-transform
text-decoration-line text-decoration-style text-decoration-color text-decoration-thickness text-decoration-skip-ink
text-underline-offset text-underline-position text-shadow text-overflow text-rendering text-size-adjust
text-wrap-mode text-wrap-style white-space white-space-collapse word-break overflow-wrap word-wrap hyphens line-break
tab-size direction unicode-bidi writing-mode
-webkit-font-smoothing -webkit-text-fill-color -webkit-text-stroke-color -webkit-text-stroke-width
-webkit-line-clamp -webkit-box-orient -webkit-box-decoration-break box-decoration-break
list-style-type list-style-position list-style-image
transform transform-origin translate rotate scale perspective perspective-origin backface-visibility
filter backdrop-filter mix-blend-mode
mask-image mask-mode mask-repeat mask-position-x mask-position-y mask-size mask-origin mask-clip mask-composite
-webkit-mask-image -webkit-mask-mode -webkit-mask-repeat -webkit-mask-position-x -webkit-mask-position-y
-webkit-mask-size -webkit-mask-origin -webkit-mask-clip -webkit-mask-composite
fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit
stroke-dasharray stroke-dashoffset stop-color stop-opacity vector-effect paint-order shape-rendering
visibility color-scheme zoom
`.trim().split(/\s+/u),Ve=Object.freeze([...new Set(fr)]);var k=class extends Error{constructor(t,r,o){super(r??t,o===void 0?void 0:{cause:o}),this.name="CaptureError",this.code=t}};function B(e){if(e?.reason instanceof Error)return e.reason;try{return new DOMException("The operation was aborted.","AbortError")}catch{let t=new Error("The operation was aborted.");return t.name="AbortError",t}}function H(e){if(e?.aborted)throw B(e)}function q(e,t){return new Promise((r,o)=>{if(t?.aborted){o(B(t));return}let n=()=>{clearTimeout(s),o(B(t))},s=setTimeout(()=>{t?.removeEventListener("abort",n),r()},e);t?.addEventListener("abort",n,{once:!0})})}function hr(e,t){return t?.aborted?Promise.reject(B(t)):new Promise((r,o)=>{let n=()=>{o(B(t))};t?.addEventListener("abort",n,{once:!0}),Promise.resolve(e).then(s=>{t?.removeEventListener("abort",n),r(s)},s=>{t?.removeEventListener("abort",n),o(s)})})}async function be(e,t,r,o=50){let n=Date.now();for(;!e();){if(H(t),Date.now()-n>=r)return!1;await q(o,t)}return!0}function pr(e,t){let r=e.closest('[data-phase="active"]')??e.closest("[data-phase]");if(r!==null&&r.contains(e)&&r.querySelector("header[data-window-drag]")!==null)return r;let o=e.parentElement;for(;o!==null&&o!==t.body;){if(o.querySelector?.("header[data-window-drag]")!==null)return o;o=o.parentElement}return e}function ie(e,t=globalThis.document){if(!t)return null;let r=t.querySelectorAll('[data-conversation-content][data-conversation-variant="main"]'),o=null;for(let s of r)if(s.getAttribute("data-conversation-session")===String(e)){o=s;break}if(o===null)return null;let n=o.querySelector("[data-conversation-scroll]");return{content:o,scroller:n,flow:n?.querySelector("[data-chat-flow]")??null,root:pr(o,t)}}async function gr(e,t,r,o){let n=Date.now(),s=0;for(;;){H(r);let a=t.getSnapshot(),i=ie(e,o);if(i?.flow&&i.scroller)return i;if(a.openState==="error")throw new k("noSession");if(i?.content&&a.openState==="open"){if(s===0&&(s=Date.now()),Date.now()-s>3500)throw new k("noChat")}else s=0;if(Date.now()-n>2e4)throw new k(i?.content?"noChat":"noSession");await q(50,r)}}async function Ke(e,{signal:t,onPages:r}={}){let o=0,n=0;for(let s=0;s<5e3;s+=1){H(t);let a=e.getSnapshot();if(a.openState==="error")throw new k("noSession");if(a.openState==="cold"||a.openState==="loading"){if(!await be(()=>{let d=e.getSnapshot();return d.openState!=="cold"&&d.openState!=="loading"},t,2e4))throw new k("history");if(a=e.getSnapshot(),a.openState==="error")throw new k("noSession")}if(!a.hasMore)return o;if(a.loadingOlder){if(!await be(()=>{let d=e.getSnapshot();return!d.loadingOlder||d.openState==="error"},t,3e4))throw new k("history");continue}if(a.historyLoadStatus==="pendingConsumption"){e.consumeOlder(),await q(0,t);continue}try{await hr(e.loadOlder(),t)}catch(p){if(t?.aborted)throw B(t);if(++n>1)throw new k("history",void 0,p);await q(120,t);continue}H(t),o+=1,r?.(o);let i=e.getSnapshot();if(i.openState==="error")throw new k("noSession");if(i.historyLoadStatus==="error"){if(++n>1)throw new k("history");await q(120,t);continue}if(n=0,i.hasMore){await q(0,t);continue}return o}throw new k("history")}async function we(e,t,r,o){let n=null,s="",a=0;for(let i=0;i<400;i+=1){H(r);let p=ie(t,o);if(p?.flow&&p.scroller){n=p;let d=e.getSnapshot(),c=`${p.scroller.scrollHeight}:${p.flow.childElementCount}:${d.historyLoadStatus}:${d.hasMore}`;if(d.historyLoadStatus!=="loading"&&c===s?a+=1:a=0,s=c,a>=4)return p}else a=0;await q(32,r)}if(n?.flow&&n.scroller)return n;throw new k("noChat")}function Xe(e){let t=String(e??"").replace(/\s+/gu,"").toLowerCase();return t===""||t==="transparent"||t==="rgba(0,0,0,0)"||t==="color(srgb000/0)"}function mr(e){let t=e;for(;t&&t.nodeType===1;){let n=getComputedStyle(t).backgroundColor;if(!Xe(n))return n;t=t.parentElement}let r=e.ownerDocument?.defaultView,o=r?getComputedStyle(e.ownerDocument.body).backgroundColor:"";return Xe(o)?r?.matchMedia?.("(prefers-color-scheme: dark)").matches?"#171717":"#ffffff":o}function ye(e,t){return e.nodeType===1&&e.matches(t)?e:e.querySelector(t)}function wr(e){let t=e.querySelector("[data-composer-seat]");if(!t)return 0;let r=t.getBoundingClientRect();return r.height>0?Math.ceil(r.height):0}function yr(e){let t=e.flow?.parentElement;for(;t&&t!==e.root&&t!==e.content;){let r=!1;for(let o of t.children)if(o.hasAttribute?.("data-chat-aside")){r=!0;break}if(r){let o=e.flow;for(;o.parentElement&&o.parentElement!==t;)o=o.parentElement;if(o.parentElement!==t)return new Set;let n=new Set;for(let s of t.children)s!==o&&n.add(s);return n}t=t.parentElement}return new Set}function br(e){let{content:t,scroller:r}=e,o=t.getBoundingClientRect();if(!(o.width>0)||!(r.clientHeight>0))throw new k("capture");let n=wr(r),s=Math.max(1,Math.ceil(r.scrollHeight-n));return{width:Math.max(1,Math.ceil(o.width)),height:s,contentHeight:s,composerHeight:n}}async function vr(e){return new Promise((t,r)=>{try{e.toBlob(o=>{o?t(o):r(new Error("The browser returned an empty PNG."))},"image/png")}catch(o){r(o)}})}async function xr(e,t){let r=[...e.querySelectorAll("img")].filter(n=>!n.complete);if(r.length===0)return;let o=[];for(let n of r)if(n.loading==="lazy"){let s=n.getAttribute("loading");n.loading="eager",o.push(()=>{s===null?n.removeAttribute("loading"):n.setAttribute("loading",s)})}try{await be(()=>r.every(n=>n.complete),t,5e3,50)}finally{for(let n of o)n()}}async function Sr(e,t,{signal:r,scale:o,onProgress:n}){let s=e.content,a=mr(s),i=yr(e),p={width:t.width,height:t.height,scale:o,type:"image/png",backgroundColor:a,includeStyleProperties:Ve,timeout:3e4,progress:(h,g)=>{r?.aborted||n?.(h,g)},fetch:{requestInit:{cache:"force-cache",credentials:"include"}},filter:h=>h?.nodeType!==1?!0:h.hidden||i.has(h)?!1:!h.matches("[data-composer-seat]"),onCloneEachNode:h=>{if(!(h?.nodeType!==1||!h.style)){for(let g=h.style.length-1;g>=0;g-=1){let m=h.style.item(g);m.startsWith("--")&&h.style.removeProperty(m)}if(h.matches("code")&&!h.closest("pre")&&(h.style.removeProperty("width"),h.style.removeProperty("inline-size")),h.matches('[class*="tableScroll"]')){h.style.setProperty("height","auto","important");let g=h.querySelector("table");if(g){for(let m of g.querySelectorAll("th, td"))m.style.removeProperty("width"),m.style.removeProperty("inline-size");g.style.removeProperty("width"),g.style.removeProperty("inline-size"),String(h.className).includes("tableFill")&&g.style.setProperty("width","100%","important")}}}},onCloneNode:h=>{let g=ye(h,'[data-conversation-content][data-conversation-variant="main"]')??ye(h,"[data-conversation-content]");g&&(g.style.setProperty("height",`${t.contentHeight}px`,"important"),g.style.setProperty("min-height","0","important"),g.style.setProperty("flex","0 0 auto","important"),g.style.setProperty("overflow","visible","important"));let m=ye(h,"[data-conversation-scroll]");m&&(m.style.setProperty("height",`${t.contentHeight}px`,"important"),m.style.setProperty("min-height","0","important"),m.style.setProperty("flex","0 0 auto","important"),m.style.setProperty("overflow-x","visible","important"),m.style.setProperty("overflow-y","visible","important"))}},d;try{d=await je(s,p)}catch(h){throw r?.aborted?B(r):new k("capture",void 0,h)}if(H(r),!d||d.width<1||d.height<1)throw new k("capture");let c;try{c=await vr(d)}catch(h){throw r?.aborted?B(r):new k("capture",void 0,h)}return H(r),{blob:c,pixelWidth:d.width,pixelHeight:d.height,scale:o}}async function Ge({sessionId:e,session:t,signal:r,onPages:o,onRenderStart:n,onRenderProgress:s}){let a=globalThis.document;await gr(e,t,r,a);let i=await Ke(t,{signal:r,onPages:o}),p=await we(t,e,r,a);if(t.getSnapshot().hasMore&&(i+=await Ke(t,{signal:r,onPages:o}),p=await we(t,e,r,a)),t.getSnapshot().hasMore)throw new k("history");await xr(p.content,r),p=await we(t,e,r,a);let d=br(p),c=He(d.width,d.height,globalThis.devicePixelRatio??1);if(c===null)throw new k("tooLong");return n?.({width:d.width,height:d.height,scale:c}),{...await Sr(p,d,{signal:r,scale:c,onProgress:s}),pages:i,cssWidth:d.width,cssHeight:d.height}}var ae="session-screenshot",Ye={"action.share":"Create conversation screenshot","dialog.title":"Conversation screenshot","dialog.description":"Load the full conversation and create one image that is easy to share.","dialog.close":"Close","dialog.loading.title":"Preparing screenshot","dialog.loading.history":"Loading the full conversation history\u2026","dialog.loading.historyPages":"Loading the full conversation history\u2026 ({pages} pages loaded)","dialog.loading.render":"Rendering the screenshot\u2026","dialog.loading.renderProgress":"Rendering the screenshot\u2026 ({current} of {total})","dialog.ready.description":"All history is loaded. The screenshot follows the current expanded or collapsed state of the conversation.","dialog.dimensions":"{width} \xD7 {height} px","dialog.copy":"Copy image","dialog.copying":"Copying\u2026","dialog.download":"Download PNG","dialog.share":"Share\u2026","dialog.share.opening":"Opening share\u2026","dialog.retry":"Try again","dialog.cancel":"Cancel","dialog.notice.copied":"Screenshot copied to the clipboard.","dialog.notice.copyFailed":"Couldn\u2019t copy the image. Download the PNG instead.","dialog.notice.shareCompleted":"System share completed.","dialog.notice.shareFailed":"Couldn\u2019t open system share. Copy or download the PNG instead.","dialog.error.title":"Couldn\u2019t create the screenshot","dialog.error.noSession":"The conversation is not available. Reopen it and try again.","dialog.error.noChat":"Open the Chat view, then create the screenshot again.","dialog.error.history":"Some history couldn\u2019t be loaded, so the screenshot would not be complete. Try again in a moment.","dialog.error.tooLong":"This conversation is too long for one image. Open a shorter branch or export the session instead.","dialog.error.capture":"The screenshot could not be rendered. Try again, or use a shorter conversation.","dialog.imageAlt":"Full screenshot of \u201C{title}\u201D"},Je={"action.share":"\u751F\u6210\u4F1A\u8BDD\u622A\u56FE","dialog.title":"\u4F1A\u8BDD\u622A\u56FE","dialog.description":"\u52A0\u8F7D\u5B8C\u6574\u5BF9\u8BDD\u5E76\u751F\u6210\u4E00\u5F20\u4FBF\u4E8E\u5206\u4EAB\u7684\u957F\u56FE\u3002","dialog.close":"\u5173\u95ED","dialog.loading.title":"\u6B63\u5728\u51C6\u5907\u622A\u56FE","dialog.loading.history":"\u6B63\u5728\u52A0\u8F7D\u5B8C\u6574\u7684\u5386\u53F2\u6D88\u606F\u2026","dialog.loading.historyPages":"\u6B63\u5728\u52A0\u8F7D\u5B8C\u6574\u7684\u5386\u53F2\u6D88\u606F\u2026\uFF08\u5DF2\u52A0\u8F7D {pages} \u9875\uFF09","dialog.loading.render":"\u6B63\u5728\u751F\u6210\u622A\u56FE\u2026","dialog.loading.renderProgress":"\u6B63\u5728\u751F\u6210\u622A\u56FE\u2026\uFF08{current}/{total}\uFF09","dialog.ready.description":"\u5DF2\u52A0\u8F7D\u5168\u90E8\u5386\u53F2\u6D88\u606F\u3002\u622A\u56FE\u4F1A\u4FDD\u7559\u5F53\u524D\u89C6\u56FE\u7684\u5C55\u5F00\u6216\u6298\u53E0\u72B6\u6001\u3002","dialog.dimensions":"{width} \xD7 {height} \u50CF\u7D20","dialog.copy":"\u590D\u5236\u56FE\u7247","dialog.copying":"\u6B63\u5728\u590D\u5236\u2026","dialog.download":"\u4E0B\u8F7D PNG","dialog.share":"\u5206\u4EAB\u2026","dialog.share.opening":"\u6B63\u5728\u6253\u5F00\u5206\u4EAB\u2026","dialog.retry":"\u91CD\u8BD5","dialog.cancel":"\u53D6\u6D88","dialog.notice.copied":"\u622A\u56FE\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002","dialog.notice.copyFailed":"\u65E0\u6CD5\u590D\u5236\u56FE\u7247\uFF0C\u8BF7\u6539\u4E3A\u4E0B\u8F7D PNG\u3002","dialog.notice.shareCompleted":"\u7CFB\u7EDF\u5206\u4EAB\u5DF2\u5B8C\u6210\u3002","dialog.notice.shareFailed":"\u65E0\u6CD5\u6253\u5F00\u7CFB\u7EDF\u5206\u4EAB\uFF0C\u8BF7\u6539\u4E3A\u590D\u5236\u6216\u4E0B\u8F7D PNG\u3002","dialog.error.title":"\u672A\u80FD\u751F\u6210\u622A\u56FE","dialog.error.noSession":"\u627E\u4E0D\u5230\u5F53\u524D\u4F1A\u8BDD\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u540E\u518D\u8BD5\u3002","dialog.error.noChat":"\u8BF7\u5148\u5207\u6362\u5230\u5BF9\u8BDD\u89C6\u56FE\uFF0C\u518D\u91CD\u65B0\u751F\u6210\u622A\u56FE\u3002","dialog.error.history":"\u90E8\u5206\u5386\u53F2\u6D88\u606F\u52A0\u8F7D\u5931\u8D25\uFF0C\u65E0\u6CD5\u751F\u6210\u5B8C\u6574\u622A\u56FE\u3002\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","dialog.error.tooLong":"\u8FD9\u4E2A\u4F1A\u8BDD\u592A\u957F\uFF0C\u8D85\u51FA\u4E86\u5355\u5F20\u5B8C\u6574\u622A\u56FE\u7684\u5927\u5C0F\u9650\u5236\u3002\u53EF\u4EE5\u6253\u5F00\u8F83\u77ED\u7684\u5206\u652F\uFF0C\u6216\u6539\u7528\u5BFC\u51FA\u4F1A\u8BDD\u3002","dialog.error.capture":"\u751F\u6210\u622A\u56FE\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\uFF1B\u4E5F\u53EF\u4EE5\u6362\u4E00\u4E2A\u8F83\u77ED\u7684\u4F1A\u8BDD\u3002","dialog.imageAlt":"\u201C{title}\u201D\u7684\u5B8C\u6574\u4F1A\u8BDD\u622A\u56FE"};var Ze=`
.dsh-sss-root {
  box-sizing: border-box;
  pointer-events: auto;
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: max(24px, var(--dsh-frame-overlay-top, 24px)) 24px;
  isolation: isolate;
  animation: dsh-sss-fade-in 140ms ease-out;
}
.dsh-sss-mask {
  position: absolute;
  inset: var(--dsh-frame-chrome-top, 0px) 0 0;
  background: var(--dsw-alias-bg-mask-1, color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent));
  backdrop-filter: blur(6px);
}
.dsh-sss-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  border: 0;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
}
.dsh-sss-dialog {
  box-sizing: border-box;
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(960px, 100%);
  max-height: 100%;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: var(--dsw-radius-panel, 16px);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-prominent, 0 20px 64px color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent));
  outline: none;
  animation: dsh-sss-dialog-in 160ms ease-out;
}
.dsh-sss-dialog:focus { outline: none; }
.dsh-sss-dialog[data-phase='preparing'],
.dsh-sss-dialog[data-phase='rendering'],
.dsh-sss-dialog[data-phase='error'] {
  width: min(560px, 100%);
}
.dsh-sss-dialog[data-phase='ready'] {
  height: min(840px, 100%);
}
.dsh-sss-head {
  flex: none;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 12px;
}
.dsh-sss-heading { min-width: 0; }
.dsh-sss-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
}
.dsh-sss-subtitle {
  margin: 4px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dsh-sss-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  margin-top: -2px;
  margin-right: -4px;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.dsh-sss-close:hover { background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent); }
.dsh-sss-close:focus-visible,
.dsh-sss-button:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.dsh-sss-body {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
  padding: 0 24px;
}
.dsh-sss-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 188px;
  padding: 18px 12px 26px;
  text-align: center;
}
.dsh-sss-spinner {
  width: 28px;
  height: 28px;
  box-sizing: border-box;
  border: 3px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 20%, transparent);
  border-top-color: var(--dsw-alias-brand-primary);
  border-radius: 50%;
  animation: dsh-sss-spin 900ms linear infinite;
}
.dsh-sss-loading-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
  font-weight: 600;
}
.dsh-sss-loading-text {
  margin: 0;
  min-height: 20px;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dsh-sss-progress {
  width: min(320px, 100%);
  height: 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
}
.dsh-sss-progress-fill {
  width: 0;
  height: 100%;
  border-radius: inherit;
  background: var(--dsw-alias-brand-primary);
  transition: width 160ms ease-out;
}
.dsh-sss-progress.is-indeterminate .dsh-sss-progress-fill {
  width: 38%;
  animation: dsh-sss-indeterminate 1400ms ease-in-out infinite;
}
.dsh-sss-error {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 10px 0 8px;
  padding: 16px;
  border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 7%, transparent);
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 22px;
}
.dsh-sss-error-icon {
  flex: none;
  margin-top: 3px;
  color: var(--dsw-alias-state-error-primary);
}
.dsh-sss-error-text { margin: 0; overflow-wrap: anywhere; }
.dsh-sss-ready {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-height: 0;
}
.dsh-sss-meta {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-sss-subject {
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsh-sss-dimensions { flex: none; font-variant-numeric: tabular-nums; }
.dsh-sss-preview {
  flex: 1 1 auto;
  min-height: 80px;
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-sss-image {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
}
.dsh-sss-footer {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 24px 20px;
}
.dsh-sss-notice {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dsh-sss-notice.is-success { color: var(--dsw-alias-state-success-primary); }
.dsh-sss-notice.is-error { color: var(--dsw-alias-state-error-primary); }
.dsh-sss-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.dsh-sss-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  padding: 0 14px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 22px;
  white-space: nowrap;
  cursor: pointer;
}
.dsh-sss-button:disabled { opacity: 0.45; cursor: default; }
.dsh-sss-button.is-secondary { border-color: var(--dsw-alias-border-l2); }
.dsh-sss-button.is-secondary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
.dsh-sss-button.is-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill, var(--dsw-alias-brand-primary));
  color: var(--dsw-alias-label-primary-foreground, var(--dsw-alias-bg-base));
}
.dsh-sss-button.is-primary:hover:not(:disabled) {
  background: var(--dsw-alias-button-primary-hover, var(--dsw-alias-brand-primary));
}
.dsh-sss-button.is-quiet { color: var(--dsw-alias-label-secondary); }
.dsh-sss-button.is-quiet:hover:not(:disabled) {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
@keyframes dsh-sss-fade-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes dsh-sss-dialog-in { from { opacity: 0; transform: translateY(4px) scale(0.99); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes dsh-sss-spin { to { transform: rotate(360deg); } }
@keyframes dsh-sss-indeterminate {
  0% { transform: translateX(-110%); }
  55% { transform: translateX(150%); }
  100% { transform: translateX(280%); }
}
@media (max-width: 640px) {
  .dsh-sss-root { padding: max(12px, var(--dsh-frame-overlay-top, 12px)) 12px; }
  .dsh-sss-dialog { max-height: 100%; }
  .dsh-sss-dialog[data-phase='ready'] { height: 100%; }
  .dsh-sss-head { padding: 16px 16px 10px; }
  .dsh-sss-body { padding: 0 16px; }
  .dsh-sss-footer { padding: 12px 16px 16px; }
  .dsh-sss-actions { justify-content: stretch; }
  .dsh-sss-actions .dsh-sss-button { flex: 1 1 auto; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-sss-root,
  .dsh-sss-dialog,
  .dsh-sss-spinner,
  .dsh-sss-progress.is-indeterminate .dsh-sss-progress-fill {
    animation: none;
  }
  .dsh-sss-progress-fill { transition: none; }
}
`;function Er(e){let t=e("react"),{useEffect:r,useId:o,useRef:n,useSyncExternalStore:s}=t,a={noSession:"dialog.error.noSession",noChat:"dialog.error.noChat",history:"dialog.error.history",tooLong:"dialog.error.tooLong",capture:"dialog.error.capture"};function i(l){let w=l,u=new Set;return{getSnapshot:()=>w,subscribe(f){return u.add(f),()=>{u.delete(f)}},update(f){let v=typeof f=="function"?f(w):{...w,...f};if(v!==w){w=v;for(let x of[...u])x()}}}}function p(){return{open:!1,sessionId:"",title:"",phase:"idle",pages:0,progressCurrent:0,progressTotal:0,width:0,height:0,imageUrl:"",errorKey:"",noticeKey:"",noticeTone:"",busyAction:"",shareSupported:!1}}function d(l,w){let u=i(p()),f=0,v=null,x=!1,A=null,N="",I="",L=null;function W(b){try{let S=l.sessions.list?.getSnapshot?.()?.byId?.[b];if(S&&typeof S.displayTitle=="string"&&S.displayTitle.trim()!=="")return S.displayTitle.trim()}catch{}return String(b)}function G(){if(I!=="")try{URL.revokeObjectURL(I)}catch{}I="",A=null,N=""}function le(b){try{let S=ie(b),T=S?.root?.querySelector("header[data-window-drag]")?.querySelector("[data-context-menu-trigger]")??S?.root?.querySelector("[data-context-menu-trigger]");L=T instanceof HTMLElement?T:null}catch{L=null}}function O(){let b=L;L=null,b instanceof HTMLElement&&b.isConnected&&b.focus({preventScroll:!0})}async function $(b,S,C,T){try{let F=l.sessions.binding(S);if(!F)throw new k("noSession");let P=await Ge({sessionId:S,session:F.session,signal:C,onPages(_){b!==f||x||u.update(V=>V.open?{...V,pages:_}:V)},onRenderStart(){b!==f||x||u.update(_=>_.open?{..._,phase:"rendering",progressCurrent:0,progressTotal:0}:_)},onRenderProgress(_,V){b!==f||x||u.update(J=>!J.open||J.progressCurrent===_&&J.progressTotal===V?J:{...J,progressCurrent:_,progressTotal:V})}});if(b!==f||x||C.aborted)return;G(),I=URL.createObjectURL(P.blob),A=P.blob,N=We(T,S,new Date);let D=y(A,N);u.update(_=>_.open?{..._,phase:"ready",imageUrl:I,width:P.pixelWidth,height:P.pixelHeight,pages:P.pages,progressCurrent:0,progressTotal:0,shareSupported:D,busyAction:"",noticeKey:"",noticeTone:""}:_)}catch(F){if(b!==f||x||C.aborted)return;let P=F instanceof k&&Object.hasOwn(a,F.code)?F.code:"capture";console.error("[session-screenshot] capture failed",F),u.update(D=>D.open?{...D,phase:"error",errorKey:a[P],progressCurrent:0,progressTotal:0,busyAction:"",noticeKey:"",noticeTone:""}:D)}}function M(b){if(x||b===void 0||b===null)return;let S=String(b),C=++f;v&&v.abort();let T=new AbortController;v=T,G();let F=W(S);le(S),u.update(()=>({...p(),open:!0,sessionId:S,title:F,phase:"preparing"})),$(C,S,T.signal,F)}function E(){f+=1,v&&(v.abort(),v=null),G(),u.update(b=>b.open?p():b)}function Y(){x||(x=!0,E())}function ve(){let b=u.getSnapshot();b.phase!=="error"||b.sessionId===""||M(b.sessionId)}function z(b,S){u.update(C=>C.open?{...C,noticeKey:b,noticeTone:S}:C)}async function j(){let b=u.getSnapshot(),S=A;if(b.phase!=="ready"||!S||b.busyAction!=="")return;let C=f;u.update(T=>T.open?{...T,busyAction:"copy",noticeKey:"",noticeTone:""}:T);try{if(typeof navigator>"u"||typeof navigator.clipboard?.write!="function"||typeof ClipboardItem>"u")throw new Error("Image clipboard access is unavailable");if(await navigator.clipboard.write([new ClipboardItem({"image/png":S})]),C!==f)return;u.update(T=>T.open?{...T,busyAction:"",noticeKey:"dialog.notice.copied",noticeTone:"success"}:T)}catch(T){if(C!==f)return;console.error("[session-screenshot] copy failed",T),u.update(F=>F.open?{...F,busyAction:"",noticeKey:"dialog.notice.copyFailed",noticeTone:"error"}:F)}}function ce(){if(u.getSnapshot().phase!=="ready"||!A||N==="")return;let S=URL.createObjectURL(A),C=document.createElement("a");C.href=S,C.download=N,C.rel="noopener",C.style.display="none",document.body.appendChild(C);try{C.click()}finally{C.remove(),window.setTimeout(()=>{URL.revokeObjectURL(S)},3e4)}z("","")}async function de(){let b=u.getSnapshot();if(b.phase!=="ready"||!A||!b.shareSupported||b.busyAction!=="")return;let S=f,C=A,T=N,F=b.title;u.update(P=>P.open?{...P,busyAction:"share",noticeKey:"",noticeTone:""}:P);try{if(typeof navigator>"u"||typeof navigator.share!="function")throw new Error("System share is unavailable");let P=new File([C],T,{type:"image/png"});if(typeof navigator.canShare=="function"&&!navigator.canShare({files:[P]}))throw new Error("Image files cannot be shared");if(await navigator.share({files:[P],title:F||w("dialog.title")}),S!==f)return;u.update(D=>D.open?{...D,busyAction:"",noticeKey:"dialog.notice.shareCompleted",noticeTone:"success"}:D)}catch(P){if(S!==f)return;if(P&&P.name==="AbortError"){u.update(D=>D.open?{...D,busyAction:""}:D);return}console.error("[session-screenshot] share failed",P),u.update(D=>D.open?{...D,busyAction:"",noticeKey:"dialog.notice.shareFailed",noticeTone:"error"}:D)}}return{store:u,begin:M,close:E,dispose:Y,retry:ve,copyImage:j,downloadImage:ce,shareImage:de,restoreFocus:O}}function c({size:l=16,className:w}){return t.createElement("svg",{xmlns:"http://www.w3.org/2000/svg",width:l,height:l,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.2",vectorEffect:"non-scaling-stroke",className:w,"aria-hidden":"true",focusable:"false",style:{display:"block"}},t.createElement("path",{d:"M1.5 5V3.5C1.5 2.39543 2.39543 1.5 3.5 1.5H5"}),t.createElement("path",{d:"M11 1.5H12.5C13.6046 1.5 14.5 2.39543 14.5 3.5V5"}),t.createElement("path",{d:"M14.5 11V12.5C14.5 13.6046 13.6046 14.5 12.5 14.5H11"}),t.createElement("path",{d:"M5 14.5H3.5C2.39543 14.5 1.5 13.6046 1.5 12.5V11"}),t.createElement("circle",{cx:"8",cy:"8",r:"3"}))}function h(){return t.createElement("svg",{viewBox:"0 0 16 16",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round","aria-hidden":"true",focusable:"false"},t.createElement("path",{d:"M3.5 3.5 12.5 12.5M12.5 3.5 3.5 12.5"}))}function g(){return t.createElement("svg",{viewBox:"0 0 20 20",width:"18",height:"18",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},t.createElement("path",{d:"M10 2.5 18.1 17H1.9L10 2.5Z"}),t.createElement("path",{d:"M10 7.6v4.2"}),t.createElement("circle",{cx:"10",cy:"14.4",r:"0.8",fill:"currentColor",stroke:"none"}))}function m(l){function w({t:u}){let f=s(l.store.subscribe,l.store.getSnapshot),v=n(null),x=n(!1),A=o(),N=f.phase==="preparing"||f.phase==="rendering",I=f.phase==="ready",L=f.phase==="error";if(r(()=>{if(f.open){x.current=!0;let M=window.requestAnimationFrame(()=>{let E=v.current;E!==null&&!E.contains(document.activeElement)&&E.focus()});return()=>window.cancelAnimationFrame(M)}x.current&&(x.current=!1,l.restoreFocus())},[f.open,f.phase]),r(()=>{if(!f.open)return;let M=E=>{if(E.defaultPrevented||E.isComposing||E.keyCode===229||E.ctrlKey||E.altKey||E.metaKey)return;if(E.key==="Escape"&&!E.shiftKey){E.preventDefault(),E.stopPropagation(),l.close();return}if(E.key!=="Tab")return;let Y=v.current;if(!Y)return;let z=[...Y.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')].filter(de=>de.getClientRects().length>0);if(z.length===0){E.preventDefault(),E.stopPropagation(),Y.focus();return}let j=z.indexOf(document.activeElement),ce=E.shiftKey?j<=0?z.length-1:j-1:j<0||j===z.length-1?0:j+1;E.preventDefault(),E.stopPropagation(),z[ce].focus()};return document.addEventListener("keydown",M,!0),()=>document.removeEventListener("keydown",M,!0)},[f.open]),!f.open)return null;let W=f.title||f.sessionId||u("dialog.title"),G=u(L?"dialog.error.title":"dialog.title"),le=L?W:u(I?"dialog.ready.description":"dialog.description"),O="",$=null;if(N)if(f.phase==="preparing")O=f.pages>0?u("dialog.loading.historyPages",{pages:f.pages}):u("dialog.loading.history");else if(f.progressTotal>0){let M=Math.min(f.progressCurrent,f.progressTotal);O=u("dialog.loading.renderProgress",{current:M,total:f.progressTotal}),$=Math.round(M/f.progressTotal*100)}else O=u("dialog.loading.render");return t.createElement("div",{className:"dsh-sss-root"},t.createElement("style",null,Ze),t.createElement("div",{className:"dsh-sss-mask","aria-hidden":"true",onClick:l.close}),t.createElement("div",{ref:v,className:"dsh-sss-dialog",role:"dialog","aria-modal":"true","aria-labelledby":A,"aria-busy":N,"data-phase":f.phase,tabIndex:-1},t.createElement("div",{className:"dsh-sss-sr-only",role:"status","aria-live":"polite","aria-atomic":"true"},N?O:I&&f.noticeKey!==""?u(f.noticeKey):""),t.createElement("header",{className:"dsh-sss-head"},t.createElement("div",{className:"dsh-sss-heading"},t.createElement("h2",{id:A,className:"dsh-sss-title"},G),t.createElement("p",{className:"dsh-sss-subtitle"},le)),t.createElement("button",{type:"button",className:"dsh-sss-close","aria-label":u("dialog.close"),onClick:l.close},t.createElement(h,null))),t.createElement("div",{className:"dsh-sss-body"},N&&t.createElement("div",{className:"dsh-sss-loading"},t.createElement("span",{className:"dsh-sss-spinner","aria-hidden":"true"}),t.createElement("p",{className:"dsh-sss-loading-title"},u("dialog.loading.title")),t.createElement("p",{className:"dsh-sss-loading-text"},O),t.createElement("div",{className:`dsh-sss-progress${$===null?" is-indeterminate":""}`,role:"progressbar","aria-label":u("dialog.loading.title"),"aria-valuetext":O,"aria-valuemin":$===null?void 0:0,"aria-valuemax":$===null?void 0:100,"aria-valuenow":$??void 0},t.createElement("div",{className:"dsh-sss-progress-fill",style:$===null?void 0:{width:`${$}%`}}))),L&&t.createElement("div",{className:"dsh-sss-error",role:"alert"},t.createElement("span",{className:"dsh-sss-error-icon"},t.createElement(g,null)),t.createElement("p",{className:"dsh-sss-error-text"},u(f.errorKey||"dialog.error.capture"))),I&&t.createElement("div",{className:"dsh-sss-ready"},t.createElement("div",{className:"dsh-sss-meta"},t.createElement("span",{className:"dsh-sss-subject",title:W},W),t.createElement("span",{className:"dsh-sss-dimensions"},u("dialog.dimensions",{width:f.width,height:f.height}))),t.createElement("div",{className:"dsh-sss-preview"},t.createElement("img",{className:"dsh-sss-image",src:f.imageUrl,alt:u("dialog.imageAlt",{title:W}),draggable:!1})))),t.createElement("footer",{className:"dsh-sss-footer"},I&&f.noticeKey!==""&&t.createElement("p",{className:`dsh-sss-notice is-${f.noticeTone||"success"}`},u(f.noticeKey)),t.createElement("div",{className:"dsh-sss-actions"},N&&t.createElement("button",{type:"button",className:"dsh-sss-button is-secondary",onClick:l.close},u("dialog.cancel")),L&&t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-sss-button is-secondary",onClick:l.close},u("dialog.close")),t.createElement("button",{type:"button",className:"dsh-sss-button is-primary",onClick:l.retry},u("dialog.retry"))),I&&t.createElement(t.Fragment,null,t.createElement("button",{type:"button",className:"dsh-sss-button is-quiet",onClick:l.close},u("dialog.close")),f.shareSupported&&t.createElement("button",{type:"button",className:"dsh-sss-button is-secondary",disabled:f.busyAction!=="",onClick:()=>{l.shareImage()}},u(f.busyAction==="share"?"dialog.share.opening":"dialog.share")),t.createElement("button",{type:"button",className:"dsh-sss-button is-secondary",onClick:l.downloadImage},u("dialog.download")),t.createElement("button",{type:"button",className:"dsh-sss-button is-primary",disabled:f.busyAction!=="",onClick:()=>{l.copyImage()}},u(f.busyAction==="copy"?"dialog.copying":"dialog.copy")))))))}return w}function y(l,w){try{return typeof navigator>"u"||typeof File>"u"||typeof navigator.share!="function"||typeof navigator.canShare!="function"?!1:navigator.canShare({files:[new File([l],w,{type:"image/png"})]})}catch{return!1}}return{inject:["slots","locale","contextMenus","sessions"],apply(l){let w=l.locale.bind(ae),u=d(l,w),f=m(u);l.effect(()=>l.locale.register(ae,{en:Ye,zh:Je}),"session-screenshot: dictionaries"),l.effect(()=>l.slots.inject("contextMenu.icon",()=>l.slots.register({name:"contextMenu.icon",key:"session-screenshot.share"},c)),"session-screenshot: menu icon"),l.effect(()=>l.slots.inject("shell.overlay",()=>l.slots.register({name:"shell.overlay",id:"session-screenshot",order:1e3,locale:ae},f)),"session-screenshot: dialog overlay"),l.effect(()=>l.contextMenus.register({id:"session-screenshot.share",target:"sessionHeader",order:300,observe:()=>[l.locale],resolve:({sessionId:v})=>[{id:"share",label:w("action.share"),icon:{key:"session-screenshot.share"},separatorBefore:!0,run:()=>{u.begin(v)}}]}),"session-screenshot: session header menu"),l.effect(()=>()=>{u.dispose()},"session-screenshot: capture cleanup")}}}return nt(Cr);})();

window.__ModuleLoader__.load({
  id: "@local/session-screenshot",
  factory(require) {
    return __DSH_SESSION_SCREENSHOT__.createClient(require);
  },
});
