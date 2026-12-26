var wh=Object.defineProperty;var Eh=(i,e,t)=>e in i?wh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var $=(i,e,t)=>Eh(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();function Ln(i,e,t){return Math.max(e,Math.min(t,i))}function ie(i,e,t){return i+(e-i)*t}function Rh(i){return Math.abs(i)<=14?"朝天（正中）":i<-14?"朝内偏（旋前）":"朝外偏（旋后）"}function oe(i){const e={pelvisTilt:0,pelvisTurn:0,pelvisSide:0,spineFlex:0,spineTurn:0,neckFlex:0,neckTurn:0,shoulderFlexR:0,shoulderAbductR:0,shoulderTwistR:0,elbowFlexR:12,forearmTwistR:0,wristFlexR:0,shoulderFlexL:0,shoulderAbductL:0,shoulderTwistL:0,elbowFlexL:12,forearmTwistL:0,wristFlexL:0,hipFlexR:0,hipAbductR:0,hipTwistR:0,kneeFlexR:0,tibiaTwistR:0,ankleFlexR:0,hipFlexL:0,hipAbductL:0,hipTwistL:0,kneeFlexL:0,tibiaTwistL:0,ankleFlexL:0};return i?{...e,...i}:e}function Th(i,e){const t=Ln(i.straighten??74,0,100),n=Ln(i.thumbDeg??0,-90,90),s=Ln(i.bendResist??20,0,100),r=Ln(i.hipPush??68,0,100),a=Ln(i.tightness??82,0,100),o=e.has("hip_wedge"),l=e.has("leg_chest"),c=ie(88,-10,t/100),h=Ln(1-(t-15)/80,.06,1),u=s/100*34*h,d=Ln(c+u,-12,118),p=o?r/100*14:-14,g=l?ie(6,0,a/100):ie(18,8,a/100),_=n/90*(o&&l?4:18);return oe({pelvisTilt:0,pelvisSide:_,spineFlex:g,neckFlex:12,shoulderFlexR:Ln(92+p*.5,76,106),shoulderAbductR:-8,shoulderTwistR:n/90*10,elbowFlexR:d,forearmTwistR:n,wristFlexR:t>50?ie(0,-14,(t-50)/50):0,shoulderFlexL:32,shoulderAbductL:26,shoulderTwistL:-18,elbowFlexL:82,forearmTwistL:-25,hipFlexR:54,hipAbductR:-14,hipTwistR:-8,kneeFlexR:78,ankleFlexR:8,hipFlexL:58,hipAbductL:16,hipTwistL:8,kneeFlexL:84,ankleFlexL:8})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ao="172",Ii={ROTATE:0,DOLLY:1,PAN:2},On={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ah=0,Io=1,Lh=2,mc=1,gc=2,Sn=3,Wn=0,Vt=1,on=2,Bn=0,ki=1,ko=2,No=3,Uo=4,Ch=5,ii=100,Ph=101,Fh=102,Dh=103,Ih=104,kh=200,Nh=201,Uh=202,zh=203,ua=204,da=205,Oh=206,Bh=207,Hh=208,Gh=209,Vh=210,Wh=211,Xh=212,Yh=213,$h=214,pa=0,fa=1,ma=2,Bi=3,ga=4,_a=5,xa=6,va=7,_c=0,qh=1,Kh=2,Hn=0,jh=1,Zh=2,Jh=3,xc=4,Qh=5,eu=6,tu=7,vc=300,Hi=301,Gi=302,ya=303,ba=304,fr=306,Ma=1e3,ri=1001,Sa=1002,cn=1003,nu=1004,ys=1005,fn=1006,Mr=1007,ai=1008,An=1009,yc=1010,bc=1011,ds=1012,oo=1013,oi=1014,wn=1015,fs=1016,lo=1017,co=1018,Vi=1020,Mc=35902,Sc=1021,wc=1022,ln=1023,Ec=1024,Rc=1025,Ni=1026,Wi=1027,Tc=1028,ho=1029,Ac=1030,uo=1031,po=1033,er=33776,tr=33777,nr=33778,ir=33779,wa=35840,Ea=35841,Ra=35842,Ta=35843,Aa=36196,La=37492,Ca=37496,Pa=37808,Fa=37809,Da=37810,Ia=37811,ka=37812,Na=37813,Ua=37814,za=37815,Oa=37816,Ba=37817,Ha=37818,Ga=37819,Va=37820,Wa=37821,sr=36492,Xa=36494,Ya=36495,Lc=36283,$a=36284,qa=36285,Ka=36286,iu=3200,su=3201,Cc=0,ru=1,zn="",Nt="srgb",Xi="srgb-linear",or="linear",lt="srgb",pi=7680,zo=519,au=512,ou=513,lu=514,Pc=515,cu=516,hu=517,uu=518,du=519,ja=35044,Oo="300 es",En=2e3,lr=2001;class hi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cs=Math.PI/180,Za=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[i&255]+Pt[i>>8&255]+Pt[i>>16&255]+Pt[i>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function Sr(i,e,t){return(1-t)*i+t*e}function pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const fu={DEG2RAD:cs};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,s,r,a,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],E=s[4],M=s[7],F=s[2],L=s[5],A=s[8];return r[0]=a*_+o*w+l*F,r[3]=a*m+o*E+l*L,r[6]=a*f+o*M+l*A,r[1]=c*_+h*w+u*F,r[4]=c*m+h*E+u*L,r[7]=c*f+h*M+u*A,r[2]=d*_+p*w+g*F,r[5]=d*m+p*E+g*L,r[8]=d*f+p*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wr.makeScale(e,t)),this}rotate(e){return this.premultiply(wr.makeRotation(-e)),this}translate(e,t){return this.premultiply(wr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wr=new Ge;function Fc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mu(){const i=cr("canvas");return i.style.display="block",i}const Bo={};function Pi(i){i in Bo||(Bo[i]=!0,console.warn(i))}function gu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _u(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function xu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ho=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Go=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vu(){const i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=Tn(s.r),s.g=Tn(s.g),s.b=Tn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?or:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:e,whitePoint:n,transfer:or,toXYZ:Ho,fromXYZ:Go,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:Ho,fromXYZ:Go,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}const it=vu();function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let fi;class yu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{fi===void 0&&(fi=cr("canvas")),fi.width=e.width,fi.height=e.height;const n=fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Tn(t[n]/255)*255):t[n]=Tn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bu=0;class Dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Gn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Er(s[a].image)):r.push(Er(s[a]))}else r=Er(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Er(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mu=0;class Ut extends hi{constructor(e=Ut.DEFAULT_IMAGE,t=Ut.DEFAULT_MAPPING,n=ri,s=ri,r=fn,a=ai,o=ln,l=An,c=Ut.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Gn(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ut.DEFAULT_IMAGE=null;Ut.DEFAULT_MAPPING=vc;Ut.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(p+1)/2,F=(f+1)/2,L=(h+d)/4,A=(u+_)/4,R=(g+m)/4;return E>M&&E>F?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=L/n,r=A/n):M>F?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=R/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=A/r,s=R/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Su extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ut(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Dc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends Su{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ic extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wu extends Ut{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*_,w=f>=0?1:-1,E=1-f*f;if(E>Number.EPSILON){const F=Math.sqrt(E),L=Math.atan2(F,f*w);m=Math.sin(m*L)/F,o=Math.sin(o*L)/F}const M=o*w;if(l=l*m+d*M,c=c*m+p*M,h=h*m+g*M,u=u*m+_*M,m===1-o){const F=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=F,c*=F,h*=F,u*=F}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class x{constructor(e=0,t=0,n=0){x.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rr.copy(this).projectOnVector(e),this.sub(Rr)}reflect(e){return this.sub(Rr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Rr=new x,Vo=new zt;class ms{constructor(e=new x(1/0,1/0,1/0),t=new x(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,sn):sn.fromBufferAttribute(r,a),sn.applyMatrix4(e.matrixWorld),this.expandByPoint(sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sn),sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),Ms.subVectors(this.max,Ji),mi.subVectors(e.a,Ji),gi.subVectors(e.b,Ji),_i.subVectors(e.c,Ji),Cn.subVectors(gi,mi),Pn.subVectors(_i,gi),Kn.subVectors(mi,_i);let t=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Kn.z,Kn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Kn.z,0,-Kn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Kn.y,Kn.x,0];return!Tr(t,mi,gi,_i,Ms)||(t=[1,0,0,0,1,0,0,0,1],!Tr(t,mi,gi,_i,Ms))?!1:(Ss.crossVectors(Cn,Pn),t=[Ss.x,Ss.y,Ss.z],Tr(t,mi,gi,_i,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _n=[new x,new x,new x,new x,new x,new x,new x,new x],sn=new x,bs=new ms,mi=new x,gi=new x,_i=new x,Cn=new x,Pn=new x,Kn=new x,Ji=new x,Ms=new x,Ss=new x,jn=new x;function Tr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);const o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),l=e.dot(jn),c=t.dot(jn),h=n.dot(jn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Eu=new ms,Qi=new x,Ar=new x;class mr{constructor(e=new x,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Eu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ar.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(Ar)),this.expandByPoint(Qi.copy(e.center).sub(Ar))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xn=new x,Lr=new x,ws=new x,Fn=new x,Cr=new x,Es=new x,Pr=new x;class gr{constructor(e=new x,t=new x(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lr.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Fn.copy(this.origin).sub(Lr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ws),o=Fn.dot(this.direction),l=-Fn.dot(ws),c=Fn.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lr).addScaledVector(ws,d),p}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,n,s,r){Cr.subVectors(t,e),Es.subVectors(n,e),Pr.crossVectors(Cr,Es);let a=this.direction.dot(Pr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,e);const l=o*this.direction.dot(Es.crossVectors(Fn,Es));if(l<0)return null;const c=o*this.direction.dot(Cr.cross(Fn));if(c<0||l+c>a)return null;const h=-o*Fn.dot(Pr);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ut{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m){ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/xi.setFromMatrixColumn(e,0).length(),r=1/xi.setFromMatrixColumn(e,1).length(),a=1/xi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ru,e,Tu)}lookAt(e,t,n){const s=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Dn.crossVectors(n,Xt),Dn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Dn.crossVectors(n,Xt)),Dn.normalize(),Rs.crossVectors(Xt,Dn),s[0]=Dn.x,s[4]=Rs.x,s[8]=Xt.x,s[1]=Dn.y,s[5]=Rs.y,s[9]=Xt.y,s[2]=Dn.z,s[6]=Rs.z,s[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],E=n[7],M=n[11],F=n[15],L=s[0],A=s[4],R=s[8],y=s[12],v=s[1],C=s[5],z=s[9],U=s[13],W=s[2],q=s[6],D=s[10],B=s[14],G=s[3],te=s[7],he=s[11],Se=s[15];return r[0]=a*L+o*v+l*W+c*G,r[4]=a*A+o*C+l*q+c*te,r[8]=a*R+o*z+l*D+c*he,r[12]=a*y+o*U+l*B+c*Se,r[1]=h*L+u*v+d*W+p*G,r[5]=h*A+u*C+d*q+p*te,r[9]=h*R+u*z+d*D+p*he,r[13]=h*y+u*U+d*B+p*Se,r[2]=g*L+_*v+m*W+f*G,r[6]=g*A+_*C+m*q+f*te,r[10]=g*R+_*z+m*D+f*he,r[14]=g*y+_*U+m*B+f*Se,r[3]=w*L+E*v+M*W+F*G,r[7]=w*A+E*C+M*q+F*te,r[11]=w*R+E*z+M*D+F*he,r[15]=w*y+E*U+M*B+F*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+_*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],w=u*m*c-_*d*c+_*l*p-o*m*p-u*l*f+o*d*f,E=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,M=h*_*c-g*u*c+g*o*p-a*_*p-h*o*f+a*u*f,F=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,L=t*w+n*E+s*M+r*F;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/L;return e[0]=w*A,e[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*A,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*f+n*l*f)*A,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*A,e[4]=E*A,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*A,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*A,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*A,e[8]=M*A,e[9]=(g*u*r-h*_*r-g*n*p+t*_*p+h*n*f-t*u*f)*A,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*f+t*o*f)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*A,e[12]=F*A,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*A,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,_=a*h,m=a*u,f=o*u,w=l*c,E=l*h,M=l*u,F=n.x,L=n.y,A=n.z;return s[0]=(1-(_+f))*F,s[1]=(p+M)*F,s[2]=(g-E)*F,s[3]=0,s[4]=(p-M)*L,s[5]=(1-(d+f))*L,s[6]=(m+w)*L,s[7]=0,s[8]=(g+E)*A,s[9]=(m-w)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=xi.set(s[0],s[1],s[2]).length();const a=xi.set(s[4],s[5],s[6]).length(),o=xi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],rn.copy(this);const c=1/r,h=1/a,u=1/o;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=u,rn.elements[9]*=u,rn.elements[10]*=u,t.setFromRotationMatrix(rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=En){const l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s);let p,g;if(o===En)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===lr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=En){const l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h;let g,_;if(o===En)g=(a+r)*u,_=-2*u;else if(o===lr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const xi=new x,rn=new ut,Ru=new x(0,0,0),Tu=new x(1,1,1),Dn=new x,Rs=new x,Xt=new x,Wo=new ut,Xo=new zt;class un{constructor(e=0,t=0,n=0,s=un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xo.setFromEuler(this),this.setFromQuaternion(Xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}un.DEFAULT_ORDER="XYZ";class fo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Au=0;const Yo=new x,vi=new zt,vn=new ut,Ts=new x,es=new x,Lu=new x,Cu=new zt,$o=new x(1,0,0),qo=new x(0,1,0),Ko=new x(0,0,1),jo={type:"added"},Pu={type:"removed"},yi={type:"childadded",child:null},Fr={type:"childremoved",child:null};class xt extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new x,t=new un,n=new zt,s=new x(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ge}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.multiply(vi),this}rotateOnWorldAxis(e,t){return vi.setFromAxisAngle(e,t),this.quaternion.premultiply(vi),this}rotateX(e){return this.rotateOnAxis($o,e)}rotateY(e){return this.rotateOnAxis(qo,e)}rotateZ(e){return this.rotateOnAxis(Ko,e)}translateOnAxis(e,t){return Yo.copy(e).applyQuaternion(this.quaternion),this.position.add(Yo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($o,e)}translateY(e){return this.translateOnAxis(qo,e)}translateZ(e){return this.translateOnAxis(Ko,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(es,Ts,this.up):vn.lookAt(Ts,es,this.up),this.quaternion.setFromRotationMatrix(vn),s&&(vn.extractRotation(s.matrixWorld),vi.setFromRotationMatrix(vn),this.quaternion.premultiply(vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jo),yi.child=e,this.dispatchEvent(yi),yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jo),yi.child=e,this.dispatchEvent(yi),yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,Lu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,Cu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}xt.DEFAULT_UP=new x(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new x,yn=new x,Dr=new x,bn=new x,bi=new x,Mi=new x,Zo=new x,Ir=new x,kr=new x,Nr=new x,Ur=new _t,zr=new _t,Or=new _t;class qt{constructor(e=new x,t=new x,n=new x){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),an.subVectors(e,t),s.cross(an);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){an.subVectors(s,t),yn.subVectors(n,t),Dr.subVectors(e,t);const a=an.dot(an),o=an.dot(yn),l=an.dot(Dr),c=yn.dot(yn),h=yn.dot(Dr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bn)===null?!1:bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bn.x),l.addScaledVector(a,bn.y),l.addScaledVector(o,bn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ur.setScalar(0),zr.setScalar(0),Or.setScalar(0),Ur.fromBufferAttribute(e,t),zr.fromBufferAttribute(e,n),Or.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ur,r.x),a.addScaledVector(zr,r.y),a.addScaledVector(Or,r.z),a}static isFrontFacing(e,t,n,s){return an.subVectors(n,t),yn.subVectors(e,t),an.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),an.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return qt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;bi.subVectors(s,n),Mi.subVectors(r,n),Ir.subVectors(e,n);const l=bi.dot(Ir),c=Mi.dot(Ir);if(l<=0&&c<=0)return t.copy(n);kr.subVectors(e,s);const h=bi.dot(kr),u=Mi.dot(kr);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(bi,a);Nr.subVectors(e,r);const p=bi.dot(Nr),g=Mi.dot(Nr);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Mi,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Zo.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Zo,o);const f=1/(m+_+d);return a=_*f,o=d*f,t.copy(n).addScaledVector(bi,a).addScaledVector(Mi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},As={h:0,s:0,l:0};function Br(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=pu(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Br(a,r,e+1/3),this.g=Br(a,r,e),this.b=Br(a,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=kc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return it.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Ye(Ft.r*255,0,255))*65536+Math.round(Ye(Ft.g*255,0,255))*256+Math.round(Ye(Ft.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Nt){it.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,s=Ft.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(As);const n=Sr(In.h,As.h,t),s=Sr(In.s,As.s,t),r=Sr(In.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Be;Be.NAMES=kc;let Fu=0;class ui extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=Gn(),this.name="",this.type="Material",this.blending=ki,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=da,this.blendEquation=ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==da&&(n.blendDst=this.blendDst),this.blendEquation!==ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class zi extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=_c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new x,Ls=new le;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ja,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ls.fromBufferAttribute(this,t),Ls.applyMatrix3(e),this.setXY(t,Ls.x,Ls.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ja&&(e.usage=this.usage),e}}class Nc extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Uc extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ft extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Du=0;const Jt=new ut,Hr=new xt,Si=new x,Yt=new ms,ts=new ms,Rt=new x;class Ot extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?Uc:Nc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Hr.lookAt(e),Hr.updateMatrix(),this.applyMatrix4(Hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new x(-1/0,-1/0,-1/0),new x(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Yt.setFromBufferAttribute(r),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new x,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(Yt.min,ts.min),Yt.expandByPoint(Rt),Rt.addVectors(Yt.max,ts.max),Yt.expandByPoint(Rt)):(Yt.expandByPoint(ts.min),Yt.expandByPoint(ts.max))}Yt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Rt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Rt.fromBufferAttribute(o,c),l&&(Si.fromBufferAttribute(e,c),Rt.add(Si)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new x,l[R]=new x;const c=new x,h=new x,u=new x,d=new le,p=new le,g=new le,_=new x,m=new x;function f(R,y,v){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[R].add(_),o[y].add(_),o[v].add(_),l[R].add(m),l[y].add(m),l[v].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let R=0,y=w.length;R<y;++R){const v=w[R],C=v.start,z=v.count;for(let U=C,W=C+z;U<W;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const E=new x,M=new x,F=new x,L=new x;function A(R){F.fromBufferAttribute(s,R),L.copy(F);const y=o[R];E.copy(y),E.sub(F.multiplyScalar(F.dot(y))).normalize(),M.crossVectors(L,y);const C=M.dot(l[R])<0?-1:1;a.setXYZW(R,E.x,E.y,E.z,C)}for(let R=0,y=w.length;R<y;++R){const v=w[R],C=v.start,z=v.count;for(let U=C,W=C+z;U<W;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new x,r=new x,a=new x,o=new x,l=new x,c=new x,h=new x,u=new x;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new hn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jo=new ut,Zn=new gr,Cs=new mr,Qo=new x,Ps=new x,Fs=new x,Ds=new x,Gr=new x,Is=new x,el=new x,ks=new x;class Ue extends xt{constructor(e=new Ot,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Is.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Gr.fromBufferAttribute(u,e),a?Is.addScaledVector(Gr,h):Is.addScaledVector(Gr.sub(t),h))}t.add(Is)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cs.copy(n.boundingSphere),Cs.applyMatrix4(r),Zn.copy(e.ray).recast(e.near),!(Cs.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(Cs,Qo)===null||Zn.origin.distanceToSquared(Qo)>(e.far-e.near)**2))&&(Jo.copy(r).invert(),Zn.copy(e.ray).applyMatrix4(Jo),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,F=E;M<F;M+=3){const L=o.getX(M),A=o.getX(M+1),R=o.getX(M+2);s=Ns(this,f,e,n,c,h,u,L,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=Ns(this,a,e,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,F=E;M<F;M+=3){const L=M,A=M+1,R=M+2;s=Ns(this,f,e,n,c,h,u,L,A,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const w=m,E=m+1,M=m+2;s=Ns(this,a,e,n,c,h,u,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Iu(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wn,o),l===null)return null;ks.copy(o),ks.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ks);return c<t.near||c>t.far?null:{distance:c,point:ks.clone(),object:i}}function Ns(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ps),i.getVertexPosition(l,Fs),i.getVertexPosition(c,Ds);const h=Iu(i,e,t,n,Ps,Fs,Ds,el);if(h){const u=new x;qt.getBarycoord(el,Ps,Fs,Ds,u),s&&(h.uv=qt.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=qt.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=qt.getInterpolatedAttribute(a,o,l,c,u,new x),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new x,materialIndex:0};qt.getNormal(Ps,Fs,Ds,d.normal),h.face=d,h.barycoord=u}return h}class Kt extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(_,m,f,w,E,M,F,L,A,R,y){const v=M/A,C=F/R,z=M/2,U=F/2,W=L/2,q=A+1,D=R+1;let B=0,G=0;const te=new x;for(let he=0;he<D;he++){const Se=he*C-U;for(let Ae=0;Ae<q;Ae++){const Pe=Ae*v-z;te[_]=Pe*w,te[m]=Se*E,te[f]=W,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[f]=L>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ae/A),u.push(1-he/R),B+=1}}for(let he=0;he<R;he++)for(let Se=0;Se<A;Se++){const Ae=d+Se+q*he,Pe=d+Se+q*(he+1),X=d+(Se+1)+q*(he+1),Q=d+(Se+1)+q*he;l.push(Ae,Pe,Q),l.push(Pe,X,Q),G+=6}o.addGroup(p,G,y),p+=G,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function kt(i){const e={};for(let t=0;t<i.length;t++){const n=Yi(i[t]);for(const s in n)e[s]=n[s]}return e}function ku(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Nu={clone:Yi,merge:kt};var Uu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uu,this.fragmentShader=zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=ku(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Oc extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=En}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const kn=new x,tl=new le,nl=new le;class en extends Oc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kn.x,kn.y).multiplyScalar(-e/kn.z),kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kn.x,kn.y).multiplyScalar(-e/kn.z)}getViewSize(e,t){return this.getViewBounds(e,tl,nl),t.subVectors(nl,tl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const wi=-90,Ei=1;class Ou extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(wi,Ei,e,t);s.layers=this.layers,this.add(s);const r=new en(wi,Ei,e,t);r.layers=this.layers,this.add(r);const a=new en(wi,Ei,e,t);a.layers=this.layers,this.add(a);const o=new en(wi,Ei,e,t);o.layers=this.layers,this.add(o);const l=new en(wi,Ei,e,t);l.layers=this.layers,this.add(l);const c=new en(wi,Ei,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bc extends Ut{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bu extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:Bn});r.uniforms.tEquirect.value=t;const a=new Ue(s,r),o=t.minFilter;return t.minFilter===ai&&(t.minFilter=fn),new Ou(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class mo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new mo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hu extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Gu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ja,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const It=new x;class hr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),s=ct(s,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new hr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hc extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ri;const ns=new x,Ti=new x,Ai=new x,Li=new le,is=new le,Gc=new ut,Us=new x,ss=new x,zs=new x,il=new le,Vr=new le,sl=new le;class Vu extends xt{constructor(e=new Hc){if(super(),this.isSprite=!0,this.type="Sprite",Ri===void 0){Ri=new Ot;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gu(t,5);Ri.setIndex([0,1,2,0,2,3]),Ri.setAttribute("position",new hr(n,3,0,!1)),Ri.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=Ri,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ti.setFromMatrixScale(this.matrixWorld),Gc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ai.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-Ai.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Os(Us.set(-.5,-.5,0),Ai,a,Ti,s,r),Os(ss.set(.5,-.5,0),Ai,a,Ti,s,r),Os(zs.set(.5,.5,0),Ai,a,Ti,s,r),il.set(0,0),Vr.set(1,0),sl.set(1,1);let o=e.ray.intersectTriangle(Us,ss,zs,!1,ns);if(o===null&&(Os(ss.set(-.5,.5,0),Ai,a,Ti,s,r),Vr.set(0,1),o=e.ray.intersectTriangle(Us,zs,ss,!1,ns),o===null))return;const l=e.ray.origin.distanceTo(ns);l<e.near||l>e.far||t.push({distance:l,point:ns.clone(),uv:qt.getInterpolation(ns,Us,ss,zs,il,Vr,sl,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Os(i,e,t,n,s,r){Li.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(is.x=r*Li.x-s*Li.y,is.y=s*Li.x+r*Li.y):is.copy(Li),i.copy(e),i.x+=is.x,i.y+=is.y,i.applyMatrix4(Gc)}const Wr=new x,Wu=new x,Xu=new Ge;class Un{constructor(e=new x(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wr.subVectors(n,t).cross(Wu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Wr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Xu.getNormalMatrix(e),s=this.coplanarPoint(Wr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Jn=new mr,Bs=new x;class go{constructor(e=new Un,t=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],w=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,d-c,m-p,M-f).normalize(),n[1].setComponents(l+r,d+c,m+p,M+f).normalize(),n[2].setComponents(l+a,d+h,m+g,M+w).normalize(),n[3].setComponents(l-a,d-h,m-g,M-w).normalize(),n[4].setComponents(l-o,d-u,m-_,M-E).normalize(),t===En)n[5].setComponents(l+o,d+u,m+_,M+E).normalize();else if(t===lr)n[5].setComponents(o,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){return Jn.center.set(0,0,0),Jn.radius=.7071067811865476,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Bs.x=s.normal.x>0?e.max.x:e.min.x,Bs.y=s.normal.y>0?e.max.y:e.min.y,Bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _o extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ur=new x,dr=new x,rl=new ut,rs=new gr,Hs=new mr,Xr=new x,al=new x;class Yu extends xt{constructor(e=new Ot,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ur.fromBufferAttribute(t,s-1),dr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ur.distanceTo(dr);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(s),Hs.radius+=r,e.ray.intersectsSphere(Hs)===!1)return;rl.copy(s).invert(),rs.copy(e.ray).applyMatrix4(rl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=h.getX(_),w=h.getX(_+1),E=Gs(this,e,rs,l,f,w);E&&t.push(E)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(p),f=Gs(this,e,rs,l,_,m);f&&t.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=c){const f=Gs(this,e,rs,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=Gs(this,e,rs,l,g-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gs(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(ur.fromBufferAttribute(a,s),dr.fromBufferAttribute(a,r),t.distanceSqToSegment(ur,dr,Xr,al)>n)return;Xr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Xr);if(!(l<e.near||l>e.far))return{distance:l,point:al.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const ol=new x,ll=new x;class Vc extends Yu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ol.fromBufferAttribute(t,s),ll.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ol.distanceTo(ll);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $e extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class xo extends Ut{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wc extends Ut{constructor(e,t,n,s,r,a,o,l,c,h=Ni){if(h!==Ni&&h!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=oi),n===void 0&&h===Wi&&(n=Vi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new x);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new x,s=[],r=[],a=[],o=new x,l=new ut;for(let p=0;p<=e;p++){const g=p/e;s[p]=this.getTangentAt(g,new x)}r[0]=new x,a[0]=new x;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ye(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vo extends mn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $u extends vo{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function yo(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Vs=new x,Yr=new yo,$r=new yo,qr=new yo;class qu extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new x){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vs.subVectors(s[0],s[1]).add(s[0]),c=Vs);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Yr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),$r.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),qr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Yr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),$r.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),qr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Yr.calc(l),$r.calc(l),qr.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new x().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cl(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Ku(i,e){const t=1-i;return t*t*e}function ju(i,e){return 2*(1-i)*i*e}function Zu(i,e){return i*i*e}function hs(i,e,t,n){return Ku(i,e)+ju(i,t)+Zu(i,n)}function Ju(i,e){const t=1-i;return t*t*t*e}function Qu(i,e){const t=1-i;return 3*t*t*i*e}function ed(i,e){return 3*(1-i)*i*i*e}function td(i,e){return i*i*i*e}function us(i,e,t,n,s){return Ju(i,e)+Qu(i,t)+ed(i,n)+td(i,s)}class Xc extends mn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(e,s.x,r.x,a.x,o.x),us(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nd extends mn{constructor(e=new x,t=new x,n=new x,s=new x){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new x){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(us(e,s.x,r.x,a.x,o.x),us(e,s.y,r.y,a.y,o.y),us(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yc extends mn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class id extends mn{constructor(e=new x,t=new x){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new x){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new x){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $c extends mn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(e,s.x,r.x,a.x),hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends mn{constructor(e=new x,t=new x,n=new x){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new x){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(hs(e,s.x,r.x,a.x),hs(e,s.y,r.y,a.y),hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qc extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cl(o,l.x,c.x,h.x,u.x),cl(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var hl=Object.freeze({__proto__:null,ArcCurve:$u,CatmullRomCurve3:qu,CubicBezierCurve:Xc,CubicBezierCurve3:nd,EllipseCurve:vo,LineCurve:Yc,LineCurve3:id,QuadraticBezierCurve:$c,QuadraticBezierCurve3:sd,SplineCurve:qc});class rd extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new hl[s.type]().fromJSON(s))}return this}}class ad extends rd{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Yc(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new $c(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new Xc(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new qc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new vo(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class _r extends Ot{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ye(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new x,d=new le,p=new x,g=new x,_=new x;let m=0,f=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let w=0;w<=t;w++){const E=n+w*h*s,M=Math.sin(E),F=Math.cos(E);for(let L=0;L<=e.length-1;L++){u.x=e[L].x*M,u.y=e[L].y,u.z=e[L].x*F,a.push(u.x,u.y,u.z),d.x=w/t,d.y=L/(e.length-1),o.push(d.x,d.y);const A=l[3*L+0]*M,R=l[3*L+1],y=l[3*L+0]*F;c.push(A,R,y)}}for(let w=0;w<t;w++)for(let E=0;E<e.length-1;E++){const M=E+w*e.length,F=M,L=M+e.length,A=M+e.length+1,R=M+1;r.push(F,L,R),r.push(A,R,L)}this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.points,e.segments,e.phiStart,e.phiLength)}}class Qt extends _r{constructor(e=1,t=1,n=4,s=8){const r=new ad;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Qt(e.radius,e.length,e.capSegments,e.radialSegments)}}class bo extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new x,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ci extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function w(){const M=new x,F=new x;let L=0;const A=(t-e)/n;for(let R=0;R<=r;R++){const y=[],v=R/r,C=v*(t-e)+e;for(let z=0;z<=s;z++){const U=z/s,W=U*l+o,q=Math.sin(W),D=Math.cos(W);F.x=C*q,F.y=-v*n+m,F.z=C*D,u.push(F.x,F.y,F.z),M.set(q,A,D).normalize(),d.push(M.x,M.y,M.z),p.push(U,1-v),y.push(g++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const v=_[y][R],C=_[y+1][R],z=_[y+1][R+1],U=_[y][R+1];(e>0||y!==0)&&(h.push(v,C,U),L+=3),(t>0||y!==r-1)&&(h.push(C,z,U),L+=3)}c.addGroup(f,L,0),f+=L}function E(M){const F=g,L=new le,A=new x;let R=0;const y=M===!0?e:t,v=M===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const C=g;for(let z=0;z<=s;z++){const W=z/s*l+o,q=Math.cos(W),D=Math.sin(W);A.x=y*D,A.y=m*v,A.z=y*q,u.push(A.x,A.y,A.z),d.push(0,v,0),L.x=q*.5+.5,L.y=D*.5*v+.5,p.push(L.x,L.y),g++}for(let z=0;z<s;z++){const U=F+z,W=C+z;M===!0?h.push(W,W+1,U):h.push(W+1,W,U),R+=3}c.addGroup(f,R,M===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Mo extends ci{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Mo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Ws=new x,Xs=new x,Kr=new x,Ys=new qt;class od extends Ot{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(cs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:m,c:f}=Ys;if(_.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Ys.getNormal(Kr),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let w=0;w<3;w++){const E=(w+1)%3,M=u[w],F=u[E],L=Ys[h[w]],A=Ys[h[E]],R=`${M}_${F}`,y=`${F}_${M}`;y in d&&d[y]?(Kr.dot(d[y].normal)<=r&&(p.push(L.x,L.y,L.z),p.push(A.x,A.y,A.z)),d[y]=null):R in d||(d[R]={index0:c[w],index1:c[E],normal:Kr.clone()})}}for(const g in d)if(d[g]){const{index0:_,index1:m}=d[g];Ws.fromBufferAttribute(o,_),Xs.fromBufferAttribute(o,m),p.push(Ws.x,Ws.y,Ws.z),p.push(Xs.x,Xs.y,Xs.z)}this.setAttribute("position",new ft(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Vn extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const w=f*d-a;for(let E=0;E<c;E++){const M=E*u-r;g.push(M,-w,0),_.push(0,0,1),m.push(E/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){const E=w+c*f,M=w+c*(f+1),F=w+1+c*(f+1),L=w+1+c*f;p.push(E,M,L),p.push(M,F,L)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oi extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new x,d=new x,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const w=[],E=f/n;let M=0;f===0&&a===0?M=.5/t:f===n&&l===Math.PI&&(M=-.5/t);for(let F=0;F<=t;F++){const L=F/t;u.x=-e*Math.cos(s+L*r)*Math.sin(a+E*o),u.y=e*Math.cos(a+E*o),u.z=e*Math.sin(s+L*r)*Math.sin(a+E*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(L+M,1-E),w.push(c++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){const E=h[f][w+1],M=h[f][w],F=h[f+1][w],L=h[f+1][w+1];(f!==0||a>0)&&p.push(E,M,L),(f!==n-1||l<Math.PI)&&p.push(M,F,L)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(_,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Rn extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ld extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cd extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hd extends _o{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Kc extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ud extends Kc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jr=new ut,ul=new x,dl=new x;class dd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ul.setFromMatrixPosition(e.matrixWorld),t.position.copy(ul),dl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dl),t.updateMatrixWorld(),jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class jc extends Oc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class pd extends dd{constructor(){super(new jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pl extends Kc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new pd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class fd extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}const fl=new ut;class md{constructor(e,t,n=0,s=1/0){this.ray=new gr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fl),this}intersectObject(e,t=!0,n=[]){return Ja(e,this,n,t),n.sort(ml),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ja(e[s],this,n,t);return n.sort(ml),n}}function ml(i,e){return i.distance-e.distance}function Ja(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ja(r[a],e,t,!0)}}class gl{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ye(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gd extends Vc{constructor(e=10,t=10,n=4473924,s=8947848){n=new Be(n),s=new Be(s);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,p=0,g=-o;d<=t;d++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const _=d===r?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}const h=new Ot;h.setAttribute("position",new ft(l,3)),h.setAttribute("color",new ft(c,3));const u=new _o({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class _d extends hi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function _l(i,e,t,n){const s=xd(n);switch(t){case Sc:return i*e;case Ec:return i*e;case Rc:return i*e*2;case Tc:return i*e/s.components*s.byteLength;case ho:return i*e/s.components*s.byteLength;case Ac:return i*e*2/s.components*s.byteLength;case uo:return i*e*2/s.components*s.byteLength;case wc:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case po:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ta:return Math.max(i,16)*Math.max(e,8)/4;case wa:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Aa:case La:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sr:case Xa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lc:case $a:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qa:case Ka:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xd(i){switch(i){case An:case yc:return{byteLength:1,components:1};case ds:case bc:case fs:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case oi:case oo:case wn:return{byteLength:4,components:1};case Mc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ao}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ao);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Zc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vd(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ed=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rd=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Ld=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Id=`#ifdef USE_BUMPMAP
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
#endif`,kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vd=`#define PI 3.141592653589793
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
} // validated`,Wd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$d=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,xp=`struct PhysicalMaterial {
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
}`,vp=`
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rf=`float getShadowMask() {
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
}`,af=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cf=`#ifdef USE_SKINNING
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
#endif`,hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ff=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bf=`uniform sampler2D t2D;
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
}`,Mf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
}`,Af=`#define DISTANCE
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
}`,Lf=`#define DISTANCE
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Pf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ff=`uniform float scale;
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
}`,Df=`uniform vec3 diffuse;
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
}`,If=`#include <common>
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
}`,kf=`uniform vec3 diffuse;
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
}`,Nf=`#define LAMBERT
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
}`,Uf=`#define LAMBERT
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
}`,zf=`#define MATCAP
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
}`,Of=`#define MATCAP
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
}`,Bf=`#define NORMAL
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
}`,Hf=`#define NORMAL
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
}`,Gf=`#define PHONG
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
}`,Vf=`#define PHONG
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,Yf=`#define TOON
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
}`,$f=`#define TOON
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
}`,qf=`uniform float size;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,jf=`#include <common>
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
}`,Zf=`uniform vec3 color;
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
}`,Jf=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:yd,alphahash_pars_fragment:bd,alphamap_fragment:Md,alphamap_pars_fragment:Sd,alphatest_fragment:wd,alphatest_pars_fragment:Ed,aomap_fragment:Rd,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Ld,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Fd,iridescence_fragment:Dd,bumpmap_pars_fragment:Id,clipping_planes_fragment:kd,clipping_planes_pars_fragment:Nd,clipping_planes_pars_vertex:Ud,clipping_planes_vertex:zd,color_fragment:Od,color_pars_fragment:Bd,color_pars_vertex:Hd,color_vertex:Gd,common:Vd,cube_uv_reflection_fragment:Wd,defaultnormal_vertex:Xd,displacementmap_pars_vertex:Yd,displacementmap_vertex:$d,emissivemap_fragment:qd,emissivemap_pars_fragment:Kd,colorspace_fragment:jd,colorspace_pars_fragment:Zd,envmap_fragment:Jd,envmap_common_pars_fragment:Qd,envmap_pars_fragment:ep,envmap_pars_vertex:tp,envmap_physical_pars_fragment:dp,envmap_vertex:np,fog_vertex:ip,fog_pars_vertex:sp,fog_fragment:rp,fog_pars_fragment:ap,gradientmap_pars_fragment:op,lightmap_pars_fragment:lp,lights_lambert_fragment:cp,lights_lambert_pars_fragment:hp,lights_pars_begin:up,lights_toon_fragment:pp,lights_toon_pars_fragment:fp,lights_phong_fragment:mp,lights_phong_pars_fragment:gp,lights_physical_fragment:_p,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:yp,lights_fragment_end:bp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ep,map_fragment:Rp,map_pars_fragment:Tp,map_particle_fragment:Ap,map_particle_pars_fragment:Lp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Fp,morphcolor_vertex:Dp,morphnormal_vertex:Ip,morphtarget_pars_vertex:kp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:zp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:Hp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:Yp,opaque_fragment:$p,packing:qp,premultiplied_alpha_fragment:Kp,project_vertex:jp,dithering_fragment:Zp,dithering_pars_fragment:Jp,roughnessmap_fragment:Qp,roughnessmap_pars_fragment:ef,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:nf,shadowmap_vertex:sf,shadowmask_pars_fragment:rf,skinbase_vertex:af,skinning_pars_vertex:of,skinning_vertex:lf,skinnormal_vertex:cf,specularmap_fragment:hf,specularmap_pars_fragment:uf,tonemapping_fragment:df,tonemapping_pars_fragment:pf,transmission_fragment:ff,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:_f,uv_vertex:xf,worldpos_vertex:vf,background_vert:yf,background_frag:bf,backgroundCube_vert:Mf,backgroundCube_frag:Sf,cube_vert:wf,cube_frag:Ef,depth_vert:Rf,depth_frag:Tf,distanceRGBA_vert:Af,distanceRGBA_frag:Lf,equirect_vert:Cf,equirect_frag:Pf,linedashed_vert:Ff,linedashed_frag:Df,meshbasic_vert:If,meshbasic_frag:kf,meshlambert_vert:Nf,meshlambert_frag:Uf,meshmatcap_vert:zf,meshmatcap_frag:Of,meshnormal_vert:Bf,meshnormal_frag:Hf,meshphong_vert:Gf,meshphong_frag:Vf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:Yf,meshtoon_frag:$f,points_vert:qf,points_frag:Kf,shadow_vert:jf,shadow_frag:Zf,sprite_vert:Jf,sprite_frag:Qf},ue={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},dn={basic:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:kt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:kt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:kt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:kt([ue.points,ue.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:kt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:kt([ue.common,ue.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:kt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:kt([ue.sprite,ue.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:kt([ue.common,ue.displacementmap,{referencePosition:{value:new x},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:kt([ue.lights,ue.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};dn.physical={uniforms:kt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const $s={r:0,b:0,g:0},Qn=new un,em=new ut;function tm(i,e,t,n,s,r,a){const o=new Be(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?t:e).get(M)),M}function _(E){let M=!1;const F=g(E);F===null?f(o,l):F&&F.isColor&&(f(F,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,M){const F=g(M);F&&(F.isCubeTexture||F.mapping===fr)?(h===void 0&&(h=new Ue(new Kt(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Yi(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qn.copy(M.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(Qn)),h.material.toneMapped=it.getTransfer(F.colorSpace)!==lt,(u!==F||d!==F.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=F,d=F.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new Ue(new Vn(2,2),new Xn({name:"BackgroundMaterial",uniforms:Yi(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(F.colorSpace)!==lt,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(u!==F||d!==F.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=F,d=F.version,p=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function f(E,M){E.getRGB($s,zc(i)),n.buffers.color.setClear($s.r,$s.g,$s.b,M,a)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,f(o,l)},render:_,addToRenderList:m,dispose:w}}function nm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,C,z,U,W){let q=!1;const D=u(U,z,C);r!==D&&(r=D,c(r.object)),q=p(v,U,z,W),q&&g(v,U,z,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(v,C,z,U),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,z){const U=z.wireframe===!0;let W=n[v.id];W===void 0&&(W={},n[v.id]=W);let q=W[C.id];q===void 0&&(q={},W[C.id]=q);let D=q[U];return D===void 0&&(D=d(l()),q[U]=D),D}function d(v){const C=[],z=[],U=[];for(let W=0;W<t;W++)C[W]=0,z[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:U,object:v,attributes:{},index:null}}function p(v,C,z,U){const W=r.attributes,q=C.attributes;let D=0;const B=z.getAttributes();for(const G in B)if(B[G].location>=0){const he=W[G];let Se=q[G];if(Se===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function g(v,C,z,U){const W={},q=C.attributes;let D=0;const B=z.getAttributes();for(const G in B)if(B[G].location>=0){let he=q[G];he===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(he=v.instanceColor));const Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),W[G]=Se,D++}r.attributes=W,r.attributesNum=D,r.index=U}function _(){const v=r.newAttributes;for(let C=0,z=v.length;C<z;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){const z=r.newAttributes,U=r.enabledAttributes,W=r.attributeDivisors;z[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),W[v]!==C&&(i.vertexAttribDivisor(v,C),W[v]=C)}function w(){const v=r.newAttributes,C=r.enabledAttributes;for(let z=0,U=C.length;z<U;z++)C[z]!==v[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function E(v,C,z,U,W,q,D){D===!0?i.vertexAttribIPointer(v,C,z,W,q):i.vertexAttribPointer(v,C,z,U,W,q)}function M(v,C,z,U){_();const W=U.attributes,q=z.getAttributes(),D=C.defaultAttributeValues;for(const B in q){const G=q[B];if(G.location>=0){let te=W[B];if(te===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),te!==void 0){const he=te.normalized,Se=te.itemSize,Ae=e.get(te);if(Ae===void 0)continue;const Pe=Ae.buffer,X=Ae.type,Q=Ae.bytesPerElement,ae=X===i.INT||X===i.UNSIGNED_INT||te.gpuType===oo;if(te.isInterleavedBufferAttribute){const ce=te.data,Re=ce.stride,we=te.offset;if(ce.isInstancedInterleavedBuffer){for(let ze=0;ze<G.locationSize;ze++)f(G.location+ze,ce.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ze=0;ze<G.locationSize;ze++)m(G.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ze=0;ze<G.locationSize;ze++)E(G.location+ze,Se/G.locationSize,X,he,Re*Q,(we+Se/G.locationSize*ze)*Q,ae)}else{if(te.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)f(G.location+ce,te.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);i.bindBuffer(i.ARRAY_BUFFER,Pe);for(let ce=0;ce<G.locationSize;ce++)E(G.location+ce,Se/G.locationSize,X,he,Se*Q,Se/G.locationSize*ce*Q,ae)}}else if(D!==void 0){const he=D[B];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(G.location,he);break;case 3:i.vertexAttrib3fv(G.location,he);break;case 4:i.vertexAttrib4fv(G.location,he);break;default:i.vertexAttrib1fv(G.location,he)}}}}w()}function F(){R();for(const v in n){const C=n[v];for(const z in C){const U=C[z];for(const W in U)h(U[W].object),delete U[W];delete C[z]}delete n[v]}}function L(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const z in C){const U=C[z];for(const W in U)h(U[W].object),delete U[W];delete C[z]}delete n[v.id]}function A(v){for(const C in n){const z=n[C];if(z[v.id]===void 0)continue;const U=z[v.id];for(const W in U)h(U[W].object),delete U[W];delete z[v.id]}}function R(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:y,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function im(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===fs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:F,maxSamples:L}}function rm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Un,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const w=r?0:n,E=w*4;let M=f.clippingState||null;l.value=M,M=h(g,d,E,p);for(let F=0;F!==E;++F)M[F]=t[F];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,M=p;E!==_;++E,M+=4)a.copy(u[E]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function am(i){let e=new WeakMap;function t(a,o){return o===ya?a.mapping=Hi:o===ba&&(a.mapping=Gi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ya||o===ba)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Bu(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Fi=4,xl=[.125,.215,.35,.446,.526,.582],si=20,Zr=new jc,vl=new Be;let Jr=null,Qr=0,ea=0,ta=!1;const ti=(1+Math.sqrt(5))/2,Ci=1/ti,yl=[new x(-ti,Ci,0),new x(ti,Ci,0),new x(-Ci,0,ti),new x(Ci,0,ti),new x(0,ti,-Ci),new x(0,ti,Ci),new x(-1,1,-1),new x(1,1,-1),new x(-1,1,1),new x(1,1,1)];class bl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jr,Qr,ea),this._renderer.xr.enabled=ta,e.scissorTest=!1,qs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jr=this._renderer.getRenderTarget(),Qr=this._renderer.getActiveCubeFace(),ea=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:fs,format:ln,colorSpace:Xi,depthBuffer:!1},s=Ml(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ml(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=om(r)),this._blurMaterial=lm(r,e,t)}return s}_compileMaterial(e){const t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,Zr)}_sceneToCubeUV(e,t,n,s){const o=new en(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(vl),h.toneMapping=Hn,h.autoClear=!1;const p=new zi({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new Ue(new Kt,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(vl),_=!0);for(let f=0;f<6;f++){const w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const E=this._cubeSize;qs(s,w*E,f>2?E:0,E,E),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Hi||e.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;qs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Zr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yl[(s-r-1)%yl.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ue(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*si-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):si;m>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);const f=[];let w=0;for(let A=0;A<si;++A){const R=A/_,y=Math.exp(-R*R/2);f.push(y),A===0?w+=y:A<m&&(w+=2*y)}for(let A=0;A<f.length;A++)f[A]=f[A]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const M=this._sizeLods[s],F=3*M*(s>E-Fi?s-E+Fi:0),L=4*(this._cubeSize-M);qs(t,F,L,3*M,2*M),l.setRenderTarget(t),l.render(u,Zr)}}function om(i){const e=[],t=[],n=[];let s=i;const r=i-Fi+1+xl.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Fi?l=xl[a-i+Fi-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),E=new Float32Array(m*g*p),M=new Float32Array(f*g*p);for(let L=0;L<p;L++){const A=L%3*2/3-1,R=L>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];w.set(y,_*g*L),E.set(d,m*g*L);const v=[L,L,L,L,L,L];M.set(v,f*g*L)}const F=new Ot;F.setAttribute("position",new hn(w,_)),F.setAttribute("uv",new hn(E,m)),F.setAttribute("faceIndex",new hn(M,f)),e.push(F),s>Fi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ml(i,e,t){const n=new li(i,e,t);return n.texture.mapping=fr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function lm(i,e,t){const n=new Float32Array(si),s=new x(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:So(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Sl(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:So(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function wl(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:So(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function So(){return`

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
	`}function cm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ya||l===ba,h=l===Hi||l===Gi;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new bl(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new bl(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function hm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Pi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,e,t,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let E=0,M=w.length;E<M;E+=3){const F=w[E+0],L=w[E+1],A=w[E+2];d.push(F,L,L,A,A,F)}}else if(g!==void 0){const w=g.array;_=g.version;for(let E=0,M=w.length/3-1;E<M;E+=3){const F=E+0,L=E+1,A=E+2;d.push(F,L,L,A,A,F)}}else return;const m=new(Fc(d)?Uc:Nc)(d,1);m.version=_;const f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function dm(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,e,t){const n=new WeakMap,s=new _t;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let F=o.attributes.position.count*M,L=1;F>e.maxTextureSize&&(L=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const A=new Float32Array(F*L*4*u),R=new Ic(A,F,L,u);R.type=wn,R.needsUpdate=!0;const y=M*4;for(let C=0;C<u;C++){const z=f[C],U=w[C],W=E[C],q=F*L*4*C;for(let D=0;D<z.count;D++){const B=D*y;g===!0&&(s.fromBufferAttribute(z,D),A[q+B+0]=s.x,A[q+B+1]=s.y,A[q+B+2]=s.z,A[q+B+3]=0),_===!0&&(s.fromBufferAttribute(U,D),A[q+B+4]=s.x,A[q+B+5]=s.y,A[q+B+6]=s.z,A[q+B+7]=0),m===!0&&(s.fromBufferAttribute(W,D),A[q+B+8]=s.x,A[q+B+9]=s.y,A[q+B+10]=s.z,A[q+B+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new le(F,L)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mm(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const Jc=new Ut,El=new Wc(1,1),Qc=new Ic,eh=new wu,th=new Bc,Rl=[],Tl=[],Al=new Float32Array(16),Ll=new Float32Array(9),Cl=new Float32Array(4);function Ki(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Rl[s];if(r===void 0&&(r=new Float32Array(s),Rl[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Et(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xr(i,e){let t=Tl[e];t===void 0&&(t=new Int32Array(e),Tl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2fv(this.addr,e),Et(t,e)}}function xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(wt(t,e))return;i.uniform3fv(this.addr,e),Et(t,e)}}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4fv(this.addr,e),Et(t,e)}}function ym(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Cl.set(n),i.uniformMatrix2fv(this.addr,!1,Cl),Et(t,n)}}function bm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Ll.set(n),i.uniformMatrix3fv(this.addr,!1,Ll),Et(t,n)}}function Mm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(wt(t,n))return;Al.set(n),i.uniformMatrix4fv(this.addr,!1,Al),Et(t,n)}}function Sm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2iv(this.addr,e),Et(t,e)}}function Em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3iv(this.addr,e),Et(t,e)}}function Rm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4iv(this.addr,e),Et(t,e)}}function Tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(wt(t,e))return;i.uniform2uiv(this.addr,e),Et(t,e)}}function Lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(wt(t,e))return;i.uniform3uiv(this.addr,e),Et(t,e)}}function Cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(wt(t,e))return;i.uniform4uiv(this.addr,e),Et(t,e)}}function Pm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(El.compareFunction=Pc,r=El):r=Jc,t.setTexture2D(e||r,s)}function Fm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||eh,s)}function Dm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||th,s)}function Im(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qc,s)}function km(i){switch(i){case 5126:return gm;case 35664:return _m;case 35665:return xm;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Em;case 35669:case 35673:return Rm;case 5125:return Tm;case 36294:return Am;case 36295:return Lm;case 36296:return Cm;case 35678:case 36198:case 36298:case 36306:case 35682:return Pm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Im}}function Nm(i,e){i.uniform1fv(this.addr,e)}function Um(i,e){const t=Ki(e,this.size,2);i.uniform2fv(this.addr,t)}function zm(i,e){const t=Ki(e,this.size,3);i.uniform3fv(this.addr,t)}function Om(i,e){const t=Ki(e,this.size,4);i.uniform4fv(this.addr,t)}function Bm(i,e){const t=Ki(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hm(i,e){const t=Ki(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Gm(i,e){const t=Ki(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vm(i,e){i.uniform1iv(this.addr,e)}function Wm(i,e){i.uniform2iv(this.addr,e)}function Xm(i,e){i.uniform3iv(this.addr,e)}function Ym(i,e){i.uniform4iv(this.addr,e)}function $m(i,e){i.uniform1uiv(this.addr,e)}function qm(i,e){i.uniform2uiv(this.addr,e)}function Km(i,e){i.uniform3uiv(this.addr,e)}function jm(i,e){i.uniform4uiv(this.addr,e)}function Zm(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Jc,r[a])}function Jm(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||eh,r[a])}function Qm(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||th,r[a])}function e0(i,e,t){const n=this.cache,s=e.length,r=xr(t,s);wt(n,r)||(i.uniform1iv(this.addr,r),Et(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qc,r[a])}function t0(i){switch(i){case 5126:return Nm;case 35664:return Um;case 35665:return zm;case 35666:return Om;case 35674:return Bm;case 35675:return Hm;case 35676:return Gm;case 5124:case 35670:return Vm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return Ym;case 5125:return $m;case 36294:return qm;case 36295:return Km;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return e0}}class n0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=km(t.type)}}class i0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t0(t.type)}}class s0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const na=/(\w+)(\])?(\[|\.)?/g;function Pl(i,e){i.seq.push(e),i.map[e.id]=e}function r0(i,e,t){const n=i.name,s=n.length;for(na.lastIndex=0;;){const r=na.exec(n),a=na.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pl(t,c===void 0?new n0(o,i,e):new i0(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new s0(o),Pl(t,u)),t=u}}}class rr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);r0(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Fl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const a0=37297;let o0=0;function l0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Dl=new Ge;function c0(i){it._getMatrix(Dl,it.workingColorSpace,i);const e=`mat3( ${Dl.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case or:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Il(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+l0(i.getShaderSource(e),a)}else return s}function h0(i,e){const t=c0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u0(i,e){let t;switch(e){case jh:t="Linear";break;case Zh:t="Reinhard";break;case Jh:t="Cineon";break;case xc:t="ACESFilmic";break;case eu:t="AgX";break;case tu:t="Neutral";break;case Qh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ks=new x;function d0(){it.getLuminanceCoefficients(Ks);const i=Ks.x.toFixed(4),e=Ks.y.toFixed(4),t=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function f0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function os(i){return i!==""}function kl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(i){return i.replace(g0,x0)}const _0=new Map;function x0(i,e){let t=Xe[e];if(t===void 0){const n=_0.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ul(i){return i.replace(v0,y0)}function y0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function b0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===gc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Sn&&(e="SHADOWMAP_TYPE_VSM"),e}function M0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Gi:e="ENVMAP_TYPE_CUBE";break;case fr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function S0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gi:e="ENVMAP_MODE_REFRACTION";break}return e}function w0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _c:e="ENVMAP_BLENDING_MULTIPLY";break;case qh:e="ENVMAP_BLENDING_MIX";break;case Kh:e="ENVMAP_BLENDING_ADD";break}return e}function E0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function R0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=b0(t),c=M0(t),h=S0(t),u=w0(t),d=E0(t),p=p0(t),g=f0(r),_=s.createProgram();let m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(os).join(`
`),f.length>0&&(f+=`
`)):(m=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),f=[zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Hn?u0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,h0("linearToOutputTexel",t.outputColorSpace),d0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Qa(a),a=kl(a,t),a=Nl(a,t),o=Qa(o),o=kl(o,t),o=Nl(o,t),a=Ul(a),o=Ul(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Oo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Oo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const E=w+m+a,M=w+f+o,F=Fl(s,s.VERTEX_SHADER,E),L=Fl(s,s.FRAGMENT_SHADER,M);s.attachShader(_,F),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),U=s.getShaderInfoLog(F).trim(),W=s.getShaderInfoLog(L).trim();let q=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,F,L);else{const B=Il(s,F,"vertex"),G=Il(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+B+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(U===""||W==="")&&(D=!1);D&&(C.diagnostics={runnable:q,programLog:z,vertexShader:{log:U,prefix:m},fragmentShader:{log:W,prefix:f}})}s.deleteShader(F),s.deleteShader(L),R=new rr(s,_),y=m0(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,a0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=F,this.fragmentShader=L,this}let T0=0;class A0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new L0(e),t.set(e,n)),n}}class L0{constructor(e){this.id=T0++,this.code=e,this.usedTimes=0}}function C0(i,e,t,n,s,r,a){const o=new fo,l=new A0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,C,z,U){const W=z.fog,q=U.geometry,D=y.isMeshStandardMaterial?z.environment:null,B=(y.isMeshStandardMaterial?t:e).get(y.envMap||D),G=B&&B.mapping===fr?B.image.height:null,te=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Se=he!==void 0?he.length:0;let Ae=0;q.morphAttributes.position!==void 0&&(Ae=1),q.morphAttributes.normal!==void 0&&(Ae=2),q.morphAttributes.color!==void 0&&(Ae=3);let Pe,X,Q,ae;if(te){const ot=dn[te];Pe=ot.vertexShader,X=ot.fragmentShader}else Pe=y.vertexShader,X=y.fragmentShader,l.update(y),Q=l.getVertexShaderID(y),ae=l.getFragmentShaderID(y);const ce=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),we=U.isInstancedMesh===!0,ze=U.isBatchedMesh===!0,Ke=!!y.map,Ve=!!y.matcap,tt=!!B,P=!!y.aoMap,vt=!!y.lightMap,Fe=!!y.bumpMap,Ie=!!y.normalMap,Ee=!!y.displacementMap,je=!!y.emissiveMap,_e=!!y.metalnessMap,T=!!y.roughnessMap,b=y.anisotropy>0,O=y.clearcoat>0,K=y.dispersion>0,ne=y.iridescence>0,j=y.sheen>0,Te=y.transmission>0,fe=b&&!!y.anisotropyMap,ve=O&&!!y.clearcoatMap,Qe=O&&!!y.clearcoatNormalMap,re=O&&!!y.clearcoatRoughnessMap,ye=ne&&!!y.iridescenceMap,De=ne&&!!y.iridescenceThicknessMap,ke=j&&!!y.sheenColorMap,be=j&&!!y.sheenRoughnessMap,Ze=!!y.specularMap,We=!!y.specularColorMap,dt=!!y.specularIntensityMap,I=Te&&!!y.transmissionMap,de=Te&&!!y.thicknessMap,Y=!!y.gradientMap,J=!!y.alphaMap,ge=y.alphaTest>0,me=!!y.alphaHash,He=!!y.extensions;let mt=Hn;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(mt=i.toneMapping);const Ct={shaderID:te,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:X,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:ze,batchingColor:ze&&U._colorsTexture!==null,instancing:we,instancingColor:we&&U.instanceColor!==null,instancingMorph:we&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Xi,alphaToCoverage:!!y.alphaToCoverage,map:Ke,matcap:Ve,envMap:tt,envMapMode:tt&&B.mapping,envMapCubeUVHeight:G,aoMap:P,lightMap:vt,bumpMap:Fe,normalMap:Ie,displacementMap:d&&Ee,emissiveMap:je,normalMapObjectSpace:Ie&&y.normalMapType===ru,normalMapTangentSpace:Ie&&y.normalMapType===Cc,metalnessMap:_e,roughnessMap:T,anisotropy:b,anisotropyMap:fe,clearcoat:O,clearcoatMap:ve,clearcoatNormalMap:Qe,clearcoatRoughnessMap:re,dispersion:K,iridescence:ne,iridescenceMap:ye,iridescenceThicknessMap:De,sheen:j,sheenColorMap:ke,sheenRoughnessMap:be,specularMap:Ze,specularColorMap:We,specularIntensityMap:dt,transmission:Te,transmissionMap:I,thicknessMap:de,gradientMap:Y,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:J,alphaTest:ge,alphaHash:me,combine:y.combine,mapUv:Ke&&_(y.map.channel),aoMapUv:P&&_(y.aoMap.channel),lightMapUv:vt&&_(y.lightMap.channel),bumpMapUv:Fe&&_(y.bumpMap.channel),normalMapUv:Ie&&_(y.normalMap.channel),displacementMapUv:Ee&&_(y.displacementMap.channel),emissiveMapUv:je&&_(y.emissiveMap.channel),metalnessMapUv:_e&&_(y.metalnessMap.channel),roughnessMapUv:T&&_(y.roughnessMap.channel),anisotropyMapUv:fe&&_(y.anisotropyMap.channel),clearcoatMapUv:ve&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:be&&_(y.sheenRoughnessMap.channel),specularMapUv:Ze&&_(y.specularMap.channel),specularColorMapUv:We&&_(y.specularColorMap.channel),specularIntensityMapUv:dt&&_(y.specularIntensityMap.channel),transmissionMapUv:I&&_(y.transmissionMap.channel),thicknessMapUv:de&&_(y.thicknessMap.channel),alphaMapUv:J&&_(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ie||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Ke||J),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Ae,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Ke&&y.map.isVideoTexture===!0&&it.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:je&&y.emissiveMap.isVideoTexture===!0&&it.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===on,flipSided:y.side===Vt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function f(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(w(v,y),E(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function w(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function E(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const v=g[y.type];let C;if(v){const z=dn[v];C=Nu.clone(z.uniforms)}else C=y.uniforms;return C}function F(y,v){let C;for(let z=0,U=h.length;z<U;z++){const W=h[z];if(W.cacheKey===v){C=W,++C.usedTimes;break}}return C===void 0&&(C=new R0(i,v,y,r),h.push(C)),C}function L(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:M,acquireProgram:F,releaseProgram:L,releaseShaderCache:A,programs:h,dispose:R}}function P0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function F0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ol(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Bl(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,_,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),e++,f}function o(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,_,m){const f=a(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||F0),n.length>1&&n.sort(d||Ol),s.length>1&&s.sort(d||Ol)}function h(){for(let u=e,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function D0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Bl,i.set(n,[a])):s>=r.length?(a=new Bl,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function I0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new x,color:new Be};break;case"SpotLight":t={position:new x,direction:new x,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new x,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new x,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new x,halfWidth:new x,halfHeight:new x};break}return i[e.id]=t,t}}}function k0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let N0=0;function U0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function z0(i){const e=new I0,t=k0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new x);const s=new x,r=new ut,a=new ut;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,E=0,M=0,F=0,L=0,A=0;c.sort(U0);for(let y=0,v=c.length;y<v;y++){const C=c[y],z=C.color,U=C.intensity,W=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*U,u+=z.g*U,d+=z.b*U;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],U);A++}else if(C.isDirectionalLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const B=C.shadow,G=t.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=C.shadow.matrix,w++}n.directional[p]=D,p++}else if(C.isSpotLight){const D=e.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(z).multiplyScalar(U),D.distance=W,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;const B=C.shadow;if(C.map&&(n.spotLightMap[F]=C.map,F++,B.updateMatrices(C),C.castShadow&&L++),n.spotLightMatrix[_]=B.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=q,M++}_++}else if(C.isRectAreaLight){const D=e.get(C);D.color.copy(z).multiplyScalar(U),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=D,m++}else if(C.isPointLight){const D=e.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const B=C.shadow,G=t.get(C);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=e.get(C);D.skyColor.copy(C.color).multiplyScalar(U),D.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[f]=D,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==f||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==M||R.numSpotMaps!==F||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+F-L,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=f,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=M,R.numSpotMaps=F,R.numLightProbes=A,n.version=N0++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){const E=c[f];if(E.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(E.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Hl(i){const e=new z0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function O0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Hl(i),e.set(s,[o])):r>=a.length?(o=new Hl(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H0=`uniform sampler2D shadow_pass;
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
}`;function G0(i,e,t){let n=new go;const s=new le,r=new le,a=new _t,o=new ld({depthPacking:su}),l=new cd,c={},h=t.maxTextureSize,u={[Wn]:Vt,[Vt]:Wn,[on]:on},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:B0,fragmentShader:H0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ue(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mc;let f=this.type;this.render=function(L,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;const y=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Bn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const U=f!==Sn&&this.type===Sn,W=f===Sn&&this.type!==Sn;for(let q=0,D=L.length;q<D;q++){const B=L[q],G=B.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const te=G.getFrameExtents();if(s.multiply(te),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,G.mapSize.y=r.y)),G.map===null||U===!0||W===!0){const Se=this.type!==Sn?{minFilter:cn,magFilter:cn}:{};G.map!==null&&G.map.dispose(),G.map=new li(s.x,s.y,Se),G.map.texture.name=B.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const he=G.getViewportCount();for(let Se=0;Se<he;Se++){const Ae=G.getViewport(Se);a.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),z.viewport(a),G.updateMatrices(B,Se),n=G.getFrustum(),M(A,R,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===Sn&&w(G,R),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,C)};function w(L,A){const R=e.update(_);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new li(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(A,null,R,p,_,null)}function E(L,A,R,y){let v=null;const C=R.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const z=v.uuid,U=A.uuid;let W=c[z];W===void 0&&(W={},c[z]=W);let q=W[U];q===void 0&&(q=v.clone(),W[U]=q,A.addEventListener("dispose",F)),v=q}if(v.visible=A.visible,v.wireframe=A.wireframe,y===Sn?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=R}return v}function M(L,A,R,y,v){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&v===Sn)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld);const U=e.update(L),W=L.material;if(Array.isArray(W)){const q=U.groups;for(let D=0,B=q.length;D<B;D++){const G=q[D],te=W[G.materialIndex];if(te&&te.visible){const he=E(L,te,y,v);L.onBeforeShadow(i,L,A,R,U,he,G),i.renderBufferDirect(R,null,U,he,L,G),L.onAfterShadow(i,L,A,R,U,he,G)}}}else if(W.visible){const q=E(L,W,y,v);L.onBeforeShadow(i,L,A,R,U,q,null),i.renderBufferDirect(R,null,U,q,L,null),L.onAfterShadow(i,L,A,R,U,q,null)}}const z=L.children;for(let U=0,W=z.length;U<W;U++)M(z[U],A,R,y,v)}function F(L){L.target.removeEventListener("dispose",F);for(const R in c){const y=c[R],v=L.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const V0={[pa]:fa,[ma]:xa,[ga]:va,[Bi]:_a,[fa]:pa,[xa]:ma,[va]:ga,[_a]:Bi};function W0(i,e){function t(){let I=!1;const de=new _t;let Y=null;const J=new _t(0,0,0,0);return{setMask:function(ge){Y!==ge&&!I&&(i.colorMask(ge,ge,ge,ge),Y=ge)},setLocked:function(ge){I=ge},setClear:function(ge,me,He,mt,Ct){Ct===!0&&(ge*=mt,me*=mt,He*=mt),de.set(ge,me,He,mt),J.equals(de)===!1&&(i.clearColor(ge,me,He,mt),J.copy(de))},reset:function(){I=!1,Y=null,J.set(-1,0,0,0)}}}function n(){let I=!1,de=!1,Y=null,J=null,ge=null;return{setReversed:function(me){if(de!==me){const He=e.get("EXT_clip_control");de?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const mt=ge;ge=null,this.setClear(mt)}de=me},getReversed:function(){return de},setTest:function(me){me?ce(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(me){Y!==me&&!I&&(i.depthMask(me),Y=me)},setFunc:function(me){if(de&&(me=V0[me]),J!==me){switch(me){case pa:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case ma:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case ga:i.depthFunc(i.EQUAL);break;case _a:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=me}},setLocked:function(me){I=me},setClear:function(me){ge!==me&&(de&&(me=1-me),i.clearDepth(me),ge=me)},reset:function(){I=!1,Y=null,J=null,ge=null,de=!1}}}function s(){let I=!1,de=null,Y=null,J=null,ge=null,me=null,He=null,mt=null,Ct=null;return{setTest:function(ot){I||(ot?ce(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(ot){de!==ot&&!I&&(i.stencilMask(ot),de=ot)},setFunc:function(ot,tn,gn){(Y!==ot||J!==tn||ge!==gn)&&(i.stencilFunc(ot,tn,gn),Y=ot,J=tn,ge=gn)},setOp:function(ot,tn,gn){(me!==ot||He!==tn||mt!==gn)&&(i.stencilOp(ot,tn,gn),me=ot,He=tn,mt=gn)},setLocked:function(ot){I=ot},setClear:function(ot){Ct!==ot&&(i.clearStencil(ot),Ct=ot)},reset:function(){I=!1,de=null,Y=null,J=null,ge=null,me=null,He=null,mt=null,Ct=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,E=null,M=null,F=null,L=null,A=new Be(0,0,0),R=0,y=!1,v=null,C=null,z=null,U=null,W=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,B=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=B>=2);let te=null,he={};const Se=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Pe=new _t().fromArray(Se),X=new _t().fromArray(Ae);function Q(I,de,Y,J){const ge=new Uint8Array(4),me=i.createTexture();i.bindTexture(I,me),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<Y;He++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(de+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return me}const ae={};ae[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ae[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ae[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(i.DEPTH_TEST),a.setFunc(Bi),Fe(!1),Ie(Io),ce(i.CULL_FACE),P(Bn);function ce(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Re(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function we(I,de){return u[I]!==de?(i.bindFramebuffer(I,de),u[I]=de,I===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=de),I===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ze(I,de){let Y=p,J=!1;if(I){Y=d.get(de),Y===void 0&&(Y=[],d.set(de,Y));const ge=I.textures;if(Y.length!==ge.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let me=0,He=ge.length;me<He;me++)Y[me]=i.COLOR_ATTACHMENT0+me;Y.length=ge.length,J=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,J=!0);J&&i.drawBuffers(Y)}function Ke(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Ve={[ii]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Fh]:i.FUNC_REVERSE_SUBTRACT};Ve[Dh]=i.MIN,Ve[Ih]=i.MAX;const tt={[kh]:i.ZERO,[Nh]:i.ONE,[Uh]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[Vh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[zh]:i.ONE_MINUS_SRC_COLOR,[da]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Bh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function P(I,de,Y,J,ge,me,He,mt,Ct,ot){if(I===Bn){_===!0&&(Re(i.BLEND),_=!1);return}if(_===!1&&(ce(i.BLEND),_=!0),I!==Ch){if(I!==m||ot!==y){if((f!==ii||M!==ii)&&(i.blendEquation(i.FUNC_ADD),f=ii,M=ii),ot)switch(I){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case No:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,E=null,F=null,L=null,A.set(0,0,0),R=0,m=I,y=ot}return}ge=ge||de,me=me||Y,He=He||J,(de!==f||ge!==M)&&(i.blendEquationSeparate(Ve[de],Ve[ge]),f=de,M=ge),(Y!==w||J!==E||me!==F||He!==L)&&(i.blendFuncSeparate(tt[Y],tt[J],tt[me],tt[He]),w=Y,E=J,F=me,L=He),(mt.equals(A)===!1||Ct!==R)&&(i.blendColor(mt.r,mt.g,mt.b,Ct),A.copy(mt),R=Ct),m=I,y=!1}function vt(I,de){I.side===on?Re(i.CULL_FACE):ce(i.CULL_FACE);let Y=I.side===Vt;de&&(Y=!Y),Fe(Y),I.blending===ki&&I.transparent===!1?P(Bn):P(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const J=I.stencilWrite;o.setTest(J),J&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),je(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ce(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Fe(I){v!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),v=I)}function Ie(I){I!==Ah?(ce(i.CULL_FACE),I!==C&&(I===Io?i.cullFace(i.BACK):I===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),C=I}function Ee(I){I!==z&&(D&&i.lineWidth(I),z=I)}function je(I,de,Y){I?(ce(i.POLYGON_OFFSET_FILL),(U!==de||W!==Y)&&(i.polygonOffset(de,Y),U=de,W=Y)):Re(i.POLYGON_OFFSET_FILL)}function _e(I){I?ce(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+q-1),te!==I&&(i.activeTexture(I),te=I)}function b(I,de,Y){Y===void 0&&(te===null?Y=i.TEXTURE0+q-1:Y=te);let J=he[Y];J===void 0&&(J={type:void 0,texture:void 0},he[Y]=J),(J.type!==I||J.texture!==de)&&(te!==Y&&(i.activeTexture(Y),te=Y),i.bindTexture(I,de||ae[I]),J.type=I,J.texture=de)}function O(){const I=he[te];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Te(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ve(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ke(I){Pe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Pe.copy(I))}function be(I){X.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),X.copy(I))}function Ze(I,de){let Y=c.get(de);Y===void 0&&(Y=new WeakMap,c.set(de,Y));let J=Y.get(I);J===void 0&&(J=i.getUniformBlockIndex(de,I.name),Y.set(I,J))}function We(I,de){const J=c.get(de).get(I);l.get(de)!==J&&(i.uniformBlockBinding(de,J,I.__bindingPointIndex),l.set(de,J))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,he={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,E=null,M=null,F=null,L=null,A=new Be(0,0,0),R=0,y=!1,v=null,C=null,z=null,U=null,W=null,Pe.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Re,bindFramebuffer:we,drawBuffers:ze,useProgram:Ke,setBlending:P,setMaterial:vt,setFlipSided:Fe,setCullFace:Ie,setLineWidth:Ee,setPolygonOffset:je,setScissorTest:_e,activeTexture:T,bindTexture:b,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:ne,texImage2D:ye,texImage3D:De,updateUBOMapping:Ze,uniformBlockBinding:We,texStorage2D:Qe,texStorage3D:re,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:ke,viewport:be,reset:dt}}function X0(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return p?new OffscreenCanvas(T,b):cr("canvas")}function _(T,b,O){let K=1;const ne=_e(T);if((ne.width>O||ne.height>O)&&(K=O/Math.max(ne.width,ne.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const j=Math.floor(K*ne.width),Te=Math.floor(K*ne.height);u===void 0&&(u=g(j,Te));const fe=b?g(j,Te):u;return fe.width=j,fe.height=Te,fe.getContext("2d").drawImage(T,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Te+")."),fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(T,b,O,K,ne=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let j=b;if(b===i.RED&&(O===i.FLOAT&&(j=i.R32F),O===i.HALF_FLOAT&&(j=i.R16F),O===i.UNSIGNED_BYTE&&(j=i.R8)),b===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.R8UI),O===i.UNSIGNED_SHORT&&(j=i.R16UI),O===i.UNSIGNED_INT&&(j=i.R32UI),O===i.BYTE&&(j=i.R8I),O===i.SHORT&&(j=i.R16I),O===i.INT&&(j=i.R32I)),b===i.RG&&(O===i.FLOAT&&(j=i.RG32F),O===i.HALF_FLOAT&&(j=i.RG16F),O===i.UNSIGNED_BYTE&&(j=i.RG8)),b===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RG8UI),O===i.UNSIGNED_SHORT&&(j=i.RG16UI),O===i.UNSIGNED_INT&&(j=i.RG32UI),O===i.BYTE&&(j=i.RG8I),O===i.SHORT&&(j=i.RG16I),O===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RGB8UI),O===i.UNSIGNED_SHORT&&(j=i.RGB16UI),O===i.UNSIGNED_INT&&(j=i.RGB32UI),O===i.BYTE&&(j=i.RGB8I),O===i.SHORT&&(j=i.RGB16I),O===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),O===i.UNSIGNED_INT&&(j=i.RGBA32UI),O===i.BYTE&&(j=i.RGBA8I),O===i.SHORT&&(j=i.RGBA16I),O===i.INT&&(j=i.RGBA32I)),b===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),b===i.RGBA){const Te=ne?or:it.getTransfer(K);O===i.FLOAT&&(j=i.RGBA32F),O===i.HALF_FLOAT&&(j=i.RGBA16F),O===i.UNSIGNED_BYTE&&(j=Te===lt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(T,b){let O;return T?b===null||b===oi||b===Vi?O=i.DEPTH24_STENCIL8:b===wn?O=i.DEPTH32F_STENCIL8:b===ds&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===oi||b===Vi?O=i.DEPTH_COMPONENT24:b===wn?O=i.DEPTH_COMPONENT32F:b===ds&&(O=i.DEPTH_COMPONENT16),O}function F(T,b){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==cn&&T.minFilter!==fn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function L(T){const b=T.target;b.removeEventListener("dispose",L),R(b),b.isVideoTexture&&h.delete(b)}function A(T){const b=T.target;b.removeEventListener("dispose",A),v(b)}function R(T){const b=n.get(T);if(b.__webglInit===void 0)return;const O=T.source,K=d.get(O);if(K){const ne=K[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&y(T),Object.keys(K).length===0&&d.delete(O)}n.remove(T)}function y(T){const b=n.get(T);i.deleteTexture(b.__webglTexture);const O=T.source,K=d.get(O);delete K[b.__cacheKey],a.memory.textures--}function v(T){const b=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let ne=0;ne<b.__webglFramebuffer[K].length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[K][ne]);else i.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)i.deleteFramebuffer(b.__webglFramebuffer[K]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=T.textures;for(let K=0,ne=O.length;K<ne;K++){const j=n.get(O[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(O[K])}n.remove(T)}let C=0;function z(){C=0}function U(){const T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function W(T){const b=[];return b.push(T.wrapS),b.push(T.wrapT),b.push(T.wrapR||0),b.push(T.magFilter),b.push(T.minFilter),b.push(T.anisotropy),b.push(T.internalFormat),b.push(T.format),b.push(T.type),b.push(T.generateMipmaps),b.push(T.premultiplyAlpha),b.push(T.flipY),b.push(T.unpackAlignment),b.push(T.colorSpace),b.join()}function q(T,b){const O=n.get(T);if(T.isVideoTexture&&Ee(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(O,T,b);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+b)}function D(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){X(O,T,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+b)}function B(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){X(O,T,b);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+b)}function G(T,b){const O=n.get(T);if(T.version>0&&O.__version!==T.version){Q(O,T,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+b)}const te={[Ma]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},he={[cn]:i.NEAREST,[nu]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Mr]:i.LINEAR_MIPMAP_NEAREST,[ai]:i.LINEAR_MIPMAP_LINEAR},Se={[au]:i.NEVER,[du]:i.ALWAYS,[ou]:i.LESS,[Pc]:i.LEQUAL,[lu]:i.EQUAL,[uu]:i.GEQUAL,[cu]:i.GREATER,[hu]:i.NOTEQUAL};function Ae(T,b){if(b.type===wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===fn||b.magFilter===Mr||b.magFilter===ys||b.magFilter===ai||b.minFilter===fn||b.minFilter===Mr||b.minFilter===ys||b.minFilter===ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,te[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,te[b.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,te[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,he[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,he[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Se[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==ys&&b.minFilter!==ai||b.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Pe(T,b){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",L));const K=b.source;let ne=d.get(K);ne===void 0&&(ne={},d.set(K,ne));const j=W(b);if(j!==T.__cacheKey){ne[j]===void 0&&(ne[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ne[j].usedTimes++;const Te=ne[T.__cacheKey];Te!==void 0&&(ne[T.__cacheKey].usedTimes--,Te.usedTimes===0&&y(b)),T.__cacheKey=j,T.__webglTexture=ne[j].texture}return O}function X(T,b,O){let K=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=i.TEXTURE_3D);const ne=Pe(T,b),j=b.source;t.bindTexture(K,T.__webglTexture,i.TEXTURE0+O);const Te=n.get(j);if(j.version!==Te.__version||ne===!0){t.activeTexture(i.TEXTURE0+O);const fe=it.getPrimaries(it.workingColorSpace),ve=b.colorSpace===zn?null:it.getPrimaries(b.colorSpace),Qe=b.colorSpace===zn||fe===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let re=_(b.image,!1,s.maxTextureSize);re=je(b,re);const ye=r.convert(b.format,b.colorSpace),De=r.convert(b.type);let ke=E(b.internalFormat,ye,De,b.colorSpace,b.isVideoTexture);Ae(K,b);let be;const Ze=b.mipmaps,We=b.isVideoTexture!==!0,dt=Te.__version===void 0||ne===!0,I=j.dataReady,de=F(b,re);if(b.isDepthTexture)ke=M(b.format===Wi,b.type),dt&&(We?t.texStorage2D(i.TEXTURE_2D,1,ke,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,ke,re.width,re.height,0,ye,De,null));else if(b.isDataTexture)if(Ze.length>0){We&&dt&&t.texStorage2D(i.TEXTURE_2D,de,ke,Ze[0].width,Ze[0].height);for(let Y=0,J=Ze.length;Y<J;Y++)be=Ze[Y],We?I&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,be.width,be.height,ye,De,be.data):t.texImage2D(i.TEXTURE_2D,Y,ke,be.width,be.height,0,ye,De,be.data);b.generateMipmaps=!1}else We?(dt&&t.texStorage2D(i.TEXTURE_2D,de,ke,re.width,re.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,ye,De,re.data)):t.texImage2D(i.TEXTURE_2D,0,ke,re.width,re.height,0,ye,De,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){We&&dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ke,Ze[0].width,Ze[0].height,re.depth);for(let Y=0,J=Ze.length;Y<J;Y++)if(be=Ze[Y],b.format!==ln)if(ye!==null)if(We){if(I)if(b.layerUpdates.size>0){const ge=_l(be.width,be.height,b.format,b.type);for(const me of b.layerUpdates){const He=be.data.subarray(me*ge/be.data.BYTES_PER_ELEMENT,(me+1)*ge/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,me,be.width,be.height,1,ye,He)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,be.width,be.height,re.depth,ye,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ke,be.width,be.height,re.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,be.width,be.height,re.depth,ye,De,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,ke,be.width,be.height,re.depth,0,ye,De,be.data)}else{We&&dt&&t.texStorage2D(i.TEXTURE_2D,de,ke,Ze[0].width,Ze[0].height);for(let Y=0,J=Ze.length;Y<J;Y++)be=Ze[Y],b.format!==ln?ye!==null?We?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,be.width,be.height,ye,be.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,ke,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?I&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,be.width,be.height,ye,De,be.data):t.texImage2D(i.TEXTURE_2D,Y,ke,be.width,be.height,0,ye,De,be.data)}else if(b.isDataArrayTexture)if(We){if(dt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,ke,re.width,re.height,re.depth),I)if(b.layerUpdates.size>0){const Y=_l(re.width,re.height,b.format,b.type);for(const J of b.layerUpdates){const ge=re.data.subarray(J*Y/re.data.BYTES_PER_ELEMENT,(J+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,ye,De,ge)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,De,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,re.width,re.height,re.depth,0,ye,De,re.data);else if(b.isData3DTexture)We?(dt&&t.texStorage3D(i.TEXTURE_3D,de,ke,re.width,re.height,re.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,De,re.data)):t.texImage3D(i.TEXTURE_3D,0,ke,re.width,re.height,re.depth,0,ye,De,re.data);else if(b.isFramebufferTexture){if(dt)if(We)t.texStorage2D(i.TEXTURE_2D,de,ke,re.width,re.height);else{let Y=re.width,J=re.height;for(let ge=0;ge<de;ge++)t.texImage2D(i.TEXTURE_2D,ge,ke,Y,J,0,ye,De,null),Y>>=1,J>>=1}}else if(Ze.length>0){if(We&&dt){const Y=_e(Ze[0]);t.texStorage2D(i.TEXTURE_2D,de,ke,Y.width,Y.height)}for(let Y=0,J=Ze.length;Y<J;Y++)be=Ze[Y],We?I&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ye,De,be):t.texImage2D(i.TEXTURE_2D,Y,ke,ye,De,be);b.generateMipmaps=!1}else if(We){if(dt){const Y=_e(re);t.texStorage2D(i.TEXTURE_2D,de,ke,Y.width,Y.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,De,re)}else t.texImage2D(i.TEXTURE_2D,0,ke,ye,De,re);m(b)&&f(K),Te.__version=j.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function Q(T,b,O){if(b.image.length!==6)return;const K=Pe(T,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);const j=n.get(ne);if(ne.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+O);const Te=it.getPrimaries(it.workingColorSpace),fe=b.colorSpace===zn?null:it.getPrimaries(b.colorSpace),ve=b.colorSpace===zn||Te===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const Qe=b.isCompressedTexture||b.image[0].isCompressedTexture,re=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let J=0;J<6;J++)!Qe&&!re?ye[J]=_(b.image[J],!0,s.maxCubemapSize):ye[J]=re?b.image[J].image:b.image[J],ye[J]=je(b,ye[J]);const De=ye[0],ke=r.convert(b.format,b.colorSpace),be=r.convert(b.type),Ze=E(b.internalFormat,ke,be,b.colorSpace),We=b.isVideoTexture!==!0,dt=j.__version===void 0||K===!0,I=ne.dataReady;let de=F(b,De);Ae(i.TEXTURE_CUBE_MAP,b);let Y;if(Qe){We&&dt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ze,De.width,De.height);for(let J=0;J<6;J++){Y=ye[J].mipmaps;for(let ge=0;ge<Y.length;ge++){const me=Y[ge];b.format!==ln?ke!==null?We?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,me.width,me.height,ke,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Ze,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,me.width,me.height,ke,be,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,Ze,me.width,me.height,0,ke,be,me.data)}}}else{if(Y=b.mipmaps,We&&dt){Y.length>0&&de++;const J=_e(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,de,Ze,J.width,J.height)}for(let J=0;J<6;J++)if(re){We?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ye[J].width,ye[J].height,ke,be,ye[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,ye[J].width,ye[J].height,0,ke,be,ye[J].data);for(let ge=0;ge<Y.length;ge++){const He=Y[ge].image[J].image;We?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,He.width,He.height,ke,be,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Ze,He.width,He.height,0,ke,be,He.data)}}else{We?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ke,be,ye[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ze,ke,be,ye[J]);for(let ge=0;ge<Y.length;ge++){const me=Y[ge];We?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,ke,be,me.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,Ze,ke,be,me.image[J])}}}m(b)&&f(i.TEXTURE_CUBE_MAP),j.__version=ne.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ae(T,b,O,K,ne,j){const Te=r.convert(O.format,O.colorSpace),fe=r.convert(O.type),ve=E(O.internalFormat,Te,fe,O.colorSpace),Qe=n.get(b),re=n.get(O);if(re.__renderTarget=b,!Qe.__hasExternalTextures){const ye=Math.max(1,b.width>>j),De=Math.max(1,b.height>>j);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,ve,ye,De,b.depth,0,Te,fe,null):t.texImage2D(ne,j,ve,ye,De,0,Te,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ne,re.__webglTexture,0,Fe(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ne,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,b,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){const K=b.depthTexture,ne=K&&K.isDepthTexture?K.type:null,j=M(b.stencilBuffer,ne),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Fe(b);Ie(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,j,b.width,b.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,j,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,j,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,T)}else{const K=b.textures;for(let ne=0;ne<K.length;ne++){const j=K[ne],Te=r.convert(j.format,j.colorSpace),fe=r.convert(j.type),ve=E(j.internalFormat,Te,fe,j.colorSpace),Qe=Fe(b);O&&Ie(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,ve,b.width,b.height):Ie(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(T,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(b.depthTexture);K.__renderTarget=b,(!K.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const ne=K.__webglTexture,j=Fe(b);if(b.depthTexture.format===Ni)Ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(b.depthTexture.format===Wi)Ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function we(T){const b=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){const K=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),K){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,K.removeEventListener("dispose",ne)};K.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=K}if(T.depthTexture&&!b.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(b.__webglFramebuffer,T)}else if(O){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]===void 0)b.__webglDepthbuffer[K]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[K],T,!1);else{const ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,j)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,T,!1);else{const K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(T,b,O){const K=n.get(T);b!==void 0&&ae(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&we(T)}function Ke(T){const b=T.texture,O=n.get(T),K=n.get(b);T.addEventListener("dispose",A);const ne=T.textures,j=T.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=b.version,a.memory.textures++),j){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let ve=0;ve<b.mipmaps.length;ve++)O.__webglFramebuffer[fe][ve]=i.createFramebuffer()}else O.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)O.__webglFramebuffer[fe]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Te)for(let fe=0,ve=ne.length;fe<ve;fe++){const Qe=n.get(ne[fe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Ie(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<ne.length;fe++){const ve=ne[fe];O.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const Qe=r.convert(ve.format,ve.colorSpace),re=r.convert(ve.type),ye=E(ve.internalFormat,Qe,re,ve.colorSpace,T.isXRRenderTarget===!0),De=Fe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ye,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)ae(O.__webglFramebuffer[fe][ve],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else ae(O.__webglFramebuffer[fe],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let fe=0,ve=ne.length;fe<ve;fe++){const Qe=ne[fe],re=n.get(Qe);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),Ae(i.TEXTURE_2D,Qe),ae(O.__webglFramebuffer,T,Qe,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),m(Qe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(fe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,K.__webglTexture),Ae(fe,b),b.mipmaps&&b.mipmaps.length>0)for(let ve=0;ve<b.mipmaps.length;ve++)ae(O.__webglFramebuffer[ve],T,b,i.COLOR_ATTACHMENT0,fe,ve);else ae(O.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,fe,0);m(b)&&f(fe),t.unbindTexture()}T.depthBuffer&&we(T)}function Ve(T){const b=T.textures;for(let O=0,K=b.length;O<K;O++){const ne=b[O];if(m(ne)){const j=w(T),Te=n.get(ne).__webglTexture;t.bindTexture(j,Te),f(j),t.unbindTexture()}}}const tt=[],P=[];function vt(T){if(T.samples>0){if(Ie(T)===!1){const b=T.textures,O=T.width,K=T.height;let ne=i.COLOR_BUFFER_BIT;const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(T),fe=b.length>1;if(fe)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Qe=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,ne,i.NEAREST),l===!0&&(tt.length=0,P.length=0,tt.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(tt.push(j),P.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const Qe=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Fe(T){return Math.min(s.maxSamples,T.samples)}function Ie(T){const b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(T){const b=a.render.frame;h.get(T)!==b&&(h.set(T,b),T.update())}function je(T,b){const O=T.colorSpace,K=T.format,ne=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Xi&&O!==zn&&(it.getTransfer(O)===lt?(K!==ln||ne!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),b}function _e(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=B,this.setTextureCube=G,this.rebindTextures=ze,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Ie}function Y0(i,e){function t(n,s=zn){let r;const a=it.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.BYTE;if(n===bc)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===fs)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===wc)return i.RGB;if(n===ln)return i.RGBA;if(n===Ec)return i.LUMINANCE;if(n===Rc)return i.LUMINANCE_ALPHA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===ho)return i.RED_INTEGER;if(n===Ac)return i.RG;if(n===uo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wa||n===Ea||n===Ra||n===Ta)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===La||n===Ca)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===La)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Pa||n===Fa||n===Da||n===Ia||n===ka||n===Na||n===Ua||n===za||n===Oa||n===Ba||n===Ha||n===Ga||n===Va||n===Wa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Da)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ka)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sr||n===Xa||n===Ya)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sr)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===$a||n===qa||n===Ka)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $0={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new x,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new x),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new x,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new x),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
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

}`;class j0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ut,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Xn({vertexShader:q0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Z0 extends hi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new j0,m=t.getContextAttributes();let f=null,w=null;const E=[],M=[],F=new le;let L=null;const A=new en;A.viewport=new _t;const R=new en;R.viewport=new _t;const y=[A,R],v=new fd;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=E[X];return Q===void 0&&(Q=new ia,E[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=E[X];return Q===void 0&&(Q=new ia,E[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=E[X];return Q===void 0&&(Q=new ia,E[X]=Q),Q.getHandSpace()};function U(X){const Q=M.indexOf(X.inputSource);if(Q===-1)return;const ae=E[Q];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||a),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",q);for(let X=0;X<E.length;X++){const Q=M[X];Q!==null&&(M[X]=null,E[X].disconnect(Q))}C=null,z=null,_.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",W),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(F),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ae=null,ce=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?Wi:Ni,ce=m.stencil?Vi:oi);const we={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(we),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new li(d.textureWidth,d.textureHeight,{format:ln,type:An,depthTexture:new Wc(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new li(p.framebufferWidth,p.framebufferHeight,{format:ln,type:An,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(X){for(let Q=0;Q<X.removed.length;Q++){const ae=X.removed[Q],ce=M.indexOf(ae);ce>=0&&(M[ce]=null,E[ce].disconnect(ae))}for(let Q=0;Q<X.added.length;Q++){const ae=X.added[Q];let ce=M.indexOf(ae);if(ce===-1){for(let we=0;we<E.length;we++)if(we>=M.length){M.push(ae),ce=we;break}else if(M[we]===null){M[we]=ae,ce=we;break}if(ce===-1)break}const Re=E[ce];Re&&Re.connect(ae)}}const D=new x,B=new x;function G(X,Q,ae){D.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(ae.matrixWorld);const ce=D.distanceTo(B),Re=Q.projectionMatrix.elements,we=ae.projectionMatrix.elements,ze=Re[14]/(Re[10]-1),Ke=Re[14]/(Re[10]+1),Ve=(Re[9]+1)/Re[5],tt=(Re[9]-1)/Re[5],P=(Re[8]-1)/Re[0],vt=(we[8]+1)/we[0],Fe=ze*P,Ie=ze*vt,Ee=ce/(-P+vt),je=Ee*-P;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(je),X.translateZ(Ee),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const _e=ze+Ee,T=Ke+Ee,b=Fe-je,O=Ie+(ce-je),K=Ve*Ke/T*_e,ne=tt*Ke/T*_e;X.projectionMatrix.makePerspective(b,O,K,ne,_e,T),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function te(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ae=X.far;_.texture!==null&&(_.depthNear>0&&(Q=_.depthNear),_.depthFar>0&&(ae=_.depthFar)),v.near=R.near=A.near=Q,v.far=R.far=A.far=ae,(C!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,z=v.far),A.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,v.layers.mask=A.layers.mask|R.layers.mask;const ce=X.parent,Re=v.cameras;te(v,ce);for(let we=0;we<Re.length;we++)te(Re[we],ce);Re.length===2?G(v,A,R):v.projectionMatrix.copy(A.projectionMatrix),he(X,v,ce)};function he(X,Q,ae){ae===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ae.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Za*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Se=null;function Ae(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){const ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ce=!1;ae.length!==v.cameras.length&&(v.cameras.length=0,ce=!0);for(let we=0;we<ae.length;we++){const ze=ae[we];let Ke=null;if(p!==null)Ke=p.getViewport(ze);else{const tt=u.getViewSubImage(d,ze);Ke=tt.viewport,we===0&&(e.setRenderTargetTextures(w,tt.colorTexture,d.ignoreDepthValues?void 0:tt.depthStencilTexture),e.setRenderTarget(w))}let Ve=y[we];Ve===void 0&&(Ve=new en,Ve.layers.enable(we),Ve.viewport=new _t,y[we]=Ve),Ve.matrix.fromArray(ze.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(ze.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),we===0&&(v.matrix.copy(Ve.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ce===!0&&v.cameras.push(Ve)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const we=u.getDepthInformation(ae[0]);we&&we.isValid&&we.texture&&_.init(e,we,s.renderState)}}for(let ae=0;ae<E.length;ae++){const ce=M[ae],Re=E[ae];ce!==null&&Re!==void 0&&Re.update(ce,Q,c||a)}Se&&Se(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}const Pe=new Zc;Pe.setAnimationLoop(Ae),this.setAnimationLoop=function(X){Se=X},this.dispose=function(){}}}const ei=new un,J0=new ut;function Q0(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,zc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,E,M){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Vt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Vt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const w=e.get(f),E=w.envMap,M=w.envMapRotation;E&&(m.envMap.value=E,ei.copy(M),ei.x*=-1,ei.y*=-1,ei.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),m.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(ei)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=E*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eg(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){const M=E.program;n.uniformBlockBinding(w,M)}function c(w,E){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const F=E.program;n.updateUBOMapping(w,F);const L=e.render.frame;r[w.id]!==L&&(d(w),r[w.id]=L)}function h(w){const E=u();w.__bindingPointIndex=E;const M=i.createBuffer(),F=w.__size,L=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,F,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const E=s[w.id],M=w.uniforms,F=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let L=0,A=M.length;L<A;L++){const R=Array.isArray(M[L])?M[L]:[M[L]];for(let y=0,v=R.length;y<v;y++){const C=R[y];if(p(C,L,y,F)===!0){const z=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let W=0;for(let q=0;q<U.length;q++){const D=U[q],B=_(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,z+W,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,W),W+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,E,M,F){const L=w.value,A=E+"_"+M;if(F[A]===void 0)return typeof L=="number"||typeof L=="boolean"?F[A]=L:F[A]=L.clone(),!0;{const R=F[A];if(typeof L=="number"||typeof L=="boolean"){if(R!==L)return F[A]=L,!0}else if(R.equals(L)===!1)return R.copy(L),!0}return!1}function g(w){const E=w.uniforms;let M=0;const F=16;for(let A=0,R=E.length;A<R;A++){const y=Array.isArray(E[A])?E[A]:[E[A]];for(let v=0,C=y.length;v<C;v++){const z=y[v],U=Array.isArray(z.value)?z.value:[z.value];for(let W=0,q=U.length;W<q;W++){const D=U[W],B=_(D),G=M%F,te=G%B.boundary,he=G+te;M+=te,he!==0&&F-he<B.storage&&(M+=F-he),z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=M,M+=B.storage}}}const L=M%F;return L>0&&(M+=F-L),w.__size=M,w.__cache={},this}function _(w){const E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){const E=w.target;E.removeEventListener("dispose",m);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(const w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class tg{constructor(e={}){const{canvas:t=mu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=Hn,this.toneMappingExposure=1;const M=this;let F=!1,L=0,A=0,R=null,y=-1,v=null;const C=new _t,z=new _t;let U=null;const W=new Be(0);let q=0,D=t.width,B=t.height,G=1,te=null,he=null;const Se=new _t(0,0,D,B),Ae=new _t(0,0,D,B);let Pe=!1;const X=new go;let Q=!1,ae=!1;this.transmissionResolutionScale=1;const ce=new ut,Re=new ut,we=new x,ze=new _t,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function tt(){return R===null?G:1}let P=n;function vt(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ao}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",me,!1),P===null){const k="webgl2";if(P=vt(k,S),P===null)throw vt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Fe,Ie,Ee,je,_e,T,b,O,K,ne,j,Te,fe,ve,Qe,re,ye,De,ke,be,Ze,We,dt,I;function de(){Fe=new hm(P),Fe.init(),We=new Y0(P,Fe),Ie=new sm(P,Fe,e,We),Ee=new W0(P,Fe),Ie.reverseDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),je=new pm(P),_e=new P0,T=new X0(P,Fe,Ee,_e,Ie,We,je),b=new am(M),O=new cm(M),K=new vd(P),dt=new nm(P,K),ne=new um(P,K,je,dt),j=new mm(P,ne,K,je),ke=new fm(P,Ie,T),re=new rm(_e),Te=new C0(M,b,O,Fe,Ie,dt,re),fe=new Q0(M,_e),ve=new D0,Qe=new O0(Fe),De=new tm(M,b,O,Ee,j,p,l),ye=new G0(M,j,Ie),I=new eg(P,je,Ie,Ee),be=new im(P,Fe,je),Ze=new dm(P,Fe,je),je.programs=Te.programs,M.capabilities=Ie,M.extensions=Fe,M.properties=_e,M.renderLists=ve,M.shadowMap=ye,M.state=Ee,M.info=je}de();const Y=new Z0(M,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const S=Fe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Fe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize(D,B,!1))},this.getSize=function(S){return S.set(D,B)},this.setSize=function(S,k,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=S,B=k,t.width=Math.floor(S*G),t.height=Math.floor(k*G),H===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(D*G,B*G).floor()},this.setDrawingBufferSize=function(S,k,H){D=S,B=k,G=H,t.width=Math.floor(S*H),t.height=Math.floor(k*H),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(Se)},this.setViewport=function(S,k,H,V){S.isVector4?Se.set(S.x,S.y,S.z,S.w):Se.set(S,k,H,V),Ee.viewport(C.copy(Se).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Ae)},this.setScissor=function(S,k,H,V){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,k,H,V),Ee.scissor(z.copy(Ae).multiplyScalar(G).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(S){Ee.setScissorTest(Pe=S)},this.setOpaqueSort=function(S){te=S},this.setTransparentSort=function(S){he=S},this.getClearColor=function(S){return S.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(S=!0,k=!0,H=!0){let V=0;if(S){let N=!1;if(R!==null){const se=R.texture.format;N=se===po||se===uo||se===ho}if(N){const se=R.texture.type,pe=se===An||se===oi||se===ds||se===Vi||se===lo||se===co,xe=De.getClearColor(),Me=De.getClearAlpha(),Ne=xe.r,Oe=xe.g,Le=xe.b;pe?(g[0]=Ne,g[1]=Oe,g[2]=Le,g[3]=Me,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Ne,_[1]=Oe,_[2]=Le,_[3]=Me,P.clearBufferiv(P.COLOR,0,_))}else V|=P.COLOR_BUFFER_BIT}k&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",me,!1),De.dispose(),ve.dispose(),Qe.dispose(),_e.dispose(),b.dispose(),O.dispose(),j.dispose(),dt.dispose(),I.dispose(),Te.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",To),Y.removeEventListener("sessionend",Ao),$n.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const S=je.autoReset,k=ye.enabled,H=ye.autoUpdate,V=ye.needsUpdate,N=ye.type;de(),je.autoReset=S,ye.enabled=k,ye.autoUpdate=H,ye.needsUpdate=V,ye.type=N}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function He(S){const k=S.target;k.removeEventListener("dispose",He),mt(k)}function mt(S){Ct(S),_e.remove(S)}function Ct(S){const k=_e.get(S).programs;k!==void 0&&(k.forEach(function(H){Te.releaseProgram(H)}),S.isShaderMaterial&&Te.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,H,V,N,se){k===null&&(k=Ke);const pe=N.isMesh&&N.matrixWorld.determinant()<0,xe=xh(S,k,H,V,N);Ee.setMaterial(V,pe);let Me=H.index,Ne=1;if(V.wireframe===!0){if(Me=ne.getWireframeAttribute(H),Me===void 0)return;Ne=2}const Oe=H.drawRange,Le=H.attributes.position;let et=Oe.start*Ne,rt=(Oe.start+Oe.count)*Ne;se!==null&&(et=Math.max(et,se.start*Ne),rt=Math.min(rt,(se.start+se.count)*Ne)),Me!==null?(et=Math.max(et,0),rt=Math.min(rt,Me.count)):Le!=null&&(et=Math.max(et,0),rt=Math.min(rt,Le.count));const yt=rt-et;if(yt<0||yt===1/0)return;dt.setup(N,V,xe,H,Me);let gt,nt=be;if(Me!==null&&(gt=K.get(Me),nt=Ze,nt.setIndex(gt)),N.isMesh)V.wireframe===!0?(Ee.setLineWidth(V.wireframeLinewidth*tt()),nt.setMode(P.LINES)):nt.setMode(P.TRIANGLES);else if(N.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),Ee.setLineWidth(Ce*tt()),N.isLineSegments?nt.setMode(P.LINES):N.isLineLoop?nt.setMode(P.LINE_LOOP):nt.setMode(P.LINE_STRIP)}else N.isPoints?nt.setMode(P.POINTS):N.isSprite&&nt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Fe.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ce=N._multiDrawStarts,Lt=N._multiDrawCounts,at=N._multiDrawCount,nn=Me?K.get(Me).bytesPerElement:1,di=_e.get(V).currentProgram.getUniforms();for(let Wt=0;Wt<at;Wt++)di.setValue(P,"_gl_DrawID",Wt),nt.render(Ce[Wt]/nn,Lt[Wt])}else if(N.isInstancedMesh)nt.renderInstances(et,yt,N.count);else if(H.isInstancedBufferGeometry){const Ce=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Lt=Math.min(H.instanceCount,Ce);nt.renderInstances(et,yt,Lt)}else nt.render(et,yt)};function ot(S,k,H){S.transparent===!0&&S.side===on&&S.forceSinglePass===!1?(S.side=Vt,S.needsUpdate=!0,vs(S,k,H),S.side=Wn,S.needsUpdate=!0,vs(S,k,H),S.side=on):vs(S,k,H)}this.compile=function(S,k,H=null){H===null&&(H=S),f=Qe.get(H),f.init(k),E.push(f),H.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),S!==H&&S.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();const V=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const se=N.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){const xe=se[pe];ot(xe,H,N),V.add(xe)}else ot(se,H,N),V.add(se)}),E.pop(),f=null,V},this.compileAsync=function(S,k,H=null){const V=this.compile(S,k,H);return new Promise(N=>{function se(){if(V.forEach(function(pe){_e.get(pe).currentProgram.isReady()&&V.delete(pe)}),V.size===0){N(S);return}setTimeout(se,10)}Fe.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let tn=null;function gn(S){tn&&tn(S)}function To(){$n.stop()}function Ao(){$n.start()}const $n=new Zc;$n.setAnimationLoop(gn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(S){tn=S,Y.setAnimationLoop(S),S===null?$n.stop():$n.start()},Y.addEventListener("sessionstart",To),Y.addEventListener("sessionend",Ao),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,k,R),f=Qe.get(S,E.length),f.init(k),E.push(f),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Re),ae=this.localClippingEnabled,Q=re.init(this.clippingPlanes,ae),m=ve.get(S,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){const se=M.xr.getDepthSensingMesh();se!==null&&yr(se,k,-1/0,M.sortObjects)}yr(S,k,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(te,he),Ve=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ve&&De.addToRenderList(m,S),this.info.render.frame++,Q===!0&&re.beginShadows();const H=f.state.shadowsArray;ye.render(H,S,k),Q===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=m.opaque,N=m.transmissive;if(f.setupLights(),k.isArrayCamera){const se=k.cameras;if(N.length>0)for(let pe=0,xe=se.length;pe<xe;pe++){const Me=se[pe];Co(V,N,S,Me)}Ve&&De.render(S);for(let pe=0,xe=se.length;pe<xe;pe++){const Me=se[pe];Lo(m,S,Me,Me.viewport)}}else N.length>0&&Co(V,N,S,k),Ve&&De.render(S),Lo(m,S,k);R!==null&&A===0&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(M,S,k),dt.resetDefaultState(),y=-1,v=null,E.pop(),E.length>0?(f=E[E.length-1],Q===!0&&re.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function yr(S,k,H,V){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)H=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||X.intersectsSprite(S)){V&&ze.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Re);const pe=j.update(S),xe=S.material;xe.visible&&m.push(S,pe,xe,H,ze.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||X.intersectsObject(S))){const pe=j.update(S),xe=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ze.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),ze.copy(pe.boundingSphere.center)),ze.applyMatrix4(S.matrixWorld).applyMatrix4(Re)),Array.isArray(xe)){const Me=pe.groups;for(let Ne=0,Oe=Me.length;Ne<Oe;Ne++){const Le=Me[Ne],et=xe[Le.materialIndex];et&&et.visible&&m.push(S,pe,et,H,ze.z,Le)}}else xe.visible&&m.push(S,pe,xe,H,ze.z,null)}}const se=S.children;for(let pe=0,xe=se.length;pe<xe;pe++)yr(se[pe],k,H,V)}function Lo(S,k,H,V){const N=S.opaque,se=S.transmissive,pe=S.transparent;f.setupLightsView(H),Q===!0&&re.setGlobalState(M.clippingPlanes,H),V&&Ee.viewport(C.copy(V)),N.length>0&&xs(N,k,H),se.length>0&&xs(se,k,H),pe.length>0&&xs(pe,k,H),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Co(S,k,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new li(1,1,{generateMipmaps:!0,type:Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float")?fs:An,minFilter:ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const se=f.state.transmissionRenderTarget[V.id],pe=V.viewport||C;se.setSize(pe.z*M.transmissionResolutionScale,pe.w*M.transmissionResolutionScale);const xe=M.getRenderTarget();M.setRenderTarget(se),M.getClearColor(W),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&De.render(H);const Me=M.toneMapping;M.toneMapping=Hn;const Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),Q===!0&&re.setGlobalState(M.clippingPlanes,V),xs(S,H,V),T.updateMultisampleRenderTarget(se),T.updateRenderTargetMipmap(se),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Le=0,et=k.length;Le<et;Le++){const rt=k[Le],yt=rt.object,gt=rt.geometry,nt=rt.material,Ce=rt.group;if(nt.side===on&&yt.layers.test(V.layers)){const Lt=nt.side;nt.side=Vt,nt.needsUpdate=!0,Po(yt,H,V,gt,nt,Ce),nt.side=Lt,nt.needsUpdate=!0,Oe=!0}}Oe===!0&&(T.updateMultisampleRenderTarget(se),T.updateRenderTargetMipmap(se))}M.setRenderTarget(xe),M.setClearColor(W,q),Ne!==void 0&&(V.viewport=Ne),M.toneMapping=Me}function xs(S,k,H){const V=k.isScene===!0?k.overrideMaterial:null;for(let N=0,se=S.length;N<se;N++){const pe=S[N],xe=pe.object,Me=pe.geometry,Ne=V===null?pe.material:V,Oe=pe.group;xe.layers.test(H.layers)&&Po(xe,k,H,Me,Ne,Oe)}}function Po(S,k,H,V,N,se){S.onBeforeRender(M,k,H,V,N,se),S.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(M,k,H,V,S,se),N.transparent===!0&&N.side===on&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,M.renderBufferDirect(H,k,V,N,S,se),N.side=Wn,N.needsUpdate=!0,M.renderBufferDirect(H,k,V,N,S,se),N.side=on):M.renderBufferDirect(H,k,V,N,S,se),S.onAfterRender(M,k,H,V,N,se)}function vs(S,k,H){k.isScene!==!0&&(k=Ke);const V=_e.get(S),N=f.state.lights,se=f.state.shadowsArray,pe=N.state.version,xe=Te.getParameters(S,N.state,se,k,H),Me=Te.getProgramCacheKey(xe);let Ne=V.programs;V.environment=S.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(S.isMeshStandardMaterial?O:b).get(S.envMap||V.environment),V.envMapRotation=V.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Ne===void 0&&(S.addEventListener("dispose",He),Ne=new Map,V.programs=Ne);let Oe=Ne.get(Me);if(Oe!==void 0){if(V.currentProgram===Oe&&V.lightsStateVersion===pe)return Do(S,xe),Oe}else xe.uniforms=Te.getUniforms(S),S.onBeforeCompile(xe,M),Oe=Te.acquireProgram(xe,Me),Ne.set(Me,Oe),V.uniforms=xe.uniforms;const Le=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=re.uniform),Do(S,xe),V.needsLights=yh(S),V.lightsStateVersion=pe,V.needsLights&&(Le.ambientLightColor.value=N.state.ambient,Le.lightProbe.value=N.state.probe,Le.directionalLights.value=N.state.directional,Le.directionalLightShadows.value=N.state.directionalShadow,Le.spotLights.value=N.state.spot,Le.spotLightShadows.value=N.state.spotShadow,Le.rectAreaLights.value=N.state.rectArea,Le.ltc_1.value=N.state.rectAreaLTC1,Le.ltc_2.value=N.state.rectAreaLTC2,Le.pointLights.value=N.state.point,Le.pointLightShadows.value=N.state.pointShadow,Le.hemisphereLights.value=N.state.hemi,Le.directionalShadowMap.value=N.state.directionalShadowMap,Le.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Le.spotShadowMap.value=N.state.spotShadowMap,Le.spotLightMatrix.value=N.state.spotLightMatrix,Le.spotLightMap.value=N.state.spotLightMap,Le.pointShadowMap.value=N.state.pointShadowMap,Le.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Oe,V.uniformsList=null,Oe}function Fo(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Do(S,k){const H=_e.get(S);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.batchingColor=k.batchingColor,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.instancingMorph=k.instancingMorph,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function xh(S,k,H,V,N){k.isScene!==!0&&(k=Ke),T.resetTextureUnits();const se=k.fog,pe=V.isMeshStandardMaterial?k.environment:null,xe=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Xi,Me=(V.isMeshStandardMaterial?O:b).get(V.envMap||pe),Ne=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Oe=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Le=!!H.morphAttributes.position,et=!!H.morphAttributes.normal,rt=!!H.morphAttributes.color;let yt=Hn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yt=M.toneMapping);const gt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=gt!==void 0?gt.length:0,Ce=_e.get(V),Lt=f.state.lights;if(Q===!0&&(ae===!0||S!==v)){const Dt=S===v&&V.id===y;re.setState(V,S,Dt)}let at=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Lt.state.version||Ce.outputColorSpace!==xe||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==Me||V.fog===!0&&Ce.fog!==se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==re.numPlanes||Ce.numIntersection!==re.numIntersection)||Ce.vertexAlphas!==Ne||Ce.vertexTangents!==Oe||Ce.morphTargets!==Le||Ce.morphNormals!==et||Ce.morphColors!==rt||Ce.toneMapping!==yt||Ce.morphTargetsCount!==nt)&&(at=!0):(at=!0,Ce.__version=V.version);let nn=Ce.currentProgram;at===!0&&(nn=vs(V,k,N));let di=!1,Wt=!1,Zi=!1;const pt=nn.getUniforms(),jt=Ce.uniforms;if(Ee.useProgram(nn.program)&&(di=!0,Wt=!0,Zi=!0),V.id!==y&&(y=V.id,Wt=!0),di||v!==S){Ee.buffers.depth.getReversed()?(ce.copy(S.projectionMatrix),_u(ce),xu(ce),pt.setValue(P,"projectionMatrix",ce)):pt.setValue(P,"projectionMatrix",S.projectionMatrix),pt.setValue(P,"viewMatrix",S.matrixWorldInverse);const Bt=pt.map.cameraPosition;Bt!==void 0&&Bt.setValue(P,we.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&pt.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&pt.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),v!==S&&(v=S,Wt=!0,Zi=!0)}if(N.isSkinnedMesh){pt.setOptional(P,N,"bindMatrix"),pt.setOptional(P,N,"bindMatrixInverse");const Dt=N.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),pt.setValue(P,"boneTexture",Dt.boneTexture,T))}N.isBatchedMesh&&(pt.setOptional(P,N,"batchingTexture"),pt.setValue(P,"batchingTexture",N._matricesTexture,T),pt.setOptional(P,N,"batchingIdTexture"),pt.setValue(P,"batchingIdTexture",N._indirectTexture,T),pt.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&pt.setValue(P,"batchingColorTexture",N._colorsTexture,T));const Zt=H.morphAttributes;if((Zt.position!==void 0||Zt.normal!==void 0||Zt.color!==void 0)&&ke.update(N,H,nn),(Wt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,pt.setValue(P,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(jt.envMap.value=Me,jt.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&k.environment!==null&&(jt.envMapIntensity.value=k.environmentIntensity),Wt&&(pt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Ce.needsLights&&vh(jt,Zi),se&&V.fog===!0&&fe.refreshFogUniforms(jt,se),fe.refreshMaterialUniforms(jt,V,G,B,f.state.transmissionRenderTarget[S.id]),rr.upload(P,Fo(Ce),jt,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(rr.upload(P,Fo(Ce),jt,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&pt.setValue(P,"center",N.center),pt.setValue(P,"modelViewMatrix",N.modelViewMatrix),pt.setValue(P,"normalMatrix",N.normalMatrix),pt.setValue(P,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Dt=V.uniformsGroups;for(let Bt=0,br=Dt.length;Bt<br;Bt++){const qn=Dt[Bt];I.update(qn,nn),I.bind(qn,nn)}}return nn}function vh(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function yh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,H){_e.get(S.texture).__webglTexture=k,_e.get(S.depthTexture).__webglTexture=H;const V=_e.get(S);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const H=_e.get(S);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0};const bh=P.createFramebuffer();this.setRenderTarget=function(S,k=0,H=0){R=S,L=k,A=H;let V=!0,N=null,se=!1,pe=!1;if(S){const Me=_e.get(S);if(Me.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Me.__hasExternalTextures)T.rebindTextures(S,_e.get(S.texture).__webglTexture,_e.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Le=S.depthTexture;if(Me.__boundDepthTexture!==Le){if(Le!==null&&_e.has(Le)&&(S.width!==Le.image.width||S.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}const Ne=S.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(pe=!0);const Oe=_e.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?N=Oe[k][H]:N=Oe[k],se=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?N=_e.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[H]:N=Oe,C.copy(S.viewport),z.copy(S.scissor),U=S.scissorTest}else C.copy(Se).multiplyScalar(G).floor(),z.copy(Ae).multiplyScalar(G).floor(),U=Pe;if(H!==0&&(N=bh),Ee.bindFramebuffer(P.FRAMEBUFFER,N)&&V&&Ee.drawBuffers(S,N),Ee.viewport(C),Ee.scissor(z),Ee.setScissorTest(U),se){const Me=_e.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+k,Me.__webglTexture,H)}else if(pe){const Me=_e.get(S.texture),Ne=k;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Me.__webglTexture,H,Ne)}else if(S!==null&&H!==0){const Me=_e.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Me.__webglTexture,H)}y=-1},this.readRenderTargetPixels=function(S,k,H,V,N,se,pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=_e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){Ee.bindFramebuffer(P.FRAMEBUFFER,xe);try{const Me=S.texture,Ne=Me.format,Oe=Me.type;if(!Ie.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-V&&H>=0&&H<=S.height-N&&P.readPixels(k,H,V,N,We.convert(Ne),We.convert(Oe),se)}finally{const Me=R!==null?_e.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(P.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(S,k,H,V,N,se,pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=_e.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(xe=xe[pe]),xe){const Me=S.texture,Ne=Me.format,Oe=Me.type;if(!Ie.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-V&&H>=0&&H<=S.height-N){Ee.bindFramebuffer(P.FRAMEBUFFER,xe);const Le=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Le),P.bufferData(P.PIXEL_PACK_BUFFER,se.byteLength,P.STREAM_READ),P.readPixels(k,H,V,N,We.convert(Ne),We.convert(Oe),0);const et=R!==null?_e.get(R).__webglFramebuffer:null;Ee.bindFramebuffer(P.FRAMEBUFFER,et);const rt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await gu(P,rt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Le),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,se),P.deleteBuffer(Le),P.deleteSync(rt),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,H=0){S.isTexture!==!0&&(Pi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const V=Math.pow(2,-H),N=Math.floor(S.image.width*V),se=Math.floor(S.image.height*V),pe=k!==null?k.x:0,xe=k!==null?k.y:0;T.setTexture2D(S,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,pe,xe,N,se),Ee.unbindTexture()};const Mh=P.createFramebuffer(),Sh=P.createFramebuffer();this.copyTextureToTexture=function(S,k,H=null,V=null,N=0,se=null){S.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,S=arguments[1],k=arguments[2],se=arguments[3]||0,H=null),se===null&&(N!==0?(Pi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=N,N=0):se=0);let pe,xe,Me,Ne,Oe,Le,et,rt,yt;const gt=S.isCompressedTexture?S.mipmaps[se]:S.image;if(H!==null)pe=H.max.x-H.min.x,xe=H.max.y-H.min.y,Me=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,Oe=H.min.y,Le=H.isBox3?H.min.z:0;else{const Zt=Math.pow(2,-N);pe=Math.floor(gt.width*Zt),xe=Math.floor(gt.height*Zt),S.isDataArrayTexture?Me=gt.depth:S.isData3DTexture?Me=Math.floor(gt.depth*Zt):Me=1,Ne=0,Oe=0,Le=0}V!==null?(et=V.x,rt=V.y,yt=V.z):(et=0,rt=0,yt=0);const nt=We.convert(k.format),Ce=We.convert(k.type);let Lt;k.isData3DTexture?(T.setTexture3D(k,0),Lt=P.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(T.setTexture2DArray(k,0),Lt=P.TEXTURE_2D_ARRAY):(T.setTexture2D(k,0),Lt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,k.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,k.unpackAlignment);const at=P.getParameter(P.UNPACK_ROW_LENGTH),nn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),di=P.getParameter(P.UNPACK_SKIP_PIXELS),Wt=P.getParameter(P.UNPACK_SKIP_ROWS),Zi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),P.pixelStorei(P.UNPACK_SKIP_ROWS,Oe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Le);const pt=S.isDataArrayTexture||S.isData3DTexture,jt=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const Zt=_e.get(S),Dt=_e.get(k),Bt=_e.get(Zt.__renderTarget),br=_e.get(Dt.__renderTarget);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,br.__webglFramebuffer);for(let qn=0;qn<Me;qn++)pt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(S).__webglTexture,N,Le+qn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(k).__webglTexture,se,yt+qn)),P.blitFramebuffer(Ne,Oe,pe,xe,et,rt,pe,xe,P.DEPTH_BUFFER_BIT,P.NEAREST);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||_e.has(S)){const Zt=_e.get(S),Dt=_e.get(k);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,Mh),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,Sh);for(let Bt=0;Bt<Me;Bt++)pt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Zt.__webglTexture,N,Le+Bt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Zt.__webglTexture,N),jt?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Dt.__webglTexture,se,yt+Bt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Dt.__webglTexture,se),N!==0?P.blitFramebuffer(Ne,Oe,pe,xe,et,rt,pe,xe,P.COLOR_BUFFER_BIT,P.NEAREST):jt?P.copyTexSubImage3D(Lt,se,et,rt,yt+Bt,Ne,Oe,pe,xe):P.copyTexSubImage2D(Lt,se,et,rt,Ne,Oe,pe,xe);Ee.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else jt?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Lt,se,et,rt,yt,pe,xe,Me,nt,Ce,gt.data):k.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,se,et,rt,yt,pe,xe,Me,nt,gt.data):P.texSubImage3D(Lt,se,et,rt,yt,pe,xe,Me,nt,Ce,gt):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,se,et,rt,pe,xe,nt,Ce,gt.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,se,et,rt,gt.width,gt.height,nt,gt.data):P.texSubImage2D(P.TEXTURE_2D,se,et,rt,pe,xe,nt,Ce,gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,at),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,nn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,di),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Zi),se===0&&k.generateMipmaps&&P.generateMipmap(Lt),Ee.unbindTexture()},this.copyTextureToTexture3D=function(S,k,H=null,V=null,N=0){return S.isTexture!==!0&&(Pi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,S=arguments[2],k=arguments[3],N=arguments[4]||0),Pi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,H,V,N)},this.initRenderTarget=function(S){_e.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){L=0,A=0,R=null,Ee.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const st=Math.PI/180;function ni(i,e,t){return Math.max(e,Math.min(t,i))}const wo={front:16250092,back:2897221,spineRidge:4543080,faceFront:16250092,leftUpper:2455250,leftLower:5416954,rightUpper:9082534,rightLower:12766166,joint:1316896,thumbAccent:16777215,rotStripe:1778738,heelDark:1975600,subtleSeam:13683649},nh={front:1013358,back:1265226,spineRidge:3003583,faceFront:15261384,leftUpper:889992,leftLower:3003583,rightUpper:1013358,rightLower:6220500,joint:1120295,thumbAccent:15793658,rotStripe:1265226,heelDark:988970,subtleSeam:10090212};function ng(i){const t=(ni(i,45,125)-75)/50;return{lenScale:1+t*.09,girthScale:1+t*.34}}function ih(i,e,t){const n=ni(i,150,205),s=ni(e,45,125),r=ni(t,150,215),a=ni(n/175,.84,1.18),o=s/Math.pow(n/100,2),l=ni(.76+(o-18.5)*.032,.76,1.38),c=ni(r/n,.88,1.14);return{lenScale:a,girthScale:l,armLenScale:c}}function qe(i){const{lenScale:e,girthScale:t}=ng(i);return{kg:i,lenScale:e,girthScale:t,chestHalfDepth:.14*t*e,chestHalfWidth:.216*t*e,pelvisHalfDepth:.127*t*e,pelvisHalfWidth:.186*t*e,thighRadius:.102*t*e,shinRadius:.076*t*e,upperArmRadius:.07*t*e,forearmRadius:.06*t*e,headRadius:.105*(.68+.32*t)*e,upperArmLen:.285*e,forearmLen:.26*e,thighLen:.415*e,shinLen:.395*e}}function Yn(i){const{lenScale:e,girthScale:t,armLenScale:n}=ih(i.heightCm,i.weightKg,i.wingspanCm);return{kg:i.weightKg,lenScale:e,girthScale:t,chestHalfDepth:.14*t*e,chestHalfWidth:.216*t*e,pelvisHalfDepth:.127*t*e,pelvisHalfWidth:.186*t*e,thighRadius:.102*t*e,shinRadius:.076*t*e,upperArmRadius:.07*t*e,forearmRadius:.06*t*e,headRadius:.105*(.68+.32*t)*e,upperArmLen:.285*e*n,forearmLen:.26*e*n,thighLen:.415*e,shinLen:.395*e}}function $t(i,e=.48,t=.05){return new Rn({color:i,roughness:e,metalness:t,transparent:!1,opacity:1})}function ps(i,e,t,n,s=0,r=Math.PI*2,a=26){const o=i.map(([h,u])=>new le(Math.max(8e-4,u),h)),l=new _r(o,a,s,r);l.scale(e,1,t),l.computeVertexNormals();const c=new Ue(l,n);return c.castShadow=!0,c.receiveShadow=!0,c}function sa(i,e,t,n,s,r=22){const a=new $e;return a.add(ps(i,e,t,n,-Math.PI/2,Math.PI,r)),a.add(ps(i,e,t,s,Math.PI/2,Math.PI,r)),a}function Ht(i,e){const t=new Ue(new Oi(i,22,16),e);return t.castShadow=!0,t.receiveShadow=!0,t}function js(i,e,t,n,s,r,a,o,l,c){const h=-e,u=-i+t,d=h-u,p=[[u,.002],[u+.005,a*.92],[u+.02,a],[h-d*(1-r*.5),(s+a)*.54],[h-d*r,s],[h-d*(r*.45),(n+s)*.54],[h-.02,n],[h-.005,n*.92],[h,.002]];return ps(p,o,l,c,0,Math.PI*2,24)}function Gl(i){const e=t=>({x:t.x,y:t.y,z:t.z});return{pelvis:e(i.pelvis),chest:e(i.chest),neck:e(i.neck),head:e(i.head),shoulderR:e(i.shoulderR),elbowR:e(i.elbowR),wristR:e(i.wristR),thumbTipR:e(i.thumbTipR),shoulderL:e(i.shoulderL),elbowL:e(i.elbowL),wristL:e(i.wristL),hipR:e(i.hipR),kneeR:e(i.kneeR),ankleR:e(i.ankleR),heelR:e(i.heelR),toeR:e(i.toeR),hipL:e(i.hipL),kneeL:e(i.kneeL),ankleL:e(i.ankleL)}}class pr{constructor(e=wo){$(this,"root",new $e);$(this,"joints");$(this,"groundMarkers",[]);$(this,"tmpVec",new x);$(this,"girthGroupsXZ",[]);$(this,"upperArmVisGroups",[]);$(this,"forearmVisGroups",[]);$(this,"jointBalls",[]);$(this,"currentKg",75);$(this,"profileKey","");$(this,"envelope",qe(75));const t=$t(e.front,.48,.03),n=$t(e.back,.56,.06),s=$t(e.faceFront??e.front,.46,.03),r=$t(e.spineRidge,.46,.08),a=$t(e.leftUpper,.46,.06),o=$t(e.leftLower,.44,.05),l=$t(e.rightUpper,.46,.08),c=$t(e.rightLower,.42,.06),h=$t(e.joint,.4,.16),u=$t(e.thumbAccent,.34,.04),d=$t(e.rotStripe,.38,.14),p=$t(e.heelDark,.46,.1),g=$t(e.subtleSeam,.58,.02),_=new $e;this.root.add(_);const m=new $e,f=[[-.095,.01],[-.08,.138],[-.022,.174],[.048,.168],[.098,.146],[.108,.01]];m.add(sa(f,1.08,.74,t,n)),_.add(m),this.girthGroupsXZ.push(m);for(const Q of[-1,1]){const ae=Ht(.074,h);ae.position.set(Q*.112,-.028,0),m.add(ae),this.jointBalls.push(ae)}const w=new $e;w.position.set(0,.088,0),_.add(w);const E=new $e;w.add(E),this.girthGroupsXZ.push(E);const M=new Ue(new ci(.136,.136,.064,26).scale(1.06,1,.72),h);M.position.set(0,.008,0),M.castShadow=!0,M.receiveShadow=!0,E.add(M);const F=[[.028,.01],[.04,.142],[.125,.15],[.22,.178],[.318,.202],[.386,.186],[.418,.12],[.428,.01]];E.add(sa(F,1.08,.7,t,n,24));for(const Q of[-1,1]){const ae=Ht(.078,t);ae.scale.set(1.22,.72,.34),ae.position.set(Q*.082,.314,.095),E.add(ae)}const L=new Ue(new Qt(.008,.12,4,8),g);L.position.set(0,.306,.128),E.add(L);for(let Q=0;Q<4;Q++){const ae=new Ue(new Kt(.036,.054,.024),r);ae.position.set(0,.11+Q*.078,-.126),ae.castShadow=!0,E.add(ae)}const A=new $e;A.position.set(0,.424,0),w.add(A);const R=Ht(.066,h);A.add(R),this.jointBalls.push(R);const y=new $e;y.add(ps([[.004,.066],[.055,.06],[.104,.062]],1,1.02,s)),y.add(ps([[.004,.067],[.055,.061],[.104,.063]],1,1.03,n,Math.PI/2,Math.PI,18)),A.add(y),this.girthGroupsXZ.push(y);const v=new $e;v.position.set(0,.168,.012),A.add(v);const C=[[-.102,.004],[-.086,.058],[-.036,.086],[.026,.096],[.086,.092],[.122,.064],[.136,.004]];v.add(sa(C,.96,1.12,s,n,24));const z=new Ue(new Qt(.013,.042,6,12),s);z.position.set(0,.004,.104),z.rotation.x=-.3,z.castShadow=!0;const U=Ht(.017,s);U.scale.set(.95,.8,1.24),U.position.set(0,-.016,.124);const W=Ht(.036,s);W.scale.set(1.18,.82,.96),W.position.set(0,-.08,.048);const q=new Ue(new Qt(.01,.08,6,12),g);q.rotation.z=Math.PI/2,q.position.set(0,.028,.095),q.scale.set(1,1,.68),v.add(z,U,W,q);const D=Ht(.025,a);D.scale.set(.46,1.18,.78),D.position.set(.092,.002,-.006);const B=Ht(.025,l);B.scale.set(.46,1.18,.78),B.position.set(-.092,.002,-.006),v.add(D,B);const G=Q=>{const ae=Q==="L"?1:-1,ce=Q==="L"?a:l,Re=Q==="L"?o:c,we=new $e;we.position.set(ae*.236,.346,0),w.add(we);const ze=Ht(.07,h);we.add(ze),this.jointBalls.push(ze);const Ke=new $e,Ve=Ht(.074,ce);Ve.scale.set(.95,1.12,.94),Ve.position.set(ae*.01,-.044,0),Ke.add(Ve),Ke.add(js(.285,.01,.01,.066,.072,.44,.056,.96,1.06,ce)),we.add(Ke),this.upperArmVisGroups.push(Ke);const tt=new $e;tt.position.set(0,-.285,0),we.add(tt);const P=Ht(.056,h);tt.add(P),this.jointBalls.push(P);const vt=new $e;tt.add(vt);const Fe=new $e;if(Fe.add(js(.26,.008,.008,.055,.061,.32,.046,.96,1.06,Re)),Q==="R"){const K=new Ue(new Kt(.028,.214,.024),d);K.position.set(0,-.13,.056),K.castShadow=!0,Fe.add(K)}vt.add(Fe),this.forearmVisGroups.push(Fe);const Ie=new $e;Ie.position.set(0,-.26,0),vt.add(Ie);const Ee=Ht(.042,h);Ie.add(Ee),this.jointBalls.push(Ee);const je=new Ue(new Kt(.036,.092,.084),Re);je.position.set(0,-.052,0),je.castShadow=!0,je.receiveShadow=!0,Ie.add(je);const _e=new Ue(new Qt(.018,.052,6,12),Re);_e.rotation.x=Math.PI/2,_e.scale.set(.96,1,1.15),_e.position.set(0,-.108,0),_e.castShadow=!0,Ie.add(_e);const T=new $e;T.position.set(-ae*.006,-.028,.044),T.rotation.x=.72;const b=new Ue(new Qt(.018,.038,8,12),Q==="R"?d:Re);b.position.set(0,-.026,.02),b.rotation.x=.35,b.castShadow=!0;const O=new Ue(new Oi(.021,16,12),u);return O.position.set(0,-.052,.038),O.castShadow=!0,T.add(b,O),Ie.add(T),{shoulder:we,elbow:tt,forearmTwist:vt,wrist:Ie,thumbTipR:O}},te=G("R"),he=G("L"),Se=Q=>{const ae=Q==="L"?1:-1,ce=Q==="L"?a:l,Re=Q==="L"?o:c,we=new $e;we.position.set(ae*.112,-.028,0),_.add(we);const ze=new $e;ze.add(js(.415,.012,.012,.098,.104,.36,.074,.96,1.07,ce)),we.add(ze),this.girthGroupsXZ.push(ze);const Ke=new $e;Ke.position.set(0,-.415,0),we.add(Ke);const Ve=Ht(.07,h);Ke.add(Ve),this.jointBalls.push(Ve);const tt=new $e;Ke.add(tt);const P=new $e;P.add(js(.395,.01,.01,.07,.078,.28,.052,.94,1.08,Re));const vt=Ht(.065,Re);if(vt.scale.set(.88,1.62,.98),vt.position.set(0,-.132,-.026),P.add(vt),Q==="R"){const K=new Ue(new Kt(.026,.285,.022),d);K.position.set(0,-.2,.062),K.castShadow=!0,P.add(K)}tt.add(P),this.girthGroupsXZ.push(P);const Fe=new $e;Fe.position.set(0,-.395,0),tt.add(Fe);const Ie=Ht(.049,h);Fe.add(Ie),this.jointBalls.push(Ie);const Ee=new Ue(new Oi(.046,18,14),p);Ee.scale.set(.94,.88,1.32),Ee.position.set(0,-.03,-.048),Ee.castShadow=!0,Fe.add(Ee);const je=new xt;je.position.set(0,-.032,-.095),Fe.add(je);const _e=new Ue(new Qt(.038,.12,8,14),Re);_e.rotation.x=Math.PI/2,_e.scale.set(1.08,.72,1),_e.position.set(0,-.036,.044),_e.castShadow=!0,_e.receiveShadow=!0,Fe.add(_e);const T=new Ue(new Oi(.046,18,12),Re);T.scale.set(1.06,.52,1.32),T.position.set(0,-.038,.126),T.castShadow=!0;const b=new Ue(new Qt(.017,.056,8,12),u);b.rotation.z=Math.PI/2,b.scale.set(.92,1,1.22),b.position.set(0,-.032,.166),b.castShadow=!0,Fe.add(T,b);const O=new xt;return O.position.set(0,-.032,.185),Fe.add(O),{hip:we,knee:Ke,tibiaTwist:tt,ankle:Fe,heelMark:je,toeMark:O}},Ae=Se("R"),Pe=Se("L");this.joints={pelvis:_,spine:w,neck:A,head:v,shoulderR:te.shoulder,elbowR:te.elbow,forearmTwistR:te.forearmTwist,wristR:te.wrist,thumbTipR:te.thumbTipR,shoulderL:he.shoulder,elbowL:he.elbow,forearmTwistL:he.forearmTwist,wristL:he.wrist,hipR:Ae.hip,kneeR:Ae.knee,tibiaTwistR:Ae.tibiaTwist,ankleR:Ae.ankle,heelMarkR:Ae.heelMark,toeMarkR:Ae.toeMark,hipL:Pe.hip,kneeL:Pe.knee,tibiaTwistL:Pe.tibiaTwist,ankleL:Pe.ankle};const X=(Q,ae,ce,Re)=>{const we=new xt;we.position.set(ae,ce,Re),Q.add(we),this.groundMarkers.push(we)};X(_,0,-.02,-.13),X(_,0,-.105,0),X(w,0,.3,-.145),X(w,0,.3,.145),X(v,0,.02,-.112),X(v,0,.02,.112),X(te.elbow,0,-.02,-.056),X(he.elbow,0,-.02,-.056),X(te.wrist,0,-.075,0),X(he.wrist,0,-.075,0),X(Ae.knee,0,-.02,.072),X(Pe.knee,0,-.02,.072),X(Ae.knee,0,-.14,-.088),X(Pe.knee,0,-.14,-.088),X(Ae.ankle,0,-.068,-.052),X(Ae.ankle,0,-.06,.145),X(Pe.ankle,0,-.068,-.052),X(Pe.ankle,0,-.06,.145)}setBodyWeight(e){const t=Math.max(45,Math.min(125,e));if(!this.profileKey&&Math.abs(t-this.currentKg)<.05)return;this.profileKey="",this.currentKg=t,this.envelope=qe(t);const{lenScale:n,girthScale:s}=this.envelope;this.root.scale.setScalar(n);for(const o of this.girthGroupsXZ)o.scale.set(s,1,s);for(const o of this.upperArmVisGroups)o.scale.set(s,1,s);for(const o of this.forearmVisGroups)o.scale.set(s,1,s);this.joints.elbowR.position.y=-.285,this.joints.elbowL.position.y=-.285,this.joints.wristR.position.y=-.26,this.joints.wristL.position.y=-.26;const r=.45+.55*s;this.joints.shoulderR.position.x=-.236*r,this.joints.shoulderL.position.x=.236*r,this.joints.hipR.position.x=-.112*r,this.joints.hipL.position.x=.112*r;const a=.78+.22*s;for(const o of this.jointBalls)o.scale.setScalar(a);this.root.updateMatrixWorld(!0)}setBodyProfile(e){const t=`${Math.round(e.heightCm)}_${Math.round(e.weightKg)}_${Math.round(e.wingspanCm)}`;if(this.profileKey===t)return;this.profileKey=t,this.currentKg=-1;const{lenScale:n,girthScale:s,armLenScale:r}=ih(e.heightCm,e.weightKg,e.wingspanCm);this.envelope=Yn(e),this.root.scale.setScalar(n);for(const l of this.girthGroupsXZ)l.scale.set(s,1,s);for(const l of this.upperArmVisGroups)l.scale.set(s,r,s);for(const l of this.forearmVisGroups)l.scale.set(s,r,s);this.joints.elbowR.position.y=-.285*r,this.joints.elbowL.position.y=-.285*r,this.joints.wristR.position.y=-.26*r,this.joints.wristL.position.y=-.26*r;const a=.45+.55*s;this.joints.shoulderR.position.x=-.236*a,this.joints.shoulderL.position.x=.236*a,this.joints.hipR.position.x=-.112*a,this.joints.hipL.position.x=.112*a;const o=.78+.22*s;for(const l of this.jointBalls)l.scale.setScalar(o);this.root.updateMatrixWorld(!0)}applyBlendedFrame(e){const t=1/this.envelope.lenScale;this.root.position.set(e.position.x,0,e.position.z),this.joints.pelvis.position.set(0,e.position.y*t,0);const n=(r,a)=>{const o=e.quaternions[r];a.quaternion.set(o[0],o[1],o[2],o[3])},s=this.joints;n("pelvis",s.pelvis),n("spine",s.spine),n("neck",s.neck),n("shoulderR",s.shoulderR),n("elbowR",s.elbowR),n("forearmTwistR",s.forearmTwistR),n("wristR",s.wristR),n("shoulderL",s.shoulderL),n("elbowL",s.elbowL),n("forearmTwistL",s.forearmTwistL),n("wristL",s.wristL),n("hipR",s.hipR),n("kneeR",s.kneeR),n("tibiaTwistR",s.tibiaTwistR),n("ankleR",s.ankleR),n("hipL",s.hipL),n("kneeL",s.kneeL),n("tibiaTwistL",s.tibiaTwistL),n("ankleL",s.ankleL),this.root.updateMatrixWorld(!0)}getEnvelope(){return this.envelope}getLimbChain(e){const t=this.envelope;switch(e){case"armR":return{parent:this.joints.spine,upper:this.joints.shoulderR,mid:this.joints.elbowR,end:this.joints.wristR,L1:t.upperArmLen,L2:t.forearmLen,isLeg:!1};case"armL":return{parent:this.joints.spine,upper:this.joints.shoulderL,mid:this.joints.elbowL,end:this.joints.wristL,L1:t.upperArmLen,L2:t.forearmLen,isLeg:!1};case"legR":return{parent:this.joints.pelvis,upper:this.joints.hipR,mid:this.joints.kneeR,end:this.joints.ankleR,L1:t.thighLen,L2:t.shinLen,isLeg:!0};case"legL":return{parent:this.joints.pelvis,upper:this.joints.hipL,mid:this.joints.kneeL,end:this.joints.ankleL,L1:t.thighLen,L2:t.shinLen,isLeg:!0}}}applyPose(e){this.applyPlacement({pose:e,offset:{x:0,y:0,z:0},groundMode:"mat"})}applyPlacement(e){const t=e.pose,n=this.joints,s=1/this.envelope.lenScale;if(this.root.position.set(e.offset.x,0,e.offset.z),n.pelvis.position.set(0,0,0),n.pelvis.rotation.set((t.pelvisTilt-90)*st,t.pelvisTurn*st,t.pelvisSide*st,"YXZ"),n.spine.rotation.set(t.spineFlex*st,(t.spineTurn??0)*st,0,"YXZ"),n.neck.rotation.set(t.neckFlex*st,(t.neckTurn??0)*st,0,"YXZ"),n.shoulderR.rotation.set(-t.shoulderFlexR*st,t.shoulderTwistR*st,t.shoulderAbductR*st,"XZY"),n.elbowR.rotation.set(-t.elbowFlexR*st,0,0),n.forearmTwistR.rotation.set(0,-t.forearmTwistR*st,0),n.wristR.rotation.set(-t.wristFlexR*st,0,0),n.shoulderL.rotation.set(-t.shoulderFlexL*st,t.shoulderTwistL*st,t.shoulderAbductL*st,"XZY"),n.elbowL.rotation.set(-t.elbowFlexL*st,0,0),n.forearmTwistL.rotation.set(0,t.forearmTwistL*st,0),n.wristL.rotation.set(-t.wristFlexL*st,0,0),n.hipR.rotation.set(-t.hipFlexR*st,t.hipTwistR*st,t.hipAbductR*st,"XZY"),n.kneeR.rotation.set(t.kneeFlexR*st,0,0),n.tibiaTwistR.rotation.set(0,-t.tibiaTwistR*st,0),n.ankleR.rotation.set(t.ankleFlexR*st,0,0),n.hipL.rotation.set(-t.hipFlexL*st,t.hipTwistL*st,t.hipAbductL*st,"XZY"),n.kneeL.rotation.set(t.kneeFlexL*st,0,0),n.tibiaTwistL.rotation.set(0,t.tibiaTwistL*st,0),n.ankleL.rotation.set(t.ankleFlexL*st,0,0),this.root.updateMatrixWorld(!0),e.groundMode==="mat"){const r=this.getMinGroundY();Number.isFinite(r)&&(n.pelvis.position.y=(.002-r+e.offset.y)*s),this.root.updateMatrixWorld(!0)}else e.groundMode==="pin_contact"?(n.pelvis.position.y=e.offset.y*s,this.root.updateMatrixWorld(!0)):(n.pelvis.position.y=e.offset.y*s,this.root.updateMatrixWorld(!0),this.clampToMat(.002))}translateWorld(e,t,n){this.root.position.x+=e,this.root.position.z+=n,this.joints.pelvis.position.y+=t/this.envelope.lenScale,this.root.updateMatrixWorld(!0)}getMinGroundY(){this.root.updateMatrixWorld(!0);let e=1/0;for(const t of this.groundMarkers)t.getWorldPosition(this.tmpVec),this.tmpVec.y<e&&(e=this.tmpVec.y);return e}clampToMat(e=.002){const t=this.getMinGroundY();Number.isFinite(t)&&t<e&&(this.joints.pelvis.position.y+=(e-t)/this.envelope.lenScale,this.root.updateMatrixWorld(!0))}getLandmarks(){this.root.updateMatrixWorld(!0);const e=g=>g.getWorldPosition(new x),t=g=>g.getWorldQuaternion(new zt),n=e(this.joints.shoulderR),s=e(this.joints.elbowR),r=e(this.joints.wristR),a=e(this.joints.thumbTipR),o=e(this.joints.hipR),l=e(this.joints.kneeR),c=e(this.joints.ankleR),h=e(this.joints.heelMarkR),u=e(this.joints.toeMarkR),d=(g,_)=>{const m=g.clone().sub(_);return m.lengthSq()>1e-6?m.normalize():new x(0,1,0)},p=new x(0,.24,0).applyQuaternion(t(this.joints.spine)).multiplyScalar(this.envelope.lenScale);return{pelvis:e(this.joints.pelvis),chest:e(this.joints.spine).add(p),neck:e(this.joints.neck),head:e(this.joints.head),shoulderR:n,elbowR:s,wristR:r,thumbTipR:a,shoulderL:e(this.joints.shoulderL),elbowL:e(this.joints.elbowL),wristL:e(this.joints.wristL),hipR:o,kneeR:l,ankleR:c,heelR:h,toeR:u,hipL:e(this.joints.hipL),kneeL:e(this.joints.kneeL),ankleL:e(this.joints.ankleL),pelvisQuat:t(this.joints.pelvis),spineQuat:t(this.joints.spine),neckQuat:t(this.joints.neck),shoulderRQuat:t(this.joints.shoulderR),elbowRQuat:t(this.joints.elbowR),kneeRQuat:t(this.joints.kneeR),upperArmMidR:n.clone().lerp(s,.56),upperArmDirR:d(s,n),forearmDirR:d(r,s),thighDirR:d(l,o),shinDirR:d(c,l),thumbDirR:d(a,r)}}}const sh=Math.PI/180;function ls(i,e,t){return Math.max(e,Math.min(t,i))}function Z(i,e,t,n,s=142){i.root.updateMatrixWorld(!0);const r=i.getLimbChain(e),a=r.upper.getWorldPosition(new x),o=r.parent.getWorldQuaternion(new zt),l=r.L1,c=r.L2,h=t.clone().sub(a),u=h.length(),d=u>1e-5?h.clone().multiplyScalar(1/u):new x(0,-1,0),p=Math.abs(l-c)+.032,g=(l+c)*.992,_=ls(u,p,g),m=ls((l*l+_*_-c*c)/(2*l*_),-1,1),f=Math.sqrt(Math.max(0,1-m*m)),w=ls((l*l+c*c-_*_)/(2*l*c),-1,1),E=s*sh,M=ls(Math.PI-Math.acos(w),.05,E),F=n.clone().sub(a),L=F.clone().addScaledVector(d,-F.dot(d));L.lengthSq()<1e-6&&(L.set(0,1,0).addScaledVector(d,-d.y),L.lengthSq()<1e-6&&L.set(1,0,0).addScaledVector(d,-d.x)),L.normalize();const A=a.clone().addScaledVector(d,l*m).addScaledVector(L,l*f),R=a.clone().addScaledVector(d,_),y=A.clone().sub(a).normalize(),v=R.clone().sub(A).normalize(),C=y.clone().negate();let z;r.isLeg?z=L.clone().addScaledVector(y,-L.dot(y)):(z=v.clone().addScaledVector(y,-v.dot(y)),z.lengthSq()<1e-6&&(z=L.clone().negate())),z.lengthSq()<1e-6&&z.set(0,0,1).addScaledVector(C,-C.z),z.normalize();const U=new x().crossVectors(C,z);U.lengthSq()<1e-6&&U.set(1,0,0),U.normalize(),z.crossVectors(U,C).normalize();const W=new zt().setFromRotationMatrix(new ut().makeBasis(U,C,z));r.upper.quaternion.copy(o.clone().invert().multiply(W)),r.mid.rotation.set(r.isLeg?M:-M,0,0),i.root.updateMatrixWorld(!0)}function ig(i,e,t,n,s){i.root.updateMatrixWorld(!0);const r=i.getLimbChain(e),a=r.upper.getWorldPosition(new x),o=r.parent.getWorldQuaternion(new zt),l=t.clone().sub(a);if(l.lengthSq()<1e-6)return;l.normalize();const c=l.clone().negate(),h=s.clone().sub(a),u=h.clone().addScaledVector(l,-h.dot(l));u.lengthSq()<1e-6&&u.set(0,1,0),u.normalize();const d=new x().crossVectors(c,u).normalize();u.crossVectors(d,c).normalize();const p=new zt().setFromRotationMatrix(new ut().makeBasis(d,c,u));r.upper.quaternion.copy(o.clone().invert().multiply(p));const g=ls(n,0,145)*sh;r.mid.rotation.set(r.isLeg?g:-g,0,0),i.root.updateMatrixWorld(!0)}const ji={no_threat:"尚未形成威胁",forming:"控制成形，收掉余量即可完成",gap_escapable:"支点有缺口，对方可逃",over_limit:"超过组织耐受，现在就该拍、该放",silent_risk:"静默风险：还不怎么痛，结构已超限"},sg={joint:{primary:"疼痛",secondary:"损伤"},choke:{primary:"血流受阻",secondary:"失神风险"},wrestling:{primary:"破衡程度",secondary:"摔倒把握"},pin:{primary:"压迫感",secondary:"锁困稳度"}};function ee(i,e,t){return Math.max(e,Math.min(t,i))}const rh={tight:.44,average:.56,flexible:.68};function gs(i,e){let t=0;for(const n of i)e.has(n.id)&&(t+=n.weight);return ee(t,0,100)}function _s(i,e){const t=ee(i,45,125),n=ee(e,45,125),s=ee(t/n,.36,2.78),r=Math.log2(s);return{ratio:s,logDiff:r,weightDriveMult:ee(1+r*.44,.52,1.52),defResistMult:ee(1-r*.52,.52,1.68),jointWeightFactor:ee(.76+(1+r*.24)*.24,.72,1.3),jointDefResistMult:ee(Math.pow(n/t,.75),.55,1.95),heavyMassBonus:ee((t-75)/50*.35,-.2,.35)}}function rg(i){const{values:e,enabledFulcrums:t,fulcrums:n,grip:s,body:r}=i,a=ee(e.straighten??62,0,100),o=ee(e.thumbDeg??0,-90,90),l=ee(e.bendResist??20,0,100),c=ee(e.hipPush??54,0,100),h=ee(e.tightness??78,0,100),u=_s(r.attackerKg,r.defenderKg),d=gs(n,t),p=t.has("hip_wedge"),g=t.has("knees_pinch"),_=t.has("leg_chest"),m=ee(h*.6+d*.4,0,100),f=Number(ee(2.45*s.leverRatio*(.45+.55*(p?1:.35))*(.72+.28*(m/100)),.7,3.6).toFixed(1)),w=Math.abs(o)*Math.PI/180,E=ee(Math.cos(w*.92),.14,1),M=p?c/100:0,F=ee(a/100*.72+M*.48,0,1.25),L=.24+.86*(m/100);let A=0;p||(A+=.46),g||(A+=.16),_||(A+=.18),A+=(1-E)*(.42+(1-s.escapeResist)*.25),A=ee(A,0,.82);const R=ee(1-(a-15)/80,.08,1),y=ee(l/100*R*u.jointDefResistMult*.42*(1.2-s.escapeResist*.35),0,.76),v=F*s.gripFactor*u.jointWeightFactor*L*E,C=ee(v*(1-A)-y*.68,0,1),z=ee(Math.pow(C,.74)*10.6,0,10),U=rh[r.flexibility],W=C<=U?C/U*2.2:2.2+Math.pow((C-U)/(1-U),1.12)*7.8,q=ee(W,0,10),D=!p||d<95||h<55||Math.abs(o)>=52||u.logDiff<-.55&&h<84;let B=0;D&&(B=Math.round(ee((p?0:62)+(g?0:22)+(_?0:24)+(h<55?(55-h)*.7:0)+(Math.abs(o)>=52?26:0)+(u.logDiff<-.55?20:0),18,92)));let G="no_threat",te="先把压腕伸直度与支点调到位，感受受力变化。";return q>=7.2?(G="over_limit",te="肘部前囊与尺侧副韧带已超耐受，训练中应立刻拍垫、松手。"):z>=6.8&&q>=5.2&&!D?(G="over_limit",te="支点闭合且痛感强烈，继续加压将伤及肘部韧带，应立刻收力。"):D&&(a>=25||c>=25)?(G="gap_escapable",p?u.logDiff<-.55?te="体重劣势明显（对方力量更强），必须把控制紧密度拉至 85% 以上才能靠杠杆封死。":Math.abs(o)>=52?te="拇指偏离朝天角度过大，受力打不到肘窝正中，容易被顺势翻滚卸力。":h<55?te="控制紧密度偏低、余量过大，对方有机会屈肘抱手或翻身。":te="支点未完全闭合（膝夹或压胸缺失），对方仍有逃脱空间。":te="缺少“髋顶肘后”核心支点，肘尖无支撑，可转拇指翻身抽手逃脱。"):C<.24?(G="no_threat",te=a<45&&l>40?"肘部仍较弯、肱二头肌处于强势区，对方可以屈肘抱手顶住。":"当前压腕或髋顶推力度较小，肘关节仍处于安全活动余量内。"):(G="forming",te="三支点已就位、逃脱被封堵；继续微收余量或轻顶髋部即可完成。"),{pain:Number(z.toFixed(1)),damage:Number(q.toFixed(1)),slackElim:Math.round(m),fulcrumClosed:Math.round(d),jointStress:C,leverageMultiplier:f,defenderEffectiveResist:y,canEscape:D,escapeReliefPct:B,verdict:G,verdictText:ji[G],detailNote:te,targetStructureLabel:"右肘尺侧副韧带 (UCL) / 前关节囊"}}function Eo(i){const e=_s(i.body.attackerKg,i.body.defenderKg),t=gs(i.fulcrums,i.enabledFulcrums),n=i.enabledFulcrums.has(i.keyFulcrumId),s=ee(i.tightness,0,100),r=ee(s*.6+t*.4,0,100),a=.24+.86*(r/100);let o=0;for(const M of i.fulcrums)i.enabledFulcrums.has(M.id)||(o+=M.weight/100*(M.id===i.keyFulcrumId?1.05:.78));o=ee(o,0,.82);const l=ee(i.resist/100*ee(i.resistLeverage,.12,1)*e.jointDefResistMult*.42*(1.2-i.grip.escapeResist*.35),0,.76),h=ee(i.primaryDrive/100*.68+i.secondaryDrive/100*.48,0,1.25)*i.grip.gripFactor*e.jointWeightFactor*a,u=ee(h*(1-o)-l*.66,0,1),d=Number(ee(i.baseLever*i.grip.leverRatio*(n?1:.58)*(.7+.3*(r/100)),.7,3.8).toFixed(1)),p=ee(Math.pow(u,.76)*10.5,0,10),g=rh[i.body.flexibility],_=ee(u<=g?u/g*2.1:2.1+Math.pow((u-g)/(1-g),1.14)*7.9,0,10),m=!n||t<95||s<55||e.logDiff<-.55&&s<84,f=m?Math.round(ee((100-t)*.82+(n?0:28)+(s<55?(55-s)*.65:0)+(e.logDiff<-.55?18:0),20,92)):0;let w="no_threat",E=i.notes.noThreat;return _>=7.2||p>=6.8&&_>=5.2&&!m?(w="over_limit",E=i.notes.overLimit):m&&(i.primaryDrive>=22||i.secondaryDrive>=25)?(w="gap_escapable",E=n?e.logDiff<-.55?"体重劣势较大，对手可硬撑逃脱；需拉高紧密度并闭死三支点。":s<55?i.notes.looseGap:i.notes.otherGap:i.notes.keyGap):u<.24?(w="no_threat",E=i.notes.noThreat):(w="forming",E=i.notes.forming),{pain:Number(p.toFixed(1)),damage:Number(_.toFixed(1)),slackElim:Math.round(r),fulcrumClosed:Math.round(t),jointStress:u,leverageMultiplier:d,defenderEffectiveResist:l,canEscape:m,escapeReliefPct:f,verdict:w,verdictText:ji[w],detailNote:E,targetStructureLabel:i.targetStructureLabel}}function ag(i){const{values:e,enabledFulcrums:t,fulcrums:n,grip:s,body:r}=i,a=ee(e.kneeLock??86,0,100),o=ee(e.heelTwist??16,0,45),l=ee(e.rollEscape??18,0,100),c=ee(e.tightness??84,0,100),h=_s(r.attackerKg,r.defenderKg),u=gs(n,t),d=t.has("knee_line"),p=t.has("hip_block"),g=t.has("heel_cup"),_=ee(c*.48+a*.24+u*.28,0,100);let m=0;d||(m+=.44),p||(m+=.26),g||(m+=.34),m=ee(m,0,.86);const f=o/45,w=d?.55+.45*(a/100):.22,E=og(d,p,a,c),M=(E?l/100*.58:l/100*.1)*h.jointDefResistMult,L=ee(f*1.18*(.45+.55*w),0,1.25)*s.gripFactor*h.jointWeightFactor*(.3+.78*(_/100)),A=ee(L*(1-m)-M,0,1),R=r.flexibility==="tight"?.07:r.flexibility==="flexible"?-.07:0,y=ee(Math.pow(A,1.38)*6.4,0,10),v=ee(Math.pow(ee(A+R,0,1),.86)*11.4,0,10),C=E||!g,z=C?Math.round(ee((d?0:58)+(p?0:32)+(g?0:36)+(a<55?(55-a)*.65:0)+(c<55?(55-c)*.55:0),22,94)):0;let U="no_threat",W="先把膝线夹稳、足跟杯扣好，观察小腿相对大腿外旋时的痛感与损伤差。";v>=7.2?(U="over_limit",W="膝部 ACL/MCL 示意负荷已严重超限，内侧足跟勾绝不可发力硬拧，立刻拍垫松手。"):v>=4.4&&y<4.5&&g&&d?(U="silent_risk",W="痛感尚不强烈，但膝线封死后的扭转已让 ACL/MCL 进入高风险区，训练中必须提前拍垫！"):C&&f>=.16?(U="gap_escapable",d?p?g?W="膝线夹持或紧密度偏低，仍有顺势翻滚逃脱窗口。":W="足跟未杯扣到位，脚跟容易藏起脱钩。":W="髋部未封挡旋转，受技者顺势翻滚即可大幅卸掉小腿扭力。":W="缺少“膝线夹腿”，受技者可以抽回膝盖、顺扭转方向翻滚卸力。"):A<.22?(U="no_threat",W="扭转角度或控制紧密度尚低，膝关节目前仍在余量范围内。"):(U="forming",W="膝线与足跟控制成形；教学演示只需微调即可体会“不痛先伤”的风险。");const q=Number(ee(2.9*s.leverRatio*(d?1:.48)*(.72+.28*(_/100)),.8,3.9).toFixed(1));return{pain:Number(y.toFixed(1)),damage:Number(v.toFixed(1)),slackElim:Math.round(_),fulcrumClosed:Math.round(u),jointStress:A,leverageMultiplier:q,defenderEffectiveResist:ee(M,0,.72),canEscape:C,escapeReliefPct:z,verdict:U,verdictText:ji[U],detailNote:W,targetStructureLabel:"右膝前交叉韧带 (ACL) / 内侧副韧带 (MCL)"}}function og(i,e,t,n){return!i||!e||t<55||n<55}function ah(i){const e=_s(i.body.attackerKg,i.body.defenderKg),t=gs(i.fulcrums,i.enabledFulcrums),n=i.enabledFulcrums.has(i.keyFulcrumId),s=ee(i.squeeze*.6+t*.4,0,100);let r=0;for(const f of i.fulcrums)i.enabledFulcrums.has(f.id)||(r+=f.weight/100*.72);r=ee(r,0,.78);const a=i.assistEnabled?i.assist/100*.3:0,o=ee(i.depth/100*.56+i.squeeze/100*.44+a,0,1.25),l=ee(1-(i.depth-20)/75,.14,1),c=ee(i.resist/100*l*e.jointDefResistMult*.4*(1.15-i.grip.escapeResist*.32),0,.72),h=ee(o*i.grip.gripFactor*e.jointWeightFactor*(.28+.78*(s/100))*(1-r)-c*.62,0,1),u=ee(Math.pow(h,.85)*10.6,0,10),d=ee(h<.35?h*4.5:1.58+Math.pow((h-.35)/.65,1.08)*8.42,0,10),p=!n||t<92||i.squeeze<50||i.depth<42||e.logDiff<-.6&&i.squeeze<80,g=p?Math.round(ee((100-t)*.78+(i.squeeze<50?(50-i.squeeze)*.65:0)+(i.depth<42?(42-i.depth)*.7:0)+(e.logDiff<-.6?18:0),18,90)):0;let _="no_threat",m=i.notes.noThreat;return d>=7||u>=7.6&&!p?(_="over_limit",m=i.notes.overLimit):p&&(i.depth>=28||i.squeeze>=28)?(_="gap_escapable",m=n?i.notes.looseGap:i.notes.keyGap):h<.24?(_="no_threat",m=i.notes.noThreat):(_="forming",m=i.notes.forming),{pain:Number(u.toFixed(1)),damage:Number(d.toFixed(1)),slackElim:Math.round(s),fulcrumClosed:Math.round(t),jointStress:h,leverageMultiplier:Number(ee(2.2*i.grip.leverRatio*(.75+.25*(s/100)),.8,3.2).toFixed(1)),defenderEffectiveResist:c,canEscape:p,escapeReliefPct:g,verdict:_,verdictText:ji[_],detailNote:m,targetStructureLabel:i.targetStructureLabel}}function vr(i){const e=_s(i.body.attackerKg,i.body.defenderKg),t=gs(i.fulcrums,i.enabledFulcrums),n=i.enabledFulcrums.has(i.keyFulcrumId),s=ee(i.tightness*.56+t*.44,0,100);let r=0;for(const f of i.fulcrums)i.enabledFulcrums.has(f.id)||(r+=f.weight/100*(f.id===i.keyFulcrumId?1:.72));r=ee(r,0,.8);const a=ee(i.resist/100*e.defResistMult*.36*(1.2-i.grip.escapeResist*.34),0,.72),l=ee(i.driveA/100*.44+i.driveB/100*.38,0,1.05)*i.grip.gripFactor*e.weightDriveMult*(.32+.74*(s/100))*(1-r)-a*(i.tightness>72&&t>=95?.38:.78),c=ee(l,0,1),h=ee(c*9.5+(i.mode==="pin"?e.heavyMassBonus:0),0,10),u=ee(c*9.6+(t>=95?.35:-.75)-(e.logDiff<-.55?.8:0),0,10),d=e.logDiff<-.55&&i.tightness<86,p=!n||t<92||i.tightness<55||i.resist>=70&&i.tightness<72||d,g=p?Math.round(ee((100-t)*.8+(n?0:24)+(i.tightness<55?(55-i.tightness)*.6:0)+(i.resist>=70&&i.tightness<72?18:0)+(d?26:0),18,92)):0;let _="no_threat",m=i.notes.noThreat;return p&&(i.driveA>=20||i.driveB>=20)?(_="gap_escapable",n?d?m="对方体重远超施技者，起桥/后抛阻力极强；需拉紧控制并随时变换角度。":i.tightness<55?m=i.notes.looseGap:m=i.notes.otherGap:m=i.notes.keyGap):c<.28?(_="no_threat",m=i.notes.noThreat):(_="forming",m=i.notes.forming),{pain:Number(h.toFixed(1)),damage:Number(u.toFixed(1)),slackElim:Math.round(s),fulcrumClosed:Math.round(t),jointStress:c*.82,leverageMultiplier:Number(ee((i.mode==="wrestling"?2.1:1.9)*i.grip.leverRatio*(.7+.3*(s/100)),.8,3.2).toFixed(1)),defenderEffectiveResist:a,canEscape:p,escapeReliefPct:g,verdict:_,verdictText:ji[_],detailNote:m,targetStructureLabel:i.targetStructureLabel}}const oh={id:"armbar",category:"submission",phaseBadge:"锁",name:"十字固",shortLabel:"锁·十字固",subtitle:"肘关节超伸锁 · 完整双人实体（跨脸腿 + 夹臂 + 髋顶肘后 + 双手抓腕）",metricMode:"joint",collisionMode:"joint_lock",targetAnatomy:"elbow_ucl",defaultShowAttacker:!0,transitions:[{targetId:"mount_pin",label:"返回骑乘"},{targetId:"triangle",label:"三角绞"}],sliders:[{id:"straighten",label:"压腕伸直度",min:0,max:100,step:1,defaultValue:62,unit:"",leftHint:"肘弯约 90°",rightHint:"略超过伸直",description:"压住手腕让前臂绕肘球铰转动，越直对方肱二头肌越使不上劲。",formatValue:i=>{const e=Math.round(ie(88,-10,i/100));return`${Math.round(i)}%（约 ${e<0?"超伸 "+Math.abs(e):"屈 "+e}°）`}},{id:"thumbDeg",label:"拇指朝向",min:-90,max:90,step:1,defaultValue:0,unit:"°",leftHint:"朝内偏 -90°",rightHint:"朝外偏 +90°",description:"0° 为拇指朝天；转得越偏，力量越打不到肘关节上。",formatValue:i=>`${i>0?"+":""}${Math.round(i)}° ${Rh(i)}`},{id:"bendResist",label:"对方屈肘抵抗",min:0,max:100,step:1,defaultValue:20,unit:"",leftHint:"放松 0",rightHint:"全力回弯 100",description:"模拟受技者拼命屈肘抱手；手臂越接近伸直，这项抵抗越没用。",formatValue:i=>`${Math.round(i)}`},{id:"hipPush",label:"髋部顶推",min:0,max:100,step:1,defaultValue:54,unit:"",leftHint:"不顶推 0",rightHint:"全力上顶 100",description:"垫块/髋部从肘后向上顶起支点，放大肘超伸杠杆力。",requiresFulcrum:"hip_wedge",disabledReason:"「髋顶肘后」支点已移除，顶推力落空（点下方塞回即可恢复）",formatValue:i=>`${Math.round(i)}`},{id:"tightness",label:"控制紧密度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"松散 0%",rightHint:"贴紧 100%",description:"双膝夹臂与腿压头胸贴紧程度，直接决定消掉多少活动余量。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"hip_wedge",name:"髋顶肘后",shortTag:"髋顶 45",weight:45,defaultEnabled:!0,description:"最核心支点：顶死肘后方，移除后顶推失效且可翻身抽肘。"},{id:"knees_pinch",name:"双膝夹臂",shortTag:"夹臂 25",weight:25,defaultEnabled:!0,description:"夹住上臂两侧限制左右摆动，不遮挡肘部观察视线。"},{id:"leg_chest",name:"腿压头胸",shortTag:"压胸 30",weight:30,defaultEnabled:!0,description:"右腿横压对方头脸与胸口，防对方坐起压垛。"}],grips:[{id:"two_on_one",name:"二控一",gripFactor:1.15,leverRatio:1,escapeResist:.85,effectText:"双手抓牢手腕最远端，力臂最长、最难被转拇指挣脱。"},{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.04,leverRatio:.86,escapeResist:.78,effectText:"前臂近端扣合快、稳，但施力点略近肘关节，杠杆稍短。"},{id:"c_clamp",name:"单手 C 型",gripFactor:.72,leverRatio:.92,escapeResist:.42,effectText:"只用单手按腕，省力有限且很容易被对手转拇指或屈肘抢回。"}],defaultGripId:"two_on_one",defaultTightnessForSeal:86,sealOverrides:{thumbDeg:0,bendResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"有支点缺口或余量过大：演示中受技者会转拇指、侧翻身体并屈肘抽手逃出。",escapeBlockedDesc:"三支点闭合且控制紧实：演示中只能小幅挣扎，滚不动、受力不会下降。",targetStructureLabel:"右肘尺侧副韧带 (UCL) / 前关节囊",targetStructureDesc:"跨过肘球铰内前侧的实体发光条：黄 → 橙 → 红表示受力攀升。痛感通常先到，给足拍垫预警。",cameras:{iso:{position:{x:1.75,y:1.82,z:2.1},target:{x:-.22,y:.36,z:-.34}},front:{position:{x:-.18,y:1.02,z:2.65},target:{x:-.18,y:.42,z:-.02}},side:{position:{x:-2.65,y:.82,z:-.04},target:{x:-.18,y:.42,z:-.04}},top:{position:{x:-.18,y:2.88,z:.28},target:{x:-.18,y:.28,z:0}},closeup:{position:{x:-1.16,y:1.02,z:.95},target:{x:-.22,y:.56,z:-.08}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return rg({values:i,enabledFulcrums:e,fulcrums:this.fulcrums,grip:s,body:n})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.hipPush??54)/100,0,1),o=ee((i.tightness??78)/100,0,1),l=e.has("hip_wedge"),c={pose:Th(i,e),offset:{x:0,y:0,z:0},groundMode:"mat"},h=l?-(s.chestHalfWidth+r.pelvisHalfDepth+ie(.1,.04,o)):-(s.chestHalfWidth+r.pelvisHalfDepth+.36),u={pose:oe({pelvisTilt:58-a*14,pelvisTurn:90,spineFlex:16,neckFlex:14,hipFlexR:86,hipAbductR:-18,kneeFlexR:88,hipFlexL:86,hipAbductL:18,kneeFlexL:88}),offset:{x:h,y:l?a*.04:0,z:-.44},groundMode:"mat"};return{defender:c,attacker:u}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=i.getLandmarks(),o=n.has("leg_chest"),l=n.has("knees_pinch"),c=ee((t.tightness??78)/100,0,1),h=o?new x(a.shoulderL.x+.14,.08,a.head.z+.02):new x(a.shoulderR.x-.36,.14,a.head.z-.24);Z(e,"legL",h,new x(a.shoulderR.x-.06,r.chestHalfDepth*2+.32,a.head.z+.04));const u=l?ie(.05,0,c):.22;Z(e,"legR",new x(a.shoulderL.x+.14,.075,a.chest.z+.1),new x(a.shoulderR.x-.02,r.chestHalfDepth*2+.28+u,a.chest.z+.14));const d=e.getMinGroundY();Number.isFinite(d)&&e.translateWorld(0,.002-d,0),Z(e,"armR",a.wristR.clone().add(new x(-.02,-.02,.04)),new x(a.wristR.x-.32,a.wristR.y-.06,a.wristR.z+.18)),Z(e,"armL",a.wristR.clone().add(new x(-.02,.02,-.04)),new x(a.wristR.x-.32,a.wristR.y-.04,a.wristR.z-.18))},computePadLayout(i,e,t){const n=(t.tightness??78)/100,s=(t.hipPush??54)/100;return[{id:"hip_wedge",label:"髋顶肘后",colorHex:1013358,labelBg:"#0b554f",size:{x:.16,y:.085,z:.13},position:{x:i.elbowR.x-.04,y:i.elbowR.y-.075+s*.04,z:i.elbowR.z-.115}},{id:"knees_pinch",label:"夹臂",colorHex:165063,labelBg:"#0369a1",size:{x:.068,y:.115,z:.13},position:{x:i.shoulderR.x+(i.elbowR.x-i.shoulderR.x)*.36,y:i.shoulderR.y+(i.elbowR.y-i.shoulderR.y)*.36,z:i.shoulderR.z+(i.elbowR.z-i.shoulderR.z)*.36},pairSpreadX:.172-n*.048},{id:"leg_chest",label:"腿压头胸",colorHex:4405450,labelBg:"#312e81",size:{x:.38,y:.082,z:.105},position:{x:i.chest.x+.02,y:i.chest.y+.23-n*.045,z:i.chest.z-.14}}]},escapeArrowAnchor(i){return{x:i.wristR.x+.04,y:i.wristR.y+.02,z:i.wristR.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const l=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:l*3.2,forearmTwistR:(e.thumbDeg??0)+l*4.5,elbowFlexR:ie(88,-10,(e.straighten??62)/100)+Math.abs(l)*2.2},escaped:!1}}const s=e.straighten??62,r=e.thumbDeg??0,a=e.hipPush??54,o=r<0?-78:78;return{sliderOverrides:{straighten:ie(s,12,n),thumbDeg:ie(r,o,Math.min(1,n*1.2)),hipPush:ie(a,8,n),bendResist:ie(e.bendResist??20,88,n)},poseOverlay:{pelvisSide:ie(0,o>0?46:-46,n),pelvisTurn:ie(0,o>0?18:-18,n)},escaped:!0}}},lh="机制主要为双侧颈部血管受压（颈动脉窦为次要因素）。几秒内就可能失去意识，对方拍垫或没反应立刻松开。",eo={id:"rnc",category:"submission",phaseBadge:"绞",name:"裸绞",shortLabel:"绞·裸绞",subtitle:"拿背血流绞：肘尖对准下巴正下方 · 夹合两侧颈部血管（绝无倒计时）",metricMode:"choke",chokeSafetyNote:lh,targetAnatomy:"neck_vascular",collisionMode:"guard_choke",defaultShowAttacker:!0,transitions:[{targetId:"snapdown_bodylock",label:"返回拉头抱腰"},{targetId:"kimura",label:"返回木村锁"}],sliders:[{id:"depth",label:"环颈深度",min:0,max:100,step:1,defaultValue:64,unit:"%",leftHint:"卡在脸颊/下巴",rightHint:"肘尖正对喉下",description:"肘窝对准下巴正中下方才能让上臂和前臂同时压实左右颈部血管。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"夹合紧度",min:0,max:100,step:1,defaultValue:66,unit:"%",leftHint:"留有大缝",rightHint:"双肘收紧",description:"不是硬拉脖子，而是像剪刀一样把双肘往胸前收紧消除颈周缝隙。",formatValue:i=>`${Math.round(i)}%`},{id:"headPush",label:"后手压头",min:0,max:100,step:1,defaultValue:60,unit:"%",leftHint:"未推后脑",rightHint:"前推贴实",description:"辅助手滑到后脑向前轻推，闭合前后间隙。",requiresFulcrum:"rear_hand_head",disabledReason:"「后手压头」支点已移除，对方可抬头向后仰脱出。",formatValue:i=>`${Math.round(i)}%`},{id:"chinTuck",label:"对方收下巴抓臂",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"颈部暴露",rightHint:"死收下巴",description:"下巴收紧贴胸能拖延环颈深度；一旦腕臂钻进下巴下方，防御力急剧下降。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"rear_hand_head",name:"后手压头",shortTag:"压头 35",weight:35,defaultEnabled:!0,description:"核心支点之一：封住后脑防仰头逃跑。"},{id:"chest_back",name:"胸贴背",shortTag:"贴背 30",weight:30,defaultEnabled:!0,description:"胸口顶实对方背脊消除纵向滑动空间。"},{id:"back_hooks",name:"双脚钩腿",shortTag:"双钩 35",weight:35,defaultEnabled:!0,description:"控制髋部不让对方滑背贴垫逃脱。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.15,leverRatio:1,escapeResist:.88,effectText:"经典背后裸绞手掌叠扣肱二头肌并后手扶枕，夹合效率最高。"},{id:"blade",name:"腕骨刀锋",gripFactor:1.06,leverRatio:.96,escapeResist:.78,effectText:"前臂桡侧骨缘收紧（短臂裸绞 / RNC Variation），切入极快。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{depth:82,headPush:76,chinTuck:18},escapeSafetyNote:"锁已经成型时不要硬挣，立刻拍垫；绞技演示不设倒计时。",escapeOpenDesc:"去掉「后手压头」或「双脚钩腿」：对方可收下巴、抓臂并背往垫面滑出。",escapeBlockedDesc:"三支点闭合：双侧颈部血管受压显著，现实训练中几秒内即可能失神，须立刻松开！",targetStructureLabel:"双侧颈部血管（颈动脉窦为次要因素）",targetStructureDesc:"高亮条显示颈柱左右两侧受压情况，不是压碎气管；几秒内就可能失去意识。",cameras:{iso:{position:{x:-2.05,y:1.62,z:2.02},target:{x:0,y:.62,z:-.05}},front:{position:{x:0,y:.96,z:2.55},target:{x:0,y:.65,z:-.05}},side:{position:{x:-2.42,y:.92,z:-.05},target:{x:0,y:.65,z:-.05}},top:{position:{x:0,y:2.95,z:.3},target:{x:0,y:.56,z:-.05}},closeup:{position:{x:-.96,y:1.15,z:.92},target:{x:0,y:.76,z:-.02}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return ah({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"rear_hand_head",grip:s,body:n,depth:i.depth??64,squeeze:i.tightness??66,assist:i.headPush??60,assistEnabled:e.has("rear_hand_head"),resist:i.chinTuck??26,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"双侧颈部血管严重受压，几秒内就可能失去意识，立刻拍垫并松手！",keyGap:"缺少“后手压头”，对方能抬头后仰、抓臂拉出空间。",looseGap:"双肘夹合或钩腿偏松，对方有机会背往地面滑逃。",noThreat:"环颈深度与夹合紧度尚浅，血管尚未明显受阻。",forming:"控制已成形，继续微收双肘即可成绞（真实训练中拍垫立即松开）。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=e.has("rear_hand_head"),o=e.has("chest_back"),l=s.chestHalfDepth+r.chestHalfDepth+(o?.05:.24),c={pose:oe({pelvisTilt:88,spineFlex:8+(a?10:-4),neckFlex:10,hipFlexR:84,hipAbductR:-22,kneeFlexR:72,hipFlexL:84,hipAbductL:22,kneeFlexL:72}),offset:{x:0,y:0,z:l*.5},groundMode:"mat"},h={pose:oe({pelvisTilt:88,spineFlex:o?10:-2,hipFlexR:88,hipAbductR:-32,kneeFlexR:82,hipFlexL:88,hipAbductL:32,kneeFlexL:82}),offset:{x:0,y:0,z:-l*.5},groundMode:"mat"};return{defender:c,attacker:h}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("rear_hand_head"),c=n.has("back_hooks"),h=ee((t.depth??64)/100,0,1);Z(e,"armR",new x(a.neck.x+r.headRadius*.95,a.neck.y+.04,a.neck.z+r.headRadius*.42),new x(a.neck.x-.16,a.neck.y-.04,a.neck.z+r.headRadius+.24-h*.08));const u=l?new x(a.head.x-.02,a.head.y+.04,a.head.z-r.headRadius*.72):new x(o.shoulderL.x+.18,o.chest.y+.08,o.chest.z+.12);Z(e,"armL",u,new x(a.head.x+r.headRadius+.26,a.head.y+.12,a.head.z-.04));const d=c?r.pelvisHalfWidth+.06:r.pelvisHalfWidth+.24;Z(e,"legR",new x(-d,.14,a.kneeR.z-.12),new x(-d-.14,.28,a.pelvis.z+.12)),Z(e,"legL",new x(d,.14,a.kneeL.z-.12),new x(d+.14,.28,a.pelvis.z+.12)),Z(i,"armR",new x(a.neck.x-.04,a.neck.y-.06,a.neck.z+.16),new x(a.shoulderR.x-.28,a.chest.y,a.chest.z+.2)),Z(i,"armL",new x(a.neck.x+.08,a.neck.y-.06,a.neck.z+.16),new x(a.shoulderL.x+.28,a.chest.y,a.chest.z+.2));const p=e.getMinGroundY();Number.isFinite(p)&&e.translateWorld(0,.002-p,0)},computePadLayout(i){return[{id:"rear_hand_head",label:"后手压头",colorHex:1013358,labelBg:"#0b554f",size:{x:.18,y:.1,z:.12},position:{x:i.head.x,y:i.head.y+.04,z:i.head.z-.18}},{id:"chest_back",label:"胸贴背",colorHex:4405450,labelBg:"#312e81",size:{x:.28,y:.18,z:.12},position:{x:i.chest.x,y:i.chest.y+.04,z:i.chest.z-.2}},{id:"back_hooks",label:"双钩",colorHex:165063,labelBg:"#0369a1",size:{x:.09,y:.12,z:.14},position:{x:i.pelvis.x,y:i.pelvis.y+.02,z:i.pelvis.z+.18},pairSpreadX:.24}]},escapeArrowAnchor(i){return{x:i.neck.x+.22,y:i.neck.y+.1,z:i.neck.z+.08}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{neckTurn:s*6},escaped:!1}}return{sliderOverrides:{depth:ie(e.depth??64,18,n),tightness:ie(e.tightness??66,22,n),chinTuck:ie(e.chinTuck??26,92,n)},poseOverlay:{pelvisTilt:ie(88,42,n),neckFlex:ie(8,28,n)},defenderOffsetDelta:{z:.28*n},escaped:!0}}},ch={id:"triangle",category:"submission",phaseBadge:"绞",name:"三角绞",shortLabel:"绞·三角绞",subtitle:"标准四字三角锁：小腿横锁后颈 + 膝窝扣脚踝 + 一手在内一手在外（两段式防穿模逃脱）",metricMode:"choke",chokeSafetyNote:lh,targetAnatomy:"neck_vascular",collisionMode:"guard_choke",defaultShowAttacker:!0,transitions:[{targetId:"mount_pin",label:"返回骑乘"},{targetId:"armbar",label:"十字固"}],sliders:[{id:"angleLock",label:"锁腿切角与扣踝",min:0,max:100,step:1,defaultValue:64,unit:"%",leftHint:"正面直对",rightHint:"切角扣死腿弯",description:"向一侧切角并让右腿弯真实扣住左脚踝（不是脚背），左小腿横切紧贴后颈。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"双膝夹紧",min:0,max:100,step:1,defaultValue:66,unit:"%",leftHint:"膝盖张开",rightHint:"夹紧压颈",description:"收紧双膝挤压受技者内侧右肩顶死右侧颈动脉。",formatValue:i=>`${Math.round(i)}%`},{id:"pullHead",label:"双手拉头",min:0,max:100,step:1,defaultValue:58,unit:"%",leftHint:"放开头部",rightHint:"下拽破姿",description:"双臂从膝盖外侧绕回扣住后脑下拽，阻止对方抬头立直脊柱。",requiresFulcrum:"pull_crown",disabledReason:"「双手拉头」支点已移除，对方可抬头立起姿势泄力。",formatValue:i=>`${Math.round(i)}%`},{id:"postureUp",label:"对方抬头立姿",min:0,max:100,step:1,defaultValue:24,unit:"%",leftHint:"被拉低头",rightHint:"挺胸抬头",description:"经典三角绞逃脱第一要领：外侧手顶髋、抬头立直脊柱。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"figure4_legs",name:"腿弯扣踝",shortTag:"扣踝 40",weight:40,defaultEnabled:!0,description:"核心支点：左小腿横锁后颈，右膝弯扣住左脚踝闭合四字三角形。"},{id:"shoulder_choke",name:"对方右肩挤颈",shortTag:"挤肩 35",weight:35,defaultEnabled:!0,description:"被困右臂横拉过胸前，其自身右肩峰顶住另一侧颈部血管。"},{id:"pull_crown",name:"双手拉头",shortTag:"拉头 25",weight:25,defaultEnabled:!0,description:"从腿外侧绕回压住后枕破坏姿势。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.85,effectText:"双手扣拉后枕破姿稳定，配合四字腿锁快速闭合。"},{id:"c_clamp",name:"单手拉头",gripFactor:.82,leverRatio:.88,escapeResist:.56,effectText:"单手拉头力量有限，对方更容易抬头挣脱。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{angleLock:82,pullHead:76,postureUp:18},escapeSafetyNote:"锁已经成型时不要硬挣，立刻拍垫；绞技演示不设倒计时。",escapeOpenDesc:"去掉「腿弯扣踝」或「双手拉头」：演示会先解开双腿外展，再抬头后撤抽身（零脚穿腹）。",escapeBlockedDesc:"四字腿锁闭合、一手在内挤颈：双侧颈动脉受压升高，拍垫即松！",targetStructureLabel:"双侧颈部血管（颈动脉窦为次要因素）",targetStructureDesc:"一侧由施技者左大腿压迫，另一侧由受技者被困的右肩峰挤压闭合。",cameras:{iso:{position:{x:-2.25,y:1.68,z:2.15},target:{x:0,y:.5,z:.02}},front:{position:{x:0,y:.96,z:2.65},target:{x:0,y:.52,z:.02}},side:{position:{x:-2.65,y:.82,z:.02},target:{x:0,y:.5,z:.02}},top:{position:{x:0,y:2.85,z:.18},target:{x:0,y:.48,z:.02}},closeup:{position:{x:-1.12,y:1.05,z:.92},target:{x:0,y:.62,z:0}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return ah({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"figure4_legs",grip:s,body:n,depth:i.angleLock??64,squeeze:i.tightness??66,assist:i.pullHead??58,assistEnabled:e.has("pull_crown"),resist:i.postureUp??24,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"双侧颈部血管严重受压，几秒内就可能失去意识，立刻拍垫并松开！",keyGap:"缺少“腿弯扣踝”，三角形未闭合，对方抽头或堆压即可逃脱。",looseGap:"双膝夹紧或拉头不足，对方可以抬头立姿解除压迫。",noThreat:"切角与夹膝尚未成形，仍留有呼吸与血流空间。",forming:"四字三角形闭合且右肩挤颈，切角微夹即可成绞（拍垫立刻松腿）。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.angleLock??64)/100,0,1),o=ee((i.pullHead??58)/100,0,1),l=ee((i.postureUp??24)/100,0,1),c=e.has("pull_crown"),h=ie(34,62,c?o*(1-l*.5):.25),u=s.chestHalfDepth+r.pelvisHalfDepth+.14,d={pose:oe({pelvisTilt:100+h,pelvisTurn:180,spineFlex:ie(18,34,c?o*(1-l*.5):.3),neckFlex:18,hipFlexR:92,hipAbductR:-24,kneeFlexR:118,hipFlexL:92,hipAbductL:24,kneeFlexL:118}),offset:{x:0,y:0,z:u*.58},groundMode:"mat"},p={pose:oe({pelvisTilt:-26,pelvisTurn:a*22,spineFlex:26,neckFlex:18,hipFlexR:102,hipAbductR:-18,kneeFlexR:96,hipFlexL:102,hipAbductL:18,kneeFlexL:96}),offset:{x:0,y:0,z:-u*.42},groundMode:"mat"};return{defender:d,attacker:p}},applyPostPoseIK(i,e,t,n,s,r){const a=qe(s.defenderKg),o=qe(s.attackerKg),l=n.has("pull_crown"),c=n.has("figure4_legs"),h=n.has("shoulder_choke"),u=r?.canEscape?ee(r.t,0,1):0,d=c?ee(u/.42,0,1):Math.max(.45,ee(u/.42,0,1)),p=ee((u-.35)/.65,0,1);p>0&&i.translateWorld(0,0,p*.44);const g=i.getLandmarks(),_=e.getLandmarks(),m=h?new x(g.chest.x-.14,g.chest.y-.06,g.chest.z-.1):new x(g.chest.x+.04,g.chest.y-.1,g.chest.z-.08);Z(i,"armR",m,new x(g.chest.x+.12,g.chest.y-.28,g.chest.z-.14)),Z(i,"armL",new x(_.pelvis.x-o.pelvisHalfWidth-.24,Math.max(.08,g.pelvis.y*.35),_.pelvis.z+.08),new x(g.shoulderL.x-.38,g.shoulderL.y+.04,g.shoulderL.z-.06));const f=new x(g.neck.x-a.headRadius-.09,g.neck.y-.02,g.neck.z-a.headRadius*.85),w=new x(_.pelvis.x+o.pelvisHalfWidth+.44,.22,g.pelvis.z-.14),E=f.clone().lerp(w,d),M=new x(g.neck.x+a.headRadius+.22,g.neck.y+.2,g.neck.z+.08).lerp(new x(_.hipL.x+.42,.48,_.hipL.z),d);Z(e,"legL",E,M,134);const F=e.getLandmarks();if(c&&d<.99){const v=F.ankleL.clone().add(new x(-.01,-.01,.04)),C=new x(_.pelvis.x-o.pelvisHalfWidth-.34,.34,g.pelvis.z-.22),z=v.lerp(C,d),U=ie(118,62,d);ig(e,"legR",z,U,new x(z.x-.22,z.y+.28,z.z+.3))}else Z(e,"legR",new x(_.pelvis.x-o.pelvisHalfWidth-.46,.2,g.pelvis.z-.16),new x(_.hipR.x-.42,.46,_.hipR.z),118);const L=ee((t.pullHead??58)/100,0,1),A=l&&d<.6?new x(g.head.x-.09,g.head.y+.06,g.head.z-a.headRadius*.55):new x(_.shoulderR.x-.22,.14,_.chest.z),R=l&&d<.6?new x(g.head.x+.09,g.head.y+.06,g.head.z-a.headRadius*.55):new x(_.shoulderL.x+.22,.14,_.chest.z);Z(e,"armR",A,new x(g.shoulderL.x-a.chestHalfWidth-.38,g.head.y+.22+L*.06,_.chest.z)),Z(e,"armL",R,new x(g.shoulderR.x+a.chestHalfWidth+.38,g.head.y+.22+L*.06,_.chest.z)),i.clampToMat(.002);const y=e.getMinGroundY();Number.isFinite(y)&&e.translateWorld(0,.002-y,0)},computePadLayout(i){return[{id:"figure4_legs",label:"腿弯扣踝",colorHex:1013358,labelBg:"#0b554f",size:{x:.26,y:.09,z:.14},position:{x:i.neck.x,y:i.neck.y+.06,z:i.neck.z-.14}},{id:"shoulder_choke",label:"右肩挤颈",colorHex:165063,labelBg:"#0369a1",size:{x:.14,y:.12,z:.14},position:{x:i.shoulderR.x,y:i.shoulderR.y+.06,z:i.shoulderR.z-.06}},{id:"pull_crown",label:"双手拉头",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.09,z:.12},position:{x:i.head.x,y:i.head.y+.14,z:i.head.z-.02}}]},escapeArrowAnchor(i){return{x:i.head.x+.22,y:i.head.y+.1,z:i.head.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisTilt:118+s*3},escaped:!1}}return{sliderOverrides:{angleLock:ie(e.angleLock??64,14,n),pullHead:ie(e.pullHead??58,8,n),postureUp:ie(e.postureUp??24,96,n)},poseOverlay:{pelvisTilt:ie(124,86,ee((i-.35)/.65,0,1)),spineFlex:ie(18,-4,n)},escaped:!0}}},hh={id:"inside_heel_hook",category:"submission",phaseBadge:"锁",name:"内侧足跟勾",shortLabel:"锁·内侧足跟勾",subtitle:"完整双人实体鞍位/411 腿缠 · 静默撕裂曲线（定稿前请找懂腿锁教练确认方向）",metricMode:"joint",collisionMode:"joint_lock",targetAnatomy:"knee_acl_mcl",defaultShowAttacker:!0,transitions:[{targetId:"double_leg",label:"返回抱腿摔"},{targetId:"kneebar",label:"膝十字固"}],sliders:[{id:"kneeLock",label:"膝线锁死度",min:0,max:100,step:1,defaultValue:86,unit:"%",leftHint:"膝线已抽出",rightHint:"夹紧过膝",description:"夹在膝盖上方的腿越紧，受技者越滚不掉、膝关节承受扭矩越大。",formatValue:i=>`${Math.round(i)}%`},{id:"heelTwist",label:"足跟扭转角度",min:0,max:45,step:1,defaultValue:16,unit:"°",leftHint:"中立 0°",rightHint:"外旋示意 45°",description:"示意脚跟往内、脚尖往外导致小腿相对大腿外旋；教学演示切勿实操发力扭转。",formatValue:i=>`${Math.round(i)}°（小腿外旋示意）`},{id:"rollEscape",label:"对方翻滚卸力",min:0,max:100,step:1,defaultValue:18,unit:"%",leftHint:"原地不动",rightHint:"顺扭转方向滚",description:"只有膝线和髋部没锁住时，顺势翻滚才能卸掉扭力；锁死后硬滚极危险！",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"控制紧密度",min:0,max:100,step:1,defaultValue:84,unit:"%",leftHint:"松散 0%",rightHint:"贴死 100%",description:"鞍位/411 夹腿与髋部收紧度，决定消掉多少旋转逃脱余量。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"knee_line",name:"膝线夹腿",shortTag:"膝线 45",weight:45,defaultEnabled:!0,description:"最核心支点：双腿卡死对方膝线之上，移除后对方顺势滚逃并清出膝盖。"},{id:"hip_block",name:"髋部阻挡",shortTag:"挡髋 30",weight:30,defaultEnabled:!0,description:"挡住受技者骨盆旋转，不让髋部跟着小腿一起翻走卸力。"},{id:"heel_cup",name:"足跟杯扣",shortTag:"杯扣 25",weight:25,defaultEnabled:!0,description:"前臂桡骨刃卡住跟骨形成短杠杆扣点；没扣好脚跟容易滑脱藏起。"}],grips:[{id:"heel_cup_grip",name:"足跟杯扣",gripFactor:1.16,leverRatio:1,escapeResist:.88,effectText:"腕骨刃兜住跟骨，最能传递小腿外旋扭力（教学风险高，练习务必控速）。"},{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.02,leverRatio:.88,escapeResist:.78,effectText:"掌扣结合更稳固不易滑脱，力臂稍短。"}],defaultGripId:"heel_cup_grip",defaultTightnessForSeal:88,sealOverrides:{kneeLock:88,rollEscape:15},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫！（注意：内侧足跟勾方向与主伤韧带在各教材间表述略有差异，定稿前请找懂腿锁教练确认。）",escapeOpenDesc:"去掉「膝线夹腿」或「髋部阻挡」：对方可以顺扭转方向翻滚、抽回膝线逃出。",escapeBlockedDesc:"膝线与髋部封死：对方硬滚也转不动骨盆，反而加重膝部扭转！",targetStructureLabel:"右膝前交叉韧带 (ACL) / 内侧副韧带 (MCL)",targetStructureDesc:"内侧足跟勾常出现“还不怎么痛，但膝部韧带已进入高负荷”的静默撕裂风险。",cameras:{iso:{position:{x:1.85,y:1.62,z:2.18},target:{x:-.22,y:.34,z:.44}},front:{position:{x:-.22,y:.92,z:2.48},target:{x:-.22,y:.32,z:.44}},side:{position:{x:-2.55,y:.78,z:.46},target:{x:-.22,y:.32,z:.44}},top:{position:{x:-.22,y:2.85,z:.62},target:{x:-.22,y:.24,z:.42}},closeup:{position:{x:-1.16,y:.82,z:1.24},target:{x:-.2,y:.32,z:.64}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return ag({values:i,enabledFulcrums:e,fulcrums:this.fulcrums,grip:s,body:n})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=i.heelTwist??16,o=(i.rollEscape??18)/100,l=e.has("knee_line"),c=e.has("hip_block"),u={pose:oe({pelvisTilt:0,pelvisSide:!l||!c?-o*42:-o*4,spineFlex:8,neckFlex:12,shoulderFlexR:34,shoulderAbductR:-24,elbowFlexR:62,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:62,hipFlexR:52,hipAbductR:-10,kneeFlexR:48,tibiaTwistR:a,ankleFlexR:-16,hipFlexL:62,hipAbductL:22,kneeFlexL:92}),offset:{x:0,y:0,z:0},groundMode:"mat"},d=-(s.thighRadius+r.pelvisHalfDepth+(l?.3:.62)),p={pose:oe({pelvisTilt:42,pelvisTurn:112,spineFlex:16,neckFlex:14,hipFlexR:84,hipAbductR:-18,kneeFlexR:92,hipFlexL:84,hipAbductL:18,kneeFlexL:88}),offset:{x:d,y:0,z:.62},groundMode:"mat"};return{defender:u,attacker:p}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("knee_line"),c=n.has("hip_block"),h=n.has("heel_cup"),u=l?new x(a.kneeR.x+r.thighRadius+.08,.14,a.kneeR.z-.12):new x(o.hipR.x-.28,.1,o.pelvis.z+.36);Z(e,"legR",u,new x(a.kneeR.x-.08,a.kneeR.y+.28,a.kneeR.z-.16),130);const d=c?new x(a.hipR.x-r.pelvisHalfWidth*.6,a.hipR.y+.16,a.hipR.z+.14):new x(o.hipL.x-.26,.1,o.pelvis.z-.3);Z(e,"legL",d,new x(a.hipR.x-.22,a.hipR.y+.32,a.hipR.z-.04),128);const p=e.getMinGroundY();Number.isFinite(p)&&e.translateWorld(0,.002-p,0);const g=e.getLandmarks();h?(Z(e,"armR",a.heelR.clone().add(new x(.02,-.02,0)),new x(g.shoulderR.x-.18,a.ankleR.y-.02,a.ankleR.z+.22)),Z(e,"armL",a.ankleR.clone().add(new x(.02,.04,.02)),new x(g.shoulderL.x-.16,a.ankleR.y+.18,a.ankleR.z-.18))):(Z(e,"armR",g.chest.clone().add(new x(.08,-.1,-.12)),new x(g.shoulderR.x-.24,g.chest.y,g.shoulderR.z)),Z(e,"armL",g.chest.clone().add(new x(-.08,-.1,-.12)),new x(g.shoulderL.x+.24,g.chest.y,g.shoulderL.z)))},computePadLayout(i,e,t){const n=(t.kneeLock??86)/100;return[{id:"knee_line",label:"膝线夹腿",colorHex:1013358,labelBg:"#0b554f",size:{x:.08,y:.12,z:.16},position:{x:i.hipR.x+(i.kneeR.x-i.hipR.x)*.72,y:i.hipR.y+(i.kneeR.y-i.hipR.y)*.72+.04,z:i.hipR.z+(i.kneeR.z-i.hipR.z)*.72},pairSpreadX:.21-n*.03},{id:"hip_block",label:"髋部阻挡",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.12,z:.16},position:{x:i.hipR.x-.16,y:i.hipR.y+.08,z:i.hipR.z+.1}},{id:"heel_cup",label:"足跟杯扣",colorHex:165063,labelBg:"#0369a1",size:{x:.14,y:.09,z:.13},position:{x:i.heelR.x+.08,y:i.heelR.y+.02,z:i.heelR.z-.08}}]},escapeArrowAnchor(i){return{x:i.kneeR.x-.06,y:i.kneeR.y+.16,z:i.kneeR.z+.06}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3,tibiaTwistR:(e.heelTwist??16)+Math.abs(s)*1.8},escaped:!1}}return{sliderOverrides:{heelTwist:ie(e.heelTwist??16,2,n),kneeLock:ie(e.kneeLock??86,18,n),rollEscape:ie(e.rollEscape??18,92,n)},poseOverlay:{pelvisSide:ie(0,-68,n),pelvisTurn:ie(0,-24,n),kneeFlexR:ie(48,96,n)},escaped:!0}}},lg={id:"kneebar",category:"submission",phaseBadge:"锁",name:"膝十字固",shortLabel:"锁·膝十字固",subtitle:"完整双人实体膝超伸锁 · 髋顶膝盖上方 · 双腿夹紧大腿 · 双臂抱踝",metricMode:"joint",collisionMode:"joint_lock",targetAnatomy:"knee_post",defaultShowAttacker:!0,transitions:[{targetId:"inside_heel_hook",label:"返回足跟勾"}],sliders:[{id:"straighten",label:"伸膝程度",min:0,max:100,step:1,defaultValue:62,unit:"%",leftHint:"屈膝保护",rightHint:"略超伸",description:"越接近伸直，对方腘绳肌屈膝抵抗越无力。",formatValue:i=>`${Math.round(i)}%`},{id:"hipPush",label:"髋顶推",min:0,max:100,step:1,defaultValue:56,unit:"%",leftHint:"不顶推",rightHint:"顶实膝上",description:"髋部支点顶住膝盖上方股骨远端，放大超伸力矩。",requiresFulcrum:"hip_above_knee",disabledReason:"「髋顶膝盖上方」已移除，顶推落空（请塞回恢复）。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"抱踝位置与紧度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"抱太近/松散",rightHint:"抱远端贴紧",description:"力臂拉到脚踝远端并夹紧大腿，才能省力且防止抽腿。",formatValue:i=>`${Math.round(i)}%`},{id:"bendResist",label:"对方屈膝抵抗",min:0,max:100,step:1,defaultValue:22,unit:"%",leftHint:"放松",rightHint:"全力勾腿",description:"对方弯曲膝盖试图把脚抽回身体一侧。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"hip_above_knee",name:"髋顶膝盖上方",shortTag:"顶膝 45",weight:45,defaultEnabled:!0,description:"核心支点：顶在大腿下端靠膝上方，防膝盖偏转卸力。"},{id:"leg_clamp",name:"双腿夹大腿",shortTag:"夹腿 30",weight:30,defaultEnabled:!0,description:"夹紧右大腿限制受技者转膝抽腿。"},{id:"ankle_hug",name:"手臂抱小腿",shortTag:"抱踝 25",weight:25,defaultEnabled:!0,description:"抱牢踝部远端形成长力臂，防止脚跟滑脱。"}],grips:[{id:"two_on_one",name:"二控一",gripFactor:1.14,leverRatio:1,escapeResist:.84,effectText:"双手紧抱脚踝与跟腱远端，力臂最长、最省力。"},{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.04,leverRatio:.9,escapeResist:.78,effectText:"贴胸抱死小腿形成稳固压迫，力臂略短于二控一。"}],defaultGripId:"two_on_one",defaultTightnessForSeal:86,sealOverrides:{bendResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"有支点缺口：对方可转膝离开你的髋部，迅速屈膝抽腿逃出。",escapeBlockedDesc:"髋顶、夹腿、抱踝三支点闭合：小腿无处躲藏，受力无法泄掉。",targetStructureLabel:"右膝后关节囊与韧带群",targetStructureDesc:"膝关节超伸时后侧关节囊与交叉韧带承受牵拉，痛感提醒应及时拍垫。",cameras:{iso:{position:{x:-2.35,y:1.65,z:2.28},target:{x:-.1,y:.42,z:.3}},front:{position:{x:-.1,y:1.02,z:2.75},target:{x:-.1,y:.45,z:.25}},side:{position:{x:-2.65,y:.85,z:.3},target:{x:-.1,y:.42,z:.3}},top:{position:{x:-.1,y:2.95,z:.55},target:{x:-.1,y:.28,z:.26}},closeup:{position:{x:-1.16,y:1.02,z:1.12},target:{x:-.12,y:.48,z:.42}}},evaluate(i,e,t,n){const s=this.grips.find(o=>o.id===t)??this.grips[0],r=i.straighten??62,a=e.has("hip_above_knee");return Eo({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"hip_above_knee",grip:s,body:n,tightness:i.tightness??78,primaryDrive:r,secondaryDrive:a?i.hipPush??56:0,resist:i.bendResist??22,resistLeverage:1-(r-15)/80,baseLever:2.6,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"右膝后囊与韧带示意受力已超限，训练中应立刻拍垫松手！",keyGap:"缺少“髋顶膝盖上方”，膝盖无支点，对方能转膝抽腿逃出。",looseGap:"抱踝与夹腿偏松，对方有机会屈膝把脚收回去。",otherGap:"双腿夹紧或抱踝未闭合，仍有转腿卸力余量。",noThreat:"右腿仍较弯曲，腘绳肌处于强势保护区间。",forming:"三支点闭合！继续微收抱踝或轻顶髋部即可完成。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=(i.straighten??62)/100,o=(i.bendResist??22)/100,l=e.has("hip_above_knee"),c=Math.max(-10,ie(78,-10,a)+o*28*(1-a*.85)),h={pose:oe({pelvisTilt:0,spineFlex:6,neckFlex:12,shoulderFlexR:32,shoulderAbductR:-22,elbowFlexR:76,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:l?90:76,hipAbductR:-6,kneeFlexR:c,ankleFlexR:-18,hipFlexL:52,hipAbductL:22,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},u=s.thighLen*.55+r.pelvisHalfDepth+(l?.22:.62),d={pose:oe({pelvisTilt:72,pelvisTurn:180,spineFlex:12,hipFlexR:82,hipAbductR:-20,kneeFlexR:86,hipFlexL:82,hipAbductL:20,kneeFlexL:86}),offset:{x:-s.pelvisHalfWidth*.6,y:0,z:u},groundMode:"mat"};return{defender:h,attacker:d}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=i.getLandmarks(),o=n.has("leg_clamp"),l=n.has("ankle_hug"),c=o?r.thighRadius+.04:r.thighRadius+.28;Z(e,"legR",new x(a.hipR.x+c,.14,a.hipR.z+.06),new x(a.hipR.x+c+.12,a.hipR.y+.28,a.hipR.z+.18),128),Z(e,"legL",new x(a.hipR.x-c,.14,a.hipR.z+.06),new x(a.hipR.x-c-.12,a.hipR.y+.28,a.hipR.z+.18),128);const h=e.getMinGroundY();Number.isFinite(h)&&e.translateWorld(0,.002-h,0);const u=e.getLandmarks();l?(Z(e,"armR",a.ankleR.clone().add(new x(.04,-.02,0)),new x(a.ankleR.x+.28,a.ankleR.y+.02,u.chest.z)),Z(e,"armL",a.ankleR.clone().add(new x(-.04,.02,0)),new x(a.ankleR.x-.28,a.ankleR.y+.02,u.chest.z))):(Z(e,"armR",u.chest.clone().add(new x(.14,-.1,-.14)),new x(u.shoulderR.x+.24,u.chest.y,u.shoulderR.z)),Z(e,"armL",u.chest.clone().add(new x(-.14,-.1,-.14)),new x(u.shoulderL.x-.24,u.chest.y,u.shoulderL.z)))},computePadLayout(i,e,t){const n=(t.tightness??78)/100;return[{id:"hip_above_knee",label:"髋顶膝上",colorHex:1013358,labelBg:"#0b554f",size:{x:.16,y:.09,z:.14},position:{x:i.kneeR.x,y:i.kneeR.y-.04,z:i.kneeR.z-.14}},{id:"leg_clamp",label:"夹腿",colorHex:165063,labelBg:"#0369a1",size:{x:.075,y:.12,z:.13},position:{x:i.hipR.x+(i.kneeR.x-i.hipR.x)*.52,y:i.hipR.y+(i.kneeR.y-i.hipR.y)*.52,z:i.hipR.z+(i.kneeR.z-i.hipR.z)*.52},pairSpreadX:.175-n*.04},{id:"ankle_hug",label:"抱踝控跟",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.1,z:.12},position:{x:i.ankleR.x,y:i.ankleR.y,z:i.ankleR.z+.1}}]},escapeArrowAnchor(i){return{x:i.ankleR.x-.06,y:i.ankleR.y+.08,z:i.ankleR.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{hipTwistR:s*4},escaped:!1}}return{sliderOverrides:{straighten:ie(e.straighten??62,14,n),hipPush:ie(e.hipPush??56,10,n),bendResist:ie(e.bendResist??22,92,n)},poseOverlay:{hipTwistR:ie(0,32,n),kneeFlexR:ie(12,98,n)},escaped:!0}}},cg={id:"side_control_pin",category:"pinning",phaseBadge:"压",name:"侧控压制",shortLabel:"压·侧控压制",subtitle:"上位压制困人：胸压胸接地 · 枕头手扭头 · 封髋膝楔（按双方体型动态贴合防穿模）",metricMode:"pin",collisionMode:"top_pin",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"double_leg",label:"返回抱腿摔"},{targetId:"americana",label:"美式肩锁"},{targetId:"kimura",label:"木村锁"},{targetId:"mount_pin",label:"骑乘压制"}],sliders:[{id:"chestWeight",label:"胸肩下沉压重",min:0,max:100,step:1,defaultValue:82,unit:"%",leftHint:"撑起留缝",rightHint:"脚趾蹬地砸胸",description:"压重不是凌空平板支撑，而是双膝与脚趾扎实踩垫、胸口贴死对方胸口。",formatValue:i=>`${Math.round(i)}%`},{id:"crossface",label:"枕头手扭头度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"头部正中",rightHint:"下巴拧离上位",description:"手臂枕住后颈并用肩部把对方脸扭向外侧：无法面向你，就很难起桥虾行逃出！",requiresFulcrum:"crossface_wedge",disabledReason:"「枕头手压脸扭头」已移除，下位者可转回看你并起桥虾行。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"封堵肘膝缝隙",min:0,max:100,step:1,defaultValue:80,unit:"%",leftHint:"空出大洞",rightHint:"贴死无隙",description:"收紧近侧膝盖贴髋、远侧腋下兜紧，不给对方插回右膝。",formatValue:i=>`${Math.round(i)}%`},{id:"bridgeEscape",label:"下位架肘起桥挣扎",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"平躺放松",rightHint:"全力起桥虾行",description:"模拟下方选手用近侧框架顶胸、起桥虾行把右膝塞回中间。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"crossface_wedge",name:"枕头手压脸扭头",shortTag:"扭头 40",weight:40,defaultEnabled:!0,description:"最关键锁困楔：让下位者脊柱扭曲、脸朝外，移除后他立刻能转回起桥。"},{id:"hip_knee_wedge",name:"近侧封髋膝楔",shortTag:"封髋 35",weight:35,defaultEnabled:!0,description:"上位右膝死死顶住对方右髋外侧，挡死膝盖插回通道。"},{id:"far_underhook",name:"远侧腋下控制",shortTag:"远腋 25",weight:25,defaultEnabled:!0,description:"上位右臂兜住对方远侧腋下防止对方侧身逃向身后。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.14,leverRatio:1,escapeResist:.86,effectText:"枕头手与远侧腋下手掌扣紧掌扣，下位者很难顶开胸口制造空间。"},{id:"kimura_grip",name:"四字木村握",gripFactor:1.04,leverRatio:.94,escapeResist:.8,effectText:"控制近侧手腕兼顾威胁，方便直接切入木村锁或美式肩锁。"},{id:"c_clamp",name:"单手搭肩",gripFactor:.72,leverRatio:.78,escapeResist:.44,effectText:"没有扣紧双臂形成夹角，下位者很容易起桥插回防守腿。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{chestWeight:88,crossface:85,bridgeEscape:20},escapeSafetyNote:"侧控练习重点在于“制造缝隙+面向对方”，压制死时别硬用脖子扭挣。",escapeOpenDesc:"拔掉「枕头手」或「封髋膝楔」：受技者能转头面向你，起桥把右膝插回恢复防守！",escapeBlockedDesc:"三楔全闭且胸肩砸实：下位者脸被扭向外、髋被顶死，只能在原地小幅挺桥滚不动。",targetStructureLabel:"下位者颈胸旋转轴与近侧髋缝",targetStructureDesc:"当“枕头手扭头”与“封髋膝楔”同时封堵，下位者无法形成起桥虾行的连贯发力链。",cameras:{iso:{position:{x:-2.35,y:1.75,z:2.05},target:{x:-.18,y:.25,z:-.05}},front:{position:{x:-.18,y:.98,z:2.55},target:{x:-.18,y:.24,z:-.05}},side:{position:{x:-2.7,y:.65,z:-.05},target:{x:-.18,y:.24,z:-.05}},top:{position:{x:-.18,y:2.95,z:.2},target:{x:-.18,y:.2,z:-.05}},closeup:{position:{x:-1.18,y:.95,z:.92},target:{x:-.12,y:.26,z:-.15}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return vr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"crossface_wedge",grip:s,body:n,driveA:i.chestWeight??82,driveB:e.has("crossface_wedge")?i.crossface??78:0,tightness:i.tightness??80,resist:i.bridgeEscape??26,targetStructureLabel:this.targetStructureLabel,mode:"pin",notes:{keyGap:"缺少“枕头手压脸扭头”，下位者可以转回脸面向你，迅速起桥虾行逃出！",otherGap:"封髋膝楔或远侧腋下有缺口，下位者有机会把膝盖塞回腰腹恢复防守。",looseGap:"肘膝缝隙封堵过松，对方可趁隙造空间插腿。",noThreat:"压重尚轻，先沉低重心并把肩膀压到下巴侧边。",forming:"三大压制楔全部锁死！下位者无法面向你、也插不进膝盖，可顺势转美式肩锁或骑乘。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.chestWeight??82)/100,0,1),o=ee((i.crossface??78)/100,0,1),l=ee((i.tightness??80)/100,0,1),c=ee((i.bridgeEscape??26)/100,0,1),h=e.has("crossface_wedge"),u=e.has("hip_knee_wedge"),d=h?ie(10,52,o):ie(0,-18,c),p=c*(h&&u?.025:.11),g={pose:oe({pelvisTilt:0,pelvisSide:c*(h&&u?-3:-20),spineFlex:4,neckTurn:d,neckFlex:h?8:14,shoulderFlexR:46,shoulderAbductR:-28,elbowFlexR:84,shoulderFlexL:42,shoulderAbductL:24,elbowFlexL:82,hipFlexR:u?52:76+c*20,hipAbductR:-18,kneeFlexR:88,hipFlexL:58,hipAbductL:16,kneeFlexL:88}),offset:{x:0,y:p,z:0},groundMode:"mat"},_=s.chestHalfDepth*2+.02+p,m=ie(.11,0,a),f=_+r.chestHalfDepth*.85+m,w=-(s.chestHalfWidth+r.chestHalfDepth*ie(.65,.25,l)),E={pose:oe({pelvisTilt:180-ie(4,14,a),pelvisTurn:90,spineFlex:-6,neckFlex:12,shoulderFlexL:56,shoulderAbductL:20,elbowFlexL:78,shoulderFlexR:56,shoulderAbductR:-20,elbowFlexR:78,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:34,hipAbductL:24,kneeFlexL:58}),offset:{x:w,y:f,z:-.14},groundMode:"pin_contact"};return{defender:g,attacker:E}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("crossface_wedge"),c=n.has("hip_knee_wedge"),h=n.has("far_underhook"),u=ee((t.tightness??80)/100,0,1),d=c?new x(a.hipR.x-r.pelvisHalfWidth-.05,.075,a.hipR.z-.02):new x(o.hipR.x-.34,.075,a.hipR.z+.16);Z(e,"legR",new x(d.x-.34,.06,d.z+.18),new x(d.x,.12,d.z),118),Z(e,"legL",new x(o.hipL.x-.52,.06,a.chest.z-.36-(1-u)*.1),new x(o.hipL.x-.32,.14,a.chest.z-.28),95);const p=l?new x(a.shoulderL.x+.04,.08,a.neck.z-.06):new x(o.shoulderL.x+.1,.2,a.head.z-.24);Z(e,"armL",p,new x(a.head.x-r.headRadius-.18,.24,a.head.z-.18));const g=h?new x(a.shoulderL.x+.06,a.shoulderL.y+.02,a.chest.z+.16):new x(o.shoulderR.x-.12,.2,a.pelvis.z+.22);Z(e,"armR",g,new x(a.chest.x,a.chest.y+.28,a.chest.z+.3));const _=e.getLandmarks();Z(i,"armR",new x(_.chest.x+.06,_.chest.y+.04,_.chest.z+.1),new x(a.shoulderR.x-.28,a.shoulderR.y+.22,a.shoulderR.z+.24)),Z(i,"armL",new x(_.shoulderL.x,_.shoulderL.y+.08,a.chest.z+.08),new x(a.shoulderL.x+.28,a.shoulderL.y+.18,a.chest.z+.18)),e.clampToMat(.002)},computePadLayout(i){return[{id:"crossface_wedge",label:"枕头手扭头",colorHex:1013358,labelBg:"#0b554f",size:{x:.2,y:.09,z:.14},position:{x:i.head.x-.14,y:i.head.y+.06,z:i.neck.z-.04}},{id:"hip_knee_wedge",label:"封髋膝楔",colorHex:165063,labelBg:"#0369a1",size:{x:.14,y:.14,z:.18},position:{x:i.hipR.x-.18,y:i.hipR.y+.08,z:i.hipR.z+.08}},{id:"far_underhook",label:"远侧腋控",colorHex:4405450,labelBg:"#312e81",size:{x:.14,y:.11,z:.18},position:{x:i.shoulderL.x+.14,y:i.shoulderL.y+.08,z:i.chest.z}}]},escapeArrowAnchor(i){return{x:i.hipR.x-.04,y:i.hipR.y+.12,z:i.hipR.z+.22}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3.5,hipFlexR:52+Math.abs(s)*3},escaped:!1}}return{sliderOverrides:{chestWeight:ie(e.chestWeight??82,24,n),tightness:ie(e.tightness??80,22,n),bridgeEscape:ie(e.bridgeEscape??26,95,n)},poseOverlay:{pelvisSide:ie(0,-34,n),neckTurn:ie(20,-24,n),hipFlexR:ie(54,106,n),kneeFlexR:ie(86,114,n)},attackerOffsetDelta:{x:-.28*n,y:.14*n},defenderOffsetDelta:{x:.14*n},escaped:!0}}},uh={id:"mount_pin",category:"pinning",phaseBadge:"压",name:"骑乘压制",shortLabel:"压·骑乘压制",subtitle:"骑乘从低到高：按双方体型动态贴合胸腹 · 双膝着地夹肋（消除黑缝与穿模）",metricMode:"pin",collisionMode:"top_pin",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"返回侧控"},{targetId:"armbar",label:"十字固"},{targetId:"americana",label:"美式肩锁"},{targetId:"triangle",label:"三角绞"}],sliders:[{id:"mountHeight",label:"骑乘上移高度",min:0,max:100,step:1,defaultValue:74,unit:"%",leftHint:"低骑在髋",rightHint:"高骑进腋窝",description:"低骑容易被起桥掀翻；一旦爬升到腋窝上方（高骑），下位者起桥大幅失效！",formatValue:i=>i<35?`低骑 ${Math.round(i)}%`:i<72?`中骑 ${Math.round(i)}%`:`高骑 ${Math.round(i)}%`},{id:"tightness",label:"双膝夹肋与沉重心",min:0,max:100,step:1,defaultValue:80,unit:"%",leftHint:"双膝敞开",rightHint:"夹紧肋骨",description:"膝盖贴紧双方体型外缘并沉下髋部重心，剥夺骨盆转动空间。",formatValue:i=>`${Math.round(i)}%`},{id:"armWalk",label:"撬肘上移高度",min:0,max:100,step:1,defaultValue:68,unit:"%",leftHint:"对方肘贴肋",rightHint:"手肘被撬过肩",description:"把下位者的手肘撬离身体沿垫面上滑，既剥夺肘膝逃脱，又暴露十字固与肩锁。",formatValue:i=>`${Math.round(i)}%`},{id:"upaResist",label:"下位起桥肘逃发力",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"平躺放松",rightHint:"全力起桥",description:"下位者挺髋起桥配合肘膝逃脱（体重差越大效果差异越显著）。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"knee_clamp",name:"双膝夹肋封腋",shortTag:"夹腋 40",weight:40,defaultEnabled:!0,description:"封住手臂回撤与侧身旋转空间。"},{id:"wide_post",name:"宽手撑地基面",shortTag:"撑基 35",weight:35,defaultEnabled:!0,description:"双手宽撑垫面防被起桥（Upa）向侧面掀翻，移除后起桥立刻成功！"},{id:"grapevine",name:"脚背勾腿压髋",shortTag:"勾腿 25",weight:25,defaultEnabled:!0,description:"脚背或小腿内收紧贴对方大腿外侧，防对方抬脚踩垫起桥。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.85,effectText:"配合头胸贴近控制颈部与单臂，重心极稳。"},{id:"two_on_one",name:"二控一",gripFactor:1.06,leverRatio:.96,escapeResist:.8,effectText:"双手压制一侧手腕撬离肋部，随时切入美式肩锁或十字固。"},{id:"c_clamp",name:"单手撑垫",gripFactor:.78,leverRatio:.82,escapeResist:.56,effectText:"另一侧手悬空时容易被对方抱臂起桥带翻。"}],defaultGripId:"gable",defaultTightnessForSeal:88,sealOverrides:{mountHeight:86,armWalk:78,upaResist:20},escapeSafetyNote:"骑乘起桥逃脱需先封住同侧手腕再起桥，避免双手直伸给对方十字固。",escapeOpenDesc:"去掉「宽手撑地基面」或处于低骑/轻对重：下位者一记起桥（Upa）即可掀翻！",escapeBlockedDesc:"高骑双膝夹腋、宽手撑基、勾腿全闭：下位者起桥无法传递到上面肩线。",targetStructureLabel:"下位者双髋起桥支点与腋窝空间",targetStructureDesc:"骑乘点越靠近腋窝，对方髋部起桥所能产生的顶翻力矩越小。",cameras:{iso:{position:{x:-2.35,y:1.82,z:2.15},target:{x:0,y:.34,z:-.05}},front:{position:{x:0,y:.88,z:2.55},target:{x:0,y:.34,z:-.05}},side:{position:{x:-2.65,y:.86,z:-.04},target:{x:0,y:.32,z:-.05}},top:{position:{x:0,y:3.05,z:.22},target:{x:0,y:.26,z:0}},closeup:{position:{x:-1.15,y:.92,z:1.05},target:{x:0,y:.36,z:-.1}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return vr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"wide_post",grip:s,body:n,driveA:i.mountHeight??74,driveB:i.armWalk??68,tightness:i.tightness??80,resist:i.upaResist??26,targetStructureLabel:this.targetStructureLabel,mode:"pin",notes:{keyGap:"缺少“宽手撑地基面”，下位者可以向无支撑一侧起桥掀翻（Upa）。",otherGap:"双膝夹腋或勾腿缺失，对方容易用肘膝逃脱把腿抽回防守。",looseGap:"双膝夹肋偏松，低骑位置起桥非常有效。",noThreat:"骑乘控制尚未压紧，先稳住双手支撑并逐步向上爬骑。",forming:"高骑锁死完成！双臂已被孤立，可顺势进攻十字固、美式肩锁或三角绞。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.mountHeight??74)/100,0,1),o=ee((i.upaResist??26)/100,0,1),l=e.has("wide_post"),c={pose:oe({pelvisTilt:0,pelvisSide:o*(l?-4:-22),spineFlex:4,neckFlex:10,shoulderFlexR:34,shoulderAbductR:-24,elbowFlexR:72,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:72,hipFlexR:54,hipAbductR:-14,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:o*(l&&a>.6?.02:.14),z:0},groundMode:"mat"},u=s.chestHalfDepth*2+.01+c.offset.y+r.pelvisHalfDepth*.8,d=ie(.14,-.22*s.lenScale,a),p={pose:oe({pelvisTilt:90+ie(16,42,a),pelvisTurn:180,spineFlex:ie(14,24,a),neckFlex:-12,shoulderFlexR:62,shoulderAbductR:-32,elbowFlexR:28,shoulderFlexL:62,shoulderAbductL:32,elbowFlexL:28,hipFlexR:74,hipAbductR:-44,kneeFlexR:92,hipFlexL:74,hipAbductL:44,kneeFlexL:92}),offset:{x:0,y:u,z:d},groundMode:"pin_contact"};return{defender:c,attacker:p}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=qe(s.attackerKg),o=i.getLandmarks(),l=e.getLandmarks(),c=ee((t.tightness??80)/100,0,1),h=ee((t.armWalk??68)/100,0,1),u=n.has("knee_clamp"),d=n.has("wide_post"),p=n.has("grapevine"),g=r.chestHalfWidth+a.thighRadius+ie(.16,.02,u?c:.15),_=o.pelvis.z+(p?.28:.1),m=p?r.pelvisHalfWidth+.04:g+.14;Z(e,"legR",new x(m,.055,_),new x(g,.12,l.pelvis.z-.18),118),Z(e,"legL",new x(-m,.055,_),new x(-g,.12,l.pelvis.z-.18),118);const f=r.chestHalfWidth+.26,w=o.head.z-.04;d?(Z(e,"armR",new x(f,.045,w),new x(f+.18,.36,l.shoulderR.z+.06)),Z(e,"armL",new x(-f,.045,w),new x(-f-.18,.36,l.shoulderL.z+.06))):(Z(e,"armR",new x(r.chestHalfWidth*.55,l.chest.y-.14,o.chest.z-.12),new x(f,.42,l.shoulderR.z)),Z(e,"armL",new x(-r.chestHalfWidth*.55,l.chest.y-.14,o.chest.z-.12),new x(-f,.42,l.shoulderL.z)));const E=ie(o.chest.z+.16,o.head.z-.16,h),M=ie(r.chestHalfWidth*.58,r.chestHalfWidth+.18,h),F=ie(r.chestHalfDepth*2+.04,.06,h);Z(i,"armR",new x(-M,F,E),new x(-r.chestHalfWidth-.14,ie(.14,.08,h),o.shoulderR.z-.06)),Z(i,"armL",new x(M,F,E),new x(r.chestHalfWidth+.14,ie(.14,.08,h),o.shoulderL.z-.06)),e.clampToMat(.002)},computePadLayout(i){return[{id:"knee_clamp",label:"夹腋",colorHex:1013358,labelBg:"#0b554f",size:{x:.09,y:.14,z:.18},position:{x:i.chest.x,y:i.chest.y+.12,z:i.chest.z-.06},pairSpreadX:.24},{id:"wide_post",label:"撑基",colorHex:165063,labelBg:"#0369a1",size:{x:.12,y:.07,z:.14},position:{x:i.head.x,y:.08,z:i.head.z-.04},pairSpreadX:.42},{id:"grapevine",label:"勾腿压髋",colorHex:4405450,labelBg:"#312e81",size:{x:.32,y:.08,z:.11},position:{x:i.pelvis.x,y:i.pelvis.y+.12,z:i.pelvis.z+.28}}]},escapeArrowAnchor(i){return{x:i.pelvis.x-.28,y:i.pelvis.y+.18,z:i.pelvis.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*4},escaped:!1}}return{sliderOverrides:{mountHeight:ie(e.mountHeight??74,18,n),tightness:ie(e.tightness??80,22,n),upaResist:ie(e.upaResist??26,95,n)},poseOverlay:{pelvisSide:ie(0,-48,n),pelvisTurn:ie(0,-14,n)},attackerOffsetDelta:{x:-.34*n,y:-.04*n},escaped:!0}}},dh={id:"americana",category:"submission",phaseBadge:"锁",name:"美式肩锁",shortLabel:"锁·美式肩锁",subtitle:"完整双人实体肩外旋锁：接地侧控压胸 + 钉腕垫面 + 臂下四字扣腕",metricMode:"joint",collisionMode:"top_pin",targetAnatomy:"shoulder_ant",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"返回侧控"},{targetId:"mount_pin",label:"返回骑乘"},{targetId:"kimura",label:"木村锁"},{targetId:"armbar",label:"十字固"}],sliders:[{id:"wristDrag",label:"手腕沿地面拖向髋",min:0,max:100,step:1,defaultValue:62,unit:"%",leftHint:"远离髋部",rightHint:"拖近腰侧",description:"保持前臂贴地往髋部拖，同时抬高肘部形成强烈的肩外旋杠杆。",formatValue:i=>`${Math.round(i)}%`},{id:"elbowLift",label:"抬肘高度",min:0,max:100,step:1,defaultValue:56,unit:"%",leftHint:"肘部贴垫",rightHint:"肘部抬离垫",description:"只有手腕被钉死在垫面上时，抬高肘尖才能放大肩前囊旋拧应力。",requiresFulcrum:"wrist_pin",disabledReason:"「手腕钉地」支点已移除，抬肘无法形成肩外旋杠杆。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"胸压固定紧度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"有大空隙",rightHint:"压死肩胸",description:"胸压越紧，受技者越难靠起桥转肩让手肘贴回肋骨。",formatValue:i=>`${Math.round(i)}%`},{id:"beltResist",label:"对方抓腰带/贴肘抵抗",min:0,max:100,step:1,defaultValue:22,unit:"%",leftHint:"放松",rightHint:"全力缩肘",description:"对方试图把手肘收紧肋侧或用另一手帮抓腕解套。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"wrist_pin",name:"手腕钉地",shortTag:"钉腕 35",weight:35,defaultEnabled:!0,description:"核心支点：把右手腕钉死在垫面，移除后抬肘只会跟着抬手毫无扭矩。"},{id:"chest_pin",name:"胸压锁肩",shortTag:"胸压 35",weight:35,defaultEnabled:!0,description:"压住躯干防止起桥转身卸力。"},{id:"fig4_under",name:"臂下四字扣",shortTag:"四字 30",weight:30,defaultEnabled:!0,description:"从对方上臂下方穿过扣住自己手腕，稳固提供抬肘发力轴。"}],grips:[{id:"kimura_grip",name:"四字木村握",gripFactor:1.15,leverRatio:1,escapeResist:.86,effectText:"双手互锁成四字钢架，把自身躯干力量直接导入对方肩关节。"},{id:"c_clamp",name:"单手 C 型",gripFactor:.72,leverRatio:.82,escapeResist:.44,effectText:"单手按腕难以锁住外旋扭矩，容易被对手伸臂抽回。"}],defaultGripId:"kimura_grip",defaultTightnessForSeal:86,sealOverrides:{beltResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"去掉「手腕钉地」或「胸压锁肩」：受技者能起桥把肘收贴身体逃出。",escapeBlockedDesc:"钉腕、胸压、四字扣全闭：手肘无法缩回，肩部前囊受力随拖拉直线攀升。",targetStructureLabel:"右肩前关节囊 / 肩袖外旋受拉区",targetStructureDesc:"肩部过度外展叠加外旋时，前囊与胸大肌止点先产生明显痛感预警。",cameras:{iso:{position:{x:-2.35,y:1.72,z:2.02},target:{x:-.24,y:.28,z:-.18}},front:{position:{x:-.24,y:.96,z:2.48},target:{x:-.24,y:.28,z:-.18}},side:{position:{x:-2.65,y:.74,z:-.18},target:{x:-.24,y:.26,z:-.18}},top:{position:{x:-.24,y:2.78,z:.16},target:{x:-.24,y:.22,z:-.18}},closeup:{position:{x:-1.16,y:.92,z:.65},target:{x:-.34,y:.24,z:-.28}}},evaluate(i,e,t,n){const s=this.grips.find(a=>a.id===t)??this.grips[0],r=e.has("wrist_pin");return Eo({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"wrist_pin",grip:s,body:n,tightness:i.tightness??78,primaryDrive:i.wristDrag??62,secondaryDrive:r?i.elbowLift??56:0,resist:i.beltResist??22,resistLeverage:1-(i.wristDrag??62)/115,baseLever:2.5,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"右肩前关节囊已超耐受，请立刻拍垫松手！",keyGap:"缺少“手腕钉地”，抬肘时前臂跟着抬起，无法产生肩外旋力矩。",looseGap:"胸压偏松，对方有机会起桥转身把肘贴回肋骨。",otherGap:"四字扣或胸压缺口，对方可抓手腕顺势伸直手臂解套。",noThreat:"拖腕角度与抬肘高度较低，肩关节仍在安全活动度内。",forming:"三支点闭合！顺垫面缓慢将手腕拖近髋侧即可完成。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.wristDrag??62)/100,0,1),o=ee((i.elbowLift??56)/100,0,1),l=e.has("wrist_pin"),c=e.has("chest_pin"),h={pose:oe({pelvisTilt:0,spineFlex:4,neckFlex:8,shoulderFlexR:12+(l?o*18:0),shoulderAbductR:ie(-68,-96,a),shoulderTwistR:l?ie(-18,-88,a):-12,elbowFlexR:92,forearmTwistR:20,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:54,hipAbductR:-14,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},u=s.chestHalfDepth*2+.02,d={pose:oe({pelvisTilt:170,pelvisTurn:90,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:c?-(s.chestHalfWidth+r.chestHalfDepth*.45+.34):-(s.chestHalfWidth+.62),y:u+r.chestHalfDepth*(c?.85:1.35),z:-.36},groundMode:"pin_contact"};return{defender:h,attacker:d}},applyPostPoseIK(i,e,t,n){const s=i.getLandmarks(),r=e.getLandmarks(),a=n.has("wrist_pin"),o=n.has("fig4_under");Z(e,"legR",new x(r.hipR.x-.36,.06,s.hipR.z+.14),new x(r.hipR.x-.14,.14,s.hipR.z),118),Z(e,"legL",new x(r.hipL.x-.42,.06,s.chest.z-.34),new x(r.hipL.x-.22,.14,s.chest.z-.24),96);const l=e.getMinGroundY();Number.isFinite(l)&&e.translateWorld(0,.002-l,0);const c=e.getLandmarks(),h=a?s.wristR.clone().add(new x(-.02,.02,0)):c.chest.clone().add(new x(-.1,-.06,-.18));Z(e,"armL",h,new x(s.elbowR.x-.18,.22,s.head.z-.16));const u=e.getLandmarks(),d=o?u.wristL.clone().add(new x(.02,-.02,.02)):c.shoulderR.clone().add(new x(.16,-.1,.14));Z(e,"armR",d,new x(s.elbowR.x-.08,.06,s.elbowR.z+.16))},computePadLayout(i){return[{id:"wrist_pin",label:"手腕钉地",colorHex:1013358,labelBg:"#0b554f",size:{x:.14,y:.08,z:.14},position:{x:i.wristR.x,y:Math.max(.05,i.wristR.y+.06),z:i.wristR.z}},{id:"chest_pin",label:"胸压锁肩",colorHex:4405450,labelBg:"#312e81",size:{x:.28,y:.09,z:.16},position:{x:i.chest.x-.04,y:i.chest.y+.16,z:i.chest.z}},{id:"fig4_under",label:"四字扣",colorHex:165063,labelBg:"#0369a1",size:{x:.13,y:.09,z:.13},position:{x:i.elbowR.x,y:i.elbowR.y-.05,z:i.elbowR.z}}]},escapeArrowAnchor(i){return{x:i.elbowR.x-.08,y:i.elbowR.y+.12,z:i.elbowR.z+.08}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3},escaped:!1}}return{sliderOverrides:{wristDrag:ie(e.wristDrag??62,14,n),elbowLift:ie(e.elbowLift??56,10,n),beltResist:ie(e.beltResist??22,92,n)},poseOverlay:{shoulderAbductR:ie(-90,-24,n),shoulderTwistR:ie(-72,0,n),pelvisSide:ie(0,-26,n)},escaped:!0}}},ph={id:"kimura",category:"submission",phaseBadge:"锁",name:"木村锁",shortLabel:"锁·木村锁",subtitle:"完整双人实体肩内旋锁：上位锁肩 + 四字木村握扣腕 + 推向后背",metricMode:"joint",collisionMode:"top_pin",targetAnatomy:"shoulder_post",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"返回侧控"},{targetId:"armbar",label:"十字固"},{targetId:"rnc",label:"拿背裸绞"}],sliders:[{id:"behindBack",label:"手腕往背后送",min:0,max:100,step:1,defaultValue:62,unit:"%",leftHint:"贴近腹侧",rightHint:"送至背脊后",description:"维持肘部弯曲 90° 并把手腕推向后枕/肩胛方向，驱动肩关节极限内旋。",formatValue:i=>`${Math.round(i)}%`},{id:"elbowFlare",label:"手肘离身距离",min:0,max:100,step:1,defaultValue:56,unit:"%",leftHint:"贴紧肋骨",rightHint:"外展抬高",description:"把肘尖拉离身体，让肩袖无法借肋骨支撑。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"肩部固定紧度",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"肩可跟转",rightHint:"钉死肩线",description:"压稳肩胛防止受技者整个人侧滚泄力。",formatValue:i=>`${Math.round(i)}%`},{id:"beltResist",label:"对方抓裤腰/伸臂抵抗",min:0,max:100,step:1,defaultValue:22,unit:"%",leftHint:"放松",rightHint:"死抓裤腰",description:"经典木村防法：抓自己裤腰/大腿或全力伸直手臂。",formatValue:i=>`${Math.round(i)}`}],fulcrums:[{id:"fig4_lock",name:"四字握锁腕肘",shortTag:"四字 40",weight:40,defaultEnabled:!0,description:"核心支点：牢牢锁住腕部，移除后手臂立刻伸直脱逃。"},{id:"shoulder_pin",name:"肩部固定",shortTag:"锁肩 35",weight:35,defaultEnabled:!0,description:"压死肩胛与上胸，阻断受技者顺势翻滚。"},{id:"leg_torso",name:"腿控躯干",shortTag:"控身 25",weight:25,defaultEnabled:!0,description:"双腿夹腰或压背防对方拉远距离。"}],grips:[{id:"kimura_grip",name:"四字木村握",gripFactor:1.16,leverRatio:1,escapeResist:.88,effectText:"正宗四字木村把位：抓腕 + 反手兜肘锁腕，旋转力矩极强。"},{id:"two_on_one",name:"二控一",gripFactor:.9,leverRatio:.88,escapeResist:.65,effectText:"过渡控腕不错，但缺乏四字杠杆闭合，容易被伸直甩开。"}],defaultGripId:"kimura_grip",defaultTightnessForSeal:86,sealOverrides:{beltResist:18},escapeSafetyNote:"锁已经成型时不要硬滚硬抽，先拍垫。",escapeOpenDesc:"去掉「四字握」或「肩部固定」：受技者能伸直手臂或顺势滚身解套。",escapeBlockedDesc:"四字握、锁肩、控身闭合：肘弯 90° 被锁死在背后，内旋应力直线攀升。",targetStructureLabel:"右肩后关节囊 / 内旋肌腱受拉区",targetStructureDesc:"肩关节向后内旋超过常人约 70° 后，后关节囊与喙突周边负荷快速上升。",cameras:{iso:{position:{x:-2.35,y:1.72,z:2.08},target:{x:-.22,y:.34,z:-.1}},front:{position:{x:-.22,y:1,z:2.48},target:{x:-.22,y:.34,z:-.1}},side:{position:{x:-2.65,y:.78,z:-.1},target:{x:-.22,y:.32,z:-.1}},top:{position:{x:-.22,y:2.8,z:.16},target:{x:-.22,y:.24,z:-.1}},closeup:{position:{x:-1.16,y:.96,z:.72},target:{x:-.32,y:.3,z:-.14}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return Eo({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"fig4_lock",grip:s,body:n,tightness:i.tightness??78,primaryDrive:i.behindBack??62,secondaryDrive:i.elbowFlare??56,resist:i.beltResist??22,resistLeverage:1-(i.behindBack??62)/115,baseLever:2.6,targetStructureLabel:this.targetStructureLabel,notes:{overLimit:"右肩后囊与肩袖示意负荷超限，训练中请立刻拍垫松手！",keyGap:"缺少“四字握锁腕肘”，对方能迅速抓裤腰或伸直手臂逃出。",looseGap:"肩部固定偏松，对方可顺着旋转方向滚身泄力。",otherGap:"肩部或躯干未封住，受技者有起身翻滚余地。",noThreat:"内旋幅度与离身高度不高，肩部处于安全区。",forming:"三支点闭合！顺势将手腕缓慢推向后背脊即可完成，亦可转进十字固/拿背。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.behindBack??62)/100,0,1),o=ee((i.elbowFlare??56)/100,0,1),l=e.has("shoulder_pin"),c={pose:oe({pelvisTilt:0,pelvisSide:l?-4:-18,spineFlex:6,neckFlex:10,shoulderFlexR:16,shoulderAbductR:ie(-34,-84,o),shoulderTwistR:ie(10,86,a),elbowFlexR:92,forearmTwistR:-24,shoulderFlexL:34,shoulderAbductL:22,elbowFlexL:78,hipFlexR:54,hipAbductR:-14,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},h=s.chestHalfDepth*2+.02,u={pose:oe({pelvisTilt:158,pelvisTurn:90,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:94,hipFlexL:52,hipAbductL:24,kneeFlexL:84}),offset:{x:l?-(s.chestHalfWidth+r.chestHalfDepth*.45+.24):-(s.chestHalfWidth+.62),y:h+r.chestHalfDepth*(l?.85:1.3),z:-.32},groundMode:"pin_contact"};return{defender:c,attacker:u}},applyPostPoseIK(i,e,t,n){const s=i.getLandmarks(),r=e.getLandmarks(),a=n.has("fig4_lock"),o=n.has("leg_torso");Z(e,"legR",new x(r.hipR.x-.34,.06,s.hipR.z+.08),new x(r.hipR.x-.14,.14,s.hipR.z-.04),118),Z(e,"legL",o?new x(r.hipL.x-.32,.06,s.head.z-.16):new x(r.hipL.x-.52,.06,s.head.z-.28),new x(r.hipL.x-.16,.16,s.head.z-.08),108);const l=e.getMinGroundY();Number.isFinite(l)&&e.translateWorld(0,.002-l,0);const c=e.getLandmarks();if(a){Z(e,"armR",s.wristR.clone().add(new x(-.02,.03,0)),new x(s.wristR.x-.24,s.wristR.y+.2,s.wristR.z+.16));const h=e.getLandmarks();Z(e,"armL",h.wristR.clone().add(new x(0,-.02,-.04)),new x(s.elbowR.x-.14,s.elbowR.y+.1,s.elbowR.z-.16))}else Z(e,"armR",c.chest.clone().add(new x(.12,-.1,.12)),new x(c.shoulderR.x+.24,c.chest.y,c.shoulderR.z)),Z(e,"armL",c.chest.clone().add(new x(-.12,-.1,-.12)),new x(c.shoulderL.x-.24,c.chest.y,c.shoulderL.z))},computePadLayout(i){return[{id:"fig4_lock",label:"四字握锁腕",colorHex:1013358,labelBg:"#0b554f",size:{x:.16,y:.09,z:.13},position:{x:i.wristR.x-.06,y:i.wristR.y+.08,z:i.wristR.z}},{id:"shoulder_pin",label:"肩部固定",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.1,z:.16},position:{x:i.shoulderR.x-.06,y:i.shoulderR.y+.14,z:i.shoulderR.z}},{id:"leg_torso",label:"腿控躯干",colorHex:165063,labelBg:"#0369a1",size:{x:.3,y:.09,z:.12},position:{x:i.pelvis.x,y:i.pelvis.y+.18,z:i.pelvis.z}}]},escapeArrowAnchor(i){return{x:i.elbowR.x-.08,y:i.elbowR.y+.12,z:i.elbowR.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisSide:s*3.5},escaped:!1}}return{sliderOverrides:{behindBack:ie(e.behindBack??62,12,n),elbowFlare:ie(e.elbowFlare??56,14,n),beltResist:ie(e.beltResist??22,94,n)},poseOverlay:{shoulderTwistR:ie(72,0,n),elbowFlexR:ie(92,18,n),pelvisSide:ie(0,-36,n)},escaped:!0}}},hg={id:"double_leg",category:"wrestling",phaseBadge:"摔",name:"下潜抱腿摔",shortLabel:"摔·下潜抱腿",subtitle:"站立摔跤起点：降步下潜 · 头贴外侧肋部 · 双手从外侧兜膝窝 vs 下压防摔 (Sprawl)",metricMode:"wrestling",collisionMode:"standing",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"side_control_pin",label:"侧控压制"},{targetId:"mount_pin",label:"骑乘压制"},{targetId:"inside_heel_hook",label:"内侧足跟勾"}],sliders:[{id:"penetration",label:"下潜切入深度",min:0,max:100,step:1,defaultValue:74,unit:"%",leftHint:"距离过远",rightHint:"深入双腿间",description:"前脚扎进对方双脚连线内侧，肩膀顶到髋腹外侧才能撬动重心。",formatValue:i=>`${Math.round(i)}%`},{id:"posture",label:"挺胸抬头姿态",min:0,max:100,step:1,defaultValue:78,unit:"%",leftHint:"低头塌腰",rightHint:"头贴肋挺背",description:"低头塌腰容易被断头台或下压压扁；抬头挺胸才能把腿力顶进对方重心。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"抱膝收紧与切角",min:0,max:100,step:1,defaultValue:76,unit:"%",leftHint:"直撞松手",rightHint:"抱紧横切",description:"双手从外侧扣死膝窝往自己拉，同时向斜后切角推肩。",formatValue:i=>`${Math.round(i)}%`},{id:"sprawlResist",label:"对方下压防摔",min:0,max:100,step:1,defaultValue:28,unit:"%",leftHint:"直立放松",rightHint:"全力后抛沉髋",description:"对方甩腿后撤压肩（Sprawl）；切入不深或头低时最容易被防住。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"lead_step",name:"前脚深入底面",shortTag:"深步 40",weight:40,defaultEnabled:!0,description:"核心支点：没抢到深步，只能伸手捞腿，会被一脚踢退。"},{id:"head_ribs",name:"头耳贴肋顶压",shortTag:"顶肋 30",weight:30,defaultEnabled:!0,description:"耳朵紧贴对方外侧肋骨作为顶推轴，防被断头台顺势夹颈。"},{id:"knee_cup",name:"双手扣死膝窝",shortTag:"扣膝 30",weight:30,defaultEnabled:!0,description:"双手从大腿外侧绕到膝窝后侧锁住，防对方后抽腿。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.84,effectText:"抱紧双膝后侧扣合掌扣，防止对方甩腿拉断把位。"},{id:"two_on_one",name:"双手兜膝窝",gripFactor:1.06,leverRatio:.94,escapeResist:.78,effectText:"经典双手分兜两侧膝窝往怀里拽，切角转倒最灵活。"},{id:"c_clamp",name:"单手捞腿",gripFactor:.68,leverRatio:.76,escapeResist:.42,effectText:"单手抓腿缺乏夹角力偶，对方后撤即可轻松摆脱。"}],defaultGripId:"gable",defaultTightnessForSeal:86,sealOverrides:{penetration:84,posture:85,sprawlResist:20},escapeSafetyNote:"站立练习摔投前先确认垫面安全与受身（倒地护头拍垫）。",escapeOpenDesc:"有支点缺口或切入不够深：对方可后抛双腿压扁（Sprawl）成功防摔。",escapeBlockedDesc:"深步、顶肋、扣膝三支点闭合：对方双脚被封死，很难靠后甩腿挣脱。",targetStructureLabel:"受技者骨盆支撑线与核心重心",targetStructureDesc:"高亮条显示骨盆与前腰核心在被横推切角时的失衡负荷。",cameras:{iso:{position:{x:-2.5,y:1.62,z:2.28},target:{x:-.06,y:.72,z:.05}},front:{position:{x:-.05,y:1.18,z:3.15},target:{x:0,y:.74,z:.05}},side:{position:{x:-2.95,y:1.05,z:.05},target:{x:-.06,y:.72,z:.05}},top:{position:{x:0,y:3.35,z:.45},target:{x:0,y:.65,z:0}},closeup:{position:{x:-1.42,y:.96,z:1.12},target:{x:-.08,y:.64,z:.08}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return vr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"lead_step",grip:s,body:n,driveA:i.penetration??74,driveB:i.posture??78,tightness:i.tightness??76,resist:i.sprawlResist??28,targetStructureLabel:this.targetStructureLabel,mode:"wrestling",notes:{keyGap:"缺少“前脚深入底面”，下潜距离过远，对方后甩腿就能防摔。",otherGap:"顶肋或扣膝未封紧，对方有空间插手推脸或抽出后腿。",looseGap:"抱膝切角偏松，余量太大，对方能硬顶重心逃开。",noThreat:"尚未形成有效破衡，继续降重心扎深并抬头顶肋。",forming:"深步、顶肋、扣膝已闭合，向侧后切角推肩即可完成摔倒并顺势进侧控！"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.penetration??74)/100,0,1),o=ee((i.posture??78)/100,0,1),l=ee((i.tightness??76)/100,0,1),c=ee((i.sprawlResist??28)/100,0,1),h=e.has("lead_step"),u=e.has("head_ribs"),d=(a*.55+l*.45)*(h?18:6)-c*28,p=c*(h?.12:.36),g={pose:oe({pelvisTilt:96-d,pelvisTurn:l*12,spineFlex:16+c*26,neckFlex:12,shoulderFlexR:52,shoulderAbductR:-22,elbowFlexR:58,shoulderFlexL:52,shoulderAbductL:22,elbowFlexL:58,hipFlexR:38+c*24,hipAbductR:-18,kneeFlexR:48+c*16,ankleFlexR:-12,hipFlexL:44+c*28,hipAbductL:18,kneeFlexL:52+c*14,ankleFlexL:-16}),offset:{x:0,y:0,z:-.22-p},groundMode:"mat"},_=u?-(s.pelvisHalfWidth+r.headRadius*.65):-(s.pelvisHalfWidth+r.headRadius*1.55),m=s.pelvisHalfDepth+r.chestHalfDepth+.12,f=ie(m+.48,m+.06,a*(h?1:.48)),w={pose:oe({pelvisTilt:142+ie(10,0,o),pelvisTurn:180-l*8,spineFlex:ie(22,8,o),neckFlex:-ie(12,28,o),shoulderFlexR:56,shoulderAbductR:-24,elbowFlexR:72,shoulderFlexL:56,shoulderAbductL:24,elbowFlexL:72,hipFlexR:108,hipAbductR:-16,kneeFlexR:126,ankleFlexR:-30,hipFlexL:86,hipAbductL:22,kneeFlexL:98,ankleFlexL:-24}),offset:{x:_,y:0,z:-.22+f},groundMode:"mat"};return{defender:g,attacker:w}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=qe(s.attackerKg),o=i.getLandmarks(),l=e.getLandmarks(),c=n.has("knee_cup"),h=ee((t.sprawlResist??28)/100,0,1);Z(e,"legR",new x(l.hipR.x+.02,.06,l.pelvis.z-.18),new x(l.hipR.x+.04,.24,l.pelvis.z-.44),125),Z(e,"legL",new x(l.hipL.x-.18,.065,l.pelvis.z+.28),new x(l.hipL.x-.22,.42,l.pelvis.z-.12),118);const u=e.getMinGroundY();Number.isFinite(u)&&e.translateWorld(0,.002-u,0);const d=e.getLandmarks(),p=c?new x(o.kneeR.x-r.thighRadius*.45,o.kneeR.y-.02,o.kneeR.z-r.thighRadius-.02):new x(d.shoulderL.x-.14,d.chest.y-.18,d.chest.z-.24),g=c?new x(o.kneeL.x+r.thighRadius*.45,o.kneeL.y-.02,o.kneeL.z-r.thighRadius-.02):new x(d.shoulderR.x+.14,d.chest.y-.18,d.chest.z-.24);Z(e,"armL",p,new x(o.kneeR.x-r.thighRadius-.38,o.kneeR.y+.06,d.shoulderL.z)),Z(e,"armR",g,new x(o.kneeL.x+r.thighRadius+.38,o.kneeL.y+.06,d.shoulderR.z));const _=e.getLandmarks(),m=ie(_.shoulderR.y+a.upperArmRadius+.04,_.chest.y+.12,h);Z(i,"armR",new x(_.shoulderL.x,m,_.shoulderL.z),new x(o.shoulderR.x-.42,o.shoulderR.y+.06,o.shoulderR.z+.12)),Z(i,"armL",new x(_.shoulderR.x,m,_.shoulderR.z),new x(o.shoulderL.x+.42,o.shoulderL.y+.06,o.shoulderL.z+.12))},computePadLayout(i,e,t){const n=(t.tightness??76)/100;return[{id:"lead_step",label:"前脚深步",colorHex:1013358,labelBg:"#0b554f",size:{x:.22,y:.08,z:.16},position:{x:i.pelvis.x,y:.06,z:i.pelvis.z+.18}},{id:"head_ribs",label:"头耳顶肋",colorHex:4405450,labelBg:"#312e81",size:{x:.14,y:.16,z:.14},position:{x:i.chest.x-.22,y:i.chest.y,z:i.chest.z+.08}},{id:"knee_cup",label:"扣膝",colorHex:165063,labelBg:"#0369a1",size:{x:.08,y:.12,z:.15},position:{x:i.pelvis.x,y:(i.kneeR.y+i.kneeL.y)*.5,z:(i.kneeR.z+i.kneeL.z)*.5-.02},pairSpreadX:.22-n*.05}]},escapeArrowAnchor(i){return{x:i.pelvis.x+.28,y:i.pelvis.y+.06,z:i.pelvis.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{pelvisTurn:s*4,spineFlex:18+Math.abs(s)*4},escaped:!1}}return{sliderOverrides:{penetration:ie(e.penetration??74,22,n),sprawlResist:ie(e.sprawlResist??28,94,n),tightness:ie(e.tightness??76,18,n)},poseOverlay:{pelvisTilt:ie(96,128,n),hipFlexL:ie(44,-12,n)},defenderOffsetDelta:{z:-.42*n},escaped:!0}}},fh={id:"snapdown_bodylock",category:"wrestling",phaseBadge:"摔",name:"拉头抱腰摔",shortLabel:"摔·拉头抱腰",subtitle:"站立抱缠（Clinch）：破颈姿 + 腋下钩贴髋 + 绕步转角别腿",metricMode:"wrestling",collisionMode:"standing",targetAnatomy:"core_hip",defaultShowAttacker:!0,transitions:[{targetId:"rnc",label:"拿背裸绞"},{targetId:"side_control_pin",label:"侧控压制"},{targetId:"kimura",label:"木村锁"}],sliders:[{id:"snapForce",label:"拉头破姿力度",min:0,max:100,step:1,defaultValue:74,unit:"%",leftHint:"对手挺直",rightHint:"头部拉低于髋",description:"利用颈部杠杆下压破坏对方脊柱直立姿态，迫使其低头撑垫或抬起重心。",formatValue:i=>`${Math.round(i)}%`},{id:"underhookDrive",label:"腋下切入与贴髋",min:0,max:100,step:1,defaultValue:76,unit:"%",leftHint:"空隙很大",rightHint:"胸髋贴死",description:"按双方体型贴紧外侧安全间距发力，不让对方架肘顶开。",formatValue:i=>`${Math.round(i)}%`},{id:"tightness",label:"绕步转角别腿",min:0,max:100,step:1,defaultValue:72,unit:"%",leftHint:"原地站死",rightHint:"绕步切角",description:"边拉边向受技者侧后绕步切角，把对方重心带离两脚支撑面。",formatValue:i=>`${Math.round(i)}%`},{id:"frameResist",label:"对方挺颈架肘抵抗",min:0,max:100,step:1,defaultValue:26,unit:"%",leftHint:"放松顺势",rightHint:"全力挺颈架臂",description:"对方抬头挺背并在胸前架起前臂防抱腰。",formatValue:i=>`${Math.round(i)}%`}],fulcrums:[{id:"underhook_anchor",name:"深插腋下钩",shortTag:"腋钩 40",weight:40,defaultEnabled:!0,description:"核心支点：抢到深腋下钩才能抬高肩侧、贴近对方躯干绕背。"},{id:"collar_tie",name:"扣颈压头点",shortTag:"扣颈 35",weight:35,defaultEnabled:!0,description:"扣住后枕部下压破姿，移除后对方可轻松抬头挺胸。"},{id:"hip_trip",name:"贴髋别腿封步",shortTag:"贴髋 25",weight:25,defaultEnabled:!0,description:"用自己髋部与外脚封住对方后撤路线，形成跌落力偶。"}],grips:[{id:"gable",name:"S 扣 / 掌扣",gripFactor:1.12,leverRatio:1,escapeResist:.85,effectText:"双手在对方后腰扣紧掌扣，防被转髋挤断抱缠。"},{id:"two_on_one",name:"二控一",gripFactor:.98,leverRatio:.92,escapeResist:.72,effectText:"先控制对方单臂再切入背后，适合拉头接拿背。"},{id:"c_clamp",name:"单手搭颈",gripFactor:.7,leverRatio:.78,escapeResist:.44,effectText:"仅搭颈缺乏腋下闭合，对方抬肘即可挣开。"}],defaultGripId:"gable",defaultTightnessForSeal:86,sealOverrides:{snapForce:84,underhookDrive:84,frameResist:20},escapeSafetyNote:"站立抱缠模拟时切勿猛拽对方颈椎，先练角度与破姿节奏。",escapeOpenDesc:"有缺口时，对方能挺颈抬头架出前臂框（Frame），一步后撤脱出抱缠。",escapeBlockedDesc:"腋钩、扣颈、贴髋闭合：对方脊柱被拉弯且后脚受阻，随时可绕背或绊倒。",targetStructureLabel:"受技者颈胸曲度与双髋旋转轴",targetStructureDesc:"拉头破坏颈胸中立线后，腋下钩叠加绕步即可轻松带动整个骨盆失衡。",cameras:{iso:{position:{x:-2.42,y:1.65,z:2.15},target:{x:0,y:.86,z:0}},front:{position:{x:0,y:1.25,z:3.05},target:{x:0,y:.88,z:0}},side:{position:{x:-2.85,y:1.15,z:0},target:{x:0,y:.86,z:0}},top:{position:{x:0,y:3.3,z:.4},target:{x:0,y:.75,z:0}},closeup:{position:{x:-1.32,y:1.25,z:1.15},target:{x:0,y:1,z:0}}},evaluate(i,e,t,n){const s=this.grips.find(r=>r.id===t)??this.grips[0];return vr({fulcrums:this.fulcrums,enabledFulcrums:e,keyFulcrumId:"underhook_anchor",grip:s,body:n,driveA:i.snapForce??74,driveB:i.underhookDrive??76,tightness:i.tightness??72,resist:i.frameResist??26,targetStructureLabel:this.targetStructureLabel,mode:"wrestling",notes:{keyGap:"缺少“深插腋下钩”，没能锁住对方躯干，很容易被对方反挤退开。",otherGap:"扣颈或贴髋别腿未封住，对方可以抬头或后退稳住重心。",looseGap:"绕步切角余量太大，难以形成旋转失衡。",noThreat:"站立姿态仍稳，先通过拉头压颈把对方重心拉向前方。",forming:"抱缠已闭合！继续绕步切角即可转进侧控压制或顺势拿背裸绞。"}})},computeDualPose(i,e,t,n){const s=qe(n.defenderKg),r=qe(n.attackerKg),a=ee((i.snapForce??74)/100,0,1),o=ee((i.underhookDrive??76)/100,0,1),l=ee((i.tightness??72)/100,0,1),c=ee((i.frameResist??26)/100,0,1),h=e.has("underhook_anchor"),u=e.has("collar_tie"),d=a*(u?26:10)-c*14,p=s.chestHalfDepth+r.chestHalfDepth+.14,g=ie(p+.22,p+.02,o*(h?1:.45)),_={pose:oe({pelvisTilt:90+Math.max(0,d)*.4,pelvisTurn:-l*16,spineFlex:Math.max(0,d),neckFlex:u?a*22:0,shoulderFlexR:54,shoulderAbductR:-28,elbowFlexR:72,shoulderFlexL:58,shoulderAbductL:28,elbowFlexL:78,hipFlexR:20,hipAbductR:-14,kneeFlexR:26,hipFlexL:26,hipAbductL:14,kneeFlexL:30}),offset:{x:0,y:0,z:-g*.5},groundMode:"mat"},m={pose:oe({pelvisTilt:92,pelvisTurn:180+l*16,spineFlex:10,neckFlex:-6,shoulderFlexL:62,shoulderAbductL:20,elbowFlexL:72,shoulderFlexR:62,shoulderAbductR:-20,elbowFlexR:72,hipFlexR:24,hipAbductR:-14,kneeFlexR:30,hipFlexL:20,hipAbductL:16,kneeFlexL:26}),offset:{x:-(s.chestHalfWidth*.22)*l,y:0,z:g*.5},groundMode:"mat"};return{defender:_,attacker:m}},applyPostPoseIK(i,e,t,n,s){const r=qe(s.defenderKg),a=i.getLandmarks(),o=e.getLandmarks(),l=n.has("underhook_anchor"),h=n.has("collar_tie")?new x(a.neck.x-.04,a.head.y+.02,a.neck.z-r.headRadius*.55):new x(o.shoulderL.x+.16,o.chest.y+.04,o.chest.z-.18);Z(e,"armL",h,new x(o.shoulderL.x-.42,o.shoulderL.y+.08,o.shoulderL.z-.08));const u=l?new x(a.chest.x+r.chestHalfWidth*.65,a.chest.y-.08,a.chest.z-r.chestHalfDepth-.04):new x(o.shoulderR.x-.16,o.chest.y-.12,o.chest.z-.16);Z(e,"armR",u,new x(a.shoulderL.x+r.chestHalfWidth+.34,a.chest.y-.08,o.shoulderR.z)),Z(i,"armR",new x(o.shoulderL.x,o.shoulderL.y-.04,o.shoulderL.z-.04),new x(a.shoulderR.x-.42,a.shoulderR.y-.04,a.shoulderR.z+.1)),Z(i,"armL",new x(o.shoulderR.x,o.shoulderR.y-.04,o.shoulderR.z-.04),new x(a.shoulderL.x+.42,a.shoulderL.y-.04,a.shoulderL.z+.1))},computePadLayout(i){return[{id:"underhook_anchor",label:"深腋下钩",colorHex:1013358,labelBg:"#0b554f",size:{x:.14,y:.14,z:.14},position:{x:i.shoulderL.x+.08,y:i.shoulderL.y-.1,z:i.chest.z+.1}},{id:"collar_tie",label:"扣颈压头",colorHex:4405450,labelBg:"#312e81",size:{x:.18,y:.09,z:.14},position:{x:i.neck.x,y:i.head.y+.12,z:i.neck.z-.06}},{id:"hip_trip",label:"贴髋封步",colorHex:165063,labelBg:"#0369a1",size:{x:.24,y:.1,z:.14},position:{x:i.pelvis.x,y:i.pelvis.y,z:i.pelvis.z+.18}}]},escapeArrowAnchor(i){return{x:i.chest.x+.3,y:i.chest.y+.12,z:i.chest.z}},computeEscapeFrame(i,e,t){const n=1-Math.pow(1-i,3);if(!t){const s=Math.sin(i*Math.PI*6)*(1-i*.35);return{sliderOverrides:{},poseOverlay:{neckFlex:18+s*4,spineFlex:22+s*3},escaped:!1}}return{sliderOverrides:{snapForce:ie(e.snapForce??74,15,n),underhookDrive:ie(e.underhookDrive??76,18,n),frameResist:ie(e.frameResist??26,90,n)},poseOverlay:{spineFlex:ie(24,0,n),neckFlex:ie(18,-10,n)},defenderOffsetDelta:{z:-.34*n},escaped:!0}}},Vl={attackerKg:78,defenderKg:72,flexibility:"average"},ug="机制主要为双侧颈部血管受压（颈动脉窦为次要因素）。几秒内就可能失去意识，对方拍垫或没反应立刻松开。";function Mn(i){const e=Object.fromEntries(i.sliders.map(r=>[r.id,r.defaultValue])),t=new Set(i.fulcrums.filter(r=>r.defaultEnabled).map(r=>r.id)),n=i.evaluate(e,t,i.defaultGripId,Vl),s=i.computeDualPose(e,t,n,Vl);return{defender:s.defender,attacker:s.attacker,postIK:i.applyPostPoseIK?(r,a,o,l,c)=>{i.applyPostPoseIK(r,a,e,t,{attackerKg:c.weightKg,defenderKg:l.weightKg,flexibility:"average"},null)}:void 0}}function Tt(i,e,t,n,s){return[{id:"opt_safe",label:`① ${i}`,shortTag:"新手推荐 · 稳健",beginnerDifficulty:1,baseRating:"brilliant",baseWinDeltaPct:22,baseCardioCostPct:14,strengthRequirement:4,timingWindowScore:74,sweatSensitivity:.1,giGripBonusPct:4,favorsWrestleUp:!1,nextSceneId:n,pros:["守住核心框架与中线，先消除最直接的压制或关节威胁。"],cons:["Phase 2 将补充该动作的完整逐帧动画分支，当前先供算分与思路对照。"],nextStepHint:"稳住防线后伺机转入基础防守或回站立。",branchSteps:[]},{id:"opt_mid",label:`② ${e}`,shortTag:"看体重与体能",beginnerDifficulty:2,baseRating:"solid",baseWinDeltaPct:4,baseCardioCostPct:24,strengthRequirement:7,timingWindowScore:48,sweatSensitivity:.2,giGripBonusPct:-2,favorsWrestleUp:!0,pros:["在体能充沛且体格不吃亏时能快速抢回主动。"],cons:["消耗较大，慢半拍容易落回不利位置。"],nextStepHint:"执行前先确认剩余体能与双方体重差。",branchSteps:[]},{id:"opt_bad",label:`③ ${t}`,shortTag:"高危误区",beginnerDifficulty:1,baseRating:"blunder",baseWinDeltaPct:-26,baseCardioCostPct:20,strengthRequirement:6,timingWindowScore:28,sweatSensitivity:-.2,giGripBonusPct:-8,favorsWrestleUp:!1,nextSceneId:s,pros:["本能反应简单，但几乎不解决根本杠杆。"],cons:["容易直接送背、送直臂或被锁死颈动脉。"],nextStepHint:"先养成「贴肘收下巴 + 面向对手」的肌肉记忆。",branchSteps:[]}]}function At(i){return{id:i.id,category:i.category,name:i.name,enName:i.enName,beginnerFriendly:i.beginnerFriendly,tier:"base_pose_ready",summary:i.summary,baseWinRatePct:i.baseWinRatePct,isChoke:i.isChoke,chokeSafetyNote:i.isChoke?ug:void 0,linkedFullSceneId:i.linkedFullSceneId,defaultCamera:i.defaultCamera,introSteps:[{id:`${i.id}_base`,stepNumber:1,title:`${i.name} · 基础位姿`,commentary:i.commentary,durationSec:.8,collisionMode:i.collisionMode,cameraTargetY:i.cameraTargetY,keyframe:i.keyframe}],decisionPrompt:`当前处于「${i.name}」基础位姿（Phase 2 待补充多帧过渡动画），下方仍可实时模拟体格与体能算分：`,defenseOptions:i.options}}const dg=[At({id:"single_leg",category:"takedown_defense",name:"单腿摔",enName:"Single Leg Takedown",beginnerFriendly:!0,summary:"对手抱起我方右腿控制高度，防守核心是重压肩头、贴脸下压并后跳抽腿。",commentary:"单腿摔关键在头耳紧贴胸侧防断头台；我方应先压稳对方头部再考虑转髋抽腿（Whizzer）。",baseWinRatePct:38,collisionMode:"standing",cameraTargetY:.72,defaultCamera:{position:{x:-2.45,y:1.52,z:2.35},target:{x:-.08,y:.72,z:0}},keyframe:{defender:{pose:oe({pelvisTilt:90,spineFlex:12,shoulderFlexR:54,elbowFlexR:62,shoulderFlexL:48,elbowFlexL:64,hipFlexR:72,hipAbductR:-14,kneeFlexR:42,hipFlexL:16,hipAbductL:14,kneeFlexL:24}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:118,pelvisTurn:180,spineFlex:12,neckFlex:-10,shoulderFlexR:64,elbowFlexR:86,shoulderFlexL:64,elbowFlexL:86,hipFlexR:48,kneeFlexR:64,hipFlexL:34,kneeFlexL:48}),offset:{x:-.24,y:0,z:.34},groundMode:"mat"}},options:Tt("抢 Whizzer 内扣 + 下压头顶抽腿","顺势跳入封闭防守","单脚原地僵站往后仰","turtle","double_leg")}),At({id:"body_lock",category:"takedown_defense",name:"抱腰摔",enName:"Body Lock Takedown",beginnerFriendly:!0,summary:"站立抱缠（Clinch）拉头控腰，先抢腋下钩与低重心防被别腿带倒。",commentary:"胸髋贴紧时靠头位置与腋下钩决胜负；重磅对手贴死腰部时切勿直挺腰背硬扛。",baseWinRatePct:40,collisionMode:"standing",cameraTargetY:.84,defaultCamera:{position:{x:-2.42,y:1.65,z:2.15},target:{x:0,y:.86,z:0}},keyframe:Mn(fh),options:Tt("抢腋下钩并后撤沉髋","贴髋尝试反别腿互摔","双脚并拢直背硬拉",void 0,"back_control")}),At({id:"closed_guard",category:"bottom_guard",name:"封闭防守",enName:"Closed Guard",beginnerFriendly:!0,summary:"新手下位最可靠的避风港：双脚交叉锁住对方后腰，不断拉头破姿破坏对方起身。",commentary:"封闭防守不只是夹着腰：腿要不停往胸口拉对方骨盆，手控头腕不让对方双手顶肋站起。",baseWinRatePct:54,collisionMode:"guard_choke",cameraTargetY:.36,defaultCamera:{position:{x:-2.2,y:1.5,z:2.15},target:{x:0,y:.36,z:0}},keyframe:{defender:{pose:oe({pelvisTilt:-8,spineFlex:20,neckFlex:18,shoulderFlexR:52,elbowFlexR:68,shoulderFlexL:64,elbowFlexL:62,hipFlexR:92,hipAbductR:-24,kneeFlexR:92,hipFlexL:92,hipAbductL:24,kneeFlexL:92}),offset:{x:0,y:0,z:-.22},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:112,pelvisTurn:180,spineFlex:18,shoulderFlexR:48,elbowFlexR:56,shoulderFlexL:48,elbowFlexL:56,hipFlexR:92,hipAbductR:-18,kneeFlexR:110,hipFlexL:92,hipAbductL:18,kneeFlexL:110}),offset:{x:0,y:0,z:.16},groundMode:"mat"}},options:Tt("双膝内收控头腕破重心","开脚威胁三角/花扫","双脚松开仰躺休息","triangle","side_control")}),At({id:"butterfly_guard",category:"bottom_guard",name:"蝴蝶防守",enName:"Butterfly Guard",beginnerFriendly:!1,summary:"坐姿双脚背内勾对方大腿内侧，无道服高机动防守与反拉扫腿体系。",commentary:"核心在于保持头低于对方胸肩或抢到腋下钩，绝不能背贴平躺变成无钩靶子。",baseWinRatePct:48,collisionMode:"guard_choke",cameraTargetY:.44,defaultCamera:{position:{x:-2.25,y:1.48,z:2.15},target:{x:0,y:.42,z:0}},keyframe:{defender:{pose:oe({pelvisTilt:68,spineFlex:16,shoulderFlexR:54,elbowFlexR:68,shoulderFlexL:54,elbowFlexL:68,hipFlexR:84,hipAbductR:-28,kneeFlexR:110,hipFlexL:84,hipAbductL:28,kneeFlexL:110}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:108,pelvisTurn:180,spineFlex:14,hipFlexR:88,hipAbductR:-22,kneeFlexR:108,hipFlexL:88,hipAbductL:22,kneeFlexL:108}),offset:{x:0,y:0,z:.26},groundMode:"mat"}},options:Tt("双肘护头抢腋下钩控腕","后仰抬钩强行掀扫","向后倒躺丢失双钩","ashi_garami","side_control")}),At({id:"half_guard",category:"bottom_guard",name:"半防守与膝盾",enName:"Half Guard / Knee Shield",beginnerFriendly:!0,summary:"被压制后最常用的过渡恢复位：侧身用膝盾顶住胸腹阻断对手贴近压脸。",commentary:"只要不平躺且膝盾立在双方之间，对手就很难给出有效交叉压脸（Crossface）。",baseWinRatePct:44,collisionMode:"top_pin",cameraTargetY:.34,defaultCamera:{position:{x:-2.25,y:1.52,z:2.1},target:{x:-.04,y:.32,z:0}},keyframe:{defender:{pose:oe({pelvisTilt:0,pelvisSide:-38,spineFlex:12,shoulderFlexR:52,elbowFlexR:86,shoulderFlexL:58,elbowFlexL:88,hipFlexR:86,hipAbductR:-14,kneeFlexR:112,hipFlexL:62,hipAbductL:18,kneeFlexL:92}),offset:{x:.12,y:0,z:.04},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:148,pelvisTurn:110,spineFlex:8,hipFlexR:72,hipAbductR:-18,kneeFlexR:98,hipFlexL:58,hipAbductL:22,kneeFlexL:84}),offset:{x:-.44,y:.42,z:-.14},groundMode:"pin_contact"}},options:Tt("立稳膝盾 + 手帧防压脸并找腋钩","猛力钻头抱单腿起身","放平双肩撤掉膝盾","single_leg","side_control")}),At({id:"turtle",category:"bottom_guard",name:"龟防",enName:"Turtle Position",beginnerFriendly:!0,summary:"伏跪蜷缩保护颈肋，是避免压制计分的应急位，但不能长期停滞防止被插双钩拿背。",commentary:"龟防铁律：双肘夹紧膝盖内侧封堵钩腿通道，下巴紧贴锁骨随时准备坐回防守。",baseWinRatePct:32,collisionMode:"guard_choke",cameraTargetY:.44,defaultCamera:{position:{x:-2.2,y:1.48,z:2.05},target:{x:0,y:.42,z:0}},keyframe:{defender:{pose:oe({pelvisTilt:168,spineFlex:26,neckFlex:18,shoulderFlexR:54,elbowFlexR:118,shoulderFlexL:54,elbowFlexL:118,hipFlexR:108,kneeFlexR:122,hipFlexL:108,kneeFlexL:122}),offset:{x:0,y:0,z:.14},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:128,pelvisTurn:0,spineFlex:16,shoulderFlexR:54,elbowFlexR:62,shoulderFlexL:54,elbowFlexL:62,hipFlexR:88,kneeFlexR:106,hipFlexL:88,kneeFlexL:106}),offset:{x:0,y:0,z:-.34},groundMode:"mat"}},options:Tt("夹肘护颈 + 顺势坐臀回半防/封闭","直接抬头往外猛起身","肘膝张开原地僵蹲","half_guard","back_control")}),At({id:"mount",category:"pin_escape",name:"骑乘",enName:"Mount Position",beginnerFriendly:!0,summary:"对手跨坐胸腹形成最大重力压制，逃脱首要原则是双肘贴肋保护颈臂、切忌直臂乱推。",commentary:"高骑进腋窝后起桥失效；应先在低骑封腕起桥（Upa）或虾行肘膝逃脱（Elbow-Knee）。",baseWinRatePct:24,collisionMode:"top_pin",cameraTargetY:.34,defaultCamera:{position:{x:-2.4,y:1.72,z:2.08},target:{x:0,y:.32,z:-.05}},keyframe:Mn(uh),options:Tt("屈肘贴肋 + 侧身虾行插膝回半防","封住同侧手腕和脚再起桥翻身","伸直双臂顶胸口乱推","half_guard","armbar")}),At({id:"north_south",category:"pin_escape",name:"南北位",enName:"North-South Position",beginnerFriendly:!1,summary:"对手头对脚跨胸压住肩线，重点防对手切转南北绞或顺势拿臂木村。",commentary:"双肘收窄护肋、手架髋骨阻止对方胸口下沉，同时创造侧转恢复腿部空间。",baseWinRatePct:28,collisionMode:"top_pin",cameraTargetY:.28,defaultCamera:{position:{x:-2.35,y:1.62,z:1.98},target:{x:0,y:.28,z:-.18}},keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:4,neckFlex:12,shoulderFlexR:48,elbowFlexR:92,shoulderFlexL:48,elbowFlexL:92,hipFlexR:62,kneeFlexR:96,hipFlexL:62,kneeFlexL:96}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:168,pelvisTurn:0,spineFlex:-6,shoulderFlexR:48,elbowFlexR:64,shoulderFlexL:48,elbowFlexL:64,hipFlexR:54,hipAbductR:-20,kneeFlexR:88,hipFlexL:54,hipAbductL:20,kneeFlexL:88}),offset:{x:0,y:.44,z:-.42},groundMode:"pin_contact"}},options:Tt("双肘贴肋架髋 + 侧转找回侧控/半防","猛起桥硬掀翻对手","把手伸过头顶抱对手大腿","side_control","north_south_choke")}),At({id:"back_control",category:"pin_escape",name:"拿背",enName:"Back Control",beginnerFriendly:!0,summary:"全场最危险的落后位置：双手先保颈防裸绞（Two-on-one），再设法把肩背贴回垫面。",commentary:"在双钩与安全带控制下，优先收紧下巴并用双手抓死绞臂（非抓脚钩），避免被瞬间锁死。",baseWinRatePct:18,collisionMode:"guard_choke",cameraTargetY:.56,defaultCamera:{position:{x:-2.05,y:1.56,z:2.02},target:{x:0,y:.62,z:-.05}},keyframe:Mn(eo),options:Tt("死收下巴 + 双手控绞臂并滑背贴垫","尝试扒开对手下半身脚钩","挺胸抬头往后硬顶",void 0,"rnc")}),At({id:"americana",category:"submission_escape",name:"美国锁",enName:"Americana / Keylock",beginnerFriendly:!0,summary:"肩外旋锁：已包含完整 5 步推演场景，可一键跳转至「侧控与压脸（接美国锁推演）」。",commentary:"手腕被钉死在垫面时抬肘才会产生强扭矩；解脱核心是收肘贴肋并双手互扣保护。",baseWinRatePct:26,collisionMode:"top_pin",cameraTargetY:.28,defaultCamera:{position:{x:-2.35,y:1.72,z:2.02},target:{x:-.24,y:.28,z:-.18}},keyframe:Mn(dh),linkedFullSceneId:"side_control",options:Tt("双手互扣护腕 + 屈肘贴肋虾行","借汗水尝试向外微拉手腕","背向翻身躲避疼痛","half_guard","back_control")}),At({id:"kimura",category:"submission_escape",name:"木村锁",enName:"Kimura",beginnerFriendly:!0,summary:"肩内旋锁：双手四字锁腕推向后背，初阶必会「抓裤腰/贴腰线」争取时间。",commentary:"一旦肘弯 90° 被拉离肋骨并扭向背后就必须立刻拍垫；防守先靠抓大腿/腰带稳住肘部。",baseWinRatePct:26,collisionMode:"top_pin",cameraTargetY:.3,defaultCamera:{position:{x:-2.35,y:1.72,z:2.08},target:{x:-.22,y:.34,z:-.1}},keyframe:Mn(ph),options:Tt("双手抓大腿/裤腰锁定肩角防拉背","顺势前滚抢反制位","放松手臂让手腕脱离身体",void 0,"armbar")}),At({id:"armbar",category:"submission_escape",name:"十字固",enName:"Armbar",beginnerFriendly:!0,summary:"肘关节超伸锁：髋顶肘后形成杠杆支点，防御关键是屈肘抱手、转拇指偏离发力面。",commentary:"痛感通常先到但绝不硬扛：未成型前迅速屈肘抱手（S扣）并把肘尖抽离对方髋部。",baseWinRatePct:22,collisionMode:"joint_lock",cameraTargetY:.38,defaultCamera:{position:{x:1.75,y:1.82,z:2.1},target:{x:-.22,y:.36,z:-.34}},keyframe:Mn(oh),options:Tt("双手紧抱 + 转拇指并顺势往头侧翻堆压","纯靠肱二头肌硬扛拉回","慌乱往后硬抽直臂","side_control",void 0)}),At({id:"rnc",category:"submission_escape",name:"裸绞",enName:"Rear Naked Choke",beginnerFriendly:!0,isChoke:!0,summary:"背后血流绞：肘尖对准喉下挤压双侧颈动脉，绝无倒计时，拍垫即松！",commentary:"机制主要是双侧颈部血管受压。防守永远先「双手拉死绞臂手腕」并把下巴埋紧锁骨。",baseWinRatePct:16,collisionMode:"guard_choke",cameraTargetY:.62,defaultCamera:{position:{x:-2.05,y:1.62,z:2.02},target:{x:0,y:.62,z:-.05}},keyframe:Mn(eo),options:Tt("二控一扯下绞臂 + 下巴埋胸滑背贴垫","快速拧头试图钻开肘窝","用单手硬掰对方二头肌",void 0,void 0)}),At({id:"guillotine",category:"submission_escape",name:"断头台",enName:"Guillotine Choke",beginnerFriendly:!0,isChoke:!0,summary:"正面环颈高频绞技（常见于下潜低头时），防断头台第一步是立刻抬头过肩并控手。",commentary:"被抱头时立刻往对方环颈手臂相反一侧跳腿过腿（Von Flue 思路），绝不原地低头猛挣。",baseWinRatePct:28,collisionMode:"standing",cameraTargetY:.68,defaultCamera:{position:{x:-2.35,y:1.56,z:2.15},target:{x:0,y:.66,z:0}},keyframe:{defender:{pose:oe({pelvisTilt:114,spineFlex:22,neckFlex:18,shoulderFlexR:58,elbowFlexR:74,shoulderFlexL:58,elbowFlexL:74,hipFlexR:54,kneeFlexR:84,hipFlexL:58,kneeFlexL:86}),offset:{x:0,y:0,z:-.36},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:98,pelvisTurn:180,spineFlex:14,shoulderFlexR:68,elbowFlexR:98,shoulderFlexL:58,elbowFlexL:88,hipFlexR:38,kneeFlexR:54,hipFlexL:34,kneeFlexL:48}),offset:{x:.08,y:0,z:.36},groundMode:"mat"}},options:Tt("双手控绞臂手腕 + 跳到无头侧压肩","抬头挺腰尝试硬抽脖子","慌乱顺势跪趴低头冲撞","side_control",void 0)}),At({id:"north_south_choke",category:"submission_escape",name:"南北绞",enName:"North-South Choke",beginnerFriendly:!1,isChoke:!0,summary:"无道服高隐蔽血流绞，利用侧肋与环颈前臂挤压双侧颈血管，应提前防对方滑低肩位。",commentary:"一旦对方胸口越压越低且喉部陷入二头肌下，立刻转向对手并推高对方的腋下/肋侧空间。",baseWinRatePct:24,collisionMode:"top_pin",cameraTargetY:.28,defaultCamera:{position:{x:-2.25,y:1.56,z:1.95},target:{x:0,y:.26,z:-.18}},keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:2,neckTurn:-22,shoulderFlexR:52,elbowFlexR:84,shoulderFlexL:48,elbowFlexL:88,hipFlexR:56,kneeFlexR:92,hipFlexL:56,kneeFlexL:92}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:172,pelvisTurn:0,spineFlex:-4,shoulderFlexR:62,elbowFlexR:92,shoulderFlexL:44,elbowFlexL:72,hipFlexR:48,hipAbductR:-22,kneeFlexR:82,hipFlexL:48,hipAbductL:22,kneeFlexL:82}),offset:{x:-.06,y:.42,z:-.44},groundMode:"pin_contact"}},options:Tt("双肘护颌 + 推肋转向对手造气道空间","左右猛扭脖子挣扎","伸直双臂抱对手后背拉近","side_control",void 0)}),At({id:"triangle",category:"submission_escape",name:"三角绞",enName:"Triangle Choke",beginnerFriendly:!0,isChoke:!0,summary:"标准四字腿锁 + 一手在内一手在外，核心逃脱是立刻抬头挺直脊柱并防对方拉头切角。",commentary:"在「腿弯扣踝」还没锁死前，外侧手顶髋、抬头挺胸并顺势堆压是最经典解脱顺序。",baseWinRatePct:26,collisionMode:"guard_choke",cameraTargetY:.48,defaultCamera:{position:{x:-2.25,y:1.68,z:2.15},target:{x:0,y:.5,z:.02}},keyframe:Mn(ch),options:Tt("外侧手顶髋 + 抬头挺背堆压破扣踝","抱紧对方双腿向后拖步拉距","顺势往被困手臂一侧低头栽倒","side_control",void 0)}),At({id:"arm_triangle",category:"submission_escape",name:"肩固绞",enName:"Arm-Triangle Choke",beginnerFriendly:!0,isChoke:!0,summary:"利用自己被压在脸颊一侧的手臂与对手二头肌夹闭双侧颈血管，防御先「接电话动作」。",commentary:"被困手臂抬起贴耳做出「接电话（Answer the Phone）」动作，并保持面朝对手侧身减轻挤压。",baseWinRatePct:28,collisionMode:"top_pin",cameraTargetY:.3,defaultCamera:{position:{x:-2.3,y:1.62,z:2.02},target:{x:-.1,y:.28,z:-.14}},keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:4,neckTurn:28,shoulderFlexR:72,shoulderAbductR:-18,elbowFlexR:112,shoulderFlexL:42,elbowFlexL:86,hipFlexR:54,kneeFlexR:88,hipFlexL:58,kneeFlexL:88}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:168,pelvisTurn:90,spineFlex:-6,shoulderFlexL:64,elbowFlexL:92,shoulderFlexR:54,elbowFlexR:82,hipFlexR:58,hipAbductR:-22,kneeFlexR:92,hipFlexL:38,hipAbductL:24,kneeFlexL:64}),offset:{x:-.34,y:.42,z:-.22},groundMode:"pin_contact"}},options:Tt("被困手「接电话」贴耳 + 面向对手收空间","试图往反方向起桥滚身","放开手肘向下伸直手臂","half_guard",void 0)}),At({id:"ashi_garami",category:"submission_escape",name:"直脚踝锁 / 基础缠腿",enName:"Ashi Garami / Straight Ankle Lock",beginnerFriendly:!1,summary:"无道服基础下肢缠斗位：先守住「踩脚底/藏脚跟」，一旦膝线被锁死切勿硬滚硬抽。",commentary:"提示：足跟勾方向与主伤韧带在各教材表述略有差异；面对缠腿优先推掉外脚踩踏、藏起脚跟并尽快拍垫。",baseWinRatePct:30,collisionMode:"joint_lock",cameraTargetY:.34,defaultCamera:{position:{x:1.85,y:1.62,z:2.18},target:{x:-.22,y:.34,z:.44}},keyframe:Mn(hh),options:Tt("把脚掌踩实垫面「穿靴子」+ 推掉对手外脚清膝线","顺对手扭转方向早期轻滚卸力","膝线被锁死后猛力反向抽腿",void 0,void 0)})];function $i(i){const e=i.getMinGroundY();Number.isFinite(e)&&i.translateWorld(0,.002-e,0)}function pg(i,e,t,n){const s=Yn(n),r=i.getLandmarks(),a=e.getLandmarks();if(Math.max(0,Math.min(1,t))>.15){Z(e,"legR",new x(a.hipR.x+.04,.06,a.pelvis.z-.18),new x(a.hipR.x+.06,.24,a.pelvis.z-.44),125),Z(e,"legL",new x(a.hipL.x-.18,.065,a.pelvis.z+.28),new x(a.hipL.x-.22,.42,a.pelvis.z-.12),118),$i(e);const l=e.getLandmarks(),c=new x(r.kneeR.x-s.thighRadius*.45,r.kneeR.y-.01,r.kneeR.z-s.thighRadius-.02),h=new x(r.kneeL.x+s.thighRadius*.45,r.kneeL.y-.01,r.kneeL.z-s.thighRadius-.02);Z(e,"armL",c,new x(r.kneeR.x-s.thighRadius-.36,r.kneeR.y+.06,l.shoulderL.z)),Z(e,"armR",h,new x(r.kneeL.x+s.thighRadius+.36,r.kneeL.y+.06,l.shoulderR.z)),Z(i,"armR",new x(l.shoulderL.x,l.shoulderL.y+.04,l.shoulderL.z),new x(r.shoulderR.x-.38,r.shoulderR.y+.08,r.shoulderR.z+.12)),Z(i,"armL",new x(l.shoulderR.x,l.shoulderR.y+.04,l.shoulderR.z),new x(r.shoulderL.x+.38,r.shoulderL.y+.08,r.shoulderL.z+.12))}}function Wl(i,e,t,n){const s=Yn(n),r=i.getLandmarks(),a=e.getLandmarks();Z(e,"legR",new x(a.hipR.x+.06,.065,a.pelvis.z+.22),new x(a.hipR.x+.1,.14,a.pelvis.z-.2),120),Z(e,"legL",new x(a.hipL.x-.06,.065,a.pelvis.z+.22),new x(a.hipL.x-.1,.14,a.pelvis.z-.2),120),$i(e);const o=e.getLandmarks();Z(e,"armR",new x(r.hipL.x+s.thighRadius*.4,r.hipL.y+.08,r.hipL.z+.04),new x(o.shoulderR.x+.26,o.chest.y,o.shoulderR.z-.04)),Z(e,"armL",new x(r.hipR.x-s.thighRadius*.4,r.hipR.y+.08,r.hipR.z+.04),new x(o.shoulderL.x-.26,o.chest.y,o.shoulderL.z-.04))}function Xl(i,e,t,n,s){const r=Yn(s),a=i.getLandmarks(),o=e.getLandmarks();Z(e,"legR",new x(o.hipR.x+.06,.06,o.pelvis.z+.24),new x(o.hipR.x+.14,.14,o.pelvis.z-.18),122),Z(e,"legL",new x(o.hipL.x-.06,.06,o.pelvis.z+.24),new x(o.hipL.x-.14,.14,o.pelvis.z-.18),122),$i(e);const l=e.getLandmarks(),c=l.pelvis.z+r.pelvisHalfDepth+.08,h=l.pelvis.y+.1;Z(i,"legR",new x(l.pelvis.x+.04,h,c),new x(l.pelvis.x-r.pelvisHalfWidth-.22,h+.14,a.pelvis.z+.26),118),Z(i,"legL",new x(l.pelvis.x-.04,h+.02,c+.03),new x(l.pelvis.x+r.pelvisHalfWidth+.22,h+.14,a.pelvis.z+.26),118),Z(i,"armL",new x(l.neck.x,l.head.y+.02,l.neck.z+.08),new x(a.shoulderL.x+.28,a.chest.y+.24,a.chest.z+.14)),Z(i,"armR",new x(l.shoulderL.x,l.chest.y-.04,l.chest.z-.06),new x(a.shoulderR.x-.28,a.chest.y+.12,a.chest.z+.12))}function Yl(i,e,t,n){const s=Yn(n),r=i.getLandmarks();$i(i),$i(e);const a=e.getLandmarks(),o=i.getLandmarks();Z(i,"legR",new x(a.hipL.x+.04,.16,a.pelvis.z-.06),new x(o.hipR.x-s.thighRadius-.16,.34,o.pelvis.z+.18),126),Z(i,"legL",new x(a.hipR.x-.04,.16,a.pelvis.z-.06),new x(o.hipL.x+s.thighRadius+.16,.34,o.pelvis.z+.18),126),Z(i,"armR",new x(a.shoulderL.x,a.shoulderL.y-.1,a.chest.z),new x(r.shoulderR.x-.24,r.chest.y,r.chest.z+.12)),Z(i,"armL",new x(a.wristR.x,a.wristR.y+.02,a.wristR.z),new x(r.shoulderL.x+.26,r.chest.y+.06,r.chest.z+.14))}function $l(i,e,t,n){const s=Yn(n),r=e.getLandmarks(),a=i.getLandmarks();Z(e,"legR",new x(r.hipR.x+.06,.06,r.pelvis.z+.2),new x(r.hipR.x+.1,.14,r.pelvis.z-.22),120),Z(e,"legL",new x(r.hipL.x-.1,.06,a.chest.z+.1),new x(r.hipL.x-.16,.16,a.chest.z-.08),118),$i(e);const o=e.getLandmarks();Z(i,"armR",new x(o.chest.x-.06,o.chest.y,o.chest.z+.04),new x(a.shoulderR.x-.18,a.chest.y+.12,a.chest.z),35),Z(i,"armL",new x(o.chest.x+.1,o.chest.y,o.chest.z+.04),new x(a.shoulderL.x+.22,a.chest.y+.12,a.chest.z),40);const l=i.getLandmarks();Z(e,"armL",l.wristR.clone().add(new x(-.02,0,-.02)),new x(o.shoulderL.x-.22,o.chest.y+.1,o.chest.z)),Z(e,"armR",l.elbowR.clone().add(new x(.02,.02,0)),new x(o.shoulderR.x+s.chestHalfWidth*.6,o.chest.y+.08,o.chest.z))}const to={id:"double_leg",category:"takedown_defense",name:"双腿摔（被下潜推演）",enName:"Double Leg Takedown",beginnerFriendly:!0,tier:"full_interactive",summary:"完整 5 步推演：站立对峙 → 对手降步抱腿 → 倒地落位 → 触发三选一防守决策动画与复盘。",baseWinRatePct:35,defaultCamera:{position:{x:-2.75,y:1.72,z:2.75},target:{x:-.05,y:.72,z:.05}},introSteps:[{id:"dl_step_1_stance",stepNumber:1,title:"站立对峙",commentary:"双方保持低重心站姿与手部框架。记住：防抱腿第一道防线是头手，其次才是髋部后撤。",durationSec:.8,collisionMode:"standing",cameraTargetY:.86,keyframe:{defender:{pose:oe({pelvisTilt:94,spineFlex:10,neckFlex:-6,shoulderFlexR:48,shoulderAbductR:-24,elbowFlexR:86,shoulderFlexL:48,shoulderAbductL:24,elbowFlexL:86,hipFlexR:26,hipAbductR:-14,kneeFlexR:32,hipFlexL:22,hipAbductL:16,kneeFlexL:28}),offset:{x:0,y:0,z:-.44},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:96,pelvisTurn:180,spineFlex:14,neckFlex:-8,shoulderFlexR:52,shoulderAbductR:-24,elbowFlexR:84,shoulderFlexL:52,shoulderAbductL:24,elbowFlexL:84,hipFlexR:30,hipAbductR:-14,kneeFlexR:38,hipFlexL:24,hipAbductL:16,kneeFlexL:32}),offset:{x:0,y:0,z:.44},groundMode:"mat"}}},{id:"dl_step_2_shoot",stepNumber:2,title:"对手降步下潜抱腿",commentary:"对手降重心前膝跪垫、头贴我方右侧肋腰，双手从大腿外侧绕到膝弯后方开始破坏重心。",durationSec:1.5,easing:"easeInOutCubic",collisionMode:"standing",cameraTargetY:.72,keyframe:{defender:{pose:oe({pelvisTilt:84,spineFlex:16,neckFlex:10,shoulderFlexR:52,shoulderAbductR:-22,elbowFlexR:60,shoulderFlexL:52,shoulderAbductL:22,elbowFlexL:60,hipFlexR:36,hipAbductR:-18,kneeFlexR:46,hipFlexL:42,hipAbductL:18,kneeFlexL:50}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:142,pelvisTurn:180,spineFlex:10,neckFlex:-20,shoulderFlexR:56,shoulderAbductR:-24,elbowFlexR:72,shoulderFlexL:56,shoulderAbductL:24,elbowFlexL:72,hipFlexR:106,hipAbductR:-16,kneeFlexR:124,ankleFlexR:-28,hipFlexL:86,hipAbductL:22,kneeFlexL:96,ankleFlexL:-24}),offset:{x:-.26,y:0,z:.3},groundMode:"mat"},postIK:pg}},{id:"dl_step_3_takedown",stepNumber:3,title:"倒地落位（主动收下巴保护）",commentary:"被摔倒的瞬间千万别伸直手掌撑地或发呆！收下巴圆背滚动卸力，双腿立即弯膝准备迎接压迫。",durationSec:1.4,easing:"easeOutQuad",collisionMode:"guard_choke",cameraTargetY:.38,keyframe:{defender:{pose:oe({pelvisTilt:12,spineFlex:18,neckFlex:22,shoulderFlexR:42,shoulderAbductR:-20,elbowFlexR:88,shoulderFlexL:42,shoulderAbductL:20,elbowFlexL:88,hipFlexR:72,hipAbductR:-24,kneeFlexR:92,hipFlexL:72,hipAbductL:24,kneeFlexL:92}),offset:{x:0,y:0,z:-.28},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:112,pelvisTurn:180,spineFlex:18,neckFlex:6,shoulderFlexR:54,shoulderAbductR:-24,elbowFlexR:62,shoulderFlexL:54,shoulderAbductL:24,elbowFlexL:62,hipFlexR:88,hipAbductR:-18,kneeFlexR:108,hipFlexL:88,hipAbductL:18,kneeFlexL:108}),offset:{x:0,y:0,z:.3},groundMode:"mat"},postIK:Wl}},{id:"dl_step_4_decision",stepNumber:4,title:"黄金 1 秒决策点",commentary:"你已落入下位，对手正准备控髋过腿！此时请选择你的第一步应对，观察动画结果与象棋式胜率变化。",durationSec:.65,easing:"easeInOutCubic",collisionMode:"guard_choke",pauseForDecision:!0,cameraTargetY:.34,keyframe:{defender:{pose:oe({pelvisTilt:10,spineFlex:16,neckFlex:18,shoulderFlexR:38,shoulderAbductR:-22,elbowFlexR:94,shoulderFlexL:38,shoulderAbductL:22,elbowFlexL:94,hipFlexR:82,hipAbductR:-28,kneeFlexR:88,hipFlexL:82,hipAbductL:28,kneeFlexL:88}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:104,pelvisTurn:180,spineFlex:16,neckFlex:8,shoulderFlexR:52,shoulderAbductR:-22,elbowFlexR:58,shoulderFlexL:52,shoulderAbductL:22,elbowFlexL:58,hipFlexR:92,hipAbductR:-18,kneeFlexR:112,hipFlexL:92,hipAbductL:18,kneeFlexL:112}),offset:{x:0,y:0,z:.24},groundMode:"mat"},postIK:Wl}}],decisionPrompt:"刚被双腿摔放倒、对手还没稳住压胸过腿，你立刻怎么选？",defenseOptions:[{id:"closed_guard_posture",label:"① 顺势封闭防守 + 控头破重心",shortTag:"新手推荐 · 低消耗保命",beginnerDifficulty:1,baseRating:"brilliant",baseWinDeltaPct:26,baseCardioCostPct:12,strengthRequirement:4,timingWindowScore:78,sweatSensitivity:-.15,giGripBonusPct:6,favorsWrestleUp:!1,nextSceneId:"closed_guard",pros:["双脚交叉扣在对手后腰，立刻阻断对手直接压胸过腿。","新手最容易掌握，体能消耗低，还能拉头破重心争取喘息时间。"],cons:["如果对手身材高大且死撑挺背，需要继续移动髋部造角度进攻。"],nextStepHint:"稳住封闭防守后，可顺势控袖/控头威胁三角绞、十字固或拉起翻身。",branchSteps:[{id:"dl_b1_wrap",stepNumber:5,title:"抬髋收腿缠腰",commentary:"先用肘收紧护肋，双腿从对手外侧主动抬高包住对方骨盆与后腰，不给对手站直压腿的空间。",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.34,keyframe:{defender:{pose:oe({pelvisTilt:-8,spineFlex:18,neckFlex:18,hipFlexR:92,hipAbductR:-28,kneeFlexR:84,hipFlexL:92,hipAbductL:28,kneeFlexL:84}),offset:{x:0,y:0,z:-.22},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:108,pelvisTurn:180,spineFlex:18,neckFlex:10,hipFlexR:92,hipAbductR:-18,kneeFlexR:110,hipFlexL:92,hipAbductL:18,kneeFlexL:110}),offset:{x:0,y:0,z:.16},groundMode:"mat"},postIK:Xl}},{id:"dl_b1_lock",stepNumber:6,title:"扣踝封闭 + 控头破姿",commentary:"双脚踝在对手后腰交叉锁紧，同时左手拉颈破低对方重心、右手控腕，局势成功稳住！",durationSec:1.1,collisionMode:"guard_choke",cameraTargetY:.36,keyframe:{defender:{pose:oe({pelvisTilt:-10,spineFlex:22,neckFlex:20,hipFlexR:96,hipAbductR:-22,kneeFlexR:92,hipFlexL:96,hipAbductL:22,kneeFlexL:92}),offset:{x:0,y:0,z:-.2},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:122,pelvisTurn:180,spineFlex:24,neckFlex:14,hipFlexR:96,hipAbductR:-18,kneeFlexR:114,hipFlexL:96,hipAbductL:18,kneeFlexL:114}),offset:{x:0,y:0,z:.14},groundMode:"mat"},postIK:Xl}}]},{id:"rushed_butterfly",label:"② 仓促坐起做蝴蝶钩反拉扫腿",shortTag:"看体重与时机 · 进阶向",beginnerDifficulty:3,baseRating:"solid",baseWinDeltaPct:6,baseCardioCostPct:28,strengthRequirement:7,timingWindowScore:44,sweatSensitivity:-.25,giGripBonusPct:5,favorsWrestleUp:!0,nextSceneId:"butterfly_guard",pros:["如果时机与体格占优，能直接把对手掀翻拿下上位，甚至顺势起身。"],cons:["新手落地仓促坐起容易失去后背支撑，一旦被对手推胸压平或抱颈，很快被压扁过腿。","对核心、爆发力与双脚内勾手感要求很高，体能消耗明显高于封闭防守。"],nextStepHint:"若成功建立蝴蝶钩，可继续练习腋下钩反扫（Sweep）或造空间 Wrestle-up。",branchSteps:[{id:"dl_b2_sit",stepNumber:5,title:"急坐起身塞入蝴蝶钩",commentary:"迅速收腹坐起，尝试将双脚背内勾到对手大腿内侧，但此时对手重心仍压得很高。",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.42,keyframe:{defender:{pose:oe({pelvisTilt:68,spineFlex:18,neckFlex:10,hipFlexR:84,hipAbductR:-28,kneeFlexR:112,hipFlexL:84,hipAbductL:28,kneeFlexL:112}),offset:{x:0,y:0,z:-.22},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:114,pelvisTurn:180,spineFlex:16,neckFlex:8,hipFlexR:86,hipAbductR:-22,kneeFlexR:108,hipFlexL:86,hipAbductL:22,kneeFlexL:108}),offset:{x:0,y:0,z:.24},groundMode:"mat"},postIK:Yl}},{id:"dl_b2_elevate",stepNumber:6,title:"抢腋下钩尝试侧倾抬起",commentary:"体格接近且动作熟练时可拉偏重心；若新手慢半拍或体能不足，极易被对手反压进半防守。",durationSec:1.2,collisionMode:"guard_choke",cameraTargetY:.4,keyframe:{defender:{pose:oe({pelvisTilt:52,pelvisSide:22,spineFlex:20,hipFlexR:92,hipAbductR:-24,kneeFlexR:98,hipFlexL:82,hipAbductL:24,kneeFlexL:106}),offset:{x:0,y:0,z:-.2},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:118,pelvisTurn:180,pelvisSide:-16,spineFlex:20,hipFlexR:84,hipAbductR:-24,kneeFlexR:106,hipFlexL:84,hipAbductL:24,kneeFlexL:106}),offset:{x:.06,y:0,z:.22},groundMode:"mat"},postIK:Yl}}]},{id:"straight_arm_push",label:"③ 仰躺伸直双臂乱推胸口",shortTag:"新手高频误区",beginnerDifficulty:1,baseRating:"blunder",baseWinDeltaPct:-24,baseCardioCostPct:24,strengthRequirement:8,timingWindowScore:30,sweatSensitivity:.25,giGripBonusPct:-8,favorsWrestleUp:!1,nextSceneId:"armbar",pros:["纯属本能反应，短时间能推开几厘米视线空间。"],cons:["双臂彻底离开肋骨框架变成杠杆长臂，对手压住重心顺势就能切过去拿十字固！","双腿松开不缠腰，极易被瞬间切进侧控或骑乘。"],nextStepHint:"若已犯错伸直手腕，必须立刻屈肘收回贴肋并侧身找回腿部防守。",branchSteps:[{id:"dl_b3_push",stepNumber:5,title:"本能伸直手臂僵推",commentary:"警告：肘关节远离躯干且完全伸直，防守框架消失，对方全身重量正顺势下压。",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.34,keyframe:{defender:{pose:oe({pelvisTilt:4,spineFlex:4,neckFlex:12,shoulderFlexR:92,elbowFlexR:12,shoulderFlexL:92,elbowFlexL:12,hipFlexR:48,hipAbductR:-20,kneeFlexR:72,hipFlexL:48,hipAbductL:20,kneeFlexL:72}),offset:{x:0,y:0,z:-.26},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:120,pelvisTurn:180,spineFlex:20,hipFlexR:88,hipAbductR:-18,kneeFlexR:108,hipFlexL:88,hipAbductL:18,kneeFlexL:108}),offset:{x:0,y:0,z:.24},groundMode:"mat"},postIK:$l}},{id:"dl_b3_exposed",stepNumber:6,title:"直臂被孤立面临十字固与过腿",commentary:"昏招结果：对手扣住你伸直的右腕并准备跨腿过髋，同时威胁侧控与十字固！",durationSec:1.2,collisionMode:"guard_choke",cameraTargetY:.34,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:2,neckFlex:10,shoulderFlexR:96,elbowFlexR:6,shoulderFlexL:88,elbowFlexL:18,hipFlexR:42,hipAbductR:-18,kneeFlexR:68,hipFlexL:42,hipAbductL:18,kneeFlexL:68}),offset:{x:0,y:0,z:-.24},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:126,pelvisTurn:168,spineFlex:18,hipFlexR:86,hipAbductR:-20,kneeFlexR:104,hipFlexL:92,hipAbductL:24,kneeFlexL:112}),offset:{x:-.06,y:0,z:.14},groundMode:"mat"},postIK:$l}}]}]};function qi(i){const e=i.getMinGroundY();Number.isFinite(e)&&i.translateWorld(0,.002-e,0)}function ql(i,e,t,n){const s=Yn(n),r=i.getLandmarks(),a=e.getLandmarks();Z(e,"legR",new x(a.hipR.x-.34,.06,r.hipR.z+.14),new x(r.hipR.x-s.pelvisHalfWidth-.06,.13,r.hipR.z),118),Z(e,"legL",new x(a.hipL.x-.44,.06,r.chest.z-.34),new x(a.hipL.x-.24,.14,r.chest.z-.26),96),qi(e);const o=e.getLandmarks();Z(e,"armL",new x(r.shoulderL.x+.04,.09,r.neck.z-.06),new x(r.head.x-s.headRadius-.18,.22,r.head.z-.16)),Z(e,"armR",new x(r.shoulderL.x+.06,r.shoulderL.y+.02,r.chest.z+.14),new x(r.chest.x,r.chest.y+.26,r.chest.z+.28)),Z(i,"armR",new x(o.chest.x+.04,o.chest.y+.02,o.chest.z+.08),new x(r.shoulderR.x-.26,r.shoulderR.y+.2,r.shoulderR.z+.2))}function Kl(i,e){const t=i.getLandmarks(),n=e.getLandmarks();Z(e,"legR",new x(n.hipR.x-.34,.06,t.hipR.z+.14),new x(n.hipR.x-.14,.14,t.hipR.z),118),Z(e,"legL",new x(n.hipL.x-.42,.06,t.chest.z-.32),new x(n.hipL.x-.22,.14,t.chest.z-.24),96),qi(e);const s=e.getLandmarks();Z(e,"armL",t.wristR.clone().add(new x(-.02,.02,0)),new x(t.elbowR.x-.18,.22,t.head.z-.16)),Z(e,"armR",t.elbowR.clone().add(new x(-.02,-.02,.04)),new x(s.shoulderR.x+.12,.14,t.elbowR.z+.18))}function jl(i,e,t,n){const s=Yn(n),r=i.getLandmarks(),a=e.getLandmarks();Z(e,"legR",new x(a.hipR.x-.32,.06,r.hipR.z+.16),new x(a.hipR.x-.12,.16,r.hipR.z),118),Z(e,"legL",new x(a.hipL.x-.38,.06,r.chest.z-.24),new x(a.hipL.x-.18,.18,r.chest.z-.14),98),qi(e),Z(i,"armL",r.wristR.clone().add(new x(.02,.02,0)),new x(r.chest.x+.22,r.chest.y+.16,r.chest.z+.08));const o=e.getLandmarks();Z(i,"legR",new x(o.pelvis.x-s.pelvisHalfWidth*.1,.18,o.pelvis.z+.16),new x(o.pelvis.x-.02,.42,r.pelvis.z-.16),124)}function Zl(i,e){const t=i.getLandmarks(),n=e.getLandmarks();Z(e,"legR",new x(n.hipR.x-.34,.06,t.hipR.z+.14),new x(n.hipR.x-.14,.14,t.hipR.z),118),Z(e,"legL",new x(n.hipL.x-.42,.06,t.chest.z-.3),new x(n.hipL.x-.22,.14,t.chest.z-.2),96),qi(e),Z(e,"armL",t.wristR.clone().add(new x(-.02,.02,0)),new x(t.elbowR.x-.2,.24,t.head.z-.14)),Z(e,"armR",t.wristR.clone().add(new x(.02,.02,.04)),new x(t.elbowR.x-.2,.2,t.elbowR.z+.18))}function Jl(i,e){const t=i.getLandmarks(),n=e.getLandmarks();qi(i),Z(e,"legR",new x(n.hipR.x+.08,.08,t.hipR.z+.04),new x(n.hipR.x+.16,.22,t.hipR.z-.18),120),Z(e,"legL",new x(n.hipL.x-.08,.08,t.hipL.z+.04),new x(n.hipL.x-.16,.22,t.hipL.z-.18),120),qi(e);const s=e.getLandmarks();Z(e,"armR",new x(t.neck.x+.06,t.neck.y+.04,t.neck.z+.04),new x(s.shoulderR.x+.24,s.chest.y+.06,s.chest.z)),Z(e,"armL",new x(t.shoulderL.x+.02,t.shoulderL.y+.04,t.shoulderL.z),new x(s.shoulderL.x-.24,s.chest.y+.04,s.chest.z))}const Ql={id:"side_control",category:"pin_escape",name:"侧控与压脸（接美国锁推演）",enName:"Side Control / Crossface",beginnerFriendly:!0,tier:"full_interactive",summary:"完整 5 步推演：胸压侧控 → 枕头手压脸转头 → 抓腕构筑美国锁 → 三选一逃脱决策动画与复盘。",baseWinRatePct:28,defaultCamera:{position:{x:-2.65,y:1.78,z:2.48},target:{x:-.16,y:.34,z:-.18}},introSteps:[{id:"sc_step_1_pin",stepNumber:1,title:"标准侧控胸压",commentary:"对手双膝接地把胸口沉压在你胸部上方。先记住：别把背贴死平躺，保持微侧身随时留出虾行空间。",durationSec:.8,collisionMode:"top_pin",cameraTargetY:.28,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:4,neckFlex:8,shoulderFlexR:46,shoulderAbductR:-26,elbowFlexR:86,shoulderFlexL:42,shoulderAbductL:24,elbowFlexL:82,hipFlexR:54,hipAbductR:-18,kneeFlexR:88,hipFlexL:58,hipAbductL:16,kneeFlexL:88}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:168,pelvisTurn:90,spineFlex:-6,neckFlex:12,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:34,hipAbductL:24,kneeFlexL:58}),offset:{x:-.34,y:.44,z:-.14},groundMode:"pin_contact"},postIK:ql}},{id:"sc_step_2_crossface",stepNumber:2,title:"枕头手压脸转头 (Crossface)",commentary:"对手用肩臂强压你的下颌把脸扭向远侧！一旦头被扭离对方，脊柱很难发力，起桥效率暴跌。",durationSec:1.4,easing:"easeInOutCubic",collisionMode:"top_pin",cameraTargetY:.26,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:2,neckFlex:8,neckTurn:48,shoulderFlexR:38,shoulderAbductR:-32,elbowFlexR:88,shoulderFlexL:42,shoulderAbductL:24,elbowFlexL:82,hipFlexR:52,hipAbductR:-18,kneeFlexR:88,hipFlexL:58,hipAbductL:16,kneeFlexL:88}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:166,pelvisTurn:90,spineFlex:-6,neckFlex:14,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:36,hipAbductL:24,kneeFlexL:60}),offset:{x:-.34,y:.42,z:-.22},groundMode:"pin_contact"},postIK:ql}},{id:"sc_step_3_americana_grab",stepNumber:3,title:"抓腕钉地构筑美国锁",commentary:"注意！对手已抓住你的右手腕往垫面压去，并准备从你肘下穿过扣成四字。肘部离身越远越危险。",durationSec:1.4,easing:"easeInOutCubic",collisionMode:"top_pin",cameraTargetY:.26,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:4,neckFlex:8,neckTurn:36,shoulderFlexR:16,shoulderAbductR:-78,shoulderTwistR:-32,elbowFlexR:92,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:54,hipAbductR:-16,kneeFlexR:86,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:170,pelvisTurn:90,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:-.62,y:.46,z:-.36},groundMode:"pin_contact"},postIK:Kl}},{id:"sc_step_4_decision",stepNumber:4,title:"手腕即将被钉死 — 决策点",commentary:"趁右手腕还没被完全钉平到垫面，你必须立刻做出选择：保住肘部框架、硬挣、还是翻身逃跑？",durationSec:.65,collisionMode:"top_pin",pauseForDecision:!0,cameraTargetY:.26,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:4,neckFlex:8,neckTurn:30,shoulderFlexR:18,shoulderAbductR:-72,shoulderTwistR:-26,elbowFlexR:92,shoulderFlexL:36,shoulderAbductL:22,elbowFlexL:82,hipFlexR:54,hipAbductR:-16,kneeFlexR:86,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:170,pelvisTurn:90,spineFlex:-6,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:-.6,y:.46,z:-.36},groundMode:"pin_contact"},postIK:Kl}}],decisionPrompt:"对手正把你右手腕往垫面压，即将扣死四字美国锁，你怎么解？",defenseOptions:[{id:"shrimp_half_guard",label:"① 侧身贴肘 + 扣腕护手 + 桥顶虾行回半防",shortTag:"最优解 · 黄金防守原则",beginnerDifficulty:1,baseRating:"brilliant",baseWinDeltaPct:28,baseCardioCostPct:16,strengthRequirement:5,timingWindowScore:76,sweatSensitivity:.2,giGripBonusPct:-3,favorsWrestleUp:!1,nextSceneId:"half_guard",pros:["左手扣紧右手腕形成双腕防线，手肘紧贴肋骨让肩锁失去杠杆。","面向对手侧身桥顶虾行，顺势塞入膝盾恢复半防守（Half Guard），新手必练。"],cons:["若对手体重远重于你，需要连续两次小桥顶+虾行才能抽回腿部空间。"],nextStepHint:"成功塞进膝盾后，优先稳住呼吸，再选择留地面半防还是造空间 Wrestle-up。",branchSteps:[{id:"sc_b1_tuck",stepNumber:5,title:"侧身收肘 + 左手扣紧己腕",commentary:"先转髋面向对手，把被抓的右肘死死拉回肋骨侧，左手扣住自己右手腕，立刻消掉美国锁扭矩。",durationSec:1,collisionMode:"top_pin",cameraTargetY:.28,keyframe:{defender:{pose:oe({pelvisTilt:0,pelvisSide:-24,spineFlex:10,neckTurn:-10,shoulderFlexR:48,shoulderAbductR:-18,elbowFlexR:112,shoulderFlexL:62,shoulderAbductL:16,elbowFlexL:92,hipFlexR:68,hipAbductR:-14,kneeFlexR:98,hipFlexL:62,hipAbductL:16,kneeFlexL:94}),offset:{x:.04,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:166,pelvisTurn:90,spineFlex:-4,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:42,hipAbductL:24,kneeFlexL:68}),offset:{x:-.58,y:.46,z:-.28},groundMode:"pin_contact"},postIK:jl}},{id:"sc_b1_shield",stepNumber:6,title:"桥顶虾行塞入膝盾回半防",commentary:"向后虾行拉开胸距，把近侧右膝滑进双方腹部之间建立膝盾，成功解除美国锁与压扁威胁！",durationSec:1.2,collisionMode:"top_pin",cameraTargetY:.3,keyframe:{defender:{pose:oe({pelvisTilt:0,pelvisSide:-40,spineFlex:14,neckTurn:-18,shoulderFlexR:54,shoulderAbductR:-16,elbowFlexR:110,shoulderFlexL:64,shoulderAbductL:18,elbowFlexL:88,hipFlexR:88,hipAbductR:-12,kneeFlexR:114,hipFlexL:64,hipAbductL:14,kneeFlexL:92}),offset:{x:.16,y:0,z:.06},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:158,pelvisTurn:90,spineFlex:2,hipFlexR:68,hipAbductR:-20,kneeFlexR:96,hipFlexL:48,hipAbductL:24,kneeFlexL:74}),offset:{x:-.52,y:.46,z:-.2},groundMode:"pin_contact"},postIK:jl}}]},{id:"brute_straighten_arm",label:"② 纯靠蛮力向外拉直手臂硬挣",shortTag:"高消耗 · 极易反被十字固",beginnerDifficulty:2,baseRating:"blunder",baseWinDeltaPct:-14,baseCardioCostPct:36,strengthRequirement:9,timingWindowScore:38,sweatSensitivity:.65,giGripBonusPct:-10,favorsWrestleUp:!1,nextSceneId:"armbar",pros:["高汗水 No-Gi 且力量绝对占优时，偶尔能硬生生滑出对方单手控制。"],cons:["有氧体能消耗极高，一旦没挣开立刻力竭。","手臂被拉直离开身体保护线后，对手只要跨腿压头就能直接转进十字固！"],nextStepHint:"严禁用肩袖硬抗全身力量；即使手腕打滑，也要第一时间屈肘贴回肋侧。",branchSteps:[{id:"sc_b2_strain",stepNumber:5,title:"强行把右臂向外推直",commentary:"警告：你在用小肌群对抗对手的全身重量，体能急剧燃烧，肩肘关节彻底暴露。",durationSec:1,collisionMode:"top_pin",cameraTargetY:.28,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:2,neckTurn:28,shoulderFlexR:48,shoulderAbductR:-86,shoulderTwistR:-8,elbowFlexR:16,shoulderFlexL:34,shoulderAbductL:24,elbowFlexL:78,hipFlexR:54,hipAbductR:-18,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:168,pelvisTurn:90,spineFlex:-4,hipFlexR:62,hipAbductR:-20,kneeFlexR:96,hipFlexL:38,hipAbductL:24,kneeFlexL:62}),offset:{x:-.58,y:.46,z:-.34},groundMode:"pin_contact"},postIK:Zl}},{id:"sc_b2_armbar_risk",stepNumber:6,title:"直臂暴露面临十字固转换",commentary:"若没滑脱，对手顺着你伸直的手臂就能收肘转进十字固，比原先更危险。",durationSec:1.2,collisionMode:"top_pin",cameraTargetY:.3,keyframe:{defender:{pose:oe({pelvisTilt:0,spineFlex:4,neckTurn:18,shoulderFlexR:82,shoulderAbductR:-42,elbowFlexR:8,shoulderFlexL:36,shoulderAbductL:26,elbowFlexL:80,hipFlexR:54,hipAbductR:-18,kneeFlexR:84,hipFlexL:58,hipAbductL:16,kneeFlexL:86}),offset:{x:0,y:0,z:0},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:164,pelvisTurn:90,spineFlex:-2,hipFlexR:68,hipAbductR:-20,kneeFlexR:94,hipFlexL:44,hipAbductL:24,kneeFlexL:68}),offset:{x:-.54,y:.46,z:-.36},groundMode:"pin_contact"},postIK:Zl}}]},{id:"panic_turn_away",label:"③ 慌乱往反方向翻身背对对手",shortTag:"高危昏招 · 直接送背",beginnerDifficulty:1,baseRating:"blunder",baseWinDeltaPct:-32,baseCardioCostPct:18,strengthRequirement:4,timingWindowScore:25,sweatSensitivity:-.3,giGripBonusPct:-12,favorsWrestleUp:!1,nextSceneId:"back_control",pros:["暂时躲开了眼前的美国锁与肩部疼痛压力。"],cons:["在无道服实战里最忌讳把整个后背让出去！对手立刻插双钩拿下背位威胁裸绞。","从侧控落入拿背（Back Control）是胜率暴跌最快的失误之一。"],nextStepHint:"牢记铁律：压制下优先「转向对手」造框架，绝对不要慌乱背转躲压。",branchSteps:[{id:"sc_b3_turn",stepNumber:5,title:"慌乱背向翻滚",commentary:"警告：你在向远离对手的一侧翻身，颈部与背部完全暴露在对手视野内！",durationSec:1,collisionMode:"guard_choke",cameraTargetY:.36,keyframe:{defender:{pose:oe({pelvisTilt:148,pelvisSide:32,spineFlex:18,shoulderFlexR:42,elbowFlexR:92,shoulderFlexL:42,elbowFlexL:92,hipFlexR:72,kneeFlexR:98,hipFlexL:72,kneeFlexL:98}),offset:{x:.14,y:0,z:.06},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:112,pelvisTurn:142,spineFlex:18,hipFlexR:82,kneeFlexR:102,hipFlexL:78,kneeFlexL:96}),offset:{x:-.18,y:0,z:-.22},groundMode:"mat"},postIK:Jl}},{id:"sc_b3_back_lost",stepNumber:6,title:"送背被插入双钩与锁颈",commentary:"昏招结果：对手顺势绕到背后插钩并环颈准备裸绞，逃脱难度翻倍！",durationSec:1.2,collisionMode:"guard_choke",cameraTargetY:.42,keyframe:{defender:{pose:oe({pelvisTilt:132,pelvisTurn:0,spineFlex:22,neckFlex:14,shoulderFlexR:46,elbowFlexR:96,shoulderFlexL:46,elbowFlexL:96,hipFlexR:88,kneeFlexR:112,hipFlexL:88,kneeFlexL:112}),offset:{x:0,y:0,z:.16},groundMode:"mat"},attacker:{pose:oe({pelvisTilt:108,pelvisTurn:0,spineFlex:18,hipFlexR:84,hipAbductR:-24,kneeFlexR:96,hipFlexL:84,hipAbductL:24,kneeFlexL:96}),offset:{x:0,y:0,z:-.24},groundMode:"mat"},postIK:Jl}}]}]},mh=new Map([[to.id,to],[Ql.id,Ql],...dg.map(i=>[i.id,i])]),fg=["single_leg","double_leg","body_lock","closed_guard","butterfly_guard","half_guard","turtle","side_control","mount","north_south","back_control","americana","kimura","armbar","rnc","guillotine","north_south_choke","triangle","arm_triangle","ashi_garami"],mg=fg.map(i=>{const e=mh.get(i);if(!e)throw new Error(`动作库缺失 ID: ${i}`);return e});function no(i){return mh.get(i)??to}const ra=Math.PI/180,gg=["pelvis","spine","neck","shoulderR","elbowR","forearmTwistR","wristR","shoulderL","elbowL","forearmTwistL","wristL","hipR","kneeR","tibiaTwistR","ankleR","hipL","kneeL","tibiaTwistL","ankleL"];function gh(i,e="easeInOutCubic"){const t=Math.max(0,Math.min(1,i));switch(e){case"linear":return t;case"easeOutQuad":return 1-(1-t)*(1-t);case"easeInOutCubic":default:return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}}function Mt(i,e,t,n){const s=new zt().setFromEuler(new un(i*ra,e*ra,t*ra,n));return[s.x,s.y,s.z,s.w]}function _g(i){return{pelvis:Mt(i.pelvisTilt-90,i.pelvisTurn,i.pelvisSide,"YXZ"),spine:Mt(i.spineFlex,i.spineTurn??0,0,"YXZ"),neck:Mt(i.neckFlex,i.neckTurn??0,0,"YXZ"),shoulderR:Mt(-i.shoulderFlexR,i.shoulderTwistR,i.shoulderAbductR,"XZY"),elbowR:Mt(-i.elbowFlexR,0,0,"XYZ"),forearmTwistR:Mt(0,-i.forearmTwistR,0,"XYZ"),wristR:Mt(-i.wristFlexR,0,0,"XYZ"),shoulderL:Mt(-i.shoulderFlexL,i.shoulderTwistL,i.shoulderAbductL,"XZY"),elbowL:Mt(-i.elbowFlexL,0,0,"XYZ"),forearmTwistL:Mt(0,i.forearmTwistL,0,"XYZ"),wristL:Mt(-i.wristFlexL,0,0,"XYZ"),hipR:Mt(-i.hipFlexR,i.hipTwistR,i.hipAbductR,"XZY"),kneeR:Mt(i.kneeFlexR,0,0,"XYZ"),tibiaTwistR:Mt(0,-i.tibiaTwistR,0,"XYZ"),ankleR:Mt(i.ankleFlexR,0,0,"XYZ"),hipL:Mt(-i.hipFlexL,i.hipTwistL,i.hipAbductL,"XZY"),kneeL:Mt(i.kneeFlexL,0,0,"XYZ"),tibiaTwistL:Mt(0,i.tibiaTwistL,0,"XYZ"),ankleL:Mt(i.ankleFlexL,0,0,"XYZ")}}function Je(i,e,t){return i+(e-i)*t}function xg(i,e,t){return{pelvisTilt:Je(i.pelvisTilt,e.pelvisTilt,t),pelvisTurn:Je(i.pelvisTurn,e.pelvisTurn,t),pelvisSide:Je(i.pelvisSide,e.pelvisSide,t),spineFlex:Je(i.spineFlex,e.spineFlex,t),spineTurn:Je(i.spineTurn??0,e.spineTurn??0,t),neckFlex:Je(i.neckFlex,e.neckFlex,t),neckTurn:Je(i.neckTurn??0,e.neckTurn??0,t),shoulderFlexR:Je(i.shoulderFlexR,e.shoulderFlexR,t),shoulderAbductR:Je(i.shoulderAbductR,e.shoulderAbductR,t),shoulderTwistR:Je(i.shoulderTwistR,e.shoulderTwistR,t),elbowFlexR:Je(i.elbowFlexR,e.elbowFlexR,t),forearmTwistR:Je(i.forearmTwistR,e.forearmTwistR,t),wristFlexR:Je(i.wristFlexR,e.wristFlexR,t),shoulderFlexL:Je(i.shoulderFlexL,e.shoulderFlexL,t),shoulderAbductL:Je(i.shoulderAbductL,e.shoulderAbductL,t),shoulderTwistL:Je(i.shoulderTwistL,e.shoulderTwistL,t),elbowFlexL:Je(i.elbowFlexL,e.elbowFlexL,t),forearmTwistL:Je(i.forearmTwistL,e.forearmTwistL,t),wristFlexL:Je(i.wristFlexL,e.wristFlexL,t),hipFlexR:Je(i.hipFlexR,e.hipFlexR,t),hipAbductR:Je(i.hipAbductR,e.hipAbductR,t),hipTwistR:Je(i.hipTwistR,e.hipTwistR,t),kneeFlexR:Je(i.kneeFlexR,e.kneeFlexR,t),tibiaTwistR:Je(i.tibiaTwistR,e.tibiaTwistR,t),ankleFlexR:Je(i.ankleFlexR,e.ankleFlexR,t),hipFlexL:Je(i.hipFlexL,e.hipFlexL,t),hipAbductL:Je(i.hipAbductL,e.hipAbductL,t),hipTwistL:Je(i.hipTwistL,e.hipTwistL,t),kneeFlexL:Je(i.kneeFlexL,e.kneeFlexL,t),tibiaTwistL:Je(i.tibiaTwistL,e.tibiaTwistL,t),ankleFlexL:Je(i.ankleFlexL,e.ankleFlexL,t)}}let aa=null,oa=null;const ec=new WeakMap,tc=new WeakMap;function nc(i){let e=tc.get(i);return e||(e=_g(i),tc.set(i,e)),e}function vg(i){return i==="defender"?(aa||(aa=new pr(wo)),aa):(oa||(oa=new pr(nh)),oa)}function ic(i,e,t){const n=`${t}_${Math.round(e.heightCm)}_${Math.round(e.weightKg)}_${Math.round(e.wingspanCm)}`;let s=ec.get(i);s||(s=new Map,ec.set(i,s));const r=s.get(n);if(r!==void 0)return r;const a=vg(t);a.setBodyProfile(e),a.applyPlacement(i);const o=a.getLandmarks().pelvis.y;return s.set(n,o),o}function sc(i,e,t,n,s,r){const a=gh(t,n),o=ic(i,s,r),l=ic(e,s,r),c=nc(i.pose),h=nc(e.pose),u={},d=new zt,p=new zt;for(const g of gg){const _=c[g],m=h[g];d.set(_[0],_[1],_[2],_[3]).normalize(),p.set(m[0],m[1],m[2],m[3]).normalize(),d.dot(p)<0&&p.set(-p.x,-p.y,-p.z,-p.w),d.slerp(p,a).normalize(),u[g]=[d.x,d.y,d.z,d.w]}return{position:{x:Je(i.offset.x,e.offset.x,a),y:Je(o,l,a),z:Je(i.offset.z,e.offset.z,a)},groundMode:a<.5?i.groundMode:e.groundMode,quaternions:u,rawPoseFallback:xg(i.pose,e.pose,a)}}class yg{constructor(e){$(this,"entry");$(this,"activeBranchId",null);$(this,"isPlaying",!1);$(this,"waitingForDecision",!1);$(this,"branchCompleted",!1);$(this,"speed",1);$(this,"currentTimeSec",0);$(this,"rafId",0);$(this,"lastTickMs",0);$(this,"listeners",new Set);this.entry=e}getEntry(){return this.entry}getSteps(){if(!this.activeBranchId)return this.entry.introSteps;const e=this.entry.defenseOptions.find(t=>t.id===this.activeBranchId);return e?[...this.entry.introSteps,...e.branchSteps]:this.entry.introSteps}getStepBoundaries(e){const t=[];let n=0;for(let s=0;s<e.length;s++)n+=s===0?0:Math.max(.25,e[s].durationSec),t.push(n);return t}getTotalDurationSec(){const e=this.getSteps(),t=this.getStepBoundaries(e);return t.length>0?t[t.length-1]:0}getDecisionTimeSec(){const e=this.entry.introSteps,t=this.getStepBoundaries(e);for(let n=0;n<e.length;n++)if(e[n].pauseForDecision)return t[n];return null}getCurrentStepInfo(){const e=this.getSteps();if(e.length===0)throw new Error(`动作 ${this.entry.id} 缺少关键帧步骤`);const t=this.getStepBoundaries(e),n=t[t.length-1],s=Math.max(0,Math.min(n,this.currentTimeSec));if(e.length===1||s<=0)return{index:0,fromIndex:0,localT:1,step:e[0],prevStep:e[0]};for(let a=1;a<e.length;a++){const o=t[a-1],l=t[a];if(s<=l+1e-6||a===e.length-1){const c=Math.max(.001,l-o);return{index:a,fromIndex:a-1,localT:Math.max(0,Math.min(1,(s-o)/c)),step:e[a],prevStep:e[a-1]}}}const r=e.length-1;return{index:r,fromIndex:Math.max(0,r-1),localT:1,step:e[r],prevStep:e[Math.max(0,r-1)]}}getState(){const e=this.getSteps(),{index:t,step:n}=this.getCurrentStepInfo();return{techniqueId:this.entry.id,activeBranchId:this.activeBranchId,isPlaying:this.isPlaying,waitingForDecision:this.waitingForDecision,branchCompleted:this.branchCompleted,speed:this.speed,currentTimeSec:this.currentTimeSec,totalDurationSec:this.getTotalDurationSec(),currentStepIndex:t,totalStepCount:e.length,currentStepNumber:n.stepNumber,currentStepTitle:n.title,currentCommentary:n.commentary,currentCameraTargetY:n.cameraTargetY}}subscribe(e){return this.listeners.add(e),e(this.getState()),()=>this.listeners.delete(e)}emit(){const e=this.getState();for(const t of this.listeners)t(e)}stopLoop(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.lastTickMs=0}startLoop(){if(this.rafId)return;this.lastTickMs=performance.now();const e=t=>{if(!this.isPlaying){this.rafId=0;return}const n=Math.min(.1,(t-this.lastTickMs)/1e3)*this.speed;this.lastTickMs=t;const s=this.getTotalDurationSec(),r=this.getDecisionTimeSec(),a=this.currentTimeSec+n;if(!this.activeBranchId&&r!==null&&this.currentTimeSec<r&&a>=r){this.currentTimeSec=r,this.isPlaying=!1,this.waitingForDecision=!0,this.stopLoop(),this.emit();return}if(a>=s){this.currentTimeSec=s,this.isPlaying=!1,this.activeBranchId?this.branchCompleted=!0:r!==null&&(this.waitingForDecision=!0),this.stopLoop(),this.emit();return}this.currentTimeSec=a,this.emit(),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}loadTechnique(e,t=!1){this.stopLoop(),this.entry=e,this.activeBranchId=null,this.currentTimeSec=0,this.branchCompleted=!1,this.waitingForDecision=e.introSteps.length===1&&!!e.introSteps[0].pauseForDecision,this.isPlaying=!1,t&&this.getTotalDurationSec()>0&&(this.isPlaying=!0,this.waitingForDecision=!1,this.startLoop()),this.emit()}play(){const e=this.getTotalDurationSec();e<=0||(this.waitingForDecision&&!this.activeBranchId?(this.currentTimeSec=0,this.waitingForDecision=!1):this.currentTimeSec>=e-.005&&(this.currentTimeSec=this.activeBranchId?this.getDecisionTimeSec()??0:0,this.branchCompleted=!1),this.isPlaying=!0,this.startLoop(),this.emit())}pause(){this.isPlaying=!1,this.stopLoop(),this.emit()}togglePlay(){this.isPlaying?this.pause():this.play()}setSpeed(e){this.speed=e,this.emit()}seekTo(e){this.stopLoop(),this.isPlaying=!1;const t=this.getTotalDurationSec();this.currentTimeSec=Math.max(0,Math.min(t,e));const n=this.getDecisionTimeSec();this.waitingForDecision=!this.activeBranchId&&n!==null&&Math.abs(this.currentTimeSec-n)<.02,this.branchCompleted=!!(this.activeBranchId&&this.currentTimeSec>=t-.01),this.emit()}stepForward(){this.stopLoop(),this.isPlaying=!1;const e=this.getSteps(),t=this.getStepBoundaries(e),n=this.getCurrentStepInfo().index,s=Math.min(e.length-1,n+1);this.currentTimeSec=t[s];const r=this.getDecisionTimeSec();this.waitingForDecision=!this.activeBranchId&&r!==null&&s===e.length-1&&!!e[s].pauseForDecision,this.branchCompleted=!!(this.activeBranchId&&s===e.length-1),this.emit()}stepBackward(){this.stopLoop(),this.isPlaying=!1;const e=this.getSteps(),t=this.getStepBoundaries(e),n=this.getCurrentStepInfo().index,s=Math.max(0,n-1);this.currentTimeSec=t[s],this.waitingForDecision=!1,this.branchCompleted=!1,this.emit()}selectDefenseBranch(e){const t=this.entry.defenseOptions.find(s=>s.id===e);if(!t||t.branchSteps.length===0)return!1;const n=this.getDecisionTimeSec()??this.getStepBoundaries(this.entry.introSteps).slice(-1)[0]??0;return this.stopLoop(),this.activeBranchId=e,this.waitingForDecision=!1,this.branchCompleted=!1,this.currentTimeSec=n,this.isPlaying=!0,this.startLoop(),this.emit(),!0}resetToDecisionPoint(){const e=this.getDecisionTimeSec();this.stopLoop(),this.isPlaying=!1,this.activeBranchId=null,this.branchCompleted=!1,e!==null?(this.currentTimeSec=e,this.waitingForDecision=!0):(this.currentTimeSec=0,this.waitingForDecision=!1),this.emit()}evaluateFrame(e,t){const{fromIndex:n,index:s,localT:r,step:a,prevStep:o}=this.getCurrentStepInfo(),l=a.easing??"easeInOutCubic",c=gh(r,l),h=sc(o.keyframe.defender,a.keyframe.defender,r,l,e,"defender"),u=sc(o.keyframe.attacker,a.keyframe.attacker,r,l,t,"attacker"),d=o.cameraTargetY,p=a.cameraTargetY,g=typeof d=="number"&&typeof p=="number"?d+(p-d)*c:p??d,_=n===s?a.keyframe.postIK:a.keyframe.postIK??o.keyframe.postIK,m=n===s?1:a.keyframe.postIK?c:1-c;return{defenderFrame:h,attackerFrame:u,collisionMode:a.collisionMode,postIK:_,postIKT:m,cameraTargetY:g}}}function Nn(i,e,t){return Math.max(e,Math.min(t,i))}function bg(i){switch(i){case"brilliant":return"🔥 妙手 / 最优解";case"solid":return"✅ 稳健过渡";case"blunder":return"⚠️ 昏招 / 高危失误"}}function Mg(i){switch(i){case"ample":return"窗口充裕";case"tight":return"窗口极短，慢半拍会被压扁";case"near_impossible":return"初阶极难来得及"}}function rc(i,e,t,n){const s=i.weightKg-e.weightKg,r=i.heightCm-e.heightCm,a=i.wingspanCm-e.wingspanCm;return i.currentStaminaPct<30?{recommendation:"stay_guard",headline:"建议：先留地面喘气恢复，切忌盲目硬起身",rationale:`当前剩余体能仅 ${Math.round(i.currentStaminaPct)}%，此时强行爆发起身或扫腿极易动作变形被抓背/压扁；优先用骨骼框架与封闭/膝盾半防守稳住呼吸。`}:t.ruleSet==="nogi"&&s>=-4&&i.cardio>=6&&i.currentStaminaPct>=55?{recommendation:"wrestle_up",headline:`建议：造空间后立刻起身回站立 (Wrestle-up)${n?n.favorsWrestleUp?"（与当前选择思路一致）":"（当前动作偏向保命，有机会再转起身）":""}`,rationale:`体重差 ${s>=0?"+":""}${s}kg 且体能充沛（${Math.round(i.currentStaminaPct)}%），无道服对方缺少衣领锚点拖住你，抢到框架与空间就优先站起夺回主动权。`}:s<=-12||r<=-10?{recommendation:"stay_guard",headline:"建议：留在下位打封闭防守/膝盾半防守，先消重力",rationale:`对手比你重 ${Math.abs(s)}kg（身高差 ${Math.abs(r)}cm），硬拼抱摔起身吃亏；用腿部杠杆顶住对方肩髋、保持侧身帧框拖耗对手体能更安全。`}:t.ruleSet==="gi"&&a>=4?{recommendation:"stay_guard",headline:"建议：利用道服与长臂展留地面打控制防守",rationale:`有道服且臂展优势 +${a}cm，远端抓袖/抓领能有效锁死对方推进并威胁破姿反击。`}:{recommendation:n?.favorsWrestleUp?"wrestle_up":"stay_guard",headline:n?.favorsWrestleUp?"建议：抢到空间后可尝试顺势起身 (Wrestle-up)":"建议：先稳住下位基础防守再伺机反击",rationale:`双方体格差距可控（体重差 ${s>=0?"+":""}${s}kg），优先保证不送背、不送直臂，再结合对手汗水打滑与重心偏斜做选择。`}}function ac(i,e,t,n){const s=e.weightKg-t.weightKg,r=e.wingspanCm-t.wingspanCm,a=e.strength-t.strength,o=n.sweatLevel==="low"?0:n.sweatLevel==="medium"?.5:1,l=(e.skillStage==="intermediate"?5:0)-(t.skillStage==="intermediate"?4:0),c=e.currentStaminaPct<30?-7:e.currentStaminaPct<55?-3:0,h=Nn(Math.round(i.baseWinRatePct+Nn(s*.25,-10,10)+Nn(a*1.4,-8,8)+l+c),10,78),u=rc(e,t,n),d=i.defenseOptions.map(p=>{const g=p.baseCardioCostPct>=22||p.strengthRequirement>=7,_=Nn(s*.35+a*2.1+r*.14,-18,16),m=e.skillStage==="beginner"?p.beginnerDifficulty===3?-16:p.beginnerDifficulty===2?-6:2:p.beginnerDifficulty===3?7:4;let f=0;e.currentStaminaPct<30?f=g?-16:-6:e.currentStaminaPct<55?f=g?-6:-2:e.currentStaminaPct>=70&&t.currentStaminaPct<35&&(f=7);let w=0,E="";n.ruleSet==="nogi"?(w=o*p.sweatSensitivity*12,n.sweatLevel==="high"?E=p.sweatSensitivity>.2?"No-Gi 高汗水：摩擦力骤降，抓腕/锁扣相对更容易滑脱抽手（但自己也不易抓稳反控）。":p.sweatSensitivity<-.2?"No-Gi 高汗水：摩擦控制变滑，此招更难稳住锚点与夹腿，容错率下降。":"No-Gi 高汗水：双手抓握易打滑，优先用肘膝框架与贴骨控制。":n.sweatLevel==="low"?E="No-Gi 低汗水：摩擦阻力充足，控制手腕与颈部更牢固。":E="No-Gi 中等汗水：标准训练实战阻力，兼顾抓握滑脱与贴合控制。"):(w=p.giGripBonusPct+o*p.sweatSensitivity*4,E=p.giGripBonusPct>=0?`Gi 有道服：可借助衣领/袖口建立锚点（修正 ${p.giGripBonusPct>=0?"+":""}${p.giGripBonusPct}%），受汗水打滑影响显著降低。`:`Gi 有道服：对手也能抓紧你的衣领/裤脚封堵移动（修正 ${p.giGripBonusPct}%），更难靠纯滑脱挣开。`);const M=Nn(Math.round(p.baseCardioCostPct*(1+Math.max(0,-s)/48)*(1.38-e.cardio*.062)*(e.currentStaminaPct<35?1.25:1)),4,65),F=M<=14?"low":M<=24?"medium":"high",L=e.currentStaminaPct<30?2.4:e.currentStaminaPct<55?1:0,A=e.strength-L,R=p.strengthRequirement+Math.max(0,-s/14);let y=null;e.currentStaminaPct<30&&p.baseCardioCostPct>=20?y=`体能预警：当前仅剩 ${Math.round(e.currentStaminaPct)}% 体力，强做本招预计再耗 ${M}%，极易脱力被压扁。`:M>=e.currentStaminaPct*.7?y=`体能见底预警：预计消耗 ${M}% 体力，超过当前剩余体能的 70%。`:A<R-.5&&(y=`力量门槛不足：按当前体重差约需力量 ${Math.min(10,R).toFixed(1)}/10，你当前有效力量约 ${Math.max(1,A).toFixed(1)}/10，硬推易被压制。`);const v=p.timingWindowScore+(e.skillStage==="beginner"?-p.beginnerDifficulty*10:8)+Nn(s*.35,-16,12)+(e.currentStaminaPct<30?-15:0),C=v>=60?"ample":v>=34?"tight":"near_impossible",z=p.baseWinDeltaPct+_*.55+m+f+w,U=Math.round(Nn(z,-48,42)),W=Nn(h+U,4,92),q=W-h;let D;return q>=14&&W>=45&&C!=="near_impossible"?D="brilliant":q>=-3&&W>=28?D="solid":D="blunder",{spec:p,rating:D,ratingBadge:bg(D),winRateBefore:h,winRateAfter:W,winDeltaPct:q,cardioCostLevel:F,cardioCostPct:M,strengthWarning:y,timingStatus:C,timingLabel:Mg(C),sweatRuleNote:E,strategyAdvice:rc(e,t,n,p)}});return{baselineWinRate:h,options:d,overallStrategy:u}}const Sg={heightCm:175,weightKg:72,wingspanCm:176,strength:5,cardio:6,currentStaminaPct:100,skillStage:"beginner"},wg={heightCm:178,weightKg:78,wingspanCm:180,strength:6,cardio:6,currentStaminaPct:100,skillStage:"intermediate"},Eg={ruleSet:"nogi",sweatLevel:"medium"},Rg=[{id:"takedown_defense",label:"站立与被下潜"},{id:"bottom_guard",label:"下位防守"},{id:"pin_escape",label:"压制与逃脱"},{id:"submission_escape",label:"降服与基础解脱"}],io=[hg,fh,cg,uh,oh,hh,dh,ph,lg,eo,ch];function Zs(i){return io.find(e=>e.id===i)??io[0]}const oc=[{id:"biceps_r",name:"肱二头肌",joints:"跨肩 + 肘",originInsertion:"肩胛骨盂上结节/喙突 → 桡骨粗隆",note:"同时控制屈肘与前臂旋后；十字固压直并旋内时会被提前拉紧。"},{id:"rectus_femoris_r",name:"股直肌",joints:"跨髋 + 膝",originInsertion:"髂前下棘 → 髌骨及胫骨粗隆",note:"髋伸展叠加屈膝时预先绷紧；站姿下潜或骑乘沉髋时影响伸膝发力。"},{id:"hamstrings_r",name:"腘绳肌",joints:"跨髋 + 膝",originInsertion:"坐骨结节 → 胫骨上端内/外后侧",note:"屈髋同时伸膝（如膝十字固）会迅速拉长并限制骨盆活动余量。"},{id:"gastrocnemius_r",name:"腓肠肌",joints:"跨膝 + 踝",originInsertion:"股骨内外侧髁后方 → 跟骨结节（跟腱）",note:"膝伸直时绷紧踝背屈，是腿锁与摔跤蹬地爆发的关键跨双关节肌。"}],so=new x(0,1,0);function as(i,e,t,n=1){const s=t.clone().sub(e),r=s.length();if(r<.005){i.visible=!1;return}i.visible=!0,i.position.copy(e).lerp(t,.5),i.quaternion.setFromUnitVectors(so,s.normalize()),i.scale.set(n,Math.max(.15,r/.2),n)}class Tg{constructor(){$(this,"group",new $e);$(this,"primaryGroup",new $e);$(this,"bandA");$(this,"bandB");$(this,"primaryMat");$(this,"muscleGroup",new $e);$(this,"muscleMeshes");$(this,"muscleMat");$(this,"muscleActiveMat");$(this,"fasciaGroup",new $e);$(this,"fasciaSegs",[]);$(this,"cLow",new Be(16638023));$(this,"cMid",new Be(16347926));$(this,"cHigh",new Be(14427686));$(this,"curColor",new Be);this.primaryMat=new Rn({color:16638023,emissive:3877376,emissiveIntensity:.28,roughness:.34,metalness:.08,transparent:!1,opacity:1}),this.bandA=new Ue(new Qt(.016,.115,8,12),this.primaryMat),this.bandB=new Ue(new Qt(.015,.105,8,12),this.primaryMat),this.bandA.castShadow=!0,this.bandB.castShadow=!0,this.primaryGroup.add(this.bandA,this.bandB),this.group.add(this.primaryGroup),this.muscleMat=new Rn({color:14753096,roughness:.42,metalness:.04,transparent:!1,opacity:1}),this.muscleActiveMat=new Rn({color:16478597,emissive:10424889,emissiveIntensity:.35,roughness:.34,metalness:.06,transparent:!1,opacity:1});const e=new Qt(.022,.156,8,14);this.muscleMeshes={biceps_r:new Ue(e,this.muscleMat),rectus_femoris_r:new Ue(e,this.muscleMat),hamstrings_r:new Ue(e,this.muscleMat),gastrocnemius_r:new Ue(e,this.muscleMat)};for(const n of Object.values(this.muscleMeshes))n.castShadow=!0,this.muscleGroup.add(n);this.group.add(this.muscleGroup);const t=new Rn({color:16096779,roughness:.42,metalness:.12,transparent:!1,opacity:1});for(let n=0;n<4;n++){const s=new Ue(new ci(.01,.01,.2,10),t);s.castShadow=!0,this.fasciaSegs.push(s),this.fasciaGroup.add(s)}this.group.add(this.fasciaGroup)}update(e,t,n,s,r){const a=Math.max(0,Math.min(1,t));if(!s.primaryTissue||a<.08?this.primaryGroup.visible=!1:(this.primaryGroup.visible=!0,a<.52?this.curColor.copy(this.cLow).lerp(this.cMid,a/.52):this.curColor.copy(this.cMid).lerp(this.cHigh,(a-.52)/.48),this.primaryMat.color.copy(this.curColor),this.primaryMat.emissive.copy(this.curColor),this.primaryMat.emissiveIntensity=.2+a*.45,this.placePrimaryBands(e,a,n)),this.muscleGroup.visible=s.biArticularMuscles,s.biArticularMuscles){for(const _ of Object.keys(this.muscleMeshes))this.muscleMeshes[_].material=r===_?this.muscleActiveMat:this.muscleMat;const o=e.shoulderR.clone().add(new x(.015,.015,.062).applyQuaternion(e.shoulderRQuat)),l=e.elbowR.clone().add(new x(.018,-.025,.056).applyQuaternion(e.elbowRQuat));as(this.muscleMeshes.biceps_r,o,l,r==="biceps_r"?1.28:1);const c=e.hipR.clone().add(new x(0,.03,.072).applyQuaternion(e.pelvisQuat)),h=e.kneeR.clone().add(new x(0,.01,.074).applyQuaternion(e.kneeRQuat));as(this.muscleMeshes.rectus_femoris_r,c,h,r==="rectus_femoris_r"?1.28:1);const u=e.hipR.clone().add(new x(0,-.02,-.078).applyQuaternion(e.pelvisQuat)),d=e.kneeR.clone().add(new x(0,-.02,-.074).applyQuaternion(e.kneeRQuat));as(this.muscleMeshes.hamstrings_r,u,d,r==="hamstrings_r"?1.28:1);const p=e.kneeR.clone().add(new x(0,-.02,-.076).applyQuaternion(e.kneeRQuat)),g=e.heelR.clone();as(this.muscleMeshes.gastrocnemius_r,p,g,r==="gastrocnemius_r"?1.28:1)}if(this.fasciaGroup.visible=s.fasciaChains,s.fasciaChains){const o=(c,h,u)=>c.clone().add(new x(0,0,-u).applyQuaternion(h)),l=[o(e.head,e.neckQuat,.11),o(e.chest,e.spineQuat,.145),o(e.pelvis,e.pelvisQuat,.135),o(e.kneeR,e.kneeRQuat,.088),e.heelR.clone()];for(let c=0;c<4;c++)as(this.fasciaSegs[c],l[c],l[c+1],.9)}}placePrimaryBands(e,t,n){const s=1+t*.28,r=(o,l)=>{const c=l.lengthSq()>.001?l.clone().normalize():so;o.quaternion.setFromUnitVectors(so,c)};if(n==="elbow_ucl"){const o=e.forearmDirR.clone().lerp(e.upperArmDirR.clone().negate(),.5);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.elbowR).add(new x(.064,.004,.01).applyQuaternion(e.elbowRQuat)),this.bandB.position.copy(e.elbowR).add(new x(.01,.006,.062).applyQuaternion(e.elbowRQuat)),this.bandA.scale.set(s,1,s),this.bandB.scale.set(s,1,s);return}if(n==="knee_acl_mcl"){const o=e.shinDirR.clone().lerp(e.thighDirR.clone().negate(),.5);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.kneeR).add(new x(.072,0,.008).applyQuaternion(e.kneeRQuat)),this.bandB.position.copy(e.kneeR).add(new x(.012,0,.074).applyQuaternion(e.kneeRQuat)),this.bandA.scale.set(s,1.05,s),this.bandB.scale.set(s,.95,s);return}if(n==="knee_post"){const o=e.shinDirR.clone().lerp(e.thighDirR.clone().negate(),.5);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.kneeR).add(new x(.036,0,-.072).applyQuaternion(e.kneeRQuat)),this.bandB.position.copy(e.kneeR).add(new x(-.036,0,-.072).applyQuaternion(e.kneeRQuat)),this.bandA.scale.set(s,1.05,s),this.bandB.scale.set(s,1.05,s);return}if(n==="shoulder_ant"||n==="shoulder_post"){const o=n==="shoulder_ant"?1:-1,l=e.upperArmDirR;r(this.bandA,l),r(this.bandB,new x(1,0,0).applyQuaternion(e.spineQuat)),this.bandA.position.copy(e.shoulderR).add(new x(-.018,.01,o*.074).applyQuaternion(e.spineQuat)),this.bandB.position.copy(e.shoulderR).add(new x(-.04,.046,o*.056).applyQuaternion(e.spineQuat)),this.bandA.scale.set(s,.95,s),this.bandB.scale.set(s,.9,s);return}if(n==="neck_vascular"){const o=e.head.clone().sub(e.neck);r(this.bandA,o),r(this.bandB,o),this.bandA.position.copy(e.neck).add(new x(.068,.062,.024).applyQuaternion(e.neckQuat)),this.bandB.position.copy(e.neck).add(new x(-.068,.062,.024).applyQuaternion(e.neckQuat)),this.bandA.scale.set(s*.92,.85,s*.92),this.bandB.scale.set(s*.92,.85,s*.92);return}const a=e.chest.clone().sub(e.pelvis);r(this.bandA,a),r(this.bandB,a),this.bandA.position.copy(e.pelvis).add(new x(.095,.08,.11).applyQuaternion(e.pelvisQuat)),this.bandB.position.copy(e.pelvis).add(new x(-.095,.08,.11).applyQuaternion(e.pelvisQuat)),this.bandA.scale.set(s*.9,1,s*.9),this.bandB.scale.set(s*.9,1,s*.9)}getFocusTargetForAnatomy(e,t){switch(e){case"elbow_ucl":return t.elbowR.clone().lerp(t.wristR,.3);case"knee_acl_mcl":case"knee_post":return t.kneeR.clone().lerp(t.ankleR,.25);case"shoulder_ant":case"shoulder_post":return t.shoulderR.clone().lerp(t.elbowR,.22);case"neck_vascular":return t.neck.clone().lerp(t.head,.35);case"core_hip":return t.pelvis.clone().lerp(t.chest,.45)}}getFocusTargetForMuscle(e,t){switch(e){case"biceps_r":return t.shoulderR.clone().lerp(t.elbowR,.5);case"rectus_femoris_r":case"hamstrings_r":return t.hipR.clone().lerp(t.kneeR,.5);case"gastrocnemius_r":return t.kneeR.clone().lerp(t.heelR,.5)}}}function ro(i,e,t,n){const s=e.clone().sub(i),r=n.clone().sub(t),a=i.clone().sub(t),o=s.dot(s),l=r.dot(r),c=r.dot(a);let h=0,u=0;const d=1e-8;if(o<=d&&l<=d)h=0,u=0;else if(o<=d)h=0,u=Math.max(0,Math.min(1,c/l));else{const w=s.dot(a);if(l<=d)u=0,h=Math.max(0,Math.min(1,-w/o));else{const E=s.dot(r),M=o*l-E*E;h=M!==0?Math.max(0,Math.min(1,(E*c-w*l)/M)):0,u=(E*h+c)/l,u<0?(u=0,h=Math.max(0,Math.min(1,-w/o))):u>1&&(u=1,h=Math.max(0,Math.min(1,(E-w)/o)))}}const p=i.clone().addScaledVector(s,h),g=t.clone().addScaledVector(r,u),_=g.clone().sub(p),m=_.length(),f=m>1e-6?_.multiplyScalar(1/m):new x(0,1,0);return{dist:m,pointA:p,pointB:g,normalAB:f}}function Di(i){const e=i.getLandmarks(),t=i.getEnvelope(),n=(t.chestHalfDepth*.92+t.chestHalfWidth*.42)*.58,s=t.pelvisHalfDepth*.92;return{torso:{name:"torso",a:e.pelvis.clone().lerp(e.chest,.25),b:e.neck.clone().lerp(e.chest,.2),r:n},pelvis:{name:"pelvis",a:e.hipR,b:e.hipL,r:s},head:{name:"head",a:e.head,b:e.head,r:t.headRadius*.94},upperArmR:{name:"upperArmR",a:e.shoulderR,b:e.elbowR,r:t.upperArmRadius*.88},forearmR:{name:"forearmR",a:e.elbowR,b:e.wristR,r:t.forearmRadius*.88},upperArmL:{name:"upperArmL",a:e.shoulderL,b:e.elbowL,r:t.upperArmRadius*.88},forearmL:{name:"forearmL",a:e.elbowL,b:e.wristL,r:t.forearmRadius*.88},thighR:{name:"thighR",a:e.hipR,b:e.kneeR,r:t.thighRadius*.88},shinR:{name:"shinR",a:e.kneeR,b:e.ankleR,r:t.shinRadius*.88},thighL:{name:"thighL",a:e.hipL,b:e.kneeL,r:t.thighRadius*.88},shinL:{name:"shinL",a:e.kneeL,b:e.ankleL,r:t.shinRadius*.88}}}function Ag(i,e,t="joint_lock"){for(let s=0;s<5;s++){const r=Di(i),a=Di(e),o=[[r.torso,a.torso],[r.head,a.torso],[r.torso,a.head],[r.torso,a.pelvis],[r.head,a.head]];t==="standing"&&o.push([r.pelvis,a.torso],[r.pelvis,a.pelvis]);let l=0,c=0,h=0,u=0;for(const[d,p]of o){const g=ro(d.a,d.b,p.a,p.b),_=d.r+p.r-g.dist-.008;if(_>0)if(_>u&&(u=_),t==="top_pin")c=Math.max(c,_);else if(t==="standing"){let m=g.normalAB.x,f=g.normalAB.z;const w=Math.hypot(m,f);w<.05?(m=0,f=1):(m/=w,f/=w),l+=m*_*.65,h+=f*_*.65}else if(t==="guard_choke"){let m=g.normalAB.x,f=g.normalAB.z;const w=Math.hypot(m,f);w<.05?(m=0,f=-1):(m/=w,f/=w),l+=m*_*.72,h+=f*_*.72}else{let m=g.normalAB.x,f=g.normalAB.y*.25,w=g.normalAB.z;const E=Math.hypot(m,f,w)||1;l+=m/E*_*.65,c+=Math.max(0,f/E*_*.2),h+=w/E*_*.65}}if(u>.002&&e.translateWorld(l,c,h),t==="top_pin"){const d=i.getLandmarks(),p=Di(i),g=Di(e);for(const _ of["R","L"]){const m=_==="R"?"forearmR":"forearmL",f=_==="R"?"armR":"armL",w=(_==="R"?d.wristR:d.wristL).clone(),E=_==="R"?-1:1;let M=!1;for(const F of[g.thighR,g.thighL,g.pelvis]){const L=ro(p[m].a,p[m].b,F.a,F.b),A=p[m].r+F.r-L.dist;A>.01&&(w.x+=E*(A+.025),w.y=Math.max(.05,w.y),M=!0)}M&&Z(i,f,w,new x(d.chest.x+E*.45,d.chest.y+.1,d.chest.z))}}if(i.clampToMat(.002),e.clampToMat(.002),u<=.003)break}}function Lg(i,e,t="joint_lock",n=.016){for(let s=0;s<5;s++){const r=Di(i),a=Di(e),o=[[r.torso,a.torso],[r.head,a.torso],[r.torso,a.head],[r.torso,a.pelvis],[r.head,a.head]];t==="standing"&&o.push([r.pelvis,a.torso],[r.pelvis,a.pelvis]);let l=0,c=0,h=0,u=0;for(const[d,p]of o){const g=ro(d.a,d.b,p.a,p.b),_=d.r+p.r-g.dist-n;if(_>0)if(_>u&&(u=_),t==="top_pin")c=Math.max(c,_);else if(t==="standing"||t==="guard_choke"){let m=g.normalAB.x,f=g.normalAB.z;const w=Math.hypot(m,f);w<.05?(m=0,f=t==="standing"?1:-1):(m/=w,f/=w),l+=m*_*.7,h+=f*_*.7}else{let m=g.normalAB.x,f=g.normalAB.y*.22,w=g.normalAB.z;const E=Math.hypot(m,f,w)||1;l+=m/E*_*.65,c+=Math.max(0,f/E*_*.18),h+=w/E*_*.65}}if(u>.002&&e.translateWorld(l,c,h),i.clampToMat(.002),e.clampToMat(.002),u<=.003)break}}const lc={type:"change"},Ro={type:"start"},_h={type:"end"},Js=new gr,cc=new Un,Cg=Math.cos(70*fu.DEG2RAD),St=new x,Gt=2*Math.PI,ht={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},la=1e-6;class Pg extends _d{constructor(e,t=null){super(e,t),this.state=ht.NONE,this.enabled=!0,this.target=new x,this.cursor=new x,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:On.ROTATE,TWO:On.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new x,this._lastQuaternion=new zt,this._lastTargetPosition=new x,this._quat=new zt().setFromUnitVectors(e.up,new x(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gl,this._sphericalDelta=new gl,this._scale=1,this._panOffset=new x,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new x,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dg.bind(this),this._onPointerDown=Fg.bind(this),this._onPointerUp=Ig.bind(this),this._onContextMenu=Hg.bind(this),this._onMouseWheel=Ug.bind(this),this._onKeyDown=zg.bind(this),this._onTouchStart=Og.bind(this),this._onTouchMove=Bg.bind(this),this._onMouseDown=kg.bind(this),this._onMouseMove=Ng.bind(this),this._interceptControlDown=Gg.bind(this),this._interceptControlUp=Vg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(lc),this.update(),this.state=ht.NONE}update(e=null){const t=this.object.position;St.copy(t).sub(this.target),St.applyQuaternion(this._quat),this._spherical.setFromVector3(St),this.autoRotate&&this.state===ht.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gt:n>Math.PI&&(n-=Gt),s<-Math.PI?s+=Gt:s>Math.PI&&(s-=Gt),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(St.setFromSpherical(this._spherical),St.applyQuaternion(this._quatInverse),t.copy(this.target).add(St),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=St.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new x(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new x(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=St.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Js.origin.copy(this.object.position),Js.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Js.direction))<Cg?this.object.lookAt(this.target):(cc.setFromNormalAndCoplanarPoint(this.object.up,this.target),Js.intersectPlane(cc,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>la||8*(1-this._lastQuaternion.dot(this.object.quaternion))>la||this._lastTargetPosition.distanceToSquared(this.target)>la?(this.dispatchEvent(lc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gt/60*this.autoRotateSpeed*e:Gt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){St.setFromMatrixColumn(t,0),St.multiplyScalar(-e),this._panOffset.add(St)}_panUp(e,t){this.screenSpacePanning===!0?St.setFromMatrixColumn(t,1):(St.setFromMatrixColumn(t,0),St.crossVectors(this.object.up,St)),St.multiplyScalar(e),this._panOffset.add(St)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;St.copy(s).sub(this.target);let r=St.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Fg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Dg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ig(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_h),this.state=ht.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function kg(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ht.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ht.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ht.PAN}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Ro)}function Ng(i){switch(this.state){case ht.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ht.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ht.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ug(i){this.enabled===!1||this.enableZoom===!1||this.state!==ht.NONE||(i.preventDefault(),this.dispatchEvent(Ro),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(_h))}function zg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Og(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case On.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ht.TOUCH_ROTATE;break;case On.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ht.TOUCH_PAN;break;default:this.state=ht.NONE}break;case 2:switch(this.touches.TWO){case On.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ht.TOUCH_DOLLY_PAN;break;case On.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ht.TOUCH_DOLLY_ROTATE;break;default:this.state=ht.NONE}break;default:this.state=ht.NONE}this.state!==ht.NONE&&this.dispatchEvent(Ro)}function Bg(i){switch(this._trackPointer(i),this.state){case ht.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ht.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ht.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ht.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ht.NONE}}function Hg(i){this.enabled!==!1&&i.preventDefault()}function Gg(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Vg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class Wg{constructor(e,t,n){$(this,"controls");$(this,"transition",null);$(this,"cleanupFns",[]);$(this,"userManualOverride",!1);this.camera=e,this.domElement=t,this.camera.position.set(n.position.x,n.position.y,n.position.z),this.controls=new Pg(this.camera,this.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enablePan=!1,this.controls.rotateSpeed=.85,this.controls.zoomSpeed=.9,this.controls.minDistance=.95,this.controls.maxDistance=5.2,this.controls.maxPolarAngle=Math.PI*.488,this.controls.minPolarAngle=.08,this.controls.touches={ONE:On.ROTATE,TWO:On.DOLLY_ROTATE},this.controls.target.set(n.target.x,n.target.y,n.target.z),this.controls.update(),this.bindGestureGuards()}bindGestureGuards(){const e=s=>{s.preventDefault()},t=["gesturestart","gesturechange","gestureend","contextmenu"];for(const s of t)this.domElement.addEventListener(s,e,{passive:!1}),this.cleanupFns.push(()=>this.domElement.removeEventListener(s,e));const n=()=>{this.transition=null,this.userManualOverride=!0};this.controls.addEventListener("start",n),this.cleanupFns.push(()=>this.controls.removeEventListener("start",n))}goToPreset(e,t=360){this.userManualOverride=!1,this.transition={startTime:performance.now(),duration:t,fromPos:this.camera.position.clone(),toPos:new x(e.position.x,e.position.y,e.position.z),fromTarget:this.controls.target.clone(),toTarget:new x(e.target.x,e.target.y,e.target.z)}}softTrackTargetY(e,t=.14){if(this.userManualOverride||this.transition)return;const n=(e-this.controls.target.y)*t;Math.abs(n)<8e-4||(this.controls.target.y+=n,this.camera.position.y+=n)}recenterOnPoint(e,t=320){this.userManualOverride=!1;const n=new x(e.x,e.y,e.z),s=n.clone().sub(this.controls.target);this.transition={startTime:performance.now(),duration:t,fromPos:this.camera.position.clone(),toPos:this.camera.position.clone().add(s),fromTarget:this.controls.target.clone(),toTarget:n}}update(e){if(this.transition){const t=Math.min(1,(e-this.transition.startTime)/this.transition.duration),n=1-Math.pow(1-t,3);this.camera.position.lerpVectors(this.transition.fromPos,this.transition.toPos,n),this.controls.target.lerpVectors(this.transition.fromTarget,this.transition.toTarget,n),t>=1&&(this.transition=null)}this.controls.update()}dispose(){for(const e of this.cleanupFns)e();this.cleanupFns=[],this.controls.dispose()}}function hc(i,e,t,n,s){const r=Math.max(.5,n/Math.max(.01,s)),a=document.createElement("canvas");a.height=128,a.width=Math.max(128,Math.round(128*r));const o=a.getContext("2d");o.fillStyle=e,o.fillRect(0,0,a.width,a.height),o.strokeStyle=t,o.lineWidth=6,o.strokeRect(4,4,a.width-8,a.height-8),o.fillStyle=t;const l=Math.floor(a.height*.56),c=Math.floor((a.width-28)/Math.max(1,i.length)*.96),h=Math.max(22,Math.min(l,c));o.font=`bold ${h}px "PingFang SC", "Microsoft YaHei", sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(i,a.width/2,a.height/2+2);const u=new xo(a);return u.colorSpace=Nt,u}class Xg{constructor(){$(this,"group",new $e);$(this,"pads",new Map);$(this,"padContainer",new $e);$(this,"raycaster",new md);$(this,"ndc",new le);$(this,"openArrowGroup",new $e);$(this,"blockedGroup",new $e);$(this,"openSprite");$(this,"openSpriteCanvas");$(this,"openSpriteTex");$(this,"lastReliefText","");$(this,"currentScenarioId","");this.group.add(this.padContainer);const e=new Rn({color:1483594,roughness:.35,metalness:.08}),t=new Ue(new ci(.017,.017,.28,16),e);t.rotation.z=Math.PI/2,t.position.set(.14,0,0);const n=new Ue(new Mo(.044,.11,18),e);n.rotation.z=-Math.PI/2,n.position.set(.32,0,0),this.openArrowGroup.add(t,n),this.openSpriteCanvas=document.createElement("canvas"),this.openSpriteCanvas.width=320,this.openSpriteCanvas.height=76,this.openSpriteTex=new xo(this.openSpriteCanvas),this.openSpriteTex.colorSpace=Nt,this.openSprite=new Vu(new Hc({map:this.openSpriteTex,depthTest:!1})),this.openSprite.scale.set(.46,.11,1),this.openSprite.position.set(.28,.11,0),this.openArrowGroup.add(this.openSprite),this.group.add(this.openArrowGroup);const s=new Rn({color:14427686,roughness:.35,metalness:.08});for(let o=0;o<4;o++){const l=new Ue(new ci(.014,.014,.052,12),s);l.rotation.z=Math.PI/2,l.position.set(.04+o*.082,0,0),this.blockedGroup.add(l)}const r=new Ue(new Kt(.022,.125,.022),s);r.rotation.x=Math.PI/4,r.position.set(.37,0,0);const a=new Ue(new Kt(.022,.125,.022),s);a.rotation.x=-Math.PI/4,a.position.set(.37,0,0),this.blockedGroup.add(r,a),this.group.add(this.blockedGroup)}clearPads(){for(const e of this.pads.values())this.padContainer.remove(e.solidGroup,e.wireGroup,...e.hitMeshes);this.pads.clear()}createBlock(e,t=0){const{x:n,y:s,z:r}=e.size,a=new Kt(n,s,r),o=new Ue(a,new Rn({color:e.colorHex,roughness:.45,metalness:.06,transparent:!1}));o.castShadow=!0,o.receiveShadow=!0,o.position.x=t;const l=n*.92,c=s*.84,h=hc(e.label,e.labelBg,"#ffffff",l,c),u=new zi({map:h,side:on}),d=new Ue(new Vn(l,c),u);d.position.set(0,0,r/2+.003),o.add(d);const p=new Ue(new Vn(l,c),u);p.rotation.y=Math.PI,p.position.set(0,0,-r/2-.003),o.add(p);const g=n*.9,_=r*.82,m=hc(e.label,e.labelBg,"#ffffff",g,_),f=new Ue(new Vn(g,_),new zi({map:m,side:on}));f.rotation.x=-Math.PI/2,f.position.set(0,s/2+.003,0),o.add(f);const w=new od(a),E=new Vc(w,new hd({color:e.colorHex,dashSize:.028,gapSize:.018}));E.computeLineDistances(),E.position.x=t;const M=new Ue(new Kt(n+.09,s+.09,r+.09),new zi({visible:!1}));return M.userData.fulcrumId=e.id,M.position.x=t,{solid:o,wire:E,hit:M}}ensurePad(e){const t=`${e.id}|${e.label}|${e.colorHex}|${e.size.x.toFixed(2)}|${e.size.y.toFixed(2)}|${e.size.z.toFixed(2)}|${!!e.pairSpreadX}`,n=this.pads.get(e.id);if(n&&n.keySig===t)return n;n&&this.padContainer.remove(n.solidGroup,n.wireGroup,...n.hitMeshes);const s=new $e,r=new $e,a=[];if(e.pairSpreadX&&e.pairSpreadX>0){const l=this.createBlock(e,-e.pairSpreadX),c=this.createBlock(e,e.pairSpreadX);s.add(l.solid,c.solid),r.add(l.wire,c.wire),a.push(l.hit,c.hit),this.padContainer.add(s,r,l.hit,c.hit)}else{const l=this.createBlock(e,0);s.add(l.solid),r.add(l.wire),a.push(l.hit),this.padContainer.add(s,r,l.hit)}const o={id:e.id,keySig:t,solidGroup:s,wireGroup:r,hitMeshes:a};return this.pads.set(e.id,o),o}setReliefLabel(e){if(e===this.lastReliefText)return;this.lastReliefText=e;const t=this.openSpriteCanvas.getContext("2d");t.clearRect(0,0,this.openSpriteCanvas.width,this.openSpriteCanvas.height),t.fillStyle="#14532d",t.beginPath(),t.roundRect(8,8,304,60,14),t.fill(),t.strokeStyle="#4ade80",t.lineWidth=4,t.stroke(),t.fillStyle="#ffffff",t.font='bold 30px "PingFang SC", "Microsoft YaHei", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(e,160,39),this.openSpriteTex.needsUpdate=!0}update(e,t,n,s,r,a){e!==this.currentScenarioId&&(this.clearPads(),this.currentScenarioId=e);for(const o of t){const l=this.ensurePad(o),c=n.has(o.id);l.solidGroup.position.set(o.position.x,o.position.y,o.position.z),l.wireGroup.position.set(o.position.x,o.position.y,o.position.z),o.pairSpreadX&&o.pairSpreadX>0&&l.solidGroup.children.length===2?(l.solidGroup.children[0].position.x=-o.pairSpreadX,l.solidGroup.children[1].position.x=o.pairSpreadX,l.wireGroup.children[0].position.x=-o.pairSpreadX,l.wireGroup.children[1].position.x=o.pairSpreadX,l.hitMeshes[0].position.set(o.position.x-o.pairSpreadX,o.position.y,o.position.z),l.hitMeshes[1].position.set(o.position.x+o.pairSpreadX,o.position.y,o.position.z)):l.hitMeshes[0].position.set(o.position.x,o.position.y,o.position.z),l.solidGroup.visible=c&&!s,l.wireGroup.visible=!c}this.openArrowGroup.position.set(r.x,r.y,r.z),this.blockedGroup.position.set(r.x,r.y,r.z),a.canEscape?(this.openArrowGroup.visible=!0,this.blockedGroup.visible=!1,this.setReliefLabel(`可逃（泄力 -${a.escapeReliefPct}%）`)):(this.openArrowGroup.visible=!1,this.blockedGroup.visible=!0)}pick(e,t,n,s){const r=s.getBoundingClientRect();this.ndc.x=(e-r.left)/r.width*2-1,this.ndc.y=-((t-r.top)/r.height)*2+1,this.raycaster.setFromCamera(this.ndc,n);const a=[];for(const l of this.pads.values())a.push(...l.hitMeshes);const o=this.raycaster.intersectObjects(a,!1);return o.length>0&&typeof o[0].object.userData.fulcrumId=="string"?o[0].object.userData.fulcrumId:null}}function Qs(i,e){const t=document.createElement("canvas");t.width=512,t.height=112;const n=t.getContext("2d");n.fillStyle="rgba(255,255,255,0.08)",n.beginPath(),n.roundRect(16,12,480,88,18),n.fill(),n.fillStyle=e,n.font='bold 44px "PingFang SC", "Microsoft YaHei", sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(i,256,56);const s=new xo(t);s.colorSpace=Nt;const r=new Ue(new Vn(.95,.21),new zi({map:s,transparent:!0}));return r.rotation.x=-Math.PI/2,r}class Yg{constructor(e,t){$(this,"defender",new pr(wo));$(this,"attacker",new pr(nh));$(this,"anatomy",new Tg);$(this,"fulcrums",new Xg);$(this,"scene",new Hu);$(this,"camera");$(this,"renderer");$(this,"cameraRig");$(this,"resizeObserver");$(this,"rafId",0);$(this,"onTapFulcrum",null);$(this,"pointerDownPos",null);$(this,"cleanupTapListeners",[]);this.container=e,this.scene.background=new Be(1778222),this.scene.fog=new mo(1778222,6.2,14.5);const n=this.container.getBoundingClientRect(),s=Math.max(200,n.width),r=Math.max(200,n.height);this.camera=new en(37,s/r,.08,30),this.renderer=new tg({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(s,r,!1),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=gc,this.renderer.toneMapping=xc,this.renderer.toneMappingExposure=1.07;const a=this.renderer.domElement;a.className="stage-canvas",a.setAttribute("aria-label","3D 柔术关节锁舞台区域"),this.container.appendChild(a),this.setupLights(),this.setupFloor(),this.scene.add(this.defender.root),this.scene.add(this.attacker.root),this.scene.add(this.anatomy.group),this.scene.add(this.fulcrums.group),this.cameraRig=new Wg(this.camera,a,t),this.setupTapHandler(a),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(this.container),this.handleResize(),this.startLoop()}setOnTapFulcrum(e){this.onTapFulcrum=e}setupTapHandler(e){const t=s=>{this.pointerDownPos={x:s.clientX,y:s.clientY,t:performance.now()}},n=s=>{if(!this.pointerDownPos||!this.onTapFulcrum||!this.fulcrums.group.visible)return;const r=s.clientX-this.pointerDownPos.x,a=s.clientY-this.pointerDownPos.y,o=performance.now()-this.pointerDownPos.t;if(this.pointerDownPos=null,Math.hypot(r,a)<8&&o<350){const l=this.fulcrums.pick(s.clientX,s.clientY,this.camera,e);l&&this.onTapFulcrum(l)}};e.addEventListener("pointerdown",t),e.addEventListener("pointerup",n),this.cleanupTapListeners.push(()=>e.removeEventListener("pointerdown",t),()=>e.removeEventListener("pointerup",n))}setupLights(){const e=new ud(16317439,2831944,.98);e.position.set(0,5.5,0),this.scene.add(e);const t=new pl(16775920,1.48);t.position.set(-2.6,5.2,2.8),t.castShadow=!0,t.shadow.mapSize.set(1024,1024),t.shadow.camera.near=.8,t.shadow.camera.far=14;const n=2.6;t.shadow.camera.left=-n,t.shadow.camera.right=n,t.shadow.camera.top=n,t.shadow.camera.bottom=-n,t.shadow.bias=-5e-4,t.shadow.normalBias=.02,this.scene.add(t);const s=new pl(13492991,.68);s.position.set(3,2.8,-3),this.scene.add(s)}setupFloor(){const e=new Ue(new bo(3.6,64),new Rn({color:2304824,roughness:.9,metalness:.02}));e.rotation.x=-Math.PI/2,e.receiveShadow=!0,this.scene.add(e);const t=new gd(4.8,16,4543596,3292496);t.position.y=.001,this.scene.add(t);const n=Qs("▲ 北 / 头侧","#e2e8f0");n.position.set(0,.004,-1.16);const s=Qs("▼ 南 / 脚侧","#e2e8f0");s.position.set(0,.004,1.18);const r=Qs("◀ 我方右肢侧","#cbd5e1");r.position.set(-1.12,.004,.02),r.rotation.z=Math.PI/2;const a=Qs("我方左肢侧 ▶","#60a5fa");a.position.set(1.12,.004,.02),a.rotation.z=-Math.PI/2,this.scene.add(n,s,r,a)}updateAnimatedFrame(e,t,n,s,r,a,o,l,c){this.fulcrums.group.visible=!1,this.anatomy.group.visible=!1,this.defender.setBodyProfile(n),this.attacker.setBodyProfile(s),this.defender.applyBlendedFrame(e),this.attacker.applyBlendedFrame(t),this.attacker.root.visible=l,l&&Lg(this.defender,this.attacker,r,.016),a&&l&&a(this.defender,this.attacker,o,n,s),this.defender.clampToMat(.002),this.attacker.clampToMat(.002),typeof c=="number"&&Number.isFinite(c)&&this.cameraRig.softTrackTargetY(c,.14)}recenterOnMannequins(){const e=this.defender.getLandmarks().chest;if(this.attacker.root.visible){const t=this.attacker.getLandmarks().chest;this.cameraRig.recenterOnPoint({x:(e.x+t.x)*.5,y:Math.max(.24,(e.y+t.y)*.5),z:(e.z+t.z)*.5})}else this.cameraRig.recenterOnPoint({x:e.x,y:Math.max(.24,e.y),z:e.z})}updateSceneState(e,t,n,s,r,a,o,l,c,h){this.fulcrums.group.visible=!0,this.anatomy.group.visible=!0,this.defender.setBodyWeight(a.defenderKg),this.attacker.setBodyWeight(a.attackerKg),this.defender.applyPlacement(t.defender),this.attacker.applyPlacement(t.attacker),this.attacker.root.visible=o,e.applyPostPoseIK&&e.applyPostPoseIK(this.defender,this.attacker,s,n,a,h),o&&Ag(this.defender,this.attacker,e.collisionMode??"joint_lock"),this.defender.clampToMat(.002),this.attacker.clampToMat(.002);const u=this.defender.getLandmarks(),d=this.attacker.getLandmarks(),p=Gl(u),g=Gl(d);this.anatomy.update(u,r.jointStress,e.targetAnatomy,l,c);const _=e.computePadLayout(p,g,s),m=e.escapeArrowAnchor(p);this.fulcrums.update(e.id,_,n,o,m,r)}moveCamera(e){this.cameraRig.goToPreset(e,360)}focusScenarioTarget(e){const t=this.defender.getLandmarks(),n=this.anatomy.getFocusTargetForAnatomy(e.targetAnatomy,t);this.cameraRig.goToPreset({position:{x:n.x-.85,y:n.y+.42,z:n.z+.92},target:{x:n.x,y:n.y,z:n.z}},360)}focusMuscle(e){const t=this.defender.getLandmarks(),n=this.anatomy.getFocusTargetForMuscle(e,t);this.cameraRig.goToPreset({position:{x:n.x-.82,y:n.y+.36,z:n.z+.86},target:{x:n.x,y:n.y,z:n.z}},360)}handleResize(){const e=this.container.getBoundingClientRect(),t=Math.max(200,Math.floor(e.width)),n=Math.max(200,Math.floor(e.height));this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,n,!1)}startLoop(){const e=t=>{this.cameraRig.update(t),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}dispose(){cancelAnimationFrame(this.rafId);for(const e of this.cleanupTapListeners)e();this.resizeObserver.disconnect(),this.cameraRig.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}}const ar={elbow_forearm:{label:"右肘与前臂",sliders:[{key:"elbowFlexR",label:"右肘屈曲角",min:-18,max:165,greenMin:0,greenMax:150,unit:"°"},{key:"forearmTwistR",label:"前臂旋前/旋后",min:-105,max:105,greenMin:-80,greenMax:80,unit:"°"}]},shoulder:{label:"右肩",sliders:[{key:"shoulderFlexR",label:"肩前屈/后伸",min:-35,max:170,greenMin:0,greenMax:160,unit:"°"},{key:"shoulderTwistR",label:"肩外旋(-)/内旋(+)",min:-115,max:95,greenMin:-90,greenMax:70,unit:"°"}]},hip:{label:"右髋",sliders:[{key:"hipFlexR",label:"右髋屈曲角",min:-25,max:140,greenMin:0,greenMax:120,unit:"°"},{key:"hipTwistR",label:"髋旋内/旋外",min:-65,max:65,greenMin:-45,greenMax:45,unit:"°"}]},knee_shin:{label:"右膝与小腿",sliders:[{key:"kneeFlexR",label:"右膝屈曲角",min:-18,max:150,greenMin:0,greenMax:135,unit:"°"},{key:"tibiaTwistR",label:"小腿相对大腿旋转",min:-35,max:52,greenMin:-12,greenMax:22,unit:"°"}]},neck_spine:{label:"颈与脊柱",sliders:[{key:"neckTurn",label:"颈部左右扭转",min:-78,max:78,greenMin:-58,greenMax:58,unit:"°"},{key:"spineFlex",label:"脊柱前屈/后伸",min:-25,max:62,greenMin:-10,greenMax:45,unit:"°"}]}};function ca(i){const e={};for(const t of i.sliders)e[t.id]=t.defaultValue;return e}function ha(i){const e=new Set;for(const t of i.fulcrums)t.defaultEnabled&&e.add(t.id);return e}function $g(i,e){const t={...i};for(const[s,r]of Object.entries(e)){const a=s;typeof r=="number"&&r!==0&&(t[a]=(t[a]??0)+r)}let n=0;for(const s of Object.values(ar))for(const r of s.sliders){const a=Math.abs(e[r.key]??0)>.5,o=t[r.key]??0;a&&(o<r.greenMin||o>r.greenMax)&&(n+=1)}return{pose:t,overRangeCount:n}}function uc(i,e){return e?{x:i.x+(e.x??0),y:i.y+(e.y??0),z:i.z+(e.z??0)}:i}class qg{constructor(e="double_leg"){$(this,"state");$(this,"listeners",new Set);$(this,"escapeRafId",0);const t=Zs(e),n=ca(t),s=ha(t),r={attackerKg:70,defenderKg:75,flexibility:"average"},a=t.defaultGripId,o=t.evaluate(n,s,a,r),l=t.computeDualPose(n,s,o,r);this.state={scenarioId:t.id,showAttacker:!0,sliderValues:n,enabledFulcrums:s,gripId:a,body:r,dualPose:l,mechanics:o,isEscaping:!1,escapeProgress:null,escapeMessage:"",manualJointOffsets:{},selectedAdvPart:"elbow_forearm",anatomyLayers:{primaryTissue:!0,biArticularMuscles:!1,fasciaChains:!1},focusedMuscle:null}}getState(){return this.state}getScenario(){return Zs(this.state.scenarioId)}subscribe(e){return this.listeners.add(e),e(this.state),()=>this.listeners.delete(e)}recompute(e,t){const n=Zs(e.scenarioId??this.state.scenarioId),s=e.sliderValues??this.state.sliderValues,r=e.enabledFulcrums??this.state.enabledFulcrums,a=e.gripId??this.state.gripId,o=e.body??this.state.body,l=e.manualJointOffsets??this.state.manualJointOffsets;let c=n.evaluate(s,r,a,o);const h=n.computeDualPose(s,r,c,o),u=t?.defenderPose?{...h.defender.pose,...t.defenderPose}:h.defender.pose,d=t?.attackerPose?{...h.attacker.pose,...t.attackerPose}:h.attacker.pose,{pose:p,overRangeCount:g}=$g(u,l);if(g>0){const m=Math.min(1,c.jointStress+g*.14),f=Math.min(10,Number((c.damage+g*1.2).toFixed(1))),w=f>=7.2?"over_limit":c.verdict;c={...c,jointStress:m,damage:f,verdict:w,verdictText:ji[w],detailNote:`进阶精调已进入红区（${g} 处超出常见成年人参考范围，仅作教学示意）。`}}const _={defender:{...h.defender,pose:p,offset:uc(h.defender.offset,t?.defenderOffsetDelta)},attacker:{...h.attacker,pose:d,offset:uc(h.attacker.offset,t?.attackerOffsetDelta)}};this.state={...this.state,...e,sliderValues:s,enabledFulcrums:r,gripId:a,body:o,manualJointOffsets:l,mechanics:c,dualPose:_},this.emit()}cancelEscape(){this.escapeRafId&&(cancelAnimationFrame(this.escapeRafId),this.escapeRafId=0),(this.state.isEscaping||this.state.escapeProgress)&&(this.state={...this.state,isEscaping:!1,escapeProgress:null})}setSliderValue(e,t){this.cancelEscape(),this.recompute({sliderValues:{...this.state.sliderValues,[e]:t},escapeProgress:null,escapeMessage:""})}toggleFulcrum(e){this.cancelEscape();const t=new Set(this.state.enabledFulcrums);t.has(e)?t.delete(e):t.add(e),this.recompute({enabledFulcrums:t,escapeProgress:null,escapeMessage:""})}toggleShowAttacker(){this.recompute({showAttacker:!this.state.showAttacker})}sealAllFulcrums(){this.cancelEscape();const e=this.getScenario(),t=new Set(e.fulcrums.map(s=>s.id)),n={...this.state.sliderValues,...e.sealOverrides??{},tightness:Math.max(this.state.sliderValues.tightness??0,e.defaultTightnessForSeal)};this.recompute({enabledFulcrums:t,sliderValues:n,escapeProgress:null,escapeMessage:"已一键塞满全部支点并收紧核心参数，现在可再点「模拟逃脱」对比。"})}setGrip(e){this.cancelEscape(),this.recompute({gripId:e,escapeProgress:null,escapeMessage:""})}setAttackerKg(e){this.cancelEscape(),this.recompute({body:{...this.state.body,attackerKg:e},escapeProgress:null})}setDefenderKg(e){this.cancelEscape(),this.recompute({body:{...this.state.body,defenderKg:e},escapeProgress:null})}setFlexibility(e){this.cancelEscape(),this.recompute({body:{...this.state.body,flexibility:e},escapeProgress:null})}setAdvancedPart(e){this.state={...this.state,selectedAdvPart:e},this.emit()}setManualJointOffset(e,t){this.cancelEscape();const n=this.getScenario(),s=n.evaluate(this.state.sliderValues,this.state.enabledFulcrums,this.state.gripId,this.state.body),a=n.computeDualPose(this.state.sliderValues,this.state.enabledFulcrums,s,this.state.body).defender.pose[e]??0,o={...this.state.manualJointOffsets,[e]:t-a};this.recompute({manualJointOffsets:o})}resetManualJointOffsets(){this.recompute({manualJointOffsets:{}})}toggleAnatomyLayer(e){const t={...this.state.anatomyLayers,[e]:!this.state.anatomyLayers[e]},n=e==="biArticularMuscles"&&!t.biArticularMuscles?null:this.state.focusedMuscle;this.state={...this.state,anatomyLayers:t,focusedMuscle:n},this.emit()}focusMuscle(e){const t=e?{...this.state.anatomyLayers,biArticularMuscles:!0}:this.state.anatomyLayers;this.state={...this.state,anatomyLayers:t,focusedMuscle:e},this.emit()}resetPose(){this.cancelEscape();const e=this.getScenario();this.recompute({sliderValues:ca(e),enabledFulcrums:ha(e),gripId:e.defaultGripId,body:{...this.state.body,flexibility:"average"},manualJointOffsets:{},escapeProgress:null,escapeMessage:""})}setScenario(e){this.cancelEscape();const t=Zs(e);this.recompute({scenarioId:t.id,sliderValues:ca(t),enabledFulcrums:ha(t),gripId:t.defaultGripId,manualJointOffsets:{},escapeProgress:null,escapeMessage:""})}playEscapeDemo(){this.cancelEscape();const e=this.getScenario(),t=this.state.mechanics.canEscape,n={...this.state.sliderValues},s=performance.now(),r=2400;this.state={...this.state,isEscaping:!0,escapeProgress:{t:0,canEscape:t},escapeMessage:t?"正在模拟：有缺口，受技者正在发动逃脱/防摔动作…":"正在模拟：支点已封死，受技者只能在原地小幅挣扎…"},this.emit();const a=o=>{const l=Math.min(1,(o-s)/r),c=e.computeEscapeFrame(l,n,t);this.recompute({sliderValues:{...this.state.sliderValues,...c.sliderOverrides},escapeProgress:{t:l,canEscape:t}},{defenderPose:c.poseOverlay,attackerPose:c.attackerPoseOverlay,defenderOffsetDelta:c.defenderOffsetDelta,attackerOffsetDelta:c.attackerOffsetDelta}),l<1?this.escapeRafId=requestAnimationFrame(a):(this.escapeRafId=0,this.state={...this.state,isEscaping:!1,escapeProgress:t?{t:1,canEscape:!0}:null,escapeMessage:t?"逃脱/防摔成功：核心负荷与位置优势已显著下降。":"逃脱失败：三大支点/楔位闭合锁死，无法挣开，数值未降。"},t?this.emit():this.recompute({escapeMessage:this.state.escapeMessage}))};this.escapeRafId=requestAnimationFrame(a)}emit(){for(const e of this.listeners)e(this.state)}}const Kg=[{id:"tight",label:"偏紧"},{id:"average",label:"常人"},{id:"flexible",label:"柔韧"}],jg=["elbow_forearm","shoulder","hip","knee_shin","neck_spine"];class Zg{constructor(e,t){$(this,"sliderInputs",new Map);$(this,"sliderValues",new Map);$(this,"sliderBlocks",new Map);$(this,"sliderDescs",new Map);$(this,"sliderDefs",new Map);$(this,"fulcrumBtns",new Map);$(this,"gripBtns",new Map);$(this,"flexBtns",new Map);$(this,"advPartBtns",new Map);$(this,"advSlidersHost",null);$(this,"advInputs",new Map);$(this,"lastAdvPart",null);$(this,"layerBtns",new Map);$(this,"muscleBtns",new Map);$(this,"muscleInfoEl",null);$(this,"gripEffectEl",null);$(this,"detailNoteEl",null);$(this,"escapeMsgEl",null);$(this,"atkInput",null);$(this,"defInput",null);$(this,"atkVal",null);$(this,"defVal",null);this.host=e,this.cb=t}renderScenario(e,t){this.host.innerHTML="",this.sliderInputs.clear(),this.sliderValues.clear(),this.sliderBlocks.clear(),this.sliderDescs.clear(),this.sliderDefs.clear(),this.fulcrumBtns.clear(),this.gripBtns.clear(),this.flexBtns.clear(),this.advPartBtns.clear(),this.advInputs.clear(),this.lastAdvPart=null,this.layerBtns.clear(),this.muscleBtns.clear();const n=document.createElement("section");n.className="panel-card";const s=document.createElement("div");s.className="card-head",s.innerHTML=`<div><h2 class="card-title">${e.phaseBadge} · ${e.name}</h2><p class="card-sub" data-role="detail-note">${t.mechanics.detailNote}</p></div>`,this.detailNoteEl=s.querySelector('[data-role="detail-note"]');const r=document.createElement("button");if(r.type="button",r.className="touch-btn is-secondary",r.textContent="重置本招",r.addEventListener("click",()=>this.cb.onResetPose()),s.appendChild(r),n.appendChild(s),e.transitions.length>0){const D=document.createElement("div");D.className="transition-bar";const B=document.createElement("span");B.className="transition-lbl",B.textContent="顺势过渡 →",D.appendChild(B);for(const G of e.transitions){const te=document.createElement("button");te.type="button",te.className="touch-btn transition-btn",te.textContent=G.label,te.addEventListener("click",()=>this.cb.onTransitionScenario(G.targetId)),D.appendChild(te)}n.appendChild(D)}for(const D of e.sliders){this.sliderDefs.set(D.id,D);const B=t.sliderValues[D.id]??D.defaultValue,G=document.createElement("div");G.className="slider-block";const te=document.createElement("div");te.className="slider-top";const he=document.createElement("label");he.className="slider-label",he.htmlFor=`slider-${D.id}`,he.textContent=D.label;const Se=document.createElement("span");Se.className="slider-value",Se.textContent=this.formatVal(D,B),te.append(he,Se);const Ae=document.createElement("div");Ae.className="slider-track-area";const Pe=document.createElement("input");Pe.type="range",Pe.id=`slider-${D.id}`,Pe.className="range-input",Pe.min=String(D.min),Pe.max=String(D.max),Pe.step=String(D.step),Pe.value=String(B),Pe.addEventListener("touchmove",ae=>ae.stopPropagation(),{passive:!0}),Pe.addEventListener("input",()=>{const ae=Number(Pe.value);Se.textContent=this.formatVal(D,ae),this.cb.onSliderChange(D.id,ae)}),Ae.appendChild(Pe);const X=document.createElement("div");X.className="slider-hints",X.innerHTML=`<span>${D.leftHint}</span><span>${D.rightHint}</span>`;const Q=document.createElement("div");Q.className="slider-desc",Q.textContent=D.description,G.append(te,Ae,X,Q),n.appendChild(G),this.sliderInputs.set(D.id,Pe),this.sliderValues.set(D.id,Se),this.sliderBlocks.set(D.id,G),this.sliderDescs.set(D.id,Q)}this.host.appendChild(n);const a=document.createElement("section");a.className="panel-card",a.innerHTML=`
      <div class="card-head">
        <h2 class="card-title">支点开关与逃脱演示</h2>
        <span class="card-sub">也可轻点 3D 虚线框或垫块</span>
      </div>
    `;const o=document.createElement("div");o.className="fulcrum-grid";for(const D of e.fulcrums){const B=document.createElement("button");B.type="button",B.className="touch-btn fulcrum-btn",B.innerHTML=`<span>${D.name}</span><small>权重 ${D.weight}%</small>`,B.addEventListener("click",()=>this.cb.onToggleFulcrum(D.id)),this.fulcrumBtns.set(D.id,B),o.appendChild(B)}a.appendChild(o);const l=document.createElement("div");l.className="action-row";const c=document.createElement("button");c.type="button",c.className="touch-btn is-active action-btn",c.textContent="模拟逃脱",c.addEventListener("click",()=>this.cb.onPlayEscape());const h=document.createElement("button");h.type="button",h.className="touch-btn is-secondary action-btn",h.textContent="补支点封堵",h.addEventListener("click",()=>this.cb.onSealFulcrums()),l.append(c,h),a.appendChild(l);const u=document.createElement("div");u.className="safety-note",u.textContent=e.escapeSafetyNote,a.appendChild(u);const d=document.createElement("div");d.className="card-sub",d.setAttribute("data-role","escape-msg"),this.escapeMsgEl=d,a.appendChild(d),this.host.appendChild(a);const p=document.createElement("section");p.className="panel-card",p.innerHTML='<h2 class="card-title">握法与体型差距</h2>';const g=document.createElement("div");g.className="grip-row",g.style.gridTemplateColumns=`repeat(${Math.min(3,e.grips.length)}, minmax(0, 1fr))`;for(const D of e.grips){const B=document.createElement("button");B.type="button",B.className="touch-btn grip-btn",B.textContent=D.name,B.addEventListener("click",()=>this.cb.onSelectGrip(D.id)),this.gripBtns.set(D.id,B),g.appendChild(B)}p.appendChild(g);const _=document.createElement("p");_.className="card-sub",this.gripEffectEl=_,p.appendChild(_);const m=document.createElement("div");m.className="weight-grid",m.innerHTML=`
      <div class="slider-block">
        <div class="slider-top"><label class="slider-label" for="sl-atk-kg">施技者体重</label><span class="slider-value" id="val-atk-kg">${t.body.attackerKg} kg</span></div>
        <div class="slider-track-area"><input id="sl-atk-kg" class="range-input" type="range" min="45" max="125" step="1" value="${t.body.attackerKg}" /></div>
      </div>
      <div class="slider-block">
        <div class="slider-top"><label class="slider-label" for="sl-def-kg">受技者体重</label><span class="slider-value" id="val-def-kg">${t.body.defenderKg} kg</span></div>
        <div class="slider-track-area"><input id="sl-def-kg" class="range-input" type="range" min="45" max="125" step="1" value="${t.body.defenderKg}" /></div>
      </div>
    `,this.atkInput=m.querySelector("#sl-atk-kg"),this.defInput=m.querySelector("#sl-def-kg"),this.atkVal=m.querySelector("#val-atk-kg"),this.defVal=m.querySelector("#val-def-kg"),this.atkInput.addEventListener("touchmove",D=>D.stopPropagation(),{passive:!0}),this.defInput.addEventListener("touchmove",D=>D.stopPropagation(),{passive:!0}),this.atkInput.addEventListener("input",()=>this.cb.onAttackerKg(Number(this.atkInput.value))),this.defInput.addEventListener("input",()=>this.cb.onDefenderKg(Number(this.defInput.value))),p.appendChild(m);const f=document.createElement("div");f.className="slider-label",f.textContent="受技者柔韧度（影响损伤起始点）",p.appendChild(f);const w=document.createElement("div");w.className="grip-row";for(const D of Kg){const B=document.createElement("button");B.type="button",B.className="touch-btn grip-btn",B.textContent=D.label,B.addEventListener("click",()=>this.cb.onFlexibility(D.id)),this.flexBtns.set(D.id,B),w.appendChild(B)}p.appendChild(w),this.host.appendChild(p);const E=document.createElement("details");E.className="accordion",E.innerHTML='<summary class="accordion-summary"><span>进阶：单关节精调</span><span>展开 ▾</span></summary>';const M=document.createElement("div");M.className="accordion-body";const F=document.createElement("div");F.textContent="绿色区间为一般成年人常见活动范围参考，红色为超界警示（非医学受伤阈值）。",M.appendChild(F);const L=document.createElement("div");L.className="adv-part-row";for(const D of jg){const B=document.createElement("button");B.type="button",B.className="touch-btn adv-part-btn",B.textContent=ar[D].label,B.addEventListener("click",()=>this.cb.onSelectAdvPart(D)),this.advPartBtns.set(D,B),L.appendChild(B)}M.appendChild(L),this.advSlidersHost=document.createElement("div"),this.advSlidersHost.className="adv-sliders-host",M.appendChild(this.advSlidersHost);const A=document.createElement("button");A.type="button",A.className="touch-btn is-secondary action-btn",A.textContent="归零精调偏移",A.addEventListener("click",()=>this.cb.onResetAdvJoints()),M.appendChild(A),E.appendChild(M),this.host.appendChild(E);const R=document.createElement("details");R.className="accordion",R.innerHTML='<summary class="accordion-summary"><span>解剖图层与筋膜链</span><span>展开 ▾</span></summary>';const y=document.createElement("div");y.className="accordion-body";const v=document.createElement("div");v.innerHTML=`<strong>当前目标结构：</strong>${e.targetStructureLabel}<br />${e.targetStructureDesc}`,y.appendChild(v);const C=document.createElement("div");C.className="grip-row";const z=[{key:"primaryTissue",label:"目标韧带/血管"},{key:"biArticularMuscles",label:"跨双关节肌肉"},{key:"fasciaChains",label:"筋膜链(理论)"}];for(const D of z){const B=document.createElement("button");B.type="button",B.className="touch-btn grip-btn",B.textContent=D.label,B.addEventListener("click",()=>this.cb.onToggleAnatomyLayer(D.key)),this.layerBtns.set(D.key,B),C.appendChild(B)}y.appendChild(C);const U=document.createElement("div");U.className="slider-label",U.textContent="点击跨双关节肌肉（镜头平滑移近）",y.appendChild(U);const W=document.createElement("div");W.className="muscle-grid";for(const D of oc){const B=document.createElement("button");B.type="button",B.className="touch-btn muscle-btn",B.innerHTML=`<span>${D.name}</span><small>${D.joints}</small>`,B.addEventListener("click",()=>this.cb.onFocusMuscle(D.id)),this.muscleBtns.set(D.id,B),W.appendChild(B)}y.appendChild(W),this.muscleInfoEl=document.createElement("div"),this.muscleInfoEl.className="muscle-info-card",this.muscleInfoEl.hidden=!0,y.appendChild(this.muscleInfoEl);const q=document.createElement("div");q.className="fascia-note",q.textContent="注：筋膜链（琥珀金分段链条）属理论模型，力学证据不如骨骼、肌肉与韧带解剖结构扎实。",y.appendChild(q),R.appendChild(y),this.host.appendChild(R),this.sync(e,t)}renderAdvSliders(e){if(!this.advSlidersHost)return;this.advSlidersHost.innerHTML="",this.advInputs.clear();const t=ar[e.selectedAdvPart];for(const n of t.sliders){const s=e.dualPose.defender.pose[n.key]??0,r=n.max-n.min,a=Math.max(0,Math.min(100,(n.greenMin-n.min)/r*100)),o=Math.max(0,Math.min(100,(n.greenMax-n.min)/r*100)),l=document.createElement("div");l.className="slider-block";const c=document.createElement("div");c.className="slider-top";const h=document.createElement("label");h.className="slider-label",h.htmlFor=`adv-${n.key}`,h.textContent=n.label;const u=document.createElement("span");u.className="slider-value",c.append(h,u);const d=document.createElement("div");d.className="rom-bar",d.style.background=`linear-gradient(90deg, #dc2626 0%, #dc2626 ${a}%, #16a34a ${a}%, #16a34a ${o}%, #dc2626 ${o}%, #dc2626 100%)`;const p=document.createElement("div");p.className="slider-track-area";const g=document.createElement("input");g.type="range",g.id=`adv-${n.key}`,g.className="range-input",g.min=String(n.min),g.max=String(n.max),g.step="1",g.value=String(Math.round(s)),g.addEventListener("touchmove",m=>m.stopPropagation(),{passive:!0}),g.addEventListener("input",()=>{this.cb.onAdvJointChange(n.key,Number(g.value))}),p.appendChild(g);const _=document.createElement("div");_.className="slider-hints",_.innerHTML=`<span>绿区：${n.greenMin}${n.unit} ～ ${n.greenMax}${n.unit}</span><span>超出为红区</span>`,l.append(c,d,p,_),this.advSlidersHost.appendChild(l),this.advInputs.set(n.key,{input:g,valEl:u,block:l})}}sync(e,t){for(const[r,a]of this.sliderInputs){const o=this.sliderDefs.get(r),l=t.sliderValues[r]??o.defaultValue;Number(a.value)!==Math.round(l)&&(a.value=String(l));const c=this.sliderValues.get(r);c&&(c.textContent=this.formatVal(o,l));const h=!!(o.requiresFulcrum&&!t.enabledFulcrums.has(o.requiresFulcrum));a.disabled=h,this.sliderBlocks.get(r)?.classList.toggle("is-disabled",h);const u=this.sliderDescs.get(r);u&&(u.textContent=h?o.disabledReason??o.description:o.description)}for(const[r,a]of this.fulcrumBtns){const o=t.enabledFulcrums.has(r);a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}for(const[r,a]of this.gripBtns){const o=t.gripId===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}const n=e.grips.find(r=>r.id===t.gripId)??e.grips[0];this.gripEffectEl&&(this.gripEffectEl.textContent=n.effectText),this.atkVal&&(this.atkVal.textContent=`${t.body.attackerKg} kg`),this.defVal&&(this.defVal.textContent=`${t.body.defenderKg} kg`),this.atkInput&&(this.atkInput.value=String(t.body.attackerKg)),this.defInput&&(this.defInput.value=String(t.body.defenderKg));for(const[r,a]of this.flexBtns){const o=t.body.flexibility===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}for(const[r,a]of this.advPartBtns){const o=t.selectedAdvPart===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}this.lastAdvPart!==t.selectedAdvPart&&(this.lastAdvPart=t.selectedAdvPart,this.renderAdvSliders(t));const s=ar[t.selectedAdvPart];for(const r of s.sliders){const a=this.advInputs.get(r.key);if(!a)continue;const o=Math.round(t.dualPose.defender.pose[r.key]??0);Number(a.input.value)!==o&&(a.input.value=String(o));const l=o<r.greenMin||o>r.greenMax;a.valEl.textContent=l?`${o}${r.unit}（超界）`:`${o}${r.unit}`,a.valEl.style.color=l?"#dc2626":"#15803d",a.block.classList.toggle("is-overrange",l)}for(const[r,a]of this.layerBtns){const o=t.anatomyLayers[r];a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}for(const[r,a]of this.muscleBtns){const o=t.focusedMuscle===r;a.classList.toggle("is-active",o),a.setAttribute("aria-pressed",String(o))}if(this.muscleInfoEl){const r=oc.find(a=>a.id===t.focusedMuscle);r?(this.muscleInfoEl.hidden=!1,this.muscleInfoEl.innerHTML=`<strong>${r.name}（${r.joints}）</strong><br />起点 → 止点：${r.originInsertion}<br />${r.note}`):this.muscleInfoEl.hidden=!0}this.detailNoteEl&&(this.detailNoteEl.textContent=t.mechanics.detailNote),this.escapeMsgEl&&(this.escapeMsgEl.textContent=t.escapeMessage||(t.mechanics.canEscape?e.escapeOpenDesc:e.escapeBlockedDesc))}formatVal(e,t){return e.formatValue?e.formatValue(t):`${Math.round(t)}${e.unit}`}}const Jg={no_threat:"#64748b",forming:"#2563eb",gap_escapable:"#d97706",over_limit:"#dc2626",silent_risk:"#b91c1c"};function dc(i,e){return e==="wrestling"||e==="pin"?i>=6.8?"#0f766e":i>=4?"#d97706":"#151d28":i>=7.2?"#dc2626":i>=4.2?"#d97706":"#151d28"}class Qg{constructor(e){$(this,"primaryLbl");$(this,"secondaryLbl");$(this,"painEl");$(this,"damageEl");$(this,"slackEl");$(this,"fulcrumEl");$(this,"dotEl");$(this,"verdictEl");$(this,"leverEl");$(this,"chokeWarnEl");e.innerHTML=`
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
    `,this.primaryLbl=e.querySelector('[data-m="primary-lbl"]'),this.secondaryLbl=e.querySelector('[data-m="secondary-lbl"]'),this.painEl=e.querySelector('[data-m="pain"]'),this.damageEl=e.querySelector('[data-m="damage"]'),this.slackEl=e.querySelector('[data-m="slack"]'),this.fulcrumEl=e.querySelector('[data-m="fulcrum"]'),this.dotEl=e.querySelector('[data-m="dot"]'),this.verdictEl=e.querySelector('[data-m="verdict"]'),this.leverEl=e.querySelector('[data-m="lever"]'),this.chokeWarnEl=e.querySelector('[data-m="choke-warn"]')}update(e,t,n){const s=sg[t];this.primaryLbl.textContent=s.primary,this.secondaryLbl.textContent=s.secondary,this.painEl.textContent=e.pain.toFixed(1),this.painEl.style.color=dc(e.pain,t),this.damageEl.textContent=e.damage.toFixed(1),this.damageEl.style.color=dc(e.damage,t),this.slackEl.textContent=`${e.slackElim}%`,this.fulcrumEl.textContent=`${e.fulcrumClosed}%`,this.dotEl.style.background=Jg[e.verdict],this.verdictEl.textContent=e.verdictText,this.leverEl.textContent=`杠杆 ${e.leverageMultiplier.toFixed(1)}×`,t==="choke"&&n?(this.chokeWarnEl.hidden=!1,this.chokeWarnEl.textContent=n):this.chokeWarnEl.hidden=!0}}class e_{constructor(e,t,n,s,r){$(this,"activeTab","user");$(this,"userProfile");$(this,"oppProfile");$(this,"env");this.host=e,this.callbacks=r,this.userProfile=t,this.oppProfile=n,this.env=s,this.render()}update(e,t,n){this.userProfile=e,this.oppProfile=t,this.env=n,this.syncValuesOnly()}render(){const e=this.activeTab==="user"?this.userProfile:this.oppProfile,t=e.currentStaminaPct<30?"is-low":e.currentStaminaPct<55?"is-mid":"is-high";this.host.innerHTML=`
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
            <button type="button" class="fp-tab${this.activeTab==="user"?" is-active":""}" data-tab="user" role="tab">我方（白/蓝）</button>
            <button type="button" class="fp-tab${this.activeTab==="opponent"?" is-active":""}" data-tab="opponent" role="tab">对手（青绿）</button>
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
    `}buildMetaText(){const e=this.env.ruleSet==="nogi"?"No-Gi":"Gi",t=this.env.sweatLevel==="low"?"低汗":this.env.sweatLevel==="high"?"高汗":"中汗";return`${e} · ${t} · 体力 ${Math.round(this.userProfile.currentStaminaPct)}%`}syncValuesOnly(){const e=this.host.querySelector("[data-fp-meta]");e&&(e.textContent=this.buildMetaText());const t=this.activeTab==="user"?this.userProfile:this.oppProfile,n={heightCm:"cm",weightKg:"kg",wingspanCm:"cm",strength:"/10",cardio:"/10",currentStaminaPct:"%"};for(const[o,l]of Object.entries(n)){const c=o,h=Number(t[c]),u=this.host.querySelector(`[data-val="${c}"]`);u&&(u.textContent=`${Math.round(h)}${l}`);const d=this.host.querySelector(`[data-field="${c}"]`);d&&document.activeElement!==d&&(d.value=String(h))}const s=t.currentStaminaPct<30?"is-low":t.currentStaminaPct<55?"is-mid":"is-high",r=this.host.querySelector("[data-stamina-fill]");r&&(r.style.width=`${t.currentStaminaPct}%`,r.className=`fp-stamina-fill ${s}`);const a=this.host.querySelector('[data-val="currentStaminaPct"]');a&&(a.className=`fp-stamina-val ${s}`)}}function t_(i){const e=document.createElement("div");e.className="app-shell mode-tactical";const t=document.createElement("div");t.className="drawer-backdrop";const n=document.createElement("nav");n.className="lib-sidebar",n.setAttribute("aria-label","柔术动作库清单");const s=document.createElement("main");s.className="center-column";const r=document.createElement("div");r.className="center-toolbar";const a=document.createElement("div");a.className="stage-region";const o=document.createElement("div");o.className="stage-legend",o.setAttribute("aria-hidden","true"),o.innerHTML=`
    <span class="legend-item"><span class="swatch" style="background:#f7f4ec"></span>前</span>
    <span class="legend-item"><span class="swatch" style="background:#2c3545"></span>背</span>
    <span class="legend-item"><span class="swatch" style="background:#2576d2"></span>左</span>
    <span class="legend-item"><span class="swatch" style="background:#8a96a6"></span>右(受攻)</span>
    <span class="legend-item" data-legend="attacker"><span class="swatch" style="background:#0f766e"></span>对手</span>
    <span class="legend-item"><span class="swatch" style="background:#141820"></span>关节</span>
  `;const l=o.querySelector('[data-legend="attacker"]');a.appendChild(o);const c=document.createElement("div");c.className="playback-bar",c.setAttribute("aria-label","关键帧动画播放栏"),s.append(r,a,c);const h=document.createElement("aside");h.className="side-column";const u=document.createElement("div");u.className="tactical-scroll",u.setAttribute("aria-label","实战推演与体格参数面板");const d=document.createElement("div");d.className="tactical-panel-host";const p=document.createElement("div");p.className="profile-panel-host",u.append(d,p);const g=document.createElement("div");g.className="sandbox-host";const _=document.createElement("div");_.className="top-strip",_.setAttribute("role","toolbar"),_.setAttribute("aria-label","场景与视角栏");const m=document.createElement("section");m.className="dashboard",m.setAttribute("aria-label","常驻仪表");const f=document.createElement("div");f.className="panel-scroll",f.setAttribute("aria-label","控制面板"),g.append(_,m,f),h.append(u,g),e.append(t,n,s,h),i.innerHTML="",i.appendChild(e);const w=M=>{e.classList.toggle("drawer-open",M)};return t.addEventListener("click",()=>w(!1)),{root:e,sidebarHost:n,drawerBackdrop:t,centerColumn:s,centerToolbarHost:r,stageRegion:a,legendAttackerItem:l,playbackBarHost:c,sideColumn:h,tacticalScrollHost:u,tacticalPanelHost:d,profilePanelHost:p,sandboxHost:g,topStripHost:_,dashboardHost:m,controlPanelHost:f,setMode:M=>{e.classList.toggle("mode-tactical",M==="tactical"),e.classList.toggle("mode-sandbox",M==="sandbox"),M==="sandbox"&&w(!1)},setMobileDrawerOpen:w}}const pc=[.25,.5,1];class n_{constructor(e,t){$(this,"stepTagEl");$(this,"stepTitleEl");$(this,"commentaryEl");$(this,"playBtn");$(this,"prevBtn");$(this,"nextBtn");$(this,"scrubInput");$(this,"timeEl");$(this,"speedBtns",new Map);$(this,"isScrubbing",!1);this.callbacks=t,e.innerHTML=`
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
          ${pc.map(n=>`<button type="button" class="pb-speed" data-speed="${n}">${n}x</button>`).join("")}
        </div>
      </div>
    `,this.stepTagEl=e.querySelector("[data-step-tag]"),this.stepTitleEl=e.querySelector("[data-step-title]"),this.commentaryEl=e.querySelector("[data-commentary]"),this.playBtn=e.querySelector("[data-play]"),this.prevBtn=e.querySelector("[data-prev]"),this.nextBtn=e.querySelector("[data-next]"),this.scrubInput=e.querySelector("[data-scrub]"),this.timeEl=e.querySelector("[data-time]"),this.playBtn.addEventListener("click",()=>this.callbacks.onTogglePlay()),this.prevBtn.addEventListener("click",()=>this.callbacks.onStepBack()),this.nextBtn.addEventListener("click",()=>this.callbacks.onStepForward()),this.scrubInput.addEventListener("pointerdown",()=>{this.isScrubbing=!0}),this.scrubInput.addEventListener("pointerup",()=>{this.isScrubbing=!1}),this.scrubInput.addEventListener("change",()=>{this.isScrubbing=!1}),this.scrubInput.addEventListener("input",()=>{this.callbacks.onSeek(Number(this.scrubInput.value))});for(const n of pc){const s=e.querySelector(`[data-speed="${n}"]`);s.addEventListener("click",()=>this.callbacks.onSpeed(n)),this.speedBtns.set(n,s)}}sync(e){const t=e.waitingForDecision?" · ⏸ 待选择":"";this.stepTagEl.textContent=`Step ${e.currentStepNumber} / ${e.totalStepCount}${t}`,this.stepTagEl.classList.toggle("is-decision",e.waitingForDecision),this.stepTitleEl.textContent=e.currentStepTitle,this.commentaryEl.textContent=e.currentCommentary;const n=Math.max(0,e.totalDurationSec);this.playBtn.disabled=n<=0,this.playBtn.textContent=e.isPlaying?"⏸ 暂停":e.waitingForDecision?"↺ 重放":e.branchCompleted?"↺ 重播":"▶ 播放",this.prevBtn.disabled=e.currentStepIndex<=0,this.nextBtn.disabled=e.currentStepIndex>=e.totalStepCount-1,this.scrubInput.disabled=n<=0,this.scrubInput.max=String(Math.max(.01,n)),this.isScrubbing||(this.scrubInput.value=String(Math.min(n,e.currentTimeSec))),this.timeEl.textContent=`${e.currentTimeSec.toFixed(1)} / ${n.toFixed(1)}s`;for(const[s,r]of this.speedBtns){const a=Math.abs(s-e.speed)<.01;r.classList.toggle("is-active",a),r.setAttribute("aria-pressed",String(a))}}}const fc={low:"低",medium:"中",high:"高"};class i_{constructor(e,t){$(this,"selectedOptionId",null);$(this,"lastTechId","");this.host=e,this.callbacks=t}setSelectedOption(e){this.selectedOptionId=e}render(e,t,n){this.lastTechId!==e.id&&(this.lastTechId=e.id,this.selectedOptionId=n.activeBranchId);const s=this.selectedOptionId?t.options.find(m=>m.spec.id===this.selectedOptionId):void 0,r=s?s.winRateAfter:t.baselineWinRate,a=100-r,o=s?`<span class="eval-delta ${s.winDeltaPct>=0?"is-pos":"is-neg"}">${s.winRateBefore}% → ${s.winRateAfter}% (${s.winDeltaPct>=0?"+":""}${s.winDeltaPct}%)</span>`:`<span class="eval-delta">决策前基准 ${t.baselineWinRate}%</span>`,l=e.isChoke&&e.chokeSafetyNote?`<div class="tac-choke-warn">${e.chokeSafetyNote}</div>`:"",c=e.linkedFullSceneId?`<button type="button" class="tac-link-btn" data-jump="${e.linkedFullSceneId}">▶ 进入完整 5 步推演：侧控接美国锁</button>`:"",h=n.waitingForDecision?" is-prompt-pulse":"",u=t.options.map(m=>{const f=m.spec.id===this.selectedOptionId,w=m.timingStatus==="ample"?"is-ample":m.timingStatus==="tight"?"is-tight":"is-hard",E=`is-cost-${m.cardioCostLevel}`,M=m.spec.branchSteps.length>0;return`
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
              <span class="opt-pill ${E}">消耗 ${fc[m.cardioCostLevel]}（-${m.cardioCostPct}%）</span>
              <span class="opt-pill ${w}">${m.timingLabel}</span>
            </div>
            ${m.strengthWarning?`<div class="opt-warn">${m.strengthWarning}</div>`:""}
          </button>
        `}).join(""),d=s?this.buildReviewCard(s):"",p=t.overallStrategy,g=p.recommendation==="wrestle_up"?"🧍":"🛡️";this.host.innerHTML=`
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
          <div class="eval-bar" role="img" aria-label="我方胜率 ${r}% 对手 ${a}%">
            <div class="eval-bar-user" style="width:${r}%"></div>
            <div class="eval-bar-opp"></div>
            <div class="eval-bar-labels">
              <span>我方 ${r}%</span>
              <span>对手 ${a}%</span>
            </div>
          </div>
          <div class="eval-disclaimer">数值为教学示意，非实测概率</div>
        </div>

        <div class="strat-box ${p.recommendation==="wrestle_up"?"is-stand":"is-guard"}">
          <div class="strat-head">${g} ${p.headline}</div>
          <div class="strat-text">${p.rationale}</div>
        </div>

        <div class="opt-section${h}">
          <div class="opt-prompt">${e.decisionPrompt??"请选择你的防守应对："}</div>
          <div class="opt-list">${u}</div>
        </div>

        ${d}
      </div>
    `,this.host.querySelectorAll("[data-opt-id]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.optId;this.selectedOptionId=f,this.callbacks.onChooseOption(f)})});const _=this.host.querySelector("[data-retry]");_&&_.addEventListener("click",()=>{this.selectedOptionId=null,this.callbacks.onRetryDecision()}),this.host.querySelectorAll("[data-jump]").forEach(m=>{m.addEventListener("click",()=>{const f=m.dataset.jump;this.callbacks.onJumpToTechnique(f)})})}buildReviewCard(e){const t=`is-${e.rating}`,n=e.spec.pros.map(o=>`<li>${o}</li>`).join(""),s=e.spec.cons.map(o=>`<li>${o}</li>`).join(""),r=e.spec.nextSceneId?no(e.spec.nextSceneId):null,a=r?`<button type="button" class="rev-next-btn" data-jump="${r.id}">顺势查看下一步：${r.name} →</button>`:"";return`
      <div class="review-card ${t}">
        <div class="rev-head">
          <span class="rev-badge ${t}">${e.ratingBadge}</span>
          <span class="rev-delta">${e.winRateBefore}% → ${e.winRateAfter}%（${e.winDeltaPct>=0?"+":""}${e.winDeltaPct}%）</span>
        </div>
        <div class="rev-meta">
          <span>预计消耗：<strong>${fc[e.cardioCostLevel]}（-${e.cardioCostPct}%）</strong></span>
          <span>时机：<strong>${e.timingLabel}</strong></span>
        </div>
        <div class="rev-env">${e.sweatRuleNote}</div>
        ${e.strengthWarning?`<div class="rev-warn">${e.strengthWarning}</div>`:""}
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
    `}}class s_{constructor(e,t,n,s){$(this,"onlyBeginner",!1);$(this,"activeId");$(this,"listEl");$(this,"countEl");this.host=e,this.entries=t,this.callbacks=s,this.activeId=n,this.host.innerHTML="";const r=document.createElement("div");r.className="lib-header",r.innerHTML=`
      <div class="lib-title-row">
        <span class="lib-title">动作库清单</span>
        <span class="lib-count" data-count></span>
        <button type="button" class="lib-close-btn" data-close aria-label="收起动作库">×</button>
      </div>
      <label class="lib-filter-row">
        <input type="checkbox" data-beginner />
        <span>只看新手基础防守</span>
      </label>
    `,this.countEl=r.querySelector("[data-count]");const a=r.querySelector("[data-beginner]");a.addEventListener("change",()=>{this.onlyBeginner=a.checked,this.callbacks.onToggleBeginnerFilter(this.onlyBeginner),this.renderList()}),r.querySelector("[data-close]").addEventListener("click",()=>this.callbacks.onCloseMobileDrawer()),this.listEl=document.createElement("div"),this.listEl.className="lib-list",this.host.append(r,this.listEl),this.renderList()}setActive(e){this.activeId=e,this.listEl.querySelectorAll("[data-tech-id]").forEach(n=>{const s=n.dataset.techId===e;n.classList.toggle("is-active",s),n.setAttribute("aria-current",s?"true":"false")})}renderList(){const e=this.onlyBeginner?this.entries.filter(t=>t.beginnerFriendly):this.entries;this.countEl.textContent=`${e.length}/${this.entries.length}`,this.listEl.innerHTML="";for(const t of Rg){const n=e.filter(a=>a.category===t.id);if(n.length===0)continue;const s=document.createElement("div");s.className="lib-group";const r=document.createElement("div");r.className="lib-group-title",r.textContent=t.label,s.appendChild(r);for(const a of n){const o=document.createElement("button");o.type="button",o.className=`lib-item${a.id===this.activeId?" is-active":""}`,o.dataset.techId=a.id,o.setAttribute("aria-current",a.id===this.activeId?"true":"false");const l=a.tier==="full_interactive"?'<span class="lib-badge is-full">推演</span>':'<span class="lib-badge is-base">位姿</span>',c=a.beginnerFriendly?'<span class="lib-dot-beginner" title="新手基础">●</span>':"";o.innerHTML=`
          <div class="lib-item-main">
            <span class="lib-item-name">${c}${a.name}</span>
            ${l}
          </div>
          <div class="lib-item-en">${a.enName}</div>
        `,o.addEventListener("click",()=>{this.callbacks.onSelect(a.id),this.callbacks.onCloseMobileDrawer()}),s.appendChild(o)}this.listEl.appendChild(s)}}}const r_=[{id:"iso",label:"斜视"},{id:"front",label:"正视"},{id:"side",label:"侧视"},{id:"top",label:"俯视"},{id:"closeup",label:"特写"},{id:"reset",label:"重置视角",isSecondary:!0}];class a_{constructor(e,t,n,s,r){$(this,"activeCam","iso");$(this,"camBtns",new Map);$(this,"scenarioBtns",new Map);$(this,"dualBtn");this.host=e,this.cb=r,this.host.innerHTML="";const a=document.createElement("div");a.className="strip-row-top",this.dualBtn=document.createElement("button"),this.dualBtn.type="button",this.dualBtn.className="touch-btn dual-toggle-btn",this.dualBtn.addEventListener("click",()=>this.cb.onToggleAttacker()),this.setShowAttacker(s),a.appendChild(this.dualBtn);const o=document.createElement("div");o.className="strip-scenarios";for(const c of t){const h=document.createElement("button");h.type="button",h.className="touch-btn scenario-pill"+(c.id===n?" is-active":""),h.dataset.category=c.category,h.textContent=c.shortLabel,h.setAttribute("aria-pressed",String(c.id===n)),h.addEventListener("click",()=>this.cb.onSelectScenario(c.id)),this.scenarioBtns.set(c.id,h),o.appendChild(h)}a.appendChild(o);const l=document.createElement("div");l.className="strip-cameras";for(const c of r_){const h=document.createElement("button");h.type="button",h.className="touch-btn cam-touch-btn"+(c.isSecondary?" is-secondary":""),c.id==="iso"&&h.classList.add("is-active"),h.textContent=c.label,h.dataset.cam=c.id,h.addEventListener("click",()=>{this.setActiveCamera(c.id==="reset"?"iso":c.id),this.cb.onSelectCamera(c.id)}),this.camBtns.set(c.id,h),l.appendChild(h)}this.host.append(a,l)}setShowAttacker(e){this.dualBtn.textContent=e?"双人实体":"仅看支点",this.dualBtn.classList.toggle("is-teal",e),this.dualBtn.setAttribute("aria-pressed",String(e))}setActiveScenario(e){for(const[t,n]of this.scenarioBtns){const s=t===e;n.classList.toggle("is-active",s),n.setAttribute("aria-pressed",String(s)),s&&n.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}}setActiveCamera(e){this.activeCam=e;for(const[t,n]of this.camBtns)t!=="reset"&&n.classList.toggle("is-active",t===this.activeCam)}}function o_(){const i=document.getElementById("app");if(!i)throw new Error("未找到 #app 根节点");document.addEventListener("contextmenu",R=>R.preventDefault());let e="tactical",t={...Sg},n={...wg},s={...Eg};const r=no("double_leg"),a=new yg(r),o=new qg("double_leg"),l=o.getScenario(),c=t_(i),h=new Yg(c.stageRegion,r.defaultCamera);h.setOnTapFulcrum(R=>o.toggleFulcrum(R)),c.centerToolbarHost.innerHTML=`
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
  `;const u=()=>{c.centerToolbarHost.querySelectorAll("[data-mode]").forEach(R=>{const y=R.dataset.mode===e;R.classList.toggle("is-active",y),R.setAttribute("aria-selected",String(y))})};let d,p,g,_;const m=()=>{if(e!=="tactical")return;const R=a.getEntry(),y=a.getState(),v=a.evaluateFrame(t,n);h.updateAnimatedFrame(v.defenderFrame,v.attackerFrame,t,n,v.collisionMode,v.postIK,v.postIKT,!0,v.cameraTargetY),c.legendAttackerItem.style.display="inline-flex",p.sync(y);const C=ac(R,t,n,s);g.render(R,C,y)},f=(R,y=!1)=>{const v=no(R);e!=="tactical"&&(e="tactical",c.setMode("tactical"),u()),g.setSelectedOption(null),a.loadTechnique(v,y),d.setActive(v.id),c.tacticalScrollHost.scrollTop=0,h.moveCamera(v.defaultCamera),m()};d=new s_(c.sidebarHost,mg,r.id,{onSelect:R=>f(R,!1),onToggleBeginnerFilter:()=>{},onCloseMobileDrawer:()=>c.setMobileDrawerOpen(!1)}),p=new n_(c.playbackBarHost,{onTogglePlay:()=>a.togglePlay(),onStepBack:()=>a.stepBackward(),onStepForward:()=>a.stepForward(),onSeek:R=>a.seekTo(R),onSpeed:R=>a.setSpeed(R)}),g=new i_(c.tacticalPanelHost,{onChooseOption:R=>{a.selectDefenseBranch(R)||m()},onRetryDecision:()=>{a.resetToDecisionPoint()},onJumpToTechnique:R=>f(R,!1)}),_=new e_(c.profilePanelHost,t,n,s,{onChangeUser:R=>{t={...t,...R},_.update(t,n,s),m()},onChangeOpponent:R=>{n={...n,...R},_.update(t,n,s),m()},onChangeEnv:R=>{s={...s,...R},_.update(t,n,s),m()}});let w="";a.subscribe(R=>{if(e!=="tactical")return;const y=a.getEntry(),v=a.evaluateFrame(t,n);h.updateAnimatedFrame(v.defenderFrame,v.attackerFrame,t,n,v.collisionMode,v.postIK,v.postIKT,!0,v.cameraTargetY),c.legendAttackerItem.style.display="inline-flex",p.sync(R);const C=`${y.id}|${R.activeBranchId??""}|${R.waitingForDecision}|${R.branchCompleted}`;if(C!==w){w=C;const z=ac(y,t,n,s);g.render(y,z,R)}});const E=new Qg(c.dashboardHost);let M,F;const L=R=>{o.setScenario(R);const y=o.getScenario();M.setActiveScenario(y.id),M.setShowAttacker(o.getState().showAttacker),M.setActiveCamera("iso"),F.renderScenario(y,o.getState()),e==="sandbox"&&h.moveCamera(y.cameras.iso)};F=new Zg(c.controlPanelHost,{onSliderChange:(R,y)=>o.setSliderValue(R,y),onToggleFulcrum:R=>o.toggleFulcrum(R),onSealFulcrums:()=>o.sealAllFulcrums(),onPlayEscape:()=>o.playEscapeDemo(),onSelectGrip:R=>o.setGrip(R),onAttackerKg:R=>o.setAttackerKg(R),onDefenderKg:R=>o.setDefenderKg(R),onFlexibility:R=>o.setFlexibility(R),onResetPose:()=>o.resetPose(),onTransitionScenario:R=>L(R),onSelectAdvPart:R=>o.setAdvancedPart(R),onAdvJointChange:(R,y)=>o.setManualJointOffset(R,y),onResetAdvJoints:()=>o.resetManualJointOffsets(),onToggleAnatomyLayer:R=>o.toggleAnatomyLayer(R),onFocusMuscle:R=>{o.focusMuscle(R),R&&e==="sandbox"&&h.focusMuscle(R)}}),M=new a_(c.topStripHost,io,l.id,o.getState().showAttacker,{onSelectScenario:L,onToggleAttacker:()=>o.toggleShowAttacker(),onSelectCamera:R=>{const y=o.getScenario();if(R==="closeup"){h.focusScenarioTarget(y);return}const v=R==="reset"?y.cameras.iso:y.cameras[R];h.moveCamera(v)}}),F.renderScenario(l,o.getState());const A=()=>{const R=o.getState(),y=o.getScenario();M.setShowAttacker(R.showAttacker),c.legendAttackerItem.style.display=R.showAttacker?"inline-flex":"none",h.updateSceneState(y,R.dualPose,R.enabledFulcrums,R.sliderValues,R.mechanics,R.body,R.showAttacker,R.anatomyLayers,R.focusedMuscle,R.escapeProgress),E.update(R.mechanics,y.metricMode,y.chokeSafetyNote),F.sync(y,R)};o.subscribe(()=>{e==="sandbox"&&A()}),c.centerToolbarHost.querySelector("[data-open-drawer]")?.addEventListener("click",()=>{c.setMobileDrawerOpen(!0)}),c.centerToolbarHost.querySelectorAll("[data-mode]").forEach(R=>{R.addEventListener("click",()=>{const y=R.dataset.mode;if(y!==e)if(e=y,c.setMode(y),u(),y==="tactical")w="",h.moveCamera(a.getEntry().defaultCamera),m();else{a.pause();const v=o.getScenario();h.moveCamera(v.cameras.iso),A()}})}),c.centerToolbarHost.querySelectorAll("[data-cam]").forEach(R=>{R.addEventListener("click",()=>{const y=R.dataset.cam;if(e==="tactical"){const v=a.getEntry().defaultCamera;y==="iso"?h.moveCamera(v):y==="side"?h.moveCamera({position:{x:-2.85,y:Math.max(.85,v.target.y+.35),z:v.target.z},target:v.target}):h.moveCamera({position:{x:v.target.x,y:2.95,z:v.target.z+.35},target:v.target})}else{const v=o.getScenario();h.moveCamera(v.cameras[y])}})}),c.centerToolbarHost.querySelector("[data-recenter]")?.addEventListener("click",()=>{h.recenterOnMannequins()}),c.setMode("tactical"),u(),m()}o_();
