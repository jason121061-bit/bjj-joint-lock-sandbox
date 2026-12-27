var Kh=Object.defineProperty;var jh=(i,e,t)=>e in i?Kh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var G=(i,e,t)=>jh(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eo="172",Wi={ROTATE:0,DOLLY:1,PAN:2},qn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zh=0,Qo=1,Jh=2,zc=1,Uc=2,An=3,ei=0,Gt=1,dn=2,Yn=0,Xi=1,el=2,tl=3,nl=4,Qh=5,hi=100,ed=101,td=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,Aa=204,La=205,ld=206,cd=207,hd=208,dd=209,ud=210,pd=211,fd=212,md=213,gd=214,Ca=0,Pa=1,Fa=2,Yi=3,Da=4,ka=5,Ia=6,Na=7,Oc=0,xd=1,_d=2,Kn=0,vd=1,yd=2,bd=3,Bc=4,Md=5,Sd=6,wd=7,Hc=300,Ki=301,ji=302,za=303,Ua=304,wr=306,Oa=1e3,ui=1001,Ba=1002,pn=1003,Rd=1004,As=1005,_n=1006,Dr=1007,pi=1008,Dn=1009,Vc=1010,Gc=1011,bs=1012,To=1013,mi=1014,Ln=1015,Ms=1016,Ao=1017,Lo=1018,Zi=1020,Wc=35902,Xc=1021,$c=1022,un=1023,qc=1024,Yc=1025,$i=1026,Ji=1027,Kc=1028,Co=1029,jc=1030,Po=1031,Fo=1033,hr=33776,dr=33777,ur=33778,pr=33779,Ha=35840,Va=35841,Ga=35842,Wa=35843,Xa=36196,$a=37492,qa=37496,Ya=37808,Ka=37809,ja=37810,Za=37811,Ja=37812,Qa=37813,eo=37814,to=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,fr=36492,lo=36494,co=36495,Zc=36283,ho=36284,uo=36285,po=36286,Ed=3200,Td=3201,Jc=0,Ad=1,$n="",Ht="srgb",Qi="srgb-linear",xr="linear",ct="srgb",Si=7680,il=519,Ld=512,Cd=513,Pd=514,Qc=515,Fd=516,Dd=517,kd=518,Id=519,fo=35044,sl="300 es",Cn=2e3,_r=2001;class yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xs=Math.PI/180,mo=180/Math.PI;function jn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function Nd(i,e){return(i%e+e)%e}function kr(i,e,t){return(1-t)*i+t*e}function xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zd={DEG2RAD:xs};class he{constructor(e=0,t=0){he.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,s,r,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],R=s[4],M=s[7],P=s[2],L=s[5],b=s[8];return r[0]=a*_+o*w+l*P,r[3]=a*m+o*R+l*L,r[6]=a*f+o*M+l*b,r[1]=c*_+h*w+d*P,r[4]=c*m+h*R+d*L,r[7]=c*f+h*M+d*b,r[2]=u*_+p*w+g*P,r[5]=u*m+p*R+g*L,r[8]=u*f+p*M+g*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,g=t*d+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ir.makeScale(e,t)),this}rotate(e){return this.premultiply(Ir.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ir.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ir=new $e;function eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){const i=vr("canvas");return i.style.display="block",i}const rl={};function Hi(i){i in rl||(rl[i]=!0,console.warn(i))}function Od(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Bd(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Hd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const al=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?xr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),i}const nt=Vd();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let wi;class Gd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{wi===void 0&&(wi=vr("canvas")),wi.width=e.width,wi.height=e.height;const n=wi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=wi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class th{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nr(s[a].image)):r.push(Nr(s[a]))}else r=Nr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Nr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xd=0;class Wt extends yi{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,n=ui,s=ui,r=_n,a=pi,o=un,l=Dn,c=Wt.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=jn(),this.name="",this.source=new th(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oa:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oa:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Hc;Wt.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,n=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(c+1)/2,M=(p+1)/2,P=(f+1)/2,L=(h+u)/4,b=(d+_)/4,A=(g+m)/4;return R>M&&R>P?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=L/n,r=b/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=b/r,s=A/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $d extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Wt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new th(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gi extends $d{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nh extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qd extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==u||c!==p||h!==g){let m=1-o;const f=l*u+c*p+h*g+d*_,w=f>=0?1:-1,R=1-f*f;if(R>Number.EPSILON){const P=Math.sqrt(R),L=Math.atan2(P,f*w);m=Math.sin(m*L)/P,o=Math.sin(o*L)/P}const M=o*w;if(l=l*m+u*M,c=c*m+p*M,h=h*m+g*M,d=d*m+_*M,m===1-o){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(e=0,t=0,n=0){x.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ll.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ll.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zr.copy(this).projectOnVector(e),this.sub(zr)}reflect(e){return this.sub(zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zr=new x,ll=new Tt;class Ss{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ls.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ls.copy(n.boundingBox)),Ls.applyMatrix4(e.matrixWorld),this.union(Ls)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rs),Cs.subVectors(this.max,rs),Ri.subVectors(e.a,rs),Ei.subVectors(e.b,rs),Ti.subVectors(e.c,rs),Nn.subVectors(Ei,Ri),zn.subVectors(Ti,Ei),ii.subVectors(Ri,Ti);let t=[0,-Nn.z,Nn.y,0,-zn.z,zn.y,0,-ii.z,ii.y,Nn.z,0,-Nn.x,zn.z,0,-zn.x,ii.z,0,-ii.x,-Nn.y,Nn.x,0,-zn.y,zn.x,0,-ii.y,ii.x,0];return!Ur(t,Ri,Ei,Ti,Cs)||(t=[1,0,0,0,1,0,0,0,1],!Ur(t,Ri,Ei,Ti,Cs))?!1:(Ps.crossVectors(Nn,zn),t=[Ps.x,Ps.y,Ps.z],Ur(t,Ri,Ei,Ti,Cs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Mn=[new x,new x,new x,new x,new x,new x,new x,new x],ln=new x,Ls=new Ss,Ri=new x,Ei=new x,Ti=new x,Nn=new x,zn=new x,ii=new x,rs=new x,Cs=new x,Ps=new x,si=new x;function Ur(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);const o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=e.dot(si),c=t.dot(si),h=n.dot(si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yd=new Ss,as=new x,Or=new x;class Rr{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);const t=as.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(as,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Or)),this.expandByPoint(as.copy(e.center).sub(Or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sn=new x,Br=new x,Fs=new x,Un=new x,Hr=new x,Ds=new x,Vr=new x;class Er{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sn.copy(this.origin).addScaledVector(this.direction,t),Sn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Br.copy(e).add(t).multiplyScalar(.5),Fs.copy(t).sub(e).normalize(),Un.copy(this.origin).sub(Br);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Fs),o=Un.dot(this.direction),l=-Un.dot(Fs),c=Un.lengthSq(),h=Math.abs(1-a*a);let d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Br).addScaledVector(Fs,u),p}intersectSphere(e,t){Sn.subVectors(e.center,this.origin);const n=Sn.dot(this.direction),s=Sn.dot(Sn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Sn)!==null}intersectTriangle(e,t,n,s,r){Hr.subVectors(t,e),Ds.subVectors(n,e),Vr.crossVectors(Hr,Ds);let a=this.direction.dot(Vr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Un.subVectors(this.origin,e);const l=o*this.direction.dot(Ds.crossVectors(Un,Ds));if(l<0)return null;const c=o*this.direction.dot(Hr.cross(Un));if(c<0||l+c>a)return null;const h=-o*Un.dot(Vr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,s,r,a,o,l,c,h,d,u,p,g,_,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,d,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ai.setFromMatrixColumn(e,0).length(),r=1/Ai.setFromMatrixColumn(e,1).length(),a=1/Ai.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,jd)}lookAt(e,t,n){const s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),On.crossVectors(n,jt),On.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),On.crossVectors(n,jt)),On.normalize(),ks.crossVectors(jt,On),s[0]=On.x,s[4]=ks.x,s[8]=jt.x,s[1]=On.y,s[5]=ks.y,s[9]=jt.y,s[2]=On.z,s[6]=ks.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],R=n[7],M=n[11],P=n[15],L=s[0],b=s[4],A=s[8],v=s[12],S=s[1],C=s[5],O=s[9],N=s[13],V=s[2],q=s[6],D=s[10],B=s[14],H=s[3],ee=s[7],pe=s[11],Me=s[15];return r[0]=a*L+o*S+l*V+c*H,r[4]=a*b+o*C+l*q+c*ee,r[8]=a*A+o*O+l*D+c*pe,r[12]=a*v+o*N+l*B+c*Me,r[1]=h*L+d*S+u*V+p*H,r[5]=h*b+d*C+u*q+p*ee,r[9]=h*A+d*O+u*D+p*pe,r[13]=h*v+d*N+u*B+p*Me,r[2]=g*L+_*S+m*V+f*H,r[6]=g*b+_*C+m*q+f*ee,r[10]=g*A+_*O+m*D+f*pe,r[14]=g*v+_*N+m*B+f*Me,r[3]=w*L+R*S+M*V+P*H,r[7]=w*b+R*C+M*q+P*ee,r[11]=w*A+R*O+M*D+P*pe,r[15]=w*v+R*N+M*B+P*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*p-n*l*p)+_*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+m*(+t*c*d-t*o*p-r*a*d+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*d+t*o*u+s*a*d-n*a*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],w=d*m*c-_*u*c+_*l*p-o*m*p-d*l*f+o*u*f,R=g*u*c-h*m*c-g*l*p+a*m*p+h*l*f-a*u*f,M=h*_*c-g*d*c+g*o*p-a*_*p-h*o*f+a*d*f,P=g*d*l-h*_*l-g*o*u+a*_*u+h*o*m-a*d*m,L=t*w+n*R+s*M+r*P;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/L;return e[0]=w*b,e[1]=(_*u*r-d*m*r-_*s*p+n*m*p+d*s*f-n*u*f)*b,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*b,e[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*p-n*l*p)*b,e[4]=R*b,e[5]=(h*m*r-g*u*r+g*s*p-t*m*p-h*s*f+t*u*f)*b,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*b,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*p+t*l*p)*b,e[8]=M*b,e[9]=(g*d*r-h*_*r-g*n*p+t*_*p+h*n*f-t*d*f)*b,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*b,e[11]=(h*o*r-a*d*r-h*n*c+t*d*c+a*n*p-t*o*p)*b,e[12]=P*b,e[13]=(h*_*s-g*d*s+g*n*u-t*_*u-h*n*m+t*d*m)*b,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*b,e[15]=(a*d*s-h*o*s+h*n*l-t*d*l-a*n*u+t*o*u)*b,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,g=r*d,_=a*h,m=a*d,f=o*d,w=l*c,R=l*h,M=l*d,P=n.x,L=n.y,b=n.z;return s[0]=(1-(_+f))*P,s[1]=(p+M)*P,s[2]=(g-R)*P,s[3]=0,s[4]=(p-M)*L,s[5]=(1-(u+f))*L,s[6]=(m+w)*L,s[7]=0,s[8]=(g+R)*b,s[9]=(m-w)*b,s[10]=(1-(u+_))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ai.set(s[0],s[1],s[2]).length();const a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);const c=1/r,h=1/a,d=1/o;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=d,cn.elements[9]*=d,cn.elements[10]*=d,t.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Cn){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s);let p,g;if(o===Cn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_r)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Cn){const l=this.elements,c=1/(t-e),h=1/(n-s),d=1/(a-r),u=(t+e)*c,p=(n+s)*h;let g,_;if(o===Cn)g=(a+r)*d,_=-2*d;else if(o===_r)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ai=new x,cn=new ut,Kd=new x(0,0,0),jd=new x(1,1,1),On=new x,ks=new x,jt=new x,cl=new ut,hl=new Tt;class rn{constructor(e=0,t=0,n=0,s=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hl.setFromEuler(this),this.setFromQuaternion(hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class Do{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zd=0;const dl=new x,Li=new Tt,wn=new ut,Is=new x,os=new x,Jd=new x,Qd=new Tt,ul=new x(1,0,0),pl=new x(0,1,0),fl=new x(0,0,1),ml={type:"added"},eu={type:"removed"},Ci={type:"childadded",child:null},Gr={type:"childremoved",child:null};class vt extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new x,t=new rn,n=new Tt,s=new x(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new $e}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Do,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return dl.copy(e).applyQuaternion(this.quaternion),this.position.add(dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Is.copy(e):Is.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(os,Is,this.up):wn.lookAt(Is,os,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Li.setFromRotationMatrix(wn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ml),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eu),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ml),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,e,Jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}vt.DEFAULT_UP=new x(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new x,Rn=new x,Wr=new x,En=new x,Pi=new x,Fi=new x,gl=new x,Xr=new x,$r=new x,qr=new x,Yr=new bt,Kr=new bt,jr=new bt;class Qt{constructor(e=new x,t=new x,n=new x){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hn.subVectors(e,t),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hn.subVectors(s,t),Rn.subVectors(n,t),Wr.subVectors(e,t);const a=hn.dot(hn),o=hn.dot(Rn),l=hn.dot(Wr),c=Rn.dot(Rn),h=Rn.dot(Wr),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Yr.setScalar(0),Kr.setScalar(0),jr.setScalar(0),Yr.fromBufferAttribute(e,t),Kr.fromBufferAttribute(e,n),jr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Yr,r.x),a.addScaledVector(Kr,r.y),a.addScaledVector(jr,r.z),a}static isFrontFacing(e,t,n,s){return hn.subVectors(n,t),Rn.subVectors(e,t),hn.cross(Rn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),hn.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Qt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Pi.subVectors(s,n),Fi.subVectors(r,n),Xr.subVectors(e,n);const l=Pi.dot(Xr),c=Fi.dot(Xr);if(l<=0&&c<=0)return t.copy(n);$r.subVectors(e,s);const h=Pi.dot($r),d=Fi.dot($r);if(h>=0&&d<=h)return t.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Pi,a);qr.subVectors(e,r);const p=Pi.dot(qr),g=Fi.dot(qr);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Fi,o);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return gl.subVectors(r,s),o=(d-h)/(d-h+(p-g)),t.copy(s).addScaledVector(gl,o);const f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(Pi,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ih={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function Zr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Nd(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zr(a,r,e+1/3),this.g=Zr(a,r,e),this.b=Zr(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=Ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const n=ih[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return nt.fromWorkingColorSpace(zt.copy(this),e),Math.round(Ke(zt.r*255,0,255))*65536+Math.round(Ke(zt.g*255,0,255))*256+Math.round(Ke(zt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(zt.copy(this),t);const n=zt.r,s=zt.g,r=zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=Ht){nt.fromWorkingColorSpace(zt.copy(this),e);const t=zt.r,n=zt.g,s=zt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Ns);const n=kr(Bn.h,Ns.h,t),s=kr(Bn.s,Ns.s,t),r=kr(Bn.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zt=new Ve;Ve.NAMES=ih;let tu=0;class bi extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=Xi,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=La,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Si,this.stencilZFail=Si,this.stencilZPass=Si,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xi&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Aa&&(n.blendSrc=this.blendSrc),this.blendDst!==La&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Si&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Si&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Si&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fi extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rt=new x,zs=new he;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fo,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fo&&(e.usage=this.usage),e}}class sh extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class rh extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let nu=0;const nn=new ut,Jr=new vt,Di=new x,Zt=new Ss,ls=new Ss,Ct=new x;class Xt extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?rh:sh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return Jr.lookAt(e),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){const n=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Zt.min,ls.min),Zt.expandByPoint(Ct),Ct.addVectors(Zt.max,ls.max),Zt.expandByPoint(Ct)):(Zt.expandByPoint(ls.min),Zt.expandByPoint(ls.max))}Zt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ct.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ct));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ct.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),Ct.add(Di)),s=Math.max(s,n.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new x,l[A]=new x;const c=new x,h=new x,d=new x,u=new he,p=new he,g=new he,_=new x,m=new x;function f(A,v,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,v),d.fromBufferAttribute(n,S),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,S),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(C),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(_),o[v].add(_),o[S].add(_),l[A].add(m),l[v].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let A=0,v=w.length;A<v;++A){const S=w[A],C=S.start,O=S.count;for(let N=C,V=C+O;N<V;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const R=new x,M=new x,P=new x,L=new x;function b(A){P.fromBufferAttribute(s,A),L.copy(P);const v=o[A];R.copy(v),R.sub(P.multiplyScalar(P.dot(v))).normalize(),M.crossVectors(L,v);const C=M.dot(l[A])<0?-1:1;a.setXYZW(A,R.x,R.y,R.z,C)}for(let A=0,v=w.length;A<v;++A){const S=w[A],C=S.start,O=S.count;for(let N=C,V=C+O;N<V;N+=3)b(e.getX(N+0)),b(e.getX(N+1)),b(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new x,r=new x,a=new x,o=new x,l=new x,c=new x,h=new x,d=new x;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new fn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xt,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xl=new ut,ri=new Er,Us=new Rr,_l=new x,Os=new x,Bs=new x,Hs=new x,Qr=new x,Vs=new x,vl=new x,Gs=new x;class Re extends vt{constructor(e=new Xt,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Qr.fromBufferAttribute(d,e),a?Vs.addScaledVector(Qr,h):Vs.addScaledVector(Qr.sub(t),h))}t.add(Vs)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(Us.containsPoint(ri.origin)===!1&&(ri.intersectSphere(Us,_l)===null||ri.origin.distanceToSquared(_l)>(e.far-e.near)**2))&&(xl.copy(r).invert(),ri.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),R=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,P=R;M<P;M+=3){const L=o.getX(M),b=o.getX(M+1),A=o.getX(M+2);s=Ws(this,f,e,n,c,h,d,L,b,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=o.getX(m),R=o.getX(m+1),M=o.getX(m+2);s=Ws(this,a,e,n,c,h,d,w,R,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),R=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,P=R;M<P;M+=3){const L=M,b=M+1,A=M+2;s=Ws(this,f,e,n,c,h,d,L,b,A),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=m,R=m+1,M=m+2;s=Ws(this,a,e,n,c,h,d,w,R,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function iu(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;Gs.copy(o),Gs.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Gs);return c<t.near||c>t.far?null:{distance:c,point:Gs.clone(),object:i}}function Ws(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Os),i.getVertexPosition(l,Bs),i.getVertexPosition(c,Hs);const h=iu(i,e,t,n,Os,Bs,Hs,vl);if(h){const d=new x;Qt.getBarycoord(vl,Os,Bs,Hs,d),s&&(h.uv=Qt.getInterpolatedAttribute(s,o,l,c,d,new he)),r&&(h.uv1=Qt.getInterpolatedAttribute(r,o,l,c,d,new he)),a&&(h.normal=Qt.getInterpolatedAttribute(a,o,l,c,d,new x),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new x,materialIndex:0};Qt.getNormal(Os,Bs,Hs,u.normal),h.face=u,h.barycoord=d}return h}class Mt extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(d,2));function g(_,m,f,w,R,M,P,L,b,A,v){const S=M/b,C=P/A,O=M/2,N=P/2,V=L/2,q=b+1,D=A+1;let B=0,H=0;const ee=new x;for(let pe=0;pe<D;pe++){const Me=pe*C-N;for(let De=0;De<q;De++){const Be=De*S-O;ee[_]=Be*w,ee[m]=Me*R,ee[f]=V,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[f]=L>0?1:-1,h.push(ee.x,ee.y,ee.z),d.push(De/b),d.push(1-pe/A),B+=1}}for(let pe=0;pe<A;pe++)for(let Me=0;Me<b;Me++){const De=u+Me+q*pe,Be=u+Me+q*(pe+1),J=u+(Me+1)+q*(pe+1),ie=u+(Me+1)+q*pe;l.push(De,Be,ie),l.push(Be,J,ie),H+=6}o.addGroup(p,H,v),p+=H,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function es(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){const e={};for(let t=0;t<i.length;t++){const n=es(i[t]);for(const s in n)e[s]=n[s]}return e}function su(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ah(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const ru={clone:es,merge:Bt};var au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ou=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=au,this.fragmentShader=ou,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=su(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class oh extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hn=new x,yl=new he,bl=new he;class sn extends oh{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-e/Hn.z)}getViewSize(e,t){return this.getViewBounds(e,yl,bl),t.subVectors(bl,yl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ki=-90,Ii=1;class lu extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new sn(ki,Ii,e,t);s.layers=this.layers,this.add(s);const r=new sn(ki,Ii,e,t);r.layers=this.layers,this.add(r);const a=new sn(ki,Ii,e,t);a.layers=this.layers,this.add(a);const o=new sn(ki,Ii,e,t);o.layers=this.layers,this.add(o);const l=new sn(ki,Ii,e,t);l.layers=this.layers,this.add(l);const c=new sn(ki,Ii,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lh extends Wt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cu extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lh(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mt(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Yn});r.uniforms.tEquirect.value=t;const a=new Re(s,r),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=_n),new lu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ko{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new ko(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hu extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class du{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fo,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ot=new x;class yr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),s=ht(s,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new yr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ch extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ni;const cs=new x,zi=new x,Ui=new x,Oi=new he,hs=new he,hh=new ut,Xs=new x,ds=new x,$s=new x,Ml=new he,ea=new he,Sl=new he;class uu extends vt{constructor(e=new ch){if(super(),this.isSprite=!0,this.type="Sprite",Ni===void 0){Ni=new Xt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new du(t,5);Ni.setIndex([0,1,2,0,2,3]),Ni.setAttribute("position",new yr(n,3,0,!1)),Ni.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=Ni,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zi.setFromMatrixScale(this.matrixWorld),hh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ui.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zi.multiplyScalar(-Ui.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;qs(Xs.set(-.5,-.5,0),Ui,a,zi,s,r),qs(ds.set(.5,-.5,0),Ui,a,zi,s,r),qs($s.set(.5,.5,0),Ui,a,zi,s,r),Ml.set(0,0),ea.set(1,0),Sl.set(1,1);let o=e.ray.intersectTriangle(Xs,ds,$s,!1,cs);if(o===null&&(qs(ds.set(-.5,.5,0),Ui,a,zi,s,r),ea.set(0,1),o=e.ray.intersectTriangle(Xs,$s,ds,!1,cs),o===null))return;const l=e.ray.origin.distanceTo(cs);l<e.near||l>e.far||t.push({distance:l,point:cs.clone(),uv:Qt.getInterpolation(cs,Xs,ds,$s,Ml,ea,Sl,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qs(i,e,t,n,s,r){Oi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(hs.x=r*Oi.x-s*Oi.y,hs.y=s*Oi.x+r*Oi.y):hs.copy(Oi),i.copy(e),i.x+=hs.x,i.y+=hs.y,i.applyMatrix4(hh)}const ta=new x,pu=new x,fu=new $e;class Wn{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ta.subVectors(n,t).cross(pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||fu.getNormalMatrix(e),s=this.coplanarPoint(ta).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Rr,Ys=new x;class Io{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],w=s[13],R=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,m-p,M-f).normalize(),n[1].setComponents(l+r,u+c,m+p,M+f).normalize(),n[2].setComponents(l+a,u+h,m+g,M+w).normalize(),n[3].setComponents(l-a,u-h,m-g,M-w).normalize(),n[4].setComponents(l-o,u-d,m-_,M-R).normalize(),t===Cn)n[5].setComponents(l+o,u+d,m+_,M+R).normalize();else if(t===_r)n[5].setComponents(o,d,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(e){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(e.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ys.x=s.normal.x>0?e.max.x:e.min.x,Ys.y=s.normal.y>0?e.max.y:e.min.y,Ys.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class No extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const br=new x,Mr=new x,wl=new ut,us=new Er,Ks=new Rr,na=new x,Rl=new x;class mu extends vt{constructor(e=new Xt,t=new No){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)br.fromBufferAttribute(t,s-1),Mr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=br.distanceTo(Mr);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(s),Ks.radius+=r,e.ray.intersectsSphere(Ks)===!1)return;wl.copy(s).invert(),us.copy(e.ray).applyMatrix4(wl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),w=h.getX(_+1),R=js(this,e,us,l,f,w);R&&t.push(R)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=js(this,e,us,l,_,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=js(this,e,us,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=js(this,e,us,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function js(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(br.fromBufferAttribute(a,s),Mr.fromBufferAttribute(a,r),t.distanceSqToSegment(br,Mr,na,Rl)>n)return;na.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(na);if(!(l<e.near||l>e.far))return{distance:l,point:Rl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const El=new x,Tl=new x;class dh extends mu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)El.fromBufferAttribute(t,s),Tl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+El.distanceTo(Tl);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ye extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class zo extends Wt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class uh extends Wt{constructor(e,t,n,s,r,a,o,l,c,h=$i){if(h!==$i&&h!==Ji)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===$i&&(n=mi),n===void 0&&h===Ji&&(n=Zi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new x);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new x,s=[],r=[],a=[],o=new x,l=new ut;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new x)}r[0]=new x,a[0]=new x;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ke(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ke(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uo extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class gu extends Uo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Oo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Zs=new x,ia=new Oo,sa=new Oo,ra=new Oo;class xu extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new x){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Zs.subVectors(s[0],s[1]).add(s[0]),c=Zs);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ia.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),sa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),ra.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ia.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),sa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ra.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ia.calc(l),sa.calc(l),ra.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new x().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Al(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function _u(i,e){const t=1-i;return t*t*e}function vu(i,e){return 2*(1-i)*i*e}function yu(i,e){return i*i*e}function _s(i,e,t,n){return _u(i,e)+vu(i,t)+yu(i,n)}function bu(i,e){const t=1-i;return t*t*t*e}function Mu(i,e){const t=1-i;return 3*t*t*i*e}function Su(i,e){return 3*(1-i)*i*i*e}function wu(i,e){return i*i*i*e}function vs(i,e,t,n,s){return bu(i,e)+Mu(i,t)+Su(i,n)+wu(i,s)}class ph extends yn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vs(e,s.x,r.x,a.x,o.x),vs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ru extends yn{constructor(e=new x,t=new x,n=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new x){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(vs(e,s.x,r.x,a.x,o.x),vs(e,s.y,r.y,a.y,o.y),vs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fh extends yn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eu extends yn{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mh extends yn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_s(e,s.x,r.x,a.x),_s(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tu extends yn{constructor(e=new x,t=new x,n=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new x){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(_s(e,s.x,r.x,a.x),_s(e,s.y,r.y,a.y),_s(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gh extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Al(o,l.x,c.x,h.x,d.x),Al(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new he().fromArray(s))}return this}}var Ll=Object.freeze({__proto__:null,ArcCurve:gu,CatmullRomCurve3:xu,CubicBezierCurve:ph,CubicBezierCurve3:Ru,EllipseCurve:Uo,LineCurve:fh,LineCurve3:Eu,QuadraticBezierCurve:mh,QuadraticBezierCurve3:Tu,SplineCurve:gh});class Au extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ll[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Ll[s.type]().fromJSON(s))}return this}}class Lu extends Au{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new fh(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new mh(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new ph(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new gh(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Uo(e,t,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tr extends Xt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ke(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,d=new x,u=new he,p=new x,g=new x,_=new x;let m=0,f=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let w=0;w<=t;w++){const R=n+w*h*s,M=Math.sin(R),P=Math.cos(R);for(let L=0;L<=e.length-1;L++){d.x=e[L].x*M,d.y=e[L].y,d.z=e[L].x*P,a.push(d.x,d.y,d.z),u.x=w/t,u.y=L/(e.length-1),o.push(u.x,u.y);const b=l[3*L+0]*M,A=l[3*L+1],v=l[3*L+0]*P;c.push(b,A,v)}}for(let w=0;w<t;w++)for(let R=0;R<e.length-1;R++){const M=R+w*e.length,P=M,L=M+e.length,b=M+e.length+1,A=M+1;r.push(P,L,A),r.push(b,A,L)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.points,e.segments,e.phiStart,e.phiLength)}}class Zn extends Tr{constructor(e=1,t=1,n=4,s=8){const r=new Lu;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Zn(e.radius,e.length,e.capSegments,e.radialSegments)}}class Bo extends Xt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new x,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const p=n+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class In extends Xt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],p=[];let g=0;const _=[],m=n/2;let f=0;w(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(p,2));function w(){const M=new x,P=new x;let L=0;const b=(t-e)/n;for(let A=0;A<=r;A++){const v=[],S=A/r,C=S*(t-e)+e;for(let O=0;O<=s;O++){const N=O/s,V=N*l+o,q=Math.sin(V),D=Math.cos(V);P.x=C*q,P.y=-S*n+m,P.z=C*D,d.push(P.x,P.y,P.z),M.set(q,b,D).normalize(),u.push(M.x,M.y,M.z),p.push(N,1-S),v.push(g++)}_.push(v)}for(let A=0;A<s;A++)for(let v=0;v<r;v++){const S=_[v][A],C=_[v+1][A],O=_[v+1][A+1],N=_[v][A+1];(e>0||v!==0)&&(h.push(S,C,N),L+=3),(t>0||v!==r-1)&&(h.push(C,O,N),L+=3)}c.addGroup(f,L,0),f+=L}function R(M){const P=g,L=new he,b=new x;let A=0;const v=M===!0?e:t,S=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*S,0),u.push(0,S,0),p.push(.5,.5),g++;const C=g;for(let O=0;O<=s;O++){const V=O/s*l+o,q=Math.cos(V),D=Math.sin(V);b.x=v*D,b.y=m*S,b.z=v*q,d.push(b.x,b.y,b.z),u.push(0,S,0),L.x=q*.5+.5,L.y=D*.5*S+.5,p.push(L.x,L.y),g++}for(let O=0;O<s;O++){const N=P+O,V=C+O;M===!0?h.push(V,V+1,N):h.push(V+1,V,N),A+=3}c.addGroup(f,A,M===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ar extends In{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ar(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Js=new x,Qs=new x,aa=new x,er=new Qt;class Cu extends Xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(xs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:m,c:f}=er;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),er.getNormal(aa),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,d[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let w=0;w<3;w++){const R=(w+1)%3,M=d[w],P=d[R],L=er[h[w]],b=er[h[R]],A=`${M}_${P}`,v=`${P}_${M}`;v in u&&u[v]?(aa.dot(u[v].normal)<=r&&(p.push(L.x,L.y,L.z),p.push(b.x,b.y,b.z)),u[v]=null):A in u||(u[A]={index0:c[w],index1:c[R],normal:aa.clone()})}}for(const g in u)if(u[g]){const{index0:_,index1:m}=u[g];Js.fromBufferAttribute(o,_),Qs.fromBufferAttribute(o,m),p.push(Js.x,Js.y,Js.z),p.push(Qs.x,Qs.y,Qs.z)}this.setAttribute("position",new _t(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Jn extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const w=f*u-a;for(let R=0;R<c;R++){const M=R*d-r;g.push(M,-w,0),_.push(0,0,1),m.push(R/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const R=w+c*f,M=w+c*(f+1),P=w+1+c*(f+1),L=w+1+c*f;p.push(R,M,L),p.push(M,P,L)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Pn extends Xt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new x,u=new x,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const w=[],R=f/n;let M=0;f===0&&a===0?M=.5/t:f===n&&l===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const L=P/t;d.x=-e*Math.cos(s+L*r)*Math.sin(a+R*o),d.y=e*Math.cos(a+R*o),d.z=e*Math.sin(s+L*r)*Math.sin(a+R*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(L+M,1-R),w.push(c++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){const R=h[f][w+1],M=h[f][w],P=h[f+1][w],L=h[f+1][w+1];(f!==0||a>0)&&p.push(R,M,L),(f!==n-1||l<Math.PI)&&p.push(M,P,L)}this.setIndex(p),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vn extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pu extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Fu extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Du extends No{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class xh extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ku extends xh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const oa=new ut,Cl=new x,Pl=new x;class Iu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Io,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Cl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cl),Pl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pl),t.updateMatrixWorld(),oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _h extends oh{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nu extends Iu{constructor(){super(new _h(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class la extends xh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class zu extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const Fl=new ut;class Uu{constructor(e,t,n=0,s=1/0){this.ray=new Er(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Do,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fl),this}intersectObject(e,t=!0,n=[]){return go(e,this,n,t),n.sort(Dl),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)go(e[s],this,n,t);return n.sort(Dl),n}}function Dl(i,e){return i.distance-e.distance}function go(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)go(r[a],e,t,!0)}}class kl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ou extends dh{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ve(n),s=new Ve(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,p=0,g=-o;u<=t;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const _=u===r?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Xt;h.setAttribute("position",new _t(l,3)),h.setAttribute("color",new _t(c,3));const d=new No({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class Bu extends yi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Il(i,e,t,n){const s=Hu(n);switch(t){case Xc:return i*e;case qc:return i*e;case Yc:return i*e*2;case Kc:return i*e/s.components*s.byteLength;case Co:return i*e/s.components*s.byteLength;case jc:return i*e*2/s.components*s.byteLength;case Po:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case un:return i*e*4/s.components*s.byteLength;case Fo:return i*e*4/s.components*s.byteLength;case hr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Va:case Wa:return Math.max(i,16)*Math.max(e,8)/4;case Ha:case Ga:return Math.max(i,8)*Math.max(e,8)/2;case Xa:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fr:case lo:case co:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zc:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case uo:case po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hu(i){switch(i){case Dn:case Vc:return{byteLength:1,components:1};case bs:case Gc:case Ms:return{byteLength:2,components:1};case Ao:case Lo:return{byteLength:2,components:4};case mi:case To:case Ln:return{byteLength:4,components:1};case Wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Vu(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$u=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ku=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ju=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ju=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,np=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ip=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,up=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",yp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ip=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$p=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Jp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,af=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,of=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_f=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ef=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Af=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Lf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Pf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ff=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,zf=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Uf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$f=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,jf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,im=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,fm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:Gu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:$u,alphatest_fragment:qu,alphatest_pars_fragment:Yu,aomap_fragment:Ku,aomap_pars_fragment:ju,batching_pars_vertex:Zu,batching_vertex:Ju,begin_vertex:Qu,beginnormal_vertex:ep,bsdfs:tp,iridescence_fragment:np,bumpmap_pars_fragment:ip,clipping_planes_fragment:sp,clipping_planes_pars_fragment:rp,clipping_planes_pars_vertex:ap,clipping_planes_vertex:op,color_fragment:lp,color_pars_fragment:cp,color_pars_vertex:hp,color_vertex:dp,common:up,cube_uv_reflection_fragment:pp,defaultnormal_vertex:fp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:xp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:yp,envmap_fragment:bp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:wp,envmap_physical_pars_fragment:Ip,envmap_vertex:Rp,fog_vertex:Ep,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Lp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Pp,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Dp,lights_pars_begin:kp,lights_toon_fragment:Np,lights_toon_pars_fragment:zp,lights_phong_fragment:Up,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Vp,lights_fragment_maps:Gp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:$p,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Kp,map_pars_fragment:jp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:ef,morphinstance_vertex:tf,morphcolor_vertex:nf,morphnormal_vertex:sf,morphtarget_pars_vertex:rf,morphtarget_vertex:af,normal_fragment_begin:of,normal_fragment_maps:lf,normal_pars_fragment:cf,normal_pars_vertex:hf,normal_vertex:df,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:pf,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:mf,iridescence_pars_fragment:gf,opaque_fragment:xf,packing:_f,premultiplied_alpha_fragment:vf,project_vertex:yf,dithering_fragment:bf,dithering_pars_fragment:Mf,roughnessmap_fragment:Sf,roughnessmap_pars_fragment:wf,shadowmap_pars_fragment:Rf,shadowmap_pars_vertex:Ef,shadowmap_vertex:Tf,shadowmask_pars_fragment:Af,skinbase_vertex:Lf,skinning_pars_vertex:Cf,skinning_vertex:Pf,skinnormal_vertex:Ff,specularmap_fragment:Df,specularmap_pars_fragment:kf,tonemapping_fragment:If,tonemapping_pars_fragment:Nf,transmission_fragment:zf,transmission_pars_fragment:Uf,uv_pars_fragment:Of,uv_pars_vertex:Bf,uv_vertex:Hf,worldpos_vertex:Vf,background_vert:Gf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:$f,cube_vert:qf,cube_frag:Yf,depth_vert:Kf,depth_frag:jf,distanceRGBA_vert:Zf,distanceRGBA_frag:Jf,equirect_vert:Qf,equirect_frag:em,linedashed_vert:tm,linedashed_frag:nm,meshbasic_vert:im,meshbasic_frag:sm,meshlambert_vert:rm,meshlambert_frag:am,meshmatcap_vert:om,meshmatcap_frag:lm,meshnormal_vert:cm,meshnormal_frag:hm,meshphong_vert:dm,meshphong_frag:um,meshphysical_vert:pm,meshphysical_frag:fm,meshtoon_vert:mm,meshtoon_frag:gm,points_vert:xm,points_frag:_m,shadow_vert:vm,shadow_frag:ym,sprite_vert:bm,sprite_frag:Mm},fe={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},gn={basic:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Bt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Bt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ve(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Bt([fe.points,fe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Bt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Bt([fe.common,fe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Bt([fe.sprite,fe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Bt([fe.common,fe.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Bt([fe.lights,fe.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};gn.physical={uniforms:Bt([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const tr={r:0,b:0,g:0},oi=new rn,Sm=new ut;function wm(i,e,t,n,s,r,a){const o=new Ve(0);let l=r===!0?0:1,c,h,d=null,u=0,p=null;function g(R){let M=R.isScene===!0?R.background:null;return M&&M.isTexture&&(M=(R.backgroundBlurriness>0?t:e).get(M)),M}function _(R){let M=!1;const P=g(R);P===null?f(o,l):P&&P.isColor&&(f(P,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(R,M){const P=g(M);P&&(P.isCubeTexture||P.mapping===wr)?(h===void 0&&(h=new Re(new Mt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:es(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(M.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=P,h.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(oi)),h.material.toneMapped=nt.getTransfer(P.colorSpace)!==ct,(d!==P||u!==P.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=P,u=P.version,p=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null)):P&&P.isTexture&&(c===void 0&&(c=new Re(new Jn(2,2),new kn({name:"BackgroundMaterial",uniforms:es(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=P,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=nt.getTransfer(P.colorSpace)!==ct,P.matrixAutoUpdate===!0&&P.updateMatrix(),c.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||u!==P.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=P,u=P.version,p=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function f(R,M){R.getRGB(tr,ah(i)),n.buffers.color.setClear(tr.r,tr.g,tr.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(R,M=1){o.set(R),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,f(o,l)},render:_,addToRenderList:m,dispose:w}}function Rm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(S,C,O,N,V){let q=!1;const D=d(N,O,C);r!==D&&(r=D,c(r.object)),q=p(S,N,O,V),q&&g(S,N,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(S,C,O,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function d(S,C,O){const N=O.wireframe===!0;let V=n[S.id];V===void 0&&(V={},n[S.id]=V);let q=V[C.id];q===void 0&&(q={},V[C.id]=q);let D=q[N];return D===void 0&&(D=u(l()),q[N]=D),D}function u(S){const C=[],O=[],N=[];for(let V=0;V<t;V++)C[V]=0,O[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:S,attributes:{},index:null}}function p(S,C,O,N){const V=r.attributes,q=C.attributes;let D=0;const B=O.getAttributes();for(const H in B)if(B[H].location>=0){const pe=V[H];let Me=q[H];if(Me===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(Me=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(Me=S.instanceColor)),pe===void 0||pe.attribute!==Me||Me&&pe.data!==Me.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(S,C,O,N){const V={},q=C.attributes;let D=0;const B=O.getAttributes();for(const H in B)if(B[H].location>=0){let pe=q[H];pe===void 0&&(H==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),H==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor));const Me={};Me.attribute=pe,pe&&pe.data&&(Me.data=pe.data),V[H]=Me,D++}r.attributes=V,r.attributesNum=D,r.index=N}function _(){const S=r.newAttributes;for(let C=0,O=S.length;C<O;C++)S[C]=0}function m(S){f(S,0)}function f(S,C){const O=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;O[S]=1,N[S]===0&&(i.enableVertexAttribArray(S),N[S]=1),V[S]!==C&&(i.vertexAttribDivisor(S,C),V[S]=C)}function w(){const S=r.newAttributes,C=r.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==S[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function R(S,C,O,N,V,q,D){D===!0?i.vertexAttribIPointer(S,C,O,V,q):i.vertexAttribPointer(S,C,O,N,V,q)}function M(S,C,O,N){_();const V=N.attributes,q=O.getAttributes(),D=C.defaultAttributeValues;for(const B in q){const H=q[B];if(H.location>=0){let ee=V[B];if(ee===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor)),ee!==void 0){const pe=ee.normalized,Me=ee.itemSize,De=e.get(ee);if(De===void 0)continue;const Be=De.buffer,J=De.type,ie=De.bytesPerElement,ve=J===i.INT||J===i.UNSIGNED_INT||ee.gpuType===To;if(ee.isInterleavedBufferAttribute){const de=ee.data,Te=de.stride,Ie=ee.offset;if(de.isInstancedInterleavedBuffer){for(let Ge=0;Ge<H.locationSize;Ge++)f(H.location+Ge,de.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ge=0;Ge<H.locationSize;Ge++)m(H.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let Ge=0;Ge<H.locationSize;Ge++)R(H.location+Ge,Me/H.locationSize,J,pe,Te*ie,(Ie+Me/H.locationSize*Ge)*ie,ve)}else{if(ee.isInstancedBufferAttribute){for(let de=0;de<H.locationSize;de++)f(H.location+de,ee.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let de=0;de<H.locationSize;de++)m(H.location+de);i.bindBuffer(i.ARRAY_BUFFER,Be);for(let de=0;de<H.locationSize;de++)R(H.location+de,Me/H.locationSize,J,pe,Me*ie,Me/H.locationSize*de*ie,ve)}}else if(D!==void 0){const pe=D[B];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(H.location,pe);break;case 3:i.vertexAttrib3fv(H.location,pe);break;case 4:i.vertexAttrib4fv(H.location,pe);break;default:i.vertexAttrib1fv(H.location,pe)}}}}w()}function P(){A();for(const S in n){const C=n[S];for(const O in C){const N=C[O];for(const V in N)h(N[V].object),delete N[V];delete C[O]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const O in C){const N=C[O];for(const V in N)h(N[V].object),delete N[V];delete C[O]}delete n[S.id]}function b(S){for(const C in n){const O=n[C];if(O[S.id]===void 0)continue;const N=O[S.id];for(const V in N)h(N[V].object),delete N[V];delete O[S.id]}}function A(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:v,dispose:P,releaseStatesOfGeometry:L,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function Em(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,u){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Tm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==un&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const A=b===Ms&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Dn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ln&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:P,maxSamples:L}}function Am(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Wn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,R=w*4;let M=f.clippingState||null;l.value=M,M=h(g,u,R,p);for(let P=0;P!==R;++P)M[P]=t[P];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let R=0,M=p;R!==_;++R,M+=4)a.copy(d[R]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Lm(i){let e=new WeakMap;function t(a,o){return o===za?a.mapping=Ki:o===Ua&&(a.mapping=ji),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===za||o===Ua)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Gi=4,Nl=[.125,.215,.35,.446,.526,.582],di=20,ca=new _h,zl=new Ve;let ha=null,da=0,ua=0,pa=!1;const ci=(1+Math.sqrt(5))/2,Bi=1/ci,Ul=[new x(-ci,Bi,0),new x(ci,Bi,0),new x(-Bi,0,ci),new x(Bi,0,ci),new x(0,ci,-Bi),new x(0,ci,Bi),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class Ol{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ha=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ha,da,ua),this._renderer.xr.enabled=pa,e.scissorTest=!1,nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ha=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),ua=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ms,format:un,colorSpace:Qi,depthBuffer:!1},s=Bl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(r)),this._blurMaterial=Pm(r,e,t)}return s}_compileMaterial(e){const t=new Re(this._lodPlanes[0],e);this._renderer.compile(t,ca)}_sceneToCubeUV(e,t,n,s){const o=new sn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(zl),h.toneMapping=Kn,h.autoClear=!1;const p=new fi({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),g=new Re(new Mt,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(zl),_=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const R=this._cubeSize;nr(s,w*R,f>2?R:0,R,R),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ki||e.mapping===ji;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;nr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,ca)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ul[(s-r-1)%Ul.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Re(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*di-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):di;m>di&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${di}`);const f=[];let w=0;for(let b=0;b<di;++b){const A=b/_,v=Math.exp(-A*A/2);f.push(v),b===0?w+=v:b<m&&(w+=2*v)}for(let b=0;b<f.length;b++)f[b]=f[b]/w;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:R}=this;u.dTheta.value=g,u.mipInt.value=R-n;const M=this._sizeLods[s],P=3*M*(s>R-Gi?s-R+Gi:0),L=4*(this._cubeSize-M);nr(t,P,L,3*M,2*M),l.setRenderTarget(t),l.render(d,ca)}}function Cm(i){const e=[],t=[],n=[];let s=i;const r=i-Gi+1+Nl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Gi?l=Nl[a-i+Gi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),R=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let L=0;L<p;L++){const b=L%3*2/3-1,A=L>2?0:-1,v=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];w.set(v,_*g*L),R.set(u,m*g*L);const S=[L,L,L,L,L,L];M.set(S,f*g*L)}const P=new Xt;P.setAttribute("position",new fn(w,_)),P.setAttribute("uv",new fn(R,m)),P.setAttribute("faceIndex",new fn(M,f)),e.push(P),s>Gi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Bl(i,e,t){const n=new gi(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pm(i,e,t){const n=new Float32Array(di),s=new x(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Hl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Vl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ho(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Fm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===za||l===Ua,h=l===Ki||l===ji;if(c||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new Ol(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ol(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Dm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Hi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,e,t,n){const s={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let R=0,M=w.length;R<M;R+=3){const P=w[R+0],L=w[R+1],b=w[R+2];u.push(P,L,L,b,b,P)}}else if(g!==void 0){const w=g.array;_=g.version;for(let R=0,M=w.length/3-1;R<M;R+=3){const P=R+0,L=R+1,b=R+2;u.push(P,L,L,b,b,P)}}else return;const m=new(eh(u)?rh:sh)(u,1);m.version=_;const f=r.get(d);f&&e.remove(f),r.set(d,m)}function h(d){const u=r.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Im(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,u*a,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Nm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zm(i,e,t){const n=new WeakMap,s=new bt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};var p=S;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],R=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let P=o.attributes.position.count*M,L=1;P>e.maxTextureSize&&(L=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const b=new Float32Array(P*L*4*d),A=new nh(b,P,L,d);A.type=Ln,A.needsUpdate=!0;const v=M*4;for(let C=0;C<d;C++){const O=f[C],N=w[C],V=R[C],q=P*L*4*C;for(let D=0;D<O.count;D++){const B=D*v;g===!0&&(s.fromBufferAttribute(O,D),b[q+B+0]=s.x,b[q+B+1]=s.y,b[q+B+2]=s.z,b[q+B+3]=0),_===!0&&(s.fromBufferAttribute(N,D),b[q+B+4]=s.x,b[q+B+5]=s.y,b[q+B+6]=s.z,b[q+B+7]=0),m===!0&&(s.fromBufferAttribute(V,D),b[q+B+8]=s.x,b[q+B+9]=s.y,b[q+B+10]=s.z,b[q+B+11]=V.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new he(P,L)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Um(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const yh=new Wt,Gl=new uh(1,1),bh=new nh,Mh=new qd,Sh=new lh,Wl=[],Xl=[],$l=new Float32Array(16),ql=new Float32Array(9),Yl=new Float32Array(4);function is(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Wl[s];if(r===void 0&&(r=new Float32Array(s),Wl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lr(i,e){let t=Xl[e];t===void 0&&(t=new Int32Array(e),Xl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Gm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(At(t,n))return;Yl.set(n),i.uniformMatrix2fv(this.addr,!1,Yl),Lt(t,n)}}function Wm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(At(t,n))return;ql.set(n),i.uniformMatrix3fv(this.addr,!1,ql),Lt(t,n)}}function Xm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(At(t,n))return;$l.set(n),i.uniformMatrix4fv(this.addr,!1,$l),Lt(t,n)}}function $m(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function jm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function e0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gl.compareFunction=Qc,r=Gl):r=yh,t.setTexture2D(e||r,s)}function t0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mh,s)}function n0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Sh,s)}function i0(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bh,s)}function s0(i){switch(i){case 5126:return Om;case 35664:return Bm;case 35665:return Hm;case 35666:return Vm;case 35674:return Gm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return $m;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Zm;case 36295:return Jm;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(i,e){i.uniform1fv(this.addr,e)}function a0(i,e){const t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function o0(i,e){const t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function l0(i,e){const t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function c0(i,e){const t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h0(i,e){const t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d0(i,e){const t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function f0(i,e){i.uniform3iv(this.addr,e)}function m0(i,e){i.uniform4iv(this.addr,e)}function g0(i,e){i.uniform1uiv(this.addr,e)}function x0(i,e){i.uniform2uiv(this.addr,e)}function _0(i,e){i.uniform3uiv(this.addr,e)}function v0(i,e){i.uniform4uiv(this.addr,e)}function y0(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yh,r[a])}function b0(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mh,r[a])}function M0(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Sh,r[a])}function S0(i,e,t){const n=this.cache,s=e.length,r=Lr(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bh,r[a])}function w0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return d0;case 5124:case 35670:return u0;case 35667:case 35671:return p0;case 35668:case 35672:return f0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return _0;case 36296:return v0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return S0}}class R0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}}class E0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w0(t.type)}}class T0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const fa=/(\w+)(\])?(\[|\.)?/g;function Kl(i,e){i.seq.push(e),i.map[e.id]=e}function A0(i,e,t){const n=i.name,s=n.length;for(fa.lastIndex=0;;){const r=fa.exec(n),a=fa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kl(t,c===void 0?new R0(o,i,e):new E0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new T0(o),Kl(t,d)),t=d}}}class mr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);A0(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const L0=37297;let C0=0;function P0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Zl=new $e;function F0(i){nt._getMatrix(Zl,nt.workingColorSpace,i);const e=`mat3( ${Zl.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case xr:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+P0(i.getShaderSource(e),a)}else return s}function D0(i,e){const t=F0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function k0(i,e){let t;switch(e){case vd:t="Linear";break;case yd:t="Reinhard";break;case bd:t="Cineon";break;case Bc:t="ACESFilmic";break;case Sd:t="AgX";break;case wd:t="Neutral";break;case Md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ir=new x;function I0(){nt.getLuminanceCoefficients(ir);const i=ir.x.toFixed(4),e=ir.y.toFixed(4),t=ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function z0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function U0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ms(i){return i!==""}function Ql(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ec(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(i){return i.replace(O0,H0)}const B0=new Map;function H0(i,e){let t=qe[e];if(t===void 0){const n=B0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xo(t)}const V0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tc(i){return i.replace(V0,G0)}function G0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function W0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function X0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case ji:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ji:e="ENVMAP_MODE_REFRACTION";break}return e}function q0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:e="ENVMAP_BLENDING_MULTIPLY";break;case xd:e="ENVMAP_BLENDING_MIX";break;case _d:e="ENVMAP_BLENDING_ADD";break}return e}function Y0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function K0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=W0(t),c=X0(t),h=$0(t),d=q0(t),u=Y0(t),p=N0(t),g=z0(r),_=s.createProgram();let m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ms).join(`
`),f.length>0&&(f+=`
`)):(m=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),f=[nc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Kn?k0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,D0("linearToOutputTexel",t.outputColorSpace),I0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),a=xo(a),a=Ql(a,t),a=ec(a,t),o=xo(o),o=Ql(o,t),o=ec(o,t),a=tc(a),o=tc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const R=w+m+a,M=w+f+o,P=jl(s,s.VERTEX_SHADER,R),L=jl(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(P).trim(),V=s.getShaderInfoLog(L).trim();let q=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,L);else{const B=Jl(s,P,"vertex"),H=Jl(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+B+`
`+H)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||V==="")&&(D=!1);D&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:f}})}s.deleteShader(P),s.deleteShader(L),A=new mr(s,_),v=U0(s,_)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,L0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=L,this}let j0=0;class Z0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new J0(e),t.set(e,n)),n}}class J0{constructor(e){this.id=j0++,this.code=e,this.usedTimes=0}}function Q0(i,e,t,n,s,r,a){const o=new Do,l=new Z0,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,S,C,O,N){const V=O.fog,q=N.geometry,D=v.isMeshStandardMaterial?O.environment:null,B=(v.isMeshStandardMaterial?t:e).get(v.envMap||D),H=B&&B.mapping===wr?B.image.height:null,ee=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));const pe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Me=pe!==void 0?pe.length:0;let De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let Be,J,ie,ve;if(ee){const rt=gn[ee];Be=rt.vertexShader,J=rt.fragmentShader}else Be=v.vertexShader,J=v.fragmentShader,l.update(v),ie=l.getVertexShaderID(v),ve=l.getFragmentShaderID(v);const de=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ie=N.isInstancedMesh===!0,Ge=N.isBatchedMesh===!0,ft=!!v.map,je=!!v.matcap,gt=!!B,F=!!v.aoMap,It=!!v.lightMap,Ze=!!v.bumpMap,He=!!v.normalMap,we=!!v.displacementMap,at=!!v.emissiveMap,ye=!!v.metalnessMap,T=!!v.roughnessMap,y=v.anisotropy>0,U=v.clearcoat>0,Y=v.dispersion>0,j=v.iridescence>0,Z=v.sheen>0,_e=v.transmission>0,re=y&&!!v.anisotropyMap,ue=U&&!!v.clearcoatMap,We=U&&!!v.clearcoatNormalMap,ne=U&&!!v.clearcoatRoughnessMap,me=j&&!!v.iridescenceMap,Ee=j&&!!v.iridescenceThicknessMap,Ae=Z&&!!v.sheenColorMap,ge=Z&&!!v.sheenRoughnessMap,ze=!!v.specularMap,ke=!!v.specularColorMap,Ne=!!v.specularIntensityMap,k=_e&&!!v.transmissionMap,ae=_e&&!!v.thicknessMap,$=!!v.gradientMap,Q=!!v.alphaMap,le=v.alphaTest>0,oe=!!v.alphaHash,Ce=!!v.extensions;let mt=Kn;v.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(mt=i.toneMapping);const St={shaderID:ee,shaderType:v.type,shaderName:v.name,vertexShader:Be,fragmentShader:J,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:ve,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ge,batchingColor:Ge&&N._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&N.instanceColor!==null,instancingMorph:Ie&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Qi,alphaToCoverage:!!v.alphaToCoverage,map:ft,matcap:je,envMap:gt,envMapMode:gt&&B.mapping,envMapCubeUVHeight:H,aoMap:F,lightMap:It,bumpMap:Ze,normalMap:He,displacementMap:u&&we,emissiveMap:at,normalMapObjectSpace:He&&v.normalMapType===Ad,normalMapTangentSpace:He&&v.normalMapType===Jc,metalnessMap:ye,roughnessMap:T,anisotropy:y,anisotropyMap:re,clearcoat:U,clearcoatMap:ue,clearcoatNormalMap:We,clearcoatRoughnessMap:ne,dispersion:Y,iridescence:j,iridescenceMap:me,iridescenceThicknessMap:Ee,sheen:Z,sheenColorMap:Ae,sheenRoughnessMap:ge,specularMap:ze,specularColorMap:ke,specularIntensityMap:Ne,transmission:_e,transmissionMap:k,thicknessMap:ae,gradientMap:$,opaque:v.transparent===!1&&v.blending===Xi&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:le,alphaHash:oe,combine:v.combine,mapUv:ft&&_(v.map.channel),aoMapUv:F&&_(v.aoMap.channel),lightMapUv:It&&_(v.lightMap.channel),bumpMapUv:Ze&&_(v.bumpMap.channel),normalMapUv:He&&_(v.normalMap.channel),displacementMapUv:we&&_(v.displacementMap.channel),emissiveMapUv:at&&_(v.emissiveMap.channel),metalnessMapUv:ye&&_(v.metalnessMap.channel),roughnessMapUv:T&&_(v.roughnessMap.channel),anisotropyMapUv:re&&_(v.anisotropyMap.channel),clearcoatMapUv:ue&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(v.sheenRoughnessMap.channel),specularMapUv:ze&&_(v.specularMap.channel),specularColorMapUv:ke&&_(v.specularColorMap.channel),specularIntensityMapUv:Ne&&_(v.specularIntensityMap.channel),transmissionMapUv:k&&_(v.transmissionMap.channel),thicknessMapUv:ae&&_(v.thicknessMap.channel),alphaMapUv:Q&&_(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(He||y),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(ft||Q),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Te,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:De,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:ft&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:at&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dn,flipSided:v.side===Gt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ce&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&v.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return St.vertexUv1s=c.has(1),St.vertexUv2s=c.has(2),St.vertexUv3s=c.has(3),c.clear(),St}function f(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(w(S,v),R(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function w(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function R(v,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const S=g[v.type];let C;if(S){const O=gn[S];C=ru.clone(O.uniforms)}else C=v.uniforms;return C}function P(v,S){let C;for(let O=0,N=h.length;O<N;O++){const V=h[O];if(V.cacheKey===S){C=V,++C.usedTimes;break}}return C===void 0&&(C=new K0(i,S,v,r),h.push(C)),C}function L(v){if(--v.usedTimes===0){const S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function b(v){l.remove(v)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:P,releaseProgram:L,releaseShaderCache:b,programs:h,dispose:A}}function eg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ic(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function sc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,u,p,g,_,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=_,f.group=m),e++,f}function o(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(d,u,p,g,_,m){const f=a(d,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||tg),n.length>1&&n.sort(u||ic),s.length>1&&s.sort(u||ic)}function h(){for(let d=e,u=i.length;d<u;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function ng(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new sc,i.set(n,[a])):s>=r.length?(a=new sc,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function ig(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new Ve};break;case"SpotLight":t={position:new x,direction:new x,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new x,halfWidth:new x,halfHeight:new x};break}return i[e.id]=t,t}}}function sg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let rg=0;function ag(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function og(i){const e=new ig,t=sg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new x);const s=new x,r=new ut,a=new ut;function o(c){let h=0,d=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,R=0,M=0,P=0,L=0,b=0;c.sort(ag);for(let v=0,S=c.length;v<S;v++){const C=c[v],O=C.color,N=C.intensity,V=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=O.r*N,d+=O.g*N,u+=O.b*N;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],N);b++}else if(C.isDirectionalLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const B=C.shadow,H=t.get(C);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=D,p++}else if(C.isSpotLight){const D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(O).multiplyScalar(N),D.distance=V,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;const B=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,B.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[_]=B.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=q,M++}_++}else if(C.isRectAreaLight){const D=e.get(C);D.color.copy(O).multiplyScalar(N),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=D,m++}else if(C.isPointLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const B=C.shadow,H=t.get(C);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,R++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(N),D.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[f]=D,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==f||A.numDirectionalShadows!==w||A.numPointShadows!==R||A.numSpotShadows!==M||A.numSpotMaps!==P||A.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=M+P-L,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=b,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=f,A.numDirectionalShadows=w,A.numPointShadows=R,A.numSpotShadows=M,A.numSpotMaps=P,A.numLightProbes=b,n.version=rg++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const R=c[f];if(R.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(R.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(R.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(R.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(R.width*.5,0,0),M.halfHeight.set(0,R.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(R.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(m),u++}else if(R.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(R.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function rc(i){const e=new og(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function lg(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new rc(i),e.set(s,[o])):r>=a.length?(o=new rc(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function dg(i,e,t){let n=new Io;const s=new he,r=new he,a=new bt,o=new Pu({depthPacking:Td}),l=new Fu,c={},h=t.maxTextureSize,d={[ei]:Gt,[Gt]:ei,[dn]:dn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:cg,fragmentShader:hg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Xt;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Re(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zc;let f=this.type;this.render=function(L,b,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const v=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Yn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=f!==An&&this.type===An,V=f===An&&this.type!==An;for(let q=0,D=L.length;q<D;q++){const B=L[q],H=B.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y)),H.map===null||N===!0||V===!0){const Me=this.type!==An?{minFilter:pn,magFilter:pn}:{};H.map!==null&&H.map.dispose(),H.map=new gi(s.x,s.y,Me),H.map.texture.name=B.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const pe=H.getViewportCount();for(let Me=0;Me<pe;Me++){const De=H.getViewport(Me);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),O.viewport(a),H.updateMatrices(B,Me),n=H.getFrustum(),M(b,A,H.camera,B,this.type)}H.isPointLightShadow!==!0&&this.type===An&&w(H,A),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,C)};function w(L,b){const A=e.update(_);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new gi(s.x,s.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(b,null,A,u,_,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(b,null,A,p,_,null)}function R(L,b,A,v){let S=null;const C=A.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(C!==void 0)S=C;else if(S=A.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const O=S.uuid,N=b.uuid;let V=c[O];V===void 0&&(V={},c[O]=V);let q=V[N];q===void 0&&(q=S.clone(),V[N]=q,b.addEventListener("dispose",P)),S=q}if(S.visible=b.visible,S.wireframe=b.wireframe,v===An?S.side=b.shadowSide!==null?b.shadowSide:b.side:S.side=b.shadowSide!==null?b.shadowSide:d[b.side],S.alphaMap=b.alphaMap,S.alphaTest=b.alphaTest,S.map=b.map,S.clipShadows=b.clipShadows,S.clippingPlanes=b.clippingPlanes,S.clipIntersection=b.clipIntersection,S.displacementMap=b.displacementMap,S.displacementScale=b.displacementScale,S.displacementBias=b.displacementBias,S.wireframeLinewidth=b.wireframeLinewidth,S.linewidth=b.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const O=i.properties.get(S);O.light=A}return S}function M(L,b,A,v,S){if(L.visible===!1)return;if(L.layers.test(b.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===An)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,L.matrixWorld);const N=e.update(L),V=L.material;if(Array.isArray(V)){const q=N.groups;for(let D=0,B=q.length;D<B;D++){const H=q[D],ee=V[H.materialIndex];if(ee&&ee.visible){const pe=R(L,ee,v,S);L.onBeforeShadow(i,L,b,A,N,pe,H),i.renderBufferDirect(A,null,N,pe,L,H),L.onAfterShadow(i,L,b,A,N,pe,H)}}}else if(V.visible){const q=R(L,V,v,S);L.onBeforeShadow(i,L,b,A,N,q,null),i.renderBufferDirect(A,null,N,q,L,null),L.onAfterShadow(i,L,b,A,N,q,null)}}const O=L.children;for(let N=0,V=O.length;N<V;N++)M(O[N],b,A,v,S)}function P(L){L.target.removeEventListener("dispose",P);for(const A in c){const v=c[A],S=L.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}const ug={[Ca]:Pa,[Fa]:Ia,[Da]:Na,[Yi]:ka,[Pa]:Ca,[Ia]:Fa,[Na]:Da,[ka]:Yi};function pg(i,e){function t(){let k=!1;const ae=new bt;let $=null;const Q=new bt(0,0,0,0);return{setMask:function(le){$!==le&&!k&&(i.colorMask(le,le,le,le),$=le)},setLocked:function(le){k=le},setClear:function(le,oe,Ce,mt,St){St===!0&&(le*=mt,oe*=mt,Ce*=mt),ae.set(le,oe,Ce,mt),Q.equals(ae)===!1&&(i.clearColor(le,oe,Ce,mt),Q.copy(ae))},reset:function(){k=!1,$=null,Q.set(-1,0,0,0)}}}function n(){let k=!1,ae=!1,$=null,Q=null,le=null;return{setReversed:function(oe){if(ae!==oe){const Ce=e.get("EXT_clip_control");ae?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT);const mt=le;le=null,this.setClear(mt)}ae=oe},getReversed:function(){return ae},setTest:function(oe){oe?de(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(oe){$!==oe&&!k&&(i.depthMask(oe),$=oe)},setFunc:function(oe){if(ae&&(oe=ug[oe]),Q!==oe){switch(oe){case Ca:i.depthFunc(i.NEVER);break;case Pa:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ia:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=oe}},setLocked:function(oe){k=oe},setClear:function(oe){le!==oe&&(ae&&(oe=1-oe),i.clearDepth(oe),le=oe)},reset:function(){k=!1,$=null,Q=null,le=null,ae=!1}}}function s(){let k=!1,ae=null,$=null,Q=null,le=null,oe=null,Ce=null,mt=null,St=null;return{setTest:function(rt){k||(rt?de(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(rt){ae!==rt&&!k&&(i.stencilMask(rt),ae=rt)},setFunc:function(rt,an,bn){($!==rt||Q!==an||le!==bn)&&(i.stencilFunc(rt,an,bn),$=rt,Q=an,le=bn)},setOp:function(rt,an,bn){(oe!==rt||Ce!==an||mt!==bn)&&(i.stencilOp(rt,an,bn),oe=rt,Ce=an,mt=bn)},setLocked:function(rt){k=rt},setClear:function(rt){St!==rt&&(i.clearStencil(rt),St=rt)},reset:function(){k=!1,ae=null,$=null,Q=null,le=null,oe=null,Ce=null,mt=null,St=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,R=null,M=null,P=null,L=null,b=new Ve(0,0,0),A=0,v=!1,S=null,C=null,O=null,N=null,V=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,B=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(H)[1]),D=B>=1):H.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),D=B>=2);let ee=null,pe={};const Me=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Be=new bt().fromArray(Me),J=new bt().fromArray(De);function ie(k,ae,$,Q){const le=new Uint8Array(4),oe=i.createTexture();i.bindTexture(k,oe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<$;Ce++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(ae+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return oe}const ve={};ve[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Yi),Ze(!1),He(Qo),de(i.CULL_FACE),F(Yn);function de(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Te(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Ie(k,ae){return d[k]!==ae?(i.bindFramebuffer(k,ae),d[k]=ae,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ae),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ge(k,ae){let $=p,Q=!1;if(k){$=u.get(ae),$===void 0&&($=[],u.set(ae,$));const le=k.textures;if($.length!==le.length||$[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ce=le.length;oe<Ce;oe++)$[oe]=i.COLOR_ATTACHMENT0+oe;$.length=le.length,Q=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Q=!0);Q&&i.drawBuffers($)}function ft(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const je={[hi]:i.FUNC_ADD,[ed]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};je[nd]=i.MIN,je[id]=i.MAX;const gt={[sd]:i.ZERO,[rd]:i.ONE,[ad]:i.SRC_COLOR,[Aa]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[La]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(k,ae,$,Q,le,oe,Ce,mt,St,rt){if(k===Yn){_===!0&&(Te(i.BLEND),_=!1);return}if(_===!1&&(de(i.BLEND),_=!0),k!==Qh){if(k!==m||rt!==v){if((f!==hi||M!==hi)&&(i.blendEquation(i.FUNC_ADD),f=hi,M=hi),rt)switch(k){case Xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case el:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}w=null,R=null,P=null,L=null,b.set(0,0,0),A=0,m=k,v=rt}return}le=le||ae,oe=oe||$,Ce=Ce||Q,(ae!==f||le!==M)&&(i.blendEquationSeparate(je[ae],je[le]),f=ae,M=le),($!==w||Q!==R||oe!==P||Ce!==L)&&(i.blendFuncSeparate(gt[$],gt[Q],gt[oe],gt[Ce]),w=$,R=Q,P=oe,L=Ce),(mt.equals(b)===!1||St!==A)&&(i.blendColor(mt.r,mt.g,mt.b,St),b.copy(mt),A=St),m=k,v=!1}function It(k,ae){k.side===dn?Te(i.CULL_FACE):de(i.CULL_FACE);let $=k.side===Gt;ae&&($=!$),Ze($),k.blending===Xi&&k.transparent===!1?F(Yn):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const Q=k.stencilWrite;o.setTest(Q),Q&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),at(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function He(k){k!==Zh?(de(i.CULL_FACE),k!==C&&(k===Qo?i.cullFace(i.BACK):k===Jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),C=k}function we(k){k!==O&&(D&&i.lineWidth(k),O=k)}function at(k,ae,$){k?(de(i.POLYGON_OFFSET_FILL),(N!==ae||V!==$)&&(i.polygonOffset(ae,$),N=ae,V=$)):Te(i.POLYGON_OFFSET_FILL)}function ye(k){k?de(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function T(k){k===void 0&&(k=i.TEXTURE0+q-1),ee!==k&&(i.activeTexture(k),ee=k)}function y(k,ae,$){$===void 0&&(ee===null?$=i.TEXTURE0+q-1:$=ee);let Q=pe[$];Q===void 0&&(Q={type:void 0,texture:void 0},pe[$]=Q),(Q.type!==k||Q.texture!==ae)&&(ee!==$&&(i.activeTexture($),ee=$),i.bindTexture(k,ae||ve[k]),Q.type=k,Q.texture=ae)}function U(){const k=pe[ee];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(k){Be.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Be.copy(k))}function ge(k){J.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function ze(k,ae){let $=c.get(ae);$===void 0&&($=new WeakMap,c.set(ae,$));let Q=$.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(ae,k.name),$.set(k,Q))}function ke(k,ae){const Q=c.get(ae).get(k);l.get(ae)!==Q&&(i.uniformBlockBinding(ae,Q,k.__bindingPointIndex),l.set(ae,Q))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ee=null,pe={},d={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,R=null,M=null,P=null,L=null,b=new Ve(0,0,0),A=0,v=!1,S=null,C=null,O=null,N=null,V=null,Be.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Te,bindFramebuffer:Ie,drawBuffers:Ge,useProgram:ft,setBlending:F,setMaterial:It,setFlipSided:Ze,setCullFace:He,setLineWidth:we,setPolygonOffset:at,setScissorTest:ye,activeTexture:T,bindTexture:y,unbindTexture:U,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:me,texImage3D:Ee,updateUBOMapping:ze,uniformBlockBinding:ke,texStorage2D:We,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:_e,compressedTexSubImage2D:re,compressedTexSubImage3D:ue,scissor:Ae,viewport:ge,reset:Ne}}function fg(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap;let d;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):vr("canvas")}function _(T,y,U){let Y=1;const j=ye(T);if((j.width>U||j.height>U)&&(Y=U/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const Z=Math.floor(Y*j.width),_e=Math.floor(Y*j.height);d===void 0&&(d=g(Z,_e));const re=y?g(Z,_e):d;return re.width=Z,re.height=_e,re.getContext("2d").drawImage(T,0,0,Z,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+_e+")."),re}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(T,y,U,Y,j=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=y;if(y===i.RED&&(U===i.FLOAT&&(Z=i.R32F),U===i.HALF_FLOAT&&(Z=i.R16F),U===i.UNSIGNED_BYTE&&(Z=i.R8)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.R8UI),U===i.UNSIGNED_SHORT&&(Z=i.R16UI),U===i.UNSIGNED_INT&&(Z=i.R32UI),U===i.BYTE&&(Z=i.R8I),U===i.SHORT&&(Z=i.R16I),U===i.INT&&(Z=i.R32I)),y===i.RG&&(U===i.FLOAT&&(Z=i.RG32F),U===i.HALF_FLOAT&&(Z=i.RG16F),U===i.UNSIGNED_BYTE&&(Z=i.RG8)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RG8UI),U===i.UNSIGNED_SHORT&&(Z=i.RG16UI),U===i.UNSIGNED_INT&&(Z=i.RG32UI),U===i.BYTE&&(Z=i.RG8I),U===i.SHORT&&(Z=i.RG16I),U===i.INT&&(Z=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),U===i.UNSIGNED_INT&&(Z=i.RGB32UI),U===i.BYTE&&(Z=i.RGB8I),U===i.SHORT&&(Z=i.RGB16I),U===i.INT&&(Z=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),U===i.UNSIGNED_INT&&(Z=i.RGBA32UI),U===i.BYTE&&(Z=i.RGBA8I),U===i.SHORT&&(Z=i.RGBA16I),U===i.INT&&(Z=i.RGBA32I)),y===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),y===i.RGBA){const _e=j?xr:nt.getTransfer(Y);U===i.FLOAT&&(Z=i.RGBA32F),U===i.HALF_FLOAT&&(Z=i.RGBA16F),U===i.UNSIGNED_BYTE&&(Z=_e===ct?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function M(T,y){let U;return T?y===null||y===mi||y===Zi?U=i.DEPTH24_STENCIL8:y===Ln?U=i.DEPTH32F_STENCIL8:y===bs&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===mi||y===Zi?U=i.DEPTH_COMPONENT24:y===Ln?U=i.DEPTH_COMPONENT32F:y===bs&&(U=i.DEPTH_COMPONENT16),U}function P(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==_n?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function L(T){const y=T.target;y.removeEventListener("dispose",L),A(y),y.isVideoTexture&&h.delete(y)}function b(T){const y=T.target;y.removeEventListener("dispose",b),S(y)}function A(T){const y=n.get(T);if(y.__webglInit===void 0)return;const U=T.source,Y=u.get(U);if(Y){const j=Y[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&v(T),Object.keys(Y).length===0&&u.delete(U)}n.remove(T)}function v(T){const y=n.get(T);i.deleteTexture(y.__webglTexture);const U=T.source,Y=u.get(U);delete Y[y.__cacheKey],a.memory.textures--}function S(T){const y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let j=0;j<y.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const U=T.textures;for(let Y=0,j=U.length;Y<j;Y++){const Z=n.get(U[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(U[Y])}n.remove(T)}let C=0;function O(){C=0}function N(){const T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function V(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function q(T,y){const U=n.get(T);if(T.isVideoTexture&&we(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){const Y=T.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(U,T,y);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function D(T,y){const U=n.get(T);if(T.version>0&&U.__version!==T.version){J(U,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function B(T,y){const U=n.get(T);if(T.version>0&&U.__version!==T.version){J(U,T,y);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function H(T,y){const U=n.get(T);if(T.version>0&&U.__version!==T.version){ie(U,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}const ee={[Oa]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},pe={[pn]:i.NEAREST,[Rd]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[Dr]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},Me={[Ld]:i.NEVER,[Id]:i.ALWAYS,[Cd]:i.LESS,[Qc]:i.LEQUAL,[Pd]:i.EQUAL,[kd]:i.GEQUAL,[Fd]:i.GREATER,[Dd]:i.NOTEQUAL};function De(T,y){if(y.type===Ln&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===_n||y.magFilter===Dr||y.magFilter===As||y.magFilter===pi||y.minFilter===_n||y.minFilter===Dr||y.minFilter===As||y.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ee[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ee[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ee[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,pe[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pn||y.minFilter!==As&&y.minFilter!==pi||y.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Be(T,y){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",L));const Y=y.source;let j=u.get(Y);j===void 0&&(j={},u.set(Y,j));const Z=V(y);if(Z!==T.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),j[Z].usedTimes++;const _e=j[T.__cacheKey];_e!==void 0&&(j[T.__cacheKey].usedTimes--,_e.usedTimes===0&&v(y)),T.__cacheKey=Z,T.__webglTexture=j[Z].texture}return U}function J(T,y,U){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);const j=Be(T,y),Z=y.source;t.bindTexture(Y,T.__webglTexture,i.TEXTURE0+U);const _e=n.get(Z);if(Z.version!==_e.__version||j===!0){t.activeTexture(i.TEXTURE0+U);const re=nt.getPrimaries(nt.workingColorSpace),ue=y.colorSpace===$n?null:nt.getPrimaries(y.colorSpace),We=y.colorSpace===$n||re===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let ne=_(y.image,!1,s.maxTextureSize);ne=at(y,ne);const me=r.convert(y.format,y.colorSpace),Ee=r.convert(y.type);let Ae=R(y.internalFormat,me,Ee,y.colorSpace,y.isVideoTexture);De(Y,y);let ge;const ze=y.mipmaps,ke=y.isVideoTexture!==!0,Ne=_e.__version===void 0||j===!0,k=Z.dataReady,ae=P(y,ne);if(y.isDepthTexture)Ae=M(y.format===Ji,y.type),Ne&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,Ae,ne.width,ne.height,0,me,Ee,null));else if(y.isDataTexture)if(ze.length>0){ke&&Ne&&t.texStorage2D(i.TEXTURE_2D,ae,Ae,ze[0].width,ze[0].height);for(let $=0,Q=ze.length;$<Q;$++)ge=ze[$],ke?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,Ee,ge.data):t.texImage2D(i.TEXTURE_2D,$,Ae,ge.width,ge.height,0,me,Ee,ge.data);y.generateMipmaps=!1}else ke?(Ne&&t.texStorage2D(i.TEXTURE_2D,ae,Ae,ne.width,ne.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,me,Ee,ne.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,ne.width,ne.height,0,me,Ee,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ae,ze[0].width,ze[0].height,ne.depth);for(let $=0,Q=ze.length;$<Q;$++)if(ge=ze[$],y.format!==un)if(me!==null)if(ke){if(k)if(y.layerUpdates.size>0){const le=Il(ge.width,ge.height,y.format,y.type);for(const oe of y.layerUpdates){const Ce=ge.data.subarray(oe*le/ge.data.BYTES_PER_ELEMENT,(oe+1)*le/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,oe,ge.width,ge.height,1,me,Ce)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ae,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ge.width,ge.height,ne.depth,me,Ee,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,$,Ae,ge.width,ge.height,ne.depth,0,me,Ee,ge.data)}else{ke&&Ne&&t.texStorage2D(i.TEXTURE_2D,ae,Ae,ze[0].width,ze[0].height);for(let $=0,Q=ze.length;$<Q;$++)ge=ze[$],y.format!==un?me!==null?ke?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,$,Ae,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,ge.width,ge.height,me,Ee,ge.data):t.texImage2D(i.TEXTURE_2D,$,Ae,ge.width,ge.height,0,me,Ee,ge.data)}else if(y.isDataArrayTexture)if(ke){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,Ae,ne.width,ne.height,ne.depth),k)if(y.layerUpdates.size>0){const $=Il(ne.width,ne.height,y.format,y.type);for(const Q of y.layerUpdates){const le=ne.data.subarray(Q*$/ne.data.BYTES_PER_ELEMENT,(Q+1)*$/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,ne.width,ne.height,1,me,Ee,le)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ee,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,me,Ee,ne.data);else if(y.isData3DTexture)ke?(Ne&&t.texStorage3D(i.TEXTURE_3D,ae,Ae,ne.width,ne.height,ne.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ee,ne.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,me,Ee,ne.data);else if(y.isFramebufferTexture){if(Ne)if(ke)t.texStorage2D(i.TEXTURE_2D,ae,Ae,ne.width,ne.height);else{let $=ne.width,Q=ne.height;for(let le=0;le<ae;le++)t.texImage2D(i.TEXTURE_2D,le,Ae,$,Q,0,me,Ee,null),$>>=1,Q>>=1}}else if(ze.length>0){if(ke&&Ne){const $=ye(ze[0]);t.texStorage2D(i.TEXTURE_2D,ae,Ae,$.width,$.height)}for(let $=0,Q=ze.length;$<Q;$++)ge=ze[$],ke?k&&t.texSubImage2D(i.TEXTURE_2D,$,0,0,me,Ee,ge):t.texImage2D(i.TEXTURE_2D,$,Ae,me,Ee,ge);y.generateMipmaps=!1}else if(ke){if(Ne){const $=ye(ne);t.texStorage2D(i.TEXTURE_2D,ae,Ae,$.width,$.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ee,ne)}else t.texImage2D(i.TEXTURE_2D,0,Ae,me,Ee,ne);m(y)&&f(Y),_e.__version=Z.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ie(T,y,U){if(y.image.length!==6)return;const Y=Be(T,y),j=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);const Z=n.get(j);if(j.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+U);const _e=nt.getPrimaries(nt.workingColorSpace),re=y.colorSpace===$n?null:nt.getPrimaries(y.colorSpace),ue=y.colorSpace===$n||_e===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const We=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,me=[];for(let Q=0;Q<6;Q++)!We&&!ne?me[Q]=_(y.image[Q],!0,s.maxCubemapSize):me[Q]=ne?y.image[Q].image:y.image[Q],me[Q]=at(y,me[Q]);const Ee=me[0],Ae=r.convert(y.format,y.colorSpace),ge=r.convert(y.type),ze=R(y.internalFormat,Ae,ge,y.colorSpace),ke=y.isVideoTexture!==!0,Ne=Z.__version===void 0||Y===!0,k=j.dataReady;let ae=P(y,Ee);De(i.TEXTURE_CUBE_MAP,y);let $;if(We){ke&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ze,Ee.width,Ee.height);for(let Q=0;Q<6;Q++){$=me[Q].mipmaps;for(let le=0;le<$.length;le++){const oe=$[le];y.format!==un?Ae!==null?ke?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,0,0,oe.width,oe.height,Ae,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,ze,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,0,0,oe.width,oe.height,Ae,ge,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le,ze,oe.width,oe.height,0,Ae,ge,oe.data)}}}else{if($=y.mipmaps,ke&&Ne){$.length>0&&ae++;const Q=ye(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,ze,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ne){ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,me[Q].width,me[Q].height,Ae,ge,me[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,me[Q].width,me[Q].height,0,Ae,ge,me[Q].data);for(let le=0;le<$.length;le++){const Ce=$[le].image[Q].image;ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,0,0,Ce.width,Ce.height,Ae,ge,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,ze,Ce.width,Ce.height,0,Ae,ge,Ce.data)}}else{ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ae,ge,me[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ze,Ae,ge,me[Q]);for(let le=0;le<$.length;le++){const oe=$[le];ke?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,0,0,Ae,ge,oe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,le+1,ze,Ae,ge,oe.image[Q])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),Z.__version=j.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function ve(T,y,U,Y,j,Z){const _e=r.convert(U.format,U.colorSpace),re=r.convert(U.type),ue=R(U.internalFormat,_e,re,U.colorSpace),We=n.get(y),ne=n.get(U);if(ne.__renderTarget=y,!We.__hasExternalTextures){const me=Math.max(1,y.width>>Z),Ee=Math.max(1,y.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Z,ue,me,Ee,y.depth,0,_e,re,null):t.texImage2D(j,Z,ue,me,Ee,0,_e,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),He(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,ne.__webglTexture,0,Ze(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,ne.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(T,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){const Y=y.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,Z=M(y.stencilBuffer,j),_e=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Ze(y);He(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,Z,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,Z,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Z,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,T)}else{const Y=y.textures;for(let j=0;j<Y.length;j++){const Z=Y[j],_e=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),ue=R(Z.internalFormat,_e,re,Z.colorSpace),We=Ze(y);U&&He(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ue,y.width,y.height):He(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ue,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);const j=Y.__webglTexture,Z=Ze(y);if(y.depthTexture.format===$i)He(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===Ji)He(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Ie(T){const y=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const Y=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=Y}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Te(y.__webglFramebuffer,T)}else if(U){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),de(y.__webglDepthbuffer[Y],T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),de(y.__webglDepthbuffer,T,!1);else{const Y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(T,y,U){const Y=n.get(T);y!==void 0&&ve(Y.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Ie(T)}function ft(T){const y=T.texture,U=n.get(T),Y=n.get(y);T.addEventListener("dispose",b);const j=T.textures,Z=T.isWebGLCubeRenderTarget===!0,_e=j.length>1;if(_e||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,a.memory.textures++),Z){U.__webglFramebuffer=[];for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[re]=[];for(let ue=0;ue<y.mipmaps.length;ue++)U.__webglFramebuffer[re][ue]=i.createFramebuffer()}else U.__webglFramebuffer[re]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let re=0;re<y.mipmaps.length;re++)U.__webglFramebuffer[re]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(_e)for(let re=0,ue=j.length;re<ue;re++){const We=n.get(j[re]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&He(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){const ue=j[re];U.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[re]);const We=r.convert(ue.format,ue.colorSpace),ne=r.convert(ue.type),me=R(ue.internalFormat,We,ne,ue.colorSpace,T.isXRRenderTarget===!0),Ee=Ze(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,U.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),de(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let re=0;re<6;re++)if(y.mipmaps&&y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)ve(U.__webglFramebuffer[re][ue],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue);else ve(U.__webglFramebuffer[re],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let re=0,ue=j.length;re<ue;re++){const We=j[re],ne=n.get(We);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),De(i.TEXTURE_2D,We),ve(U.__webglFramebuffer,T,We,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),m(We)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,Y.__webglTexture),De(re,y),y.mipmaps&&y.mipmaps.length>0)for(let ue=0;ue<y.mipmaps.length;ue++)ve(U.__webglFramebuffer[ue],T,y,i.COLOR_ATTACHMENT0,re,ue);else ve(U.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,re,0);m(y)&&f(re),t.unbindTexture()}T.depthBuffer&&Ie(T)}function je(T){const y=T.textures;for(let U=0,Y=y.length;U<Y;U++){const j=y[U];if(m(j)){const Z=w(T),_e=n.get(j).__webglTexture;t.bindTexture(Z,_e),f(Z),t.unbindTexture()}}}const gt=[],F=[];function It(T){if(T.samples>0){if(He(T)===!1){const y=T.textures,U=T.width,Y=T.height;let j=i.COLOR_BUFFER_BIT;const Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(T),re=y.length>1;if(re)for(let ue=0;ue<y.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ue=0;ue<y.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ue]);const We=n.get(y[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,U,Y,0,0,U,Y,j,i.NEAREST),l===!0&&(gt.length=0,F.length=0,gt.push(i.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.resolveDepthBuffer===!1&&(gt.push(Z),F.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ue=0;ue<y.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ue]);const We=n.get(y[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ze(T){return Math.min(s.maxSamples,T.samples)}function He(T){const y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function we(T){const y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function at(T,y){const U=T.colorSpace,Y=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==Qi&&U!==$n&&(nt.getTransfer(U)===ct?(Y!==un||j!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function ye(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=H,this.rebindTextures=Ge,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=He}function mg(i,e){function t(n,s=$n){let r;const a=nt.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Lo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vc)return i.BYTE;if(n===Gc)return i.SHORT;if(n===bs)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===$c)return i.RGB;if(n===un)return i.RGBA;if(n===qc)return i.LUMINANCE;if(n===Yc)return i.LUMINANCE_ALPHA;if(n===$i)return i.DEPTH_COMPONENT;if(n===Ji)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===jc)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Fo)return i.RGBA_INTEGER;if(n===hr||n===dr||n===ur||n===pr)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Va||n===Ga||n===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===$a||n===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===$a)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===Ka||n===ja||n===Za||n===Ja||n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ka)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===to)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===no)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===io)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===so)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ro)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===lo||n===co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===ho||n===uo||n===po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const gg={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kn({vertexShader:xg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yg extends yi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const _=new vg,m=t.getContextAttributes();let f=null,w=null;const R=[],M=[],P=new he;let L=null;const b=new sn;b.viewport=new bt;const A=new sn;A.viewport=new bt;const v=[b,A],S=new zu;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ie=R[J];return ie===void 0&&(ie=new ma,R[J]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(J){let ie=R[J];return ie===void 0&&(ie=new ma,R[J]=ie),ie.getGripSpace()},this.getHand=function(J){let ie=R[J];return ie===void 0&&(ie=new ma,R[J]=ie),ie.getHandSpace()};function N(J){const ie=M.indexOf(J.inputSource);if(ie===-1)return;const ve=R[ie];ve!==void 0&&(ve.update(J.inputSource,J.frame,c||a),ve.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let J=0;J<R.length;J++){const ie=M[J];ie!==null&&(M[J]=null,R[J].disconnect(ie))}C=null,O=null,_.reset(),e.setRenderTarget(f),p=null,u=null,d=null,s=null,w=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ve=null,de=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?Ji:$i,de=m.stencil?Zi:mi);const Ie={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Ie),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new gi(u.textureWidth,u.textureHeight,{format:un,type:Dn,depthTexture:new uh(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new gi(p.framebufferWidth,p.framebufferHeight,{format:un,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Be.setContext(s),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(J){for(let ie=0;ie<J.removed.length;ie++){const ve=J.removed[ie],de=M.indexOf(ve);de>=0&&(M[de]=null,R[de].disconnect(ve))}for(let ie=0;ie<J.added.length;ie++){const ve=J.added[ie];let de=M.indexOf(ve);if(de===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=M.length){M.push(ve),de=Ie;break}else if(M[Ie]===null){M[Ie]=ve,de=Ie;break}if(de===-1)break}const Te=R[de];Te&&Te.connect(ve)}}const D=new x,B=new x;function H(J,ie,ve){D.setFromMatrixPosition(ie.matrixWorld),B.setFromMatrixPosition(ve.matrixWorld);const de=D.distanceTo(B),Te=ie.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,Ge=Te[14]/(Te[10]-1),ft=Te[14]/(Te[10]+1),je=(Te[9]+1)/Te[5],gt=(Te[9]-1)/Te[5],F=(Te[8]-1)/Te[0],It=(Ie[8]+1)/Ie[0],Ze=Ge*F,He=Ge*It,we=de/(-F+It),at=we*-F;if(ie.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(at),J.translateZ(we),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const ye=Ge+we,T=ft+we,y=Ze-at,U=He+(de-at),Y=je*ft/T*ye,j=gt*ft/T*ye;J.projectionMatrix.makePerspective(y,U,Y,j,ye,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ee(J,ie){ie===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ie.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ie=J.near,ve=J.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),S.near=A.near=b.near=ie,S.far=A.far=b.far=ve,(C!==S.near||O!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,O=S.far),b.layers.mask=J.layers.mask|2,A.layers.mask=J.layers.mask|4,S.layers.mask=b.layers.mask|A.layers.mask;const de=J.parent,Te=S.cameras;ee(S,de);for(let Ie=0;Ie<Te.length;Ie++)ee(Te[Ie],de);Te.length===2?H(S,b,A):S.projectionMatrix.copy(b.projectionMatrix),pe(J,S,de)};function pe(J,ie,ve){ve===null?J.matrix.copy(ie.matrixWorld):(J.matrix.copy(ve.matrixWorld),J.matrix.invert(),J.matrix.multiply(ie.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ie.projectionMatrix),J.projectionMatrixInverse.copy(ie.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=mo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let Me=null;function De(J,ie){if(h=ie.getViewerPose(c||a),g=ie,h!==null){const ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let de=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,de=!0);for(let Ie=0;Ie<ve.length;Ie++){const Ge=ve[Ie];let ft=null;if(p!==null)ft=p.getViewport(Ge);else{const gt=d.getViewSubImage(u,Ge);ft=gt.viewport,Ie===0&&(e.setRenderTargetTextures(w,gt.colorTexture,u.ignoreDepthValues?void 0:gt.depthStencilTexture),e.setRenderTarget(w))}let je=v[Ie];je===void 0&&(je=new sn,je.layers.enable(Ie),je.viewport=new bt,v[Ie]=je),je.matrix.fromArray(Ge.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Ge.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ft.x,ft.y,ft.width,ft.height),Ie===0&&(S.matrix.copy(je.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),de===!0&&S.cameras.push(je)}const Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")){const Ie=d.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,s.renderState)}}for(let ve=0;ve<R.length;ve++){const de=M[ve],Te=R[ve];de!==null&&Te!==void 0&&Te.update(de,ie,c||a)}Me&&Me(J,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const Be=new vh;Be.setAnimationLoop(De),this.setAnimationLoop=function(J){Me=J},this.dispose=function(){}}}const li=new rn,bg=new ut;function Mg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ah(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,R,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),d(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,R):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Gt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Gt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=e.get(f),R=w.envMap,M=w.envMapRotation;R&&(m.envMap.value=R,li.copy(M),li.x*=-1,li.y*=-1,li.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(li)),m.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,R){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=R*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Gt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,R){const M=R.program;n.uniformBlockBinding(w,M)}function c(w,R){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const P=R.program;n.updateUBOMapping(w,P);const L=e.render.frame;r[w.id]!==L&&(u(w),r[w.id]=L)}function h(w){const R=d();w.__bindingPointIndex=R;const M=i.createBuffer(),P=w.__size,L=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,M),M}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){const R=s[w.id],M=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,b=M.length;L<b;L++){const A=Array.isArray(M[L])?M[L]:[M[L]];for(let v=0,S=A.length;v<S;v++){const C=A[v];if(p(C,L,v,P)===!0){const O=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let q=0;q<N.length;q++){const D=N[q],B=_(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,O+V,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,V),V+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,R,M,P){const L=w.value,b=R+"_"+M;if(P[b]===void 0)return typeof L=="number"||typeof L=="boolean"?P[b]=L:P[b]=L.clone(),!0;{const A=P[b];if(typeof L=="number"||typeof L=="boolean"){if(A!==L)return P[b]=L,!0}else if(A.equals(L)===!1)return A.copy(L),!0}return!1}function g(w){const R=w.uniforms;let M=0;const P=16;for(let b=0,A=R.length;b<A;b++){const v=Array.isArray(R[b])?R[b]:[R[b]];for(let S=0,C=v.length;S<C;S++){const O=v[S],N=Array.isArray(O.value)?O.value:[O.value];for(let V=0,q=N.length;V<q;V++){const D=N[V],B=_(D),H=M%P,ee=H%B.boundary,pe=H+ee;M+=ee,pe!==0&&P-pe<B.storage&&(M+=P-pe),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=B.storage}}}const L=M%P;return L>0&&(M+=P-L),w.__size=M,w.__cache={},this}function _(w){const R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),R}function m(w){const R=w.target;R.removeEventListener("dispose",m);const M=a.indexOf(R.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class wg{constructor(e={}){const{canvas:t=Ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const w=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=Kn,this.toneMappingExposure=1;const M=this;let P=!1,L=0,b=0,A=null,v=-1,S=null;const C=new bt,O=new bt;let N=null;const V=new Ve(0);let q=0,D=t.width,B=t.height,H=1,ee=null,pe=null;const Me=new bt(0,0,D,B),De=new bt(0,0,D,B);let Be=!1;const J=new Io;let ie=!1,ve=!1;this.transmissionResolutionScale=1;const de=new ut,Te=new ut,Ie=new x,Ge=new bt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function gt(){return A===null?H:1}let F=n;function It(E,I){return t.getContext(E,I)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eo}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",oe,!1),F===null){const I="webgl2";if(F=It(I,E),F===null)throw It(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ze,He,we,at,ye,T,y,U,Y,j,Z,_e,re,ue,We,ne,me,Ee,Ae,ge,ze,ke,Ne,k;function ae(){Ze=new Dm(F),Ze.init(),ke=new mg(F,Ze),He=new Tm(F,Ze,e,ke),we=new pg(F,Ze),He.reverseDepthBuffer&&u&&we.buffers.depth.setReversed(!0),at=new Nm(F),ye=new eg,T=new fg(F,Ze,we,ye,He,ke,at),y=new Lm(M),U=new Fm(M),Y=new Vu(F),Ne=new Rm(F,Y),j=new km(F,Y,at,Ne),Z=new Um(F,j,Y,at),Ae=new zm(F,He,T),ne=new Am(ye),_e=new Q0(M,y,U,Ze,He,Ne,ne),re=new Mg(M,ye),ue=new ng,We=new lg(Ze),Ee=new wm(M,y,U,we,Z,p,l),me=new dg(M,Z,He),k=new Sg(F,at,He,we),ge=new Em(F,Ze,at),ze=new Im(F,Ze,at),at.programs=_e.programs,M.capabilities=He,M.extensions=Ze,M.properties=ye,M.renderLists=ue,M.shadowMap=me,M.state=we,M.info=at}ae();const $=new yg(M,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=Ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(D,B,!1))},this.getSize=function(E){return E.set(D,B)},this.setSize=function(E,I,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,B=I,t.width=Math.floor(E*H),t.height=Math.floor(I*H),W===!0&&(t.style.width=E+"px",t.style.height=I+"px"),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(D*H,B*H).floor()},this.setDrawingBufferSize=function(E,I,W){D=E,B=I,H=W,t.width=Math.floor(E*W),t.height=Math.floor(I*W),this.setViewport(0,0,E,I)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,I,W,X){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,I,W,X),we.viewport(C.copy(Me).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,I,W,X){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,I,W,X),we.scissor(O.copy(De).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(E){we.setScissorTest(Be=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){pe=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(E=!0,I=!0,W=!0){let X=0;if(E){let z=!1;if(A!==null){const se=A.texture.format;z=se===Fo||se===Po||se===Co}if(z){const se=A.texture.type,xe=se===Dn||se===mi||se===bs||se===Zi||se===Ao||se===Lo,be=Ee.getClearColor(),Se=Ee.getClearAlpha(),Ue=be.r,Oe=be.g,Pe=be.b;xe?(g[0]=Ue,g[1]=Oe,g[2]=Pe,g[3]=Se,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ue,_[1]=Oe,_[2]=Pe,_[3]=Se,F.clearBufferiv(F.COLOR,0,_))}else X|=F.COLOR_BUFFER_BIT}I&&(X|=F.DEPTH_BUFFER_BIT),W&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),Ee.dispose(),ue.dispose(),We.dispose(),ye.dispose(),y.dispose(),U.dispose(),Z.dispose(),Ne.dispose(),k.dispose(),_e.dispose(),$.dispose(),$.removeEventListener("sessionstart",$o),$.removeEventListener("sessionend",qo),ti.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=at.autoReset,I=me.enabled,W=me.autoUpdate,X=me.needsUpdate,z=me.type;ae(),at.autoReset=E,me.enabled=I,me.autoUpdate=W,me.needsUpdate=X,me.type=z}function oe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ce(E){const I=E.target;I.removeEventListener("dispose",Ce),mt(I)}function mt(E){St(E),ye.remove(E)}function St(E){const I=ye.get(E).programs;I!==void 0&&(I.forEach(function(W){_e.releaseProgram(W)}),E.isShaderMaterial&&_e.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,W,X,z,se){I===null&&(I=ft);const xe=z.isMesh&&z.matrixWorld.determinant()<0,be=Gh(E,I,W,X,z);we.setMaterial(X,xe);let Se=W.index,Ue=1;if(X.wireframe===!0){if(Se=j.getWireframeAttribute(W),Se===void 0)return;Ue=2}const Oe=W.drawRange,Pe=W.attributes.position;let et=Oe.start*Ue,it=(Oe.start+Oe.count)*Ue;se!==null&&(et=Math.max(et,se.start*Ue),it=Math.min(it,(se.start+se.count)*Ue)),Se!==null?(et=Math.max(et,0),it=Math.min(it,Se.count)):Pe!=null&&(et=Math.max(et,0),it=Math.min(it,Pe.count));const wt=it-et;if(wt<0||wt===1/0)return;Ne.setup(z,X,be,W,Se);let yt,tt=ge;if(Se!==null&&(yt=Y.get(Se),tt=ze,tt.setIndex(yt)),z.isMesh)X.wireframe===!0?(we.setLineWidth(X.wireframeLinewidth*gt()),tt.setMode(F.LINES)):tt.setMode(F.TRIANGLES);else if(z.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),we.setLineWidth(Fe*gt()),z.isLineSegments?tt.setMode(F.LINES):z.isLineLoop?tt.setMode(F.LINE_LOOP):tt.setMode(F.LINE_STRIP)}else z.isPoints?tt.setMode(F.POINTS):z.isSprite&&tt.setMode(F.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)tt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))tt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Fe=z._multiDrawStarts,kt=z._multiDrawCounts,st=z._multiDrawCount,on=Se?Y.get(Se).bytesPerElement:1,Mi=ye.get(X).currentProgram.getUniforms();for(let Kt=0;Kt<st;Kt++)Mi.setValue(F,"_gl_DrawID",Kt),tt.render(Fe[Kt]/on,kt[Kt])}else if(z.isInstancedMesh)tt.renderInstances(et,wt,z.count);else if(W.isInstancedBufferGeometry){const Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,kt=Math.min(W.instanceCount,Fe);tt.renderInstances(et,wt,kt)}else tt.render(et,wt)};function rt(E,I,W){E.transparent===!0&&E.side===dn&&E.forceSinglePass===!1?(E.side=Gt,E.needsUpdate=!0,Ts(E,I,W),E.side=ei,E.needsUpdate=!0,Ts(E,I,W),E.side=dn):Ts(E,I,W)}this.compile=function(E,I,W=null){W===null&&(W=E),f=We.get(W),f.init(I),R.push(f),W.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),E!==W&&E.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const X=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const se=z.material;if(se)if(Array.isArray(se))for(let xe=0;xe<se.length;xe++){const be=se[xe];rt(be,W,z),X.add(be)}else rt(se,W,z),X.add(se)}),R.pop(),f=null,X},this.compileAsync=function(E,I,W=null){const X=this.compile(E,I,W);return new Promise(z=>{function se(){if(X.forEach(function(xe){ye.get(xe).currentProgram.isReady()&&X.delete(xe)}),X.size===0){z(E);return}setTimeout(se,10)}Ze.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let an=null;function bn(E){an&&an(E)}function $o(){ti.stop()}function qo(){ti.start()}const ti=new vh;ti.setAnimationLoop(bn),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){an=E,$.setAnimationLoop(E),E===null?ti.stop():ti.start()},$.addEventListener("sessionstart",$o),$.addEventListener("sessionend",qo),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(I),I=$.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,I,A),f=We.get(E,R.length),f.init(I),R.push(f),Te.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),J.setFromProjectionMatrix(Te),ve=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,ve),m=ue.get(E,w.length),m.init(),w.push(m),$.enabled===!0&&$.isPresenting===!0){const se=M.xr.getDepthSensingMesh();se!==null&&Pr(se,I,-1/0,M.sortObjects)}Pr(E,I,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ee,pe),je=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,je&&Ee.addToRenderList(m,E),this.info.render.frame++,ie===!0&&ne.beginShadows();const W=f.state.shadowsArray;me.render(W,E,I),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(f.setupLights(),I.isArrayCamera){const se=I.cameras;if(z.length>0)for(let xe=0,be=se.length;xe<be;xe++){const Se=se[xe];Ko(X,z,E,Se)}je&&Ee.render(E);for(let xe=0,be=se.length;xe<be;xe++){const Se=se[xe];Yo(m,E,Se,Se.viewport)}}else z.length>0&&Ko(X,z,E,I),je&&Ee.render(E),Yo(m,E,I);A!==null&&b===0&&(T.updateMultisampleRenderTarget(A),T.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(M,E,I),Ne.resetDefaultState(),v=-1,S=null,R.pop(),R.length>0?(f=R[R.length-1],ie===!0&&ne.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Pr(E,I,W,X){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){X&&Ge.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Te);const xe=Z.update(E),be=E.material;be.visible&&m.push(E,xe,be,W,Ge.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){const xe=Z.update(E),be=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ge.copy(E.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ge.copy(xe.boundingSphere.center)),Ge.applyMatrix4(E.matrixWorld).applyMatrix4(Te)),Array.isArray(be)){const Se=xe.groups;for(let Ue=0,Oe=Se.length;Ue<Oe;Ue++){const Pe=Se[Ue],et=be[Pe.materialIndex];et&&et.visible&&m.push(E,xe,et,W,Ge.z,Pe)}}else be.visible&&m.push(E,xe,be,W,Ge.z,null)}}const se=E.children;for(let xe=0,be=se.length;xe<be;xe++)Pr(se[xe],I,W,X)}function Yo(E,I,W,X){const z=E.opaque,se=E.transmissive,xe=E.transparent;f.setupLightsView(W),ie===!0&&ne.setGlobalState(M.clippingPlanes,W),X&&we.viewport(C.copy(X)),z.length>0&&Es(z,I,W),se.length>0&&Es(se,I,W),xe.length>0&&Es(xe,I,W),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Ko(E,I,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new gi(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Ms:Dn,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));const se=f.state.transmissionRenderTarget[X.id],xe=X.viewport||C;se.setSize(xe.z*M.transmissionResolutionScale,xe.w*M.transmissionResolutionScale);const be=M.getRenderTarget();M.setRenderTarget(se),M.getClearColor(V),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),je&&Ee.render(W);const Se=M.toneMapping;M.toneMapping=Kn;const Ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),ie===!0&&ne.setGlobalState(M.clippingPlanes,X),Es(E,W,X),T.updateMultisampleRenderTarget(se),T.updateRenderTargetMipmap(se),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Pe=0,et=I.length;Pe<et;Pe++){const it=I[Pe],wt=it.object,yt=it.geometry,tt=it.material,Fe=it.group;if(tt.side===dn&&wt.layers.test(X.layers)){const kt=tt.side;tt.side=Gt,tt.needsUpdate=!0,jo(wt,W,X,yt,tt,Fe),tt.side=kt,tt.needsUpdate=!0,Oe=!0}}Oe===!0&&(T.updateMultisampleRenderTarget(se),T.updateRenderTargetMipmap(se))}M.setRenderTarget(be),M.setClearColor(V,q),Ue!==void 0&&(X.viewport=Ue),M.toneMapping=Se}function Es(E,I,W){const X=I.isScene===!0?I.overrideMaterial:null;for(let z=0,se=E.length;z<se;z++){const xe=E[z],be=xe.object,Se=xe.geometry,Ue=X===null?xe.material:X,Oe=xe.group;be.layers.test(W.layers)&&jo(be,I,W,Se,Ue,Oe)}}function jo(E,I,W,X,z,se){E.onBeforeRender(M,I,W,X,z,se),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(M,I,W,X,E,se),z.transparent===!0&&z.side===dn&&z.forceSinglePass===!1?(z.side=Gt,z.needsUpdate=!0,M.renderBufferDirect(W,I,X,z,E,se),z.side=ei,z.needsUpdate=!0,M.renderBufferDirect(W,I,X,z,E,se),z.side=dn):M.renderBufferDirect(W,I,X,z,E,se),E.onAfterRender(M,I,W,X,z,se)}function Ts(E,I,W){I.isScene!==!0&&(I=ft);const X=ye.get(E),z=f.state.lights,se=f.state.shadowsArray,xe=z.state.version,be=_e.getParameters(E,z.state,se,I,W),Se=_e.getProgramCacheKey(be);let Ue=X.programs;X.environment=E.isMeshStandardMaterial?I.environment:null,X.fog=I.fog,X.envMap=(E.isMeshStandardMaterial?U:y).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,Ue===void 0&&(E.addEventListener("dispose",Ce),Ue=new Map,X.programs=Ue);let Oe=Ue.get(Se);if(Oe!==void 0){if(X.currentProgram===Oe&&X.lightsStateVersion===xe)return Jo(E,be),Oe}else be.uniforms=_e.getUniforms(E),E.onBeforeCompile(be,M),Oe=_e.acquireProgram(be,Se),Ue.set(Se,Oe),X.uniforms=be.uniforms;const Pe=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ne.uniform),Jo(E,be),X.needsLights=Xh(E),X.lightsStateVersion=xe,X.needsLights&&(Pe.ambientLightColor.value=z.state.ambient,Pe.lightProbe.value=z.state.probe,Pe.directionalLights.value=z.state.directional,Pe.directionalLightShadows.value=z.state.directionalShadow,Pe.spotLights.value=z.state.spot,Pe.spotLightShadows.value=z.state.spotShadow,Pe.rectAreaLights.value=z.state.rectArea,Pe.ltc_1.value=z.state.rectAreaLTC1,Pe.ltc_2.value=z.state.rectAreaLTC2,Pe.pointLights.value=z.state.point,Pe.pointLightShadows.value=z.state.pointShadow,Pe.hemisphereLights.value=z.state.hemi,Pe.directionalShadowMap.value=z.state.directionalShadowMap,Pe.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pe.spotShadowMap.value=z.state.spotShadowMap,Pe.spotLightMatrix.value=z.state.spotLightMatrix,Pe.spotLightMap.value=z.state.spotLightMap,Pe.pointShadowMap.value=z.state.pointShadowMap,Pe.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Oe,X.uniformsList=null,Oe}function Zo(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=mr.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Jo(E,I){const W=ye.get(E);W.outputColorSpace=I.outputColorSpace,W.batching=I.batching,W.batchingColor=I.batchingColor,W.instancing=I.instancing,W.instancingColor=I.instancingColor,W.instancingMorph=I.instancingMorph,W.skinning=I.skinning,W.morphTargets=I.morphTargets,W.morphNormals=I.morphNormals,W.morphColors=I.morphColors,W.morphTargetsCount=I.morphTargetsCount,W.numClippingPlanes=I.numClippingPlanes,W.numIntersection=I.numClipIntersection,W.vertexAlphas=I.vertexAlphas,W.vertexTangents=I.vertexTangents,W.toneMapping=I.toneMapping}function Gh(E,I,W,X,z){I.isScene!==!0&&(I=ft),T.resetTextureUnits();const se=I.fog,xe=X.isMeshStandardMaterial?I.environment:null,be=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qi,Se=(X.isMeshStandardMaterial?U:y).get(X.envMap||xe),Ue=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!W.morphAttributes.position,et=!!W.morphAttributes.normal,it=!!W.morphAttributes.color;let wt=Kn;X.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(wt=M.toneMapping);const yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,tt=yt!==void 0?yt.length:0,Fe=ye.get(X),kt=f.state.lights;if(ie===!0&&(ve===!0||E!==S)){const Ut=E===S&&X.id===v;ne.setState(X,E,Ut)}let st=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==kt.state.version||Fe.outputColorSpace!==be||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Se||X.fog===!0&&Fe.fog!==se||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ne.numPlanes||Fe.numIntersection!==ne.numIntersection)||Fe.vertexAlphas!==Ue||Fe.vertexTangents!==Oe||Fe.morphTargets!==Pe||Fe.morphNormals!==et||Fe.morphColors!==it||Fe.toneMapping!==wt||Fe.morphTargetsCount!==tt)&&(st=!0):(st=!0,Fe.__version=X.version);let on=Fe.currentProgram;st===!0&&(on=Ts(X,I,z));let Mi=!1,Kt=!1,ss=!1;const xt=on.getUniforms(),en=Fe.uniforms;if(we.useProgram(on.program)&&(Mi=!0,Kt=!0,ss=!0),X.id!==v&&(v=X.id,Kt=!0),Mi||S!==E){we.buffers.depth.getReversed()?(de.copy(E.projectionMatrix),Bd(de),Hd(de),xt.setValue(F,"projectionMatrix",de)):xt.setValue(F,"projectionMatrix",E.projectionMatrix),xt.setValue(F,"viewMatrix",E.matrixWorldInverse);const $t=xt.map.cameraPosition;$t!==void 0&&$t.setValue(F,Ie.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xt.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Kt=!0,ss=!0)}if(z.isSkinnedMesh){xt.setOptional(F,z,"bindMatrix"),xt.setOptional(F,z,"bindMatrixInverse");const Ut=z.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),xt.setValue(F,"boneTexture",Ut.boneTexture,T))}z.isBatchedMesh&&(xt.setOptional(F,z,"batchingTexture"),xt.setValue(F,"batchingTexture",z._matricesTexture,T),xt.setOptional(F,z,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",z._indirectTexture,T),xt.setOptional(F,z,"batchingColorTexture"),z._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",z._colorsTexture,T));const tn=W.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Ae.update(z,W,on),(Kt||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,xt.setValue(F,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(en.envMap.value=Se,en.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&I.environment!==null&&(en.envMapIntensity.value=I.environmentIntensity),Kt&&(xt.setValue(F,"toneMappingExposure",M.toneMappingExposure),Fe.needsLights&&Wh(en,ss),se&&X.fog===!0&&re.refreshFogUniforms(en,se),re.refreshMaterialUniforms(en,X,H,B,f.state.transmissionRenderTarget[E.id]),mr.upload(F,Zo(Fe),en,T)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(mr.upload(F,Zo(Fe),en,T),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xt.setValue(F,"center",z.center),xt.setValue(F,"modelViewMatrix",z.modelViewMatrix),xt.setValue(F,"normalMatrix",z.normalMatrix),xt.setValue(F,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ut=X.uniformsGroups;for(let $t=0,Fr=Ut.length;$t<Fr;$t++){const ni=Ut[$t];k.update(ni,on),k.bind(ni,on)}}return on}function Wh(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function Xh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,I,W){ye.get(E.texture).__webglTexture=I,ye.get(E.depthTexture).__webglTexture=W;const X=ye.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,I){const W=ye.get(E);W.__webglFramebuffer=I,W.__useDefaultFramebuffer=I===void 0};const $h=F.createFramebuffer();this.setRenderTarget=function(E,I=0,W=0){A=E,L=I,b=W;let X=!0,z=null,se=!1,xe=!1;if(E){const Se=ye.get(E);if(Se.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(F.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Se.__hasExternalTextures)T.rebindTextures(E,ye.get(E.texture).__webglTexture,ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Pe=E.depthTexture;if(Se.__boundDepthTexture!==Pe){if(Pe!==null&&ye.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(xe=!0);const Oe=ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Oe[I])?z=Oe[I][W]:z=Oe[I],se=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?z=ye.get(E).__webglMultisampledFramebuffer:Array.isArray(Oe)?z=Oe[W]:z=Oe,C.copy(E.viewport),O.copy(E.scissor),N=E.scissorTest}else C.copy(Me).multiplyScalar(H).floor(),O.copy(De).multiplyScalar(H).floor(),N=Be;if(W!==0&&(z=$h),we.bindFramebuffer(F.FRAMEBUFFER,z)&&X&&we.drawBuffers(E,z),we.viewport(C),we.scissor(O),we.setScissorTest(N),se){const Se=ye.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+I,Se.__webglTexture,W)}else if(xe){const Se=ye.get(E.texture),Ue=I;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.__webglTexture,W,Ue)}else if(E!==null&&W!==0){const Se=ye.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(E,I,W,X,z,se,xe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be){we.bindFramebuffer(F.FRAMEBUFFER,be);try{const Se=E.texture,Ue=Se.format,Oe=Se.type;if(!He.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-X&&W>=0&&W<=E.height-z&&F.readPixels(I,W,X,z,ke.convert(Ue),ke.convert(Oe),se)}finally{const Se=A!==null?ye.get(A).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(E,I,W,X,z,se,xe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be){const Se=E.texture,Ue=Se.format,Oe=Se.type;if(!He.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=E.width-X&&W>=0&&W<=E.height-z){we.bindFramebuffer(F.FRAMEBUFFER,be);const Pe=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Pe),F.bufferData(F.PIXEL_PACK_BUFFER,se.byteLength,F.STREAM_READ),F.readPixels(I,W,X,z,ke.convert(Ue),ke.convert(Oe),0);const et=A!==null?ye.get(A).__webglFramebuffer:null;we.bindFramebuffer(F.FRAMEBUFFER,et);const it=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Od(F,it,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Pe),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,se),F.deleteBuffer(Pe),F.deleteSync(it),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,I=null,W=0){E.isTexture!==!0&&(Hi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(E.image.width*X),se=Math.floor(E.image.height*X),xe=I!==null?I.x:0,be=I!==null?I.y:0;T.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,xe,be,z,se),we.unbindTexture()};const qh=F.createFramebuffer(),Yh=F.createFramebuffer();this.copyTextureToTexture=function(E,I,W=null,X=null,z=0,se=null){E.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],I=arguments[2],se=arguments[3]||0,W=null),se===null&&(z!==0?(Hi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=z,z=0):se=0);let xe,be,Se,Ue,Oe,Pe,et,it,wt;const yt=E.isCompressedTexture?E.mipmaps[se]:E.image;if(W!==null)xe=W.max.x-W.min.x,be=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,Oe=W.min.y,Pe=W.isBox3?W.min.z:0;else{const tn=Math.pow(2,-z);xe=Math.floor(yt.width*tn),be=Math.floor(yt.height*tn),E.isDataArrayTexture?Se=yt.depth:E.isData3DTexture?Se=Math.floor(yt.depth*tn):Se=1,Ue=0,Oe=0,Pe=0}X!==null?(et=X.x,it=X.y,wt=X.z):(et=0,it=0,wt=0);const tt=ke.convert(I.format),Fe=ke.convert(I.type);let kt;I.isData3DTexture?(T.setTexture3D(I,0),kt=F.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(T.setTexture2DArray(I,0),kt=F.TEXTURE_2D_ARRAY):(T.setTexture2D(I,0),kt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,I.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,I.unpackAlignment);const st=F.getParameter(F.UNPACK_ROW_LENGTH),on=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Mi=F.getParameter(F.UNPACK_SKIP_PIXELS),Kt=F.getParameter(F.UNPACK_SKIP_ROWS),ss=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,yt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,yt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ue),F.pixelStorei(F.UNPACK_SKIP_ROWS,Oe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Pe);const xt=E.isDataArrayTexture||E.isData3DTexture,en=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const tn=ye.get(E),Ut=ye.get(I),$t=ye.get(tn.__renderTarget),Fr=ye.get(Ut.__renderTarget);we.bindFramebuffer(F.READ_FRAMEBUFFER,$t.__webglFramebuffer),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let ni=0;ni<Se;ni++)xt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(E).__webglTexture,z,Pe+ni),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.get(I).__webglTexture,se,wt+ni)),F.blitFramebuffer(Ue,Oe,xe,be,et,it,xe,be,F.DEPTH_BUFFER_BIT,F.NEAREST);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(z!==0||E.isRenderTargetTexture||ye.has(E)){const tn=ye.get(E),Ut=ye.get(I);we.bindFramebuffer(F.READ_FRAMEBUFFER,qh),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yh);for(let $t=0;$t<Se;$t++)xt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tn.__webglTexture,z,Pe+$t):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tn.__webglTexture,z),en?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.__webglTexture,se,wt+$t):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ut.__webglTexture,se),z!==0?F.blitFramebuffer(Ue,Oe,xe,be,et,it,xe,be,F.COLOR_BUFFER_BIT,F.NEAREST):en?F.copyTexSubImage3D(kt,se,et,it,wt+$t,Ue,Oe,xe,be):F.copyTexSubImage2D(kt,se,et,it,Ue,Oe,xe,be);we.bindFramebuffer(F.READ_FRAMEBUFFER,null),we.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else en?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(kt,se,et,it,wt,xe,be,Se,tt,Fe,yt.data):I.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,se,et,it,wt,xe,be,Se,tt,yt.data):F.texSubImage3D(kt,se,et,it,wt,xe,be,Se,tt,Fe,yt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,se,et,it,xe,be,tt,Fe,yt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,se,et,it,yt.width,yt.height,tt,yt.data):F.texSubImage2D(F.TEXTURE_2D,se,et,it,xe,be,tt,Fe,yt);F.pixelStorei(F.UNPACK_ROW_LENGTH,st),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,on),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Mi),F.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ss),se===0&&I.generateMipmaps&&F.generateMipmap(kt),we.unbindTexture()},this.copyTextureToTexture3D=function(E,I,W=null,X=null,z=0){return E.isTexture!==!0&&(Hi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],I=arguments[3],z=arguments[4]||0),Hi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,I,W,X,z)},this.initRenderTarget=function(E){ye.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),we.unbindTexture()},this.resetState=function(){L=0,b=0,A=null,we.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const ga=Math.PI/180,Rg=new x(1,0,0),Eg=new x(0,1,0),Tg=new x(0,0,1);function wh(i,e,t){const n=new Tt().setFromAxisAngle(Eg,e*ga),s=new Tt().setFromAxisAngle(Tg,-t*ga),r=new Tt().setFromAxisAngle(Rg,(i-90)*ga);return n.multiply(s).multiply(r).normalize()}function Vn(i,e,t){return Math.max(e,Math.min(t,i))}function te(i,e,t){return i+(e-i)*t}function Ag(i){return Math.abs(i)<=14?"朝天（正中）":i<-14?"朝内偏（旋前）":"朝外偏（旋后）"}function ce(i){const e={pelvisTilt:0,pelvisTurn:0,pelvisSide:0,spineFlex:0,spineTurn:0,neckFlex:0,neckTurn:0,shoulderFlexR:0,shoulderAbductR:0,shoulderTwistR:0,elbowFlexR:12,forearmTwistR:0,wristFlexR:0,shoulderFlexL:0,shoulderAbductL:0,shoulderTwistL:0,elbowFlexL:12,forearmTwistL:0,wristFlexL:0,hipFlexR:0,hipAbductR:0,hipTwistR:0,kneeFlexR:0,tibiaTwistR:0,ankleFlexR:0,hipFlexL:0,hipAbductL:0,hipTwistL:0,kneeFlexL:0,tibiaTwistL:0,ankleFlexL:0};return i?{...e,...i}:e}function Lg(i,e){const t=Vn(i.straighten??74,0,100),n=Vn(i.thumbDeg??0,-90,90),s=Vn(i.bendResist??20,0,100),r=Vn(i.hipPush??68,0,100),a=Vn(i.tightness??82,0,100),o=e.has("hip_wedge"),l=e.has("leg_chest"),c=te(88,-10,t/100),h=Vn(1-(t-15)/80,.06,1),d=s/100*34*h,u=Vn(c+d,-12,118),p=o?r/100*14:-14,g=l?te(6,0,a/100):te(18,8,a/100),_=n/90*(o&&l?4:18);return ce({pelvisTilt:0,pelvisSide:_,spineFlex:g,neckFlex:12,shoulderFlexR:Vn(92+p*.5,76,106),shoulderAbductR:-8,shoulderTwistR:n/90*10,elbowFlexR:u,forearmTwistR:n,wristFlexR:t>50?te(0,-14,(t-50)/50):0,shoulderFlexL:32,shoulderAbductL:26,shoulderTwistL:-18,elbowFlexL:82,forearmTwistL:-25,hipFlexR:54,hipAbductR:-14,hipTwistR:-8,kneeFlexR:78,ankleFlexR:8,hipFlexL:58,hipAbductL:16,hipTwistL:8,kneeFlexL:84,ankleFlexL:8})}const ot=Math.PI/180;function Xn(i,e,t){return Math.max(e,Math.min(t,i))}const Vo={front:16447474,chestMarker:16343874,back:3882828,spineRidge:6583435,faceFront:16644853,leftUpper:16052200,leftLower:15130580,rightUpper:16343874,rightLower:16745574,kneecapAccent:16343874,kneecapRightAccent:16777215,palmPad:2764602,soleDark:1777705,joint:1975344,thumbAccent:16776171,rotStripe:1975344,heelDark:1777705,subtleSeam:13358561,outlineColor:1315355,activeEmissive:16739125},Rh={front:3718648,chestMarker:14742270,back:1976635,spineRidge:4674921,faceFront:14412542,leftUpper:3885145,leftLower:5399159,rightUpper:959977,rightLower:3718648,kneecapAccent:8246268,kneecapRightAccent:14742270,palmPad:988970,soleDark:725536,joint:1120295,thumbAccent:15792639,rotStripe:988970,heelDark:725536,subtleSeam:9741240,outlineColor:462879,activeEmissive:3718648};function Cg(i){const t=(Xn(i,45,125)-75)/50;return{lenScale:1+t*.09,girthScale:1+t*.34}}function Eh(i,e,t){const n=Xn(i,150,205),s=Xn(e,45,125),r=Xn(t,150,215),a=Xn(n/175,.84,1.18),o=s/Math.pow(n/100,2),l=Xn(.76+(o-18.5)*.032,.76,1.38),c=Xn(r/n,.88,1.14);return{lenScale:a,girthScale:l,armLenScale:c}}function Je(i){const{lenScale:e,girthScale:t}=Cg(i);return{kg:i,lenScale:e,girthScale:t,chestHalfDepth:.14*t*e,chestHalfWidth:.216*t*e,pelvisHalfDepth:.127*t*e,pelvisHalfWidth:.186*t*e,thighRadius:.102*t*e,shinRadius:.076*t*e,upperArmRadius:.07*t*e,forearmRadius:.06*t*e,headRadius:.105*(.68+.32*t)*e,upperArmLen:.285*e,forearmLen:.26*e,thighLen:.415*e,shinLen:.395*e}}function mn(i){const{lenScale:e,girthScale:t,armLenScale:n}=Eh(i.heightCm,i.weightKg,i.wingspanCm);return{kg:i.weightKg,lenScale:e,girthScale:t,chestHalfDepth:.14*t*e,chestHalfWidth:.216*t*e,pelvisHalfDepth:.127*t*e,pelvisHalfWidth:.186*t*e,thighRadius:.102*t*e,shinRadius:.076*t*e,upperArmRadius:.07*t*e,forearmRadius:.06*t*e,headRadius:.105*(.68+.32*t)*e,upperArmLen:.285*e*n,forearmLen:.26*e*n,thighLen:.415*e,shinLen:.395*e}}function lt(i,e=.78,t=.03){return new vn({color:i,roughness:e,metalness:t,emissive:0,emissiveIntensity:0,transparent:!1,opacity:1})}function Pg(i,e=.0046){return new kn({uniforms:{uColor:{value:new Ve(i)},uOutlineWidth:{value:e}},vertexShader:`
      uniform float uOutlineWidth;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalMatrix * normal;
        float nLen = length(n);
        vec3 mvNormal = nLen > 1e-5 ? (n / nLen) : vec3(0.0, 0.0, 1.0);
        mvPosition.xyz += mvNormal * uOutlineWidth;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      void main() {
        gl_FragColor = vec4(uColor, 1.0);
      }
    `,side:Gt,depthWrite:!0,transparent:!1})}function Jt(i,e){const t=new Re(i.geometry,e);return t.castShadow=!1,t.receiveShadow=!1,t.frustumCulled=!1,i.add(t),t}function gr(i,e,t,n=0,s=Math.PI*2,r=26){const a=i.map(([l,c])=>new he(Math.max(8e-4,c),l)),o=new Tr(a,r,n,s);return o.scale(e,1,t),o.computeVertexNormals(),o}function _o(i,e,t,n,s,r=0,a=Math.PI*2,o=26){const l=gr(i,e,t,r,a,o),c=new Re(l,n);return c.castShadow=!0,c.receiveShadow=!0,s&&a>=Math.PI*1.99&&Jt(c,s),c}function xa(i,e,t,n,s,r,a=22){const o=new Ye,l=new Re(gr(i,e,t,-Math.PI/2,Math.PI,a),n);l.castShadow=!0,l.receiveShadow=!0;const c=new Re(gr(i,e,t,Math.PI/2,Math.PI,a),s);c.castShadow=!0,c.receiveShadow=!0;const h=new Re(gr(i,e,t,0,Math.PI*2,a*2),r);return h.castShadow=!1,h.receiveShadow=!1,o.add(l,c,h),o}function qt(i,e,t){const n=new Re(new Pn(i,22,16),e);return n.castShadow=!0,n.receiveShadow=!0,t&&Jt(n,t),n}function sr(i,e,t,n,s,r,a,o,l,c,h){const d=-e,u=-i+t,p=d-u,g=[[u,.002],[u+.005,a*.92],[u+.02,a],[d-p*(1-r*.5),(s+a)*.54],[d-p*r,s],[d-p*(r*.45),(n+s)*.54],[d-.02,n],[d-.005,n*.92],[d,.002]];return _o(g,o,l,c,h,0,Math.PI*2,24)}function ac(i){const e=t=>({x:t.x,y:t.y,z:t.z});return{pelvis:e(i.pelvis),chest:e(i.chest),neck:e(i.neck),head:e(i.head),shoulderR:e(i.shoulderR),elbowR:e(i.elbowR),wristR:e(i.wristR),thumbTipR:e(i.thumbTipR),shoulderL:e(i.shoulderL),elbowL:e(i.elbowL),wristL:e(i.wristL),hipR:e(i.hipR),kneeR:e(i.kneeR),ankleR:e(i.ankleR),heelR:e(i.heelR),toeR:e(i.toeR),hipL:e(i.hipL),kneeL:e(i.kneeL),ankleL:e(i.ankleL)}}class Sr{constructor(e=Vo){G(this,"root",new Ye);G(this,"anchors");G(this,"joints");G(this,"groundMarkers",[]);G(this,"tmpVec",new x);G(this,"palette");G(this,"limbMaterials");G(this,"girthGroupsXZ",[]);G(this,"upperArmVisGroups",[]);G(this,"forearmVisGroups",[]);G(this,"jointBalls",[]);G(this,"currentKg",75);G(this,"profileKey","");G(this,"envelope",Je(75));G(this,"lastActiveSig","");this.palette=e;const t=Pg(e.outlineColor,.0046),n=lt(e.front,.76,.02),s=lt(e.chestMarker,.7,.04),r=lt(e.back,.82,.03),a=lt(e.spineRidge,.72,.05),o=lt(e.joint,.68,.08),l=lt(e.subtleSeam,.8,.02),c=lt(e.faceFront??e.front,.74,.02),h=lt(e.back,.82,.03),d=lt(e.joint,.68,.08),u=lt(e.rightUpper,.76,.03),p=lt(e.rightLower,.74,.03),g=lt(e.joint,.66,.08),_=lt(e.leftUpper,.76,.03),m=lt(e.leftLower,.74,.03),f=lt(e.joint,.66,.08),w=lt(e.rightUpper,.76,.03),R=lt(e.rightLower,.74,.03),M=lt(e.joint,.66,.08),P=lt(e.kneecapRightAccent,.62,.04),L=lt(e.leftUpper,.76,.03),b=lt(e.leftLower,.74,.03),A=lt(e.joint,.66,.08),v=lt(e.kneecapAccent,.62,.04),S=lt(e.palmPad,.86,.02),C=lt(e.thumbAccent,.6,.03),O=lt(e.rotStripe,.62,.06),N=lt(e.heelDark,.82,.03),V=lt(e.soleDark,.88,.02);this.limbMaterials={torso:[n,s,r,a,o],head:[c,h,d],armR:[u,p,g],armL:[_,m,f],legR:[w,R,M,P],legL:[L,b,A,v]};const q=new Ye;this.root.add(q);const D=new Ye,B=[[-.095,.01],[-.08,.138],[-.022,.174],[.048,.168],[.098,.146],[.108,.01]];D.add(xa(B,1.08,.74,n,r,t)),q.add(D),this.girthGroupsXZ.push(D);for(const Y of[-1,1]){const j=qt(.074,o);j.position.set(Y*.112,-.028,0),D.add(j),this.jointBalls.push(j)}const H=new Ye;H.position.set(0,.088,0),q.add(H);const ee=new Ye;H.add(ee),this.girthGroupsXZ.push(ee);const pe=new Re(new In(.136,.136,.064,26).scale(1.06,1,.72),o);pe.position.set(0,.008,0),pe.castShadow=!0,pe.receiveShadow=!0,ee.add(pe);const Me=[[.028,.01],[.04,.142],[.125,.15],[.22,.178],[.318,.202],[.386,.186],[.418,.12],[.428,.01]];ee.add(xa(Me,1.08,.7,n,r,t,24));for(const Y of[-1,1]){const j=qt(.078,n);j.scale.set(1.22,.72,.34),j.position.set(Y*.082,.314,.095),ee.add(j)}const De=new Re(new Mt(.168,.142,.022),s);De.position.set(0,.292,.134),De.castShadow=!0,Jt(De,t),ee.add(De);const Be=new Re(new Zn(.01,.13,4,8),l);Be.position.set(0,.286,.146),ee.add(Be);const J=new Re(new Mt(.118,.036,.016),s);J.position.set(0,.142,.114),ee.add(J);for(let Y=0;Y<4;Y++){const j=new Re(new Mt(.038,.056,.026),a);j.position.set(0,.11+Y*.078,-.128),j.castShadow=!0,ee.add(j)}const ie=new Ye;ie.position.set(0,.424,0),H.add(ie);const ve=qt(.066,d);ie.add(ve),this.jointBalls.push(ve);const de=new Ye;de.add(_o([[.004,.066],[.055,.06],[.104,.062]],1,1.02,c,t)),de.add(_o([[.004,.067],[.055,.061],[.104,.063]],1,1.03,h,void 0,Math.PI/2,Math.PI,18)),ie.add(de),this.girthGroupsXZ.push(de);const Te=new Ye;Te.position.set(0,.168,.012),ie.add(Te);const Ie=[[-.102,.004],[-.086,.058],[-.036,.086],[.026,.096],[.086,.092],[.122,.064],[.136,.004]];Te.add(xa(Ie,.96,1.12,c,h,t,24));const Ge=new Re(new Zn(.013,.044,6,12),c);Ge.position.set(0,.004,.105),Ge.rotation.x=-.3,Ge.castShadow=!0;const ft=qt(.018,c);ft.scale.set(.95,.8,1.28),ft.position.set(0,-.016,.126);const je=qt(.036,c);je.scale.set(1.18,.82,.96),je.position.set(0,-.08,.048);const gt=new Re(new Mt(.118,.024,.022),s);gt.position.set(0,.03,.094),Te.add(Ge,ft,je,gt);const F=qt(.025,_);F.scale.set(.46,1.18,.78),F.position.set(.092,.002,-.006);const It=qt(.025,u);It.scale.set(.46,1.18,.78),It.position.set(-.092,.002,-.006),Te.add(F,It);const Ze=Y=>{const j=Y==="L"?1:-1,Z=Y==="L"?_:u,_e=Y==="L"?m:p,re=Y==="L"?f:g,ue=new Ye;ue.position.set(j*.236,.346,0),H.add(ue);const We=qt(.07,re,t);ue.add(We),this.jointBalls.push(We);const ne=new Ye,me=qt(.074,Z,t);me.scale.set(.95,1.12,.94),me.position.set(j*.01,-.044,0),ne.add(me),ne.add(sr(.285,.01,.01,.066,.072,.44,.056,.96,1.06,Z,t)),ue.add(ne),this.upperArmVisGroups.push(ne);const Ee=new Ye;Ee.position.set(0,-.285,0),ue.add(Ee);const Ae=qt(.056,re,t);Ee.add(Ae),this.jointBalls.push(Ae);const ge=new Ye;Ee.add(ge);const ze=new Ye;ze.add(sr(.26,.008,.008,.055,.061,.32,.046,.96,1.06,_e,t));const ke=new Re(new Mt(.024,.21,.02),Y==="R"?O:l);ke.position.set(0,-.13,.055),ke.castShadow=!0,ze.add(ke),ge.add(ze),this.forearmVisGroups.push(ze);const Ne=new Ye;Ne.position.set(0,-.26,0),ge.add(Ne);const k=qt(.041,re,t);Ne.add(k),this.jointBalls.push(k);const ae=new Re(new Mt(.024,.088,.082),_e);ae.position.set(0,-.052,0),ae.castShadow=!0,ae.receiveShadow=!0,Jt(ae,t),Ne.add(ae);const $=new Re(new Mt(.007,.074,.068),S);$.position.set(-j*.013,-.052,0),Ne.add($);const Q=new Re(new Mt(.02,.058,.078),_e);Q.position.set(-j*.007,-.118,-.002),Q.rotation.z=j*.2,Q.castShadow=!0,Jt(Q,t),Ne.add(Q);const le=new Ye;le.position.set(-j*.008,-.022,.044),le.rotation.x=.92;const oe=new Re(new Zn(.015,.036,8,12),Y==="R"?O:_e);oe.position.set(0,-.024,.022),oe.rotation.x=.42,oe.castShadow=!0,Jt(oe,t);const Ce=new Re(new Pn(.019,16,12),C);return Ce.position.set(0,-.048,.048),Ce.castShadow=!0,Jt(Ce,t),le.add(oe,Ce),Ne.add(le),{shoulder:ue,elbow:Ee,forearmTwist:ge,wrist:Ne,thumbTipR:Ce}},He=Ze("R"),we=Ze("L"),at=Y=>{const j=Y==="L"?1:-1,Z=Y==="L"?L:w,_e=Y==="L"?b:R,re=Y==="L"?A:M,ue=Y==="L"?v:P,We=new Ye;We.position.set(j*.112,-.028,0),q.add(We);const ne=new Ye;ne.add(sr(.415,.012,.012,.098,.104,.36,.074,.96,1.07,Z,t)),We.add(ne),this.girthGroupsXZ.push(ne);const me=new Ye;me.position.set(0,-.415,0),We.add(me);const Ee=qt(.07,re,t);me.add(Ee),this.jointBalls.push(Ee);const Ae=new Re(new Pn(.044,16,12),ue);Ae.scale.set(.92,1.06,.44),Ae.position.set(0,-.008,.068),Ae.castShadow=!0,Jt(Ae,t),me.add(Ae);const ge=new Ye;me.add(ge);const ze=new Ye;ze.add(sr(.395,.01,.01,.07,.078,.28,.052,.94,1.08,_e,t));const ke=qt(.065,_e,t);if(ke.scale.set(.88,1.62,.98),ke.position.set(0,-.132,-.026),ze.add(ke),Y==="R"){const St=new Re(new Mt(.026,.285,.022),O);St.position.set(0,-.2,.062),St.castShadow=!0,ze.add(St)}ge.add(ze),this.girthGroupsXZ.push(ze);const Ne=new Ye;Ne.position.set(0,-.395,0),ge.add(Ne);const k=qt(.048,re,t);Ne.add(k),this.jointBalls.push(k);const ae=new Re(new Mt(.078,.018,.254),V);ae.position.set(0,-.059,.056),ae.castShadow=!0,ae.receiveShadow=!0,Jt(ae,t),Ne.add(ae);const $=new Re(new Pn(.044,18,14),N);$.scale.set(.92,.86,1.24),$.position.set(0,-.032,-.054),$.castShadow=!0,Jt($,t),Ne.add($);const Q=new vt;Q.position.set(0,-.032,-.095),Ne.add(Q);const le=new Re(new Mt(.072,.038,.175),_e);le.position.set(0,-.034,.052),le.rotation.x=.12,le.castShadow=!0,le.receiveShadow=!0,Jt(le,t),Ne.add(le);const oe=new Re(new Pn(.042,18,12),_e);oe.scale.set(1.02,.56,1.28),oe.position.set(0,-.042,.138),oe.castShadow=!0,Jt(oe,t);const Ce=new Re(new Mt(.074,.03,.048),C);Ce.position.set(0,-.042,.174),Ce.castShadow=!0,Jt(Ce,t),Ne.add(oe,Ce);const mt=new vt;return mt.position.set(0,-.036,.196),Ne.add(mt),{hip:We,knee:me,tibiaTwist:ge,ankle:Ne,heelMark:Q,toeMark:mt}},ye=at("R"),T=at("L"),y=(Y,j,Z,_e,re)=>{const ue=new vt;return ue.name=`anchor_${j}`,ue.position.set(Z,_e,re),Y.add(ue),ue};this.anchors={leftRibs:y(ee,"leftRibs",.185,.185,.015),rightRibs:y(ee,"rightRibs",-.185,.185,.015),lowerBackCenter:y(ee,"lowerBackCenter",0,.065,-.142),neckLeft:y(de,"neckLeft",.068,.055,.005),neckRight:y(de,"neckRight",-.068,.055,.005),hipLeft:y(D,"hipLeft",.185,.015,0),hipRight:y(D,"hipRight",-.185,.015,0),leftKneePit:y(T.knee,"leftKneePit",0,-.015,-.078),rightKneePit:y(ye.knee,"rightKneePit",0,-.015,-.078),leftWrist:y(we.wrist,"leftWrist",0,-.01,0),rightWrist:y(He.wrist,"rightWrist",0,-.01,0)},this.joints={pelvis:q,spine:H,neck:ie,head:Te,shoulderR:He.shoulder,elbowR:He.elbow,forearmTwistR:He.forearmTwist,wristR:He.wrist,thumbTipR:He.thumbTipR,shoulderL:we.shoulder,elbowL:we.elbow,forearmTwistL:we.forearmTwist,wristL:we.wrist,hipR:ye.hip,kneeR:ye.knee,tibiaTwistR:ye.tibiaTwist,ankleR:ye.ankle,heelMarkR:ye.heelMark,toeMarkR:ye.toeMark,hipL:T.hip,kneeL:T.knee,tibiaTwistL:T.tibiaTwist,ankleL:T.ankle};const U=(Y,j,Z,_e)=>{const re=new vt;re.position.set(j,Z,_e),Y.add(re),this.groundMarkers.push(re)};U(q,0,-.02,-.13),U(q,0,-.105,0),U(H,0,.3,-.145),U(H,0,.3,.145),U(Te,0,.02,-.112),U(Te,0,.02,.112),U(He.elbow,0,-.02,-.056),U(we.elbow,0,-.02,-.056),U(He.wrist,0,-.075,0),U(we.wrist,0,-.075,0),U(ye.knee,0,-.02,.072),U(T.knee,0,-.02,.072),U(ye.knee,0,-.14,-.088),U(T.knee,0,-.14,-.088),U(ye.ankle,0,-.068,-.056),U(ye.ankle,0,-.068,.172),U(T.ankle,0,-.068,-.056),U(T.ankle,0,-.068,.172)}setActiveLimbs(e,t=.55){const n=Xn(t,0,1),s=`${e.join(",")}|${n.toFixed(2)}`;if(s===this.lastActiveSig)return;this.lastActiveSig=s;const r=new Set(e),a=.16+n*.28,o=["torso","head","armR","armL","legR","legL"];for(const l of o){const c=r.has(l);for(const h of this.limbMaterials[l])c?(h.emissive.setHex(this.palette.activeEmissive),h.emissiveIntensity=a):(h.emissive.setHex(0),h.emissiveIntensity=0)}}getAnchorWorldPosition(e,t=new x,n=!0){return n&&this.root.updateMatrixWorld(!0),this.anchors[e].getWorldPosition(t)}getAllAnchorWorldPositions(){this.root.updateMatrixWorld(!0);const e={},t=Object.keys(this.anchors);for(const n of t)e[n]=this.anchors[n].getWorldPosition(new x);return e}getLimbMidpointWorld(e,t=new x){this.root.updateMatrixWorld(!0);const n=new x,s=new x;switch(e){case"torso":return this.joints.pelvis.getWorldPosition(n),this.joints.neck.getWorldPosition(s),t.copy(n).lerp(s,.55);case"head":return this.joints.head.getWorldPosition(t);case"armR":return this.joints.elbowR.getWorldPosition(n),this.joints.wristR.getWorldPosition(s),t.copy(n).lerp(s,.65);case"armL":return this.joints.elbowL.getWorldPosition(n),this.joints.wristL.getWorldPosition(s),t.copy(n).lerp(s,.65);case"legR":return this.joints.kneeR.getWorldPosition(n),this.joints.ankleR.getWorldPosition(s),t.copy(n).lerp(s,.5);case"legL":return this.joints.kneeL.getWorldPosition(n),this.joints.ankleL.getWorldPosition(s),t.copy(n).lerp(s,.5)}}setBodyWeight(e){const t=Math.max(45,Math.min(125,e));if(!this.profileKey&&Math.abs(t-this.currentKg)<.05)return;this.profileKey="",this.currentKg=t,this.envelope=Je(t);const{lenScale:n,girthScale:s}=this.envelope;this.root.scale.setScalar(n);for(const o of this.girthGroupsXZ)o.scale.set(s,1,s);for(const o of this.upperArmVisGroups)o.scale.set(s,1,s);for(const o of this.forearmVisGroups)o.scale.set(s,1,s);this.joints.elbowR.position.y=-.285,this.joints.elbowL.position.y=-.285,this.joints.wristR.position.y=-.26,this.joints.wristL.position.y=-.26;const r=.45+.55*s;this.joints.shoulderR.position.x=-.236*r,this.joints.shoulderL.position.x=.236*r,this.joints.hipR.position.x=-.112*r,this.joints.hipL.position.x=.112*r;const a=.78+.22*s;for(const o of this.jointBalls)o.scale.setScalar(a);this.root.updateMatrixWorld(!0)}setBodyProfile(e){const t=`${Math.round(e.heightCm)}_${Math.round(e.weightKg)}_${Math.round(e.wingspanCm)}`;if(this.profileKey===t)return;this.profileKey=t,this.currentKg=-1;const{lenScale:n,girthScale:s,armLenScale:r}=Eh(e.heightCm,e.weightKg,e.wingspanCm);this.envelope=mn(e),this.root.scale.setScalar(n);for(const l of this.girthGroupsXZ)l.scale.set(s,1,s);for(const l of this.upperArmVisGroups)l.scale.set(s,r,s);for(const l of this.forearmVisGroups)l.scale.set(s,r,s);this.joints.elbowR.position.y=-.285*r,this.joints.elbowL.position.y=-.285*r,this.joints.wristR.position.y=-.26*r,this.joints.wristL.position.y=-.26*r;const a=.45+.55*s;this.joints.shoulderR.position.x=-.236*a,this.joints.shoulderL.position.x=.236*a,this.joints.hipR.position.x=-.112*a,this.joints.hipL.position.x=.112*a;const o=.78+.22*s;for(const l of this.jointBalls)l.scale.setScalar(o);this.root.updateMatrixWorld(!0)}applyBlendedFrame(e){const t=1/this.envelope.lenScale;this.root.position.set(e.position.x,0,e.position.z),this.joints.pelvis.position.set(0,e.position.y*t,0);const n=(r,a)=>{const o=e.quaternions[r];a.quaternion.set(o[0],o[1],o[2],o[3])},s=this.joints;n("pelvis",s.pelvis),n("spine",s.spine),n("neck",s.neck),n("shoulderR",s.shoulderR),n("elbowR",s.elbowR),n("forearmTwistR",s.forearmTwistR),n("wristR",s.wristR),n("shoulderL",s.shoulderL),n("elbowL",s.elbowL),n("forearmTwistL",s.forearmTwistL),n("wristL",s.wristL),n("hipR",s.hipR),n("kneeR",s.kneeR),n("tibiaTwistR",s.tibiaTwistR),n("ankleR",s.ankleR),n("hipL",s.hipL),n("kneeL",s.kneeL),n("tibiaTwistL",s.tibiaTwistL),n("ankleL",s.ankleL),this.root.updateMatrixWorld(!0)}getEnvelope(){return this.envelope}getLimbChain(e){const t=this.envelope;switch(e){case"armR":return{parent:this.joints.spine,upper:this.joints.shoulderR,mid:this.joints.elbowR,end:this.joints.wristR,L1:t.upperArmLen,L2:t.forearmLen,isLeg:!1};case"armL":return{parent:this.joints.spine,upper:this.joints.shoulderL,mid:this.joints.elbowL,end:this.joints.wristL,L1:t.upperArmLen,L2:t.forearmLen,isLeg:!1};case"legR":return{parent:this.joints.pelvis,upper:this.joints.hipR,mid:this.joints.kneeR,end:this.joints.ankleR,L1:t.thighLen,L2:t.shinLen,isLeg:!0};case"legL":return{parent:this.joints.pelvis,upper:this.joints.hipL,mid:this.joints.kneeL,end:this.joints.ankleL,L1:t.thighLen,L2:t.shinLen,isLeg:!0}}}applyPose(e){this.applyPlacement({pose:e,offset:{x:0,y:0,z:0},groundMode:"mat"})}applyPlacement(e){const t=e.pose,n=this.joints,s=1/this.envelope.lenScale;if(this.root.position.set(e.offset.x,0,e.offset.z),n.pelvis.position.set(0,0,0),n.pelvis.quaternion.copy(wh(t.pelvisTilt,t.pelvisTurn,t.pelvisSide)),n.spine.rotation.set(t.spineFlex*ot,(t.spineTurn??0)*ot,0,"YXZ"),n.neck.rotation.set(t.neckFlex*ot,(t.neckTurn??0)*ot,0,"YXZ"),n.shoulderR.rotation.set(-t.shoulderFlexR*ot,t.shoulderTwistR*ot,t.shoulderAbductR*ot,"XZY"),n.elbowR.rotation.set(-t.elbowFlexR*ot,0,0),n.forearmTwistR.rotation.set(0,-t.forearmTwistR*ot,0),n.wristR.rotation.set(-t.wristFlexR*ot,0,0),n.shoulderL.rotation.set(-t.shoulderFlexL*ot,t.shoulderTwistL*ot,t.shoulderAbductL*ot,"XZY"),n.elbowL.rotation.set(-t.elbowFlexL*ot,0,0),n.forearmTwistL.rotation.set(0,t.forearmTwistL*ot,0),n.wristL.rotation.set(-t.wristFlexL*ot,0,0),n.hipR.rotation.set(-t.hipFlexR*ot,t.hipTwistR*ot,t.hipAbductR*ot,"XZY"),n.kneeR.rotation.set(t.kneeFlexR*ot,0,0),n.tibiaTwistR.rotation.set(0,-t.tibiaTwistR*ot,0),n.ankleR.rotation.set(t.ankleFlexR*ot,0,0),n.hipL.rotation.set(-t.hipFlexL*ot,t.hipTwistL*ot,t.hipAbductL*ot,"XZY"),n.kneeL.rotation.set(t.kneeFlexL*ot,0,0),n.tibiaTwistL.rotation.set(0,t.tibiaTwistL*ot,0),n.ankleL.rotation.set(t.ankleFlexL*ot,0,0),this.root.updateMatrixWorld(!0),e.groundMode==="mat"){const r=this.getMinGroundY();Number.isFinite(r)&&(n.pelvis.position.y=(.002-r+e.offset.y)*s),this.root.updateMatrixWorld(!0)}else e.groundMode==="pin_contact"?(n.pelvis.position.y=e.offset.y*s,this.root.updateMatrixWorld(!0)):(n.pelvis.position.y=e.offset.y*s,this.root.updateMatrixWorld(!0),this.clampToMat(.002))}translateWorld(e,t,n){this.root.position.x+=e,this.root.position.z+=n,this.joints.pelvis.position.y+=t/this.envelope.lenScale,this.root.updateMatrixWorld(!0)}getMinGroundY(){this.root.updateMatrixWorld(!0);let e=1/0;for(const t of this.groundMarkers)t.getWorldPosition(this.tmpVec),this.tmpVec.y<e&&(e=this.tmpVec.y);return e}clampToMat(e=.002){const t=this.getMinGroundY();Number.isFinite(t)&&t<e&&(this.joints.pelvis.position.y+=(e-t)/this.envelope.lenScale,this.root.updateMatrixWorld(!0))}getLandmarks(){this.root.updateMatrixWorld(!0);const e=g=>g.getWorldPosition(new x),t=g=>g.getWorldQuaternion(new Tt),n=e(this.joints.shoulderR),s=e(this.joints.elbowR),r=e(this.joints.wristR),a=e(this.joints.thumbTipR),o=e(this.joints.hipR),l=e(this.joints.kneeR),c=e(this.joints.ankleR),h=e(this.joints.heelMarkR),d=e(this.joints.toeMarkR),u=(g,_)=>{const m=g.clone().sub(_);return m.lengthSq()>1e-6?m.normalize():new x(0,1,0)},p=new x(0,.24,0).applyQuaternion(t(this.joints.spine)).multiplyScalar(this.envelope.lenScale);return{pelvis:e(this.joints.pelvis),chest:e(this.joints.spine).add(p),neck:e(this.joints.neck),head:e(this.joints.head),shoulderR:n,elbowR:s,wristR:r,thumbTipR:a,shoulderL:e(this.joints.shoulderL),elbowL:e(this.joints.elbowL),wristL:e(this.joints.wristL),hipR:o,kneeR:l,ankleR:c,heelR:h,toeR:d,hipL:e(this.joints.hipL),kneeL:e(this.joints.kneeL),ankleL:e(this.joints.ankleL),pelvisQuat:t(this.joints.pelvis),spineQuat:t(this.joints.spine),neckQuat:t(this.joints.neck),shoulderRQuat:t(this.joints.shoulderR),elbowRQuat:t(this.joints.elbowR),kneeRQuat:t(this.joints.kneeR),upperArmMidR:n.clone().lerp(s,.56),upperArmDirR:u(s,n),forearmDirR:u(r,s),thighDirR:u(l,o),shinDirR:u(c,l),thumbDirR:u(a,r)}}}const vo=Math.PI/180;function Vi(i,e,t){return Math.max(e,Math.min(t,i))}function Le(i,e,t,n,s={}){const r=Vi(s.weight??1,0,1),a=s.minFlexDeg??4,o=s.maxFlexDeg??142;i.root.updateMatrixWorld(!0);const l=i.getLimbChain(e);if(r<=.001){const Me=l.mid.getWorldPosition(new x),De=l.end.getWorldPosition(new x);return{midWorld:Me,endWorld:De,reachedError:De.distanceTo(t)}}const c=l.upper.getWorldPosition(new x),h=l.parent.getWorldQuaternion(new Tt),d=l.L1,u=l.L2,p=t.clone().sub(c),g=p.length(),_=g>1e-4?p.clone().multiplyScalar(1/g):new x(0,-1,0),m=Math.abs(d-u)+.03,f=(d+u)*.992,w=Vi(g,m,f),R=Vi((d*d+w*w-u*u)/(2*d*w),-1,1),M=Math.sqrt(Math.max(0,1-R*R)),P=Vi((d*d+u*u-w*w)/(2*d*u),-1,1),L=Vi(Math.PI-Math.acos(P),a*vo,o*vo),b=n.clone().sub(c),A=b.clone().addScaledVector(_,-b.dot(_));A.lengthSq()<1e-4&&(A.set(0,1,0).addScaledVector(_,-_.y),A.lengthSq()<1e-4&&A.set(1,0,0).addScaledVector(_,-_.x)),A.normalize();const v=c.clone().addScaledVector(_,d*R).addScaledVector(A,d*M),S=c.clone().addScaledVector(_,w),C=v.clone().sub(c).normalize(),O=S.clone().sub(v).normalize(),N=C.clone().negate();let V;l.isLeg?V=A.clone().addScaledVector(C,-A.dot(C)):(V=O.clone().addScaledVector(C,-O.dot(C)),V.lengthSq()<1e-4&&(V=A.clone().negate())),V.lengthSq()<1e-4&&V.set(0,0,1).addScaledVector(N,-N.z),V.normalize();const q=new x().crossVectors(N,V);q.lengthSq()<1e-4&&q.set(1,0,0),q.normalize(),V.crossVectors(q,N).normalize();const D=new Tt().setFromRotationMatrix(new ut().makeBasis(q,N,V)),B=h.clone().invert().multiply(D),H=new Tt().setFromEuler(new rn(l.isLeg?L:-L,0,0,"XYZ"));r>=.999?(l.upper.quaternion.copy(B),l.mid.quaternion.copy(H)):(l.upper.quaternion.slerp(B,r),l.mid.quaternion.slerp(H,r)),i.root.updateMatrixWorld(!0);const ee=l.mid.getWorldPosition(new x),pe=l.end.getWorldPosition(new x);return{midWorld:ee,endWorld:pe,reachedError:pe.distanceTo(t)}}function pt(i,e,t,n,s,r,a){const o=t.getAnchorWorldPosition(n,new x,!0);return r&&o.add(r),Le(i,e,o,s,a)}function Xe(i,e,t,n,s=142){Le(i,e,t,n,{maxFlexDeg:s})}function Fg(i,e,t,n,s){i.root.updateMatrixWorld(!0);const r=i.getLimbChain(e),a=r.upper.getWorldPosition(new x),o=r.parent.getWorldQuaternion(new Tt),l=t.clone().sub(a);if(l.lengthSq()<1e-6)return;l.normalize();const c=l.clone().negate(),h=s.clone().sub(a),d=h.clone().addScaledVector(l,-h.dot(l));d.lengthSq()<1e-6&&d.set(0,1,0),d.normalize();const u=new x().crossVectors(c,d).normalize();d.crossVectors(u,c).normalize();const p=new Tt().setFromRotationMatrix(new ut().makeBasis(u,c,d));r.upper.quaternion.copy(o.clone().invert().multiply(p));const g=Vi(n,0,145)*vo;r.mid.rotation.set(r.isLeg?g:-g,0,0),i.root.updateMatrixWorld(!0)}const xi={no_threat:"尚未形成威胁",forming:"控制成形，收掉余量即可完成",gap_escapable:"支点有缺口，对方可逃",over_limit:"超过组织耐受，现在就该拍、该放",silent_risk:"静默风险：还不怎么痛，结构已超限"},Dg={joint:{primary:"疼痛",secondary:"损伤"},choke:{primary:"血流受阻",secondary:"失神风险"},wrestling:{primary:"破衡程度",secondary:"摔倒把握"},pin:{primary:"压迫感",secondary:"锁困稳度"}};function K(i,e,t){return Math.max(e,Math.min(t,i))}const Th={tight:.44,average:.56,flexible:.68};function ws(i,e){let t=0;for(const n of i)e.has(n.id)&&(t+=n.weight);return K(t,0,100)}function Rs(i,e){const t=K(i,45,125),n=K(e,45,125),s=K(t/n,.36,2.78),r=Math.log2(s);return{ratio:s,logDiff:r,weightDriveMult:K(1+r*.44,.52,1.52),defResistMult:K(1-r*.52,.52,1.68),jointWeightFactor:K(.76+(1+r*.24)*.24,.72,1.3),jointDefResistMult:K(Math.pow(n/t,.75),.55,1.95),heavyMassBonus:K((t-75)/50*.35,-.2,.35)}}function kg(i){const{values:e,enabledFulcrums:t,fulcrums:n,grip:s,body:r}=i,a=K(e.straighten??62,0,100),o=K(e.thumbDeg??0,-90,90),l=K(e.bendResist??20,0,100),c=K(e.hipPush??54,0,100),h=K(e.tightness??78,0,100),d=Rs(r.attackerKg,r.defenderKg),u=ws(n,t),p=t.has("hip_wedge"),g=t.has("knees_pinch"),_=t.has("leg_chest"),m=K(h*.6+u*.4,0,100),f=Number(K(2.45*s.leverRatio*(.45+.55*(p?1:.35))*(.72+.28*(m/100)),.7,3.6).toFixed(1)),w=Math.abs(o)*Math.PI/180,R=K(Math.cos(w*.92),.14,1),M=p?c/100:0,P=K(a/100*.72+M*.48,0,1.25),L=.24+.86*(m/100);let b=0;p||(b+=.46),g||(b+=.16),_||(b+=.18),b+=(1-R)*(.42+(1-s.escapeResist)*.25),b=K(b,0,.82);const A=K(1-(a-15)/80,.08,1),v=K(l/100*A*d.jointDefResistMult*.42*(1.2-s.escapeResist*.35),0,.76),S=P*s.gripFactor*d.jointWeightFactor*L*R,C=K(S*(1-b)-v*.68,0,1),O=K(Math.pow(C,.74)*10.6,0,10),N=Th[r.flexibility],V=C<=N?C/N*2.2:2.2+Math.pow((C-N)/(1-N),1.12)*7.8,q=K(V,0,10),D=!p||u<95||h<55||Math.abs(o)>=52||d.logDiff<-.55&&h<84;let B=0;D&&(B=Math.round(K((p?0:62)+(g?0:22)+(_?0:24)+(h<55?(55-h)*.7:0)+(Math.abs(o)>=52?26:0)+(d.logDiff<-.55?20:0),18,92)));let H="no_threat",ee="先把压腕伸直度与支点调到位，感受受力变化。";return q>=7.2?(H="over_limit",ee="肘部前囊与尺侧副韧带已超耐受，训练中应立刻拍垫、松手。"):O>=6.8&&q>=5.2&&!D?(H="over_limit",ee="支点闭合且痛感强烈，继续加压将伤及肘部韧带，应立刻收力。"):D&&(a>=25||c>=25)?(H="gap_escapable",p?d.logDiff<-.55?ee="体重劣势明显（对方力量更强），必须把控制紧密度拉至 85% 以上才能靠杠杆封死。":Math.abs(o)>=52?ee="拇指偏离朝天角度过大，受力打不到肘窝正中，容易被顺势翻滚卸力。":h<55?ee="控制紧密度偏低、余量过大，对方有机会屈肘抱手或翻身。":ee="支点未完全闭合（膝夹或压胸缺失），对方仍有逃脱空间。":ee="缺少“髋顶肘后”核心支点，肘尖无支撑，可转拇指翻身抽手逃脱。"):C<.24?(H="no_threat",ee=a<45&&l>40?"肘部仍较弯、肱二头肌处于强势区，对方可以屈肘抱手顶住。":"当前压腕或髋顶推力度较小，肘关节仍处于安全活动余量内。"):(H="forming",ee="三支点已就位、逃脱被封堵；继续微收余量或轻顶髋部即可完成。"),{pain:Number(O.toFixed(1)),damage:Number(q.toFixed(1)),slackElim:Math.round(m),fulcrumClosed:Math.round(u),jointStress:C,leverageMultiplier:f,defenderEffectiveResist:v,canEscape:D,escapeReliefPct:B,verdict:H,verdictText:xi[H],detailNote:ee,targetStructureLabel:"右肘尺侧副韧带 (UCL) / 前关节囊"}}function Go(i){const e=Rs(i.body.attackerKg,i.body.defenderKg),t=ws(i.fulcrums,i.enabledFulcrums),n=i.enabledFulcrums.has(i.keyFulcrumId),s=K(i.tightness,0,100),r=K(s*.6+t*.4,0,100),a=.24+.86*(r/100);let o=0;for(const M of i.fulcrums)i.enabledFulcrums.has(M.id)||(o+=M.weight/100*(M.id===i.keyFulcrumId?1.05:.78));o=K(o,0,.82);const l=K(i.resist/100*K(i.resistLeverage,.12,1)*e.jointDefResistMult*.42*(1.2-i.grip.escapeResist*.35),0,.76),h=K(i.primaryDrive/100*.68+i.secondaryDrive/100*.48,0,1.25)*i.grip.gripFactor*e.jointWeightFactor*a,d=K(h*(1-o)-l*.66,0,1),u=Number(K(i.baseLever*i.grip.leverRatio*(n?1:.58)*(.7+.3*(r/100)),.7,3.8).toFixed(1)),p=K(Math.pow(d,.76)*10.5,0,10),g=Th[i.body.flexibility],_=K(d<=g?d/g*2.1:2.1+Math.pow((d-g)/(1-g),1.14)*7.9,0,10),m=!n||t<95||s<55||e.logDiff<-.55&&s<84,f=m?Math.round(K((100-t)*.82+(n?0:28)+(s<55?(55-s)*.65:0)+(e.logDiff<-.55?18:0),20,92)):0;let w="no_threat",R=i.notes.noThreat;return _>=7.2||p>=6.8&&_>=5.2&&!m?(w="over_limit",R=i.notes.overLimit):m&&(i.primaryDrive>=22||i.secondaryDrive>=25)?(w="gap_escapable",R=n?e.logDiff<-.55?"体重劣势较大，对手可硬撑逃脱；需拉高紧密度并闭死三支点。":s<55?i.notes.looseGap:i.notes.otherGap:i.notes.keyGap):d<.24?(w="no_threat",R=i.notes.noThreat):(w="forming",R=i.notes.forming),{pain:Number(p.toFixed(1)),damage:Number(_.toFixed(1)),slackElim:Math.round(r),fulcrumClosed:Math.round(t),jointStress:d,leverageMultiplier:u,defenderEffectiveResist:l,canEscape:m,escapeReliefPct:f,verdict:w,verdictText:xi[w],detailNote:R,targetStructureLabel:i.targetStructureLabel}}function Ig(i){const{values:e,enabledFulcrums:t,fulcrums:n,grip:s,body:r}=i,a=K(e.kneeLock??86,0,100),o=K(e.heelTwist??16,0,45),l=K(e.rollEscape??18,0,100),c=K(e.tightness??84,0,100),h=Rs(r.attackerKg,r.defenderKg),d=ws(n,t),u=t.has("knee_line"),p=t.has("hip_block"),g=t.has("heel_cup"),_=K(c*.48+a*.24+d*.28,0,100);let m=0;u||(m+=.44),p||(m+=.26),g||(m+=.34),m=K(m,0,.86);const f=o/45,w=u?.55+.45*(a/100):.22,R=Ng(u,p,a,c),M=(R?l/100*.58:l/100*.1)*h.jointDefResistMult,L=K(f*1.18*(.45+.55*w),0,1.25)*s.gripFactor*h.jointWeightFactor*(.3+.78*(_/100)),b=K(L*(1-m)-M,0,1),A=r.flexibility==="tight"?.07:r.flexibility==="flexible"?-.07:0,v=K(Math.pow(b,1.38)*6.4,0,10),S=K(Math.pow(K(b+A,0,1),.86)*11.4,0,10),C=R||!g,O=C?Math.round(K((u?0:58)+(p?0:32)+(g?0:36)+(a<55?(55-a)*.65:0)+(c<55?(55-c)*.55:0),22,94)):0;let N="no_threat",V="先把膝线夹稳、足跟杯扣好，观察小腿相对大腿外旋时的痛感与损伤差。";S>=7.2?(N="over_limit",V="膝部 ACL/MCL 示意负荷已严重超限，内侧足跟勾绝不可发力硬拧，立刻拍垫松手。"):S>=4.4&&v<4.5&&g&&u?(N="silent_risk",V="痛感尚不强烈，但膝线封死后的扭转已让 ACL/MCL 进入高风险区，训练中必须提前拍垫！"):C&&f>=.16?(N="gap_escapable",u?p?g?V="膝线夹持或紧密度偏低，仍有顺势翻滚逃脱窗口。":V="足跟未杯扣到位，脚跟容易藏起脱钩。":V="髋部未封挡旋转，受技者顺势翻滚即可大幅卸掉小腿扭力。":V="缺少“膝线夹腿”，受技者可以抽回膝盖、顺扭转方向翻滚卸力。"):b<.22?(N="no_threat",V="扭转角度或控制紧密度尚低，膝关节目前仍在余量范围内。"):(N="forming",V="膝线与足跟控制成形；教学演示只需微调即可体会“不痛先伤”的风险。");const q=Number(K(2.9*s.leverRatio*(u?1:.48)*(.72+.28*(_/100)),.8,3.9).toFixed(1));return{pain:Number(v.toFixed(1)),damage:Number(S.toFixed(1)),slackElim:Math.round(_),fulcrumClosed:Math.round(d),jointStress:b,leverageMultiplier:q,defenderEffectiveResist:K(M,0,.72),canEscape:C,escapeReliefPct:O,verdict:N,verdictText:xi[N],detailNote:V,targetStructureLabel:"右膝前交叉韧带 (ACL) / 内侧副韧带 (MCL)"}}function Ng(i,e,t,n){return!i||!e||t<55||n<55}function Ah(i){const e=Rs(i.body.attackerKg,i.body.defenderKg),t=ws(i.fulcrums,i.enabledFulcrums),n=i.enabledFulcrums.has(i.keyFulcrumId),s=K(i.squeeze*.6+t*.4,0,100);let r=0;for(const f of i.fulcrums)i.enabledFulcrums.has(f.id)||(r+=f.weight/100*.72);r=K(r,0,.78);const a=i.assistEnabled?i.assist/100*.3:0,o=K(i.depth/100*.56+i.squeeze/100*.44+a,0,1.25),l=K(1-(i.depth-20)/75,.14,1),c=K(i.resist/100*l*e.jointDefResistMult*.4*(1.15-i.grip.escapeResist*.32),0,.72),h=K(o*i.grip.gripFactor*e.jointWeightFactor*(.28+.78*(s/100))*(1-r)-c*.62,0,1),d=K(Math.pow(h,.85)*10.6,0,10),u=K(h<.35?h*4.5:1.58+Math.pow((h-.35)/.65,1.08)*8.42,0,10),p=!n||t<92||i.squeeze<50||i.depth<42||e.logDiff<-.6&&i.squeeze<80,g=p?Math.round(K((100-t)*.78+(i.squeeze<50?(50-i.squeeze)*.65:0)+(i.depth<42?(42-i.depth)*.7:0)+(e.logDiff<-.6?18:0),18,90)):0;let _="no_threat",m=i.notes.noThreat;return u>=7||d>=7.6&&!p?(_="over_limit",m=i.notes.overLimit):p&&(i.depth>=28||i.squeeze>=28)?(_="gap_escapable",m=n?i.notes.looseGap:i.notes.keyGap):h<.24?(_="no_threat",m=i.notes.noThreat):(_="forming",m=i.notes.forming),{pain:Number(d.toFixed(1)),damage:Number(u.toFixed(1)),slackElim:Math.round(s),fulcrumClosed:Math.round(t),jointStress:h,leverageMultiplier:Number(K(2.2*i.grip.leverRatio*(.75+.25*(s/100)),.8,3.2).toFixed(1)),defenderEffectiveResist:c,canEscape:p,escapeReliefPct:g,verdict:_,verdictText:xi[_],detailNote:m,targetStructureLabel:i.targetStructureLabel}}function Cr(i){const e=Rs(i.body.attackerKg,i.body.defenderKg),t=ws(i.fulcrums,i.enabledFulcrums),n=i.enabledFulcrums.has(i.keyFulcrumId),s=K(i.tightness*.56+t*.44,0,100);let r=0;for(const f of i.fulcrums)i.enabledFulcrums.has(f.id)||(r+=f.weight/100*(f.id===i.keyFulcrumId?1:.72));r=K(r,0,.8);const a=K(i.resist/100*e.defResistMult*.36*(1.2-i.grip.escapeResist*.34),0,.72),l=K(i.driveA/100*.44+i.driveB/100*.38,0,1.05)*i.grip.gripFactor*e.weightDriveMult*(.32+.74*(s/100))*(1-r)-a*(i.tightness>72&&t>=95?.38:.78),c=K(l,0,1),h=K(c*9.5+(i.mode==="pin"?e.heavyMassBonus:0),0,10),d=K(c*9.6+(t>=95?.35:-.75)-(e.logDiff<-.55?.8:0),0,10),u=e.logDiff<-.55&&i.tightness<86,p=!n||t<92||i.tightness<55||i.resist>=70&&i.tightness<72||u,g=p?Math.round(K((100-t)*.8+(n?0:24)+(i.tightness<55?(55-i.tightness)*.6:0)+(i.resist>=70&&i.tightness<72?18:0)+(u?26:0),18,92)):0;let _="no_threat",m=i.notes.noThreat;return p&&(i.driveA>=20||i.driveB>=20)?(_="gap_escapable",n?u?m="对方体重远超施技者，起桥/后抛阻力极强；需拉紧控制并随时变换角度。":i.tightness<55?m=i.notes.looseGap:m=i.notes.otherGap:m=i.notes.keyGap):c<.28?(_="no_threat",m=i.notes.noThreat):(_="forming",m=i.notes.forming),{pain:Number(h.toFixed(1)),damage:Number(d.toFixed(1)),slackElim:Math.round(s),fulcrumClosed:Math.round(t),jointStress:c*.82,leverageMultiplier:Number(K((i.mode==="wrestling"?2.1:1.9)*i.grip.leverRatio*(.7+.3*(s/100)),.8,3.2).toFixed(1)),defenderEffectiveResist:a,canEscape:p,escapeReliefPct:g,verdict:_,verdictText:xi[_],detailNote:m,targetStructureLabel:i.targetStructureLabel}}const Lh={id:"armbar",category:"submission",phaseBadge:"锁",name:"十字固",shortLabel:"锁·十字固",subtitle:"肘关节超伸锁 · 完整双人实体（跨脸腿 + 夹臂 + 髋顶肘后 + 双手抓腕）",metricMode:"joint",collisionMode:"joint_lock",targetAnatomy:"elbow_ucl",defaultShowAttacker:!0,transitions:[{targetId:"mount_pin",label:"返回骑乘"},{targetId:"triangle",label:"三角绞"}],sliders:[{id:"straighten",label:"压腕伸直度",min:0,max:100,step:1,defaultValue:62,unit:"",leftHint:"肘弯约 90°",rightHint:"略超过伸直",description:"压住手腕让前臂绕肘球铰转动，越直对方肱二头肌越使不上劲。",formatValue:i=>{const e=Math.round(te(88,-10,i/100));return`${Math.round(i)}%（约 ${e<0?"超伸 "+Math.abs(e):"屈 "+e}°）`}},{id:"thumbDeg",label:"拇指朝向",min:-90,max:90,step:1,defaultValue:0,unit:"°",leftHint:"朝内偏 -90°",rightHint:"朝外偏 +90°",description:"0° 为拇指朝天；转得越偏，力量越打不到肘关节上。",formatValue:i=>`${i>0?"+":""}${Math.round(i)}° ${Ag(i)}`},{id:"bendResist",label:"对方屈肘抵抗",min:0,max:100,step:1,defaultValue:20,unit:"",leftHint:"放松 0",rightHint:"全力回弯 100",description:"模拟受技者拼命屈肘抱手；手臂越接近伸直，这项抵抗越没用。",formatValue:i=>`${Math.round(i)}`},{id:"hipPush",label:"髋部顶推",min:0,max:100,step:1,defaultValue:54,unit:"",leftHint:"不顶推 0",rightHint:"全力上顶 100",description:"垫块/髋部从肘后向上顶起支点，放大肘超伸杠杆力。",requiresFulcrum:"hip_wedge",disabledReason:"「髋顶肘后」支点已移除，顶推力落空（点下方塞回即可恢复）",formatValue:i=>`${Math.round(i)}`},{id:"tightness",label:"控制紧密度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"松散 0%",rightHint:"贴紧 100%",description:"双膝夹臂与腿压头胸贴紧程度，直接决定消掉多少活动余量。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"hip_wedge",name:"髋顶肘后",shortTag:"髋顶 45",weight:45,defaultEnabled:!0,description:"最核心支点：顶死肘后方，移除后顶推失效且可翻身抽肘。"},{id:"knees_pinch",name:"双膝夹臂",shortTag:"夹臂 25",weight:25,defaultEnabled:!0,description:"夹住上臂两侧限制左右摆动，不遮挡肘部观察视线。"},{id:"leg_chest",name:"腿压头胸",shortTag:"压胸 30",weight:30,defaultEnabled:!0,description:"右腿横压对方头脸与胸口，防对方坐起压垛。"}],grips:[{id:"two_on_one",name:"二控一",gripFactor:1.15,leverRatio:1,escapeResist:.85,effectText:"双手抓牢手腕最远端，力臂最长、最难被转拇指挣脱。"},{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.04,leverRatio:.86,escapeResist:.78,effectText:"前臂近端扣合快、稳，但施力点略近肘关节，杠杆稍短。"},{id:"c_clamp",name:"单手 C 型",gripFactor:.72,leverRatio:.92,escapeResist:.42,effectText:"只用单手按腕，省力有限且很容易被对手转拇指或屈肘抢回。"}],defaultGripId:"two_on_one",defaultTightnessForSeal:86,sealOverrides:{thumbDeg:0,bendResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"有支点缺口或余量过大：演示中受技者会转拇指、侧翻身体并屈肘抽手逃出。",escapeBlockedDesc:"三支点闭合且控制紧实：演示中只能小幅挣扎，滚不动、受力不会下降。",targetStructureLabel:"右肘尺侧副韧带 (UCL) / 前关节囊",targetStructureDesc:"跨过肘球铰内前侧的实体发光条：黄 → 橙 → 红表示受力攀升。痛感通常先到，给足拍垫预警。",cameras:{iso:{position:{x:1.75,y:1.82,z:2.1},target:{x:-.22,y:.36,z:-.34}},front:{position:{x:-.18,y:1.02,z:2.65},target:{x:-.18,y:.42,z:-.02}},side:{position:{x:-2.65,y:.82,z:-.04},target:{x:-.18,y:.42,z:-.04}},top:{position:{x:-.18,y:2.88,z:.28},target:{x:-.18,y:.28,z:0}},closeup:{position:{x:-1.16,y:1.02,z:.95},target:{x:-.22,y:.56,z:-.08}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return kg({values:i,enabledFulcrums:e,fulcrums:this.fulcrums,grip:s,body:n})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.hipPush??54)/100,0,1),o=K((i.tightness??78)/100,0,1),l=e.has("hip_wedge"),c={pose:Lg(i,e),offset:{x:0,y:0,z:0},groundMode:"mat"},h=l?-(s.chestHalfWidth+r.pelvisHalfDepth+te(.1,.04,o)):-(s.chestHalfWidth+r.pelvisHalfDepth+.36),d={pose:ce({pelvisTilt:58-a*14,pelvisTurn:90,spineFlex:16,neckFlex:14,hipFlexR:86,hipAbductR:-18,kneeFlexR:88,hipFlexL:86,hipAbductL:18,kneeFlexL:88}),offset:{x:h,y:l?a*.04:0,z:-.44},groundMode:"mat"};return{defender:c,attacker:d}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=i.getLandmarks(),o=n.has("leg_chest"),l=n.has("knees_pinch"),c=K((t.tightness??78)/100,0,1),h=o?new x(a.shoulderL.x+.14,.08,a.head.z+.02):new x(a.shoulderR.x-.36,.14,a.head.z-.24);Xe(e,"legL",h,new x(a.shoulderR.x-.06,r.chestHalfDepth*2+.32,a.head.z+.04));const d=l?te(.05,0,c):.22;Xe(e,"legR",new x(a.shoulderL.x+.14,.075,a.chest.z+.1),new x(a.shoulderR.x-.02,r.chestHalfDepth*2+.28+d,a.chest.z+.14));const u=e.getMinGroundY();Number.isFinite(u)&&e.translateWorld(0,.002-u,0),Xe(e,"armR",a.wristR.clone().add(new x(-.02,-.02,.04)),new x(a.wristR.x-.32,a.wristR.y-.06,a.wristR.z+.18)),Xe(e,"armL",a.wristR.clone().add(new x(-.02,.02,-.04)),new x(a.wristR.x-.32,a.wristR.y-.04,a.wristR.z-.18));const p=e.getMinGroundY();Number.isFinite(p)&&p>.02&&e.translateWorld(0,.002-p,0)},activeLimbs:{defender:["armR"],attacker:["legR","legL","armR","armL"],intensity:.72},computeForceArrows(i,e,t,n){const s=i.getAnchorWorldPosition("rightWrist"),r=i.getLandmarks().elbowR,a=K((t.straighten??62)/100,0,1),o=K((t.hipPush??54)/100,0,1),l=[{origin:{x:s.x,y:s.y,z:s.z},dir:{x:-.25,y:-.92,z:-.28},length:.24+a*.2,colorHex:15680580}];return n.has("hip_wedge")&&l.push({origin:{x:r.x,y:r.y-.04,z:r.z-.05},dir:{x:.1,y:.96,z:.25},length:.2+o*.18,colorHex:3718648}),l},computePadLayout(i,e,t){const n=(t.tightness??78)/100,s=(t.hipPush??54)/100;return[{id:"hip_wedge",label:"髋顶肘后",colorHex:1013358,labelBg:"#0b554f",size:{x:.16,y:.085,z:.13},position:{x:i.elbowR.x-.04,y:i.elbowR.y-.075+s*.04,z:i.elbowR.z-.115}},{id:"knees_pinch",label:"夹臂",colorHex:165063,labelBg:"#0369a1",size:{x:.068,y:.115,z:.13},position:{x:i.shoulderR.x+(i.elbowR.x-i.shoulderR.x)*.36,y:i.shoulderR.y+(i.elbowR.y-i.shoulderR.y)*.36,z:i.shoulderR.z+(i.elbowR.z-i.shoulderR.z)*.36},pairSpreadX:.172-n*.048},{id:"leg_chest",label:"腿压头胸",colorHex:4405450,labelBg:"#312e81",size:{x:.38,y:.082,z:.105},position:{x:i.chest.x+.02,y:i.chest.y+.23-n*.045,z:i.chest.z-.14}}]},escapeArrowAnchor(i){return{x:i.wristR.x+.04,y:i.wristR.y+.02,z:i.wristR.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const l=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:l*3.2,forearmTwistR:(e.thumbDeg??0)+l*4.5,elbowFlexR:te(88,-10,(e.straighten??62)/100)+Math.abs(l)*2.2},escaped:!1}}const s=e.straighten??62,r=e.thumbDeg??0,a=e.hipPush??54,o=r<0?-78:78;return{sliderOverrides:{straighten:te(s,12,n),thumbDeg:te(r,o,Math.min(1,n*1.2)),hipPush:te(a,8,n),bendResist:te(e.bendResist??20,88,n)},poseOverlay:{pelvisSide:te(0,o>0?46:-46,n),pelvisTurn:te(0,o>0?18:-18,n)},escaped:!0}}},Ch="机制主要为双侧颈部血管受压（颈动脉窦为次要因素）。几秒内就可能失去意识，对方拍垫或没反应立刻松开。",yo={id:"rnc",category:"submission",phaseBadge:"绞",name:"裸绞",shortLabel:"绞·裸绞",subtitle:"拿背血流绞：肘尖对准下巴正下方 · 夹合两侧颈部血管（绝无倒计时）",metricMode:"choke",chokeSafetyNote:Ch,targetAnatomy:"neck_vascular",collisionMode:"guard_choke",defaultShowAttacker:!0,transitions:[{targetId:"snapdown_bodylock",label:"返回拉头抱腰"},{targetId:"kimura",label:"返回木村锁"}],sliders:[{id:"depth",label:"环颈深度",min:0,max:100,step:1,defaultValue:64,unit:"%",leftHint:"卡在脸颊/下巴",rightHint:"肘尖正对喉下",description:"肘窝对准下巴正中下方才能让上臂和前臂同时压实左右颈部血管。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"夹合紧度",min:0,max:100,step:1,defaultValue:66,unit:"%",leftHint:"留有大缝",rightHint:"双肘收紧",description:"不是硬拉脖子，而是像剪刀一样把双肘往胸前收紧消除颈周缝隙。",formatValue:i=>`${Math.round(i)}%`},{id:"headPush",label:"后手压头",min:0,max:100,step:1,defaultValue:60,unit:"%",leftHint:"未推后脑",rightHint:"前推贴实",description:"辅助手滑到后脑向前轻推，闭合前后间隙。",requiresFulcrum:"rear_hand_head",disabledReason:"「后手压头」支点已移除，对方可抬头向后仰脱出。",formatValue:i=>`${Math.round(i)}%`},{id:"chinTuck",label:"对方收下巴抓臂",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"颈部暴露",rightHint:"死收下巴",description:"下巴收紧贴胸能拖延环颈深度；一旦腕臂钻进下巴下方，防御力急剧下降。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"rear_hand_head",name:"后手压头",shortTag:"压头 35",weight:35,defaultEnabled:!0,description:"核心支点之一：封住后脑防仰头逃跑。"},{id:"chest_back",name:"胸贴背",shortTag:"贴背 30",weight:30,defaultEnabled:!0,description:"胸口顶实对方背脊消除纵向滑动空间。"},{id:"back_hooks",name:"双脚钩腿",shortTag:"双钩 35",weight:35,defaultEnabled:!0,description:"控制髋部不让对方滑背贴垫逃脱。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.15,leverRatio:1,escapeResist:.88,effectText:"经典背后裸绞手掌叠扣肱二头肌并后手扶枕，夹合效率最高。"},{id:"blade",name:"腕骨刀锋",gripFactor:1.06,leverRatio:.96,escapeResist:.78,effectText:"前臂桡侧骨缘收紧（短臂裸绞 / RNC Variation），切入极快。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{depth:82,headPush:76,chinTuck:18},escapeSafetyNote:"锁已经成型时不要硬挣，立刻拍垫；绞技演示不设倒计时。",escapeOpenDesc:"去掉「后手压头」或「双脚钩腿」：对方可收下巴、抓臂并背往垫面滑出。",escapeBlockedDesc:"三支点闭合：双侧颈部血管受压显著，现实训练中几秒内即可能失神，须立刻松开！",targetStructureLabel:"双侧颈部血管（颈动脉窦为次要因素）",targetStructureDesc:"高亮条显示颈柱左右两侧受压情况，不是压碎气管；几秒内就可能失去意识。",cameras:{iso:{position:{x:-2.05,y:1.62,z:2.02},target:{x:0,y:.62,z:-.05}},front:{position:{x:0,y:.96,z:2.55},target:{x:0,y:.65,z:-.05}},side:{position:{x:-2.42,y:.92,z:-.05},target:{x:0,y:.65,z:-.05}},top:{position:{x:0,y:2.95,z:.3},target:{x:0,y:.56,z:-.05}},closeup:{position:{x:-.96,y:1.15,z:.92},target:{x:0,y:.76,z:-.02}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Ah({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"rear_hand_head",grip:s,body:n,depth:i.depth??64,squeeze:i.tightness??66,assist:i.headPush??60,assistEnabled:e.has("rear_hand_head"),resist:i.chinTuck??26,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"双侧颈部血管严重受压，几秒内就可能失去意识，立刻拍垫并松手！",keyGap:"缺少“后手压头”，对方能抬头后仰、抓臂拉出空间。",looseGap:"双肘夹合或钩腿偏松，对方有机会背往地面滑逃。",noThreat:"环颈深度与夹合紧度尚浅，血管尚未明显受阻。",forming:"控制已成形，继续微收双肘即可成绞（真实训练中拍垫立即松开）。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=e.has("rear_hand_head"),o=e.has("chest_back"),l=s.chestHalfDepth+r.chestHalfDepth+(o?.05:.24),c={pose:ce({pelvisTilt:88,spineFlex:8+(a?10:-4),neckFlex:10,hipFlexR:84,hipAbductR:-22,kneeFlexR:72,hipFlexL:84,hipAbductL:22,kneeFlexL:72}),offset:{x:0,y:0,z:l*.5},groundMode:"mat"},h={pose:ce({pelvisTilt:88,spineFlex:o?10:-2,hipFlexR:88,hipAbductR:-32,kneeFlexR:82,hipFlexL:88,hipAbductL:32,kneeFlexL:82}),offset:{x:0,y:0,z:-l*.5},groundMode:"mat"};return{defender:c,attacker:h}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("rear_hand_head"),c=n.has("back_hooks"),h=K((t.depth??64)/100,0,1);Xe(e,"armR",new x(a.neck.x+r.headRadius*.95,a.neck.y+.04,a.neck.z+r.headRadius*.42),new x(a.neck.x-.16,a.neck.y-.04,a.neck.z+r.headRadius+.24-h*.08));const d=l?new x(a.head.x-.02,a.head.y+.04,a.head.z-r.headRadius*.72):new x(o.shoulderL.x+.18,o.chest.y+.08,o.chest.z+.12);Xe(e,"armL",d,new x(a.head.x+r.headRadius+.26,a.head.y+.12,a.head.z-.04));const u=c?r.pelvisHalfWidth+.06:r.pelvisHalfWidth+.24;Xe(e,"legR",new x(-u,.14,a.kneeR.z-.12),new x(-u-.14,.28,a.pelvis.z+.12)),Xe(e,"legL",new x(u,.14,a.kneeL.z-.12),new x(u+.14,.28,a.pelvis.z+.12)),Xe(i,"armR",new x(a.neck.x-.04,a.neck.y-.06,a.neck.z+.16),new x(a.shoulderR.x-.28,a.chest.y,a.chest.z+.2)),Xe(i,"armL",new x(a.neck.x+.08,a.neck.y-.06,a.neck.z+.16),new x(a.shoulderL.x+.28,a.chest.y,a.chest.z+.2));const p=e.getMinGroundY();Number.isFinite(p)&&e.translateWorld(0,.002-p,0)},activeLimbs:{defender:["head"],attacker:["armR","armL","legR","legL"],intensity:.78},computeForceArrows(i,e,t,n){const s=i.getAnchorWorldPosition("neckLeft"),r=i.getAnchorWorldPosition("neckRight"),a=K((t.tightness??66)/100,0,1),o=[{origin:{x:s.x,y:s.y,z:s.z},dir:{x:-.95,y:0,z:-.3},length:.18+a*.16,colorHex:15680580},{origin:{x:r.x,y:r.y,z:r.z},dir:{x:.95,y:0,z:-.3},length:.18+a*.16,colorHex:15680580}];if(n.has("rear_hand_head")){const l=i.getLandmarks().head;o.push({origin:{x:l.x,y:l.y,z:l.z-.1},dir:{x:0,y:-.1,z:.99},length:.24,colorHex:16096779})}return o},computePadLayout(i){return[{id:"rear_hand_head",label:"后手压头",colorHex:1013358,labelBg:"#0b554f",size:{x:.18,y:.1,z:.12},position:{x:i.head.x,y:i.head.y+.04,z:i.head.z-.18}},{id:"chest_back",label:"胸贴背",colorHex:4405450,labelBg:"#312e81",size:{x:.28,y:.18,z:.12},position:{x:i.chest.x,y:i.chest.y+.04,z:i.chest.z-.2}},{id:"back_hooks",label:"双钩",colorHex:165063,labelBg:"#0369a1",size:{x:.09,y:.12,z:.14},position:{x:i.pelvis.x,y:i.pelvis.y+.02,z:i.pelvis.z+.18},pairSpreadX:.24}]},escapeArrowAnchor(i){return{x:i.neck.x+.22,y:i.neck.y+.1,z:i.neck.z+.08}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{neckTurn:s*6},escaped:!1}}return{sliderOverrides:{depth:te(e.depth??64,18,n),tightness:te(e.tightness??66,22,n),chinTuck:te(e.chinTuck??26,92,n)},poseOverlay:{pelvisTilt:te(88,42,n),neckFlex:te(8,28,n)},defenderOffsetDelta:{z:.28*n},escaped:!0}}},Ph={id:"triangle",category:"submission",phaseBadge:"绞",name:"三角绞",shortLabel:"绞·三角绞",subtitle:"标准四字三角锁：小腿横锁后颈 + 膝窝扣脚踝 + 一手在内一手在外（两段式防穿模逃脱）",metricMode:"choke",chokeSafetyNote:Ch,targetAnatomy:"neck_vascular",collisionMode:"guard_choke",defaultShowAttacker:!0,transitions:[{targetId:"mount_pin",label:"返回骑乘"},{targetId:"armbar",label:"十字固"}],sliders:[{id:"angleLock",label:"锁腿切角与扣踝",min:0,max:100,step:1,defaultValue:64,unit:"%",leftHint:"正面直对",rightHint:"切角扣死腿弯",description:"向一侧切角并让右腿弯真实扣住左脚踝（不是脚背），左小腿横切紧贴后颈。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"双膝夹紧",min:0,max:100,step:1,defaultValue:66,unit:"%",leftHint:"膝盖张开",rightHint:"夹紧压颈",description:"收紧双膝挤压受技者内侧右肩顶死右侧颈动脉。",formatValue:i=>`${Math.round(i)}%`},{id:"pullHead",label:"双手拉头",min:0,max:100,step:1,defaultValue:58,unit:"%",leftHint:"放开头部",rightHint:"下拽破姿",description:"双臂从膝盖外侧绕回扣住后脑下拽，阻止对方抬头立直脊柱。",requiresFulcrum:"pull_crown",disabledReason:"「双手拉头」支点已移除，对方可抬头立起姿势泄力。",formatValue:i=>`${Math.round(i)}%`},{id:"postureUp",label:"对方抬头立姿",min:0,max:100,step:1,defaultValue:24,unit:"%",leftHint:"被拉低头",rightHint:"挺胸抬头",description:"经典三角绞逃脱第一要领：外侧手顶髋、抬头立直脊柱。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"figure4_legs",name:"腿弯扣踝",shortTag:"扣踝 40",weight:40,defaultEnabled:!0,description:"核心支点：左小腿横锁后颈，右膝弯扣住左脚踝闭合四字三角形。"},{id:"shoulder_choke",name:"对方右肩挤颈",shortTag:"挤肩 35",weight:35,defaultEnabled:!0,description:"被困右臂横拉过胸前，其自身右肩峰顶住另一侧颈部血管。"},{id:"pull_crown",name:"双手拉头",shortTag:"拉头 25",weight:25,defaultEnabled:!0,description:"从腿外侧绕回压住后枕破坏姿势。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.85,effectText:"双手扣拉后枕破姿稳定，配合四字腿锁快速闭合。"},{id:"c_clamp",name:"单手拉头",gripFactor:.82,leverRatio:.88,escapeResist:.56,effectText:"单手拉头力量有限，对方更容易抬头挣脱。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{angleLock:82,pullHead:76,postureUp:18},escapeSafetyNote:"锁已经成型时不要硬挣，立刻拍垫；绞技演示不设倒计时。",escapeOpenDesc:"去掉「腿弯扣踝」或「双手拉头」：演示会先解开双腿外展，再抬头后撤抽身（零脚穿腹）。",escapeBlockedDesc:"四字腿锁闭合、一手在内挤颈：双侧颈动脉受压升高，拍垫即松！",targetStructureLabel:"双侧颈部血管（颈动脉窦为次要因素）",targetStructureDesc:"一侧由施技者左大腿压迫，另一侧由受技者被困的右肩峰挤压闭合。",cameras:{iso:{position:{x:-2.25,y:1.68,z:2.15},target:{x:0,y:.5,z:.02}},front:{position:{x:0,y:.96,z:2.65},target:{x:0,y:.52,z:.02}},side:{position:{x:-2.65,y:.82,z:.02},target:{x:0,y:.5,z:.02}},top:{position:{x:0,y:2.85,z:.18},target:{x:0,y:.48,z:.02}},closeup:{position:{x:-1.12,y:1.05,z:.92},target:{x:0,y:.62,z:0}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Ah({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"figure4_legs",grip:s,body:n,depth:i.angleLock??64,squeeze:i.tightness??66,assist:i.pullHead??58,assistEnabled:e.has("pull_crown"),resist:i.postureUp??24,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"双侧颈部血管严重受压，几秒内就可能失去意识，立刻拍垫并松开！",keyGap:"缺少“腿弯扣踝”，三角形未闭合，对方抽头或堆压即可逃脱。",looseGap:"双膝夹紧或拉头不足，对方可以抬头立姿解除压迫。",noThreat:"切角与夹膝尚未成形，仍留有呼吸与血流空间。",forming:"四字三角形闭合且右肩挤颈，切角微夹即可成绞（拍垫立刻松腿）。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.angleLock??64)/100,0,1),o=K((i.pullHead??58)/100,0,1),l=K((i.postureUp??24)/100,0,1),c=e.has("pull_crown"),h=te(34,62,c?o*(1-l*.5):.25),d=s.chestHalfDepth+r.pelvisHalfDepth+.14,u={pose:ce({pelvisTilt:100+h,pelvisTurn:180,spineFlex:te(18,34,c?o*(1-l*.5):.3),neckFlex:18,hipFlexR:92,hipAbductR:-24,kneeFlexR:118,hipFlexL:92,hipAbductL:24,kneeFlexL:118}),offset:{x:0,y:0,z:d*.58},groundMode:"mat"},p={pose:ce({pelvisTilt:-26,pelvisTurn:a*22,spineFlex:26,neckFlex:18,hipFlexR:102,hipAbductR:-18,kneeFlexR:96,hipFlexL:102,hipAbductL:18,kneeFlexL:96}),offset:{x:0,y:0,z:-d*.42},groundMode:"mat"};return{defender:u,attacker:p}},applyPostPoseIK(i,e,t,n,s,r){const a=Je(s.defenderKg),o=Je(s.attackerKg),l=n.has("pull_crown"),c=n.has("figure4_legs"),h=n.has("shoulder_choke"),d=r?.canEscape?K(r.t,0,1):0,u=c?K(d/.42,0,1):Math.max(.45,K(d/.42,0,1)),p=K((d-.35)/.65,0,1);p>0&&i.translateWorld(0,0,p*.44);const g=i.getLandmarks(),_=e.getLandmarks(),m=h?new x(g.chest.x-.14,g.chest.y-.06,g.chest.z-.1):new x(g.chest.x+.04,g.chest.y-.1,g.chest.z-.08);Xe(i,"armR",m,new x(g.chest.x+.12,g.chest.y-.28,g.chest.z-.14)),Xe(i,"armL",new x(_.pelvis.x-o.pelvisHalfWidth-.24,Math.max(.08,g.pelvis.y*.35),_.pelvis.z+.08),new x(g.shoulderL.x-.38,g.shoulderL.y+.04,g.shoulderL.z-.06));const f=new x(g.neck.x-a.headRadius-.09,g.neck.y-.02,g.neck.z-a.headRadius*.85),w=new x(_.pelvis.x+o.pelvisHalfWidth+.44,.22,g.pelvis.z-.14),R=f.clone().lerp(w,u),M=new x(g.neck.x+a.headRadius+.22,g.neck.y+.2,g.neck.z+.08).lerp(new x(_.hipL.x+.42,.48,_.hipL.z),u);Xe(e,"legL",R,M,134);const P=e.getLandmarks();if(c&&u<.99){const S=P.ankleL.clone().add(new x(-.01,-.01,.04)),C=new x(_.pelvis.x-o.pelvisHalfWidth-.34,.34,g.pelvis.z-.22),O=S.lerp(C,u),N=te(118,62,u);Fg(e,"legR",O,N,new x(O.x-.22,O.y+.28,O.z+.3))}else Xe(e,"legR",new x(_.pelvis.x-o.pelvisHalfWidth-.46,.2,g.pelvis.z-.16),new x(_.hipR.x-.42,.46,_.hipR.z),118);const L=K((t.pullHead??58)/100,0,1),b=l&&u<.6?new x(g.head.x-.09,g.head.y+.06,g.head.z-a.headRadius*.55):new x(_.shoulderR.x-.22,.14,_.chest.z),A=l&&u<.6?new x(g.head.x+.09,g.head.y+.06,g.head.z-a.headRadius*.55):new x(_.shoulderL.x+.22,.14,_.chest.z);Xe(e,"armR",b,new x(g.shoulderL.x-a.chestHalfWidth-.38,g.head.y+.22+L*.06,_.chest.z)),Xe(e,"armL",A,new x(g.shoulderR.x+a.chestHalfWidth+.38,g.head.y+.22+L*.06,_.chest.z)),i.clampToMat(.002);const v=e.getMinGroundY();Number.isFinite(v)&&e.translateWorld(0,.002-v,0)},activeLimbs:{defender:["head","armR"],attacker:["legR","legL","armR","armL"],intensity:.8},computeForceArrows(i,e,t,n){const s=i.getAnchorWorldPosition("neckLeft"),r=i.getAnchorWorldPosition("neckRight"),a=i.getLandmarks().head,o=K((t.pullHead??58)/100,0,1),l=K((t.tightness??66)/100,0,1),c=[{origin:{x:s.x,y:s.y,z:s.z},dir:{x:-.96,y:.1,z:-.25},length:.18+l*.16,colorHex:15680580},{origin:{x:r.x,y:r.y,z:r.z},dir:{x:.96,y:.1,z:-.25},length:.18+l*.16,colorHex:15680580}];return n.has("pull_crown")&&c.push({origin:{x:a.x,y:a.y+.08,z:a.z},dir:{x:0,y:-.9,z:-.44},length:.2+o*.2,colorHex:16096779}),c},computePadLayout(i){return[{id:"figure4_legs",label:"腿弯扣踝",colorHex:1013358,labelBg:"#0b554f",size:{x:.26,y:.09,z:.14},position:{x:i.neck.x,y:i.neck.y+.06,z:i.neck.z-.14}},{id:"shoulder_choke",label:"右肩挤颈",colorHex:165063,labelBg:"#0369a1",size:{x:.14,y:.12,z:.14},position:{x:i.shoulderR.x,y:i.shoulderR.y+.06,z:i.shoulderR.z-.06}},{id:"pull_crown",label:"双手拉头",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.09,z:.12},position:{x:i.head.x,y:i.head.y+.14,z:i.head.z-.02}}]},escapeArrowAnchor(i){return{x:i.head.x+.22,y:i.head.y+.1,z:i.head.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisTilt:118+s*3},escaped:!1}}return{sliderOverrides:{angleLock:te(e.angleLock??64,14,n),pullHead:te(e.pullHead??58,8,n),postureUp:te(e.postureUp??24,96,n)},poseOverlay:{pelvisTilt:te(124,86,K((i-.35)/.65,0,1)),spineFlex:te(18,-4,n)},escaped:!0}}},Fh={id:"inside_heel_hook",category:"submission",phaseBadge:"锁",name:"内侧足跟勾",shortLabel:"锁·内侧足跟勾",subtitle:"完整双人实体鞍位/411 腿缠 · 静默撕裂曲线（定稿前请找懂腿锁教练确认方向）",metricMode:"joint",collisionMode:"joint_lock",targetAnatomy:"knee_acl_mcl",defaultShowAttacker:!0,transitions:[{targetId:"double_leg",label:"返回抱腿摔"},{targetId:"kneebar",label:"膝十字固"}],sliders:[{id:"kneeLock",label:"膝线锁死度",min:0,max:100,step:1,defaultValue:86,unit:"%",leftHint:"膝线已抽出",rightHint:"夹紧过膝",description:"夹在膝盖上方的腿越紧，受技者越滚不掉、膝关节承受扭矩越大。",formatValue:i=>`${Math.round(i)}%`},{id:"heelTwist",label:"足跟扭转角度",min:0,max:45,step:1,defaultValue:16,unit:"°",leftHint:"中立 0°",rightHint:"外旋示意 45°",description:"示意脚跟往内、脚尖往外导致小腿相对大腿外旋；教学演示切勿实操发力扭转。",formatValue:i=>`${Math.round(i)}°（小腿外旋示意）`},{id:"rollEscape",label:"对方翻滚卸力",min:0,max:100,step:1,defaultValue:18,unit:"%",leftHint:"原地不动",rightHint:"顺扭转方向滚",description:"只有膝线和髋部没锁住时，顺势翻滚才能卸掉扭力；锁死后硬滚极危险！",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"控制紧密度",min:0,max:100,step:1,defaultValue:84,unit:"%",leftHint:"松散 0%",rightHint:"贴死 100%",description:"鞍位/411 夹腿与髋部收紧度，决定消掉多少旋转逃脱余量。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"knee_line",name:"膝线夹腿",shortTag:"膝线 45",weight:45,defaultEnabled:!0,description:"最核心支点：双腿卡死对方膝线之上，移除后对方顺势滚逃并清出膝盖。"},{id:"hip_block",name:"髋部阻挡",shortTag:"挡髋 30",weight:30,defaultEnabled:!0,description:"挡住受技者骨盆旋转，不让髋部跟着小腿一起翻走卸力。"},{id:"heel_cup",name:"足跟杯扣",shortTag:"杯扣 25",weight:25,defaultEnabled:!0,description:"前臂桡骨刃卡住跟骨形成短杠杆扣点；没扣好脚跟容易滑脱藏起。"}],grips:[{id:"heel_cup_grip",name:"足跟杯扣",gripFactor:1.16,leverRatio:1,escapeResist:.88,effectText:"腕骨刃兜住跟骨，最能传递小腿外旋扭力（教学风险高，练习务必控速）。"},{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.02,leverRatio:.88,escapeResist:.78,effectText:"掌扣结合更稳固不易滑脱，力臂稍短。"}],defaultGripId:"heel_cup_grip",defaultTightnessForSeal:88,sealOverrides:{kneeLock:88,rollEscape:15},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫！（注意：内侧足跟勾方向与主伤韧带在各教材间表述略有差异，定稿前请找懂腿锁教练确认。）",escapeOpenDesc:"去掉「膝线夹腿」或「髋部阻挡」：对方可以顺扭转方向翻滚、抽回膝线逃出。",escapeBlockedDesc:"膝线与髋部封死：对方硬滚也转不动骨盆，反而加重膝部扭转！",targetStructureLabel:"右膝前交叉韧带 (ACL) / 内侧副韧带 (MCL)",targetStructureDesc:"内侧足跟勾常出现“还不怎么痛，但膝部韧带已进入高负荷”的静默撕裂风险。",cameras:{iso:{position:{x:2.05,y:1.82,z:2.48},target:{x:-.22,y:.34,z:.34}},front:{position:{x:-.22,y:.96,z:2.65},target:{x:-.22,y:.32,z:.36}},side:{position:{x:-2.75,y:.85,z:.36},target:{x:-.22,y:.32,z:.36}},top:{position:{x:-.22,y:3.25,z:.38},target:{x:-.22,y:.24,z:.22}},closeup:{position:{x:-1.16,y:.86,z:1.32},target:{x:-.24,y:.32,z:.58}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Ig({values:i,enabledFulcrums:e,fulcrums:this.fulcrums,grip:s,body:n})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=i.heelTwist??16,o=(i.rollEscape??18)/100,l=e.has("knee_line"),c=e.has("hip_block"),d={pose:ce({pelvisTilt:0,pelvisSide:!l||!c?-o*42:-o*4,spineFlex:8,neckFlex:12,shoulderFlexR:34,shoulderAbductR:-24,elbowFlexR:62,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:62,hipFlexR:48,hipAbductR:-18,kneeFlexR:52,tibiaTwistR:a,ankleFlexR:-18,hipFlexL:64,hipAbductL:30,kneeFlexL:98}),offset:{x:0,y:0,z:0},groundMode:"mat"},u=-(s.thighRadius+r.pelvisHalfDepth+(l?.34:.64)),p={pose:ce({pelvisTilt:44,pelvisTurn:96,pelvisSide:-10,spineFlex:48,neckFlex:12,hipFlexR:78,hipAbductR:-16,kneeFlexR:86,hipFlexL:78,hipAbductL:16,kneeFlexL:86}),offset:{x:u,y:0,z:.66},groundMode:"mat"};return{defender:d,attacker:p}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=Je(s.attackerKg),o=i.getLandmarks(),l=e.getLandmarks(),c=n.has("knee_line"),h=n.has("hip_block"),d=n.has("heel_cup");c?Le(e,"legL",new x(o.kneeR.x+r.thighRadius+a.shinRadius+.18,o.kneeR.y+.16,o.kneeR.z-.12),new x(o.kneeR.x-.08,o.kneeR.y+r.thighRadius+a.thighRadius+.42,o.kneeR.z-.1),{maxFlexDeg:132}):Le(e,"legL",new x(l.hipL.x-.22,.1,l.pelvis.z-.3),new x(o.hipR.x-.34,o.hipR.y+.22,o.hipR.z-.1),{maxFlexDeg:128}),h?Le(e,"legR",new x(o.kneeR.x+r.thighRadius+a.shinRadius+.18,.075,o.kneeR.z+.08),new x(o.kneeR.x-.04,.085,o.kneeR.z+.24),{maxFlexDeg:128}):Le(e,"legR",new x(l.hipR.x-.26,.1,l.pelvis.z+.34),new x(o.kneeR.x-.28,o.kneeR.y+.24,o.kneeR.z+.14),{maxFlexDeg:130});const u=e.getMinGroundY();Number.isFinite(u)&&e.translateWorld(0,.002-u,0);const p=e.getLandmarks();d?(Le(e,"armL",o.heelR.clone().add(new x(-.02,-.02,0)),new x(p.shoulderL.x-.18,o.ankleR.y+.18,o.ankleR.z-.22)),pt(e,"armR",e,"leftWrist",new x(p.shoulderR.x-.18,Math.max(.08,o.ankleR.y-.06),o.ankleR.z+.22),new x(.02,.01,-.02))):(Xe(e,"armR",p.chest.clone().add(new x(.08,-.1,-.12)),new x(p.shoulderR.x-.24,p.chest.y,p.shoulderR.z)),Xe(e,"armL",p.chest.clone().add(new x(-.08,-.1,-.12)),new x(p.shoulderL.x+.24,p.chest.y,p.shoulderL.z)))},activeLimbs:{defender:["legR"],attacker:["legR","legL","armR","armL"],intensity:.8},computeForceArrows(i,e,t,n){const s=i.getLandmarks(),r=(t.heelTwist??16)/45,a=[{origin:{x:s.heelR.x,y:s.heelR.y,z:s.heelR.z},dir:{x:.78,y:.56,z:-.25},length:.2+r*.22,colorHex:15680580}];return n.has("knee_line")&&a.push({origin:{x:s.kneeR.x,y:s.kneeR.y+.04,z:s.kneeR.z},dir:{x:-.82,y:-.52,z:-.2},length:.26,colorHex:3718648}),a},computePadLayout(i,e,t){const n=(t.kneeLock??86)/100;return[{id:"knee_line",label:"膝线夹腿",colorHex:1013358,labelBg:"#0b554f",size:{x:.08,y:.12,z:.16},position:{x:i.hipR.x+(i.kneeR.x-i.hipR.x)*.72,y:i.hipR.y+(i.kneeR.y-i.hipR.y)*.72+.04,z:i.hipR.z+(i.kneeR.z-i.hipR.z)*.72},pairSpreadX:.21-n*.03},{id:"hip_block",label:"髋部阻挡",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.12,z:.16},position:{x:i.hipR.x-.16,y:i.hipR.y+.08,z:i.hipR.z+.1}},{id:"heel_cup",label:"足跟杯扣",colorHex:165063,labelBg:"#0369a1",size:{x:.14,y:.09,z:.13},position:{x:i.heelR.x+.08,y:i.heelR.y+.02,z:i.heelR.z-.08}}]},escapeArrowAnchor(i){return{x:i.kneeR.x-.06,y:i.kneeR.y+.16,z:i.kneeR.z+.06}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3,tibiaTwistR:(e.heelTwist??16)+Math.abs(s)*1.8},escaped:!1}}return{sliderOverrides:{heelTwist:te(e.heelTwist??16,2,n),kneeLock:te(e.kneeLock??86,18,n),rollEscape:te(e.rollEscape??18,92,n)},poseOverlay:{pelvisSide:te(0,-68,n),pelvisTurn:te(0,-24,n),kneeFlexR:te(48,96,n)},escaped:!0}}},zg={id:"kneebar",category:"submission",phaseBadge:"锁",name:"膝十字固",shortLabel:"锁·膝十字固",subtitle:"完整双人实体膝超伸锁 · 髋顶膝盖上方 · 双腿夹紧大腿 · 双臂抱踝",metricMode:"joint",collisionMode:"joint_lock",targetAnatomy:"knee_post",defaultShowAttacker:!0,transitions:[{targetId:"inside_heel_hook",label:"返回足跟勾"}],sliders:[{id:"straighten",label:"伸膝程度",min:0,max:100,step:1,defaultValue:62,unit:"%",leftHint:"屈膝保护",rightHint:"略超伸",description:"越接近伸直，对方腘绳肌屈膝抵抗越无力。",formatValue:i=>`${Math.round(i)}%`},{id:"hipPush",label:"髋顶推",min:0,max:100,step:1,defaultValue:56,unit:"%",leftHint:"不顶推",rightHint:"顶实膝上",description:"髋部支点顶住膝盖上方股骨远端，放大超伸力矩。",requiresFulcrum:"hip_above_knee",disabledReason:"「髋顶膝盖上方」已移除，顶推落空（请塞回恢复）。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"抱踝位置与紧度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"抱太近/松散",rightHint:"抱远端贴紧",description:"力臂拉到脚踝远端并夹紧大腿，才能省力且防止抽腿。",formatValue:i=>`${Math.round(i)}%`},{id:"bendResist",label:"对方屈膝抵抗",min:0,max:100,step:1,defaultValue:22,unit:"%",leftHint:"放松",rightHint:"全力勾腿",description:"对方弯曲膝盖试图把脚抽回身体一侧。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"hip_above_knee",name:"髋顶膝盖上方",shortTag:"顶膝 45",weight:45,defaultEnabled:!0,description:"核心支点：顶在大腿下端靠膝上方，防膝盖偏转卸力。"},{id:"leg_clamp",name:"双腿夹大腿",shortTag:"夹腿 30",weight:30,defaultEnabled:!0,description:"夹紧右大腿限制受技者转膝抽腿。"},{id:"ankle_hug",name:"手臂抱小腿",shortTag:"抱踝 25",weight:25,defaultEnabled:!0,description:"抱牢踝部远端形成长力臂，防止脚跟滑脱。"}],grips:[{id:"two_on_one",name:"二控一",gripFactor:1.14,leverRatio:1,escapeResist:.84,effectText:"双手紧抱脚踝与跟腱远端，力臂最长、最省力。"},{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.04,leverRatio:.9,escapeResist:.78,effectText:"贴胸抱死小腿形成稳固压迫，力臂略短于二控一。"}],defaultGripId:"two_on_one",defaultTightnessForSeal:86,sealOverrides:{bendResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"有支点缺口：对方可转膝离开你的髋部，迅速屈膝抽腿逃出。",escapeBlockedDesc:"髋顶、夹腿、抱踝三支点闭合：小腿无处躲藏，受力无法泄掉。",targetStructureLabel:"右膝后关节囊与韧带群",targetStructureDesc:"膝关节超伸时后侧关节囊与交叉韧带承受牵拉，痛感提醒应及时拍垫。",cameras:{iso:{position:{x:-2.35,y:1.65,z:2.28},target:{x:-.1,y:.42,z:.3}},front:{position:{x:-.1,y:1.02,z:2.75},target:{x:-.1,y:.45,z:.25}},side:{position:{x:-2.65,y:.85,z:.3},target:{x:-.1,y:.42,z:.3}},top:{position:{x:-.1,y:2.95,z:.55},target:{x:-.1,y:.28,z:.26}},closeup:{position:{x:-1.16,y:1.02,z:1.12},target:{x:-.12,y:.48,z:.42}}},evaluate(i,e,t,n){const s=this.grips.find(o=>o.id===t)??this.grips[0],r=i.straighten??62,a=e.has("hip_above_knee");return Go({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"hip_above_knee",grip:s,body:n,tightness:i.tightness??78,primaryDrive:r,secondaryDrive:a?i.hipPush??56:0,resist:i.bendResist??22,resistLeverage:1-(r-15)/80,baseLever:2.6,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"右膝后囊与韧带示意受力已超限，训练中应立刻拍垫松手！",keyGap:"缺少“髋顶膝盖上方”，膝盖无支点，对方能转膝抽腿逃出。",looseGap:"抱踝与夹腿偏松，对方有机会屈膝把脚收回去。",otherGap:"双腿夹紧或抱踝未闭合，仍有转腿卸力余量。",noThreat:"右腿仍较弯曲，腘绳肌处于强势保护区间。",forming:"三支点闭合！继续微收抱踝或轻顶髋部即可完成。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=(i.straighten??62)/100,o=(i.bendResist??22)/100,l=e.has("hip_above_knee"),c=Math.max(-10,te(78,-10,a)+o*28*(1-a*.85)),h={pose:ce({pelvisTilt:0,spineFlex:6,neckFlex:12,shoulderFlexR:32,shoulderAbductR:-22,elbowFlexR:76,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:l?90:76,hipAbductR:-6,kneeFlexR:c,ankleFlexR:-18,hipFlexL:52,hipAbductL:22,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},d=s.thighLen*.55+r.pelvisHalfDepth+(l?.22:.62),u={pose:ce({pelvisTilt:72,pelvisTurn:180,spineFlex:12,hipFlexR:82,hipAbductR:-20,kneeFlexR:86,hipFlexL:82,hipAbductL:20,kneeFlexL:86}),offset:{x:-s.pelvisHalfWidth*.6,y:0,z:d},groundMode:"mat"};return{defender:h,attacker:u}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=i.getLandmarks(),o=n.has("leg_clamp"),l=n.has("ankle_hug"),c=o?r.thighRadius+.04:r.thighRadius+.28;Xe(e,"legR",new x(a.hipR.x+c,.14,a.hipR.z+.06),new x(a.hipR.x+c+.12,a.hipR.y+.28,a.hipR.z+.18),128),Xe(e,"legL",new x(a.hipR.x-c,.14,a.hipR.z+.06),new x(a.hipR.x-c-.12,a.hipR.y+.28,a.hipR.z+.18),128);const h=e.getMinGroundY();Number.isFinite(h)&&e.translateWorld(0,.002-h,0);const d=e.getLandmarks();l?(Xe(e,"armR",a.ankleR.clone().add(new x(.04,-.02,0)),new x(a.ankleR.x+.28,a.ankleR.y+.02,d.chest.z)),Xe(e,"armL",a.ankleR.clone().add(new x(-.04,.02,0)),new x(a.ankleR.x-.28,a.ankleR.y+.02,d.chest.z))):(Xe(e,"armR",d.chest.clone().add(new x(.14,-.1,-.14)),new x(d.shoulderR.x+.24,d.chest.y,d.shoulderR.z)),Xe(e,"armL",d.chest.clone().add(new x(-.14,-.1,-.14)),new x(d.shoulderL.x-.24,d.chest.y,d.shoulderL.z)))},activeLimbs:{defender:["legR"],attacker:["armR","armL","legR","legL"],intensity:.76},computeForceArrows(i,e,t,n){const s=i.getLandmarks(),r=K((t.straighten??62)/100,0,1),a=K((t.hipPush??56)/100,0,1),o=[{origin:{x:s.ankleR.x,y:s.ankleR.y,z:s.ankleR.z},dir:{x:0,y:-.92,z:.38},length:.22+r*.2,colorHex:15680580}];return n.has("hip_above_knee")&&o.push({origin:{x:s.kneeR.x,y:s.kneeR.y-.04,z:s.kneeR.z-.06},dir:{x:0,y:.94,z:-.34},length:.18+a*.18,colorHex:3718648}),o},computePadLayout(i,e,t){const n=(t.tightness??78)/100;return[{id:"hip_above_knee",label:"髋顶膝上",colorHex:1013358,labelBg:"#0b554f",size:{x:.16,y:.09,z:.14},position:{x:i.kneeR.x,y:i.kneeR.y-.04,z:i.kneeR.z-.14}},{id:"leg_clamp",label:"夹腿",colorHex:165063,labelBg:"#0369a1",size:{x:.075,y:.12,z:.13},position:{x:i.hipR.x+(i.kneeR.x-i.hipR.x)*.52,y:i.hipR.y+(i.kneeR.y-i.hipR.y)*.52,z:i.hipR.z+(i.kneeR.z-i.hipR.z)*.52},pairSpreadX:.175-n*.04},{id:"ankle_hug",label:"抱踝控跟",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.1,z:.12},position:{x:i.ankleR.x,y:i.ankleR.y,z:i.ankleR.z+.1}}]},escapeArrowAnchor(i){return{x:i.ankleR.x-.06,y:i.ankleR.y+.08,z:i.ankleR.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{hipTwistR:s*4},escaped:!1}}return{sliderOverrides:{straighten:te(e.straighten??62,14,n),hipPush:te(e.hipPush??56,10,n),bendResist:te(e.bendResist??22,92,n)},poseOverlay:{hipTwistR:te(0,32,n),kneeFlexR:te(12,98,n)},escaped:!0}}},Ug={id:"side_control_pin",category:"pinning",phaseBadge:"压",name:"侧控压制",shortLabel:"压·侧控压制",subtitle:"上位压制困人：胸压胸接地 · 枕头手扭头 · 封髋膝楔（按双方体型动态贴合防穿模）",metricMode:"pin",collisionMode:"top_pin",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"double_leg",label:"返回抱腿摔"},{targetId:"americana",label:"美式肩锁"},{targetId:"kimura",label:"木村锁"},{targetId:"mount_pin",label:"骑乘压制"}],sliders:[{id:"chestWeight",label:"胸肩下沉压重",min:0,max:100,step:1,defaultValue:82,unit:"%",leftHint:"撑起留缝",rightHint:"脚趾蹬地砸胸",description:"压重不是凌空平板支撑，而是双膝与脚趾扎实踩垫、胸口贴死对方胸口。",formatValue:i=>`${Math.round(i)}%`},{id:"crossface",label:"枕头手扭头度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"头部正中",rightHint:"下巴拧离上位",description:"手臂枕住后颈并用肩部把对方脸扭向外侧：无法面向你，就很难起桥虾行逃出！",requiresFulcrum:"crossface_wedge",disabledReason:"「枕头手压脸扭头」已移除，下位者可转回看你并起桥虾行。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"封堵肘膝缝隙",min:0,max:100,step:1,defaultValue:80,unit:"%",leftHint:"空出大洞",rightHint:"贴死无隙",description:"收紧近侧膝盖贴髋、远侧腋下兜紧，不给对方插回右膝。",formatValue:i=>`${Math.round(i)}%`},{id:"bridgeEscape",label:"下位架肘起桥挣扎",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"平躺放松",rightHint:"全力起桥虾行",description:"模拟下方选手用近侧框架顶胸、起桥虾行把右膝塞回中间。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"crossface_wedge",name:"枕头手压脸扭头",shortTag:"扭头 40",weight:40,defaultEnabled:!0,description:"最关键锁困楔：让下位者脊柱扭曲、脸朝外，移除后他立刻能转回起桥。"},{id:"hip_knee_wedge",name:"近侧封髋膝楔",shortTag:"封髋 35",weight:35,defaultEnabled:!0,description:"上位右膝死死顶住对方右髋外侧，挡死膝盖插回通道。"},{id:"far_underhook",name:"远侧腋下控制",shortTag:"远腋 25",weight:25,defaultEnabled:!0,description:"上位右臂兜住对方远侧腋下防止对方侧身逃向身后。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.14,leverRatio:1,escapeResist:.86,effectText:"枕头手与远侧腋下手掌扣紧掌扣，下位者很难顶开胸口制造空间。"},{id:"kimura_grip",name:"四字木村握",gripFactor:1.04,leverRatio:.94,escapeResist:.8,effectText:"控制近侧手腕兼顾威胁，方便直接切入木村锁或美式肩锁。"},{id:"c_clamp",name:"单手搭肩",gripFactor:.72,leverRatio:.78,escapeResist:.44,effectText:"没有扣紧双臂形成夹角，下位者很容易起桥插回防守腿。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{chestWeight:88,crossface:85,bridgeEscape:20},escapeSafetyNote:"侧控练习重点在于“制造缝隙+面向对方”，压制死时别硬用脖子扭挣。",escapeOpenDesc:"拔掉「枕头手」或「封髋膝楔」：受技者能转头面向你，起桥把右膝插回恢复防守！",escapeBlockedDesc:"三楔全闭且胸肩砸实：下位者脸被扭向外、髋被顶死，只能在原地小幅挺桥滚不动。",targetStructureLabel:"下位者颈胸旋转轴与近侧髋缝",targetStructureDesc:"当“枕头手扭头”与“封髋膝楔”同时封堵，下位者无法形成起桥虾行的连贯发力链。",cameras:{iso:{position:{x:-2.35,y:1.75,z:2.05},target:{x:-.18,y:.25,z:-.05}},front:{position:{x:-.18,y:.98,z:2.55},target:{x:-.18,y:.24,z:-.05}},side:{position:{x:-2.7,y:.65,z:-.05},target:{x:-.18,y:.24,z:-.05}},top:{position:{x:-.18,y:2.95,z:.2},target:{x:-.18,y:.2,z:-.05}},closeup:{position:{x:-1.18,y:.95,z:.92},target:{x:-.12,y:.26,z:-.15}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Cr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"crossface_wedge",grip:s,body:n,driveA:i.chestWeight??82,driveB:e.has("crossface_wedge")?i.crossface??78:0,tightness:i.tightness??80,resist:i.bridgeEscape??26,targetStructureLabel:this.targetStructureLabel,mode:"pin",notes:{keyGap:"缺少“枕头手压脸扭头”，下位者可以转回脸面向你，迅速起桥虾行逃出！",otherGap:"封髋膝楔或远侧腋下有缺口，下位者有机会把膝盖塞回腰腹恢复防守。",looseGap:"肘膝缝隙封堵过松，对方可趁隙造空间插腿。",noThreat:"压重尚轻，先沉低重心并把肩膀压到下巴侧边。",forming:"三大压制楔全部锁死！下位者无法面向你、也插不进膝盖，可顺势转美式肩锁或骑乘。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.chestWeight??82)/100,0,1),o=K((i.crossface??78)/100,0,1),l=K((i.tightness??80)/100,0,1),c=K((i.bridgeEscape??26)/100,0,1),h=e.has("crossface_wedge"),d=e.has("hip_knee_wedge"),u=h?te(10,52,o):te(0,-18,c),p=c*(h&&d?.025:.11),g={pose:ce({pelvisTilt:0,pelvisSide:c*(h&&d?-3:-20),spineFlex:4,neckTurn:u,neckFlex:h?8:14,shoulderFlexR:46,shoulderAbductR:-28,elbowFlexR:84,shoulderFlexL:42,shoulderAbductL:24,elbowFlexL:82,hipFlexR:d?52:76+c*20,hipAbductR:-18,kneeFlexR:88,hipFlexL:58,hipAbductL:16,kneeFlexL:88}),offset:{x:0,y:p,z:0},groundMode:"mat"},_=s.chestHalfDepth*2+.02+p,m=te(.11,0,a),f=_+r.chestHalfDepth*.85+m,w=-(s.chestHalfWidth+r.chestHalfDepth*te(.65,.25,l)),R={pose:ce({pelvisTilt:180-te(4,14,a),pelvisTurn:90,spineFlex:-6,neckFlex:12,shoulderFlexL:56,shoulderAbductL:20,elbowFlexL:78,shoulderFlexR:56,shoulderAbductR:-20,elbowFlexR:78,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:34,hipAbductL:24,kneeFlexL:58}),offset:{x:w,y:f,z:-.14},groundMode:"pin_contact"};return{defender:g,attacker:R}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("crossface_wedge"),c=n.has("hip_knee_wedge"),h=n.has("far_underhook"),d=K((t.tightness??80)/100,0,1),u=c?new x(a.hipR.x-r.pelvisHalfWidth-.05,.075,a.hipR.z-.02):new x(o.hipR.x-.34,.075,a.hipR.z+.16);Xe(e,"legR",new x(u.x-.34,.06,u.z+.18),new x(u.x,.12,u.z),118),Xe(e,"legL",new x(o.hipL.x-.52,.06,a.chest.z-.36-(1-d)*.1),new x(o.hipL.x-.32,.14,a.chest.z-.28),95);const p=l?new x(a.shoulderL.x+.04,.08,a.neck.z-.06):new x(o.shoulderL.x+.1,.2,a.head.z-.24);Xe(e,"armL",p,new x(a.head.x-r.headRadius-.18,.24,a.head.z-.18));const g=h?new x(a.shoulderL.x+.06,a.shoulderL.y+.02,a.chest.z+.16):new x(o.shoulderR.x-.12,.2,a.pelvis.z+.22);Xe(e,"armR",g,new x(a.chest.x,a.chest.y+.28,a.chest.z+.3));const _=e.getLandmarks();Xe(i,"armR",new x(_.chest.x+.06,_.chest.y+.04,_.chest.z+.1),new x(a.shoulderR.x-.28,a.shoulderR.y+.22,a.shoulderR.z+.24)),Xe(i,"armL",new x(_.shoulderL.x,_.shoulderL.y+.08,a.chest.z+.08),new x(a.shoulderL.x+.28,a.shoulderL.y+.18,a.chest.z+.18)),e.clampToMat(.002)},activeLimbs:{defender:["head","armR"],attacker:["torso","armL","armR"],intensity:.66},computeForceArrows(i,e,t,n){const s=i.getLimbMidpointWorld("torso"),r=i.getAnchorWorldPosition("neckLeft"),a=K((t.chestWeight??82)/100,0,1),o=K((t.crossface??78)/100,0,1),l=[{origin:{x:s.x,y:s.y+.08,z:s.z},dir:{x:0,y:-1,z:0},length:.22+a*.18,colorHex:3718648}];return n.has("crossface_wedge")&&l.push({origin:{x:r.x,y:r.y,z:r.z},dir:{x:.85,y:-.25,z:-.45},length:.2+o*.18,colorHex:16096779}),l},computePadLayout(i){return[{id:"crossface_wedge",label:"枕头手扭头",colorHex:1013358,labelBg:"#0b554f",size:{x:.2,y:.09,z:.14},position:{x:i.head.x-.14,y:i.head.y+.06,z:i.neck.z-.04}},{id:"hip_knee_wedge",label:"封髋膝楔",colorHex:165063,labelBg:"#0369a1",size:{x:.14,y:.14,z:.18},position:{x:i.hipR.x-.18,y:i.hipR.y+.08,z:i.hipR.z+.08}},{id:"far_underhook",label:"远侧腋控",colorHex:4405450,labelBg:"#312e81",size:{x:.14,y:.11,z:.18},position:{x:i.shoulderL.x+.14,y:i.shoulderL.y+.08,z:i.chest.z}}]},escapeArrowAnchor(i){return{x:i.hipR.x-.04,y:i.hipR.y+.12,z:i.hipR.z+.22}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3.5,hipFlexR:52+Math.abs(s)*3},escaped:!1}}return{sliderOverrides:{chestWeight:te(e.chestWeight??82,24,n),tightness:te(e.tightness??80,22,n),bridgeEscape:te(e.bridgeEscape??26,95,n)},poseOverlay:{pelvisSide:te(0,-34,n),neckTurn:te(20,-24,n),hipFlexR:te(54,106,n),kneeFlexR:te(86,114,n)},attackerOffsetDelta:{x:-.28*n,y:.14*n},defenderOffsetDelta:{x:.14*n},escaped:!0}}},Dh={id:"mount_pin",category:"pinning",phaseBadge:"压",name:"骑乘压制",shortLabel:"压·骑乘压制",subtitle:"骑乘从低到高：按双方体型动态贴合胸腹 · 双膝着地夹肋（消除黑缝与穿模）",metricMode:"pin",collisionMode:"top_pin",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"返回侧控"},{targetId:"armbar",label:"十字固"},{targetId:"americana",label:"美式肩锁"},{targetId:"triangle",label:"三角绞"}],sliders:[{id:"mountHeight",label:"骑乘上移高度",min:0,max:100,step:1,defaultValue:74,unit:"%",leftHint:"低骑在髋",rightHint:"高骑进腋窝",description:"低骑容易被起桥掀翻；一旦爬升到腋窝上方（高骑），下位者起桥大幅失效！",formatValue:i=>i<35?`低骑 ${Math.round(i)}%`:i<72?`中骑 ${Math.round(i)}%`:`高骑 ${Math.round(i)}%`},{id:"tightness",label:"双膝夹肋与沉重心",min:0,max:100,step:1,defaultValue:80,unit:"%",leftHint:"双膝敞开",rightHint:"夹紧肋骨",description:"膝盖贴紧双方体型外缘并沉下髋部重心，剥夺骨盆转动空间。",formatValue:i=>`${Math.round(i)}%`},{id:"armWalk",label:"撬肘上移高度",min:0,max:100,step:1,defaultValue:68,unit:"%",leftHint:"对方肘贴肋",rightHint:"手肘被撬过肩",description:"把下位者的手肘撬离身体沿垫面上滑，既剥夺肘膝逃脱，又暴露十字固与肩锁。",formatValue:i=>`${Math.round(i)}%`},{id:"upaResist",label:"下位起桥肘逃发力",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"平躺放松",rightHint:"全力起桥",description:"下位者挺髋起桥配合肘膝逃脱（体重差越大效果差异越显著）。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"knee_clamp",name:"双膝夹肋封腋",shortTag:"夹腋 40",weight:40,defaultEnabled:!0,description:"封住手臂回撤与侧身旋转空间。"},{id:"wide_post",name:"宽手撑地基面",shortTag:"撑基 35",weight:35,defaultEnabled:!0,description:"双手宽撑垫面防被起桥（Upa）向侧面掀翻，移除后起桥立刻成功！"},{id:"grapevine",name:"脚背勾腿压髋",shortTag:"勾腿 25",weight:25,defaultEnabled:!0,description:"脚背或小腿内收紧贴对方大腿外侧，防对方抬脚踩垫起桥。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.85,effectText:"配合头胸贴近控制颈部与单臂，重心极稳。"},{id:"two_on_one",name:"二控一",gripFactor:1.06,leverRatio:.96,escapeResist:.8,effectText:"双手压制一侧手腕撬离肋部，随时切入美式肩锁或十字固。"},{id:"c_clamp",name:"单手撑垫",gripFactor:.78,leverRatio:.82,escapeResist:.56,effectText:"另一侧手悬空时容易被对方抱臂起桥带翻。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{mountHeight:86,armWalk:78,upaResist:20},escapeSafetyNote:"骑乘起桥逃脱需先封住同侧手腕再起桥，避免双手直伸给对方十字固。",escapeOpenDesc:"去掉「宽手撑地基面」或处于低骑/轻对重：下位者一记起桥（Upa）即可掀翻！",escapeBlockedDesc:"高骑双膝夹腋、宽手撑基、勾腿全闭：下位者起桥无法传递到上面肩线。",targetStructureLabel:"下位者双髋起桥支点与腋窝空间",targetStructureDesc:"骑乘点越靠近腋窝，对方髋部起桥所能产生的顶翻力矩越小。",cameras:{iso:{position:{x:-2.35,y:1.82,z:2.15},target:{x:0,y:.34,z:-.05}},front:{position:{x:0,y:.88,z:2.55},target:{x:0,y:.34,z:-.05}},side:{position:{x:-2.65,y:.86,z:-.04},target:{x:0,y:.32,z:-.05}},top:{position:{x:0,y:3.05,z:.22},target:{x:0,y:.26,z:0}},closeup:{position:{x:-1.15,y:.92,z:1.05},target:{x:0,y:.36,z:-.1}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Cr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"wide_post",grip:s,body:n,driveA:i.mountHeight??74,driveB:i.armWalk??68,tightness:i.tightness??80,resist:i.upaResist??26,targetStructureLabel:this.targetStructureLabel,mode:"pin",notes:{keyGap:"缺少“宽手撑地基面”，下位者可以向无支撑一侧起桥掀翻（Upa）。",otherGap:"双膝夹腋或勾腿缺失，对方容易用肘膝逃脱把腿抽回防守。",looseGap:"双膝夹肋偏松，低骑位置起桥非常有效。",noThreat:"骑乘控制尚未压紧，先稳住双手支撑并逐步向上爬骑。",forming:"高骑锁死完成！双臂已被孤立，可顺势进攻十字固、美式肩锁或三角绞。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.mountHeight??74)/100,0,1),o=K((i.upaResist??26)/100,0,1),l=e.has("wide_post"),c={pose:ce({pelvisTilt:0,pelvisSide:o*(l?-4:-22),spineFlex:4,neckFlex:10,shoulderFlexR:34,shoulderAbductR:-24,elbowFlexR:72,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:72,hipFlexR:54,hipAbductR:-14,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:o*(l&&a>.6?.02:.14),z:0},groundMode:"mat"},d=s.chestHalfDepth*2+.01+c.offset.y+r.pelvisHalfDepth*.82,u=te(.14,-.22*s.lenScale,a),p={pose:ce({pelvisTilt:90+te(16,42,a),pelvisTurn:180,spineFlex:te(14,24,a),neckFlex:-12,shoulderFlexR:62,shoulderAbductR:-32,elbowFlexR:28,shoulderFlexL:62,shoulderAbductL:32,elbowFlexL:28,hipFlexR:74,hipAbductR:-44,kneeFlexR:92,hipFlexL:74,hipAbductL:44,kneeFlexL:92}),offset:{x:0,y:d,z:u},groundMode:"pin_contact"};return{defender:c,attacker:p}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=Je(s.attackerKg),o=i.getLandmarks(),l=e.getLandmarks(),c=K((t.tightness??80)/100,0,1),h=K((t.armWalk??68)/100,0,1),d=n.has("knee_clamp"),u=n.has("wide_post"),p=n.has("grapevine"),g=r.chestHalfWidth+a.thighRadius+te(.16,.02,d?c:.15),_=o.pelvis.z+(p?.28:.1),m=p?r.pelvisHalfWidth+a.shinRadius+.08:g+.14;Xe(e,"legR",new x(m,.055,_),new x(g,.12,l.pelvis.z-.18),118),Xe(e,"legL",new x(-m,.055,_),new x(-g,.12,l.pelvis.z-.18),118);const f=r.chestHalfWidth+.26,w=o.head.z-.04;u?(Xe(e,"armR",new x(f,.045,w),new x(f+.18,.36,l.shoulderR.z+.06)),Xe(e,"armL",new x(-f,.045,w),new x(-f-.18,.36,l.shoulderL.z+.06))):(Xe(e,"armR",new x(r.chestHalfWidth*.55,l.chest.y-.14,o.chest.z-.12),new x(f,.42,l.shoulderR.z)),Xe(e,"armL",new x(-r.chestHalfWidth*.55,l.chest.y-.14,o.chest.z-.12),new x(-f,.42,l.shoulderL.z)));const R=te(o.chest.z+.16,o.head.z-.16,h),M=te(r.chestHalfWidth*.58,r.chestHalfWidth+.18,h),P=te(r.chestHalfDepth*2+.04,.06,h);Xe(i,"armR",new x(-M,P,R),new x(-r.chestHalfWidth-.14,te(.14,.08,h),o.shoulderR.z-.06)),Xe(i,"armL",new x(M,P,R),new x(r.chestHalfWidth+.14,te(.14,.08,h),o.shoulderL.z-.06)),e.clampToMat(.002)},activeLimbs:{defender:["torso","armR","armL"],attacker:["legR","legL","torso"],intensity:.68},computeForceArrows(i,e,t,n){const s=i.getLimbMidpointWorld("torso"),r=K((t.mountHeight??74)/100,0,1),a=K((t.armWalk??68)/100,0,1),o=[{origin:{x:s.x,y:s.y+.1,z:s.z},dir:{x:0,y:-1,z:0},length:.22+r*.18,colorHex:3718648}];return n.has("knee_clamp")&&o.push({origin:{x:i.getAnchorWorldPosition("rightRibs").x,y:s.y,z:s.z},dir:{x:.9,y:.25,z:-.35},length:.18+a*.16,colorHex:16096779}),o},computePadLayout(i){return[{id:"knee_clamp",label:"夹腋",colorHex:1013358,labelBg:"#0b554f",size:{x:.09,y:.14,z:.18},position:{x:i.chest.x,y:i.chest.y+.12,z:i.chest.z-.06},pairSpreadX:.24},{id:"wide_post",label:"撑基",colorHex:165063,labelBg:"#0369a1",size:{x:.12,y:.07,z:.14},position:{x:i.head.x,y:.08,z:i.head.z-.04},pairSpreadX:.42},{id:"grapevine",label:"勾腿压髋",colorHex:4405450,labelBg:"#312e81",size:{x:.32,y:.08,z:.11},position:{x:i.pelvis.x,y:i.pelvis.y+.12,z:i.pelvis.z+.28}}]},escapeArrowAnchor(i){return{x:i.pelvis.x-.28,y:i.pelvis.y+.18,z:i.pelvis.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*4},escaped:!1}}return{sliderOverrides:{mountHeight:te(e.mountHeight??74,18,n),tightness:te(e.tightness??80,22,n),upaResist:te(e.upaResist??26,95,n)},poseOverlay:{pelvisSide:te(0,-48,n),pelvisTurn:te(0,-14,n)},attackerOffsetDelta:{x:-.34*n,y:-.04*n},escaped:!0}}},kh={id:"americana",category:"submission",phaseBadge:"锁",name:"美式肩锁",shortLabel:"锁·美式肩锁",subtitle:"完整双人实体肩外旋锁：接地侧控压胸 + 钉腕垫面 + 臂下四字扣腕",metricMode:"joint",collisionMode:"top_pin",targetAnatomy:"shoulder_ant",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"返回侧控"},{targetId:"mount_pin",label:"返回骑乘"},{targetId:"kimura",label:"木村锁"},{targetId:"armbar",label:"十字固"}],sliders:[{id:"wristDrag",label:"手腕沿地面拖向髋",min:0,max:100,step:1,defaultValue:62,unit:"%",leftHint:"远离髋部",rightHint:"拖近腰侧",description:"保持前臂贴地往髋部拖，同时抬高肘部形成强烈的肩外旋杠杆。",formatValue:i=>`${Math.round(i)}%`},{id:"elbowLift",label:"抬肘高度",min:0,max:100,step:1,defaultValue:56,unit:"%",leftHint:"肘部贴垫",rightHint:"肘部抬离垫",description:"只有手腕被钉死在垫面上时，抬高肘尖才能放大肩前囊旋拧应力。",requiresFulcrum:"wrist_pin",disabledReason:"「手腕钉地」支点已移除，抬肘无法形成肩外旋杠杆。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"胸压固定紧度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"有大空隙",rightHint:"压死肩胸",description:"胸压越紧，受技者越难靠起桥转肩让手肘贴回肋骨。",formatValue:i=>`${Math.round(i)}%`},{id:"beltResist",label:"对方抓腰带/贴肘抵抗",min:0,max:100,step:1,defaultValue:22,unit:"%",leftHint:"放松",rightHint:"全力缩肘",description:"对方试图把手肘收紧肋侧或用另一手帮抓腕解套。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"wrist_pin",name:"手腕钉地",shortTag:"钉腕 35",weight:35,defaultEnabled:!0,description:"核心支点：把右手腕钉死在垫面，移除后抬肘只会跟着抬手毫无扭矩。"},{id:"chest_pin",name:"胸压锁肩",shortTag:"胸压 35",weight:35,defaultEnabled:!0,description:"压住躯干防止起桥转身卸力。"},{id:"fig4_under",name:"臂下四字扣",shortTag:"四字 30",weight:30,defaultEnabled:!0,description:"从对方上臂下方穿过扣住自己手腕，稳固提供抬肘发力轴。"}],grips:[{id:"kimura_grip",name:"四字木村握",gripFactor:1.15,leverRatio:1,escapeResist:.86,effectText:"双手互锁成四字钢架，把自身躯干力量直接导入对方肩关节。"},{id:"c_clamp",name:"单手 C 型",gripFactor:.72,leverRatio:.82,escapeResist:.44,effectText:"单手按腕难以锁住外旋扭矩，容易被对手伸臂抽回。"}],defaultGripId:"kimura_grip",defaultTightnessForSeal:86,sealOverrides:{beltResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"去掉「手腕钉地」或「胸压锁肩」：受技者能起桥把肘收贴身体逃出。",escapeBlockedDesc:"钉腕、胸压、四字扣全闭：手肘无法缩回，肩部前囊受力随拖拉直线攀升。",targetStructureLabel:"右肩前关节囊 / 肩袖外旋受拉区",targetStructureDesc:"肩部过度外展叠加外旋时，前囊与胸大肌止点先产生明显痛感预警。",cameras:{iso:{position:{x:-.95,y:1.92,z:-1.78},target:{x:-.3,y:.22,z:-.36}},front:{position:{x:-.24,y:1.05,z:-2.42},target:{x:-.3,y:.24,z:-.34}},side:{position:{x:-2.65,y:.85,z:-.32},target:{x:-.3,y:.24,z:-.32}},top:{position:{x:-.28,y:2.75,z:-.1},target:{x:-.28,y:.22,z:-.3}},closeup:{position:{x:-.52,y:1.24,z:-1.24},target:{x:-.4,y:.18,z:-.44}}},evaluate(i,e,t,n){const s=this.grips.find(a=>a.id===t)??this.grips[0],r=e.has("wrist_pin");return Go({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"wrist_pin",grip:s,body:n,tightness:i.tightness??78,primaryDrive:i.wristDrag??62,secondaryDrive:r?i.elbowLift??56:0,resist:i.beltResist??22,resistLeverage:1-(i.wristDrag??62)/115,baseLever:2.5,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"右肩前关节囊已超耐受，请立刻拍垫松手！",keyGap:"缺少“手腕钉地”，抬肘时前臂跟着抬起，无法产生肩外旋力矩。",looseGap:"胸压偏松，对方有机会起桥转身把肘贴回肋骨。",otherGap:"四字扣或胸压缺口，对方可抓手腕顺势伸直手臂解套。",noThreat:"拖腕角度与抬肘高度较低，肩关节仍在安全活动度内。",forming:"三支点闭合！顺垫面缓慢将手腕拖近髋侧即可完成。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.wristDrag??62)/100,0,1),o=K((i.elbowLift??56)/100,0,1),l=e.has("wrist_pin"),c=e.has("chest_pin"),h={pose:ce({pelvisTilt:0,spineFlex:4,neckFlex:8,shoulderFlexR:te(22,42,l?o:.2),shoulderAbductR:te(-68,-94,a),shoulderTwistR:l?te(-16,-64,a):-10,elbowFlexR:90,forearmTwistR:20,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:54,hipAbductR:-14,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},d=s.chestHalfDepth*2+.02,u={pose:ce({pelvisTilt:162,pelvisTurn:90,spineFlex:14,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:c?-(s.chestHalfWidth+r.chestHalfDepth+.3):-(s.chestHalfWidth+.68),y:d+r.chestHalfDepth*(c?.72:1.25),z:te(-.46,-.6,a)},groundMode:"pin_contact"};return{defender:h,attacker:u}},applyPostPoseIK(i,e,t,n){const s=i.getLandmarks(),r=e.getLandmarks(),a=n.has("wrist_pin"),o=n.has("fig4_under");Le(e,"legR",new x(r.hipR.x-.36,.065,s.hipR.z+.14),new x(r.hipR.x-.14,.14,s.hipR.z),{maxFlexDeg:118}),Le(e,"legL",new x(r.hipL.x-.42,.065,s.chest.z-.34),new x(r.hipL.x-.22,.14,s.chest.z-.24),{maxFlexDeg:96});const l=e.getMinGroundY();Number.isFinite(l)&&e.translateWorld(0,.002-l,0);const c=e.getLandmarks();a?pt(e,"armL",i,"rightWrist",new x(s.elbowR.x-.2,Math.max(.24,s.elbowR.y+.16),s.head.z-.22),new x(0,.025,0)):Le(e,"armL",c.chest.clone().add(new x(-.1,-.06,-.18)),new x(s.elbowR.x-.18,.22,s.head.z-.16)),o?pt(e,"armR",e,"leftWrist",new x(s.elbowR.x-.14,Math.max(.08,s.elbowR.y-.1),s.elbowR.z+.24),new x(0,-.015,.02)):Le(e,"armR",c.shoulderR.clone().add(new x(.16,-.1,.14)),new x(s.elbowR.x-.08,.08,s.elbowR.z+.16))},activeLimbs:{defender:["armR"],attacker:["armL","armR","torso"],intensity:.72},computeForceArrows(i,e,t,n){const s=i.getAnchorWorldPosition("rightWrist"),r=i.getLandmarks().elbowR,a=K((t.wristDrag??62)/100,0,1),o=K((t.elbowLift??56)/100,0,1),l=[{origin:{x:s.x,y:s.y,z:s.z},dir:{x:0,y:-.28,z:.96},length:.22+a*.2,colorHex:15680580}];return n.has("wrist_pin")&&l.push({origin:{x:r.x,y:r.y,z:r.z},dir:{x:-.1,y:.96,z:-.25},length:.18+o*.2,colorHex:16096779}),l},computePadLayout(i){return[{id:"wrist_pin",label:"手腕钉地",colorHex:1013358,labelBg:"#0b554f",size:{x:.14,y:.08,z:.14},position:{x:i.wristR.x,y:Math.max(.05,i.wristR.y+.06),z:i.wristR.z}},{id:"chest_pin",label:"胸压锁肩",colorHex:4405450,labelBg:"#312e81",size:{x:.28,y:.09,z:.16},position:{x:i.chest.x-.04,y:i.chest.y+.16,z:i.chest.z}},{id:"fig4_under",label:"四字扣",colorHex:165063,labelBg:"#0369a1",size:{x:.13,y:.09,z:.13},position:{x:i.elbowR.x,y:i.elbowR.y-.05,z:i.elbowR.z}}]},escapeArrowAnchor(i){return{x:i.elbowR.x-.08,y:i.elbowR.y+.12,z:i.elbowR.z+.08}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3},escaped:!1}}return{sliderOverrides:{wristDrag:te(e.wristDrag??62,14,n),elbowLift:te(e.elbowLift??56,10,n),beltResist:te(e.beltResist??22,92,n)},poseOverlay:{shoulderAbductR:te(-90,-24,n),shoulderTwistR:te(-72,0,n),pelvisSide:te(0,-26,n)},escaped:!0}}},Ih={id:"kimura",category:"submission",phaseBadge:"锁",name:"木村锁",shortLabel:"锁·木村锁",subtitle:"完整双人实体肩内旋锁：上位锁肩 + 四字木村握扣腕 + 推向后背",metricMode:"joint",collisionMode:"top_pin",targetAnatomy:"shoulder_post",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"返回侧控"},{targetId:"armbar",label:"十字固"},{targetId:"rnc",label:"拿背裸绞"}],sliders:[{id:"behindBack",label:"手腕往背后送",min:0,max:100,step:1,defaultValue:62,unit:"%",leftHint:"贴近腹侧",rightHint:"送至背脊后",description:"维持肘部弯曲 90° 并把手腕推向后枕/肩胛方向，驱动肩关节极限内旋。",formatValue:i=>`${Math.round(i)}%`},{id:"elbowFlare",label:"手肘离身距离",min:0,max:100,step:1,defaultValue:56,unit:"%",leftHint:"贴紧肋骨",rightHint:"外展抬高",description:"把肘尖拉离身体，让肩袖无法借肋骨支撑。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"肩部固定紧度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"肩可跟转",rightHint:"钉死肩线",description:"压稳肩胛防止受技者整个人侧滚泄力。",formatValue:i=>`${Math.round(i)}%`},{id:"beltResist",label:"对方抓裤腰/伸臂抵抗",min:0,max:100,step:1,defaultValue:22,unit:"%",leftHint:"放松",rightHint:"死抓裤腰",description:"经典木村防法：抓自己裤腰/大腿或全力伸直手臂。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"fig4_lock",name:"四字握锁腕肘",shortTag:"四字 40",weight:40,defaultEnabled:!0,description:"核心支点：牢牢锁住腕部，移除后手臂立刻伸直脱逃。"},{id:"shoulder_pin",name:"肩部固定",shortTag:"锁肩 35",weight:35,defaultEnabled:!0,description:"压死肩胛与上胸，阻断受技者顺势翻滚。"},{id:"leg_torso",name:"腿控躯干",shortTag:"控身 25",weight:25,defaultEnabled:!0,description:"双腿夹腰或压背防对方拉远距离。"}],grips:[{id:"kimura_grip",name:"四字木村握",gripFactor:1.16,leverRatio:1,escapeResist:.88,effectText:"正宗四字木村把位：抓腕 + 反手兜肘锁腕，旋转力矩极强。"},{id:"two_on_one",name:"二控一",gripFactor:.9,leverRatio:.88,escapeResist:.65,effectText:"过渡控腕不错，但缺乏四字杠杆闭合，容易被伸直甩开。"}],defaultGripId:"kimura_grip",defaultTightnessForSeal:86,sealOverrides:{beltResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"去掉「四字握」或「肩部固定」：受技者能伸直手臂或顺势滚身解套。",escapeBlockedDesc:"四字握、锁肩、控身闭合：肘弯 90° 被锁死在背后，内旋应力直线攀升。",targetStructureLabel:"右肩后关节囊 / 内旋肌腱受拉区",targetStructureDesc:"肩关节向后内旋超过常人约 70° 后，后关节囊与喙突周边负荷快速上升。",cameras:{iso:{position:{x:.38,y:1.88,z:1.98},target:{x:-.26,y:.28,z:-.22}},front:{position:{x:-.26,y:1.08,z:2.48},target:{x:-.26,y:.28,z:-.2}},side:{position:{x:-2.75,y:.88,z:-.18},target:{x:-.28,y:.26,z:-.18}},top:{position:{x:-.26,y:2.95,z:.12},target:{x:-.26,y:.24,z:-.18}},closeup:{position:{x:-.18,y:1.22,z:1.06},target:{x:-.34,y:.26,z:-.22}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Go({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"fig4_lock",grip:s,body:n,tightness:i.tightness??78,primaryDrive:i.behindBack??62,secondaryDrive:i.elbowFlare??56,resist:i.beltResist??22,resistLeverage:1-(i.behindBack??62)/115,baseLever:2.6,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"右肩后囊与肩袖示意负荷超限，训练中请立刻拍垫松手！",keyGap:"缺少“四字握锁腕肘”，对方能迅速抓裤腰或伸直手臂逃出。",looseGap:"肩部固定偏松，对方可顺着旋转方向滚身泄力。",otherGap:"肩部或躯干未封住，受技者有起身翻滚余地。",noThreat:"内旋幅度与离身高度不高，肩部处于安全区。",forming:"三支点闭合！顺势将手腕缓慢推向后背脊即可完成，亦可转进十字固/拿背。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.behindBack??62)/100,0,1),o=K((i.elbowFlare??56)/100,0,1),l=e.has("shoulder_pin"),c={pose:ce({pelvisTilt:0,pelvisSide:l?18:6,spineFlex:6,neckFlex:10,shoulderFlexR:26,shoulderAbductR:te(-46,-80,o),shoulderTwistR:te(10,72,a),elbowFlexR:90,forearmTwistR:-24,shoulderFlexL:34,shoulderAbductL:22,elbowFlexL:78,hipFlexR:54,hipAbductR:-14,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},h=s.chestHalfDepth*2+.02,d={pose:ce({pelvisTilt:158,pelvisTurn:102,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:94,hipFlexL:52,hipAbductL:24,kneeFlexL:84}),offset:{x:l?-(s.chestHalfWidth+r.chestHalfDepth+.34):-(s.chestHalfWidth+.72),y:h+r.chestHalfDepth*(l?.85:1.3),z:-.36},groundMode:"pin_contact"};return{defender:c,attacker:d}},applyPostPoseIK(i,e,t,n){const s=i.getLandmarks(),r=e.getLandmarks(),a=n.has("fig4_lock"),o=n.has("leg_torso");Le(e,"legR",new x(r.hipR.x-.36,.065,s.hipR.z+.1),new x(r.hipR.x-.16,.14,s.hipR.z-.04),{maxFlexDeg:118}),Le(e,"legL",o?new x(r.hipL.x-.34,.065,s.head.z-.18):new x(r.hipL.x-.56,.065,s.head.z-.3),new x(r.hipL.x-.18,.16,s.head.z-.1),{maxFlexDeg:108});const l=e.getMinGroundY();Number.isFinite(l)&&e.translateWorld(0,.002-l,0);const c=e.getLandmarks();a?(pt(e,"armR",i,"rightWrist",new x(s.wristR.x-.24,Math.max(.24,s.wristR.y+.18),s.wristR.z+.18),new x(-.01,.025,0)),pt(e,"armL",e,"rightWrist",new x(s.elbowR.x-.16,Math.max(.08,s.elbowR.y-.08),s.elbowR.z-.22),new x(0,-.015,-.02))):(Le(e,"armR",c.chest.clone().add(new x(.12,-.1,.12)),new x(c.shoulderR.x+.24,c.chest.y,c.shoulderR.z)),Le(e,"armL",c.chest.clone().add(new x(-.12,-.1,-.12)),new x(c.shoulderL.x-.24,c.chest.y,c.shoulderL.z)))},activeLimbs:{defender:["armR"],attacker:["armR","armL","torso"],intensity:.76},computeForceArrows(i,e,t,n){const s=i.getAnchorWorldPosition("rightWrist"),r=K((t.behindBack??62)/100,0,1),a=K((t.elbowFlare??56)/100,0,1),o=[{origin:{x:s.x,y:s.y,z:s.z},dir:{x:.22,y:.35-r*.5,z:-.9},length:.22+r*.24,colorHex:15680580}];if(n.has("fig4_lock")){const l=i.getLandmarks().elbowR;o.push({origin:{x:l.x,y:l.y,z:l.z},dir:{x:-.82,y:.55,z:-.1},length:.18+a*.18,colorHex:16096779})}return o},computePadLayout(i){return[{id:"fig4_lock",label:"四字握锁腕",colorHex:1013358,labelBg:"#0b554f",size:{x:.16,y:.09,z:.13},position:{x:i.wristR.x-.06,y:i.wristR.y+.08,z:i.wristR.z}},{id:"shoulder_pin",label:"肩部固定",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.1,z:.16},position:{x:i.shoulderR.x-.06,y:i.shoulderR.y+.14,z:i.shoulderR.z}},{id:"leg_torso",label:"腿控躯干",colorHex:165063,labelBg:"#0369a1",size:{x:.3,y:.09,z:.12},position:{x:i.pelvis.x,y:i.pelvis.y+.18,z:i.pelvis.z}}]},escapeArrowAnchor(i){return{x:i.elbowR.x-.08,y:i.elbowR.y+.12,z:i.elbowR.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3.5},escaped:!1}}return{sliderOverrides:{behindBack:te(e.behindBack??62,12,n),elbowFlare:te(e.elbowFlare??56,14,n),beltResist:te(e.beltResist??22,94,n)},poseOverlay:{shoulderTwistR:te(72,0,n),elbowFlexR:te(92,18,n),pelvisSide:te(0,-36,n)},escaped:!0}}},Og={id:"double_leg",category:"wrestling",phaseBadge:"摔",name:"下潜抱腿摔",shortLabel:"摔·下潜抱腿",subtitle:"站立摔跤起点：降步下潜 · 头贴外侧肋部 · 双手从外侧兜膝窝 vs 下压防摔 (Sprawl)",metricMode:"wrestling",collisionMode:"standing",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"侧控压制"},{targetId:"mount_pin",label:"骑乘压制"},{targetId:"inside_heel_hook",label:"内侧足跟勾"}],sliders:[{id:"penetration",label:"下潜切入深度",min:0,max:100,step:1,defaultValue:74,unit:"%",leftHint:"距离过远",rightHint:"深入双腿间",description:"前脚扎进对方双脚连线内侧，肩膀顶到髋腹外侧才能撬动重心。",formatValue:i=>`${Math.round(i)}%`},{id:"posture",label:"挺胸抬头姿态",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"低头塌腰",rightHint:"头贴肋挺背",description:"低头塌腰容易被断头台或下压压扁；抬头挺胸才能把腿力顶进对方重心。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"抱膝收紧与切角",min:0,max:100,step:1,defaultValue:76,unit:"%",leftHint:"直撞松手",rightHint:"抱紧横切",description:"双手从外侧扣死膝窝往自己拉，同时向斜后切角推肩。",formatValue:i=>`${Math.round(i)}%`},{id:"sprawlResist",label:"对方下压防摔",min:0,max:100,step:1,defaultValue:28,unit:"%",leftHint:"直立放松",rightHint:"全力后抛沉髋",description:"对方甩腿后撤压肩（Sprawl）；切入不深或头低时最容易被防住。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"lead_step",name:"前脚深入底面",shortTag:"深步 40",weight:40,defaultEnabled:!0,description:"核心支点：没抢到深步，只能伸手捞腿，会被一脚踢退。"},{id:"head_ribs",name:"头耳贴肋顶压",shortTag:"顶肋 30",weight:30,defaultEnabled:!0,description:"耳朵紧贴对方外侧肋骨作为顶推轴，防被断头台顺势夹颈。"},{id:"knee_cup",name:"双手扣死膝窝",shortTag:"扣膝 30",weight:30,defaultEnabled:!0,description:"双手从大腿外侧绕到膝窝后侧锁住，防对方后抽腿。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.84,effectText:"抱紧双膝后侧扣合掌扣，防止对方甩腿拉断把位。"},{id:"two_on_one",name:"双手兜膝窝",gripFactor:1.06,leverRatio:.94,escapeResist:.78,effectText:"经典双手分兜两侧膝窝往怀里拽，切角转倒最灵活。"},{id:"c_clamp",name:"单手捞腿",gripFactor:.68,leverRatio:.76,escapeResist:.42,effectText:"单手抓腿缺乏夹角力偶，对方后撤即可轻松摆脱。"}],defaultGripId:"gable",defaultTightnessForSeal:86,sealOverrides:{penetration:84,posture:85,sprawlResist:20},escapeSafetyNote:"站立练习摔投前先确认垫面安全与受身（倒地护头拍垫）。",escapeOpenDesc:"有支点缺口或切入不够深：对方可后抛双腿压扁（Sprawl）成功防摔。",escapeBlockedDesc:"深步、顶肋、扣膝三支点闭合：对方双脚被封死，很难靠后甩腿挣脱。",targetStructureLabel:"受技者骨盆支撑线与核心重心",targetStructureDesc:"高亮条显示骨盆与前腰核心在被横推切角时的失衡负荷。",cameras:{iso:{position:{x:-2.5,y:1.62,z:2.28},target:{x:-.06,y:.72,z:.05}},front:{position:{x:-.05,y:1.18,z:3.15},target:{x:0,y:.74,z:.05}},side:{position:{x:-2.95,y:1.05,z:.05},target:{x:-.06,y:.72,z:.05}},top:{position:{x:0,y:3.35,z:.45},target:{x:0,y:.65,z:0}},closeup:{position:{x:-1.42,y:.96,z:1.12},target:{x:-.08,y:.64,z:.08}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Cr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"lead_step",grip:s,body:n,driveA:i.penetration??74,driveB:i.posture??78,tightness:i.tightness??76,resist:i.sprawlResist??28,targetStructureLabel:this.targetStructureLabel,mode:"wrestling",notes:{keyGap:"缺少“前脚深入底面”，下潜距离过远，对方后甩腿就能防摔。",otherGap:"顶肋或扣膝未封紧，对方有空间插手推脸或抽出后腿。",looseGap:"抱膝切角偏松，余量太大，对方能硬顶重心逃开。",noThreat:"尚未形成有效破衡，继续降重心扎深并抬头顶肋。",forming:"深步、顶肋、扣膝已闭合，向侧后切角推肩即可完成摔倒并顺势进侧控！"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.penetration??74)/100,0,1),o=K((i.posture??78)/100,0,1),l=K((i.tightness??76)/100,0,1),c=K((i.sprawlResist??28)/100,0,1),h=e.has("lead_step"),d=e.has("head_ribs"),u=e.has("knee_cup"),p=a*(h?1:.3)*(u?1:.4)*(.4+.6*l)*(1-c*.72),g=c*(h?.1:.34),_={pose:ce({pelvisTilt:94-28*p+c*22,pelvisTurn:l*16,pelvisSide:22*p,spineFlex:14+c*24+8*p,neckFlex:12,shoulderFlexR:52,shoulderAbductR:-22,elbowFlexR:58,shoulderFlexL:52,shoulderAbductL:22,elbowFlexL:58,hipFlexR:38+c*22+10*p,hipAbductR:te(-26,-16,u?p:0),kneeFlexR:44+c*16+10*p,ankleFlexR:-12,hipFlexL:42+c*26+8*p,hipAbductL:te(26,16,u?p:0),kneeFlexL:48+c*14+8*p,ankleFlexL:-16}),offset:{x:.26*p,y:0,z:-.22-g-.14*p},groundMode:"mat"},m=d?-(s.pelvisHalfWidth+r.headRadius*.72+.04):-(s.pelvisHalfWidth+r.headRadius*1.65+.24),f=s.pelvisHalfDepth+r.chestHalfDepth+.14,w=te(f+.44,f+.08,a*(h?1:.35))+(h?0:.36),R={pose:ce({pelvisTilt:142+te(10,0,o),pelvisTurn:180-l*8,spineFlex:te(20,8,o),neckFlex:d?-te(12,26,o):14,shoulderFlexR:56,shoulderAbductR:-24,elbowFlexR:72,shoulderFlexL:56,shoulderAbductL:24,elbowFlexL:72,hipFlexR:108,hipAbductR:-16,kneeFlexR:126,ankleFlexR:-30,hipFlexL:86,hipAbductL:22,kneeFlexL:98,ankleFlexL:-24}),offset:{x:m+.14*p,y:0,z:-.22+w-.1*p},groundMode:"mat"};return{defender:_,attacker:R}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=Je(s.attackerKg),o=n.has("lead_step"),l=n.has("head_ribs"),c=n.has("knee_cup"),h=K((t.penetration??74)/100,0,1),d=K((t.sprawlResist??28)/100,0,1),u=()=>{const R=i.getLandmarks(),M=(R.ankleR.x+R.ankleL.x)*.5,P=(R.ankleR.z+R.ankleL.z)*.5,L=e.getLandmarks(),b=o?new x(M+.16,.065,P-.14-h*.1):new x(M-.1,.065,P+.32),A=o?new x(M+.16,.16,P-.36):new x(M-.08,.24,P+.1);Le(e,"legR",b,A,{maxFlexDeg:128}),Le(e,"legL",new x(L.hipL.x-.24,.065,L.pelvis.z+.3),new x(L.hipL.x-.28,.42,L.pelvis.z-.1),{maxFlexDeg:120});const v=e.getMinGroundY();Number.isFinite(v)&&e.translateWorld(0,.002-v,0)};u();const p=i.getAnchorWorldPosition("rightRibs"),g=e.getLandmarks().head;if(l){const R=p.clone().add(new x(-a.headRadius*.96,.02,.02)),M=K(R.x-g.x,-.32,.32),P=K(R.z-g.z,-.32,.32);e.translateWorld(M,0,P),u()}else g.distanceTo(p)<.26&&(e.translateWorld(-.22,0,.08),u());const _=i.getLandmarks(),m=e.getLandmarks();c?(pt(e,"armL",i,"rightKneePit",new x(_.kneeR.x-r.thighRadius-.44,_.kneeR.y+.04,m.shoulderL.z),new x(0,0,0)),pt(e,"armR",i,"leftKneePit",new x(_.kneeL.x+r.thighRadius+.44,_.kneeL.y+.04,m.shoulderR.z),new x(0,0,0))):(Le(e,"armL",m.chest.clone().add(new x(-.2,-.14,-.18)),new x(m.shoulderL.x-.32,m.shoulderL.y,m.shoulderL.z)),Le(e,"armR",m.chest.clone().add(new x(.2,-.14,-.18)),new x(m.shoulderR.x+.32,m.shoulderR.y,m.shoulderR.z)));const f=e.getLandmarks(),w=te(f.shoulderR.y+a.upperArmRadius+.04,f.chest.y+.12,d);Le(i,"armR",new x(f.shoulderL.x,w,f.shoulderL.z),new x(_.shoulderR.x-.42,_.shoulderR.y+.06,_.shoulderR.z+.12)),Le(i,"armL",new x(f.shoulderR.x,w,f.shoulderR.z),new x(_.shoulderL.x+.42,_.shoulderL.y+.06,_.shoulderL.z+.12))},activeLimbs:{defender:["legR","legL"],attacker:["armR","armL","torso"],intensity:.68},computeForceArrows(i,e,t,n){const s=K((t.penetration??74)/100,0,1),r=i.getAnchorWorldPosition("rightKneePit"),a=i.getAnchorWorldPosition("leftKneePit"),o=i.getAnchorWorldPosition("rightRibs"),l=[];return n.has("knee_cup")&&l.push({origin:{x:r.x,y:r.y,z:r.z},dir:{x:0,y:.1,z:1},length:.22+s*.18,colorHex:3718648},{origin:{x:a.x,y:a.y,z:a.z},dir:{x:0,y:.1,z:1},length:.22+s*.18,colorHex:3718648}),n.has("head_ribs")&&l.push({origin:{x:o.x,y:o.y,z:o.z},dir:{x:.68,y:-.05,z:-.73},length:.24+s*.16,colorHex:16096779}),l},computePadLayout(i,e,t){const n=(t.tightness??76)/100;return[{id:"lead_step",label:"前脚深步",colorHex:1013358,labelBg:"#0b554f",size:{x:.22,y:.08,z:.16},position:{x:i.pelvis.x,y:.06,z:i.pelvis.z+.18}},{id:"head_ribs",label:"头耳顶肋",colorHex:4405450,labelBg:"#312e81",size:{x:.14,y:.16,z:.14},position:{x:i.chest.x-.22,y:i.chest.y,z:i.chest.z+.08}},{id:"knee_cup",label:"扣膝",colorHex:165063,labelBg:"#0369a1",size:{x:.08,y:.12,z:.15},position:{x:i.pelvis.x,y:(i.kneeR.y+i.kneeL.y)*.5,z:(i.kneeR.z+i.kneeL.z)*.5-.02},pairSpreadX:.22-n*.05}]},escapeArrowAnchor(i){return{x:i.pelvis.x+.28,y:i.pelvis.y+.06,z:i.pelvis.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisTurn:s*4,spineFlex:18+Math.abs(s)*4},escaped:!1}}return{sliderOverrides:{penetration:te(e.penetration??74,22,n),sprawlResist:te(e.sprawlResist??28,94,n),tightness:te(e.tightness??76,18,n)},poseOverlay:{pelvisTilt:te(96,128,n),hipFlexL:te(44,-12,n)},defenderOffsetDelta:{z:-.42*n},escaped:!0}}},Nh={id:"snapdown_bodylock",category:"wrestling",phaseBadge:"摔",name:"拉头抱腰摔",shortLabel:"摔·拉头抱腰",subtitle:"站立抱缠（Clinch）：破颈姿 + 腋下钩贴髋 + 绕步转角别腿",metricMode:"wrestling",collisionMode:"standing",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"rnc",label:"拿背裸绞"},{targetId:"side_control_pin",label:"侧控压制"},{targetId:"kimura",label:"木村锁"}],sliders:[{id:"snapForce",label:"拉头破姿力度",min:0,max:100,step:1,defaultValue:74,unit:"%",leftHint:"对手挺直",rightHint:"头部拉低于髋",description:"利用颈部杠杆下压破坏对方脊柱直立姿态，迫使其低头撑垫或抬起重心。",formatValue:i=>`${Math.round(i)}%`},{id:"underhookDrive",label:"腋下切入与贴髋",min:0,max:100,step:1,defaultValue:76,unit:"%",leftHint:"空隙很大",rightHint:"胸髋贴死",description:"按双方体型贴紧外侧安全间距发力，不让对方架肘顶开。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"绕步转角别腿",min:0,max:100,step:1,defaultValue:72,unit:"%",leftHint:"原地站死",rightHint:"绕步切角",description:"边拉边向受技者侧后绕步切角，把对方重心带离两脚支撑面。",formatValue:i=>`${Math.round(i)}%`},{id:"frameResist",label:"对方挺颈架肘抵抗",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"放松顺势",rightHint:"全力挺颈架臂",description:"对方抬头挺背并在胸前架起前臂防抱腰。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"underhook_anchor",name:"深插腋下钩",shortTag:"腋钩 40",weight:40,defaultEnabled:!0,description:"核心支点：抢到深腋下钩才能抬高肩侧、贴近对方躯干绕背。"},{id:"collar_tie",name:"扣颈压头点",shortTag:"扣颈 35",weight:35,defaultEnabled:!0,description:"扣住后枕部下压破姿，移除后对方可轻松抬头挺胸。"},{id:"hip_trip",name:"贴髋别腿封步",shortTag:"贴髋 25",weight:25,defaultEnabled:!0,description:"用自己髋部与外脚封住对方后撤路线，形成跌落力偶。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.85,effectText:"双手在对方后腰扣紧掌扣，防被转髋挤断抱缠。"},{id:"two_on_one",name:"二控一",gripFactor:.98,leverRatio:.92,escapeResist:.72,effectText:"先控制对方单臂再切入背后，适合拉头接拿背。"},{id:"c_clamp",name:"单手搭颈",gripFactor:.7,leverRatio:.78,escapeResist:.44,effectText:"仅搭颈缺乏腋下闭合，对方抬肘即可挣开。"}],defaultGripId:"gable",defaultTightnessForSeal:86,sealOverrides:{snapForce:84,underhookDrive:84,frameResist:20},escapeSafetyNote:"站立抱缠模拟时切勿猛拽对方颈椎，先练角度与破姿节奏。",escapeOpenDesc:"有缺口时，对方能挺颈抬头架出前臂框（Frame），一步后撤脱出抱缠。",escapeBlockedDesc:"腋钩、扣颈、贴髋闭合：对方脊柱被拉弯且后脚受阻，随时可绕背或绊倒。",targetStructureLabel:"受技者颈胸曲度与双髋旋转轴",targetStructureDesc:"拉头破坏颈胸中立线后，腋下钩叠加绕步即可轻松带动整个骨盆失衡。",cameras:{iso:{position:{x:-2.42,y:1.65,z:2.15},target:{x:0,y:.86,z:0}},front:{position:{x:0,y:1.25,z:3.05},target:{x:0,y:.88,z:0}},side:{position:{x:-2.85,y:1.15,z:0},target:{x:0,y:.86,z:0}},top:{position:{x:0,y:3.3,z:.4},target:{x:0,y:.75,z:0}},closeup:{position:{x:-1.32,y:1.25,z:1.15},target:{x:0,y:1,z:0}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Cr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"underhook_anchor",grip:s,body:n,driveA:i.snapForce??74,driveB:i.underhookDrive??76,tightness:i.tightness??72,resist:i.frameResist??26,targetStructureLabel:this.targetStructureLabel,mode:"wrestling",notes:{keyGap:"缺少“深插腋下钩”，没能锁住对方躯干，很容易被对方反挤退开。",otherGap:"扣颈或贴髋别腿未封住，对方可以抬头或后退稳住重心。",looseGap:"绕步切角余量太大，难以形成旋转失衡。",noThreat:"站立姿态仍稳，先通过拉头压颈把对方重心拉向前方。",forming:"抱缠已闭合！继续绕步切角即可转进侧控压制或顺势拿背裸绞。"}})},computeDualPose(i,e,t,n){const s=Je(n.defenderKg),r=Je(n.attackerKg),a=K((i.snapForce??74)/100,0,1),o=K((i.underhookDrive??76)/100,0,1),l=K((i.tightness??72)/100,0,1),c=K((i.frameResist??26)/100,0,1),h=e.has("underhook_anchor"),d=e.has("collar_tie"),u=a*(d?26:10)-c*14,p=s.chestHalfDepth+r.chestHalfDepth+.14,g=te(p+.22,p+.02,o*(h?1:.45)),_={pose:ce({pelvisTilt:90+Math.max(0,u)*.4,pelvisTurn:-l*16,spineFlex:Math.max(0,u),neckFlex:d?a*22:0,shoulderFlexR:54,shoulderAbductR:-28,elbowFlexR:72,shoulderFlexL:58,shoulderAbductL:28,elbowFlexL:78,hipFlexR:20,hipAbductR:-14,kneeFlexR:26,hipFlexL:26,hipAbductL:14,kneeFlexL:30}),offset:{x:0,y:0,z:-g*.5},groundMode:"mat"},m={pose:ce({pelvisTilt:92,pelvisTurn:180+l*16,spineFlex:10,neckFlex:-6,shoulderFlexL:62,shoulderAbductL:20,elbowFlexL:72,shoulderFlexR:62,shoulderAbductR:-20,elbowFlexR:72,hipFlexR:24,hipAbductR:-14,kneeFlexR:30,hipFlexL:20,hipAbductL:16,kneeFlexL:26}),offset:{x:-(s.chestHalfWidth*.22)*l,y:0,z:g*.5},groundMode:"mat"};return{defender:_,attacker:m}},applyPostPoseIK(i,e,t,n,s){const r=Je(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("underhook_anchor"),h=n.has("collar_tie")?new x(a.neck.x-.04,a.head.y+.02,a.neck.z-r.headRadius*.55):new x(o.shoulderL.x+.16,o.chest.y+.04,o.chest.z-.18);Xe(e,"armL",h,new x(o.shoulderL.x-.42,o.shoulderL.y+.08,o.shoulderL.z-.08));const d=l?new x(a.chest.x+r.chestHalfWidth*.65,a.chest.y-.08,a.chest.z-r.chestHalfDepth-.04):new x(o.shoulderR.x-.16,o.chest.y-.12,o.chest.z-.16);Xe(e,"armR",d,new x(a.shoulderL.x+r.chestHalfWidth+.34,a.chest.y-.08,o.shoulderR.z)),Xe(i,"armR",new x(o.shoulderL.x,o.shoulderL.y-.04,o.shoulderL.z-.04),new x(a.shoulderR.x-.42,a.shoulderR.y-.04,a.shoulderR.z+.1)),Xe(i,"armL",new x(o.shoulderR.x,o.shoulderR.y-.04,o.shoulderR.z-.04),new x(a.shoulderL.x+.42,a.shoulderL.y-.04,a.shoulderL.z+.1))},activeLimbs:{defender:["head","torso"],attacker:["armL","armR","torso"],intensity:.68},computeForceArrows(i,e,t,n){const s=K((t.snapForce??74)/100,0,1),r=K((t.underhookDrive??76)/100,0,1),a=i.getAnchorWorldPosition("neckLeft"),o=i.getAnchorWorldPosition("leftRibs"),l=[];return n.has("collar_tie")&&l.push({origin:{x:a.x,y:a.y+.06,z:a.z},dir:{x:0,y:-.92,z:.38},length:.22+s*.22,colorHex:15680580}),n.has("underhook_anchor")&&l.push({origin:{x:o.x,y:o.y,z:o.z},dir:{x:-.35,y:.32,z:-.88},length:.22+r*.18,colorHex:3718648}),l},computePadLayout(i){return[{id:"underhook_anchor",label:"深腋下钩",colorHex:1013358,labelBg:"#0b554f",size:{x:.14,y:.14,z:.14},position:{x:i.shoulderL.x+.08,y:i.shoulderL.y-.1,z:i.chest.z+.1}},{id:"collar_tie",label:"扣颈压头",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.09,z:.14},position:{x:i.neck.x,y:i.head.y+.12,z:i.neck.z-.06}},{id:"hip_trip",label:"贴髋封步",colorHex:165063,labelBg:"#0369a1",size:{x:.24,y:.1,z:.14},position:{x:i.pelvis.x,y:i.pelvis.y,z:i.pelvis.z+.18}}]},escapeArrowAnchor(i){return{x:i.chest.x+.3,y:i.chest.y+.12,z:i.chest.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{neckFlex:18+s*4,spineFlex:22+s*3},escaped:!1}}return{sliderOverrides:{snapForce:te(e.snapForce??74,15,n),underhookDrive:te(e.underhookDrive??76,18,n),frameResist:te(e.frameResist??26,90,n)},poseOverlay:{spineFlex:te(24,0,n),neckFlex:te(18,-10,n)},defenderOffsetDelta:{z:-.34*n},escaped:!0}}};function ts(i){const e=i.getMinGroundY();Number.isFinite(e)&&i.translateWorld(0,.002-e,0)}function Qn(i){return{x:i.x,y:i.y,z:i.z}}function Bg(i,e,t,n,s){const r=mn(n),a=mn(s),o=Math.max(0,Math.min(1,t));if(o<=.15)return;const l=i.getLandmarks(),c=(l.ankleR.x+l.ankleL.x)*.5,h=(l.ankleR.z+l.ankleL.z)*.5,d=i.getAnchorWorldPosition("rightRibs"),u=e.getLandmarks().head,p=d.clone().add(new x(-(a.headRadius+.03),.02,.06)),g=Math.max(-.22,Math.min(.22,p.x-u.x)),_=Math.max(-.26,Math.min(.26,p.z-u.z));e.translateWorld(g*o,0,_*o);const m=e.getLandmarks();Le(e,"legR",new x(c+.02,.065,h-.14*o),new x(c+.02,.16,h-.36),{maxFlexDeg:126}),Le(e,"legL",new x(m.hipL.x-.24,.065,m.pelvis.z+.3),new x(m.hipL.x-.28,.42,m.pelvis.z-.1),{maxFlexDeg:118}),ts(e);const f=e.getLandmarks(),w=Math.min(1,Math.max(.25,o));pt(e,"armL",i,"rightKneePit",new x(l.kneeR.x-r.thighRadius-.44,l.kneeR.y+.04,f.shoulderL.z),new x(-r.thighRadius*.2,-.01,-.02),{weight:w}),pt(e,"armR",i,"leftKneePit",new x(l.kneeL.x+r.thighRadius+.44,l.kneeL.y+.04,f.shoulderR.z),new x(r.thighRadius*.2,-.01,-.02),{weight:w}),Le(i,"armR",new x(f.shoulderL.x,f.shoulderL.y+.04,f.shoulderL.z),new x(l.shoulderR.x-.42,l.shoulderR.y+.08,l.shoulderR.z+.12),{weight:w}),Le(i,"armL",new x(f.shoulderR.x,f.shoulderR.y+.04,f.shoulderR.z),new x(l.shoulderL.x+.42,l.shoulderL.y+.08,l.shoulderL.z+.12),{weight:w})}function oc(i,e,t,n){const s=mn(n),r=e.getLandmarks();Le(e,"legR",new x(r.hipR.x+.06,.065,r.pelvis.z+.22),new x(r.hipR.x+.1,.14,r.pelvis.z-.2),{maxFlexDeg:120}),Le(e,"legL",new x(r.hipL.x-.06,.065,r.pelvis.z+.22),new x(r.hipL.x-.1,.14,r.pelvis.z-.2),{maxFlexDeg:120}),ts(e);const a=e.getLandmarks();pt(e,"armR",i,"hipLeft",new x(a.shoulderR.x+.26,a.chest.y,a.shoulderR.z-.04),new x(s.thighRadius*.15,.06,.04)),pt(e,"armL",i,"hipRight",new x(a.shoulderL.x-.26,a.chest.y,a.shoulderL.z-.04),new x(-s.thighRadius*.15,.06,.04))}function bo(i,e,t,n,s){const r=mn(n),a=mn(s),o=i.getLandmarks(),l=e.getLandmarks(),c=a.thighLen*.94;e.translateWorld(0,c-l.pelvis.y,0);const h=e.getLandmarks(),d=a.pelvisHalfWidth*.68;Le(e,"legR",new x(d,.068,h.pelvis.z+a.shinLen*.78),new x(d+.02,.08,h.pelvis.z-a.thighLen*.28),{maxFlexDeg:130}),Le(e,"legL",new x(-d,.068,h.pelvis.z+a.shinLen*.78),new x(-(d+.02),.08,h.pelvis.z-a.thighLen*.28),{maxFlexDeg:130}),ts(e);const u=e.getLandmarks(),p=new x(0,0,-1).applyQuaternion(u.pelvisQuat).normalize(),g=new x(u.pelvis.x,Math.max(.32,u.pelvis.y-.08),u.pelvis.z),_=(o.pelvis.z+u.pelvis.z)*.5-.04,m=a.pelvisHalfWidth+r.thighRadius+1.05,f=Math.max(.42,u.pelvis.y+.04),w=Math.min(1,Math.max(.25,t)),R=a.pelvisHalfDepth+r.shinRadius+.07,M=g.clone().addScaledVector(p,R).add(new x(.03,-.02,0)),P=g.clone().addScaledVector(p,R+.04).add(new x(-.03,.03,0)),L=(r.thighLen+r.shinLen)*.88,b=(A,v,S)=>{if(A.distanceTo(v)>L){v.set(u.pelvis.x+S*a.pelvisHalfWidth*.35,g.y,u.pelvis.z+a.pelvisHalfDepth*.45);const C=v.clone().sub(A);C.length()>L&&v.copy(A).addScaledVector(C.normalize(),L)}};b(o.hipR,M,-1),b(o.hipL,P,1),Le(i,"legR",M,new x(-m,f,_),{maxFlexDeg:138,weight:w}),Le(i,"legL",P,new x(m,f,_),{maxFlexDeg:138,weight:w}),pt(i,"armL",e,"neckRight",new x(o.shoulderL.x+.34,o.chest.y+.24,o.chest.z+.14),new x(0,.04,.04),{weight:w}),pt(i,"armR",e,"leftWrist",new x(o.shoulderR.x-.34,o.chest.y+.14,o.chest.z+.12),void 0,{weight:w})}function lc(i,e,t,n){const s=mn(n),r=i.getLandmarks();ts(i),ts(e);const a=e.getLandmarks(),o=i.getLandmarks();Le(i,"legR",new x(a.hipL.x+.04,.16,a.pelvis.z-.06),new x(o.hipR.x-s.thighRadius-.16,.34,o.pelvis.z+.18),{maxFlexDeg:126}),Le(i,"legL",new x(a.hipR.x-.04,.16,a.pelvis.z-.06),new x(o.hipL.x+s.thighRadius+.16,.34,o.pelvis.z+.18),{maxFlexDeg:126}),pt(i,"armR",e,"leftRibs",new x(r.shoulderR.x-.24,r.chest.y,r.chest.z+.12),new x(-.02,.04,.02)),pt(i,"armL",e,"rightWrist",new x(r.shoulderL.x+.26,r.chest.y+.06,r.chest.z+.14),new x(0,.02,0))}function cc(i,e,t,n){const s=mn(n),r=e.getLandmarks(),a=i.getLandmarks();Le(e,"legR",new x(r.hipR.x+.06,.06,r.pelvis.z+.2),new x(r.hipR.x+.1,.14,r.pelvis.z-.22),{maxFlexDeg:120}),Le(e,"legL",new x(r.hipL.x-.1,.06,a.chest.z+.1),new x(r.hipL.x-.16,.16,a.chest.z-.08),{maxFlexDeg:118}),ts(e);const o=e.getLandmarks();Le(i,"armR",new x(o.chest.x-.06,o.chest.y,o.chest.z+.04),new x(a.shoulderR.x-.18,a.chest.y+.12,a.chest.z),{maxFlexDeg:35}),Le(i,"armL",new x(o.chest.x+.1,o.chest.y,o.chest.z+.04),new x(a.shoulderL.x+.22,a.chest.y+.12,a.chest.z),{maxFlexDeg:40});const l=i.getLandmarks();pt(e,"armL",i,"rightWrist",new x(o.shoulderL.x-.22,o.chest.y+.1,o.chest.z),new x(-.02,0,-.02)),Le(e,"armR",l.elbowR.clone().add(new x(.02,.02,0)),new x(o.shoulderR.x+s.chestHalfWidth*.6,o.chest.y+.08,o.chest.z))}const Hg=i=>{const e=i.getAnchorWorldPosition("rightKneePit"),t=i.getAnchorWorldPosition("leftKneePit"),n=i.getAnchorWorldPosition("rightRibs");return[{origin:Qn(e),dir:{x:0,y:.08,z:1},length:.36,colorHex:3718648},{origin:Qn(t),dir:{x:0,y:.08,z:1},length:.36,colorHex:3718648},{origin:Qn(n),dir:{x:.65,y:-.1,z:-.75},length:.34,colorHex:16096779}]},hc=(i,e)=>{const t=e.getAnchorWorldPosition("lowerBackCenter"),n=e.getAnchorWorldPosition("neckRight");return[{origin:Qn(t),dir:{x:0,y:-.15,z:-1},length:.38,colorHex:16343874},{origin:Qn(n),dir:{x:0,y:-.82,z:-.57},length:.36,colorHex:16343874}]},dc=(i,e)=>{const t=e.getAnchorWorldPosition("hipLeft"),n=e.getAnchorWorldPosition("leftRibs");return[{origin:Qn(t),dir:{x:.35,y:.9,z:-.25},length:.38,colorHex:16343874},{origin:Qn(n),dir:{x:.72,y:.55,z:-.4},length:.34,colorHex:16096779}]},uc=i=>{const e=i.getAnchorWorldPosition("rightWrist");return[{origin:Qn(e),dir:{x:-.18,y:-.92,z:-.32},length:.38,colorHex:15680580}]},Mo={id:"double_leg",category:"takedown_defense",name:"双腿摔（被下潜推演）",enName:"Double Leg Takedown",beginnerFriendly:!0,tier:"full_interactive",summary:"完整 5 步推演：站立对峙 → 对手降步抱腿 → 倒地落位 → 触发三选一防守决策动画与复盘。",baseWinRatePct:35,defaultCamera:{position:{x:-2.75,y:1.72,z:2.75},target:{x:-.05,y:.72,z:.05}},introSteps:[{id:"dl_step_1_stance",stepNumber:1,title:"站立对峙",commentary:"双方保持低重心站姿与手部框架。记住：防抱腿第一道防线是头手，其次才是髋部后撤。",durationSec:.8,collisionMode:"standing",cameraTargetY:.86,activeLimbs:{defender:["armR","armL"],attacker:["legR","armR","armL"],intensity:.35},keyframe:{defender:{pose:ce({pelvisTilt:94,spineFlex:10,neckFlex:-6,shoulderFlexR:48,shoulderAbductR:-24,elbowFlexR:86,shoulderFlexL:48,shoulderAbductL:24,elbowFlexL:86,hipFlexR:26,hipAbductR:-14,kneeFlexR:32,hipFlexL:22,hipAbductL:16,kneeFlexL:28}),offset:{x:0,y:0,z:-.44},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:96,pelvisTurn:180,spineFlex:14,neckFlex:-8,shoulderFlexR:52,shoulderAbductR:-24,elbowFlexR:84,shoulderFlexL:52,shoulderAbductL:24,elbowFlexL:84,hipFlexR:30,hipAbductR:-14,kneeFlexR:38,hipFlexL:24,hipAbductL:16,kneeFlexL:32}),offset:{x:0,y:0,z:.44},groundMode:"mat"}}},{id:"dl_step_2_shoot",stepNumber:2,title:"对手降步下潜抱腿",commentary:"对手降重心前膝跪垫、头贴我方右侧肋腰，双手从大腿外侧绕到膝弯后方开始破坏重心。",durationSec:1.5,easing:"easeInOutCubic",collisionMode:"standing",cameraTargetY:.72,activeLimbs:{defender:["legR","legL"],attacker:["armR","armL","torso"],intensity:.72},computeForceArrows:Hg,keyframe:{defender:{pose:ce({pelvisTilt:84,spineFlex:16,neckFlex:10,shoulderFlexR:52,shoulderAbductR:-22,elbowFlexR:60,shoulderFlexL:52,shoulderAbductL:22,elbowFlexL:60,hipFlexR:36,hipAbductR:-18,kneeFlexR:46,hipFlexL:42,hipAbductL:18,kneeFlexL:50}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:142,pelvisTurn:180,spineFlex:10,neckFlex:-20,shoulderFlexR:56,shoulderAbductR:-24,elbowFlexR:72,shoulderFlexL:56,shoulderAbductL:24,elbowFlexL:72,hipFlexR:106,hipAbductR:-16,kneeFlexR:124,ankleFlexR:-28,hipFlexL:86,hipAbductL:22,kneeFlexL:96,ankleFlexL:-24}),offset:{x:-.26,y:0,z:.3},groundMode:"mat"},postIK:Bg}},{id:"dl_step_3_takedown",stepNumber:3,title:"倒地落位（主动收下巴保护）",commentary:"被摔倒的瞬间千万别伸直手掌撑地或发呆！收下巴圆背滚动卸力，双腿立即弯膝准备迎接压迫。",durationSec:1.4,easing:"easeOutQuad",collisionMode:"guard_choke",cameraTargetY:.38,activeLimbs:{defender:["legR","legL","head"],attacker:["armR","armL"],intensity:.58},keyframe:{defender:{pose:ce({pelvisTilt:12,spineFlex:18,neckFlex:22,shoulderFlexR:42,shoulderAbductR:-20,elbowFlexR:88,shoulderFlexL:42,shoulderAbductL:20,elbowFlexL:88,hipFlexR:72,hipAbductR:-24,kneeFlexR:92,hipFlexL:72,hipAbductL:24,kneeFlexL:92}),offset:{x:0,y:0,z:-.28},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:112,pelvisTurn:180,spineFlex:18,neckFlex:6,shoulderFlexR:54,shoulderAbductR:-24,elbowFlexR:62,shoulderFlexL:54,shoulderAbductL:24,elbowFlexL:62,hipFlexR:88,hipAbductR:-18,kneeFlexR:108,hipFlexL:88,hipAbductL:18,kneeFlexL:108}),offset:{x:0,y:0,z:.3},groundMode:"mat"},postIK:oc}},{id:"dl_step_4_decision",stepNumber:4,title:"黄金 1 秒决策点",commentary:"你已落入下位，对手正准备控髋过腿！此时请选择你的第一步应对，观察动画结果与象棋式胜率变化。",durationSec:.65,easing:"easeInOutCubic",collisionMode:"guard_choke",pauseForDecision:!0,cameraTargetY:.34,activeLimbs:{defender:["legR","legL","armR","armL"],attacker:["armR","armL"],intensity:.55},keyframe:{defender:{pose:ce({pelvisTilt:10,spineFlex:16,neckFlex:18,shoulderFlexR:38,shoulderAbductR:-22,elbowFlexR:94,shoulderFlexL:38,shoulderAbductL:22,elbowFlexL:94,hipFlexR:82,hipAbductR:-28,kneeFlexR:88,hipFlexL:82,hipAbductL:28,kneeFlexL:88}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:104,pelvisTurn:180,spineFlex:16,neckFlex:8,shoulderFlexR:52,shoulderAbductR:-22,elbowFlexR:58,shoulderFlexL:52,shoulderAbductL:22,elbowFlexL:58,hipFlexR:92,hipAbductR:-18,kneeFlexR:112,hipFlexL:92,hipAbductL:18,kneeFlexL:112}),offset:{x:0,y:0,z:.24},groundMode:"mat"},postIK:oc}}],decisionPrompt:"刚被双腿摔放倒、对手还没稳住压胸过腿，你立刻怎么选？",defenseOptions:[{id:"closed_guard_posture",label:"① 顺势封闭防守 + 控头破重心",shortTag:"新手推荐 · 低消耗保命",beginnerDifficulty:1,baseRating:"brilliant",baseWinDeltaPct:26,baseCardioCostPct:12,strengthRequirement:4,timingWindowScore:78,sweatSensitivity:-.15,giGripBonusPct:6,favorsWrestleUp:!1,nextSceneId:"closed_guard",pros:["双脚交叉扣在对手后腰，立刻阻断对手直接压胸过腿。","新手最容易掌握，体能消耗低，还能拉头破重心争取喘息时间。"],cons:["如果对手身材高大且死撑挺背，需要继续移动髋部造角度进攻。"],nextStepHint:"稳住封闭防守后，可顺势控袖/控头威胁三角绞、十字固或拉起翻身。",branchSteps:[{id:"dl_b1_wrap",stepNumber:5,title:"抬髋收腿缠腰",commentary:"先用肘收紧护肋，双腿从对手外侧主动抬高包住对方骨盆与后腰，不给对手站直压腿的空间。",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.34,activeLimbs:{defender:["legR","legL","armL"],attacker:["torso"],intensity:.65},computeForceArrows:hc,keyframe:{defender:{pose:ce({pelvisTilt:-2,spineFlex:18,neckFlex:18,hipFlexR:88,hipAbductR:-56,kneeFlexR:88,hipFlexL:88,hipAbductL:56,kneeFlexL:88}),offset:{x:0,y:0,z:-.12},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:102,pelvisTurn:180,spineFlex:14,neckFlex:10,hipFlexR:92,hipAbductR:-18,kneeFlexR:110,ankleFlexR:-68,hipFlexL:92,hipAbductL:18,kneeFlexL:110,ankleFlexL:-68}),offset:{x:0,y:0,z:.16},groundMode:"mat"},postIK:bo}},{id:"dl_b1_lock",stepNumber:6,title:"扣踝封闭 + 控头破姿",commentary:"双脚踝在对手后腰交叉锁紧，同时左手拉颈破低对方重心、右手控腕，局势成功稳住！",durationSec:1.1,collisionMode:"guard_choke",cameraTargetY:.36,activeLimbs:{defender:["legR","legL","armL","armR"],attacker:["head","torso"],intensity:.78},computeForceArrows:hc,keyframe:{defender:{pose:ce({pelvisTilt:-2,spineFlex:18,neckFlex:20,hipFlexR:88,hipAbductR:-56,kneeFlexR:88,hipFlexL:88,hipAbductL:56,kneeFlexL:88}),offset:{x:0,y:0,z:-.12},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:112,pelvisTurn:180,spineFlex:18,neckFlex:14,hipFlexR:96,hipAbductR:-18,kneeFlexR:114,ankleFlexR:-68,hipFlexL:96,hipAbductL:18,kneeFlexL:114,ankleFlexL:-68}),offset:{x:0,y:0,z:.16},groundMode:"mat"},postIK:bo}}]},{id:"rushed_butterfly",label:"② 仓促坐起做蝴蝶钩反拉扫腿",shortTag:"看体重与时机 · 进阶向",beginnerDifficulty:3,baseRating:"solid",baseWinDeltaPct:6,baseCardioCostPct:28,strengthRequirement:7,timingWindowScore:44,sweatSensitivity:-.25,giGripBonusPct:5,favorsWrestleUp:!0,nextSceneId:"butterfly_guard",pros:["如果时机与体格占优，能直接把对手掀翻拿下上位，甚至顺势起身。"],cons:["新手落地仓促坐起容易失去后背支撑，一旦被对手推胸压平或抱颈，很快被压扁过腿。","对核心、爆发力与双脚内勾手感要求很高，体能消耗明显高于封闭防守。"],nextStepHint:"若成功建立蝴蝶钩，可继续练习腋下钩反扫（Sweep）或造空间 Wrestle-up。",branchSteps:[{id:"dl_b2_sit",stepNumber:5,title:"急坐起身塞入蝴蝶钩",commentary:"迅速收腹坐起，尝试将双脚背内勾到对手大腿内侧，但此时对手重心仍压得很高。",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.42,activeLimbs:{defender:["legR","legL","armR"],attacker:["torso"],intensity:.62},computeForceArrows:dc,keyframe:{defender:{pose:ce({pelvisTilt:68,spineFlex:18,neckFlex:10,hipFlexR:84,hipAbductR:-28,kneeFlexR:112,hipFlexL:84,hipAbductL:28,kneeFlexL:112}),offset:{x:0,y:0,z:-.22},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:114,pelvisTurn:180,spineFlex:16,neckFlex:8,hipFlexR:86,hipAbductR:-22,kneeFlexR:108,hipFlexL:86,hipAbductL:22,kneeFlexL:108}),offset:{x:0,y:0,z:.24},groundMode:"mat"},postIK:lc}},{id:"dl_b2_elevate",stepNumber:6,title:"抢腋下钩尝试侧倾抬起",commentary:"体格接近且动作熟练时可拉偏重心；若新手慢半拍或体能不足，极易被对手反压进半防守。",durationSec:1.2,collisionMode:"guard_choke",cameraTargetY:.4,activeLimbs:{defender:["legR","armR","armL"],attacker:["torso"],intensity:.72},computeForceArrows:dc,keyframe:{defender:{pose:ce({pelvisTilt:52,pelvisSide:22,spineFlex:20,hipFlexR:92,hipAbductR:-24,kneeFlexR:98,hipFlexL:82,hipAbductL:24,kneeFlexL:106}),offset:{x:0,y:0,z:-.2},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:118,pelvisTurn:180,pelvisSide:-16,spineFlex:20,hipFlexR:84,hipAbductR:-24,kneeFlexR:106,hipFlexL:84,hipAbductL:24,kneeFlexL:106}),offset:{x:.06,y:0,z:.22},groundMode:"mat"},postIK:lc}}]},{id:"straight_arm_push",label:"③ 仰躺伸直双臂乱推胸口",shortTag:"新手高频误区",beginnerDifficulty:1,baseRating:"blunder",baseWinDeltaPct:-24,baseCardioCostPct:24,strengthRequirement:8,timingWindowScore:30,sweatSensitivity:.25,giGripBonusPct:-8,favorsWrestleUp:!1,nextSceneId:"armbar",pros:["纯属本能反应，短时间能推开几厘米视线空间。"],cons:["双臂彻底离开肋骨框架变成杠杆长臂，对手压住重心顺势就能切过去拿十字固！","双腿松开不缠腰，极易被瞬间切进侧控或骑乘。"],nextStepHint:"若已犯错伸直手腕，必须立刻屈肘收回贴肋并侧身找回腿部防守。",branchSteps:[{id:"dl_b3_push",stepNumber:5,title:"本能伸直手臂僵推",commentary:"警告：肘关节远离躯干且完全伸直，防守框架消失，对方全身重量正顺势下压。",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.34,activeLimbs:{defender:["armR","armL"],attacker:["armL","armR"],intensity:.72},computeForceArrows:uc,keyframe:{defender:{pose:ce({pelvisTilt:4,spineFlex:4,neckFlex:12,shoulderFlexR:92,elbowFlexR:12,shoulderFlexL:92,elbowFlexL:12,hipFlexR:48,hipAbductR:-20,kneeFlexR:72,hipFlexL:48,hipAbductL:20,kneeFlexL:72}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:120,pelvisTurn:180,spineFlex:20,hipFlexR:88,hipAbductR:-18,kneeFlexR:108,hipFlexL:88,hipAbductL:18,kneeFlexL:108}),offset:{x:0,y:0,z:.24},groundMode:"mat"},postIK:cc}},{id:"dl_b3_exposed",stepNumber:6,title:"直臂被孤立面临十字固与过腿",commentary:"昏招结果：对手扣住你伸直的右腕并准备跨腿过髋，同时威胁侧控与十字固！",durationSec:1.2,collisionMode:"guard_choke",cameraTargetY:.34,activeLimbs:{defender:["armR"],attacker:["armL","armR"],intensity:.9},computeForceArrows:uc,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:2,neckFlex:10,shoulderFlexR:96,elbowFlexR:6,shoulderFlexL:88,elbowFlexL:18,hipFlexR:42,hipAbductR:-18,kneeFlexR:68,hipFlexL:42,hipAbductL:18,kneeFlexL:68}),offset:{x:0,y:0,z:-.24},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:126,pelvisTurn:168,spineFlex:18,hipFlexR:86,hipAbductR:-20,kneeFlexR:104,hipFlexL:92,hipAbductL:24,kneeFlexL:112}),offset:{x:-.06,y:0,z:.14},groundMode:"mat"},postIK:cc}}]}]},pc={attackerKg:78,defenderKg:72,flexibility:"average"},Vg="机制主要为双侧颈部血管受压（颈动脉窦为次要因素）。几秒内就可能失去意识，对方拍垫或没反应立刻松开。";function Tn(i){const e=Object.fromEntries(i.sliders.map(r=>[r.id,r.defaultValue])),t=new Set(i.fulcrums.filter(r=>r.defaultEnabled).map(r=>r.id)),n=i.evaluate(e,t,i.defaultGripId,pc),s=i.computeDualPose(e,t,n,pc);return{keyframe:{defender:s.defender,attacker:s.attacker,postIK:i.applyPostPoseIK?(r,a,o,l,c)=>{i.applyPostPoseIK(r,a,e,t,{attackerKg:c.weightKg,defenderKg:l.weightKg,flexibility:"average"},null)}:void 0},activeLimbs:i.activeLimbs,computeForceArrows:i.computeForceArrows?(r,a)=>i.computeForceArrows(r,a,e,t):void 0}}function Pt(i,e,t,n,s){return[{id:"opt_safe",label:`① ${i}`,shortTag:"新手推荐 · 稳健",beginnerDifficulty:1,baseRating:"brilliant",baseWinDeltaPct:22,baseCardioCostPct:14,strengthRequirement:4,timingWindowScore:74,sweatSensitivity:.1,giGripBonusPct:4,favorsWrestleUp:!1,nextSceneId:n,pros:["守住核心框架与中线，先消除最直接的压制或关节威胁。"],cons:["Phase 2 将补充该动作的完整逐帧动画分支，当前先供算分与思路对照。"],nextStepHint:"稳住防线后伺机转入基础防守或回站立。",branchSteps:[]},{id:"opt_mid",label:`② ${e}`,shortTag:"看体重与体能",beginnerDifficulty:2,baseRating:"solid",baseWinDeltaPct:4,baseCardioCostPct:24,strengthRequirement:7,timingWindowScore:48,sweatSensitivity:.2,giGripBonusPct:-2,favorsWrestleUp:!0,pros:["在体能充沛且体格不吃亏时能快速抢回主动。"],cons:["消耗较大，慢半拍容易落回不利位置。"],nextStepHint:"执行前先确认剩余体能与双方体重差。",branchSteps:[]},{id:"opt_bad",label:`③ ${t}`,shortTag:"高危误区",beginnerDifficulty:1,baseRating:"blunder",baseWinDeltaPct:-26,baseCardioCostPct:20,strengthRequirement:6,timingWindowScore:28,sweatSensitivity:-.2,giGripBonusPct:-8,favorsWrestleUp:!1,nextSceneId:s,pros:["本能反应简单，但几乎不解决根本杠杆。"],cons:["容易直接送背、送直臂或被锁死颈动脉。"],nextStepHint:"先养成「贴肘收下巴 + 面向对手」的肌肉记忆。",branchSteps:[]}]}const Gg={single_leg:{activeLimbs:{defender:["legR","armR"],attacker:["armR","armL","torso"],intensity:.65},computeForceArrows:i=>{const e=i.getAnchorWorldPosition("rightKneePit");return[{origin:{x:e.x,y:e.y,z:e.z},dir:{x:0,y:.65,z:.76},length:.34,colorHex:3718648}]}},closed_guard:{activeLimbs:{defender:["legR","legL","armL"],attacker:["torso"],intensity:.65},computeForceArrows:(i,e)=>{const t=e.getAnchorWorldPosition("lowerBackCenter");return[{origin:{x:t.x,y:t.y,z:t.z},dir:{x:0,y:-.15,z:-1},length:.34,colorHex:16343874}]}},butterfly_guard:{activeLimbs:{defender:["legR","legL","armR"],attacker:["torso"],intensity:.65},computeForceArrows:(i,e)=>{const t=e.getAnchorWorldPosition("hipLeft");return[{origin:{x:t.x,y:t.y,z:t.z},dir:{x:.3,y:.92,z:-.25},length:.34,colorHex:16343874}]}},half_guard:{activeLimbs:{defender:["legR","armR"],attacker:["torso"],intensity:.62},computeForceArrows:(i,e)=>{const t=e.getAnchorWorldPosition("hipRight");return[{origin:{x:t.x,y:t.y,z:t.z},dir:{x:-.92,y:.15,z:-.35},length:.34,colorHex:16343874}]}},turtle:{activeLimbs:{defender:["armR","armL","head"],attacker:["armR","armL"],intensity:.62},computeForceArrows:i=>{const e=i.getAnchorWorldPosition("rightRibs");return[{origin:{x:e.x,y:e.y+.08,z:e.z},dir:{x:0,y:-1,z:0},length:.3,colorHex:3718648}]}},north_south:{activeLimbs:{defender:["armR","armL"],attacker:["torso","armR","armL"],intensity:.65},computeForceArrows:i=>{const e=i.getLimbMidpointWorld("torso");return[{origin:{x:e.x,y:e.y+.08,z:e.z},dir:{x:0,y:-1,z:0},length:.34,colorHex:3718648}]}},guillotine:{activeLimbs:{defender:["head"],attacker:["armR","armL"],intensity:.78},computeForceArrows:i=>{const e=i.getAnchorWorldPosition("neckLeft"),t=i.getAnchorWorldPosition("neckRight");return[{origin:{x:e.x,y:e.y,z:e.z},dir:{x:-.95,y:.25,z:-.15},length:.28,colorHex:15680580},{origin:{x:t.x,y:t.y,z:t.z},dir:{x:.95,y:.25,z:-.15},length:.28,colorHex:15680580}]}},north_south_choke:{activeLimbs:{defender:["head"],attacker:["torso","armR"],intensity:.76},computeForceArrows:i=>{const e=i.getAnchorWorldPosition("neckRight");return[{origin:{x:e.x,y:e.y,z:e.z},dir:{x:.92,y:-.35,z:.15},length:.3,colorHex:15680580}]}},arm_triangle:{activeLimbs:{defender:["head","armR"],attacker:["armL","torso"],intensity:.78},computeForceArrows:i=>{const e=i.getAnchorWorldPosition("neckLeft"),t=i.getAnchorWorldPosition("neckRight");return[{origin:{x:e.x,y:e.y,z:e.z},dir:{x:-.95,y:-.1,z:-.25},length:.28,colorHex:15680580},{origin:{x:t.x,y:t.y,z:t.z},dir:{x:.95,y:-.1,z:-.25},length:.28,colorHex:15680580}]}}};function Ft(i){const e=Gg[i.id];return{id:i.id,category:i.category,name:i.name,enName:i.enName,beginnerFriendly:i.beginnerFriendly,tier:"base_pose_ready",summary:i.summary,baseWinRatePct:i.baseWinRatePct,isChoke:i.isChoke,chokeSafetyNote:i.isChoke?Vg:void 0,linkedFullSceneId:i.linkedFullSceneId,defaultCamera:i.defaultCamera,introSteps:[{id:`${i.id}_base`,stepNumber:1,title:`${i.name} · 基础位姿`,commentary:i.commentary,durationSec:.8,collisionMode:i.collisionMode,cameraTargetY:i.cameraTargetY,activeLimbs:i.activeLimbs??e?.activeLimbs,computeForceArrows:i.computeForceArrows??e?.computeForceArrows,keyframe:i.keyframe}],decisionPrompt:`当前处于「${i.name}」基础位姿（Phase 2 待补充多帧过渡动画），下方仍可实时模拟体格与体能算分：`,defenseOptions:i.options}}const Wg=[Ft({id:"single_leg",category:"takedown_defense",name:"单腿摔",enName:"Single Leg Takedown",beginnerFriendly:!0,summary:"对手抱起我方右腿控制高度，防守核心是重压肩头、贴脸下压并后跳抽腿。",commentary:"单腿摔关键在头耳紧贴胸侧防断头台；我方应先压稳对方头部再考虑转髋抽腿（Whizzer）。",baseWinRatePct:38,collisionMode:"standing",cameraTargetY:.72,defaultCamera:{position:{x:-2.45,y:1.52,z:2.35},target:{x:-.08,y:.72,z:0}},keyframe:{defender:{pose:ce({pelvisTilt:90,spineFlex:12,shoulderFlexR:54,elbowFlexR:62,shoulderFlexL:48,elbowFlexL:64,hipFlexR:72,hipAbductR:-14,kneeFlexR:42,hipFlexL:16,hipAbductL:14,kneeFlexL:24}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:118,pelvisTurn:180,spineFlex:12,neckFlex:-10,shoulderFlexR:64,elbowFlexR:86,shoulderFlexL:64,elbowFlexL:86,hipFlexR:48,kneeFlexR:64,hipFlexL:34,kneeFlexL:48}),offset:{x:-.24,y:0,z:.34},groundMode:"mat"}},options:Pt("抢 Whizzer 内扣 + 下压头顶抽腿","顺势跳入封闭防守","单脚原地僵站往后仰","turtle","double_leg")}),Ft({id:"body_lock",category:"takedown_defense",name:"抱腰摔",enName:"Body Lock Takedown",beginnerFriendly:!0,summary:"站立抱缠（Clinch）拉头控腰，先抢腋下钩与低重心防被别腿带倒。",commentary:"胸髋贴紧时靠头位置与腋下钩决胜负；重磅对手贴死腰部时切勿直挺腰背硬扛。",baseWinRatePct:40,collisionMode:"standing",cameraTargetY:.84,defaultCamera:{position:{x:-2.42,y:1.65,z:2.15},target:{x:0,y:.86,z:0}},...Tn(Nh),options:Pt("抢腋下钩并后撤沉髋","贴髋尝试反别腿互摔","双脚并拢直背硬拉",void 0,"back_control")}),Ft({id:"closed_guard",category:"bottom_guard",name:"封闭防守",enName:"Closed Guard",beginnerFriendly:!0,summary:"新手下位最可靠的避风港：双脚交叉锁住对方后腰，不断拉头破姿破坏对方起身。",commentary:"封闭防守不只是夹着腰：腿要不停往胸口拉对方骨盆，手控头腕不让对方双手顶肋站起。",baseWinRatePct:54,collisionMode:"guard_choke",cameraTargetY:.36,defaultCamera:{position:{x:-2.2,y:1.5,z:2.15},target:{x:0,y:.36,z:0}},keyframe:{defender:{pose:ce({pelvisTilt:-2,spineFlex:18,neckFlex:18,shoulderFlexR:52,elbowFlexR:68,shoulderFlexL:64,elbowFlexL:62,hipFlexR:88,hipAbductR:-56,kneeFlexR:88,hipFlexL:88,hipAbductL:56,kneeFlexL:88}),offset:{x:0,y:0,z:-.12},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:112,pelvisTurn:180,spineFlex:18,shoulderFlexR:48,elbowFlexR:56,shoulderFlexL:48,elbowFlexL:56,hipFlexR:96,hipAbductR:-18,kneeFlexR:114,ankleFlexR:-68,hipFlexL:96,hipAbductL:18,kneeFlexL:114,ankleFlexL:-68}),offset:{x:0,y:0,z:.16},groundMode:"mat"},postIK:bo},options:Pt("双膝内收控头腕破重心","开脚威胁三角/花扫","双脚松开仰躺休息","triangle","side_control")}),Ft({id:"butterfly_guard",category:"bottom_guard",name:"蝴蝶防守",enName:"Butterfly Guard",beginnerFriendly:!1,summary:"坐姿双脚背内勾对方大腿内侧，无道服高机动防守与反拉扫腿体系。",commentary:"核心在于保持头低于对方胸肩或抢到腋下钩，绝不能背贴平躺变成无钩靶子。",baseWinRatePct:48,collisionMode:"guard_choke",cameraTargetY:.44,defaultCamera:{position:{x:-2.25,y:1.48,z:2.15},target:{x:0,y:.42,z:0}},keyframe:{defender:{pose:ce({pelvisTilt:68,spineFlex:16,shoulderFlexR:54,elbowFlexR:68,shoulderFlexL:54,elbowFlexL:68,hipFlexR:84,hipAbductR:-28,kneeFlexR:110,hipFlexL:84,hipAbductL:28,kneeFlexL:110}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:108,pelvisTurn:180,spineFlex:14,hipFlexR:88,hipAbductR:-22,kneeFlexR:108,hipFlexL:88,hipAbductL:22,kneeFlexL:108}),offset:{x:0,y:0,z:.26},groundMode:"mat"}},options:Pt("双肘护头抢腋下钩控腕","后仰抬钩强行掀扫","向后倒躺丢失双钩","ashi_garami","side_control")}),Ft({id:"half_guard",category:"bottom_guard",name:"半防守与膝盾",enName:"Half Guard / Knee Shield",beginnerFriendly:!0,summary:"被压制后最常用的过渡恢复位：侧身用膝盾顶住胸腹阻断对手贴近压脸。",commentary:"只要不平躺且膝盾立在双方之间，对手就很难给出有效交叉压脸（Crossface）。",baseWinRatePct:44,collisionMode:"top_pin",cameraTargetY:.34,defaultCamera:{position:{x:-2.25,y:1.52,z:2.1},target:{x:-.04,y:.32,z:0}},keyframe:{defender:{pose:ce({pelvisTilt:0,pelvisSide:-46,spineFlex:14,shoulderFlexR:52,elbowFlexR:86,shoulderFlexL:58,elbowFlexL:88,hipFlexR:90,hipAbductR:-16,kneeFlexR:112,hipFlexL:62,hipAbductL:18,kneeFlexL:92}),offset:{x:.24,y:0,z:.08},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:152,pelvisTurn:102,spineFlex:6,hipFlexR:70,hipAbductR:-18,kneeFlexR:98,hipFlexL:52,hipAbductL:22,kneeFlexL:78}),offset:{x:-.56,y:.44,z:-.18},groundMode:"pin_contact"}},options:Pt("立稳膝盾 + 手帧防压脸并找腋钩","猛力钻头抱单腿起身","放平双肩撤掉膝盾","single_leg","side_control")}),Ft({id:"turtle",category:"bottom_guard",name:"龟防",enName:"Turtle Position",beginnerFriendly:!0,summary:"伏跪蜷缩保护颈肋，是避免压制计分的应急位，但不能长期停滞防止被插双钩拿背。",commentary:"龟防铁律：双肘夹紧膝盖内侧封堵钩腿通道，下巴紧贴锁骨随时准备坐回防守。",baseWinRatePct:32,collisionMode:"guard_choke",cameraTargetY:.44,defaultCamera:{position:{x:-2.2,y:1.48,z:2.05},target:{x:0,y:.42,z:0}},keyframe:{defender:{pose:ce({pelvisTilt:168,spineFlex:26,neckFlex:18,shoulderFlexR:54,elbowFlexR:118,shoulderFlexL:54,elbowFlexL:118,hipFlexR:108,kneeFlexR:122,hipFlexL:108,kneeFlexL:122}),offset:{x:0,y:0,z:.14},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:128,pelvisTurn:0,spineFlex:16,shoulderFlexR:54,elbowFlexR:62,shoulderFlexL:54,elbowFlexL:62,hipFlexR:88,kneeFlexR:106,hipFlexL:88,kneeFlexL:106}),offset:{x:0,y:0,z:-.34},groundMode:"mat"}},options:Pt("夹肘护颈 + 顺势坐臀回半防/封闭","直接抬头往外猛起身","肘膝张开原地僵蹲","half_guard","back_control")}),Ft({id:"mount",category:"pin_escape",name:"骑乘",enName:"Mount Position",beginnerFriendly:!0,summary:"对手跨坐胸腹形成最大重力压制，逃脱首要原则是双肘贴肋保护颈臂、切忌直臂乱推。",commentary:"高骑进腋窝后起桥失效；应先在低骑封腕起桥（Upa）或虾行肘膝逃脱（Elbow-Knee）。",baseWinRatePct:24,collisionMode:"top_pin",cameraTargetY:.34,defaultCamera:{position:{x:-2.4,y:1.72,z:2.08},target:{x:0,y:.32,z:-.05}},...Tn(Dh),options:Pt("屈肘贴肋 + 侧身虾行插膝回半防","封住同侧手腕和脚再起桥翻身","伸直双臂顶胸口乱推","half_guard","armbar")}),Ft({id:"north_south",category:"pin_escape",name:"南北位",enName:"North-South Position",beginnerFriendly:!1,summary:"对手头对脚跨胸压住肩线，重点防对手切转南北绞或顺势拿臂木村。",commentary:"双肘收窄护肋、手架髋骨阻止对方胸口下沉，同时创造侧转恢复腿部空间。",baseWinRatePct:28,collisionMode:"top_pin",cameraTargetY:.28,defaultCamera:{position:{x:-2.35,y:1.62,z:1.98},target:{x:0,y:.28,z:-.18}},keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:4,neckFlex:12,shoulderFlexR:48,elbowFlexR:92,shoulderFlexL:48,elbowFlexL:92,hipFlexR:62,kneeFlexR:96,hipFlexL:62,kneeFlexL:96}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:168,pelvisTurn:0,spineFlex:-6,shoulderFlexR:48,elbowFlexR:64,shoulderFlexL:48,elbowFlexL:64,hipFlexR:54,hipAbductR:-20,kneeFlexR:88,hipFlexL:54,hipAbductL:20,kneeFlexL:88}),offset:{x:0,y:.44,z:-.42},groundMode:"pin_contact"}},options:Pt("双肘贴肋架髋 + 侧转找回侧控/半防","猛起桥硬掀翻对手","把手伸过头顶抱对手大腿","side_control","north_south_choke")}),Ft({id:"back_control",category:"pin_escape",name:"拿背",enName:"Back Control",beginnerFriendly:!0,summary:"全场最危险的落后位置：双手先保颈防裸绞（Two-on-one），再设法把肩背贴回垫面。",commentary:"在双钩与安全带控制下，优先收紧下巴并用双手抓死绞臂（非抓脚钩），避免被瞬间锁死。",baseWinRatePct:18,collisionMode:"guard_choke",cameraTargetY:.56,defaultCamera:{position:{x:-2.05,y:1.56,z:2.02},target:{x:0,y:.62,z:-.05}},...Tn(yo),options:Pt("死收下巴 + 双手控绞臂并滑背贴垫","尝试扒开对手下半身脚钩","挺胸抬头往后硬顶",void 0,"rnc")}),Ft({id:"americana",category:"submission_escape",name:"美国锁",enName:"Americana / Keylock",beginnerFriendly:!0,summary:"肩外旋锁：已包含完整 5 步推演场景，可一键跳转至「侧控与压脸（接美国锁推演）」。",commentary:"手腕被钉死在垫面时抬肘才会产生强扭矩；解脱核心是收肘贴肋并双手互扣保护。",baseWinRatePct:26,collisionMode:"top_pin",cameraTargetY:.28,defaultCamera:{position:{x:-.95,y:1.92,z:-1.78},target:{x:-.3,y:.22,z:-.36}},...Tn(kh),linkedFullSceneId:"side_control",options:Pt("双手互扣护腕 + 屈肘贴肋虾行","借汗水尝试向外微拉手腕","背向翻身躲避疼痛","half_guard","back_control")}),Ft({id:"kimura",category:"submission_escape",name:"木村锁",enName:"Kimura",beginnerFriendly:!0,summary:"肩内旋锁：双手四字锁腕推向后背，初阶必会「抓裤腰/贴腰线」争取时间。",commentary:"一旦肘弯 90° 被拉离肋骨并扭向背后就必须立刻拍垫；防守先靠抓大腿/腰带稳住肘部。",baseWinRatePct:26,collisionMode:"top_pin",cameraTargetY:.3,defaultCamera:{position:{x:.38,y:1.88,z:1.98},target:{x:-.26,y:.28,z:-.22}},...Tn(Ih),options:Pt("双手抓大腿/裤腰锁定肩角防拉背","顺势前滚抢反制位","放松手臂让手腕脱离身体",void 0,"armbar")}),Ft({id:"armbar",category:"submission_escape",name:"十字固",enName:"Armbar",beginnerFriendly:!0,summary:"肘关节超伸锁：髋顶肘后形成杠杆支点，防御关键是屈肘抱手、转拇指偏离发力面。",commentary:"痛感通常先到但绝不硬扛：未成型前迅速屈肘抱手（S扣）并把肘尖抽离对方髋部。",baseWinRatePct:22,collisionMode:"joint_lock",cameraTargetY:.38,defaultCamera:{position:{x:1.75,y:1.82,z:2.1},target:{x:-.22,y:.36,z:-.34}},...Tn(Lh),options:Pt("双手紧抱 + 转拇指并顺势往头侧翻堆压","纯靠肱二头肌硬扛拉回","慌乱往后硬抽直臂","side_control",void 0)}),Ft({id:"rnc",category:"submission_escape",name:"裸绞",enName:"Rear Naked Choke",beginnerFriendly:!0,isChoke:!0,summary:"背后血流绞：肘尖对准喉下挤压双侧颈动脉，绝无倒计时，拍垫即松！",commentary:"机制主要是双侧颈部血管受压。防守永远先「双手拉死绞臂手腕」并把下巴埋紧锁骨。",baseWinRatePct:16,collisionMode:"guard_choke",cameraTargetY:.62,defaultCamera:{position:{x:-2.05,y:1.62,z:2.02},target:{x:0,y:.62,z:-.05}},...Tn(yo),options:Pt("二控一扯下绞臂 + 下巴埋胸滑背贴垫","快速拧头试图钻开肘窝","用单手硬掰对方二头肌",void 0,void 0)}),Ft({id:"guillotine",category:"submission_escape",name:"断头台",enName:"Guillotine Choke",beginnerFriendly:!0,isChoke:!0,summary:"正面环颈高频绞技（常见于下潜低头时），防断头台第一步是立刻抬头过肩并控手。",commentary:"被抱头时立刻往对方环颈手臂相反一侧跳腿过腿（Von Flue 思路），绝不原地低头猛挣。",baseWinRatePct:28,collisionMode:"standing",cameraTargetY:.68,defaultCamera:{position:{x:-2.35,y:1.56,z:2.15},target:{x:0,y:.66,z:0}},keyframe:{defender:{pose:ce({pelvisTilt:114,spineFlex:22,neckFlex:18,shoulderFlexR:58,elbowFlexR:74,shoulderFlexL:58,elbowFlexL:74,hipFlexR:54,kneeFlexR:84,hipFlexL:58,kneeFlexL:86}),offset:{x:0,y:0,z:-.36},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:98,pelvisTurn:180,spineFlex:14,shoulderFlexR:68,elbowFlexR:98,shoulderFlexL:58,elbowFlexL:88,hipFlexR:38,kneeFlexR:54,hipFlexL:34,kneeFlexL:48}),offset:{x:.08,y:0,z:.36},groundMode:"mat"}},options:Pt("双手控绞臂手腕 + 跳到无头侧压肩","抬头挺腰尝试硬抽脖子","慌乱顺势跪趴低头冲撞","side_control",void 0)}),Ft({id:"north_south_choke",category:"submission_escape",name:"南北绞",enName:"North-South Choke",beginnerFriendly:!1,isChoke:!0,summary:"无道服高隐蔽血流绞，利用侧肋与环颈前臂挤压双侧颈血管，应提前防对方滑低肩位。",commentary:"一旦对方胸口越压越低且喉部陷入二头肌下，立刻转向对手并推高对方的腋下/肋侧空间。",baseWinRatePct:24,collisionMode:"top_pin",cameraTargetY:.28,defaultCamera:{position:{x:-2.25,y:1.56,z:1.95},target:{x:0,y:.26,z:-.18}},keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:2,neckTurn:-22,shoulderFlexR:52,elbowFlexR:84,shoulderFlexL:48,elbowFlexL:88,hipFlexR:56,kneeFlexR:92,hipFlexL:56,kneeFlexL:92}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:172,pelvisTurn:0,spineFlex:-4,shoulderFlexR:62,elbowFlexR:92,shoulderFlexL:44,elbowFlexL:72,hipFlexR:48,hipAbductR:-22,kneeFlexR:82,hipFlexL:48,hipAbductL:22,kneeFlexL:82}),offset:{x:-.06,y:.42,z:-.44},groundMode:"pin_contact"}},options:Pt("双肘护颌 + 推肋转向对手造气道空间","左右猛扭脖子挣扎","伸直双臂抱对手后背拉近","side_control",void 0)}),Ft({id:"triangle",category:"submission_escape",name:"三角绞",enName:"Triangle Choke",beginnerFriendly:!0,isChoke:!0,summary:"标准四字腿锁 + 一手在内一手在外，核心逃脱是立刻抬头挺直脊柱并防对方拉头切角。",commentary:"在「腿弯扣踝」还没锁死前，外侧手顶髋、抬头挺胸并顺势堆压是最经典解脱顺序。",baseWinRatePct:26,collisionMode:"guard_choke",cameraTargetY:.48,defaultCamera:{position:{x:-2.25,y:1.68,z:2.15},target:{x:0,y:.5,z:.02}},...Tn(Ph),options:Pt("外侧手顶髋 + 抬头挺背堆压破扣踝","抱紧对方双腿向后拖步拉距","顺势往被困手臂一侧低头栽倒","side_control",void 0)}),Ft({id:"arm_triangle",category:"submission_escape",name:"肩固绞",enName:"Arm-Triangle Choke",beginnerFriendly:!0,isChoke:!0,summary:"利用自己被压在脸颊一侧的手臂与对手二头肌夹闭双侧颈血管，防御先「接电话动作」。",commentary:"被困手臂抬起贴耳做出「接电话（Answer the Phone）」动作，并保持面朝对手侧身减轻挤压。",baseWinRatePct:28,collisionMode:"top_pin",cameraTargetY:.3,defaultCamera:{position:{x:-2.3,y:1.62,z:2.02},target:{x:-.1,y:.28,z:-.14}},keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:4,neckTurn:28,shoulderFlexR:72,shoulderAbductR:-18,elbowFlexR:112,shoulderFlexL:42,elbowFlexL:86,hipFlexR:54,kneeFlexR:88,hipFlexL:58,kneeFlexL:88}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:168,pelvisTurn:90,spineFlex:-6,shoulderFlexL:64,elbowFlexL:92,shoulderFlexR:54,elbowFlexR:82,hipFlexR:58,hipAbductR:-22,kneeFlexR:92,hipFlexL:38,hipAbductL:24,kneeFlexL:64}),offset:{x:-.34,y:.42,z:-.22},groundMode:"pin_contact"}},options:Pt("被困手「接电话」贴耳 + 面向对手收空间","试图往反方向起桥滚身","放开手肘向下伸直手臂","half_guard",void 0)}),Ft({id:"ashi_garami",category:"submission_escape",name:"直脚踝锁 / 基础缠腿",enName:"Ashi Garami / Straight Ankle Lock",beginnerFriendly:!1,summary:"无道服基础下肢缠斗位：先守住「踩脚底/藏脚跟」，一旦膝线被锁死切勿硬滚硬抽。",commentary:"提示：足跟勾方向与主伤韧带在各教材表述略有差异；面对缠腿优先推掉外脚踩踏、藏起脚跟并尽快拍垫。",baseWinRatePct:30,collisionMode:"joint_lock",cameraTargetY:.34,defaultCamera:{position:{x:1.85,y:1.62,z:2.18},target:{x:-.22,y:.34,z:.44}},...Tn(Fh),options:Pt("把脚掌踩实垫面「穿靴子」+ 推掉对手外脚清膝线","顺对手扭转方向早期轻滚卸力","膝线被锁死后猛力反向抽腿",void 0,void 0)})];function ns(i){const e=i.getMinGroundY();Number.isFinite(e)&&i.translateWorld(0,.002-e,0)}function _i(i){return{x:i.x,y:i.y,z:i.z}}function fc(i,e,t,n){const s=mn(n),r=i.getLandmarks(),a=e.getLandmarks();Le(e,"legR",new x(a.hipR.x-.34,.06,r.hipR.z+.14),new x(r.hipR.x-s.pelvisHalfWidth-.06,.13,r.hipR.z),{maxFlexDeg:118}),Le(e,"legL",new x(a.hipL.x-.44,.06,r.chest.z-.34),new x(a.hipL.x-.24,.14,r.chest.z-.26),{maxFlexDeg:96}),ns(e);const o=e.getLandmarks();pt(e,"armL",i,"neckLeft",new x(r.head.x-s.headRadius-.18,.22,r.head.z-.16),new x(.06,-.02,-.04)),pt(e,"armR",i,"leftRibs",new x(r.chest.x,r.chest.y+.26,r.chest.z+.28),new x(.04,.02,.08)),Le(i,"armR",new x(o.chest.x+.04,o.chest.y+.02,o.chest.z+.08),new x(r.shoulderR.x-.26,r.shoulderR.y+.2,r.shoulderR.z+.2))}function mc(i,e){const t=i.getLandmarks(),n=e.getLandmarks();Le(e,"legR",new x(n.hipR.x-.34,.065,t.hipR.z+.14),new x(n.hipR.x-.14,.14,t.hipR.z),{maxFlexDeg:118}),Le(e,"legL",new x(n.hipL.x-.42,.065,t.chest.z-.32),new x(n.hipL.x-.22,.14,t.chest.z-.24),{maxFlexDeg:96}),ns(e),pt(e,"armL",i,"rightWrist",new x(t.elbowR.x-.2,Math.max(.24,t.elbowR.y+.16),t.head.z-.2),new x(0,.025,0)),pt(e,"armR",e,"leftWrist",new x(t.elbowR.x-.14,Math.max(.08,t.elbowR.y-.1),t.elbowR.z+.24),new x(0,-.015,.02))}function zh(i,e){const t=i.getLandmarks(),n=e.getLandmarks();Le(e,"legR",new x(n.hipR.x-.34,.065,t.hipR.z+.16),new x(n.hipR.x-.14,.16,t.hipR.z),{maxFlexDeg:118}),Le(e,"legL",new x(n.hipL.x-.4,.065,t.chest.z-.26),new x(n.hipL.x-.2,.16,t.chest.z-.16),{maxFlexDeg:98}),ns(e)}function Xg(i,e,t){zh(i,e);const n=i.getLandmarks(),s=Math.min(1,Math.max(.15,t));pt(i,"armL",e,"neckRight",new x(n.chest.x-.08,n.chest.y+.28,n.head.z-.14),new x(.03,.02,.02),{weight:s}),pt(i,"armR",e,"hipRight",new x(n.shoulderR.x+.04,n.pelvis.y+.24,n.pelvis.z+.16),new x(.04,.03,.02),{weight:s})}function $g(i,e,t,n,s){zh(i,e);const r=mn(n),a=mn(s),o=i.getLandmarks(),l=e.getAnchorWorldPosition("hipRight"),c=Math.min(1,Math.max(.15,t));pt(i,"armL",e,"neckRight",new x(o.chest.x-.08,o.chest.y+.28,o.head.z-.14),new x(.03,.02,.02),{weight:1}),pt(i,"armR",e,"hipRight",new x(o.shoulderR.x+.04,o.pelvis.y+.24,o.pelvis.z+.16),new x(.04,.03,.02),{weight:1}),Le(i,"legR",new x(o.pelvis.x-.08,.16,o.pelvis.z+.24),new x(l.x+a.pelvisHalfWidth+r.thighRadius+.14,.44,l.z-.06),{maxFlexDeg:126,weight:c})}function gc(i,e){const t=i.getLandmarks(),n=e.getLandmarks();Le(e,"legR",new x(n.hipR.x-.34,.06,t.hipR.z+.14),new x(n.hipR.x-.14,.14,t.hipR.z),{maxFlexDeg:118}),Le(e,"legL",new x(n.hipL.x-.42,.06,t.chest.z-.3),new x(n.hipL.x-.22,.14,t.chest.z-.2),{maxFlexDeg:96}),ns(e),pt(e,"armL",i,"rightWrist",new x(t.elbowR.x-.2,.24,t.head.z-.14),new x(-.02,.02,0)),pt(e,"armR",i,"rightWrist",new x(t.elbowR.x-.2,.2,t.elbowR.z+.18),new x(.02,.02,.04))}function xc(i,e){const t=i.getLandmarks(),n=e.getLandmarks();ns(i),Le(e,"legR",new x(n.hipR.x+.08,.08,t.hipR.z+.04),new x(n.hipR.x+.16,.22,t.hipR.z-.18),{maxFlexDeg:120}),Le(e,"legL",new x(n.hipL.x-.08,.08,t.hipL.z+.04),new x(n.hipL.x-.16,.22,t.hipL.z-.18),{maxFlexDeg:120}),ns(e);const s=e.getLandmarks();pt(e,"armR",i,"neckLeft",new x(s.shoulderR.x+.24,s.chest.y+.06,s.chest.z),new x(.04,.02,.04)),pt(e,"armL",i,"leftRibs",new x(s.shoulderL.x-.24,s.chest.y+.04,s.chest.z),new x(.02,.08,.02))}const _c=i=>{const e=i.getLimbMidpointWorld("torso"),t=i.getAnchorWorldPosition("neckLeft");return[{origin:_i(e),dir:{x:0,y:-1,z:0},length:.36,colorHex:3718648},{origin:_i(t),dir:{x:.85,y:-.25,z:-.45},length:.32,colorHex:16096779}]},rr=i=>{const e=i.getAnchorWorldPosition("rightWrist");return[{origin:_i(e),dir:{x:0,y:-.35,z:.94},length:.36,colorHex:15680580},{origin:_i(i.getLimbMidpointWorld("armR")),dir:{x:0,y:.92,z:-.38},length:.28,colorHex:16096779}]},vc=(i,e)=>{const t=i.getAnchorWorldPosition("rightWrist"),n=e.getAnchorWorldPosition("hipRight");return[{origin:_i(t),dir:{x:.85,y:.32,z:.42},length:.32,colorHex:16343874},{origin:_i(n),dir:{x:-.92,y:.15,z:-.35},length:.36,colorHex:16343874}]},yc=i=>{const e=i.getAnchorWorldPosition("neckLeft");return[{origin:_i(e),dir:{x:-.25,y:-.45,z:.85},length:.36,colorHex:15680580}]},bc={id:"side_control",category:"pin_escape",name:"侧控与压脸（接美国锁推演）",enName:"Side Control / Crossface",beginnerFriendly:!0,tier:"full_interactive",summary:"完整 5 步推演：胸压侧控 → 枕头手压脸转头 → 抓腕构筑美国锁 → 三选一逃脱决策动画与复盘。",baseWinRatePct:28,defaultCamera:{position:{x:-2.65,y:1.78,z:2.48},target:{x:-.16,y:.34,z:-.18}},introSteps:[{id:"sc_step_1_pin",stepNumber:1,title:"标准侧控胸压",commentary:"对手双膝接地把胸口沉压在你胸部上方。先记住：别把背贴死平躺，保持微侧身随时留出虾行空间。",durationSec:.8,collisionMode:"top_pin",cameraTargetY:.28,activeLimbs:{defender:["armR"],attacker:["torso","armL","armR"],intensity:.55},computeForceArrows:_c,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:4,neckFlex:8,shoulderFlexR:46,shoulderAbductR:-26,elbowFlexR:86,shoulderFlexL:42,shoulderAbductL:24,elbowFlexL:82,hipFlexR:54,hipAbductR:-18,kneeFlexR:88,hipFlexL:58,hipAbductL:16,kneeFlexL:88}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:168,pelvisTurn:90,spineFlex:-6,neckFlex:12,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:34,hipAbductL:24,kneeFlexL:58}),offset:{x:-.34,y:.44,z:-.14},groundMode:"pin_contact"},postIK:fc}},{id:"sc_step_2_crossface",stepNumber:2,title:"枕头手压脸转头 (Crossface)",commentary:"对手用肩臂强压你的下颌把脸扭向远侧！一旦头被扭离对方，脊柱很难发力，起桥效率暴跌。",durationSec:1.4,easing:"easeInOutCubic",collisionMode:"top_pin",cameraTargetY:.26,activeLimbs:{defender:["head"],attacker:["armL","torso"],intensity:.72},computeForceArrows:_c,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:2,neckFlex:8,neckTurn:48,shoulderFlexR:38,shoulderAbductR:-32,elbowFlexR:88,shoulderFlexL:42,shoulderAbductL:24,elbowFlexL:82,hipFlexR:52,hipAbductR:-18,kneeFlexR:88,hipFlexL:58,hipAbductL:16,kneeFlexL:88}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:166,pelvisTurn:90,spineFlex:-6,neckFlex:14,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:36,hipAbductL:24,kneeFlexL:60}),offset:{x:-.34,y:.42,z:-.22},groundMode:"pin_contact"},postIK:fc}},{id:"sc_step_3_americana_grab",stepNumber:3,title:"抓腕钉地构筑美国锁",commentary:"注意！对手已抓住你的右手腕往垫面压去，并准备从你肘下穿过扣成四字。肘部离身越远越危险。",durationSec:1.4,easing:"easeInOutCubic",collisionMode:"top_pin",cameraTargetY:.26,activeLimbs:{defender:["armR"],attacker:["armL","armR"],intensity:.8},computeForceArrows:rr,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:4,neckFlex:8,neckTurn:36,shoulderFlexR:16,shoulderAbductR:-78,shoulderTwistR:-32,elbowFlexR:92,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:54,hipAbductR:-16,kneeFlexR:86,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:170,pelvisTurn:90,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:-.62,y:.46,z:-.36},groundMode:"pin_contact"},postIK:mc}},{id:"sc_step_4_decision",stepNumber:4,title:"手腕即将被钉死 — 决策点",commentary:"趁右手腕还没被完全钉平到垫面，你必须立刻做出选择：保住肘部框架、硬挣、还是翻身逃跑？",durationSec:.65,collisionMode:"top_pin",pauseForDecision:!0,cameraTargetY:.26,activeLimbs:{defender:["armR","armL"],attacker:["armL","armR"],intensity:.72},computeForceArrows:rr,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:4,neckFlex:8,neckTurn:30,shoulderFlexR:18,shoulderAbductR:-72,shoulderTwistR:-26,elbowFlexR:92,shoulderFlexL:36,shoulderAbductL:22,elbowFlexL:82,hipFlexR:54,hipAbductR:-16,kneeFlexR:86,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:170,pelvisTurn:90,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:-.6,y:.46,z:-.36},groundMode:"pin_contact"},postIK:mc}}],decisionPrompt:"对手正把你右手腕往垫面压，即将扣死四字美国锁，你怎么解？",defenseOptions:[{id:"shrimp_half_guard",label:"① 侧身贴肘 + 扣腕护手 + 桥顶虾行回半防",shortTag:"最优解 · 黄金防守原则",beginnerDifficulty:1,baseRating:"brilliant",baseWinDeltaPct:28,baseCardioCostPct:16,strengthRequirement:5,timingWindowScore:76,sweatSensitivity:.2,giGripBonusPct:-3,favorsWrestleUp:!1,nextSceneId:"half_guard",pros:["左手扣紧右手腕形成双腕防线，手肘紧贴肋骨让肩锁失去杠杆。","面向对手侧身桥顶虾行，顺势塞入膝盾恢复半防守（Half Guard），新手必练。"],cons:["若对手体重远重于你，需要连续两次小桥顶+虾行才能抽回腿部空间。"],nextStepHint:"成功塞进膝盾后，优先稳住呼吸，再选择留地面半防还是造空间 Wrestle-up。",branchSteps:[{id:"sc_b1_tuck",stepNumber:5,title:"建立颈/髋框架 + 侧身虾行撤臀",commentary:"先转髋面向对手，左前臂架住对手颈侧防压脸、右肘贴肋架住髋部，同时臀部后撤拉开空间。",durationSec:1,collisionMode:"top_pin",cameraTargetY:.28,activeLimbs:{defender:["armR","armL","torso"],attacker:["torso"],intensity:.7},computeForceArrows:vc,keyframe:{defender:{pose:ce({pelvisTilt:0,pelvisSide:-32,spineFlex:12,neckTurn:-14,shoulderFlexR:48,shoulderAbductR:-18,elbowFlexR:112,shoulderFlexL:62,shoulderAbductL:16,elbowFlexL:92,hipFlexR:72,hipAbductR:-18,kneeFlexR:100,hipFlexL:62,hipAbductL:16,kneeFlexL:94}),offset:{x:.16,y:0,z:.06},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:166,pelvisTurn:90,spineFlex:-4,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:42,hipAbductL:24,kneeFlexL:68}),offset:{x:-.62,y:.46,z:-.26},groundMode:"pin_contact"},postIK:Xg}},{id:"sc_b1_shield",stepNumber:6,title:"膝盖切入 Knee Shield 完成回防",commentary:"维持肘腕框架，把近侧右膝顺着拉开的胸腹空隙切入建立膝盾，成功解除压扁与美国锁威胁！",durationSec:1.2,collisionMode:"top_pin",cameraTargetY:.3,activeLimbs:{defender:["legR","armR","armL"],attacker:["torso"],intensity:.76},computeForceArrows:vc,keyframe:{defender:{pose:ce({pelvisTilt:0,pelvisSide:-48,spineFlex:16,neckTurn:-22,shoulderFlexR:54,shoulderAbductR:-16,elbowFlexR:110,shoulderFlexL:64,shoulderAbductL:18,elbowFlexL:88,hipFlexR:92,hipAbductR:-16,kneeFlexR:112,hipFlexL:64,hipAbductL:14,kneeFlexL:92}),offset:{x:.28,y:0,z:.1},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:154,pelvisTurn:90,spineFlex:4,hipFlexR:68,hipAbductR:-20,kneeFlexR:96,hipFlexL:48,hipAbductL:24,kneeFlexL:74}),offset:{x:-.58,y:.46,z:-.22},groundMode:"pin_contact"},postIK:$g}}]},{id:"brute_straighten_arm",label:"② 纯靠蛮力向外拉直手臂硬挣",shortTag:"高消耗 · 极易反被十字固",beginnerDifficulty:2,baseRating:"blunder",baseWinDeltaPct:-14,baseCardioCostPct:36,strengthRequirement:9,timingWindowScore:38,sweatSensitivity:.65,giGripBonusPct:-10,favorsWrestleUp:!1,nextSceneId:"armbar",pros:["高汗水 No-Gi 且力量绝对占优时，偶尔能硬生生滑出对方单手控制。"],cons:["有氧体能消耗极高，一旦没挣开立刻力竭。","手臂被拉直离开身体保护线后，对手只要跨腿压头就能直接转进十字固！"],nextStepHint:"严禁用肩袖硬抗全身力量；即使手腕打滑，也要第一时间屈肘贴回肋侧。",branchSteps:[{id:"sc_b2_strain",stepNumber:5,title:"强行把右臂向外推直",commentary:"警告：你在用小肌群对抗对手的全身重量，体能急剧燃烧，肩肘关节彻底暴露。",durationSec:1,collisionMode:"top_pin",cameraTargetY:.28,activeLimbs:{defender:["armR"],attacker:["armL","armR"],intensity:.85},computeForceArrows:rr,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:2,neckTurn:28,shoulderFlexR:48,shoulderAbductR:-86,shoulderTwistR:-8,elbowFlexR:16,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:54,hipAbductR:-18,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:168,pelvisTurn:90,spineFlex:-4,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:-.58,y:.46,z:-.34},groundMode:"pin_contact"},postIK:gc}},{id:"sc_b2_armbar_risk",stepNumber:6,title:"直臂暴露面临十字固转换",commentary:"若没滑脱，对手顺着你伸直的手臂就能收肘转进十字固，比原先更危险。",durationSec:1.2,collisionMode:"top_pin",cameraTargetY:.3,activeLimbs:{defender:["armR"],attacker:["armL","armR"],intensity:.92},computeForceArrows:rr,keyframe:{defender:{pose:ce({pelvisTilt:0,spineFlex:4,neckTurn:18,shoulderFlexR:82,shoulderAbductR:-42,elbowFlexR:8,shoulderFlexL:36,shoulderAbductL:26,elbowFlexL:80,hipFlexR:54,hipAbductR:-18,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:164,pelvisTurn:90,spineFlex:-2,hipFlexR:68,hipAbductR:-20,kneeFlexR:94,hipFlexL:44,hipAbductL:24,kneeFlexL:68}),offset:{x:-.54,y:.46,z:-.36},groundMode:"pin_contact"},postIK:gc}}]},{id:"panic_turn_away",label:"③ 慌乱往反方向翻身背对对手",shortTag:"高危昏招 · 直接送背",beginnerDifficulty:1,baseRating:"blunder",baseWinDeltaPct:-32,baseCardioCostPct:18,strengthRequirement:4,timingWindowScore:25,sweatSensitivity:-.3,giGripBonusPct:-12,favorsWrestleUp:!1,nextSceneId:"back_control",pros:["暂时躲开了眼前的美国锁与肩部疼痛压力。"],cons:["在无道服实战里最忌讳把整个后背让出去！对手立刻插双钩拿下背位威胁裸绞。","从侧控落入拿背（Back Control）是胜率暴跌最快的失误之一。"],nextStepHint:"牢记铁律：压制下优先「转向对手」造框架，绝对不要慌乱背转躲压。",branchSteps:[{id:"sc_b3_turn",stepNumber:5,title:"慌乱背向翻滚",commentary:"警告：你在向远离对手的一侧翻身，颈部与背部完全暴露在对手视野内！",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.36,activeLimbs:{defender:["torso"],attacker:["armR","armL"],intensity:.78},computeForceArrows:yc,keyframe:{defender:{pose:ce({pelvisTilt:0,pelvisSide:108,spineFlex:18,shoulderFlexR:42,elbowFlexR:92,shoulderFlexL:42,elbowFlexL:92,hipFlexR:72,kneeFlexR:98,hipFlexL:72,kneeFlexL:98}),offset:{x:.14,y:0,z:.06},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:112,pelvisTurn:142,spineFlex:18,hipFlexR:82,kneeFlexR:102,hipFlexL:78,kneeFlexL:96}),offset:{x:-.18,y:0,z:-.22},groundMode:"mat"},postIK:xc}},{id:"sc_b3_back_lost",stepNumber:6,title:"送背被插入双钩与锁颈",commentary:"昏招结果：对手顺势绕到背后插钩并环颈准备裸绞，逃脱难度翻倍！",durationSec:1.2,collisionMode:"guard_choke",cameraTargetY:.42,activeLimbs:{defender:["head","torso"],attacker:["armR","legR","legL"],intensity:.9},computeForceArrows:yc,keyframe:{defender:{pose:ce({pelvisTilt:132,pelvisTurn:0,spineFlex:22,neckFlex:14,shoulderFlexR:46,elbowFlexR:96,shoulderFlexL:46,elbowFlexL:96,hipFlexR:88,kneeFlexR:112,hipFlexL:88,kneeFlexL:112}),offset:{x:0,y:0,z:.16},groundMode:"mat"},attacker:{pose:ce({pelvisTilt:108,pelvisTurn:0,spineFlex:18,hipFlexR:84,hipAbductR:-24,kneeFlexR:96,hipFlexL:84,hipAbductL:24,kneeFlexL:96}),offset:{x:0,y:0,z:-.24},groundMode:"mat"},postIK:xc}}]}]},Uh=new Map([[Mo.id,Mo],[bc.id,bc],...Wg.map(i=>[i.id,i])]),qg=["single_leg","double_leg","body_lock","closed_guard","butterfly_guard","half_guard","turtle","side_control","mount","north_south","back_control","americana","kimura","armbar","rnc","guillotine","north_south_choke","triangle","arm_triangle","ashi_garami"],Yg=qg.map(i=>{const e=Uh.get(i);if(!e)throw new Error(`动作库缺失 ID: ${i}`);return e});function So(i){return Uh.get(i)??Mo}const _a=Math.PI/180,Kg=["pelvis","spine","neck","shoulderR","elbowR","forearmTwistR","wristR","shoulderL","elbowL","forearmTwistL","wristL","hipR","kneeR","tibiaTwistR","ankleR","hipL","kneeL","tibiaTwistL","ankleL"];function Oh(i,e="easeInOutCubic"){const t=Math.max(0,Math.min(1,i));switch(e){case"linear":return t;case"easeOutQuad":return 1-(1-t)*(1-t);case"easeInOutCubic":default:return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}}function Dt(i,e,t,n){const s=new Tt().setFromEuler(new rn(i*_a,e*_a,t*_a,n));return[s.x,s.y,s.z,s.w]}function jg(i){const e=wh(i.pelvisTilt,i.pelvisTurn,i.pelvisSide);return{pelvis:[e.x,e.y,e.z,e.w],spine:Dt(i.spineFlex,i.spineTurn??0,0,"YXZ"),neck:Dt(i.neckFlex,i.neckTurn??0,0,"YXZ"),shoulderR:Dt(-i.shoulderFlexR,i.shoulderTwistR,i.shoulderAbductR,"XZY"),elbowR:Dt(-i.elbowFlexR,0,0,"XYZ"),forearmTwistR:Dt(0,-i.forearmTwistR,0,"XYZ"),wristR:Dt(-i.wristFlexR,0,0,"XYZ"),shoulderL:Dt(-i.shoulderFlexL,i.shoulderTwistL,i.shoulderAbductL,"XZY"),elbowL:Dt(-i.elbowFlexL,0,0,"XYZ"),forearmTwistL:Dt(0,i.forearmTwistL,0,"XYZ"),wristL:Dt(-i.wristFlexL,0,0,"XYZ"),hipR:Dt(-i.hipFlexR,i.hipTwistR,i.hipAbductR,"XZY"),kneeR:Dt(i.kneeFlexR,0,0,"XYZ"),tibiaTwistR:Dt(0,-i.tibiaTwistR,0,"XYZ"),ankleR:Dt(i.ankleFlexR,0,0,"XYZ"),hipL:Dt(-i.hipFlexL,i.hipTwistL,i.hipAbductL,"XZY"),kneeL:Dt(i.kneeFlexL,0,0,"XYZ"),tibiaTwistL:Dt(0,i.tibiaTwistL,0,"XYZ"),ankleL:Dt(i.ankleFlexL,0,0,"XYZ")}}function Qe(i,e,t){return i+(e-i)*t}function Zg(i,e,t){return{pelvisTilt:Qe(i.pelvisTilt,e.pelvisTilt,t),pelvisTurn:Qe(i.pelvisTurn,e.pelvisTurn,t),pelvisSide:Qe(i.pelvisSide,e.pelvisSide,t),spineFlex:Qe(i.spineFlex,e.spineFlex,t),spineTurn:Qe(i.spineTurn??0,e.spineTurn??0,t),neckFlex:Qe(i.neckFlex,e.neckFlex,t),neckTurn:Qe(i.neckTurn??0,e.neckTurn??0,t),shoulderFlexR:Qe(i.shoulderFlexR,e.shoulderFlexR,t),shoulderAbductR:Qe(i.shoulderAbductR,e.shoulderAbductR,t),shoulderTwistR:Qe(i.shoulderTwistR,e.shoulderTwistR,t),elbowFlexR:Qe(i.elbowFlexR,e.elbowFlexR,t),forearmTwistR:Qe(i.forearmTwistR,e.forearmTwistR,t),wristFlexR:Qe(i.wristFlexR,e.wristFlexR,t),shoulderFlexL:Qe(i.shoulderFlexL,e.shoulderFlexL,t),shoulderAbductL:Qe(i.shoulderAbductL,e.shoulderAbductL,t),shoulderTwistL:Qe(i.shoulderTwistL,e.shoulderTwistL,t),elbowFlexL:Qe(i.elbowFlexL,e.elbowFlexL,t),forearmTwistL:Qe(i.forearmTwistL,e.forearmTwistL,t),wristFlexL:Qe(i.wristFlexL,e.wristFlexL,t),hipFlexR:Qe(i.hipFlexR,e.hipFlexR,t),hipAbductR:Qe(i.hipAbductR,e.hipAbductR,t),hipTwistR:Qe(i.hipTwistR,e.hipTwistR,t),kneeFlexR:Qe(i.kneeFlexR,e.kneeFlexR,t),tibiaTwistR:Qe(i.tibiaTwistR,e.tibiaTwistR,t),ankleFlexR:Qe(i.ankleFlexR,e.ankleFlexR,t),hipFlexL:Qe(i.hipFlexL,e.hipFlexL,t),hipAbductL:Qe(i.hipAbductL,e.hipAbductL,t),hipTwistL:Qe(i.hipTwistL,e.hipTwistL,t),kneeFlexL:Qe(i.kneeFlexL,e.kneeFlexL,t),tibiaTwistL:Qe(i.tibiaTwistL,e.tibiaTwistL,t),ankleFlexL:Qe(i.ankleFlexL,e.ankleFlexL,t)}}let va=null,ya=null;const Mc=new WeakMap,Sc=new WeakMap;function wc(i){let e=Sc.get(i);return e||(e=jg(i),Sc.set(i,e)),e}function Jg(i){return i==="defender"?(va||(va=new Sr(Vo)),va):(ya||(ya=new Sr(Rh)),ya)}function Rc(i,e,t){const n=`${t}_${Math.round(e.heightCm)}_${Math.round(e.weightKg)}_${Math.round(e.wingspanCm)}`;let s=Mc.get(i);s||(s=new Map,Mc.set(i,s));const r=s.get(n);if(r!==void 0)return r;const a=Jg(t);a.setBodyProfile(e),a.applyPlacement(i);const o=a.getLandmarks().pelvis.y;return s.set(n,o),o}function Ec(i,e,t,n,s,r){const a=Oh(t,n),o=Rc(i,s,r),l=Rc(e,s,r),c=wc(i.pose),h=wc(e.pose),d={},u=new Tt,p=new Tt;for(const g of Kg){const _=c[g],m=h[g];u.set(_[0],_[1],_[2],_[3]).normalize(),p.set(m[0],m[1],m[2],m[3]).normalize(),u.dot(p)<0&&p.set(-p.x,-p.y,-p.z,-p.w),u.slerp(p,a).normalize(),d[g]=[u.x,u.y,u.z,u.w]}return{position:{x:Qe(i.offset.x,e.offset.x,a),y:Qe(o,l,a),z:Qe(i.offset.z,e.offset.z,a)},groundMode:a<.5?i.groundMode:e.groundMode,quaternions:d,rawPoseFallback:Zg(i.pose,e.pose,a)}}class Qg{constructor(e){G(this,"entry");G(this,"activeBranchId",null);G(this,"isPlaying",!1);G(this,"waitingForDecision",!1);G(this,"branchCompleted",!1);G(this,"speed",1);G(this,"currentTimeSec",0);G(this,"rafId",0);G(this,"lastTickMs",0);G(this,"useExternalClock",!1);G(this,"listeners",new Set);this.entry=e}setExternalClock(e){this.useExternalClock=e,e&&this.stopLoop()}isPlayingNow(){return this.isPlaying}getEntry(){return this.entry}getSteps(){if(!this.activeBranchId)return this.entry.introSteps;const e=this.entry.defenseOptions.find(t=>t.id===this.activeBranchId);return e?[...this.entry.introSteps,...e.branchSteps]:this.entry.introSteps}getStepBoundaries(e){const t=[];let n=0;for(let s=0;s<e.length;s++)n+=s===0?0:Math.max(.25,e[s].durationSec),t.push(n);return t}getTotalDurationSec(){const e=this.getSteps(),t=this.getStepBoundaries(e);return t.length>0?t[t.length-1]:0}getDecisionTimeSec(){const e=this.entry.introSteps,t=this.getStepBoundaries(e);for(let n=0;n<e.length;n++)if(e[n].pauseForDecision)return t[n];return null}getCurrentStepInfo(){const e=this.getSteps();if(e.length===0)throw new Error(`动作 ${this.entry.id} 缺少关键帧步骤`);const t=this.getStepBoundaries(e),n=t[t.length-1],s=Math.max(0,Math.min(n,this.currentTimeSec));if(e.length===1||s<=0)return{index:0,fromIndex:0,localT:1,step:e[0],prevStep:e[0]};for(let a=1;a<e.length;a++){const o=t[a-1],l=t[a];if(s<=l+1e-6||a===e.length-1){const c=Math.max(.001,l-o);return{index:a,fromIndex:a-1,localT:Math.max(0,Math.min(1,(s-o)/c)),step:e[a],prevStep:e[a-1]}}}const r=e.length-1;return{index:r,fromIndex:Math.max(0,r-1),localT:1,step:e[r],prevStep:e[Math.max(0,r-1)]}}getState(){const e=this.getSteps(),{index:t,step:n}=this.getCurrentStepInfo();return{techniqueId:this.entry.id,activeBranchId:this.activeBranchId,isPlaying:this.isPlaying,waitingForDecision:this.waitingForDecision,branchCompleted:this.branchCompleted,speed:this.speed,currentTimeSec:this.currentTimeSec,totalDurationSec:this.getTotalDurationSec(),currentStepIndex:t,totalStepCount:e.length,currentStepNumber:n.stepNumber,currentStepTitle:n.title,currentCommentary:n.commentary,currentCameraTargetY:n.cameraTargetY}}subscribe(e){return this.listeners.add(e),e(this.getState()),()=>this.listeners.delete(e)}emit(){const e=this.getState();for(const t of this.listeners)t(e)}stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.lastTickMs=0}advanceBy(e){if(!this.isPlaying)return!1;if(!this.lastTickMs)return this.lastTickMs=e,!1;const t=Math.min(.1,Math.max(0,(e-this.lastTickMs)/1e3))*this.speed;this.lastTickMs=e;const n=this.getTotalDurationSec(),s=this.getDecisionTimeSec(),r=this.currentTimeSec+t;return!this.activeBranchId&&s!==null&&this.currentTimeSec<s&&r>=s?(this.currentTimeSec=s,this.isPlaying=!1,this.waitingForDecision=!0,this.stopLoop(),!0):r>=n?(this.currentTimeSec=n,this.isPlaying=!1,this.activeBranchId?this.branchCompleted=!0:s!==null&&(this.waitingForDecision=!0),this.stopLoop(),!0):(this.currentTimeSec=r,!0)}tickExternal(e){return this.advanceBy(e)}startLoop(){if(this.lastTickMs=performance.now(),this.useExternalClock||this.rafId)return;const e=t=>{if(!this.isPlaying){this.rafId=0;return}this.advanceBy(t)&&this.emit(),this.isPlaying&&(this.rafId=requestAnimationFrame(e))};this.rafId=requestAnimationFrame(e)}loadTechnique(e,t=!1){this.stopLoop(),this.entry=e,this.activeBranchId=null,this.currentTimeSec=0,this.branchCompleted=!1,this.waitingForDecision=e.introSteps.length===1&&!!e.introSteps[0].pauseForDecision,this.isPlaying=!1,t&&this.getTotalDurationSec()>0&&(this.isPlaying=!0,this.waitingForDecision=!1,this.startLoop()),this.emit()}play(){const e=this.getTotalDurationSec();e<=0||(this.waitingForDecision&&!this.activeBranchId?(this.currentTimeSec=0,this.waitingForDecision=!1):this.currentTimeSec>=e-.005&&(this.currentTimeSec=this.activeBranchId?this.getDecisionTimeSec()??0:0,this.branchCompleted=!1),this.isPlaying=!0,this.startLoop(),this.emit())}pause(){this.isPlaying=!1,this.stopLoop(),this.emit()}togglePlay(){this.isPlaying?this.pause():this.play()}setSpeed(e){this.speed=e,this.emit()}seekToSilent(e){this.stopLoop(),this.isPlaying=!1;const t=this.getTotalDurationSec();this.currentTimeSec=Math.max(0,Math.min(t,e));const n=this.getDecisionTimeSec();this.waitingForDecision=!this.activeBranchId&&n!==null&&Math.abs(this.currentTimeSec-n)<.02,this.branchCompleted=!!(this.activeBranchId&&this.currentTimeSec>=t-.01)}seekTo(e){this.seekToSilent(e),this.emit()}stepForward(){this.stopLoop(),this.isPlaying=!1;const e=this.getSteps(),t=this.getStepBoundaries(e),n=this.getCurrentStepInfo().index,s=Math.min(e.length-1,n+1);this.currentTimeSec=t[s];const r=this.getDecisionTimeSec();this.waitingForDecision=!this.activeBranchId&&r!==null&&s===e.length-1&&!!e[s].pauseForDecision,this.branchCompleted=!!(this.activeBranchId&&s===e.length-1),this.emit()}stepBackward(){this.stopLoop(),this.isPlaying=!1;const e=this.getSteps(),t=this.getStepBoundaries(e),n=this.getCurrentStepInfo().index,s=Math.max(0,n-1);this.currentTimeSec=t[s],this.waitingForDecision=!1,this.branchCompleted=!1,this.emit()}selectDefenseBranch(e){const t=this.entry.defenseOptions.find(s=>s.id===e);if(!t||t.branchSteps.length===0)return!1;const n=this.getDecisionTimeSec()??this.getStepBoundaries(this.entry.introSteps).slice(-1)[0]??0;return this.stopLoop(),this.activeBranchId=e,this.waitingForDecision=!1,this.branchCompleted=!1,this.currentTimeSec=n,this.isPlaying=!0,this.startLoop(),this.emit(),!0}resetToDecisionPoint(){const e=this.getDecisionTimeSec();this.stopLoop(),this.isPlaying=!1,this.activeBranchId=null,this.branchCompleted=!1,e!==null?(this.currentTimeSec=e,this.waitingForDecision=!0):(this.currentTimeSec=0,this.waitingForDecision=!1),this.emit()}evaluateFrame(e,t){const{fromIndex:n,index:s,localT:r,step:a,prevStep:o}=this.getCurrentStepInfo(),l=a.easing??"easeInOutCubic",c=Oh(r,l),h=Ec(o.keyframe.defender,a.keyframe.defender,r,l,e,"defender"),d=Ec(o.keyframe.attacker,a.keyframe.attacker,r,l,t,"attacker"),u=o.cameraTargetY,p=a.cameraTargetY,g=typeof u=="number"&&typeof p=="number"?u+(p-u)*c:p??u,_=n===s?a.keyframe.postIK:a.keyframe.postIK??o.keyframe.postIK,m=n===s?1:a.keyframe.postIK?c:1-c,f=a.computeForceArrows??o.computeForceArrows;return{defenderFrame:h,attackerFrame:d,collisionMode:a.collisionMode,postIK:_,postIKT:m,cameraTargetY:g,activeLimbs:a.activeLimbs??o.activeLimbs,computeForceArrows:f}}}function Gn(i,e,t){return Math.max(e,Math.min(t,i))}function ex(i){switch(i){case"brilliant":return"🔥 妙手 / 最优解";case"solid":return"✅ 稳健过渡";case"blunder":return"⚠️ 昏招 / 高危失误"}}function tx(i){switch(i){case"ample":return"窗口充裕";case"tight":return"窗口极短，慢半拍会被压扁";case"near_impossible":return"初阶极难来得及"}}function Tc(i,e,t,n){const s=i.weightKg-e.weightKg,r=i.heightCm-e.heightCm,a=i.wingspanCm-e.wingspanCm;return i.currentStaminaPct<30?{recommendation:"stay_guard",headline:"建议：先留地面喘气恢复，切忌盲目硬起身",rationale:`当前剩余体能仅 ${Math.round(i.currentStaminaPct)}%，此时强行爆发起身或扫腿极易动作变形被抓背/压扁；优先用骨骼框架与封闭/膝盾半防守稳住呼吸。`}:t.ruleSet==="nogi"&&s>=-4&&i.cardio>=6&&i.currentStaminaPct>=55?{recommendation:"wrestle_up",headline:`建议：造空间后立刻起身回站立 (Wrestle-up)${n?n.favorsWrestleUp?"（与当前选择思路一致）":"（当前动作偏向保命，有机会再转起身）":""}`,rationale:`体重差 ${s>=0?"+":""}${s}kg 且体能充沛（${Math.round(i.currentStaminaPct)}%），无道服对方缺少衣领锚点拖住你，抢到框架与空间就优先站起夺回主动权。`}:s<=-12||r<=-10?{recommendation:"stay_guard",headline:"建议：留在下位打封闭防守/膝盾半防守，先消重力",rationale:`对手比你重 ${Math.abs(s)}kg（身高差 ${Math.abs(r)}cm），硬拼抱摔起身吃亏；用腿部杠杆顶住对方肩髋、保持侧身帧框拖耗对手体能更安全。`}:t.ruleSet==="gi"&&a>=4?{recommendation:"stay_guard",headline:"建议：利用道服与长臂展留地面打控制防守",rationale:`有道服且臂展优势 +${a}cm，远端抓袖/抓领能有效锁死对方推进并威胁破姿反击。`}:{recommendation:n?.favorsWrestleUp?"wrestle_up":"stay_guard",headline:n?.favorsWrestleUp?"建议：抢到空间后可尝试顺势起身 (Wrestle-up)":"建议：先稳住下位基础防守再伺机反击",rationale:`双方体格差距可控（体重差 ${s>=0?"+":""}${s}kg），优先保证不送背、不送直臂，再结合对手汗水打滑与重心偏斜做选择。`}}function ps(i,e,t,n){const s=e.weightKg-t.weightKg,r=e.wingspanCm-t.wingspanCm,a=e.strength-t.strength,o=n.sweatLevel==="low"?0:n.sweatLevel==="medium"?.5:1,l=(e.skillStage==="intermediate"?5:0)-(t.skillStage==="intermediate"?4:0),c=e.currentStaminaPct<30?-7:e.currentStaminaPct<55?-3:0,h=Gn(Math.round(i.baseWinRatePct+Gn(s*.25,-10,10)+Gn(a*1.4,-8,8)+l+c),10,78),d=Tc(e,t,n),u=i.defenseOptions.map(p=>{const g=p.baseCardioCostPct>=22||p.strengthRequirement>=7,_=Gn(s*.35+a*2.1+r*.14,-18,16),m=e.skillStage==="beginner"?p.beginnerDifficulty===3?-16:p.beginnerDifficulty===2?-6:2:p.beginnerDifficulty===3?7:4;let f=0;e.currentStaminaPct<30?f=g?-16:-6:e.currentStaminaPct<55?f=g?-6:-2:e.currentStaminaPct>=70&&t.currentStaminaPct<35&&(f=7);let w=0,R="";n.ruleSet==="nogi"?(w=o*p.sweatSensitivity*12,n.sweatLevel==="high"?R=p.sweatSensitivity>.2?"No-Gi 高汗水：摩擦力骤降，抓腕/锁扣相对更容易滑脱抽手（但自己也不易抓稳反控）。":p.sweatSensitivity<-.2?"No-Gi 高汗水：摩擦控制变滑，此招更难稳住锚点与夹腿，容错率下降。":"No-Gi 高汗水：双手抓握易打滑，优先用肘膝框架与贴骨控制。":n.sweatLevel==="low"?R="No-Gi 低汗水：摩擦阻力充足，控制手腕与颈部更牢固。":R="No-Gi 中等汗水：标准训练实战阻力，兼顾抓握滑脱与贴合控制。"):(w=p.giGripBonusPct+o*p.sweatSensitivity*4,R=p.giGripBonusPct>=0?`Gi 有道服：可借助衣领/袖口建立锚点（修正 ${p.giGripBonusPct>=0?"+":""}${p.giGripBonusPct}%），受汗水打滑影响显著降低。`:`Gi 有道服：对手也能抓紧你的衣领/裤脚封堵移动（修正 ${p.giGripBonusPct}%），更难靠纯滑脱挣开。`);const M=Gn(Math.round(p.baseCardioCostPct*(1+Math.max(0,-s)/48)*(1.38-e.cardio*.062)*(e.currentStaminaPct<35?1.25:1)),4,65),P=M<=14?"low":M<=24?"medium":"high",L=e.currentStaminaPct<30?2.4:e.currentStaminaPct<55?1:0,b=e.strength-L,A=p.strengthRequirement+Math.max(0,-s/14);let v=null;e.currentStaminaPct<30&&p.baseCardioCostPct>=20?v=`体能预警：当前仅剩 ${Math.round(e.currentStaminaPct)}% 体力，强做本招预计再耗 ${M}%，极易脱力被压扁。`:M>=e.currentStaminaPct*.7?v=`体能见底预警：预计消耗 ${M}% 体力，超过当前剩余体能的 70%。`:b<A-.5&&(v=`力量门槛不足：按当前体重差约需力量 ${Math.min(10,A).toFixed(1)}/10，你当前有效力量约 ${Math.max(1,b).toFixed(1)}/10，硬推易被压制。`);const S=p.timingWindowScore+(e.skillStage==="beginner"?-p.beginnerDifficulty*10:8)+Gn(s*.35,-16,12)+(e.currentStaminaPct<30?-15:0),C=S>=60?"ample":S>=34?"tight":"near_impossible",O=p.baseWinDeltaPct+_*.55+m+f+w,N=Math.round(Gn(O,-48,42)),V=Gn(h+N,4,92),q=V-h;let D;return q>=14&&V>=45&&C!=="near_impossible"?D="brilliant":q>=-3&&V>=28?D="solid":D="blunder",{spec:p,rating:D,ratingBadge:ex(D),winRateBefore:h,winRateAfter:V,winDeltaPct:q,cardioCostLevel:P,cardioCostPct:M,strengthWarning:v,timingStatus:C,timingLabel:tx(C),sweatRuleNote:R,strategyAdvice:Tc(e,t,n,p)}});return{baselineWinRate:h,options:u,overallStrategy:d}}const nx={heightCm:175,weightKg:72,wingspanCm:176,strength:5,cardio:6,currentStaminaPct:100,skillStage:"beginner"},ix={heightCm:178,weightKg:78,wingspanCm:180,strength:6,cardio:6,currentStaminaPct:100,skillStage:"intermediate"},sx={ruleSet:"nogi",sweatLevel:"medium"},rx=[{id:"takedown_defense",label:"站立与被下潜"},{id:"bottom_guard",label:"下位防守"},{id:"pin_escape",label:"压制与逃脱"},{id:"submission_escape",label:"降服与基础解脱"}],wo=[Og,Nh,Ug,Dh,Lh,Fh,kh,Ih,zg,yo,Ph];function ar(i){return wo.find(e=>e.id===i)??wo[0]}const Ac=[{id:"biceps_r",name:"肱二头肌",joints:"跨肩 + 肘",originInsertion:"肩胛骨盂上结节/喙突 → 桡骨粗隆",note:"同时控制屈肘与前臂旋后；十字固压直并旋内时会被提前拉紧。"},{id:"rectus_femoris_r",name:"股直肌",joints:"跨髋 + 膝",originInsertion:"髂前下棘 → 髌骨及胫骨粗隆",note:"髋伸展叠加屈膝时预先绷紧；站姿下潜或骑乘沉髋时影响伸膝发力。"},{id:"hamstrings_r",name:"腘绳肌",joints:"跨髋 + 膝",originInsertion:"坐骨结节 → 胫骨上端内/外后侧",note:"屈髋同时伸膝（如膝十字固）会迅速拉长并限制骨盆活动余量。"},{id:"gastrocnemius_r",name:"腓肠肌",joints:"跨膝 + 踝",originInsertion:"股骨内外侧髁后方 → 跟骨结节（跟腱）",note:"膝伸直时绷紧踝背屈，是腿锁与摔跤蹬地爆发的关键跨双关节肌。"}],Ro=new x(0,1,0);function fs(i,e,t,n=1){const s=t.clone().sub(e),r=s.length();if(r<.005){i.visible=!1;return}i.visible=!0,i.position.copy(e).lerp(t,.5),i.quaternion.setFromUnitVectors(Ro,s.normalize()),i.scale.set(n,Math.max(.15,r/.2),n)}class ax{constructor(){G(this,"group",new Ye);G(this,"primaryGroup",new Ye);G(this,"bandA");G(this,"bandB");G(this,"primaryMat");G(this,"muscleGroup",new Ye);G(this,"muscleMeshes");G(this,"muscleMat");G(this,"muscleActiveMat");G(this,"fasciaGroup",new Ye);G(this,"fasciaSegs",[]);G(this,"cLow",new Ve(16638023));G(this,"cMid",new Ve(16347926));G(this,"cHigh",new Ve(14427686));G(this,"curColor",new Ve);this.primaryMat=new vn({color:16638023,emissive:3877376,emissiveIntensity:.28,roughness:.34,metalness:.08,transparent:!1,opacity:1}),this.bandA=new Re(new Zn(.016,.115,8,12),this.primaryMat),this.bandB=new Re(new Zn(.015,.105,8,12),this.primaryMat),this.bandA.castShadow=!0,this.bandB.castShadow=!0,this.primaryGroup.add(this.bandA,this.bandB),this.group.add(this.primaryGroup),this.muscleMat=new vn({color:14753096,roughness:.42,metalness:.04,transparent:!1,opacity:1}),this.muscleActiveMat=new vn({color:16478597,emissive:10424889,emissiveIntensity:.35,roughness:.34,metalness:.06,transparent:!1,opacity:1});const e=new Zn(.022,.156,8,14);this.muscleMeshes={biceps_r:new Re(e,this.muscleMat),rectus_femoris_r:new Re(e,this.muscleMat),hamstrings_r:new Re(e,this.muscleMat),gastrocnemius_r:new Re(e,this.muscleMat)};for(const n of Object.values(this.muscleMeshes))n.castShadow=!0,this.muscleGroup.add(n);this.group.add(this.muscleGroup);const t=new vn({color:16096779,roughness:.42,metalness:.12,transparent:!1,opacity:1});for(let n=0;n<4;n++){const s=new Re(new In(.01,.01,.2,10),t);s.castShadow=!0,this.fasciaSegs.push(s),this.fasciaGroup.add(s)}this.group.add(this.fasciaGroup)}update(e,t,n,s,r){const a=Math.max(0,Math.min(1,t));if(!s.primaryTissue||a<.08?this.primaryGroup.visible=!1:(this.primaryGroup.visible=!0,a<.52?this.curColor.copy(this.cLow).lerp(this.cMid,a/.52):this.curColor.copy(this.cMid).lerp(this.cHigh,(a-.52)/.48),this.primaryMat.color.copy(this.curColor),this.primaryMat.emissive.copy(this.curColor),this.primaryMat.emissiveIntensity=.2+a*.45,this.placePrimaryBands(e,a,n)),this.muscleGroup.visible=s.biArticularMuscles,s.biArticularMuscles){for(const _ of Object.keys(this.muscleMeshes))this.muscleMeshes[_].material=r===_?this.muscleActiveMat:this.muscleMat;const o=e.shoulderR.clone().add(new x(.015,.015,.062).applyQuaternion(e.shoulderRQuat)),l=e.elbowR.clone().add(new x(.018,-.025,.056).applyQuaternion(e.elbowRQuat));fs(this.muscleMeshes.biceps_r,o,l,r==="biceps_r"?1.28:1);const c=e.hipR.clone().add(new x(0,.03,.072).applyQuaternion(e.pelvisQuat)),h=e.kneeR.clone().add(new x(0,.01,.074).applyQuaternion(e.kneeRQuat));fs(this.muscleMeshes.rectus_femoris_r,c,h,r==="rectus_femoris_r"?1.28:1);const d=e.hipR.clone().add(new x(0,-.02,-.078).applyQuaternion(e.pelvisQuat)),u=e.kneeR.clone().add(new x(0,-.02,-.074).applyQuaternion(e.kneeRQuat));fs(this.muscleMeshes.hamstrings_r,d,u,r==="hamstrings_r"?1.28:1);const p=e.kneeR.clone().add(new x(0,-.02,-.076).applyQuaternion(e.kneeRQuat)),g=e.heelR.clone();fs(this.muscleMeshes.gastrocnemius_r,p,g,r==="gastrocnemius_r"?1.28:1)}if(this.fasciaGroup.visible=s.fasciaChains,s.fasciaChains){const o=(c,h,d)=>c.clone().add(new x(0,0,-d).applyQuaternion(h)),l=[o(e.head,e.neckQuat,.11),o(e.chest,e.spineQuat,.145),o(e.pelvis,e.pelvisQuat,.135),o(e.kneeR,e.kneeRQuat,.088),e.heelR.clone()];for(let c=0;c<4;c++)fs(this.fasciaSegs[c],l[c],l[c+1],.9)}}placePrimaryBands(e,t,n){const s=1+t*.28,r=(o,l)=>{const c=l.lengthSq()>.001?l.clone().normalize():Ro;o.quaternion.setFromUnitVectors(Ro,c)};if(n==="elbow_ucl"){const o=e.forearmDirR.clone().lerp(e.upperArmDirR.clone().negate(),.5);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.elbowR).add(new x(.064,.004,.01).applyQuaternion(e.elbowRQuat)),this.bandB.position.copy(e.elbowR).add(new x(.01,.006,.062).applyQuaternion(e.elbowRQuat)),this.bandA.scale.set(s,1,s),this.bandB.scale.set(s,1,s);return}if(n==="knee_acl_mcl"){const o=e.shinDirR.clone().lerp(e.thighDirR.clone().negate(),.5);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.kneeR).add(new x(.072,0,.008).applyQuaternion(e.kneeRQuat)),this.bandB.position.copy(e.kneeR).add(new x(.012,0,.074).applyQuaternion(e.kneeRQuat)),this.bandA.scale.set(s,1.05,s),this.bandB.scale.set(s,.95,s);return}if(n==="knee_post"){const o=e.shinDirR.clone().lerp(e.thighDirR.clone().negate(),.5);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.kneeR).add(new x(.036,0,-.072).applyQuaternion(e.kneeRQuat)),this.bandB.position.copy(e.kneeR).add(new x(-.036,0,-.072).applyQuaternion(e.kneeRQuat)),this.bandA.scale.set(s,1.05,s),this.bandB.scale.set(s,1.05,s);return}if(n==="shoulder_ant"||n==="shoulder_post"){const o=n==="shoulder_ant"?1:-1,l=e.upperArmDirR;r(this.bandA,l),r(this.bandB,new x(1,0,0).applyQuaternion(e.spineQuat)),this.bandA.position.copy(e.shoulderR).add(new x(-.018,.01,o*.074).applyQuaternion(e.spineQuat)),this.bandB.position.copy(e.shoulderR).add(new x(-.04,.046,o*.056).applyQuaternion(e.spineQuat)),this.bandA.scale.set(s,.95,s),this.bandB.scale.set(s,.9,s);return}if(n==="neck_vascular"){const o=e.head.clone().sub(e.neck);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.neck).add(new x(.068,.062,.024).applyQuaternion(e.neckQuat)),this.bandB.position.copy(e.neck).add(new x(-.068,.062,.024).applyQuaternion(e.neckQuat)),this.bandA.scale.set(s*.92,.85,s*.92),this.bandB.scale.set(s*.92,.85,s*.92);return}const a=e.chest.clone().sub(e.pelvis);r(this.bandA,a),r(this.bandB,a),this.bandA.position.copy(e.pelvis).add(new x(.095,.08,.11).applyQuaternion(e.pelvisQuat)),this.bandB.position.copy(e.pelvis).add(new x(-.095,.08,.11).applyQuaternion(e.pelvisQuat)),this.bandA.scale.set(s*.9,1,s*.9),this.bandB.scale.set(s*.9,1,s*.9)}getFocusTargetForAnatomy(e,t){switch(e){case"elbow_ucl":return t.elbowR.clone().lerp(t.wristR,.3);case"knee_acl_mcl":case"knee_post":return t.kneeR.clone().lerp(t.ankleR,.25);case"shoulder_ant":case"shoulder_post":return t.shoulderR.clone().lerp(t.elbowR,.22);case"neck_vascular":return t.neck.clone().lerp(t.head,.35);case"core_hip":return t.pelvis.clone().lerp(t.chest,.45)}}getFocusTargetForMuscle(e,t){switch(e){case"biceps_r":return t.shoulderR.clone().lerp(t.elbowR,.5);case"rectus_femoris_r":case"hamstrings_r":return t.hipR.clone().lerp(t.kneeR,.5);case"gastrocnemius_r":return t.kneeR.clone().lerp(t.heelR,.5)}}}const ys=["torso","pelvis","thighR","thighL","shinR","shinL"];function vi(i,e,t,n){const s=e.clone().sub(i),r=n.clone().sub(t),a=i.clone().sub(t),o=s.dot(s),l=r.dot(r),c=r.dot(a);let h=0,d=0;const u=1e-8;if(o<=u&&l<=u)h=0,d=0;else if(o<=u)h=0,d=Math.max(0,Math.min(1,c/l));else{const w=s.dot(a);if(l<=u)d=0,h=Math.max(0,Math.min(1,-w/o));else{const R=s.dot(r),M=o*l-R*R;h=M!==0?Math.max(0,Math.min(1,(R*c-w*l)/M)):0,d=(R*h+c)/l,d<0?(d=0,h=Math.max(0,Math.min(1,-w/o))):d>1&&(d=1,h=Math.max(0,Math.min(1,(R-w)/o)))}}const p=i.clone().addScaledVector(s,h),g=t.clone().addScaledVector(r,d),_=g.clone().sub(p),m=_.length(),f=m>1e-6?_.multiplyScalar(1/m):new x(0,1,0);return{dist:m,pointA:p,pointB:g,normalAB:f}}function Vt(i){const e=i.getLandmarks(),t=i.getEnvelope();return{torso:{name:"torso",a:e.pelvis.clone().lerp(e.chest,.25),b:e.neck.clone().lerp(e.chest,.2),r:t.chestHalfDepth*.96},pelvis:{name:"pelvis",a:e.hipR,b:e.hipL,r:t.pelvisHalfDepth*.96},head:{name:"head",a:e.head,b:e.head,r:t.headRadius*.95},upperArmR:{name:"upperArmR",a:e.shoulderR,b:e.elbowR,r:t.upperArmRadius*.95},forearmR:{name:"forearmR",a:e.elbowR,b:e.wristR,r:t.forearmRadius*.95},upperArmL:{name:"upperArmL",a:e.shoulderL,b:e.elbowL,r:t.upperArmRadius*.95},forearmL:{name:"forearmL",a:e.elbowL,b:e.wristL,r:t.forearmRadius*.95},thighR:{name:"thighR",a:e.hipR,b:e.kneeR,r:t.thighRadius*.96},shinR:{name:"shinR",a:e.kneeR,b:e.ankleR,r:t.shinRadius*.96},thighL:{name:"thighL",a:e.hipL,b:e.kneeL,r:t.thighRadius*.96},shinL:{name:"shinL",a:e.kneeL,b:e.ankleL,r:t.shinRadius*.96}}}function Bh(i,e,t=.001){const n=Vt(i),s=Vt(e),r=new Set,a=new Set,o=[];let l=0;for(const c of ys){const h=n[c];for(const d of ys){const u=s[d],p=vi(h.a,h.b,u.a,u.b),g=h.r+u.r-p.dist;g>t&&(r.add(c),a.add(d),o.push({defKey:c,atkKey:d,pen:g}),g>l&&(l=g))}}return{overlapCount:o.length,maxPenetration:l,overlappingDefender:r,overlappingAttacker:a,pairs:o}}const ba=[{capKey:"thighR",isThigh:!0,limb:"legR",hipKey:"hipR",kneeKey:"kneeR",ankleKey:"ankleR"},{capKey:"thighL",isThigh:!0,limb:"legL",hipKey:"hipL",kneeKey:"kneeL",ankleKey:"ankleL"},{capKey:"shinR",isThigh:!1,limb:"legR",hipKey:"hipR",kneeKey:"kneeR",ankleKey:"ankleR"},{capKey:"shinL",isThigh:!1,limb:"legL",hipKey:"hipL",kneeKey:"kneeL",ankleKey:"ankleL"}],ox=["torso","pelvis","thighR","thighL","shinR","shinL"];function Ma(i,e,t,n,s,r,a){const o=i.getLandmarks(),l=e.getLandmarks(),c=o[t.kneeKey].clone(),h=o[t.ankleKey].clone(),d=r.clone();if((c.y<.16||h.y<.12)&&d.y<0&&(d.y=0),o.pelvis.y<.25&&l.pelvis.y>.3&&(t.limb==="legR"&&d.x>0?d.x=-Math.max(.55,Math.abs(d.x)):t.limb==="legL"&&d.x<0&&(d.x=Math.max(.55,Math.abs(d.x)))),d.lengthSq()<1e-4&&(d.copy(o[t.hipKey]).sub(l.pelvis),d.y=Math.max(.18,d.y)),d.lengthSq()<1e-5&&d.set(t.limb==="legR"?-1:1,.28,0),d.normalize(),t.isThigh){const u=vi(h,h,n.a,n.b),p=n.r+i.getEnvelope().shinRadius*.96,g=Math.max(0,p-u.dist-a),_=h.clone();g>.002&&(_.addScaledVector(d,g*.95+.008),_.y=Math.max(.06,_.y));const m=c.clone().addScaledVector(d,s*3+.22);Le(i,t.limb,_,m,{maxFlexDeg:140});const f=Vt(i),R=Vt(e)[n.name],M=vi(f[t.capKey].a,f[t.capKey].b,R.a,R.b),P=f[t.capKey].r+R.r-M.dist-a;if(P>.0015){const L=_.clone().addScaledVector(d,P*1.35+.01);L.y=Math.max(.06,L.y);const b=m.clone().addScaledVector(d,P*2.4+.12);Le(i,t.limb,L,b,{maxFlexDeg:140})}}else{const u=h.clone().addScaledVector(d,s*1.25+.012);u.y=Math.max(.06,u.y);const p=c.clone().addScaledVector(d,s*1.4+.08);Le(i,t.limb,u,p,{maxFlexDeg:140})}}function lx(i,e,t=0,n=.003){const s=t-n;for(let r=0;r<5;r++){let a=!1;for(const o of ba)for(const l of ox){const c=Vt(i),h=Vt(e),d=c[o.capKey],u=h[l],p=vi(d.a,d.b,u.a,u.b),g=d.r+u.r-p.dist-s;if(g<=.0015)continue;a=!0;const _=ba.find(R=>R.capKey===l),m=i.getLandmarks(),f=e.getLandmarks();let w=!0;if(_){const R=m[o.ankleKey].y,M=f[_.ankleKey].y;M>R+.03?w=!1:R>M+.03?w=!0:w=m.pelvis.y<.25||f.pelvis.y>=.25}if(w){const R=p.normalAB.clone().negate();Ma(i,e,o,u,g,R,s)}else if(_){const R=p.normalAB.clone();Ma(e,i,_,d,g,R,s)}}for(const o of ba)for(const l of["torso","pelvis"]){const c=Vt(i),d=Vt(e)[o.capKey],u=c[l],p=vi(u.a,u.b,d.a,d.b),g=u.r+d.r-p.dist-s;if(g<=.0015)continue;a=!0;const _=p.normalAB.clone();Ma(e,i,o,u,g,_,s)}if(!a)break}}function Wo(i,e,t,n,s=.002){const r=Vt(i),a=Vt(e),o=[[r.torso,a.torso],[r.head,a.torso],[r.torso,a.head],[r.torso,a.pelvis],[r.pelvis,a.torso],[r.head,a.head],[r.pelvis,a.pelvis]];let l=0,c=0,h=0,d=0;for(const[u,p]of o){const g=vi(u.a,u.b,p.a,p.b),_=u.r+p.r-g.dist-n+s;if(_>0)if(_>d&&(d=_),t==="top_pin")c=Math.max(c,_);else if(t==="standing"||t==="guard_choke"){let m=g.normalAB.x,f=g.normalAB.z;const w=Math.hypot(m,f);w<.05?(m=0,f=t==="standing"?1:-1):(m/=w,f/=w),l+=m*_*.72,h+=f*_*.72}else{const m=g.normalAB.x,f=g.normalAB.z,w=Math.hypot(m,f);w<.05?l+=-_*.68:(l+=m/w*_*.72,h+=f/w*_*.72)}}return d>.001&&e.translateWorld(l,c,h),d}function cx(i,e,t="joint_lock",n=0){for(let s=0;s<5;s++){const r=Wo(i,e,t,n,.002);if(i.clampToMat(.002),e.clampToMat(.002),r<=.0015)break}}function Hh(i,e,t="joint_lock"){for(let n=0;n<6;n++){const s=Wo(i,e,t,0,.003);if(lx(i,e,0,.003),i.clampToMat(.002),e.clampToMat(.002),(t==="joint_lock"||t==="guard_choke")&&n<4){const a=e.getMinGroundY();Number.isFinite(a)&&a>.055&&(e.translateWorld(0,-Math.min(.04,a-.002),0),i.clampToMat(.002),e.clampToMat(.002))}const r=Bh(i,e,.001);if(s<=.0015&&r.overlapCount===0)break}}function hx(i,e,t="joint_lock"){if(t!=="top_pin"){const n=e.getMinGroundY();Number.isFinite(n)&&n>.002&&e.translateWorld(0,.002-n,0)}if(i.clampToMat(.002),e.clampToMat(.002),t==="top_pin")for(let n=0;n<3;n++){Wo(i,e,t,0,.002);const s=i.getLandmarks(),r=Vt(i),a=Vt(e);for(const o of["R","L"]){const l=o==="R"?"forearmR":"forearmL",c=o==="R"?"armR":"armL",h=(o==="R"?s.wristR:s.wristL).clone(),d=o==="R"?-1:1;let u=!1;for(const p of[a.thighR,a.thighL,a.pelvis]){const g=vi(r[l].a,r[l].b,p.a,p.b),_=r[l].r+p.r-g.dist;_>.008&&(h.x+=d*(_+.025),h.y=Math.max(.055,h.y),u=!0)}u&&Le(i,c,h,new x(s.chest.x+d*.45,s.chest.y+.1,s.chest.z))}i.clampToMat(.002),e.clampToMat(.002)}Hh(i,e,t)}const Lc={type:"change"},Xo={type:"start"},Vh={type:"end"},or=new Er,Cc=new Wn,dx=Math.cos(70*zd.DEG2RAD),Et=new x,Yt=2*Math.PI,dt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sa=1e-6;class ux extends Bu{constructor(e,t=null){super(e,t),this.state=dt.NONE,this.enabled=!0,this.target=new x,this.cursor=new x,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Wi.ROTATE,MIDDLE:Wi.DOLLY,RIGHT:Wi.PAN},this.touches={ONE:qn.ROTATE,TWO:qn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new x,this._lastQuaternion=new Tt,this._lastTargetPosition=new x,this._quat=new Tt().setFromUnitVectors(e.up,new x(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new kl,this._sphericalDelta=new kl,this._scale=1,this._panOffset=new x,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new x,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=fx.bind(this),this._onPointerDown=px.bind(this),this._onPointerUp=mx.bind(this),this._onContextMenu=Mx.bind(this),this._onMouseWheel=_x.bind(this),this._onKeyDown=vx.bind(this),this._onTouchStart=yx.bind(this),this._onTouchMove=bx.bind(this),this._onMouseDown=gx.bind(this),this._onMouseMove=xx.bind(this),this._interceptControlDown=Sx.bind(this),this._interceptControlUp=wx.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Lc),this.update(),this.state=dt.NONE}update(e=null){const t=this.object.position;Et.copy(t).sub(this.target),Et.applyQuaternion(this._quat),this._spherical.setFromVector3(Et),this.autoRotate&&this.state===dt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Yt:n>Math.PI&&(n-=Yt),s<-Math.PI?s+=Yt:s>Math.PI&&(s-=Yt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Et.setFromSpherical(this._spherical),Et.applyQuaternion(this._quatInverse),t.copy(this.target).add(Et),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Et.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new x(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new x(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Et.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(or.origin.copy(this.object.position),or.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(or.direction))<dx?this.object.lookAt(this.target):(Cc.setFromNormalAndCoplanarPoint(this.object.up,this.target),or.intersectPlane(Cc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sa||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sa||this._lastTargetPosition.distanceToSquared(this.target)>Sa?(this.dispatchEvent(Lc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Yt/60*this.autoRotateSpeed*e:Yt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Et.setFromMatrixColumn(t,0),Et.multiplyScalar(-e),this._panOffset.add(Et)}_panUp(e,t){this.screenSpacePanning===!0?Et.setFromMatrixColumn(t,1):(Et.setFromMatrixColumn(t,0),Et.crossVectors(this.object.up,Et)),Et.multiplyScalar(e),this._panOffset.add(Et)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Et.copy(s).sub(this.target);let r=Et.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Yt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Yt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Yt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function px(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function fx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function mx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vh),this.state=dt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function gx(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Wi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=dt.DOLLY;break;case Wi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}break;case Wi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=dt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=dt.PAN}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Xo)}function xx(i){switch(this.state){case dt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case dt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case dt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function _x(i){this.enabled===!1||this.enableZoom===!1||this.state!==dt.NONE||(i.preventDefault(),this.dispatchEvent(Xo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Vh))}function vx(i){this.enabled!==!1&&this._handleKeyDown(i)}function yx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=dt.TOUCH_ROTATE;break;case qn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=dt.TOUCH_PAN;break;default:this.state=dt.NONE}break;case 2:switch(this.touches.TWO){case qn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=dt.TOUCH_DOLLY_PAN;break;case qn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=dt.TOUCH_DOLLY_ROTATE;break;default:this.state=dt.NONE}break;default:this.state=dt.NONE}this.state!==dt.NONE&&this.dispatchEvent(Xo)}function bx(i){switch(this._trackPointer(i),this.state){case dt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case dt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case dt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case dt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=dt.NONE}}function Mx(i){this.enabled!==!1&&i.preventDefault()}function Sx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function wx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Rx{constructor(e,t,n){G(this,"controls");G(this,"transition",null);G(this,"cleanupFns",[]);G(this,"userManualOverride",!1);this.camera=e,this.domElement=t,this.camera.position.set(n.position.x,n.position.y,n.position.z),this.controls=new ux(this.camera,this.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minDistance=.95,this.controls.maxDistance=5.2,this.controls.maxPolarAngle=Math.PI*.488,this.controls.minPolarAngle=.08,this.controls.touches={ONE:qn.ROTATE,TWO:qn.DOLLY_ROTATE},this.controls.target.set(n.target.x,n.target.y,n.target.z),this.controls.update(),this.bindGestureGuards()}bindGestureGuards(){const e=s=>{s.preventDefault()},t=["gesturestart","gesturechange","gestureend","contextmenu"];for(const s of t)this.domElement.addEventListener(s,e,{passive:!1}),this.cleanupFns.push(()=>this.domElement.removeEventListener(s,e));const n=()=>{this.transition=null,this.userManualOverride=!0};this.controls.addEventListener("start",n),this.cleanupFns.push(()=>this.controls.removeEventListener("start",n))}goToPreset(e,t=360){this.userManualOverride=!1,this.transition={startTime:performance.now(),duration:t,fromPos:this.camera.position.clone(),toPos:new x(e.position.x,e.position.y,e.position.z),fromTarget:this.controls.target.clone(),toTarget:new x(e.target.x,e.target.y,e.target.z)}}softTrackTargetY(e,t=.14){if(this.userManualOverride||this.transition)return;const n=(e-this.controls.target.y)*t;Math.abs(n)<8e-4||(this.controls.target.y+=n,this.camera.position.y+=n)}recenterOnPoint(e,t=320){this.userManualOverride=!1;const n=new x(e.x,e.y,e.z),s=n.clone().sub(this.controls.target);this.transition={startTime:performance.now(),duration:t,fromPos:this.camera.position.clone(),toPos:this.camera.position.clone().add(s),fromTarget:this.controls.target.clone(),toTarget:n}}update(e){if(this.transition){const t=Math.min(1,(e-this.transition.startTime)/this.transition.duration),n=1-Math.pow(1-t,3);this.camera.position.lerpVectors(this.transition.fromPos,this.transition.toPos,n),this.controls.target.lerpVectors(this.transition.fromTarget,this.transition.toTarget,n),t>=1&&(this.transition=null)}this.controls.update()}dispose(){for(const e of this.cleanupFns)e();this.cleanupFns=[],this.controls.dispose()}}const Ex=new x(0,1,0),wa=2282478,Pc=3462041,Tx=16723245;function Ax(){return{overlapCount:0,maxPenetration:0,overlappingDefender:new Set,overlappingAttacker:new Set,pairs:[]}}class Lx{constructor(){G(this,"group",new Ye);G(this,"cylGeo",new In(1,1,1,12,1,!0));G(this,"sphGeo",new Pn(1,10,6));G(this,"defenderRigs");G(this,"attackerRigs");G(this,"tmpMid",new x);G(this,"tmpDir",new x);this.group.visible=!1,this.group.name="capsule_debug_overlay";const e=s=>{const r=new fi({color:s,wireframe:!0,transparent:!0,opacity:.42,depthWrite:!1}),a=new Ye,o=new Re(this.cylGeo,r),l=new Re(this.sphGeo,r),c=new Re(this.sphGeo,r);return o.frustumCulled=!1,l.frustumCulled=!1,c.frustumCulled=!1,a.add(o,l,c),this.group.add(a),{group:a,cyl:o,capA:l,capB:c,mat:r}},t={},n={};for(const s of ys)t[s]=e(wa),n[s]=e(Pc);this.defenderRigs=t,this.attackerRigs=n}placeRig(e,t,n,s,r,a){this.tmpMid.copy(t).add(n).multiplyScalar(.5),this.tmpDir.copy(n).sub(t);const o=this.tmpDir.length();e.group.position.copy(this.tmpMid),o>1e-4?(this.tmpDir.multiplyScalar(1/o),e.group.quaternion.setFromUnitVectors(Ex,this.tmpDir),e.cyl.visible=!0,e.cyl.scale.set(s,o,s),e.capA.position.set(0,-o*.5,0),e.capB.position.set(0,o*.5,0)):(e.group.quaternion.identity(),e.cyl.visible=!1,e.capA.position.set(0,0,0),e.capB.position.set(0,0,0)),e.capA.scale.setScalar(s),e.capB.scale.setScalar(s),e.mat.color.setHex(r?Tx:a),e.mat.opacity=r?.92:.42}update(e,t,n){if(!n){if(this.group.visible){const o=Vt(e);for(const l of ys)this.placeRig(this.defenderRigs[l],o[l].a,o[l].b,o[l].r,!1,wa),this.attackerRigs[l].group.visible=!1}return Ax()}const s=Bh(e,t);if(!this.group.visible)return s;const r=Vt(e),a=Vt(t);for(const o of ys){const l=s.overlappingDefender.has(o),c=s.overlappingAttacker.has(o);this.defenderRigs[o].group.visible=!0,this.attackerRigs[o].group.visible=!0,this.placeRig(this.defenderRigs[o],r[o].a,r[o].b,r[o].r,l,wa),this.placeRig(this.attackerRigs[o],a[o].a,a[o].b,a[o].r,c,Pc)}return s}}const Cx=new x(0,1,0),Ra=8;class Px{constructor(){G(this,"group",new Ye);G(this,"items",[]);G(this,"tmpDir",new x);const e=new In(.013,.013,1,14),t=new Ar(.036,.095,16),n=new Pn(.022,12,10);for(let s=0;s<Ra;s++){const r=new vn({color:16096779,emissive:16096779,emissiveIntensity:.42,roughness:.35,metalness:.08,transparent:!1,opacity:1}),a=new Ye;a.visible=!1;const o=new Re(n,r),l=new Re(e,r),c=new Re(t,r);o.castShadow=!1,l.castShadow=!1,c.castShadow=!1,a.add(o,l,c),this.group.add(a),this.items.push({root:a,shaft:l,cone:c,dot:o,mat:r})}}update(e){const t=Math.min(Ra,e.length);for(let n=0;n<Ra;n++){const s=this.items[n];if(n>=t){s.root.visible=!1;continue}const r=e[n];this.tmpDir.set(r.dir.x,r.dir.y,r.dir.z);const a=this.tmpDir.length(),o=Math.max(.14,r.length??.34);if(a<1e-4||!Number.isFinite(r.origin.x)||!Number.isFinite(r.origin.y)||!Number.isFinite(r.origin.z)){s.root.visible=!1;continue}this.tmpDir.multiplyScalar(1/a);const l=.095,c=Math.max(.05,o-l),h=r.colorHex??16096779;s.mat.color.setHex(h),s.mat.emissive.setHex(h),s.shaft.scale.set(1,c,1),s.shaft.position.set(0,c*.5,0),s.cone.position.set(0,c+l*.5,0),s.dot.position.set(0,0,0),s.root.position.set(r.origin.x,r.origin.y,r.origin.z),s.root.quaternion.setFromUnitVectors(Cx,this.tmpDir),s.root.visible=!0}}clear(){for(const e of this.items)e.root.visible=!1}}function Fc(i,e,t,n,s){const r=Math.max(.5,n/Math.max(.01,s)),a=document.createElement("canvas");a.height=128,a.width=Math.max(128,Math.round(128*r));const o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,a.width,a.height),o.strokeStyle=t,o.lineWidth=6,o.strokeRect(4,4,a.width-8,a.height-8),o.fillStyle=t;const l=Math.floor(a.height*.56),c=Math.floor((a.width-28)/Math.max(1,i.length)*.96),h=Math.max(22,Math.min(l,c));o.font=`bold ${h}px "PingFang SC", "Microsoft YaHei", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(i,a.width/2,a.height/2+2);const d=new zo(a);return d.colorSpace=Ht,d}class Fx{constructor(){G(this,"group",new Ye);G(this,"pads",new Map);G(this,"padContainer",new Ye);G(this,"raycaster",new Uu);G(this,"ndc",new he);G(this,"openArrowGroup",new Ye);G(this,"blockedGroup",new Ye);G(this,"openSprite");G(this,"openSpriteCanvas");G(this,"openSpriteTex");G(this,"lastReliefText","");G(this,"currentScenarioId","");this.group.add(this.padContainer);const e=new vn({color:1483594,roughness:.35,metalness:.08}),t=new Re(new In(.017,.017,.28,16),e);t.rotation.z=Math.PI/2,t.position.set(.14,0,0);const n=new Re(new Ar(.044,.11,18),e);n.rotation.z=-Math.PI/2,n.position.set(.32,0,0),this.openArrowGroup.add(t,n),this.openSpriteCanvas=document.createElement("canvas"),this.openSpriteCanvas.width=320,this.openSpriteCanvas.height=76,this.openSpriteTex=new zo(this.openSpriteCanvas),this.openSpriteTex.colorSpace=Ht,this.openSprite=new uu(new ch({map:this.openSpriteTex,depthTest:!1})),this.openSprite.scale.set(.46,.11,1),this.openSprite.position.set(.28,.11,0),this.openArrowGroup.add(this.openSprite),this.group.add(this.openArrowGroup);const s=new vn({color:14427686,roughness:.35,metalness:.08});for(let o=0;o<4;o++){const l=new Re(new In(.014,.014,.052,12),s);l.rotation.z=Math.PI/2,l.position.set(.04+o*.082,0,0),this.blockedGroup.add(l)}const r=new Re(new Mt(.022,.125,.022),s);r.rotation.x=Math.PI/4,r.position.set(.37,0,0);const a=new Re(new Mt(.022,.125,.022),s);a.rotation.x=-Math.PI/4,a.position.set(.37,0,0),this.blockedGroup.add(r,a),this.group.add(this.blockedGroup)}clearPads(){for(const e of this.pads.values())this.padContainer.remove(e.solidGroup,e.wireGroup,...e.hitMeshes);this.pads.clear()}createBlock(e,t=0){const{x:n,y:s,z:r}=e.size,a=new Mt(n,s,r),o=new Re(a,new vn({color:e.colorHex,roughness:.45,metalness:.06,transparent:!1}));o.castShadow=!0,o.receiveShadow=!0,o.position.x=t;const l=n*.92,c=s*.84,h=Fc(e.label,e.labelBg,"#ffffff",l,c),d=new fi({map:h,side:dn}),u=new Re(new Jn(l,c),d);u.position.set(0,0,r/2+.003),o.add(u);const p=new Re(new Jn(l,c),d);p.rotation.y=Math.PI,p.position.set(0,0,-r/2-.003),o.add(p);const g=n*.9,_=r*.82,m=Fc(e.label,e.labelBg,"#ffffff",g,_),f=new Re(new Jn(g,_),new fi({map:m,side:dn}));f.rotation.x=-Math.PI/2,f.position.set(0,s/2+.003,0),o.add(f);const w=new Cu(a),R=new dh(w,new Du({color:e.colorHex,dashSize:.028,gapSize:.018}));R.computeLineDistances(),R.position.x=t;const M=new Re(new Mt(n+.09,s+.09,r+.09),new fi({visible:!1}));return M.userData.fulcrumId=e.id,M.position.x=t,{solid:o,wire:R,hit:M}}ensurePad(e){const t=`${e.id}|${e.label}|${e.colorHex}|${e.size.x.toFixed(2)}|${e.size.y.toFixed(2)}|${e.size.z.toFixed(2)}|${!!e.pairSpreadX}`,n=this.pads.get(e.id);if(n&&n.keySig===t)return n;n&&this.padContainer.remove(n.solidGroup,n.wireGroup,...n.hitMeshes);const s=new Ye,r=new Ye,a=[];if(e.pairSpreadX&&e.pairSpreadX>0){const l=this.createBlock(e,-e.pairSpreadX),c=this.createBlock(e,e.pairSpreadX);s.add(l.solid,c.solid),r.add(l.wire,c.wire),a.push(l.hit,c.hit),this.padContainer.add(s,r,l.hit,c.hit)}else{const l=this.createBlock(e,0);s.add(l.solid),r.add(l.wire),a.push(l.hit),this.padContainer.add(s,r,l.hit)}const o={id:e.id,keySig:t,solidGroup:s,wireGroup:r,hitMeshes:a};return this.pads.set(e.id,o),o}setReliefLabel(e){if(e===this.lastReliefText)return;this.lastReliefText=e;const t=this.openSpriteCanvas.getContext("2d");t.clearRect(0,0,this.openSpriteCanvas.width,this.openSpriteCanvas.height),t.fillStyle="#14532d",t.beginPath(),t.roundRect(8,8,304,60,14),t.fill(),t.strokeStyle="#4ade80",t.lineWidth=4,t.stroke(),t.fillStyle="#ffffff",t.font='bold 30px "PingFang SC", "Microsoft YaHei", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(e,160,39),this.openSpriteTex.needsUpdate=!0}update(e,t,n,s,r,a){e!==this.currentScenarioId&&(this.clearPads(),this.currentScenarioId=e);for(const o of t){const l=this.ensurePad(o),c=n.has(o.id);l.solidGroup.position.set(o.position.x,o.position.y,o.position.z),l.wireGroup.position.set(o.position.x,o.position.y,o.position.z),o.pairSpreadX&&o.pairSpreadX>0&&l.solidGroup.children.length===2?(l.solidGroup.children[0].position.x=-o.pairSpreadX,l.solidGroup.children[1].position.x=o.pairSpreadX,l.wireGroup.children[0].position.x=-o.pairSpreadX,l.wireGroup.children[1].position.x=o.pairSpreadX,l.hitMeshes[0].position.set(o.position.x-o.pairSpreadX,o.position.y,o.position.z),l.hitMeshes[1].position.set(o.position.x+o.pairSpreadX,o.position.y,o.position.z)):l.hitMeshes[0].position.set(o.position.x,o.position.y,o.position.z),l.solidGroup.visible=c&&!s,l.wireGroup.visible=!c}this.openArrowGroup.position.set(r.x,r.y,r.z),this.blockedGroup.position.set(r.x,r.y,r.z),a.canEscape?(this.openArrowGroup.visible=!0,this.blockedGroup.visible=!1,this.setReliefLabel(`可逃（泄力 -${a.escapeReliefPct}%）`)):(this.openArrowGroup.visible=!1,this.blockedGroup.visible=!0)}pick(e,t,n,s){const r=s.getBoundingClientRect();this.ndc.x=(e-r.left)/r.width*2-1,this.ndc.y=-((t-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.ndc,n);const a=[];for(const l of this.pads.values())a.push(...l.hitMeshes);const o=this.raycaster.intersectObjects(a,!1);return o.length>0&&typeof o[0].object.userData.fulcrumId=="string"?o[0].object.userData.fulcrumId:null}}function lr(i,e){const t=document.createElement("canvas");t.width=512,t.height=112;const n=t.getContext("2d");n.fillStyle="rgba(255,255,255,0.08)",n.beginPath(),n.roundRect(16,12,480,88,18),n.fill(),n.fillStyle=e,n.font='bold 44px "PingFang SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i,256,56);const s=new zo(t);s.colorSpace=Ht;const r=new Re(new Jn(.95,.21),new fi({map:s,transparent:!0}));return r.rotation.x=-Math.PI/2,r}class Dx{constructor(e,t){G(this,"defender",new Sr(Vo));G(this,"attacker",new Sr(Rh));G(this,"anatomy",new ax);G(this,"fulcrums",new Fx);G(this,"forceArrows",new Px);G(this,"capsuleDebug",new Lx);G(this,"scene",new hu);G(this,"camera");G(this,"renderer");G(this,"cameraRig");G(this,"resizeObserver");G(this,"rafId",0);G(this,"frameDriver",null);G(this,"onTapFulcrum",null);G(this,"onDebugReportChange",null);G(this,"lastOverlapReport",null);G(this,"pointerDownPos",null);G(this,"cleanupTapListeners",[]);this.container=e,this.scene.background=new Ve(1448998),this.scene.fog=new ko(1448998,6.2,14.5);const n=this.container.getBoundingClientRect(),s=Math.max(200,n.width),r=Math.max(200,n.height);this.camera=new sn(37,s/r,.08,30),this.renderer=new wg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(s,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Uc,this.renderer.toneMapping=Bc,this.renderer.toneMappingExposure=1.06;const a=this.renderer.domElement;a.className="stage-canvas",a.setAttribute("aria-label","3D 柔术关节锁舞台区域"),this.container.appendChild(a),this.setupLights(),this.setupFloor(),this.scene.add(this.defender.root),this.scene.add(this.attacker.root),this.scene.add(this.anatomy.group),this.scene.add(this.fulcrums.group),this.scene.add(this.forceArrows.group),this.scene.add(this.capsuleDebug.group),this.cameraRig=new Rx(this.camera,a,t),this.setupTapHandler(a),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container),this.handleResize(),this.startLoop()}setFrameDriver(e){this.frameDriver=e}setOnTapFulcrum(e){this.onTapFulcrum=e}setOnDebugReportChange(e){this.onDebugReportChange=e}setCapsuleDebugVisible(e){this.capsuleDebug.group.visible=e,this.lastOverlapReport=this.capsuleDebug.update(this.defender,this.attacker,this.attacker.root.visible),this.onDebugReportChange&&this.onDebugReportChange(this.lastOverlapReport,e)}isCapsuleDebugVisible(){return this.capsuleDebug.group.visible}getLastDebugOverlapReport(){return this.lastOverlapReport}setupTapHandler(e){const t=s=>{this.pointerDownPos={x:s.clientX,y:s.clientY,t:performance.now()}},n=s=>{if(!this.pointerDownPos||!this.onTapFulcrum||!this.fulcrums.group.visible)return;const r=s.clientX-this.pointerDownPos.x,a=s.clientY-this.pointerDownPos.y,o=performance.now()-this.pointerDownPos.t;if(this.pointerDownPos=null,Math.hypot(r,a)<8&&o<350){const l=this.fulcrums.pick(s.clientX,s.clientY,this.camera,e);l&&this.onTapFulcrum(l)}};e.addEventListener("pointerdown",t),e.addEventListener("pointerup",n),this.cleanupTapListeners.push(()=>e.removeEventListener("pointerdown",t),()=>e.removeEventListener("pointerup",n))}setupLights(){const e=new ku(16317439,2502978,.92);e.position.set(0,5.5,0),this.scene.add(e);const t=new la(16775920,1.38);t.position.set(-2.6,5.2,2.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.8,t.shadow.camera.far=14;const n=2.6;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-5e-4,t.shadow.normalBias=.02,this.scene.add(t);const s=new la(9684477,1.25);s.position.set(3.2,2.6,-3.2),this.scene.add(s);const r=new la(16772565,.95);r.position.set(-3.2,2.2,-2.6),this.scene.add(r)}setupFloor(){const e=new Re(new Bo(3.6,64),new vn({color:2107188,roughness:.92,metalness:.02}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.scene.add(e);const t=new Ou(4.8,16,4148838,2897480);t.position.y=.001,this.scene.add(t);const n=lr("▲ 北 / 头侧","#e2e8f0");n.position.set(0,.004,-1.16);const s=lr("▼ 南 / 脚侧","#e2e8f0");s.position.set(0,.004,1.18);const r=lr("◀ 我方右肢(橙)","#fb923c");r.position.set(-1.12,.004,.02),r.rotation.z=Math.PI/2;const a=lr("我方左肢(白) ▶","#f1f5f9");a.position.set(1.12,.004,.02),a.rotation.z=-Math.PI/2,this.scene.add(n,s,r,a)}updateAnimatedFrame(e,t,n,s,r,a,o,l,c,h,d){this.fulcrums.group.visible=!1,this.anatomy.group.visible=!1,this.defender.setBodyProfile(n),this.attacker.setBodyProfile(s),this.defender.applyBlendedFrame(e),this.attacker.applyBlendedFrame(t),this.attacker.root.visible=l,l&&cx(this.defender,this.attacker,r,.008),a&&l&&a(this.defender,this.attacker,o,n,s),l?Hh(this.defender,this.attacker,r):this.defender.clampToMat(.002),this.lastOverlapReport=this.capsuleDebug.update(this.defender,this.attacker,l),this.onDebugReportChange&&this.onDebugReportChange(this.lastOverlapReport,this.capsuleDebug.group.visible);const u=h?.intensity??.55;this.defender.setActiveLimbs(h?.defender??[],u),this.attacker.setActiveLimbs(l?h?.attacker??[]:[],u),d&&l?this.forceArrows.update(d(this.defender,this.attacker)):this.forceArrows.clear(),typeof c=="number"&&Number.isFinite(c)&&this.cameraRig.softTrackTargetY(c,.14)}recenterOnMannequins(){const e=this.defender.getLandmarks().chest;if(this.attacker.root.visible){const t=this.attacker.getLandmarks().chest;this.cameraRig.recenterOnPoint({x:(e.x+t.x)*.5,y:Math.max(.24,(e.y+t.y)*.5),z:(e.z+t.z)*.5})}else this.cameraRig.recenterOnPoint({x:e.x,y:Math.max(.24,e.y),z:e.z})}updateSceneState(e,t,n,s,r,a,o,l,c,h){this.fulcrums.group.visible=!0,this.anatomy.group.visible=!0,this.defender.setBodyWeight(a.defenderKg),this.attacker.setBodyWeight(a.attackerKg),this.defender.applyPlacement(t.defender),this.attacker.applyPlacement(t.attacker),this.attacker.root.visible=o,e.applyPostPoseIK&&e.applyPostPoseIK(this.defender,this.attacker,s,n,a,h),o?hx(this.defender,this.attacker,e.collisionMode??"joint_lock"):this.defender.clampToMat(.002),this.lastOverlapReport=this.capsuleDebug.update(this.defender,this.attacker,o),this.onDebugReportChange&&this.onDebugReportChange(this.lastOverlapReport,this.capsuleDebug.group.visible);const d=Math.min(1,.35+r.jointStress*.65);this.defender.setActiveLimbs(e.activeLimbs?.defender??[],d),this.attacker.setActiveLimbs(o?e.activeLimbs?.attacker??[]:[],d),e.computeForceArrows&&o?this.forceArrows.update(e.computeForceArrows(this.defender,this.attacker,s,n)):this.forceArrows.clear();const u=this.defender.getLandmarks(),p=this.attacker.getLandmarks(),g=ac(u),_=ac(p);this.anatomy.update(u,r.jointStress,e.targetAnatomy,l,c);const m=e.computePadLayout(g,_,s),f=e.escapeArrowAnchor(g);this.fulcrums.update(e.id,m,n,o,f,r)}moveCamera(e){this.cameraRig.goToPreset(e,360)}focusScenarioTarget(e){const t=this.defender.getLandmarks(),n=this.anatomy.getFocusTargetForAnatomy(e.targetAnatomy,t);this.cameraRig.goToPreset({position:{x:n.x-.85,y:n.y+.42,z:n.z+.92},target:{x:n.x,y:n.y,z:n.z}},360)}focusMuscle(e){const t=this.defender.getLandmarks(),n=this.anatomy.getFocusTargetForMuscle(e,t);this.cameraRig.goToPreset({position:{x:n.x-.82,y:n.y+.36,z:n.z+.86},target:{x:n.x,y:n.y,z:n.z}},360)}handleResize(){const e=this.container.getBoundingClientRect(),t=Math.max(200,Math.floor(e.width)),n=Math.max(200,Math.floor(e.height));this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}startLoop(){const e=t=>{this.frameDriver&&this.frameDriver(t),this.cameraRig.update(t),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}dispose(){cancelAnimationFrame(this.rafId);for(const e of this.cleanupTapListeners)e();this.resizeObserver.disconnect(),this.cameraRig.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}function kx(i){return{mode:i.mode,dirty3D:!0,dirtyUI:!0,lastUISyncMs:0,userProfile:{...i.userProfile},opponentProfile:{...i.opponentProfile},matchEnv:{...i.matchEnv},pendingSeekSec:null,sandboxDirtySliders:!1,sandboxSliders:{...i.sandboxSliders},sandboxBody:{...i.sandboxBody},sandboxManualOffsets:{}}}const gs={elbow_forearm:{label:"右肘与前臂",sliders:[{key:"elbowFlexR",label:"右肘屈曲角",min:-18,max:165,greenMin:0,greenMax:150,unit:"°"},{key:"forearmTwistR",label:"前臂旋前/旋后",min:-105,max:105,greenMin:-80,greenMax:80,unit:"°"}]},shoulder:{label:"右肩",sliders:[{key:"shoulderFlexR",label:"肩前屈/后伸",min:-35,max:170,greenMin:0,greenMax:160,unit:"°"},{key:"shoulderTwistR",label:"肩外旋(-)/内旋(+)",min:-115,max:95,greenMin:-90,greenMax:70,unit:"°"}]},hip:{label:"右髋",sliders:[{key:"hipFlexR",label:"右髋屈曲角",min:-25,max:140,greenMin:0,greenMax:120,unit:"°"},{key:"hipTwistR",label:"髋旋内/旋外",min:-65,max:65,greenMin:-45,greenMax:45,unit:"°"}]},knee_shin:{label:"右膝与小腿",sliders:[{key:"kneeFlexR",label:"右膝屈曲角",min:-18,max:150,greenMin:0,greenMax:135,unit:"°"},{key:"tibiaTwistR",label:"小腿相对大腿旋转",min:-35,max:52,greenMin:-12,greenMax:22,unit:"°"}]},neck_spine:{label:"颈与脊柱",sliders:[{key:"neckTurn",label:"颈部左右扭转",min:-78,max:78,greenMin:-58,greenMax:58,unit:"°"},{key:"spineFlex",label:"脊柱前屈/后伸",min:-25,max:62,greenMin:-10,greenMax:45,unit:"°"}]}};function Ea(i){const e={};for(const t of i.sliders)e[t.id]=t.defaultValue;return e}function Ta(i){const e=new Set;for(const t of i.fulcrums)t.defaultEnabled&&e.add(t.id);return e}function Dc(i,e){const t={...i};for(const[s,r]of Object.entries(e)){const a=s;typeof r=="number"&&r!==0&&(t[a]=(t[a]??0)+r)}let n=0;for(const s of Object.values(gs))for(const r of s.sliders){const a=Math.abs(e[r.key]??0)>.5,o=t[r.key]??0;a&&(o<r.greenMin||o>r.greenMax)&&(n+=1)}return{pose:t,overRangeCount:n}}function kc(i,e){return e?{x:i.x+(e.x??0),y:i.y+(e.y??0),z:i.z+(e.z??0)}:i}class Ix{constructor(e="double_leg"){G(this,"state");G(this,"listeners",new Set);G(this,"escapeRafId",0);const t=ar(e),n=Ea(t),s=Ta(t),r={attackerKg:70,defenderKg:75,flexibility:"average"},a=t.defaultGripId,o=t.evaluate(n,s,a,r),l=t.computeDualPose(n,s,o,r);this.state={scenarioId:t.id,showAttacker:!0,sliderValues:n,enabledFulcrums:s,gripId:a,body:r,dualPose:l,mechanics:o,isEscaping:!1,escapeProgress:null,escapeMessage:"",manualJointOffsets:{},selectedAdvPart:"elbow_forearm",anatomyLayers:{primaryTissue:!0,biArticularMuscles:!1,fasciaChains:!1},focusedMuscle:null}}getState(){return this.state}getScenario(){return ar(this.state.scenarioId)}subscribe(e){return this.listeners.add(e),e(this.state),()=>this.listeners.delete(e)}recompute(e,t){const n=ar(e.scenarioId??this.state.scenarioId),s=e.sliderValues??this.state.sliderValues,r=e.enabledFulcrums??this.state.enabledFulcrums,a=e.gripId??this.state.gripId,o=e.body??this.state.body,l=e.manualJointOffsets??this.state.manualJointOffsets;let c=n.evaluate(s,r,a,o);const h=n.computeDualPose(s,r,c,o),d=t?.defenderPose?{...h.defender.pose,...t.defenderPose}:h.defender.pose,u=t?.attackerPose?{...h.attacker.pose,...t.attackerPose}:h.attacker.pose,{pose:p,overRangeCount:g}=Dc(d,l);if(g>0){const m=Math.min(1,c.jointStress+g*.14),f=Math.min(10,Number((c.damage+g*1.2).toFixed(1))),w=f>=7.2?"over_limit":c.verdict;c={...c,jointStress:m,damage:f,verdict:w,verdictText:xi[w],detailNote:`进阶精调已进入红区（${g} 处超出常见成年人参考范围，仅作教学示意）。`}}const _={defender:{...h.defender,pose:p,offset:kc(h.defender.offset,t?.defenderOffsetDelta)},attacker:{...h.attacker,pose:u,offset:kc(h.attacker.offset,t?.attackerOffsetDelta)}};this.state={...this.state,...e,sliderValues:s,enabledFulcrums:r,gripId:a,body:o,manualJointOffsets:l,mechanics:c,dualPose:_},this.emit()}computeManualOffsetDelta(e,t){const n=this.getScenario(),s=n.evaluate(this.state.sliderValues,this.state.enabledFulcrums,this.state.gripId,this.state.body),a=n.computeDualPose(this.state.sliderValues,this.state.enabledFulcrums,s,this.state.body).defender.pose[e]??0;return t-a}applyLiveMutationSilent(e){this.cancelEscape();const t=this.getScenario(),n=e.sliderValues?{...e.sliderValues}:this.state.sliderValues,s=e.body?{...e.body}:this.state.body,r=e.manualJointOffsets?{...e.manualJointOffsets}:this.state.manualJointOffsets;let a=t.evaluate(n,this.state.enabledFulcrums,this.state.gripId,s);const o=t.computeDualPose(n,this.state.enabledFulcrums,a,s),{pose:l,overRangeCount:c}=Dc(o.defender.pose,r);if(c>0){const h=Math.min(1,a.jointStress+c*.14),d=Math.min(10,Number((a.damage+c*1.2).toFixed(1))),u=d>=7.2?"over_limit":a.verdict;a={...a,jointStress:h,damage:d,verdict:u,verdictText:xi[u],detailNote:`进阶精调已进入红区（${c} 处超出常见成年人参考范围，仅作教学示意）。`}}return this.state={...this.state,sliderValues:n,body:s,manualJointOffsets:r,escapeProgress:null,escapeMessage:"",mechanics:a,dualPose:{defender:{...o.defender,pose:l},attacker:o.attacker}},this.state}cancelEscape(){this.escapeRafId&&(cancelAnimationFrame(this.escapeRafId),this.escapeRafId=0),(this.state.isEscaping||this.state.escapeProgress)&&(this.state={...this.state,isEscaping:!1,escapeProgress:null})}setSliderValue(e,t){this.cancelEscape(),this.recompute({sliderValues:{...this.state.sliderValues,[e]:t},escapeProgress:null,escapeMessage:""})}toggleFulcrum(e){this.cancelEscape();const t=new Set(this.state.enabledFulcrums);t.has(e)?t.delete(e):t.add(e),this.recompute({enabledFulcrums:t,escapeProgress:null,escapeMessage:""})}toggleShowAttacker(){this.recompute({showAttacker:!this.state.showAttacker})}sealAllFulcrums(){this.cancelEscape();const e=this.getScenario(),t=new Set(e.fulcrums.map(s=>s.id)),n={...this.state.sliderValues,...e.sealOverrides??{},tightness:Math.max(this.state.sliderValues.tightness??0,e.defaultTightnessForSeal)};this.recompute({enabledFulcrums:t,sliderValues:n,escapeProgress:null,escapeMessage:"已一键塞满全部支点并收紧核心参数，现在可再点「模拟逃脱」对比。"})}setGrip(e){this.cancelEscape(),this.recompute({gripId:e,escapeProgress:null,escapeMessage:""})}setAttackerKg(e){this.cancelEscape(),this.recompute({body:{...this.state.body,attackerKg:e},escapeProgress:null})}setDefenderKg(e){this.cancelEscape(),this.recompute({body:{...this.state.body,defenderKg:e},escapeProgress:null})}setFlexibility(e){this.cancelEscape(),this.recompute({body:{...this.state.body,flexibility:e},escapeProgress:null})}setAdvancedPart(e){this.state={...this.state,selectedAdvPart:e},this.emit()}setManualJointOffset(e,t){this.cancelEscape();const n=this.getScenario(),s=n.evaluate(this.state.sliderValues,this.state.enabledFulcrums,this.state.gripId,this.state.body),a=n.computeDualPose(this.state.sliderValues,this.state.enabledFulcrums,s,this.state.body).defender.pose[e]??0,o={...this.state.manualJointOffsets,[e]:t-a};this.recompute({manualJointOffsets:o})}resetManualJointOffsets(){this.recompute({manualJointOffsets:{}})}toggleAnatomyLayer(e){const t={...this.state.anatomyLayers,[e]:!this.state.anatomyLayers[e]},n=e==="biArticularMuscles"&&!t.biArticularMuscles?null:this.state.focusedMuscle;this.state={...this.state,anatomyLayers:t,focusedMuscle:n},this.emit()}focusMuscle(e){const t=e?{...this.state.anatomyLayers,biArticularMuscles:!0}:this.state.anatomyLayers;this.state={...this.state,anatomyLayers:t,focusedMuscle:e},this.emit()}resetPose(){this.cancelEscape();const e=this.getScenario();this.recompute({sliderValues:Ea(e),enabledFulcrums:Ta(e),gripId:e.defaultGripId,body:{...this.state.body,flexibility:"average"},manualJointOffsets:{},escapeProgress:null,escapeMessage:""})}setScenario(e){this.cancelEscape();const t=ar(e);this.recompute({scenarioId:t.id,sliderValues:Ea(t),enabledFulcrums:Ta(t),gripId:t.defaultGripId,manualJointOffsets:{},escapeProgress:null,escapeMessage:""})}playEscapeDemo(){this.cancelEscape();const e=this.getScenario(),t=this.state.mechanics.canEscape,n={...this.state.sliderValues},s=performance.now(),r=2400;this.state={...this.state,isEscaping:!0,escapeProgress:{t:0,canEscape:t},escapeMessage:t?"正在模拟：有缺口，受技者正在发动逃脱/防摔动作…":"正在模拟：支点已封死，受技者只能在原地小幅挣扎…"},this.emit();const a=o=>{const l=Math.min(1,(o-s)/r),c=e.computeEscapeFrame(l,n,t);this.recompute({sliderValues:{...this.state.sliderValues,...c.sliderOverrides},escapeProgress:{t:l,canEscape:t}},{defenderPose:c.poseOverlay,attackerPose:c.attackerPoseOverlay,defenderOffsetDelta:c.defenderOffsetDelta,attackerOffsetDelta:c.attackerOffsetDelta}),l<1?this.escapeRafId=requestAnimationFrame(a):(this.escapeRafId=0,this.state={...this.state,isEscaping:!1,escapeProgress:t?{t:1,canEscape:!0}:null,escapeMessage:t?"逃脱/防摔成功：核心负荷与位置优势已显著下降。":"逃脱失败：三大支点/楔位闭合锁死，无法挣开，数值未降。"},t?this.emit():this.recompute({escapeMessage:this.state.escapeMessage}))};this.escapeRafId=requestAnimationFrame(a)}emit(){for(const e of this.listeners)e(this.state)}}const Nx=[{id:"tight",label:"偏紧"},{id:"average",label:"常人"},{id:"flexible",label:"柔韧"}],zx=["elbow_forearm","shoulder","hip","knee_shin","neck_spine"];class Ux{constructor(e,t){G(this,"sliderInputs",new Map);G(this,"sliderValues",new Map);G(this,"sliderBlocks",new Map);G(this,"sliderDescs",new Map);G(this,"sliderDefs",new Map);G(this,"fulcrumBtns",new Map);G(this,"gripBtns",new Map);G(this,"flexBtns",new Map);G(this,"advPartBtns",new Map);G(this,"advSlidersHost",null);G(this,"advInputs",new Map);G(this,"lastAdvPart",null);G(this,"layerBtns",new Map);G(this,"muscleBtns",new Map);G(this,"muscleInfoEl",null);G(this,"gripEffectEl",null);G(this,"detailNoteEl",null);G(this,"escapeMsgEl",null);G(this,"atkInput",null);G(this,"defInput",null);G(this,"atkVal",null);G(this,"defVal",null);this.host=e,this.cb=t}renderScenario(e,t){this.host.innerHTML="",this.sliderInputs.clear(),this.sliderValues.clear(),this.sliderBlocks.clear(),this.sliderDescs.clear(),this.sliderDefs.clear(),this.fulcrumBtns.clear(),this.gripBtns.clear(),this.flexBtns.clear(),this.advPartBtns.clear(),this.advInputs.clear(),this.lastAdvPart=null,this.layerBtns.clear(),this.muscleBtns.clear();const n=document.createElement("section");n.className="panel-card";const s=document.createElement("div");s.className="card-head",s.innerHTML=`<div><h2 class="card-title">${e.phaseBadge} · ${e.name}</h2><p class="card-sub" data-role="detail-note">${t.mechanics.detailNote}</p></div>`,this.detailNoteEl=s.querySelector('[data-role="detail-note"]');const r=document.createElement("button");if(r.type="button",r.className="touch-btn is-secondary",r.textContent="重置本招",r.addEventListener("click",()=>this.cb.onResetPose()),s.appendChild(r),n.appendChild(s),e.transitions.length>0){const D=document.createElement("div");D.className="transition-bar";const B=document.createElement("span");B.className="transition-lbl",B.textContent="顺势过渡 →",D.appendChild(B);for(const H of e.transitions){const ee=document.createElement("button");ee.type="button",ee.className="touch-btn transition-btn",ee.textContent=H.label,ee.addEventListener("click",()=>this.cb.onTransitionScenario(H.targetId)),D.appendChild(ee)}n.appendChild(D)}for(const D of e.sliders){this.sliderDefs.set(D.id,D);const B=t.sliderValues[D.id]??D.defaultValue,H=document.createElement("div");H.className="slider-block";const ee=document.createElement("div");ee.className="slider-top";const pe=document.createElement("label");pe.className="slider-label",pe.htmlFor=`slider-${D.id}`,pe.textContent=D.label;const Me=document.createElement("span");Me.className="slider-value",Me.textContent=this.formatVal(D,B),ee.append(pe,Me);const De=document.createElement("div");De.className="slider-track-area";const Be=document.createElement("input");Be.type="range",Be.id=`slider-${D.id}`,Be.className="range-input",Be.min=String(D.min),Be.max=String(D.max),Be.step=String(D.step),Be.value=String(B),Be.addEventListener("touchmove",ve=>ve.stopPropagation(),{passive:!0}),Be.addEventListener("input",()=>{const ve=Number(Be.value);Me.textContent=this.formatVal(D,ve),this.cb.onSliderChange(D.id,ve)}),De.appendChild(Be);const J=document.createElement("div");J.className="slider-hints",J.innerHTML=`<span>${D.leftHint}</span><span>${D.rightHint}</span>`;const ie=document.createElement("div");ie.className="slider-desc",ie.textContent=D.description,H.append(ee,De,J,ie),n.appendChild(H),this.sliderInputs.set(D.id,Be),this.sliderValues.set(D.id,Me),this.sliderBlocks.set(D.id,H),this.sliderDescs.set(D.id,ie)}this.host.appendChild(n);const a=document.createElement("section");a.className="panel-card",a.innerHTML=`
      <div class="card-head">
        <h2 class="card-title">支点开关与逃脱演示</h2>
        <span class="card-sub">也可轻点 3D 虚线框或垫块</span>
      </div>
    `;const o=document.createElement("div");o.className="fulcrum-grid";for(const D of e.fulcrums){const B=document.createElement("button");B.type="button",B.className="touch-btn fulcrum-btn",B.innerHTML=`<span>${D.name}</span><small>权重 ${D.weight}%</small>`,B.addEventListener("click",()=>this.cb.onToggleFulcrum(D.id)),this.fulcrumBtns.set(D.id,B),o.appendChild(B)}a.appendChild(o);const l=document.createElement("div");l.className="action-row";const c=document.createElement("button");c.type="button",c.className="touch-btn is-active action-btn",c.textContent="模拟逃脱",c.addEventListener("click",()=>this.cb.onPlayEscape());const h=document.createElement("button");h.type="button",h.className="touch-btn is-secondary action-btn",h.textContent="补支点封堵",h.addEventListener("click",()=>this.cb.onSealFulcrums()),l.append(c,h),a.appendChild(l);const d=document.createElement("div");d.className="safety-note",d.textContent=e.escapeSafetyNote,a.appendChild(d);const u=document.createElement("div");u.className="card-sub",u.setAttribute("data-role","escape-msg"),this.escapeMsgEl=u,a.appendChild(u),this.host.appendChild(a);const p=document.createElement("section");p.className="panel-card",p.innerHTML='<h2 class="card-title">握法与体型差距</h2>';const g=document.createElement("div");g.className="grip-row",g.style.gridTemplateColumns=`repeat(${Math.min(3,e.grips.length)}, minmax(0, 1fr))`;for(const D of e.grips){const B=document.createElement("button");B.type="button",B.className="touch-btn grip-btn",B.textContent=D.name,B.addEventListener("click",()=>this.cb.onSelectGrip(D.id)),this.gripBtns.set(D.id,B),g.appendChild(B)}p.appendChild(g);const _=document.createElement("p");_.className="card-sub",this.gripEffectEl=_,p.appendChild(_);const m=document.createElement("div");m.className="weight-grid",m.innerHTML=`
      <div class="slider-block">
        <div class="slider-top"><label class="slider-label" for="sl-atk-kg">施技者体重</label><span class="slider-value" id="val-atk-kg">${t.body.attackerKg} kg</span></div>
        <div class="slider-track-area"><input id="sl-atk-kg" class="range-input" type="range" min="45" max="125" step="1" value="${t.body.attackerKg}" /></div>
      </div>
      <div class="slider-block">
        <div class="slider-top"><label class="slider-label" for="sl-def-kg">受技者体重</label><span class="slider-value" id="val-def-kg">${t.body.defenderKg} kg</span></div>
        <div class="slider-track-area"><input id="sl-def-kg" class="range-input" type="range" min="45" max="125" step="1" value="${t.body.defenderKg}" /></div>
      </div>
    `,this.atkInput=m.querySelector("#sl-atk-kg"),this.defInput=m.querySelector("#sl-def-kg"),this.atkVal=m.querySelector("#val-atk-kg"),this.defVal=m.querySelector("#val-def-kg"),this.atkInput.addEventListener("touchmove",D=>D.stopPropagation(),{passive:!0}),this.defInput.addEventListener("touchmove",D=>D.stopPropagation(),{passive:!0}),this.atkInput.addEventListener("input",()=>{const D=Number(this.atkInput.value);this.atkVal&&(this.atkVal.textContent=`${D} kg`),this.cb.onAttackerKg(D)}),this.defInput.addEventListener("input",()=>{const D=Number(this.defInput.value);this.defVal&&(this.defVal.textContent=`${D} kg`),this.cb.onDefenderKg(D)}),p.appendChild(m);const f=document.createElement("div");f.className="slider-label",f.textContent="受技者柔韧度（影响损伤起始点）",p.appendChild(f);const w=document.createElement("div");w.className="grip-row";for(const D of Nx){const B=document.createElement("button");B.type="button",B.className="touch-btn grip-btn",B.textContent=D.label,B.addEventListener("click",()=>this.cb.onFlexibility(D.id)),this.flexBtns.set(D.id,B),w.appendChild(B)}p.appendChild(w),this.host.appendChild(p);const R=document.createElement("details");R.className="accordion",R.innerHTML='<summary class="accordion-summary"><span>进阶：单关节精调</span><span>展开 ▾</span></summary>';const M=document.createElement("div");M.className="accordion-body";const P=document.createElement("div");P.textContent="绿色区间为一般成年人常见活动范围参考，红色为超界警示（非医学受伤阈值）。",M.appendChild(P);const L=document.createElement("div");L.className="adv-part-row";for(const D of zx){const B=document.createElement("button");B.type="button",B.className="touch-btn adv-part-btn",B.textContent=gs[D].label,B.addEventListener("click",()=>this.cb.onSelectAdvPart(D)),this.advPartBtns.set(D,B),L.appendChild(B)}M.appendChild(L),this.advSlidersHost=document.createElement("div"),this.advSlidersHost.className="adv-sliders-host",M.appendChild(this.advSlidersHost);const b=document.createElement("button");b.type="button",b.className="touch-btn is-secondary action-btn",b.textContent="归零精调偏移",b.addEventListener("click",()=>this.cb.onResetAdvJoints()),M.appendChild(b),R.appendChild(M),this.host.appendChild(R);const A=document.createElement("details");A.className="accordion",A.innerHTML='<summary class="accordion-summary"><span>解剖图层与筋膜链</span><span>展开 ▾</span></summary>';const v=document.createElement("div");v.className="accordion-body";const S=document.createElement("div");S.innerHTML=`<strong>当前目标结构：</strong>${e.targetStructureLabel}<br />${e.targetStructureDesc}`,v.appendChild(S);const C=document.createElement("div");C.className="grip-row";const O=[{key:"primaryTissue",label:"目标韧带/血管"},{key:"biArticularMuscles",label:"跨双关节肌肉"},{key:"fasciaChains",label:"筋膜链(理论)"}];for(const D of O){const B=document.createElement("button");B.type="button",B.className="touch-btn grip-btn",B.textContent=D.label,B.addEventListener("click",()=>this.cb.onToggleAnatomyLayer(D.key)),this.layerBtns.set(D.key,B),C.appendChild(B)}v.appendChild(C);const N=document.createElement("div");N.className="slider-label",N.textContent="点击跨双关节肌肉（镜头平滑移近）",v.appendChild(N);const V=document.createElement("div");V.className="muscle-grid";for(const D of Ac){const B=document.createElement("button");B.type="button",B.className="touch-btn muscle-btn",B.innerHTML=`<span>${D.name}</span><small>${D.joints}</small>`,B.addEventListener("click",()=>this.cb.onFocusMuscle(D.id)),this.muscleBtns.set(D.id,B),V.appendChild(B)}v.appendChild(V),this.muscleInfoEl=document.createElement("div"),this.muscleInfoEl.className="muscle-info-card",this.muscleInfoEl.hidden=!0,v.appendChild(this.muscleInfoEl);const q=document.createElement("div");q.className="fascia-note",q.textContent="注：筋膜链（琥珀金分段链条）属理论模型，力学证据不如骨骼、肌肉与韧带解剖结构扎实。",v.appendChild(q),A.appendChild(v),this.host.appendChild(A),this.sync(e,t)}renderAdvSliders(e){if(!this.advSlidersHost)return;this.advSlidersHost.innerHTML="",this.advInputs.clear();const t=gs[e.selectedAdvPart];for(const n of t.sliders){const s=e.dualPose.defender.pose[n.key]??0,r=n.max-n.min,a=Math.max(0,Math.min(100,(n.greenMin-n.min)/r*100)),o=Math.max(0,Math.min(100,(n.greenMax-n.min)/r*100)),l=document.createElement("div");l.className="slider-block";const c=document.createElement("div");c.className="slider-top";const h=document.createElement("label");h.className="slider-label",h.htmlFor=`adv-${n.key}`,h.textContent=n.label;const d=document.createElement("span");d.className="slider-value",c.append(h,d);const u=document.createElement("div");u.className="rom-bar",u.style.background=`linear-gradient(90deg, #dc2626 0%, #dc2626 ${a}%, #16a34a ${a}%, #16a34a ${o}%, #dc2626 ${o}%, #dc2626 100%)`;const p=document.createElement("div");p.className="slider-track-area";const g=document.createElement("input");g.type="range",g.id=`adv-${n.key}`,g.className="range-input",g.min=String(n.min),g.max=String(n.max),g.step="1",g.value=String(Math.round(s)),g.addEventListener("touchmove",m=>m.stopPropagation(),{passive:!0}),g.addEventListener("input",()=>{const m=Number(g.value),f=m<n.greenMin||m>n.greenMax;d.textContent=f?`${m}${n.unit}（超界）`:`${m}${n.unit}`,d.style.color=f?"#dc2626":"#15803d",l.classList.toggle("is-overrange",f),this.cb.onAdvJointChange(n.key,m)}),p.appendChild(g);const _=document.createElement("div");_.className="slider-hints",_.innerHTML=`<span>绿区：${n.greenMin}${n.unit} ～ ${n.greenMax}${n.unit}</span><span>超出为红区</span>`,l.append(c,u,p,_),this.advSlidersHost.appendChild(l),this.advInputs.set(n.key,{input:g,valEl:d,block:l})}}syncReadoutsOnly(e,t){const n=document.activeElement;for(const[r,a]of this.sliderInputs){if(n===a)continue;const o=this.sliderDefs.get(r),l=t.sliderValues[r]??o.defaultValue;Number(a.value)!==Math.round(l)&&(a.value=String(l));const c=this.sliderValues.get(r);c&&(c.textContent=this.formatVal(o,l))}n!==this.atkInput&&this.atkVal&&(this.atkVal.textContent=`${t.body.attackerKg} kg`),n!==this.defInput&&this.defVal&&(this.defVal.textContent=`${t.body.defenderKg} kg`),this.detailNoteEl&&(this.detailNoteEl.textContent=t.mechanics.detailNote),this.escapeMsgEl&&(this.escapeMsgEl.textContent=t.escapeMessage||(t.mechanics.canEscape?e.escapeOpenDesc:e.escapeBlockedDesc));const s=gs[t.selectedAdvPart];for(const r of s.sliders){const a=this.advInputs.get(r.key);if(!a||n===a.input)continue;const o=Math.round(t.dualPose.defender.pose[r.key]??0);Number(a.input.value)!==o&&(a.input.value=String(o));const l=o<r.greenMin||o>r.greenMax;a.valEl.textContent=l?`${o}${r.unit}（超界）`:`${o}${r.unit}`,a.valEl.style.color=l?"#dc2626":"#15803d",a.block.classList.toggle("is-overrange",l)}}sync(e,t){for(const[r,a]of this.sliderInputs){const o=this.sliderDefs.get(r),l=t.sliderValues[r]??o.defaultValue;Number(a.value)!==Math.round(l)&&(a.value=String(l));const c=this.sliderValues.get(r);c&&(c.textContent=this.formatVal(o,l));const h=!!(o.requiresFulcrum&&!t.enabledFulcrums.has(o.requiresFulcrum));a.disabled=h,this.sliderBlocks.get(r)?.classList.toggle("is-disabled",h);const d=this.sliderDescs.get(r);d&&(d.textContent=h?o.disabledReason??o.description:o.description)}for(const[r,a]of this.fulcrumBtns){const o=t.enabledFulcrums.has(r);a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}for(const[r,a]of this.gripBtns){const o=t.gripId===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}const n=e.grips.find(r=>r.id===t.gripId)??e.grips[0];this.gripEffectEl&&(this.gripEffectEl.textContent=n.effectText),this.atkVal&&(this.atkVal.textContent=`${t.body.attackerKg} kg`),this.defVal&&(this.defVal.textContent=`${t.body.defenderKg} kg`),this.atkInput&&(this.atkInput.value=String(t.body.attackerKg)),this.defInput&&(this.defInput.value=String(t.body.defenderKg));for(const[r,a]of this.flexBtns){const o=t.body.flexibility===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}for(const[r,a]of this.advPartBtns){const o=t.selectedAdvPart===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}this.lastAdvPart!==t.selectedAdvPart&&(this.lastAdvPart=t.selectedAdvPart,this.renderAdvSliders(t));const s=gs[t.selectedAdvPart];for(const r of s.sliders){const a=this.advInputs.get(r.key);if(!a)continue;const o=Math.round(t.dualPose.defender.pose[r.key]??0);Number(a.input.value)!==o&&(a.input.value=String(o));const l=o<r.greenMin||o>r.greenMax;a.valEl.textContent=l?`${o}${r.unit}（超界）`:`${o}${r.unit}`,a.valEl.style.color=l?"#dc2626":"#15803d",a.block.classList.toggle("is-overrange",l)}for(const[r,a]of this.layerBtns){const o=t.anatomyLayers[r];a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}for(const[r,a]of this.muscleBtns){const o=t.focusedMuscle===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}if(this.muscleInfoEl){const r=Ac.find(a=>a.id===t.focusedMuscle);r?(this.muscleInfoEl.hidden=!1,this.muscleInfoEl.innerHTML=`<strong>${r.name}（${r.joints}）</strong><br />起点 → 止点：${r.originInsertion}<br />${r.note}`):this.muscleInfoEl.hidden=!0}this.detailNoteEl&&(this.detailNoteEl.textContent=t.mechanics.detailNote),this.escapeMsgEl&&(this.escapeMsgEl.textContent=t.escapeMessage||(t.mechanics.canEscape?e.escapeOpenDesc:e.escapeBlockedDesc))}formatVal(e,t){return e.formatValue?e.formatValue(t):`${Math.round(t)}${e.unit}`}}const Ox={no_threat:"#64748b",forming:"#2563eb",gap_escapable:"#d97706",over_limit:"#dc2626",silent_risk:"#b91c1c"};function Ic(i,e){return e==="wrestling"||e==="pin"?i>=6.8?"#0f766e":i>=4?"#d97706":"#151d28":i>=7.2?"#dc2626":i>=4.2?"#d97706":"#151d28"}class Bx{constructor(e){G(this,"primaryLbl");G(this,"secondaryLbl");G(this,"painEl");G(this,"damageEl");G(this,"slackEl");G(this,"fulcrumEl");G(this,"dotEl");G(this,"verdictEl");G(this,"leverEl");G(this,"chokeWarnEl");e.innerHTML=`
      <div class="metrics-grid">
        <div class="metric-cell">
          <div class="metric-label" data-m="primary-lbl">疼痛</div>
          <div class="metric-value" data-m="pain">0.0</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label" data-m="secondary-lbl">损伤</div>
          <div class="metric-value" data-m="damage">0.0</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">余量消除</div>
          <div class="metric-value" data-m="slack">0%</div>
        </div>
        <div class="metric-cell">
          <div class="metric-label">支点闭合</div>
          <div class="metric-value" data-m="fulcrum">0%</div>
        </div>
      </div>
      <div class="verdict-row">
        <div class="verdict-badge">
          <span class="verdict-dot" data-m="dot"></span>
          <span data-m="verdict">尚未形成威胁</span>
        </div>
        <span class="lever-pill" data-m="lever">杠杆 1.0×</span>
      </div>
      <div class="choke-warn" data-m="choke-warn" hidden></div>
      <div class="disclaimer-line">数值为教学示意，非实测</div>
    `,this.primaryLbl=e.querySelector('[data-m="primary-lbl"]'),this.secondaryLbl=e.querySelector('[data-m="secondary-lbl"]'),this.painEl=e.querySelector('[data-m="pain"]'),this.damageEl=e.querySelector('[data-m="damage"]'),this.slackEl=e.querySelector('[data-m="slack"]'),this.fulcrumEl=e.querySelector('[data-m="fulcrum"]'),this.dotEl=e.querySelector('[data-m="dot"]'),this.verdictEl=e.querySelector('[data-m="verdict"]'),this.leverEl=e.querySelector('[data-m="lever"]'),this.chokeWarnEl=e.querySelector('[data-m="choke-warn"]')}update(e,t,n){const s=Dg[t];this.primaryLbl.textContent=s.primary,this.secondaryLbl.textContent=s.secondary,this.painEl.textContent=e.pain.toFixed(1),this.painEl.style.color=Ic(e.pain,t),this.damageEl.textContent=e.damage.toFixed(1),this.damageEl.style.color=Ic(e.damage,t),this.slackEl.textContent=`${e.slackElim}%`,this.fulcrumEl.textContent=`${e.fulcrumClosed}%`,this.dotEl.style.background=Ox[e.verdict],this.verdictEl.textContent=e.verdictText,this.leverEl.textContent=`杠杆 ${e.leverageMultiplier.toFixed(1)}×`,t==="choke"&&n?(this.chokeWarnEl.hidden=!1,this.chokeWarnEl.textContent=n):this.chokeWarnEl.hidden=!0}}class Hx{constructor(e,t,n,s,r){G(this,"activeTab","user");G(this,"userProfile");G(this,"oppProfile");G(this,"env");this.host=e,this.callbacks=r,this.userProfile=t,this.oppProfile=n,this.env=s,this.render()}update(e,t,n){this.userProfile=e,this.oppProfile=t,this.env=n,this.syncValuesOnly()}render(){const e=this.activeTab==="user"?this.userProfile:this.oppProfile,t=e.currentStaminaPct<30?"is-low":e.currentStaminaPct<55?"is-mid":"is-high";this.host.innerHTML=`
      <details class="fp-details" open>
        <summary class="fp-summary">
          <span>双方体格与实战参数</span>
          <span class="fp-summary-meta" data-fp-meta>${this.buildMetaText()}</span>
        </summary>
        <div class="fp-body">
          <div class="fp-env-row">
            <div class="fp-seg" role="group" aria-label="规则切换">
              <button type="button" class="fp-seg-btn${this.env.ruleSet==="nogi"?" is-active":""}" data-rule="nogi">No-Gi 无道服</button>
              <button type="button" class="fp-seg-btn${this.env.ruleSet==="gi"?" is-active":""}" data-rule="gi">Gi 有道服</button>
            </div>
            <div class="fp-seg" role="group" aria-label="汗水打滑度">
              <button type="button" class="fp-seg-btn${this.env.sweatLevel==="low"?" is-active":""}" data-sweat="low">低汗</button>
              <button type="button" class="fp-seg-btn${this.env.sweatLevel==="medium"?" is-active":""}" data-sweat="medium">中汗</button>
              <button type="button" class="fp-seg-btn${this.env.sweatLevel==="high"?" is-active":""}" data-sweat="high">高汗</button>
            </div>
          </div>

          <div class="fp-tabs" role="tablist">
            <button type="button" class="fp-tab${this.activeTab==="user"?" is-active":""}" data-tab="user" role="tab">我方（珊瑚橙/白）</button>
            <button type="button" class="fp-tab${this.activeTab==="opponent"?" is-active":""}" data-tab="opponent" role="tab">对手（天蓝/深灰）</button>
          </div>

          <div class="fp-stamina-box">
            <div class="fp-slider-head">
              <span>当前剩余体能</span>
              <strong class="fp-stamina-val ${t}" data-val="currentStaminaPct">${Math.round(e.currentStaminaPct)}%</strong>
            </div>
            <input type="range" min="0" max="100" step="1" value="${e.currentStaminaPct}" data-field="currentStaminaPct" aria-label="当前剩余体能" />
            <div class="fp-stamina-bar"><div class="fp-stamina-fill ${t}" data-stamina-fill style="width:${e.currentStaminaPct}%"></div></div>
          </div>

          <div class="fp-grid">
            ${this.sliderHtml("heightCm","身高",e.heightCm,150,205,1,"cm")}
            ${this.sliderHtml("weightKg","体重",e.weightKg,45,125,1,"kg")}
            ${this.sliderHtml("wingspanCm","臂展",e.wingspanCm,150,215,1,"cm")}
            ${this.sliderHtml("strength","力量",e.strength,1,10,1,"/10")}
            ${this.sliderHtml("cardio","有氧抗耗",e.cardio,1,10,1,"/10")}
          </div>

          <div class="fp-skill-row">
            <span class="fp-skill-label">技术阶段</span>
            <div class="fp-seg">
              <button type="button" class="fp-seg-btn${e.skillStage==="beginner"?" is-active":""}" data-skill="beginner">初阶白带</button>
              <button type="button" class="fp-seg-btn${e.skillStage==="intermediate"?" is-active":""}" data-skill="intermediate">进阶</button>
            </div>
          </div>
        </div>
      </details>
    `,this.host.querySelectorAll("[data-tab]").forEach(n=>{n.addEventListener("click",()=>{this.activeTab=n.dataset.tab,this.render()})}),this.host.querySelectorAll("[data-rule]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.rule;this.env={...this.env,ruleSet:s},this.callbacks.onChangeEnv({ruleSet:s}),this.render()})}),this.host.querySelectorAll("[data-sweat]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.sweat;this.env={...this.env,sweatLevel:s},this.callbacks.onChangeEnv({sweatLevel:s}),this.render()})}),this.host.querySelectorAll("[data-skill]").forEach(n=>{n.addEventListener("click",()=>{const s=n.dataset.skill;this.activeTab==="user"?(this.userProfile={...this.userProfile,skillStage:s},this.callbacks.onChangeUser({skillStage:s})):(this.oppProfile={...this.oppProfile,skillStage:s},this.callbacks.onChangeOpponent({skillStage:s})),this.render()})}),this.host.querySelectorAll("[data-field]").forEach(n=>{n.addEventListener("input",()=>{const s=n.dataset.field,r=Number(n.value);this.activeTab==="user"?(this.userProfile={...this.userProfile,[s]:r},this.callbacks.onChangeUser({[s]:r})):(this.oppProfile={...this.oppProfile,[s]:r},this.callbacks.onChangeOpponent({[s]:r})),this.syncValuesOnly()})})}sliderHtml(e,t,n,s,r,a,o){return`
      <label class="fp-slider-cell">
        <div class="fp-slider-head">
          <span>${t}</span>
          <strong data-val="${e}">${Math.round(n)}${o}</strong>
        </div>
        <input type="range" min="${s}" max="${r}" step="${a}" value="${n}" data-field="${e}" aria-label="${t}" />
      </label>
    `}buildMetaText(){const e=this.env.ruleSet==="nogi"?"No-Gi":"Gi",t=this.env.sweatLevel==="low"?"低汗":this.env.sweatLevel==="high"?"高汗":"中汗";return`${e} · ${t} · 体力 ${Math.round(this.userProfile.currentStaminaPct)}%`}syncValuesOnly(){const e=this.host.querySelector("[data-fp-meta]");e&&(e.textContent=this.buildMetaText());const t=this.activeTab==="user"?this.userProfile:this.oppProfile,n={heightCm:"cm",weightKg:"kg",wingspanCm:"cm",strength:"/10",cardio:"/10",currentStaminaPct:"%"};for(const[o,l]of Object.entries(n)){const c=o,h=Number(t[c]),d=this.host.querySelector(`[data-val="${c}"]`);d&&(d.textContent=`${Math.round(h)}${l}`);const u=this.host.querySelector(`[data-field="${c}"]`);u&&document.activeElement!==u&&(u.value=String(h))}const s=t.currentStaminaPct<30?"is-low":t.currentStaminaPct<55?"is-mid":"is-high",r=this.host.querySelector("[data-stamina-fill]");r&&(r.style.width=`${t.currentStaminaPct}%`,r.className=`fp-stamina-fill ${s}`);const a=this.host.querySelector('[data-val="currentStaminaPct"]');a&&(a.className=`fp-stamina-val ${s}`)}}function Vx(i){const e=document.createElement("div");e.className="app-shell mode-tactical";const t=document.createElement("div");t.className="drawer-backdrop";const n=document.createElement("nav");n.className="lib-sidebar",n.setAttribute("aria-label","柔术动作库清单");const s=document.createElement("main");s.className="center-column";const r=document.createElement("div");r.className="center-toolbar";const a=document.createElement("div");a.className="stage-region";const o=document.createElement("div");o.className="stage-legend",o.setAttribute("aria-hidden","true"),o.innerHTML=`
    <span class="legend-item"><span class="swatch" style="background:linear-gradient(135deg,#f96342 50%,#faf7f2 50%)"></span>我方(珊瑚橙/白)</span>
    <span class="legend-item" data-legend="attacker"><span class="swatch" style="background:linear-gradient(135deg,#38bdf8 50%,#3b4859 50%)"></span>对手(天蓝/深灰)</span>
    <span class="legend-item"><span class="swatch" style="background:#3b3f4c"></span>背</span>
    <span class="legend-item"><span class="swatch" style="background:#1e2430"></span>关节</span>
  `;const l=o.querySelector('[data-legend="attacker"]'),c=document.createElement("button");c.type="button",c.className="stage-debug-toggle",c.dataset.debugCapsulesToggle="true",c.setAttribute("aria-pressed","false"),c.textContent="胶囊除错: 关",c.addEventListener("pointerdown",P=>P.stopPropagation()),a.append(o,c);const h=document.createElement("div");h.className="playback-bar",h.setAttribute("aria-label","关键帧动画播放栏"),s.append(r,a,h);const d=document.createElement("aside");d.className="side-column";const u=document.createElement("div");u.className="tactical-scroll",u.setAttribute("aria-label","实战推演与体格参数面板");const p=document.createElement("div");p.className="tactical-panel-host";const g=document.createElement("div");g.className="profile-panel-host",u.append(p,g);const _=document.createElement("div");_.className="sandbox-host";const m=document.createElement("div");m.className="top-strip",m.setAttribute("role","toolbar"),m.setAttribute("aria-label","场景与视角栏");const f=document.createElement("section");f.className="dashboard",f.setAttribute("aria-label","常驻仪表");const w=document.createElement("div");w.className="panel-scroll",w.setAttribute("aria-label","控制面板"),_.append(m,f,w),d.append(u,_),e.append(t,n,s,d),i.innerHTML="",i.appendChild(e);const R=P=>{e.classList.toggle("drawer-open",P)};return t.addEventListener("click",()=>R(!1)),{root:e,sidebarHost:n,drawerBackdrop:t,centerColumn:s,centerToolbarHost:r,stageRegion:a,legendAttackerItem:l,debugCapsulesBtn:c,playbackBarHost:h,sideColumn:d,tacticalScrollHost:u,tacticalPanelHost:p,profilePanelHost:g,sandboxHost:_,topStripHost:m,dashboardHost:f,controlPanelHost:w,setMode:P=>{e.classList.toggle("mode-tactical",P==="tactical"),e.classList.toggle("mode-sandbox",P==="sandbox"),P==="sandbox"&&R(!1)},setMobileDrawerOpen:R}}const Nc=[.25,.5,1];class Gx{constructor(e,t){G(this,"stepTagEl");G(this,"stepTitleEl");G(this,"commentaryEl");G(this,"playBtn");G(this,"prevBtn");G(this,"nextBtn");G(this,"scrubInput");G(this,"timeEl");G(this,"speedBtns",new Map);G(this,"isScrubbing",!1);this.callbacks=t,e.innerHTML=`
      <div class="pb-commentary" data-comm-wrap>
        <div class="pb-comm-head">
          <span class="pb-step-tag" data-step-tag>Step 1</span>
          <span class="pb-step-title" data-step-title></span>
        </div>
        <div class="pb-comm-text" data-commentary></div>
      </div>
      <div class="pb-controls">
        <div class="pb-btn-group">
          <button type="button" class="pb-btn" data-prev aria-label="上一步">⏮</button>
          <button type="button" class="pb-btn pb-btn-play" data-play aria-label="播放或暂停">▶ 播放</button>
          <button type="button" class="pb-btn" data-next aria-label="下一步">⏭</button>
        </div>
        <div class="pb-scrub-wrap">
          <input type="range" class="pb-scrub" data-scrub min="0" max="1" step="0.01" value="0" aria-label="动画进度条" />
          <span class="pb-time" data-time>0.0s</span>
        </div>
        <div class="pb-speeds" role="group" aria-label="播放倍速">
          ${Nc.map(n=>`<button type="button" class="pb-speed" data-speed="${n}">${n}x</button>`).join("")}
        </div>
      </div>
    `,this.stepTagEl=e.querySelector("[data-step-tag]"),this.stepTitleEl=e.querySelector("[data-step-title]"),this.commentaryEl=e.querySelector("[data-commentary]"),this.playBtn=e.querySelector("[data-play]"),this.prevBtn=e.querySelector("[data-prev]"),this.nextBtn=e.querySelector("[data-next]"),this.scrubInput=e.querySelector("[data-scrub]"),this.timeEl=e.querySelector("[data-time]"),this.playBtn.addEventListener("click",()=>this.callbacks.onTogglePlay()),this.prevBtn.addEventListener("click",()=>this.callbacks.onStepBack()),this.nextBtn.addEventListener("click",()=>this.callbacks.onStepForward()),this.scrubInput.addEventListener("pointerdown",()=>{this.isScrubbing=!0}),this.scrubInput.addEventListener("pointerup",()=>{this.isScrubbing=!1}),this.scrubInput.addEventListener("change",()=>{this.isScrubbing=!1}),this.scrubInput.addEventListener("input",()=>{this.callbacks.onSeek(Number(this.scrubInput.value))});for(const n of Nc){const s=e.querySelector(`[data-speed="${n}"]`);s.addEventListener("click",()=>this.callbacks.onSpeed(n)),this.speedBtns.set(n,s)}}sync(e){const t=e.waitingForDecision?" · ⏸ 待选择":"";this.stepTagEl.textContent=`Step ${e.currentStepNumber} / ${e.totalStepCount}${t}`,this.stepTagEl.classList.toggle("is-decision",e.waitingForDecision),this.stepTitleEl.textContent=e.currentStepTitle,this.commentaryEl.textContent=e.currentCommentary;const n=Math.max(0,e.totalDurationSec);this.playBtn.disabled=n<=0,this.playBtn.textContent=e.isPlaying?"⏸ 暂停":e.waitingForDecision?"↺ 重放":e.branchCompleted?"↺ 重播":"▶ 播放",this.prevBtn.disabled=e.currentStepIndex<=0,this.nextBtn.disabled=e.currentStepIndex>=e.totalStepCount-1,this.scrubInput.disabled=n<=0,this.scrubInput.max=String(Math.max(.01,n)),this.isScrubbing||(this.scrubInput.value=String(Math.min(n,e.currentTimeSec))),this.timeEl.textContent=`${e.currentTimeSec.toFixed(1)} / ${n.toFixed(1)}s`;for(const[s,r]of this.speedBtns){const a=Math.abs(s-e.speed)<.01;r.classList.toggle("is-active",a),r.setAttribute("aria-pressed",String(a))}}}const cr={low:"低",medium:"中",high:"高"};class Wx{constructor(e,t){G(this,"selectedOptionId",null);G(this,"lastTechId","");G(this,"renderedStructKey","");this.host=e,this.callbacks=t}setSelectedOption(e){this.selectedOptionId=e}buildStructKey(e,t,n){const s=t.options.map(r=>r.strengthWarning?"1":"0").join("");return`${e.id}|${this.selectedOptionId??""}|${n.waitingForDecision}|${n.branchCompleted}|${t.overallStrategy.recommendation}|${s}`}syncMetricsInPlace(e,t,n){if(this.buildStructKey(e,t,n)!==this.renderedStructKey||!this.host.querySelector(".tac-card")){this.render(e,t,n);return}const r=this.selectedOptionId?t.options.find(f=>f.spec.id===this.selectedOptionId):void 0,a=r?r.winRateAfter:t.baselineWinRate,o=100-a,l=this.host.querySelector('[data-role="eval-delta"]');l&&(r?(l.className=`eval-delta ${r.winDeltaPct>=0?"is-pos":"is-neg"}`,l.textContent=`${r.winRateBefore}% → ${r.winRateAfter}% (${r.winDeltaPct>=0?"+":""}${r.winDeltaPct}%)`):(l.className="eval-delta",l.textContent=`决策前基准 ${t.baselineWinRate}%`));const c=this.host.querySelector('[data-role="eval-bar"]');c&&c.setAttribute("aria-label",`我方胜率 ${a}% 对手 ${o}%`);const h=this.host.querySelector('[data-role="eval-bar-user"]');h&&(h.style.width=`${a}%`);const d=this.host.querySelector('[data-role="eval-lbl-user"]');d&&(d.textContent=`我方 ${a}%`);const u=this.host.querySelector('[data-role="eval-lbl-opp"]');u&&(u.textContent=`对手 ${o}%`);const p=this.host.querySelector('[data-role="strat-head"]'),g=this.host.querySelector('[data-role="strat-text"]'),_=t.overallStrategy,m=_.recommendation==="wrestle_up"?"🧍":"🛡️";p&&(p.textContent=`${m} ${_.headline}`),g&&(g.textContent=_.rationale);for(const f of t.options){const w=this.host.querySelector(`[data-opt-id="${f.spec.id}"]`);if(!w)continue;const R=w.querySelector('[data-role="opt-cost"]');R&&(R.className=`opt-pill is-cost-${f.cardioCostLevel}`,R.textContent=`消耗 ${cr[f.cardioCostLevel]}（-${f.cardioCostPct}%）`);const M=w.querySelector('[data-role="opt-timing"]');if(M){const L=f.timingStatus==="ample"?"is-ample":f.timingStatus==="tight"?"is-tight":"is-hard";M.className=`opt-pill ${L}`,M.textContent=f.timingLabel}const P=w.querySelector('[data-role="opt-warn"]');P&&f.strengthWarning&&(P.textContent=f.strengthWarning)}if(r){const f=this.host.querySelector('[data-role="rev-badge"]');f&&(f.className=`rev-badge is-${r.rating}`,f.textContent=r.ratingBadge);const w=this.host.querySelector('[data-role="rev-delta"]');w&&(w.textContent=`${r.winRateBefore}% → ${r.winRateAfter}%（${r.winDeltaPct>=0?"+":""}${r.winDeltaPct}%）`);const R=this.host.querySelector('[data-role="rev-cost"]');R&&(R.textContent=`${cr[r.cardioCostLevel]}（-${r.cardioCostPct}%）`);const M=this.host.querySelector('[data-role="rev-timing"]');M&&(M.textContent=r.timingLabel);const P=this.host.querySelector('[data-role="rev-env"]');P&&(P.textContent=r.sweatRuleNote);const L=this.host.querySelector('[data-role="rev-warn"]');L&&r.strengthWarning&&(L.textContent=r.strengthWarning)}}render(e,t,n){this.lastTechId!==e.id&&(this.lastTechId=e.id,this.selectedOptionId=n.activeBranchId),this.renderedStructKey=this.buildStructKey(e,t,n);const s=this.selectedOptionId?t.options.find(m=>m.spec.id===this.selectedOptionId):void 0,r=s?s.winRateAfter:t.baselineWinRate,a=100-r,o=s?`<span class="eval-delta ${s.winDeltaPct>=0?"is-pos":"is-neg"}" data-role="eval-delta">${s.winRateBefore}% → ${s.winRateAfter}% (${s.winDeltaPct>=0?"+":""}${s.winDeltaPct}%)</span>`:`<span class="eval-delta" data-role="eval-delta">决策前基准 ${t.baselineWinRate}%</span>`,l=e.isChoke&&e.chokeSafetyNote?`<div class="tac-choke-warn">${e.chokeSafetyNote}</div>`:"",c=e.linkedFullSceneId?`<button type="button" class="tac-link-btn" data-jump="${e.linkedFullSceneId}">▶ 进入完整 5 步推演：侧控接美国锁</button>`:"",h=n.waitingForDecision?" is-prompt-pulse":"",d=t.options.map(m=>{const f=m.spec.id===this.selectedOptionId,w=m.timingStatus==="ample"?"is-ample":m.timingStatus==="tight"?"is-tight":"is-hard",R=`is-cost-${m.cardioCostLevel}`,M=m.spec.branchSteps.length>0;return`
          <button
            type="button"
            class="opt-card${f?" is-selected":""}"
            data-opt-id="${m.spec.id}"
            aria-pressed="${f}"
          >
            <div class="opt-head">
              <span class="opt-title">${m.spec.label}</span>
              <span class="opt-tag">${M?m.spec.shortTag:"算分预览"}</span>
            </div>
            <div class="opt-metrics">
              <span class="opt-pill ${R}" data-role="opt-cost">消耗 ${cr[m.cardioCostLevel]}（-${m.cardioCostPct}%）</span>
              <span class="opt-pill ${w}" data-role="opt-timing">${m.timingLabel}</span>
            </div>
            ${m.strengthWarning?`<div class="opt-warn" data-role="opt-warn">${m.strengthWarning}</div>`:""}
          </button>
        `}).join(""),u=s?this.buildReviewCard(s):"",p=t.overallStrategy,g=p.recommendation==="wrestle_up"?"🧍":"🛡️";this.host.innerHTML=`
      <div class="tac-card">
        <div class="tac-header">
          <div>
            <div class="tac-title">${e.name}</div>
            <div class="tac-sub">${e.tier==="full_interactive"?"完整推演场景":"Phase 2 基础位姿"} · ${e.enName}</div>
          </div>
          <span class="tac-tier-pill ${e.tier==="full_interactive"?"is-full":"is-base"}">
            ${e.tier==="full_interactive"?"5 步可播":"基础位姿"}
          </span>
        </div>
        <p class="tac-summary">${e.summary}</p>
        ${l}
        ${c}

        <div class="eval-block">
          <div class="eval-top">
            <span class="eval-label">象棋式局势评估</span>
            ${o}
          </div>
          <div class="eval-bar" data-role="eval-bar" role="img" aria-label="我方胜率 ${r}% 对手 ${a}%">
            <div class="eval-bar-user" data-role="eval-bar-user" style="width:${r}%"></div>
            <div class="eval-bar-opp"></div>
            <div class="eval-bar-labels">
              <span data-role="eval-lbl-user">我方 ${r}%</span>
              <span data-role="eval-lbl-opp">对手 ${a}%</span>
            </div>
          </div>
          <div class="eval-disclaimer">数值为教学示意，非实测概率</div>
        </div>

        <div class="strat-box ${p.recommendation==="wrestle_up"?"is-stand":"is-guard"}">
          <div class="strat-head" data-role="strat-head">${g} ${p.headline}</div>
          <div class="strat-text" data-role="strat-text">${p.rationale}</div>
        </div>

        <div class="opt-section${h}">
          <div class="opt-prompt">${e.decisionPrompt??"请选择你的防守应对："}</div>
          <div class="opt-list">${d}</div>
        </div>

        ${u}
      </div>
    `,this.host.querySelectorAll("[data-opt-id]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.optId;this.selectedOptionId=f,this.callbacks.onChooseOption(f)})});const _=this.host.querySelector("[data-retry]");_&&_.addEventListener("click",()=>{this.selectedOptionId=null,this.callbacks.onRetryDecision()}),this.host.querySelectorAll("[data-jump]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.jump;this.callbacks.onJumpToTechnique(f)})})}buildReviewCard(e){const t=`is-${e.rating}`,n=e.spec.pros.map(o=>`<li>${o}</li>`).join(""),s=e.spec.cons.map(o=>`<li>${o}</li>`).join(""),r=e.spec.nextSceneId?So(e.spec.nextSceneId):null,a=r?`<button type="button" class="rev-next-btn" data-jump="${r.id}">顺势查看下一步：${r.name} →</button>`:"";return`
      <div class="review-card ${t}">
        <div class="rev-head">
          <span class="rev-badge ${t}" data-role="rev-badge">${e.ratingBadge}</span>
          <span class="rev-delta" data-role="rev-delta">${e.winRateBefore}% → ${e.winRateAfter}%（${e.winDeltaPct>=0?"+":""}${e.winDeltaPct}%）</span>
        </div>
        <div class="rev-meta">
          <span>预计消耗：<strong data-role="rev-cost">${cr[e.cardioCostLevel]}（-${e.cardioCostPct}%）</strong></span>
          <span>时机：<strong data-role="rev-timing">${e.timingLabel}</strong></span>
        </div>
        <div class="rev-env" data-role="rev-env">${e.sweatRuleNote}</div>
        ${e.strengthWarning?`<div class="rev-warn" data-role="rev-warn">${e.strengthWarning}</div>`:""}
        <div class="rev-cols">
          <div>
            <div class="rev-sub is-good">优点 / 特色</div>
            <ul>${n}</ul>
          </div>
          <div>
            <div class="rev-sub is-bad">缺点 / 风险</div>
            <ul>${s}</ul>
          </div>
        </div>
        <div class="rev-hint"><strong>衔接建议：</strong>${e.spec.nextStepHint}</div>
        <div class="rev-actions">
          <button type="button" class="rev-retry-btn" data-retry>↺ 换一招试试</button>
          ${a}
        </div>
      </div>
    `}}class Xx{constructor(e,t,n,s){G(this,"onlyBeginner",!1);G(this,"activeId");G(this,"listEl");G(this,"countEl");this.host=e,this.entries=t,this.callbacks=s,this.activeId=n,this.host.innerHTML="";const r=document.createElement("div");r.className="lib-header",r.innerHTML=`
      <div class="lib-title-row">
        <span class="lib-title">动作库清单</span>
        <span class="lib-count" data-count></span>
        <button type="button" class="lib-close-btn" data-close aria-label="收起动作库">×</button>
      </div>
      <label class="lib-filter-row">
        <input type="checkbox" data-beginner />
        <span>只看新手基础防守</span>
      </label>
    `,this.countEl=r.querySelector("[data-count]");const a=r.querySelector("[data-beginner]");a.addEventListener("change",()=>{this.onlyBeginner=a.checked,this.callbacks.onToggleBeginnerFilter(this.onlyBeginner),this.renderList()}),r.querySelector("[data-close]").addEventListener("click",()=>this.callbacks.onCloseMobileDrawer()),this.listEl=document.createElement("div"),this.listEl.className="lib-list",this.host.append(r,this.listEl),this.renderList()}setActive(e){this.activeId=e,this.listEl.querySelectorAll("[data-tech-id]").forEach(n=>{const s=n.dataset.techId===e;n.classList.toggle("is-active",s),n.setAttribute("aria-current",s?"true":"false")})}renderList(){const e=this.onlyBeginner?this.entries.filter(t=>t.beginnerFriendly):this.entries;this.countEl.textContent=`${e.length}/${this.entries.length}`,this.listEl.innerHTML="";for(const t of rx){const n=e.filter(a=>a.category===t.id);if(n.length===0)continue;const s=document.createElement("div");s.className="lib-group";const r=document.createElement("div");r.className="lib-group-title",r.textContent=t.label,s.appendChild(r);for(const a of n){const o=document.createElement("button");o.type="button",o.className=`lib-item${a.id===this.activeId?" is-active":""}`,o.dataset.techId=a.id,o.setAttribute("aria-current",a.id===this.activeId?"true":"false");const l=a.tier==="full_interactive"?'<span class="lib-badge is-full">推演</span>':'<span class="lib-badge is-base">位姿</span>',c=a.beginnerFriendly?'<span class="lib-dot-beginner" title="新手基础">●</span>':"";o.innerHTML=`
          <div class="lib-item-main">
            <span class="lib-item-name">${c}${a.name}</span>
            ${l}
          </div>
          <div class="lib-item-en">${a.enName}</div>
        `,o.addEventListener("click",()=>{this.callbacks.onSelect(a.id),this.callbacks.onCloseMobileDrawer()}),s.appendChild(o)}this.listEl.appendChild(s)}}}const $x=[{id:"iso",label:"斜视"},{id:"front",label:"正视"},{id:"side",label:"侧视"},{id:"top",label:"俯视"},{id:"closeup",label:"特写"},{id:"reset",label:"重置视角",isSecondary:!0}];class qx{constructor(e,t,n,s,r){G(this,"activeCam","iso");G(this,"camBtns",new Map);G(this,"scenarioBtns",new Map);G(this,"dualBtn");this.host=e,this.cb=r,this.host.innerHTML="";const a=document.createElement("div");a.className="strip-row-top",this.dualBtn=document.createElement("button"),this.dualBtn.type="button",this.dualBtn.className="touch-btn dual-toggle-btn",this.dualBtn.addEventListener("click",()=>this.cb.onToggleAttacker()),this.setShowAttacker(s),a.appendChild(this.dualBtn);const o=document.createElement("div");o.className="strip-scenarios";for(const c of t){const h=document.createElement("button");h.type="button",h.className="touch-btn scenario-pill"+(c.id===n?" is-active":""),h.dataset.category=c.category,h.textContent=c.shortLabel,h.setAttribute("aria-pressed",String(c.id===n)),h.addEventListener("click",()=>this.cb.onSelectScenario(c.id)),this.scenarioBtns.set(c.id,h),o.appendChild(h)}a.appendChild(o);const l=document.createElement("div");l.className="strip-cameras";for(const c of $x){const h=document.createElement("button");h.type="button",h.className="touch-btn cam-touch-btn"+(c.isSecondary?" is-secondary":""),c.id==="iso"&&h.classList.add("is-active"),h.textContent=c.label,h.dataset.cam=c.id,h.addEventListener("click",()=>{this.setActiveCamera(c.id==="reset"?"iso":c.id),this.cb.onSelectCamera(c.id)}),this.camBtns.set(c.id,h),l.appendChild(h)}this.host.append(a,l)}setShowAttacker(e){this.dualBtn.textContent=e?"双人实体":"仅看支点",this.dualBtn.classList.toggle("is-teal",e),this.dualBtn.setAttribute("aria-pressed",String(e))}setActiveScenario(e){for(const[t,n]of this.scenarioBtns){const s=t===e;n.classList.toggle("is-active",s),n.setAttribute("aria-pressed",String(s)),s&&n.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}}setActiveCamera(e){this.activeCam=e;for(const[t,n]of this.camBtns)t!=="reset"&&n.classList.toggle("is-active",t===this.activeCam)}}function Yx(){const i=document.getElementById("app");if(!i)throw new Error("未找到 #app 根节点");document.addEventListener("contextmenu",b=>b.preventDefault());const e=So("double_leg"),t=new Qg(e);t.setExternalClock(!0);const n=new Ix("double_leg"),s=n.getScenario(),r=kx({mode:"tactical",userProfile:nx,opponentProfile:ix,matchEnv:sx,sandboxSliders:n.getState().sliderValues,sandboxBody:n.getState().body}),a=Vx(i),o=new Dx(a.stageRegion,e.defaultCamera),l=(b,A)=>{const v=a.debugCapsulesBtn;v.setAttribute("aria-pressed",String(A)),v.classList.toggle("is-on-clear",A&&b===0),v.classList.toggle("is-on-alert",A&&b>0),A?b===0?v.textContent="胶囊除错: 开 · 0 穿透":v.textContent=`胶囊除错: 开 · ${b} 处红警`:v.textContent="胶囊除错: 关"};o.setOnDebugReportChange((b,A)=>{l(b.overlapCount,A)}),a.debugCapsulesBtn.addEventListener("click",()=>{o.setCapsuleDebugVisible(!o.isCapsuleDebugVisible())}),o.setOnTapFulcrum(b=>{n.toggleFulcrum(b),r.sandboxSliders={...n.getState().sliderValues},r.dirty3D=!0,r.dirtyUI=!0}),a.centerToolbarHost.innerHTML=`
    <div class="ct-row">
      <button type="button" class="ct-drawer-btn" data-open-drawer aria-label="打开动作库清单">☰ 动作库</button>
      <div class="ct-mode-tabs" role="tablist" aria-label="应用模式切换">
        <button type="button" class="ct-mode-btn is-active" data-mode="tactical" role="tab" aria-selected="true">实战推演</button>
        <button type="button" class="ct-mode-btn" data-mode="sandbox" role="tab" aria-selected="false">自由调姿沙盒</button>
      </div>
      <div class="ct-cam-group">
        <button type="button" class="ct-cam-btn" data-cam="iso">斜视</button>
        <button type="button" class="ct-cam-btn" data-cam="side">侧视</button>
        <button type="button" class="ct-cam-btn" data-cam="top">俯视</button>
        <button type="button" class="ct-cam-btn is-accent" data-recenter>视角居中</button>
      </div>
    </div>
  `;const c=()=>{a.centerToolbarHost.querySelectorAll("[data-mode]").forEach(b=>{const A=b.dataset.mode===r.mode;b.classList.toggle("is-active",A),b.setAttribute("aria-selected",String(A))})};let h,d,u,p="";const g=()=>{const b=t.evaluateFrame(r.userProfile,r.opponentProfile);o.updateAnimatedFrame(b.defenderFrame,b.attackerFrame,r.userProfile,r.opponentProfile,b.collisionMode,b.postIK,b.postIKT,!0,b.cameraTargetY,b.activeLimbs,b.computeForceArrows),a.legendAttackerItem.style.display="inline-flex"},_=(b,A=!1)=>{const v=So(b);r.mode!=="tactical"&&(r.mode="tactical",a.setMode("tactical"),c()),u.setSelectedOption(null),t.loadTechnique(v,A),h.setActive(v.id),a.tacticalScrollHost.scrollTop=0,o.moveCamera(v.defaultCamera),p="",r.pendingSeekSec=null,r.dirty3D=!0,r.dirtyUI=!0,g();const S=t.getState();d.sync(S);const C=ps(v,r.userProfile,r.opponentProfile,r.matchEnv);u.render(v,C,S),p=`${v.id}|${S.activeBranchId??""}|${S.waitingForDecision}|${S.branchCompleted}`};h=new Xx(a.sidebarHost,Yg,e.id,{onSelect:b=>_(b,!1),onToggleBeginnerFilter:()=>{},onCloseMobileDrawer:()=>a.setMobileDrawerOpen(!1)}),d=new Gx(a.playbackBarHost,{onTogglePlay:()=>{t.togglePlay(),r.dirty3D=!0,r.dirtyUI=!0},onStepBack:()=>{t.stepBackward(),r.pendingSeekSec=null,r.dirty3D=!0,r.dirtyUI=!0},onStepForward:()=>{t.stepForward(),r.pendingSeekSec=null,r.dirty3D=!0,r.dirtyUI=!0},onSeek:b=>{r.pendingSeekSec=b,r.dirty3D=!0,r.dirtyUI=!0},onSpeed:b=>{t.setSpeed(b),r.dirtyUI=!0}}),u=new Wx(a.tacticalPanelHost,{onChooseOption:b=>{const A=t.selectDefenseBranch(b);if(r.dirty3D=!0,r.dirtyUI=!0,!A){const v=t.getEntry(),S=t.getState(),C=ps(v,r.userProfile,r.opponentProfile,r.matchEnv);u.render(v,C,S)}},onRetryDecision:()=>{t.resetToDecisionPoint(),r.dirty3D=!0,r.dirtyUI=!0},onJumpToTechnique:b=>_(b,!1)}),new Hx(a.profilePanelHost,r.userProfile,r.opponentProfile,r.matchEnv,{onChangeUser:b=>{Object.assign(r.userProfile,b),r.dirty3D=!0,r.dirtyUI=!0},onChangeOpponent:b=>{Object.assign(r.opponentProfile,b),r.dirty3D=!0,r.dirtyUI=!0},onChangeEnv:b=>{Object.assign(r.matchEnv,b),r.dirtyUI=!0}}),t.subscribe(b=>{r.mode==="tactical"&&(r.dirty3D=!0,r.dirtyUI=!0,d.sync(b))});const m=new Bx(a.dashboardHost);let f,w;const R=()=>{const b=n.getState(),A=n.getScenario();r.sandboxSliders={...b.sliderValues},r.sandboxBody={...b.body},r.sandboxManualOffsets={...b.manualJointOffsets},r.sandboxDirtySliders=!1,f.setShowAttacker(b.showAttacker),a.legendAttackerItem.style.display=b.showAttacker?"inline-flex":"none",o.updateSceneState(A,b.dualPose,b.enabledFulcrums,b.sliderValues,b.mechanics,b.body,b.showAttacker,b.anatomyLayers,b.focusedMuscle,b.escapeProgress),m.update(b.mechanics,A.metricMode,A.chokeSafetyNote),w.sync(A,b)},M=b=>{n.setScenario(b);const A=n.getScenario();f.setActiveScenario(A.id),f.setShowAttacker(n.getState().showAttacker),f.setActiveCamera("iso"),w.renderScenario(A,n.getState()),r.sandboxSliders={...n.getState().sliderValues},r.sandboxBody={...n.getState().body},r.sandboxManualOffsets={...n.getState().manualJointOffsets},r.sandboxDirtySliders=!1,r.mode==="sandbox"&&(o.moveCamera(A.cameras.iso),r.dirty3D=!0,r.dirtyUI=!0)};w=new Ux(a.controlPanelHost,{onSliderChange:(b,A)=>{r.sandboxSliders[b]=A,r.sandboxDirtySliders=!0,r.dirty3D=!0,r.dirtyUI=!0},onToggleFulcrum:b=>{r.sandboxDirtySliders&&(n.applyLiveMutationSilent({sliderValues:r.sandboxSliders,body:r.sandboxBody,manualJointOffsets:r.sandboxManualOffsets}),r.sandboxDirtySliders=!1),n.toggleFulcrum(b)},onSealFulcrums:()=>n.sealAllFulcrums(),onPlayEscape:()=>n.playEscapeDemo(),onSelectGrip:b=>n.setGrip(b),onAttackerKg:b=>{r.sandboxBody.attackerKg=b,r.sandboxDirtySliders=!0,r.dirty3D=!0,r.dirtyUI=!0},onDefenderKg:b=>{r.sandboxBody.defenderKg=b,r.sandboxDirtySliders=!0,r.dirty3D=!0,r.dirtyUI=!0},onFlexibility:b=>n.setFlexibility(b),onResetPose:()=>n.resetPose(),onTransitionScenario:b=>M(b),onSelectAdvPart:b=>n.setAdvancedPart(b),onAdvJointChange:(b,A)=>{r.sandboxManualOffsets[b]=n.computeManualOffsetDelta(b,A),r.sandboxDirtySliders=!0,r.dirty3D=!0,r.dirtyUI=!0},onResetAdvJoints:()=>n.resetManualJointOffsets(),onToggleAnatomyLayer:b=>n.toggleAnatomyLayer(b),onFocusMuscle:b=>{n.focusMuscle(b),b&&r.mode==="sandbox"&&o.focusMuscle(b)}}),f=new qx(a.topStripHost,wo,s.id,n.getState().showAttacker,{onSelectScenario:M,onToggleAttacker:()=>n.toggleShowAttacker(),onSelectCamera:b=>{const A=n.getScenario();if(b==="closeup"){o.focusScenarioTarget(A);return}const v=b==="reset"?A.cameras.iso:A.cameras[b];o.moveCamera(v)}}),w.renderScenario(s,n.getState()),n.subscribe(()=>{r.mode==="sandbox"&&R()}),o.setFrameDriver(b=>{if(r.mode==="tactical"){let A=r.dirty3D,v=r.dirtyUI;if(r.pendingSeekSec!==null&&(t.seekToSilent(r.pendingSeekSec),r.pendingSeekSec=null,A=!0,v=!0),t.isPlayingNow()&&t.tickExternal(b)&&(A=!0,v=!0),A&&(r.dirty3D=!1,g()),v){const S=t.getEntry(),C=t.getState();d.sync(C);const O=`${S.id}|${C.activeBranchId??""}|${C.waitingForDecision}|${C.branchCompleted}`;if(O!==p){p=O,r.dirtyUI=!1,r.lastUISyncMs=b;const N=ps(S,r.userProfile,r.opponentProfile,r.matchEnv);u.render(S,N,C)}else if(b-r.lastUISyncMs>=48){r.dirtyUI=!1,r.lastUISyncMs=b;const N=ps(S,r.userProfile,r.opponentProfile,r.matchEnv);u.syncMetricsInPlace(S,N,C)}}return}if(r.dirty3D){r.dirty3D=!1;const A=n.getScenario(),v=r.sandboxDirtySliders?n.applyLiveMutationSilent({sliderValues:r.sandboxSliders,body:r.sandboxBody,manualJointOffsets:r.sandboxManualOffsets}):n.getState();r.sandboxDirtySliders=!1,a.legendAttackerItem.style.display=v.showAttacker?"inline-flex":"none",o.updateSceneState(A,v.dualPose,v.enabledFulcrums,v.sliderValues,v.mechanics,v.body,v.showAttacker,v.anatomyLayers,v.focusedMuscle,v.escapeProgress)}if(r.dirtyUI&&b-r.lastUISyncMs>=32){r.dirtyUI=!1,r.lastUISyncMs=b;const A=n.getScenario(),v=n.getState();m.update(v.mechanics,A.metricMode,A.chokeSafetyNote),w.syncReadoutsOnly(A,v)}}),a.centerToolbarHost.querySelector("[data-open-drawer]")?.addEventListener("click",()=>{a.setMobileDrawerOpen(!0)}),a.centerToolbarHost.querySelectorAll("[data-mode]").forEach(b=>{b.addEventListener("click",()=>{const A=b.dataset.mode;if(A!==r.mode)if(r.mode=A,a.setMode(A),c(),A==="tactical")p="",r.dirty3D=!0,r.dirtyUI=!0,o.moveCamera(t.getEntry().defaultCamera);else{t.pause();const v=n.getScenario();o.moveCamera(v.cameras.iso),R()}})}),a.centerToolbarHost.querySelectorAll("[data-cam]").forEach(b=>{b.addEventListener("click",()=>{const A=b.dataset.cam;if(r.mode==="tactical"){const v=t.getEntry().defaultCamera;A==="iso"?o.moveCamera(v):A==="side"?o.moveCamera({position:{x:-2.85,y:Math.max(.85,v.target.y+.35),z:v.target.z},target:v.target}):o.moveCamera({position:{x:v.target.x,y:2.95,z:v.target.z+.35},target:v.target})}else{const v=n.getScenario();o.moveCamera(v.cameras[A])}})}),a.centerToolbarHost.querySelector("[data-recenter]")?.addEventListener("click",()=>{o.recenterOnMannequins()}),a.setMode("tactical"),c(),g();const P=t.getState();d.sync(P);const L=ps(e,r.userProfile,r.opponentProfile,r.matchEnv);u.render(e,L,P),p=`${e.id}|${P.activeBranchId??""}|${P.waitingForDecision}|${P.branchCompleted}`}Yx();
