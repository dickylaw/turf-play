/*! Three.js
The MIT License

Copyright © 2010-2024 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wd=0,Nh=1,Xd=2;var Zu=1,qd=2,gi=3,Ti=0,Jn=1,_i=2,os=0,lr=1,Fh=2,Oh=3,Bh=4,Yd=5,bs=100,Zd=101,Jd=102,$d=103,Kd=104,jd=200,Qd=201,tp=202,ep=203,Ml=204,Sl=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,bl=0,wl=1,Al=2,fr=3,El=4,Tl=5,Cl=6,Rl=7,Ju=0,up=1,fp=2,as=0,dp=1,pp=2,mp=3,Fc=4,gp=5,_p=6,xp=7,zh="attached",vp="detached",$u=300,dr=301,pr=302,Wr=303,Il=304,Ma=306,Xr=1e3,Es=1001,Pl=1002,ni=1003,yp=1004;var go=1005;var ai=1006,Wa=1007;var Wi=1008;var Yi=1009,Ku=1010,ju=1011,qr=1012,Oc=1013,Ts=1014,wi=1015,Us=1016,Bc=1017,zc=1018,mr=1020,Qu=35902,tf=1021,ef=1022,Zn=1023,nf=1024,sf=1025,cr=1026,gr=1027,rf=1028,kc=1029,of=1030,Vc=1031;var Hc=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,Ll=35840,Dl=35841,Ul=35842,Nl=35843,Fl=36196,Ol=37492,Bl=37496,zl=37808,kl=37809,Vl=37810,Hl=37811,Gl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,$l=37819,Kl=37820,jl=37821,qo=36492,Ql=36494,tc=36495,af=36283,ec=36284,nc=36285,ic=36286;var Yo=2300,sc=2301,Xa=2302,kh=2400,Vh=2401,Hh=2402;var Mp=3200,Sp=3201;var lf=0,bp=1,rs="",Pn="srgb",Mr="srgb-linear",Sa="linear",en="srgb";var Ys=7680;var Gh=519,wp=512,Ap=513,Ep=514,cf=515,Tp=516,Cp=517,Rp=518,Ip=519,rc=35044;var Wh="300 es",Xi=2e3,Zo=2001,ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Vr=Math.PI/180,Yr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function In(i,t,e){return Math.max(t,Math.min(e,i))}function Gc(i,t){return(i%t+t)%t}function Pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lp(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function Dp(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function Up(i,t=1){return t-Math.abs(Gc(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bp(i,t){return i+Math.random()*(t-i)}function zp(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vp(i){return i*Vr}function Hp(i){return i*Yr}function Gp(i){return(i&i-1)===0&&i!==0}function Wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var to={DEG2RAD:Vr,RAD2DEG:Yr,generateUUID:Ei,clamp:In,euclideanModulo:Gc,mapLinear:Pp,inverseLerp:Lp,lerp:Hr,damp:Dp,pingpong:Up,smoothstep:Np,smootherstep:Fp,randInt:Op,randFloat:Bp,randFloatSpread:zp,seededRandom:kp,degToRad:Vp,radToDeg:Hp,isPowerOfTwo:Gp,ceilPowerOfTwo:Wp,floorPowerOfTwo:Xp,setQuaternionFromProperEuler:qp,normalize:je,denormalize:xi},Ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],m=n[5],_=n[8],x=s[0],f=s[3],u=s[6],b=s[1],M=s[4],y=s[7],L=s[2],P=s[5],N=s[8];return r[0]=o*x+a*b+l*L,r[3]=o*f+a*M+l*P,r[6]=o*u+a*y+l*N,r[1]=c*x+h*b+d*L,r[4]=c*f+h*M+d*P,r[7]=c*u+h*y+d*N,r[2]=p*x+m*b+_*L,r[5]=p*f+m*M+_*P,r[8]=p*u+m*y+_*N,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,m=c*r-o*l,_=e*d+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qa=new Ae;function hf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=Jo("canvas");return i.style.display="block",i}var qh={};function zr(i){i in qh||(qh[i]=!0,console.warn(i))}function Zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var He={enabled:!0,workingColorSpace:Mr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===en&&(i.r=qi(i.r),i.g=qi(i.g),i.b=qi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===en&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===rs?Sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yh=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Jh=[.3127,.329],$h=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);He.define({[Mr]:{primaries:Yh,whitePoint:Jh,transfer:Sa,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:Yh,whitePoint:Jh,transfer:en,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});var Zs,oc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=Jo("canvas")),Zs.width=t.width,Zs.height=t.height;let n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,$n=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Es,s=Es,r=ai,o=Wi,a=Zn,l=Yi,c=i.DEFAULT_ANISOTROPY,h=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ei(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=$u;$n.DEFAULT_ANISOTROPY=1;var Ge=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],x=l[2],f=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,L=(u+1)/2,P=(h+p)/4,N=(d+x)/4,F=(_+f)/4;return M>y&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=N/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=F/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=N/r,s=F/r),this.set(n,s,r,e),this}let b=Math.sqrt((f-_)*(f-_)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(f-_)/b,this.y=(d-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zi=class extends ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==p||c!==m||h!==_){let f=1-a,u=l*p+c*m+h*_+d*x,b=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let L=Math.sqrt(M),P=Math.atan2(L,u*b);f=Math.sin(f*P)/L,a=Math.sin(a*P)/L}let y=a*b;if(l=l*f+p*y,c=c*f+m*y,h=h*f+_*y,d=d*f+x*y,f===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*d+l*m-c*p,t[e+1]=l*_+h*p+c*d-a*m,t[e+2]=c*_+h*m+a*p-l*d,t[e+3]=h*_-a*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*m*_,this._y=c*m*d-p*h*_,this._z=c*h*_+p*m*d,this._w=c*h*d-p*m*_;break;case"YXZ":this._x=p*h*d+c*m*_,this._y=c*m*d-p*h*_,this._z=c*h*_-p*m*d,this._w=c*h*d+p*m*_;break;case"ZXY":this._x=p*h*d-c*m*_,this._y=c*m*d+p*h*_,this._z=c*h*_+p*m*d,this._w=c*h*d-p*m*_;break;case"ZYX":this._x=p*h*d-c*m*_,this._y=c*m*d+p*h*_,this._z=c*h*_-p*m*d,this._w=c*h*d+p*m*_;break;case"YZX":this._x=p*h*d+c*m*_,this._y=c*m*d+p*h*_,this._z=c*h*_-p*m*d,this._w=c*h*d-p*m*_;break;case"XZY":this._x=p*h*d-c*m*_,this._y=c*m*d-p*h*_,this._z=c*h*_+p*m*d,this._w=c*h*d+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new j,jh=new cs,ii=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),xo.subVectors(this.max,Nr),Js.subVectors(t.a,Nr),$s.subVectors(t.b,Nr),Ks.subVectors(t.c,Nr),Qi.subVectors($s,Js),ts.subVectors(Ks,$s),gs.subVectors(Js,Ks);let e=[0,-Qi.z,Qi.y,0,-ts.z,ts.y,0,-gs.z,gs.y,Qi.z,0,-Qi.x,ts.z,0,-ts.x,gs.z,0,-gs.x,-Qi.y,Qi.x,0,-ts.y,ts.x,0,-gs.y,gs.x,0];return!Ja(e,Js,$s,Ks,xo)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,Js,$s,Ks,xo))?!1:(vo.crossVectors(Qi,ts),e=[vo.x,vo.y,vo.z],Ja(e,Js,$s,Ks,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Oi=[new j,new j,new j,new j,new j,new j,new j,new j],di=new j,_o=new ii,Js=new j,$s=new j,Ks=new j,Qi=new j,ts=new j,gs=new j,Nr=new j,xo=new j,vo=new j,_s=new j;function Ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){_s.fromArray(i,r);let a=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qp=new ii,Fr=new j,$a=new j,li=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add($a)),this.expandByPoint(Fr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new j,Ka=new j,yo=new j,es=new j,ja=new j,Mo=new j,Qa=new j,Zr=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ka.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),es.copy(this.origin).sub(Ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=es.dot(this.direction),l=-es.dot(yo),c=es.lengthSq(),h=Math.abs(1-o*o),d,p,m,_;if(h>0)if(d=o*l-a,p=o*a-l,_=r*h,d>=0)if(p>=-_)if(p<=_){let x=1/h;d*=x,p*=x,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p<=-_?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=_?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ka).addScaledVector(yo,p),m}intersectSphere(t,e){Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){ja.subVectors(e,t),Mo.subVectors(n,t),Qa.crossVectors(ja,Mo);let o=this.direction.dot(Qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(es,Mo));if(l<0)return null;let c=a*this.direction.dot(ja.cross(es));if(c<0||l+c>o)return null;let h=-a*es.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,p,m,_,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,p,m,_,x,f)}set(t,e,n,s,r,o,a,l,c,h,d,p,m,_,x,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=m,u[7]=_,u[11]=x,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),o=1/js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,m=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,m=l*d,_=c*h,x=c*d;e[0]=p+x*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,m=l*d,_=c*h,x=c*d;e[0]=p-x*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,m=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=_*c-m,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=x-p*d,e[8]=_*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+_,e[10]=p-x*d}else if(t.order==="XZY"){let p=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+x,e[5]=o*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),ns.crossVectors(n,ti),ns.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),ns.crossVectors(n,ti)),ns.normalize(),So.crossVectors(ti,ns),s[0]=ns.x,s[4]=So.x,s[8]=ti.x,s[1]=ns.y,s[5]=So.y,s[9]=ti.y,s[2]=ns.z,s[6]=So.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],m=n[13],_=n[2],x=n[6],f=n[10],u=n[14],b=n[3],M=n[7],y=n[11],L=n[15],P=s[0],N=s[4],F=s[8],w=s[12],v=s[1],D=s[5],nt=s[9],q=s[13],tt=s[2],Z=s[6],W=s[10],yt=s[14],ht=s[3],z=s[7],et=s[11],wt=s[15];return r[0]=o*P+a*v+l*tt+c*ht,r[4]=o*N+a*D+l*Z+c*z,r[8]=o*F+a*nt+l*W+c*et,r[12]=o*w+a*q+l*yt+c*wt,r[1]=h*P+d*v+p*tt+m*ht,r[5]=h*N+d*D+p*Z+m*z,r[9]=h*F+d*nt+p*W+m*et,r[13]=h*w+d*q+p*yt+m*wt,r[2]=_*P+x*v+f*tt+u*ht,r[6]=_*N+x*D+f*Z+u*z,r[10]=_*F+x*nt+f*W+u*et,r[14]=_*w+x*q+f*yt+u*wt,r[3]=b*P+M*v+y*tt+L*ht,r[7]=b*N+M*D+y*Z+L*z,r[11]=b*F+M*nt+y*W+L*et,r[15]=b*w+M*q+y*yt+L*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],m=t[14],_=t[3],x=t[7],f=t[11],u=t[15];return _*(+r*l*d-s*c*d-r*a*p+n*c*p+s*a*m-n*l*m)+x*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+f*(+e*c*d-e*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*p+s*o*d-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],m=t[11],_=t[12],x=t[13],f=t[14],u=t[15],b=d*f*c-x*p*c+x*l*m-a*f*m-d*l*u+a*p*u,M=_*p*c-h*f*c-_*l*m+o*f*m+h*l*u-o*p*u,y=h*x*c-_*d*c+_*a*m-o*x*m-h*a*u+o*d*u,L=_*d*l-h*x*l-_*a*p+o*x*p+h*a*f-o*d*f,P=e*b+n*M+s*y+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/P;return t[0]=b*N,t[1]=(x*p*r-d*f*r-x*s*m+n*f*m+d*s*u-n*p*u)*N,t[2]=(a*f*r-x*l*r+x*s*c-n*f*c-a*s*u+n*l*u)*N,t[3]=(d*l*r-a*p*r-d*s*c+n*p*c+a*s*m-n*l*m)*N,t[4]=M*N,t[5]=(h*f*r-_*p*r+_*s*m-e*f*m-h*s*u+e*p*u)*N,t[6]=(_*l*r-o*f*r-_*s*c+e*f*c+o*s*u-e*l*u)*N,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*m+e*l*m)*N,t[8]=y*N,t[9]=(_*d*r-h*x*r-_*n*m+e*x*m+h*n*u-e*d*u)*N,t[10]=(o*x*r-_*a*r+_*n*c-e*x*c-o*n*u+e*a*u)*N,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*m-e*a*m)*N,t[12]=L*N,t[13]=(h*x*s-_*d*s+_*n*p-e*x*p-h*n*f+e*d*f)*N,t[14]=(_*a*s-o*x*s-_*n*l+e*x*l+o*n*f-e*a*f)*N,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*p+e*a*p)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,m=r*h,_=r*d,x=o*h,f=o*d,u=a*d,b=l*c,M=l*h,y=l*d,L=n.x,P=n.y,N=n.z;return s[0]=(1-(x+u))*L,s[1]=(m+y)*L,s[2]=(_-M)*L,s[3]=0,s[4]=(m-y)*P,s[5]=(1-(p+u))*P,s[6]=(f+b)*P,s[7]=0,s[8]=(_+M)*N,s[9]=(f-b)*N,s[10]=(1-(p+x))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=js.set(s[0],s[1],s[2]).length(),o=js.set(s[4],s[5],s[6]).length(),a=js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);let c=1/r,h=1/o,d=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Xi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(a===Xi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Xi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),p=(e+t)*c,m=(n+s)*h,_,x;if(a===Xi)_=(o+r)*d,x=-2*d;else if(a===Zo)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},js=new j,pi=new Pe,tm=new j(0,0,0),em=new j(1,1,1),ns=new j,So=new j,ti=new j,Qh=new Pe,tu=new cs,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0,eu=new j,Qs=new cs,zi=new Pe,bo=new j,Or=new j,im=new j,sm=new cs,nu=new j(1,0,0),iu=new j(0,1,0),su=new j(0,0,1),ru={type:"added"},rm={type:"removed"},tr={type:"childadded",child:null},tl={type:"childremoved",child:null},Mn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new Ci,n=new cs,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Ae}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Or,bo,this.up):zi.lookAt(bo,Or,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Qs.setFromRotationMatrix(zi),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),tr.child=t,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new j(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new j,ki=new j,el=new j,Vi=new j,er=new j,nr=new j,ou=new j,nl=new j,il=new j,sl=new j,rl=new Ge,ol=new Ge,al=new Ge,ws=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),ki.subVectors(n,e),el.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(ki),l=mi.dot(el),c=ki.dot(ki),h=ki.dot(el),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-a*h)*p,_=(o*h-a*l)*p;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),ki.subVectors(t,e),mi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),mi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;er.subVectors(s,n),nr.subVectors(r,n),nl.subVectors(t,n);let l=er.dot(nl),c=nr.dot(nl);if(l<=0&&c<=0)return e.copy(n);il.subVectors(t,s);let h=er.dot(il),d=nr.dot(il);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(er,o);sl.subVectors(t,r);let m=er.dot(sl),_=nr.dot(sl);if(_>=0&&m<=_)return e.copy(r);let x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(nr,a);let f=h*_-m*d;if(f<=0&&d-h>=0&&m-_>=0)return ou.subVectors(r,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(ou,a);let u=1/(f+x+p);return o=x*u,a=p*u,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},wo={h:0,s:0,l:0};function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=He.workingColorSpace){return this.r=t,this.g=e,this.b=n,He.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=He.workingColorSpace){if(t=Gc(t,1),e=In(e,0,1),n=In(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ll(o,r,t+1/3),this.g=ll(o,r,t),this.b=ll(o,r,t-1/3)}return He.toWorkingColorSpace(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return He.fromWorkingColorSpace(Bn.copy(this),t),Math.round(In(Bn.r*255,0,255))*65536+Math.round(In(Bn.g*255,0,255))*256+Math.round(In(Bn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.fromWorkingColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=He.workingColorSpace){return He.fromWorkingColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Pn){He.fromWorkingColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(wo);let n=Hr(is.h,wo.h,e),s=Hr(is.s,wo.s,e),r=Hr(is.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Me;Me.NAMES=uf;var om=0,Ji=class extends ls{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ei(),this.name="",this.blending=lr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=Sl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==Sl&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Cs=class extends Ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gi=am();function am(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function lm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=In(i,-65504,65504),Gi.floatView[0]=i;let t=Gi.uint32View[0],e=t>>23&511;return Gi.baseTable[e]+((t&8388607)>>Gi.shiftTable[e])}function cm(i){let t=i>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[t]+(i&1023)]+Gi.exponentTable[t],Gi.floatView[0]}var ff={toHalfFloat:lm,fromHalfFloat:cm},_n=new j,Ao=new Ne,un=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}};var Qo=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var yn=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=0,oi=new Pe,cl=new Mn,ir=new j,ei=new ii,Br=new ii,Rn=new j,zn=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hf(t)?ta:Qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ei.min,Br.min),ei.expandByPoint(Rn),Rn.addVectors(ei.max,Br.max),ei.expandByPoint(Rn)):(ei.expandByPoint(Br.min),ei.expandByPoint(Br.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),Rn.add(ir)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new j,l[F]=new j;let c=new j,h=new j,d=new j,p=new Ne,m=new Ne,_=new Ne,x=new j,f=new j;function u(F,w,v){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),p.fromBufferAttribute(r,F),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,v),h.sub(c),d.sub(c),m.sub(p),_.sub(p);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),a[F].add(x),a[w].add(x),a[v].add(x),l[F].add(f),l[w].add(f),l[v].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,w=b.length;F<w;++F){let v=b[F],D=v.start,nt=v.count;for(let q=D,tt=D+nt;q<tt;q+=3)u(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let M=new j,y=new j,L=new j,P=new j;function N(F){L.fromBufferAttribute(s,F),P.copy(L);let w=a[F];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(P,w);let D=y.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,D)}for(let F=0,w=b.length;F<w;++F){let v=b[F],D=v.start,nt=v.count;for(let q=D,tt=D+nt;q<tt;q+=3)N(t.getX(q+0)),N(t.getX(q+1)),N(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new j,r=new j,o=new j,a=new j,l=new j,c=new j,h=new j,d=new j;if(t)for(let p=0,m=t.count;p<m;p+=3){let _=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),m=0,_=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let u=0;u<h;u++)p[_++]=c[m++]}return new un(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new Pe,xs=new Zr,Eo=new li,lu=new j,To=new j,Co=new j,Ro=new j,hl=new j,Io=new j,cu=new j,Po=new j,vn=class extends Mn{constructor(t=new zn,e=new Cs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(hl.fromBufferAttribute(d,t),o?Io.addScaledVector(hl,h):Io.addScaledVector(hl.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Eo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Eo,lu)===null||xs.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),xs.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=p.length;_<x;_++){let f=p[_],u=o[f.materialIndex],b=Math.max(f.start,m.start),M=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,L=M;y<L;y+=3){let P=a.getX(y),N=a.getX(y+1),F=a.getX(y+2);s=Lo(this,u,t,n,c,h,d,P,N,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=_,u=x;f<u;f+=3){let b=a.getX(f),M=a.getX(f+1),y=a.getX(f+2);s=Lo(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=p.length;_<x;_++){let f=p[_],u=o[f.materialIndex],b=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,L=M;y<L;y+=3){let P=y,N=y+1,F=y+2;s=Lo(this,u,t,n,c,h,d,P,N,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=_,u=x;f<u;f+=3){let b=f,M=f+1,y=f+2;s=Lo(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function um(i,t,e,n,s,r,o,a){let l;if(t.side===Jn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Lo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,To),i.getVertexPosition(l,Co),i.getVertexPosition(c,Ro);let h=um(i,t,e,n,To,Co,Ro,cu);if(h){let d=new j;ws.getBarycoord(cu,To,Co,Ro,d),s&&(h.uv=ws.getInterpolatedAttribute(s,a,l,c,d,new Ne)),r&&(h.uv1=ws.getInterpolatedAttribute(r,a,l,c,d,new Ne)),o&&(h.normal=ws.getInterpolatedAttribute(o,a,l,c,d,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new j,materialIndex:0};ws.getNormal(To,Co,Ro,p.normal),h.face=p,h.barycoord=d}return h}var Jr=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yn(c,3)),this.setAttribute("normal",new yn(h,3)),this.setAttribute("uv",new yn(d,2));function _(x,f,u,b,M,y,L,P,N,F,w){let v=y/N,D=L/F,nt=y/2,q=L/2,tt=P/2,Z=N+1,W=F+1,yt=0,ht=0,z=new j;for(let et=0;et<W;et++){let wt=et*D-q;for(let Wt=0;Wt<Z;Wt++){let jt=Wt*v-nt;z[x]=jt*b,z[f]=wt*M,z[u]=tt,c.push(z.x,z.y,z.z),z[x]=0,z[f]=0,z[u]=P>0?1:-1,h.push(z.x,z.y,z.z),d.push(Wt/N),d.push(1-et/F),yt+=1}}for(let et=0;et<F;et++)for(let wt=0;wt<N;wt++){let Wt=p+wt+Z*et,jt=p+wt+Z*(et+1),pt=p+(wt+1)+Z*(et+1),Dt=p+(wt+1)+Z*et;l.push(Wt,jt,Dt),l.push(jt,pt,Dt),ht+=6}a.addGroup(m,ht,w),m+=ht,p+=yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _r(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=_r(i[e]);for(let s in n)t[s]=n[s]}return t}function fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function df(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}var ba={clone:_r,merge:Hn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends Ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new j,hu=new Ne,uu=new Ne,Gn=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sr=-90,rr=1,cc=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(sr,rr,t,e);s.layers=this.layers,this.add(s);let r=new Gn(sr,rr,t,e);r.layers=this.layers,this.add(r);let o=new Gn(sr,rr,t,e);o.layers=this.layers,this.add(o);let a=new Gn(sr,rr,t,e);a.layers=this.layers,this.add(a);let l=new Gn(sr,rr,t,e);l.layers=this.layers,this.add(l);let c=new Gn(sr,rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},na=class extends $n{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:dr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hc=class extends Zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jr(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:os});r.uniforms.tEquirect.value=e;let o=new vn(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=ai),new cc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ul=new j,mm=new j,gm=new Ae,Hi=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ul.subVectors(n,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gm.getNormalMatrix(t),s=this.coplanarPoint(ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new li,Do=new j,$r=class{constructor(t=new Hi,e=new Hi,n=new Hi,s=new Hi,r=new Hi,o=new Hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],_=s[9],x=s[10],f=s[11],u=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,p-c,f-m,y-u).normalize(),n[1].setComponents(l+r,p+c,f+m,y+u).normalize(),n[2].setComponents(l+o,p+h,f+_,y+b).normalize(),n[3].setComponents(l-o,p-h,f-_,y-b).normalize(),n[4].setComponents(l-a,p-d,f-x,y-M).normalize(),e===Xi)n[5].setComponents(l+a,p+d,f+x,y+M).normalize();else if(e===Zo)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _m(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<d.length;m++){let _=d[p],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,_=d.length;m<_;m++){let x=d[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rs=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,m=[],_=[],x=[],f=[];for(let u=0;u<h;u++){let b=u*p-o;for(let M=0;M<c;M++){let y=M*d-r;_.push(y,-b,0),x.push(0,0,1),f.push(M/a),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let M=b+c*u,y=b+c*(u+1),L=b+1+c*(u+1),P=b+1+c*u;m.push(M,y,P),m.push(y,L,P)}this.setIndex(m),this.setAttribute("position",new yn(_,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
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
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`struct PhysicalMaterial {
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
}`,_0=`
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
#endif`,x0=`#if defined( RE_IndirectDiffuse )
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,H0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ng=`float getShadowMask() {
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
}`,ig=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,og=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ug=`#ifdef USE_TRANSMISSION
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
#endif`,fg=`#ifdef USE_TRANSMISSION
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,Ag=`#define DISTANCE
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
}`,Eg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#define LAMBERT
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
}`,Ug=`#define LAMBERT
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define MATCAP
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
}`,Og=`#define NORMAL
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
}`,Bg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,kg=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Hg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Wg=`#define TOON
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
}`,Xg=`uniform float size;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Yg=`#include <common>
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
}`,Zg=`uniform vec3 color;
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
}`,Jg=`uniform float rotation;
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
}`,$g=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:xm,alphahash_pars_fragment:vm,alphamap_fragment:ym,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:wm,aomap_pars_fragment:Am,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Cm,beginnormal_vertex:Rm,bsdfs:Im,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:km,common:Vm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:$m,envmap_common_pars_fragment:Km,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:x0,lights_fragment_end:v0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:b0,map_fragment:w0,map_pars_fragment:A0,map_particle_fragment:E0,map_particle_pars_fragment:T0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:R0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:$0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:_g,background_frag:xg,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:Sg,depth_vert:bg,depth_frag:wg,distanceRGBA_vert:Ag,distanceRGBA_frag:Eg,equirect_vert:Tg,equirect_frag:Cg,linedashed_vert:Rg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:$g},zt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Wn={basic:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Hn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Hn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Hn([zt.points,zt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Hn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Hn([zt.common,zt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Hn([zt.sprite,zt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distanceRGBA:{uniforms:Hn([zt.common,zt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distanceRGBA_vert,fragmentShader:Ce.distanceRGBA_frag},shadow:{uniforms:Hn([zt.lights,zt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Wn.physical={uniforms:Hn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Uo={r:0,b:0,g:0},ys=new Ci,Kg=new Pe;function jg(i,t,e,n,s,r,o){let a=new Me(0),l=r===!0?0:1,c,h,d=null,p=0,m=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,y=_(b);y===null?u(a,l):y&&y.isColor&&(u(y,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(b,M){let y=_(M);y&&(y.isCubeTexture||y.mapping===Ma)?(h===void 0&&(h=new vn(new Jr(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:_r(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(M.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(ys)),h.material.toneMapped=He.getTransfer(y.colorSpace)!==en,(d!==y||p!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,p=y.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new vn(new Rs(2,2),new Kn({name:"BackgroundMaterial",uniforms:_r(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=He.getTransfer(y.colorSpace)!==en,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,M){b.getRGB(Uo,df(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:x,addToRenderList:f}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(v,D,nt,q,tt){let Z=!1,W=d(q,nt,D);r!==W&&(r=W,c(r.object)),Z=m(v,q,nt,tt),Z&&_(v,q,nt,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(v,D,nt,q),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,D,nt){let q=nt.wireframe===!0,tt=n[v.id];tt===void 0&&(tt={},n[v.id]=tt);let Z=tt[D.id];Z===void 0&&(Z={},tt[D.id]=Z);let W=Z[q];return W===void 0&&(W=p(l()),Z[q]=W),W}function p(v){let D=[],nt=[],q=[];for(let tt=0;tt<e;tt++)D[tt]=0,nt[tt]=0,q[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:nt,attributeDivisors:q,object:v,attributes:{},index:null}}function m(v,D,nt,q){let tt=r.attributes,Z=D.attributes,W=0,yt=nt.getAttributes();for(let ht in yt)if(yt[ht].location>=0){let et=tt[ht],wt=Z[ht];if(wt===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(wt=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(wt=v.instanceColor)),et===void 0||et.attribute!==wt||wt&&et.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==q}function _(v,D,nt,q){let tt={},Z=D.attributes,W=0,yt=nt.getAttributes();for(let ht in yt)if(yt[ht].location>=0){let et=Z[ht];et===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(et=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(et=v.instanceColor));let wt={};wt.attribute=et,et&&et.data&&(wt.data=et.data),tt[ht]=wt,W++}r.attributes=tt,r.attributesNum=W,r.index=q}function x(){let v=r.newAttributes;for(let D=0,nt=v.length;D<nt;D++)v[D]=0}function f(v){u(v,0)}function u(v,D){let nt=r.newAttributes,q=r.enabledAttributes,tt=r.attributeDivisors;nt[v]=1,q[v]===0&&(i.enableVertexAttribArray(v),q[v]=1),tt[v]!==D&&(i.vertexAttribDivisor(v,D),tt[v]=D)}function b(){let v=r.newAttributes,D=r.enabledAttributes;for(let nt=0,q=D.length;nt<q;nt++)D[nt]!==v[nt]&&(i.disableVertexAttribArray(nt),D[nt]=0)}function M(v,D,nt,q,tt,Z,W){W===!0?i.vertexAttribIPointer(v,D,nt,tt,Z):i.vertexAttribPointer(v,D,nt,q,tt,Z)}function y(v,D,nt,q){x();let tt=q.attributes,Z=nt.getAttributes(),W=D.defaultAttributeValues;for(let yt in Z){let ht=Z[yt];if(ht.location>=0){let z=tt[yt];if(z===void 0&&(yt==="instanceMatrix"&&v.instanceMatrix&&(z=v.instanceMatrix),yt==="instanceColor"&&v.instanceColor&&(z=v.instanceColor)),z!==void 0){let et=z.normalized,wt=z.itemSize,Wt=t.get(z);if(Wt===void 0)continue;let jt=Wt.buffer,pt=Wt.type,Dt=Wt.bytesPerElement,Xt=pt===i.INT||pt===i.UNSIGNED_INT||z.gpuType===Oc;if(z.isInterleavedBufferAttribute){let It=z.data,ne=It.stride,fe=z.offset;if(It.isInstancedInterleavedBuffer){for(let we=0;we<ht.locationSize;we++)u(ht.location+we,It.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let we=0;we<ht.locationSize;we++)f(ht.location+we);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let we=0;we<ht.locationSize;we++)M(ht.location+we,wt/ht.locationSize,pt,et,ne*Dt,(fe+wt/ht.locationSize*we)*Dt,Xt)}else{if(z.isInstancedBufferAttribute){for(let It=0;It<ht.locationSize;It++)u(ht.location+It,z.meshPerAttribute);v.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let It=0;It<ht.locationSize;It++)f(ht.location+It);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let It=0;It<ht.locationSize;It++)M(ht.location+It,wt/ht.locationSize,pt,et,wt*Dt,wt/ht.locationSize*It*Dt,Xt)}}else if(W!==void 0){let et=W[yt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(ht.location,et);break;case 3:i.vertexAttrib3fv(ht.location,et);break;case 4:i.vertexAttrib4fv(ht.location,et);break;default:i.vertexAttrib1fv(ht.location,et)}}}}b()}function L(){F();for(let v in n){let D=n[v];for(let nt in D){let q=D[nt];for(let tt in q)h(q[tt].object),delete q[tt];delete D[nt]}delete n[v]}}function P(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let nt in D){let q=D[nt];for(let tt in q)h(q[tt].object),delete q[tt];delete D[nt]}delete n[v.id]}function N(v){for(let D in n){let nt=n[D];if(nt[v.id]===void 0)continue;let q=nt[v.id];for(let tt in q)h(q[tt].object),delete q[tt];delete nt[v.id]}}function F(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function t1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function l(c,h,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*p[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Zn&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(N){let F=N===Us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Yi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==wi&&!F)}function l(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:P}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hi,a=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let _=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let b=r?0:n,M=b*4,y=u.clippingState||null;l.value=y,y=h(_,p,M,m);for(let L=0;L!==M;++L)y[L]=e[L];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,_){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,_!==!0||f===null){let u=m+x*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<u)&&(f=new Float32Array(u));for(let M=0,y=m;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function i1(i){let t=new WeakMap;function e(o,a){return a===Wr?o.mapping=dr:a===Il&&(o.mapping=pr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wr||a===Il)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ar=4,fu=[.125,.215,.35,.446,.526,.582],As=20,fl=new ia,du=new Me,dl=null,pl=0,ml=0,gl=!1,Ss=(1+Math.sqrt(5))/2,or=1/Ss,pu=[new j(-Ss,or,0),new j(Ss,or,0),new j(-or,0,Ss),new j(or,0,Ss),new j(0,Ss,-or),new j(0,Ss,or),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===dr||t.mapping===pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Us,format:Zn,colorSpace:Mr,depthBuffer:!1},s=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s1(r)),this._blurMaterial=r1(r,t,e)}return s}_compileMaterial(t){let e=new vn(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,s){let a=new Gn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(du),h.toneMapping=as,h.autoClear=!1;let m=new Cs({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),_=new vn(new Jr,m),x=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,x=!0):(m.color.copy(du),x=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):b===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let M=this._cubeSize;No(s,b*M,u>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===dr||t.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new vn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pu[(s-r-1)%pu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new vn(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*As-1),x=r/_,f=isFinite(r)?1+Math.floor(h*x):As;f>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${As}`);let u=[],b=0;for(let N=0;N<As;++N){let F=N/x,w=Math.exp(-F*F/2);u.push(w),N===0?b+=w:N<f&&(b+=2*w)}for(let N=0;N<u.length;N++)u[N]=u[N]/b;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=_,p.mipInt.value=M-n;let y=this._sizeLods[s],L=3*y*(s>M-ar?s-M+ar:0),P=4*(this._cubeSize-y);No(e,L,P,3*y,2*y),l.setRenderTarget(e),l.render(d,fl)}};function s1(i){let t=[],e=[],n=[],s=i,r=i-ar+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ar?l=fu[o-i+ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,f=2,u=1,b=new Float32Array(x*_*m),M=new Float32Array(f*_*m),y=new Float32Array(u*_*m);for(let P=0;P<m;P++){let N=P%3*2/3-1,F=P>2?0:-1,w=[N,F,0,N+2/3,F,0,N+2/3,F+1,0,N,F,0,N+2/3,F+1,0,N,F+1,0];b.set(w,x*_*P),M.set(p,f*_*P);let v=[P,P,P,P,P,P];y.set(v,u*_*P)}let L=new zn;L.setAttribute("position",new un(b,x)),L.setAttribute("uv",new un(M,f)),L.setAttribute("faceIndex",new un(y,u)),t.push(L),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(i,t,e){let n=new Zi(i,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function r1(i,t,e){let n=new Float32Array(As),s=new j(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function gu(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function _u(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function o1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wr||l===Il,h=l===dr||l===pr;if(c||h){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new sa(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new sa(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function a1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l1(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);for(let _ in p.morphAttributes){let x=p.morphAttributes[_];for(let f=0,u=x.length;f<u;f++)t.remove(x[f])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let _ in p)t.update(p[_],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let _ in m){let x=m[_];for(let f=0,u=x.length;f<u;f++)t.update(x[f],i.ARRAY_BUFFER)}}function c(d){let p=[],m=d.index,_=d.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let M=0,y=b.length;M<y;M+=3){let L=b[M+0],P=b[M+1],N=b[M+2];p.push(L,P,P,N,N,L)}}else if(_!==void 0){let b=_.array;x=_.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let L=M+0,P=M+1,N=M+2;p.push(L,P,P,N,N,L)}}else return;let f=new(hf(p)?ta:Qo)(p,1);f.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,f)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function c1(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*o,_),e.update(m,n,_))}function h(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let f=0;for(let u=0;u<_;u++)f+=m[u];e.update(f,n,1)}function d(p,m,_,x){if(_===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<p.length;u++)c(p[u]/o,m[u],x[u]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,_);let u=0;for(let b=0;b<_;b++)u+=m[b]*x[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function h1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u1(i,t,e){let n=new WeakMap,s=new Ge;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let w=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;m===!0&&(M=1),_===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let P=new Float32Array(y*L*4*d),N=new Ko(P,y,L,d);N.type=wi,N.needsUpdate=!0;let F=M*4;for(let v=0;v<d;v++){let D=f[v],nt=u[v],q=b[v],tt=y*L*4*v;for(let Z=0;Z<D.count;Z++){let W=Z*F;m===!0&&(s.fromBufferAttribute(D,Z),P[tt+W+0]=s.x,P[tt+W+1]=s.y,P[tt+W+2]=s.z,P[tt+W+3]=0),_===!0&&(s.fromBufferAttribute(nt,Z),P[tt+W+4]=s.x,P[tt+W+5]=s.y,P[tt+W+6]=s.z,P[tt+W+7]=0),x===!0&&(s.fromBufferAttribute(q,Z),P[tt+W+8]=s.x,P[tt+W+9]=s.y,P[tt+W+10]=s.z,P[tt+W+11]=q.itemSize===4?s.w:1)}}p={count:d,texture:N,size:new Ne(y,L)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function f1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ra=class extends $n{constructor(t,e,n,s,r,o,a,l,c,h=cr){if(h!==cr&&h!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cr&&(n=Ts),n===void 0&&h===gr&&(n=mr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ni,this.minFilter=l!==void 0?l:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mf=new $n,xu=new ra(1,1),gf=new Ko,_f=new lc,xf=new na,vu=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),bn(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),bn(e,n)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),bn(e,n)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xu.compareFunction=cf,r=xu):r=mf,e.setTexture2D(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_f,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xf,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gf,s)}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return _1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return A1;case 36295:return E1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}function D1(i,t){i.uniform1fv(this.addr,t)}function U1(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function N1(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function F1(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function O1(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B1(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k1(i,t){i.uniform1iv(this.addr,t)}function V1(i,t){i.uniform2iv(this.addr,t)}function H1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function W1(i,t){i.uniform1uiv(this.addr,t)}function X1(i,t){i.uniform2uiv(this.addr,t)}function q1(i,t){i.uniform3uiv(this.addr,t)}function Y1(i,t){i.uniform4uiv(this.addr,t)}function Z1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mf,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_f,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xf,r[o])}function K1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gf,r[o])}function j1(i){switch(i){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return K1}}var uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L1(e.type)}},fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j1(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function Q1(i,t,e){let n=i.name,s=n.length;for(_l.lastIndex=0;;){let r=_l.exec(n),o=_l.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wu(e,c===void 0?new uc(a,i,t):new fc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new dc(a),wu(e,d)),e=d}}}var ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Au(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Eu=new Ae;function i_(i){He._getMatrix(Eu,He.workingColorSpace,i);let t=`mat3( ${Eu.elements.map(e=>e.toFixed(4))} )`;switch(He.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(t),o)}else return s}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,t){let e;switch(t){case dp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="Cineon";break;case Fc:e="ACESFilmic";break;case _p:e="AgX";break;case xp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new j;function o_(){He.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function l_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(h_,f_)}var u_=new Map;function f_(i,t){let e=Ce[t];if(e===void 0){let n=u_.get(t);if(n!==void 0)e=Ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case dr:case pr:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function __(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case pr:t="ENVMAP_MODE_REFRACTION";break}return t}function x_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function v_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m_(e),c=g_(e),h=__(e),d=x_(e),p=v_(e),m=a_(e),_=l_(r),x=s.createProgram(),f,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(kr).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(kr).join(`
`),u.length>0&&(u+=`
`)):(f=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),u=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==as?"#define TONE_MAPPING":"",e.toneMapping!==as?Ce.tonemapping_pars_fragment:"",e.toneMapping!==as?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=pc(o),o=Cu(o,e),o=Ru(o,e),a=pc(a),a=Cu(a,e),a=Ru(a,e),o=Iu(o),a=Iu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=b+f+o,y=b+u+a,L=Au(s,s.VERTEX_SHADER,M),P=Au(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function N(D){if(i.debug.checkShaderErrors){let nt=s.getProgramInfoLog(x).trim(),q=s.getShaderInfoLog(L).trim(),tt=s.getShaderInfoLog(P).trim(),Z=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,P);else{let yt=Tu(s,L,"vertex"),ht=Tu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+nt+`
`+yt+`
`+ht)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(q===""||tt==="")&&(W=!1);W&&(D.diagnostics={runnable:Z,programLog:nt,vertexShader:{log:q,prefix:f},fragmentShader:{log:tt,prefix:u}})}s.deleteShader(L),s.deleteShader(P),F=new ur(s,x),w=c_(s,x)}let F;this.getUniforms=function(){return F===void 0&&N(this),F};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,t_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=P,this}var M_=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gc(t),e.set(t,n)),n}},gc=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function S_(i,t,e,n,s,r,o){let a=new jo,l=new mc,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,v,D,nt,q){let tt=nt.fog,Z=q.geometry,W=w.isMeshStandardMaterial?nt.environment:null,yt=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),ht=yt&&yt.mapping===Ma?yt.image.height:null,z=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=et!==void 0?et.length:0,Wt=0;Z.morphAttributes.position!==void 0&&(Wt=1),Z.morphAttributes.normal!==void 0&&(Wt=2),Z.morphAttributes.color!==void 0&&(Wt=3);let jt,pt,Dt,Xt;if(z){let Jt=Wn[z];jt=Jt.vertexShader,pt=Jt.fragmentShader}else jt=w.vertexShader,pt=w.fragmentShader,l.update(w),Dt=l.getVertexShaderID(w),Xt=l.getFragmentShaderID(w);let It=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),fe=q.isInstancedMesh===!0,we=q.isBatchedMesh===!0,Je=!!w.map,be=!!w.matcap,rn=!!yt,H=!!w.aoMap,fn=!!w.lightMap,Ee=!!w.bumpMap,Te=!!w.normalMap,ue=!!w.displacementMap,De=!!w.emissiveMap,le=!!w.metalnessMap,I=!!w.roughnessMap,S=w.anisotropy>0,st=w.clearcoat>0,gt=w.dispersion>0,Ct=w.iridescence>0,St=w.sheen>0,ie=w.transmission>0,Ot=S&&!!w.anisotropyMap,Ut=st&&!!w.clearcoatMap,me=st&&!!w.clearcoatNormalMap,Pt=st&&!!w.clearcoatRoughnessMap,Yt=Ct&&!!w.iridescenceMap,ce=Ct&&!!w.iridescenceThicknessMap,de=St&&!!w.sheenColorMap,Kt=St&&!!w.sheenRoughnessMap,Re=!!w.specularMap,xe=!!w.specularColorMap,ze=!!w.specularIntensityMap,V=ie&&!!w.transmissionMap,kt=ie&&!!w.thicknessMap,mt=!!w.gradientMap,At=!!w.alphaMap,O=w.alphaTest>0,bt=!!w.alphaHash,Lt=!!w.extensions,he=as;w.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ue={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:pt,defines:w.defines,customVertexShaderID:Dt,customFragmentShaderID:Xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:we,batchingColor:we&&q._colorsTexture!==null,instancing:fe,instancingColor:fe&&q.instanceColor!==null,instancingMorph:fe&&q.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Mr,alphaToCoverage:!!w.alphaToCoverage,map:Je,matcap:be,envMap:rn,envMapMode:rn&&yt.mapping,envMapCubeUVHeight:ht,aoMap:H,lightMap:fn,bumpMap:Ee,normalMap:Te,displacementMap:p&&ue,emissiveMap:De,normalMapObjectSpace:Te&&w.normalMapType===bp,normalMapTangentSpace:Te&&w.normalMapType===lf,metalnessMap:le,roughnessMap:I,anisotropy:S,anisotropyMap:Ot,clearcoat:st,clearcoatMap:Ut,clearcoatNormalMap:me,clearcoatRoughnessMap:Pt,dispersion:gt,iridescence:Ct,iridescenceMap:Yt,iridescenceThicknessMap:ce,sheen:St,sheenColorMap:de,sheenRoughnessMap:Kt,specularMap:Re,specularColorMap:xe,specularIntensityMap:ze,transmission:ie,transmissionMap:V,thicknessMap:kt,gradientMap:mt,opaque:w.transparent===!1&&w.blending===lr&&w.alphaToCoverage===!1,alphaMap:At,alphaTest:O,alphaHash:bt,combine:w.combine,mapUv:Je&&x(w.map.channel),aoMapUv:H&&x(w.aoMap.channel),lightMapUv:fn&&x(w.lightMap.channel),bumpMapUv:Ee&&x(w.bumpMap.channel),normalMapUv:Te&&x(w.normalMap.channel),displacementMapUv:ue&&x(w.displacementMap.channel),emissiveMapUv:De&&x(w.emissiveMap.channel),metalnessMapUv:le&&x(w.metalnessMap.channel),roughnessMapUv:I&&x(w.roughnessMap.channel),anisotropyMapUv:Ot&&x(w.anisotropyMap.channel),clearcoatMapUv:Ut&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&x(w.sheenRoughnessMap.channel),specularMapUv:Re&&x(w.specularMap.channel),specularColorMapUv:xe&&x(w.specularColorMap.channel),specularIntensityMapUv:ze&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:kt&&x(w.thicknessMap.channel),alphaMapUv:At&&x(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Te||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!Z.attributes.uv&&(Je||At),fog:!!tt,useFog:w.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ne,skinning:q.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Wt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Je&&w.map.isVideoTexture===!0&&He.getTransfer(w.map.colorSpace)===en,decodeVideoTextureEmissive:De&&w.emissiveMap.isVideoTexture===!0&&He.getTransfer(w.emissiveMap.colorSpace)===en,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_i,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||we)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function u(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)v.push(D),v.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(b(v,w),M(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function b(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function M(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let v=_[w.type],D;if(v){let nt=Wn[v];D=ba.clone(nt.uniforms)}else D=w.uniforms;return D}function L(w,v){let D;for(let nt=0,q=h.length;nt<q;nt++){let tt=h[nt];if(tt.cacheKey===v){D=tt,++D.usedTimes;break}}return D===void 0&&(D=new y_(i,v,w,r),h.push(D)),D}function P(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function N(w){l.remove(w)}function F(){l.dispose()}return{getParameters:f,getProgramCacheKey:u,getUniforms:y,acquireProgram:L,releaseProgram:P,releaseShaderCache:N,programs:h,dispose:F}}function b_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,m,_,x,f){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=m,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=x,u.group=f),t++,u}function a(d,p,m,_,x,f){let u=o(d,p,m,_,x,f);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,p,m,_,x,f){let u=o(d,p,m,_,x,f);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,p){e.length>1&&e.sort(d||w_),n.length>1&&n.sort(p||Lu),s.length>1&&s.sort(p||Lu)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function A_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Du,i.set(n,[o])):s>=r.length?(o=new Du,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function E_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new Me};break;case"SpotLight":e={position:new j,direction:new j,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){let t=new E_,e=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);let s=new j,r=new Pe,o=new Pe;function a(c){let h=0,d=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,x=0,f=0,u=0,b=0,M=0,y=0,L=0,P=0,N=0;c.sort(R_);for(let w=0,v=c.length;w<v;w++){let D=c[w],nt=D.color,q=D.intensity,tt=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=nt.r*q,d+=nt.g*q,p+=nt.b*q;else if(D.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(D.sh.coefficients[W],q);N++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let yt=D.shadow,ht=e.get(D);ht.shadowIntensity=yt.intensity,ht.shadowBias=yt.bias,ht.shadowNormalBias=yt.normalBias,ht.shadowRadius=yt.radius,ht.shadowMapSize=yt.mapSize,n.directionalShadow[m]=ht,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=W,m++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(nt).multiplyScalar(q),W.distance=tt,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,n.spot[x]=W;let yt=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,yt.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[x]=yt.matrix,D.castShadow){let ht=e.get(D);ht.shadowIntensity=yt.intensity,ht.shadowBias=yt.bias,ht.shadowNormalBias=yt.normalBias,ht.shadowRadius=yt.radius,ht.shadowMapSize=yt.mapSize,n.spotShadow[x]=ht,n.spotShadowMap[x]=Z,y++}x++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(nt).multiplyScalar(q),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=W,f++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let yt=D.shadow,ht=e.get(D);ht.shadowIntensity=yt.intensity,ht.shadowBias=yt.bias,ht.shadowNormalBias=yt.normalBias,ht.shadowRadius=yt.radius,ht.shadowMapSize=yt.mapSize,ht.shadowCameraNear=yt.camera.near,ht.shadowCameraFar=yt.camera.far,n.pointShadow[_]=ht,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=D.shadow.matrix,M++}n.point[_]=W,_++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(q),W.groundColor.copy(D.groundColor).multiplyScalar(q),n.hemi[u]=W,u++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==m||F.pointLength!==_||F.spotLength!==x||F.rectAreaLength!==f||F.hemiLength!==u||F.numDirectionalShadows!==b||F.numPointShadows!==M||F.numSpotShadows!==y||F.numSpotMaps!==L||F.numLightProbes!==N)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=N,F.directionalLength=m,F.pointLength=_,F.spotLength=x,F.rectAreaLength=f,F.hemiLength=u,F.numDirectionalShadows=b,F.numPointShadows=M,F.numSpotShadows=y,F.numSpotMaps=L,F.numLightProbes=N,n.version=C_++)}function l(c,h){let d=0,p=0,m=0,_=0,x=0,f=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let M=c[u];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(M.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function Uu(i){let t=new I_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uu(i),t.set(s,[a])):r>=o.length?(a=new Uu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _c=class extends Ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends Ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function U_(i,t,e){let n=new $r,s=new Ne,r=new Ne,o=new Ge,a=new _c({depthPacking:Sp}),l=new xc,c={},h=e.maxTextureSize,d={[Ti]:Jn,[Jn]:Ti,[_i]:_i},p=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new zn;_.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new vn(_,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let u=this.type;this.render=function(P,N,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),nt=i.state;nt.setBlending(os),nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let q=u!==gi&&this.type===gi,tt=u===gi&&this.type!==gi;for(let Z=0,W=P.length;Z<W;Z++){let yt=P[Z],ht=yt.shadow;if(ht===void 0){console.warn("THREE.WebGLShadowMap:",yt,"has no shadow.");continue}if(ht.autoUpdate===!1&&ht.needsUpdate===!1)continue;s.copy(ht.mapSize);let z=ht.getFrameExtents();if(s.multiply(z),r.copy(ht.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,ht.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,ht.mapSize.y=r.y)),ht.map===null||q===!0||tt===!0){let wt=this.type!==gi?{minFilter:ni,magFilter:ni}:{};ht.map!==null&&ht.map.dispose(),ht.map=new Zi(s.x,s.y,wt),ht.map.texture.name=yt.name+".shadowMap",ht.camera.updateProjectionMatrix()}i.setRenderTarget(ht.map),i.clear();let et=ht.getViewportCount();for(let wt=0;wt<et;wt++){let Wt=ht.getViewport(wt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),nt.viewport(o),ht.updateMatrices(yt,wt),n=ht.getFrustum(),y(N,F,ht.camera,yt,this.type)}ht.isPointLightShadow!==!0&&this.type===gi&&b(ht,F),ht.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(w,v,D)};function b(P,N){let F=t.update(x);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Zi(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(N,null,F,p,x,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(N,null,F,m,x,null)}function M(P,N,F,w){let v=null,D=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)v=D;else if(v=F.isPointLight===!0?l:a,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){let nt=v.uuid,q=N.uuid,tt=c[nt];tt===void 0&&(tt={},c[nt]=tt);let Z=tt[q];Z===void 0&&(Z=v.clone(),tt[q]=Z,N.addEventListener("dispose",L)),v=Z}if(v.visible=N.visible,v.wireframe=N.wireframe,w===gi?v.side=N.shadowSide!==null?N.shadowSide:N.side:v.side=N.shadowSide!==null?N.shadowSide:d[N.side],v.alphaMap=N.alphaMap,v.alphaTest=N.alphaTest,v.map=N.map,v.clipShadows=N.clipShadows,v.clippingPlanes=N.clippingPlanes,v.clipIntersection=N.clipIntersection,v.displacementMap=N.displacementMap,v.displacementScale=N.displacementScale,v.displacementBias=N.displacementBias,v.wireframeLinewidth=N.wireframeLinewidth,v.linewidth=N.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let nt=i.properties.get(v);nt.light=F}return v}function y(P,N,F,w,v){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===gi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let q=t.update(P),tt=P.material;if(Array.isArray(tt)){let Z=q.groups;for(let W=0,yt=Z.length;W<yt;W++){let ht=Z[W],z=tt[ht.materialIndex];if(z&&z.visible){let et=M(P,z,w,v);P.onBeforeShadow(i,P,N,F,q,et,ht),i.renderBufferDirect(F,null,q,et,P,ht),P.onAfterShadow(i,P,N,F,q,et,ht)}}}else if(tt.visible){let Z=M(P,tt,w,v);P.onBeforeShadow(i,P,N,F,q,Z,null),i.renderBufferDirect(F,null,q,Z,P,null),P.onAfterShadow(i,P,N,F,q,Z,null)}}let nt=P.children;for(let q=0,tt=nt.length;q<tt;q++)y(nt[q],N,F,w,v)}function L(P){P.target.removeEventListener("dispose",L);for(let F in c){let w=c[F],v=P.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var N_={[bl]:wl,[Al]:Cl,[El]:Rl,[fr]:Tl,[wl]:bl,[Cl]:Al,[Rl]:El,[Tl]:fr};function F_(i,t){function e(){let V=!1,kt=new Ge,mt=null,At=new Ge(0,0,0,0);return{setMask:function(O){mt!==O&&!V&&(i.colorMask(O,O,O,O),mt=O)},setLocked:function(O){V=O},setClear:function(O,bt,Lt,he,Ue){Ue===!0&&(O*=he,bt*=he,Lt*=he),kt.set(O,bt,Lt,he),At.equals(kt)===!1&&(i.clearColor(O,bt,Lt,he),At.copy(kt))},reset:function(){V=!1,mt=null,At.set(-1,0,0,0)}}}function n(){let V=!1,kt=!1,mt=null,At=null,O=null;return{setReversed:function(bt){if(kt!==bt){let Lt=t.get("EXT_clip_control");kt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);let he=O;O=null,this.setClear(he)}kt=bt},getReversed:function(){return kt},setTest:function(bt){bt?It(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(bt){mt!==bt&&!V&&(i.depthMask(bt),mt=bt)},setFunc:function(bt){if(kt&&(bt=N_[bt]),At!==bt){switch(bt){case bl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=bt}},setLocked:function(bt){V=bt},setClear:function(bt){O!==bt&&(kt&&(bt=1-bt),i.clearDepth(bt),O=bt)},reset:function(){V=!1,mt=null,At=null,O=null,kt=!1}}}function s(){let V=!1,kt=null,mt=null,At=null,O=null,bt=null,Lt=null,he=null,Ue=null;return{setTest:function(Jt){V||(Jt?It(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Jt){kt!==Jt&&!V&&(i.stencilMask(Jt),kt=Jt)},setFunc:function(Jt,Qe,on){(mt!==Jt||At!==Qe||O!==on)&&(i.stencilFunc(Jt,Qe,on),mt=Jt,At=Qe,O=on)},setOp:function(Jt,Qe,on){(bt!==Jt||Lt!==Qe||he!==on)&&(i.stencilOp(Jt,Qe,on),bt=Jt,Lt=Qe,he=on)},setLocked:function(Jt){V=Jt},setClear:function(Jt){Ue!==Jt&&(i.clearStencil(Jt),Ue=Jt)},reset:function(){V=!1,kt=null,mt=null,At=null,O=null,bt=null,Lt=null,he=null,Ue=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,m=[],_=null,x=!1,f=null,u=null,b=null,M=null,y=null,L=null,P=null,N=new Me(0,0,0),F=0,w=!1,v=null,D=null,nt=null,q=null,tt=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,yt=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(ht)[1]),W=yt>=1):ht.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),W=yt>=2);let z=null,et={},wt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),jt=new Ge().fromArray(wt),pt=new Ge().fromArray(Wt);function Dt(V,kt,mt,At){let O=new Uint8Array(4),bt=i.createTexture();i.bindTexture(V,bt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<mt;Lt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(kt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(kt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return bt}let Xt={};Xt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(fr),Ee(!1),Te(Nh),It(i.CULL_FACE),H(os);function It(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ne(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function fe(V,kt){return d[V]!==kt?(i.bindFramebuffer(V,kt),d[V]=kt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=kt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=kt),!0):!1}function we(V,kt){let mt=m,At=!1;if(V){mt=p.get(kt),mt===void 0&&(mt=[],p.set(kt,mt));let O=V.textures;if(mt.length!==O.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Lt=O.length;bt<Lt;bt++)mt[bt]=i.COLOR_ATTACHMENT0+bt;mt.length=O.length,At=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,At=!0);At&&i.drawBuffers(mt)}function Je(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let be={[bs]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};be[$d]=i.MIN,be[Kd]=i.MAX;let rn={[jd]:i.ZERO,[Qd]:i.ONE,[tp]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[Sl]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function H(V,kt,mt,At,O,bt,Lt,he,Ue,Jt){if(V===os){x===!0&&(ne(i.BLEND),x=!1);return}if(x===!1&&(It(i.BLEND),x=!0),V!==Yd){if(V!==f||Jt!==w){if((u!==bs||y!==bs)&&(i.blendEquation(i.FUNC_ADD),u=bs,y=bs),Jt)switch(V){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,M=null,L=null,P=null,N.set(0,0,0),F=0,f=V,w=Jt}return}O=O||kt,bt=bt||mt,Lt=Lt||At,(kt!==u||O!==y)&&(i.blendEquationSeparate(be[kt],be[O]),u=kt,y=O),(mt!==b||At!==M||bt!==L||Lt!==P)&&(i.blendFuncSeparate(rn[mt],rn[At],rn[bt],rn[Lt]),b=mt,M=At,L=bt,P=Lt),(he.equals(N)===!1||Ue!==F)&&(i.blendColor(he.r,he.g,he.b,Ue),N.copy(he),F=Ue),f=V,w=!1}function fn(V,kt){V.side===_i?ne(i.CULL_FACE):It(i.CULL_FACE);let mt=V.side===Jn;kt&&(mt=!mt),Ee(mt),V.blending===lr&&V.transparent===!1?H(os):H(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let At=V.stencilWrite;a.setTest(At),At&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),De(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function Te(V){V!==Wd?(It(i.CULL_FACE),V!==D&&(V===Nh?i.cullFace(i.BACK):V===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),D=V}function ue(V){V!==nt&&(W&&i.lineWidth(V),nt=V)}function De(V,kt,mt){V?(It(i.POLYGON_OFFSET_FILL),(q!==kt||tt!==mt)&&(i.polygonOffset(kt,mt),q=kt,tt=mt)):ne(i.POLYGON_OFFSET_FILL)}function le(V){V?It(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function I(V){V===void 0&&(V=i.TEXTURE0+Z-1),z!==V&&(i.activeTexture(V),z=V)}function S(V,kt,mt){mt===void 0&&(z===null?mt=i.TEXTURE0+Z-1:mt=z);let At=et[mt];At===void 0&&(At={type:void 0,texture:void 0},et[mt]=At),(At.type!==V||At.texture!==kt)&&(z!==mt&&(i.activeTexture(mt),z=mt),i.bindTexture(V,kt||Xt[V]),At.type=V,At.texture=kt)}function st(){let V=et[z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Yt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function de(V){jt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),jt.copy(V))}function Kt(V){pt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),pt.copy(V))}function Re(V,kt){let mt=c.get(kt);mt===void 0&&(mt=new WeakMap,c.set(kt,mt));let At=mt.get(V);At===void 0&&(At=i.getUniformBlockIndex(kt,V.name),mt.set(V,At))}function xe(V,kt){let At=c.get(kt).get(V);l.get(kt)!==At&&(i.uniformBlockBinding(kt,At,V.__bindingPointIndex),l.set(kt,At))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,et={},d={},p=new WeakMap,m=[],_=null,x=!1,f=null,u=null,b=null,M=null,y=null,L=null,P=null,N=new Me(0,0,0),F=0,w=!1,v=null,D=null,nt=null,q=null,tt=null,jt.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:ne,bindFramebuffer:fe,drawBuffers:we,useProgram:Je,setBlending:H,setMaterial:fn,setFlipSided:Ee,setCullFace:Te,setLineWidth:ue,setPolygonOffset:De,setScissorTest:le,activeTexture:I,bindTexture:S,unbindTexture:st,compressedTexImage2D:gt,compressedTexImage3D:Ct,texImage2D:Yt,texImage3D:ce,updateUBOMapping:Re,uniformBlockBinding:xe,texStorage2D:me,texStorage3D:Pt,texSubImage2D:St,texSubImage3D:ie,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ut,scissor:de,viewport:Kt,reset:ze}}function Nu(i,t,e,n){let s=O_(n);switch(e){case tf:return i*t;case nf:return i*t;case sf:return i*t*2;case rf:return i*t/s.components*s.byteLength;case kc:return i*t/s.components*s.byteLength;case of:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case ef:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Hc:return i*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qo:case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case af:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O_(i){switch(i){case Yi:case Ku:return{byteLength:1,components:1};case qr:case ju:case Us:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Ts:case Oc:case wi:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function B_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return m?new OffscreenCanvas(I,S):Jo("canvas")}function x(I,S,st){let gt=1,Ct=le(I);if((Ct.width>st||Ct.height>st)&&(gt=st/Math.max(Ct.width,Ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let St=Math.floor(gt*Ct.width),ie=Math.floor(gt*Ct.height);d===void 0&&(d=_(St,ie));let Ot=S?_(St,ie):d;return Ot.width=St,Ot.height=ie,Ot.getContext("2d").drawImage(I,0,0,St,ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Ct.width+"x"+Ct.height+") to ("+St+"x"+ie+")."),Ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Ct.width+"x"+Ct.height+")."),I;return I}function f(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,st,gt,Ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let St=S;if(S===i.RED&&(st===i.FLOAT&&(St=i.R32F),st===i.HALF_FLOAT&&(St=i.R16F),st===i.UNSIGNED_BYTE&&(St=i.R8)),S===i.RED_INTEGER&&(st===i.UNSIGNED_BYTE&&(St=i.R8UI),st===i.UNSIGNED_SHORT&&(St=i.R16UI),st===i.UNSIGNED_INT&&(St=i.R32UI),st===i.BYTE&&(St=i.R8I),st===i.SHORT&&(St=i.R16I),st===i.INT&&(St=i.R32I)),S===i.RG&&(st===i.FLOAT&&(St=i.RG32F),st===i.HALF_FLOAT&&(St=i.RG16F),st===i.UNSIGNED_BYTE&&(St=i.RG8)),S===i.RG_INTEGER&&(st===i.UNSIGNED_BYTE&&(St=i.RG8UI),st===i.UNSIGNED_SHORT&&(St=i.RG16UI),st===i.UNSIGNED_INT&&(St=i.RG32UI),st===i.BYTE&&(St=i.RG8I),st===i.SHORT&&(St=i.RG16I),st===i.INT&&(St=i.RG32I)),S===i.RGB_INTEGER&&(st===i.UNSIGNED_BYTE&&(St=i.RGB8UI),st===i.UNSIGNED_SHORT&&(St=i.RGB16UI),st===i.UNSIGNED_INT&&(St=i.RGB32UI),st===i.BYTE&&(St=i.RGB8I),st===i.SHORT&&(St=i.RGB16I),st===i.INT&&(St=i.RGB32I)),S===i.RGBA_INTEGER&&(st===i.UNSIGNED_BYTE&&(St=i.RGBA8UI),st===i.UNSIGNED_SHORT&&(St=i.RGBA16UI),st===i.UNSIGNED_INT&&(St=i.RGBA32UI),st===i.BYTE&&(St=i.RGBA8I),st===i.SHORT&&(St=i.RGBA16I),st===i.INT&&(St=i.RGBA32I)),S===i.RGB&&st===i.UNSIGNED_INT_5_9_9_9_REV&&(St=i.RGB9_E5),S===i.RGBA){let ie=Ct?Sa:He.getTransfer(gt);st===i.FLOAT&&(St=i.RGBA32F),st===i.HALF_FLOAT&&(St=i.RGBA16F),st===i.UNSIGNED_BYTE&&(St=ie===en?i.SRGB8_ALPHA8:i.RGBA8),st===i.UNSIGNED_SHORT_4_4_4_4&&(St=i.RGBA4),st===i.UNSIGNED_SHORT_5_5_5_1&&(St=i.RGB5_A1)}return(St===i.R16F||St===i.R32F||St===i.RG16F||St===i.RG32F||St===i.RGBA16F||St===i.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function y(I,S){let st;return I?S===null||S===Ts||S===mr?st=i.DEPTH24_STENCIL8:S===wi?st=i.DEPTH32F_STENCIL8:S===qr&&(st=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ts||S===mr?st=i.DEPTH_COMPONENT24:S===wi?st=i.DEPTH_COMPONENT32F:S===qr&&(st=i.DEPTH_COMPONENT16),st}function L(I,S){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==ni&&I.minFilter!==ai?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function P(I){let S=I.target;S.removeEventListener("dispose",P),F(S),S.isVideoTexture&&h.delete(S)}function N(I){let S=I.target;S.removeEventListener("dispose",N),v(S)}function F(I){let S=n.get(I);if(S.__webglInit===void 0)return;let st=I.source,gt=p.get(st);if(gt){let Ct=gt[S.__cacheKey];Ct.usedTimes--,Ct.usedTimes===0&&w(I),Object.keys(gt).length===0&&p.delete(st)}n.remove(I)}function w(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let st=I.source,gt=p.get(st);delete gt[S.__cacheKey],o.memory.textures--}function v(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(S.__webglFramebuffer[gt]))for(let Ct=0;Ct<S.__webglFramebuffer[gt].length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[gt][Ct]);else i.deleteFramebuffer(S.__webglFramebuffer[gt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[gt])}else{if(Array.isArray(S.__webglFramebuffer))for(let gt=0;gt<S.__webglFramebuffer.length;gt++)i.deleteFramebuffer(S.__webglFramebuffer[gt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let gt=0;gt<S.__webglColorRenderbuffer.length;gt++)S.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[gt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=I.textures;for(let gt=0,Ct=st.length;gt<Ct;gt++){let St=n.get(st[gt]);St.__webglTexture&&(i.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(st[gt])}n.remove(I)}let D=0;function nt(){D=0}function q(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function tt(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function Z(I,S){let st=n.get(I);if(I.isVideoTexture&&ue(I),I.isRenderTargetTexture===!1&&I.version>0&&st.__version!==I.version){let gt=I.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pt(st,I,S);return}}e.bindTexture(i.TEXTURE_2D,st.__webglTexture,i.TEXTURE0+S)}function W(I,S){let st=n.get(I);if(I.version>0&&st.__version!==I.version){pt(st,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,st.__webglTexture,i.TEXTURE0+S)}function yt(I,S){let st=n.get(I);if(I.version>0&&st.__version!==I.version){pt(st,I,S);return}e.bindTexture(i.TEXTURE_3D,st.__webglTexture,i.TEXTURE0+S)}function ht(I,S){let st=n.get(I);if(I.version>0&&st.__version!==I.version){Dt(st,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture,i.TEXTURE0+S)}let z={[Xr]:i.REPEAT,[Es]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},et={[ni]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},wt={[wp]:i.NEVER,[Ip]:i.ALWAYS,[Ap]:i.LESS,[cf]:i.LEQUAL,[Ep]:i.EQUAL,[Rp]:i.GEQUAL,[Tp]:i.GREATER,[Cp]:i.NOTEQUAL};function Wt(I,S){if(S.type===wi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ai||S.magFilter===Wa||S.magFilter===go||S.magFilter===Wi||S.minFilter===ai||S.minFilter===Wa||S.minFilter===go||S.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,z[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,z[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,z[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,et[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,wt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ni||S.minFilter!==go&&S.minFilter!==Wi||S.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function jt(I,S){let st=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",P));let gt=S.source,Ct=p.get(gt);Ct===void 0&&(Ct={},p.set(gt,Ct));let St=tt(S);if(St!==I.__cacheKey){Ct[St]===void 0&&(Ct[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,st=!0),Ct[St].usedTimes++;let ie=Ct[I.__cacheKey];ie!==void 0&&(Ct[I.__cacheKey].usedTimes--,ie.usedTimes===0&&w(S)),I.__cacheKey=St,I.__webglTexture=Ct[St].texture}return st}function pt(I,S,st){let gt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(gt=i.TEXTURE_3D);let Ct=jt(I,S),St=S.source;e.bindTexture(gt,I.__webglTexture,i.TEXTURE0+st);let ie=n.get(St);if(St.version!==ie.__version||Ct===!0){e.activeTexture(i.TEXTURE0+st);let Ot=He.getPrimaries(He.workingColorSpace),Ut=S.colorSpace===rs?null:He.getPrimaries(S.colorSpace),me=S.colorSpace===rs||Ot===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Pt=x(S.image,!1,s.maxTextureSize);Pt=De(S,Pt);let Yt=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),de=M(S.internalFormat,Yt,ce,S.colorSpace,S.isVideoTexture);Wt(gt,S);let Kt,Re=S.mipmaps,xe=S.isVideoTexture!==!0,ze=ie.__version===void 0||Ct===!0,V=St.dataReady,kt=L(S,Pt);if(S.isDepthTexture)de=y(S.format===gr,S.type),ze&&(xe?e.texStorage2D(i.TEXTURE_2D,1,de,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,de,Pt.width,Pt.height,0,Yt,ce,null));else if(S.isDataTexture)if(Re.length>0){xe&&ze&&e.texStorage2D(i.TEXTURE_2D,kt,de,Re[0].width,Re[0].height);for(let mt=0,At=Re.length;mt<At;mt++)Kt=Re[mt],xe?V&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Kt.width,Kt.height,Yt,ce,Kt.data):e.texImage2D(i.TEXTURE_2D,mt,de,Kt.width,Kt.height,0,Yt,ce,Kt.data);S.generateMipmaps=!1}else xe?(ze&&e.texStorage2D(i.TEXTURE_2D,kt,de,Pt.width,Pt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt.width,Pt.height,Yt,ce,Pt.data)):e.texImage2D(i.TEXTURE_2D,0,de,Pt.width,Pt.height,0,Yt,ce,Pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,de,Re[0].width,Re[0].height,Pt.depth);for(let mt=0,At=Re.length;mt<At;mt++)if(Kt=Re[mt],S.format!==Zn)if(Yt!==null)if(xe){if(V)if(S.layerUpdates.size>0){let O=Nu(Kt.width,Kt.height,S.format,S.type);for(let bt of S.layerUpdates){let Lt=Kt.data.subarray(bt*O/Kt.data.BYTES_PER_ELEMENT,(bt+1)*O/Kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,bt,Kt.width,Kt.height,1,Yt,Lt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Kt.width,Kt.height,Pt.depth,Yt,Kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,de,Kt.width,Kt.height,Pt.depth,0,Kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,Kt.width,Kt.height,Pt.depth,Yt,ce,Kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,de,Kt.width,Kt.height,Pt.depth,0,Yt,ce,Kt.data)}else{xe&&ze&&e.texStorage2D(i.TEXTURE_2D,kt,de,Re[0].width,Re[0].height);for(let mt=0,At=Re.length;mt<At;mt++)Kt=Re[mt],S.format!==Zn?Yt!==null?xe?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,Kt.width,Kt.height,Yt,Kt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,de,Kt.width,Kt.height,0,Kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?V&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Kt.width,Kt.height,Yt,ce,Kt.data):e.texImage2D(i.TEXTURE_2D,mt,de,Kt.width,Kt.height,0,Yt,ce,Kt.data)}else if(S.isDataArrayTexture)if(xe){if(ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,de,Pt.width,Pt.height,Pt.depth),V)if(S.layerUpdates.size>0){let mt=Nu(Pt.width,Pt.height,S.format,S.type);for(let At of S.layerUpdates){let O=Pt.data.subarray(At*mt/Pt.data.BYTES_PER_ELEMENT,(At+1)*mt/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Pt.width,Pt.height,1,Yt,ce,O)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Yt,ce,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,de,Pt.width,Pt.height,Pt.depth,0,Yt,ce,Pt.data);else if(S.isData3DTexture)xe?(ze&&e.texStorage3D(i.TEXTURE_3D,kt,de,Pt.width,Pt.height,Pt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Yt,ce,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,de,Pt.width,Pt.height,Pt.depth,0,Yt,ce,Pt.data);else if(S.isFramebufferTexture){if(ze)if(xe)e.texStorage2D(i.TEXTURE_2D,kt,de,Pt.width,Pt.height);else{let mt=Pt.width,At=Pt.height;for(let O=0;O<kt;O++)e.texImage2D(i.TEXTURE_2D,O,de,mt,At,0,Yt,ce,null),mt>>=1,At>>=1}}else if(Re.length>0){if(xe&&ze){let mt=le(Re[0]);e.texStorage2D(i.TEXTURE_2D,kt,de,mt.width,mt.height)}for(let mt=0,At=Re.length;mt<At;mt++)Kt=Re[mt],xe?V&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Yt,ce,Kt):e.texImage2D(i.TEXTURE_2D,mt,de,Yt,ce,Kt);S.generateMipmaps=!1}else if(xe){if(ze){let mt=le(Pt);e.texStorage2D(i.TEXTURE_2D,kt,de,mt.width,mt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,ce,Pt)}else e.texImage2D(i.TEXTURE_2D,0,de,Yt,ce,Pt);f(S)&&u(gt),ie.__version=St.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Dt(I,S,st){if(S.image.length!==6)return;let gt=jt(I,S),Ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+st);let St=n.get(Ct);if(Ct.version!==St.__version||gt===!0){e.activeTexture(i.TEXTURE0+st);let ie=He.getPrimaries(He.workingColorSpace),Ot=S.colorSpace===rs?null:He.getPrimaries(S.colorSpace),Ut=S.colorSpace===rs||ie===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let me=S.isCompressedTexture||S.image[0].isCompressedTexture,Pt=S.image[0]&&S.image[0].isDataTexture,Yt=[];for(let At=0;At<6;At++)!me&&!Pt?Yt[At]=x(S.image[At],!0,s.maxCubemapSize):Yt[At]=Pt?S.image[At].image:S.image[At],Yt[At]=De(S,Yt[At]);let ce=Yt[0],de=r.convert(S.format,S.colorSpace),Kt=r.convert(S.type),Re=M(S.internalFormat,de,Kt,S.colorSpace),xe=S.isVideoTexture!==!0,ze=St.__version===void 0||gt===!0,V=Ct.dataReady,kt=L(S,ce);Wt(i.TEXTURE_CUBE_MAP,S);let mt;if(me){xe&&ze&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Re,ce.width,ce.height);for(let At=0;At<6;At++){mt=Yt[At].mipmaps;for(let O=0;O<mt.length;O++){let bt=mt[O];S.format!==Zn?de!==null?xe?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,0,0,bt.width,bt.height,de,bt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,Re,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,0,0,bt.width,bt.height,de,Kt,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,Re,bt.width,bt.height,0,de,Kt,bt.data)}}}else{if(mt=S.mipmaps,xe&&ze){mt.length>0&&kt++;let At=le(Yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Re,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){xe?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Yt[At].width,Yt[At].height,de,Kt,Yt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Re,Yt[At].width,Yt[At].height,0,de,Kt,Yt[At].data);for(let O=0;O<mt.length;O++){let Lt=mt[O].image[At].image;xe?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,0,0,Lt.width,Lt.height,de,Kt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,Re,Lt.width,Lt.height,0,de,Kt,Lt.data)}}else{xe?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,de,Kt,Yt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Re,de,Kt,Yt[At]);for(let O=0;O<mt.length;O++){let bt=mt[O];xe?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,0,0,de,Kt,bt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,Re,de,Kt,bt.image[At])}}}f(S)&&u(i.TEXTURE_CUBE_MAP),St.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Xt(I,S,st,gt,Ct,St){let ie=r.convert(st.format,st.colorSpace),Ot=r.convert(st.type),Ut=M(st.internalFormat,ie,Ot,st.colorSpace),me=n.get(S),Pt=n.get(st);if(Pt.__renderTarget=S,!me.__hasExternalTextures){let Yt=Math.max(1,S.width>>St),ce=Math.max(1,S.height>>St);Ct===i.TEXTURE_3D||Ct===i.TEXTURE_2D_ARRAY?e.texImage3D(Ct,St,Ut,Yt,ce,S.depth,0,ie,Ot,null):e.texImage2D(Ct,St,Ut,Yt,ce,0,ie,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Ct,Pt.__webglTexture,0,Ee(S)):(Ct===i.TEXTURE_2D||Ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,Ct,Pt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(I,S,st){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let gt=S.depthTexture,Ct=gt&&gt.isDepthTexture?gt.type:null,St=y(S.stencilBuffer,Ct),ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=Ee(S);Te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,St,S.width,S.height):st?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,I)}else{let gt=S.textures;for(let Ct=0;Ct<gt.length;Ct++){let St=gt[Ct],ie=r.convert(St.format,St.colorSpace),Ot=r.convert(St.type),Ut=M(St.internalFormat,ie,Ot,St.colorSpace),me=Ee(S);st&&Te(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,Ut,S.width,S.height):Te(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=n.get(S.depthTexture);gt.__renderTarget=S,(!gt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let Ct=gt.__webglTexture,St=Ee(S);if(S.depthTexture.format===cr)Te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ct,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Ct,0);else if(S.depthTexture.format===gr)Te(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ct,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Ct,0);else throw new Error("Unknown depthTexture format")}function fe(I){let S=n.get(I),st=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let gt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),gt){let Ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,gt.removeEventListener("dispose",Ct)};gt.addEventListener("dispose",Ct),S.__depthDisposeCallback=Ct}S.__boundDepthTexture=gt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");ne(S.__webglFramebuffer,I)}else if(st){S.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[gt]),S.__webglDepthbuffer[gt]===void 0)S.__webglDepthbuffer[gt]=i.createRenderbuffer(),It(S.__webglDepthbuffer[gt],I,!1);else{let Ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,St)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,I,!1);else{let gt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function we(I,S,st){let gt=n.get(I);S!==void 0&&Xt(gt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),st!==void 0&&fe(I)}function Je(I){let S=I.texture,st=n.get(I),gt=n.get(S);I.addEventListener("dispose",N);let Ct=I.textures,St=I.isWebGLCubeRenderTarget===!0,ie=Ct.length>1;if(ie||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=S.version,o.memory.textures++),St){st.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(S.mipmaps&&S.mipmaps.length>0){st.__webglFramebuffer[Ot]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)st.__webglFramebuffer[Ot][Ut]=i.createFramebuffer()}else st.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){st.__webglFramebuffer=[];for(let Ot=0;Ot<S.mipmaps.length;Ot++)st.__webglFramebuffer[Ot]=i.createFramebuffer()}else st.__webglFramebuffer=i.createFramebuffer();if(ie)for(let Ot=0,Ut=Ct.length;Ot<Ut;Ot++){let me=n.get(Ct[Ot]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Te(I)===!1){st.__webglMultisampledFramebuffer=i.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Ot=0;Ot<Ct.length;Ot++){let Ut=Ct[Ot];st.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,st.__webglColorRenderbuffer[Ot]);let me=r.convert(Ut.format,Ut.colorSpace),Pt=r.convert(Ut.type),Yt=M(Ut.internalFormat,me,Pt,Ut.colorSpace,I.isXRRenderTarget===!0),ce=Ee(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,Yt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,st.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(st.__webglDepthRenderbuffer=i.createRenderbuffer(),It(st.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,S);for(let Ot=0;Ot<6;Ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)Xt(st.__webglFramebuffer[Ot][Ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ut);else Xt(st.__webglFramebuffer[Ot],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);f(S)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ie){for(let Ot=0,Ut=Ct.length;Ot<Ut;Ot++){let me=Ct[Ot],Pt=n.get(me);e.bindTexture(i.TEXTURE_2D,Pt.__webglTexture),Wt(i.TEXTURE_2D,me),Xt(st.__webglFramebuffer,I,me,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),f(me)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,gt.__webglTexture),Wt(Ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)Xt(st.__webglFramebuffer[Ut],I,S,i.COLOR_ATTACHMENT0,Ot,Ut);else Xt(st.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Ot,0);f(S)&&u(Ot),e.unbindTexture()}I.depthBuffer&&fe(I)}function be(I){let S=I.textures;for(let st=0,gt=S.length;st<gt;st++){let Ct=S[st];if(f(Ct)){let St=b(I),ie=n.get(Ct).__webglTexture;e.bindTexture(St,ie),u(St),e.unbindTexture()}}}let rn=[],H=[];function fn(I){if(I.samples>0){if(Te(I)===!1){let S=I.textures,st=I.width,gt=I.height,Ct=i.COLOR_BUFFER_BIT,St=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=n.get(I),Ot=S.length>1;if(Ot)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Ct|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Ct|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ut]);let me=n.get(S[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,st,gt,0,0,st,gt,Ct,i.NEAREST),l===!0&&(rn.length=0,H.length=0,rn.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rn.push(St),H.push(St),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Ut]);let me=n.get(S[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ee(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function De(I,S){let st=I.colorSpace,gt=I.format,Ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||st!==Mr&&st!==rs&&(He.getTransfer(st)===en?(gt!==Zn||Ct!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),S}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=nt,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=yt,this.setTextureCube=ht,this.rebindTextures=we,this.setupRenderTarget=Je,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=fn,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Te}function z_(i,t){function e(n,s=rs){let r,o=He.getTransfer(s);if(n===Yi)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.BYTE;if(n===ju)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===Us)return i.HALF_FLOAT;if(n===tf)return i.ALPHA;if(n===ef)return i.RGB;if(n===Zn)return i.RGBA;if(n===nf)return i.LUMINANCE;if(n===sf)return i.LUMINANCE_ALPHA;if(n===cr)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===rf)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===of)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===af||n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vc=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ai=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k_={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),u=this._getHandJoint(c,x);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},V_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Kn({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new vn(new Rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,_=null,x=new yc,f=e.getContextAttributes(),u=null,b=null,M=[],y=[],L=new Ne,P=null,N=new Gn;N.viewport=new Ge;let F=new Gn;F.viewport=new Ge;let w=[N,F],v=new vc,D=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let Dt=M[pt];return Dt===void 0&&(Dt=new Gr,M[pt]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(pt){let Dt=M[pt];return Dt===void 0&&(Dt=new Gr,M[pt]=Dt),Dt.getGripSpace()},this.getHand=function(pt){let Dt=M[pt];return Dt===void 0&&(Dt=new Gr,M[pt]=Dt),Dt.getHandSpace()};function q(pt){let Dt=y.indexOf(pt.inputSource);if(Dt===-1)return;let Xt=M[Dt];Xt!==void 0&&(Xt.update(pt.inputSource,pt.frame,c||o),Xt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function tt(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",Z);for(let pt=0;pt<M.length;pt++){let Dt=y[pt];Dt!==null&&(y[pt]=null,M[pt].disconnect(Dt))}D=null,nt=null,x.reset(),t.setRenderTarget(u),m=null,p=null,d=null,s=null,b=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){a=pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(pt){c=pt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",Z),f.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let Dt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Zi(m.framebufferWidth,m.framebufferHeight,{format:Zn,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let Dt=null,Xt=null,It=null;f.depth&&(It=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=f.stencil?gr:cr,Xt=f.stencil?mr:Ts);let ne={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(ne),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Zi(p.textureWidth,p.textureHeight,{format:Zn,type:Yi,depthTexture:new ra(p.textureWidth,p.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(pt){for(let Dt=0;Dt<pt.removed.length;Dt++){let Xt=pt.removed[Dt],It=y.indexOf(Xt);It>=0&&(y[It]=null,M[It].disconnect(Xt))}for(let Dt=0;Dt<pt.added.length;Dt++){let Xt=pt.added[Dt],It=y.indexOf(Xt);if(It===-1){for(let fe=0;fe<M.length;fe++)if(fe>=y.length){y.push(Xt),It=fe;break}else if(y[fe]===null){y[fe]=Xt,It=fe;break}if(It===-1)break}let ne=M[It];ne&&ne.connect(Xt)}}let W=new j,yt=new j;function ht(pt,Dt,Xt){W.setFromMatrixPosition(Dt.matrixWorld),yt.setFromMatrixPosition(Xt.matrixWorld);let It=W.distanceTo(yt),ne=Dt.projectionMatrix.elements,fe=Xt.projectionMatrix.elements,we=ne[14]/(ne[10]-1),Je=ne[14]/(ne[10]+1),be=(ne[9]+1)/ne[5],rn=(ne[9]-1)/ne[5],H=(ne[8]-1)/ne[0],fn=(fe[8]+1)/fe[0],Ee=we*H,Te=we*fn,ue=It/(-H+fn),De=ue*-H;if(Dt.matrixWorld.decompose(pt.position,pt.quaternion,pt.scale),pt.translateX(De),pt.translateZ(ue),pt.matrixWorld.compose(pt.position,pt.quaternion,pt.scale),pt.matrixWorldInverse.copy(pt.matrixWorld).invert(),ne[10]===-1)pt.projectionMatrix.copy(Dt.projectionMatrix),pt.projectionMatrixInverse.copy(Dt.projectionMatrixInverse);else{let le=we+ue,I=Je+ue,S=Ee-De,st=Te+(It-De),gt=be*Je/I*le,Ct=rn*Je/I*le;pt.projectionMatrix.makePerspective(S,st,gt,Ct,le,I),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert()}}function z(pt,Dt){Dt===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(Dt.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let Dt=pt.near,Xt=pt.far;x.texture!==null&&(x.depthNear>0&&(Dt=x.depthNear),x.depthFar>0&&(Xt=x.depthFar)),v.near=F.near=N.near=Dt,v.far=F.far=N.far=Xt,(D!==v.near||nt!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,nt=v.far),N.layers.mask=pt.layers.mask|2,F.layers.mask=pt.layers.mask|4,v.layers.mask=N.layers.mask|F.layers.mask;let It=pt.parent,ne=v.cameras;z(v,It);for(let fe=0;fe<ne.length;fe++)z(ne[fe],It);ne.length===2?ht(v,N,F):v.projectionMatrix.copy(N.projectionMatrix),et(pt,v,It)};function et(pt,Dt,Xt){Xt===null?pt.matrix.copy(Dt.matrixWorld):(pt.matrix.copy(Xt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(Dt.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(Dt.projectionMatrix),pt.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=Yr*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(pt){l=pt,p!==null&&(p.fixedFoveation=pt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=pt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let wt=null;function Wt(pt,Dt){if(h=Dt.getViewerPose(c||o),_=Dt,h!==null){let Xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let It=!1;Xt.length!==v.cameras.length&&(v.cameras.length=0,It=!0);for(let fe=0;fe<Xt.length;fe++){let we=Xt[fe],Je=null;if(m!==null)Je=m.getViewport(we);else{let rn=d.getViewSubImage(p,we);Je=rn.viewport,fe===0&&(t.setRenderTargetTextures(b,rn.colorTexture,p.ignoreDepthValues?void 0:rn.depthStencilTexture),t.setRenderTarget(b))}let be=w[fe];be===void 0&&(be=new Gn,be.layers.enable(fe),be.viewport=new Ge,w[fe]=be),be.matrix.fromArray(we.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(we.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Je.x,Je.y,Je.width,Je.height),fe===0&&(v.matrix.copy(be.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),It===!0&&v.cameras.push(be)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")){let fe=d.getDepthInformation(Xt[0]);fe&&fe.isValid&&fe.texture&&x.init(t,fe,s.renderState)}}for(let Xt=0;Xt<M.length;Xt++){let It=y[Xt],ne=M[Xt];It!==null&&ne!==void 0&&ne.update(It,Dt,c||o)}wt&&wt(pt,Dt),Dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Dt}),_=null}let jt=new pf;jt.setAnimationLoop(Wt),this.setAnimationLoop=function(pt){wt=pt},this.dispose=function(){}}},Ms=new Ci,G_=new Pe;function W_(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,df(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,b,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(f,u):u.isMeshToonMaterial?(r(f,u),d(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u)):u.isMeshStandardMaterial?(r(f,u),p(f,u),u.isMeshPhysicalMaterial&&m(f,u,y)):u.isMeshMatcapMaterial?(r(f,u),_(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),x(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&a(f,u)):u.isPointsMaterial?l(f,u,b,M):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===Jn&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===Jn&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let b=t.get(u),M=b.envMap,y=b.envMapRotation;M&&(f.envMap.value=M,Ms.copy(y),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),f.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Ms)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function a(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,b,M){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*b,f.scale.value=M*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function d(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,b){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jn&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,u){u.matcap&&(f.matcap.value=u.matcap)}function x(f,u){let b=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(_(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",f));let L=M.program;n.updateUBOMapping(b,L);let P=t.render.frame;r[b.id]!==P&&(p(b),r[b.id]=P)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),L=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let M=s[b.id],y=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,N=y.length;P<N;P++){let F=Array.isArray(y[P])?y[P]:[y[P]];for(let w=0,v=F.length;w<v;w++){let D=F[w];if(m(D,P,w,L)===!0){let nt=D.__offset,q=Array.isArray(D.value)?D.value:[D.value],tt=0;for(let Z=0;Z<q.length;Z++){let W=q[Z],yt=x(W);typeof W=="number"||typeof W=="boolean"?(D.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,nt+tt,D.__data)):W.isMatrix3?(D.__data[0]=W.elements[0],D.__data[1]=W.elements[1],D.__data[2]=W.elements[2],D.__data[3]=0,D.__data[4]=W.elements[3],D.__data[5]=W.elements[4],D.__data[6]=W.elements[5],D.__data[7]=0,D.__data[8]=W.elements[6],D.__data[9]=W.elements[7],D.__data[10]=W.elements[8],D.__data[11]=0):(W.toArray(D.__data,tt),tt+=yt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,nt,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,M,y,L){let P=b.value,N=M+"_"+y;if(L[N]===void 0)return typeof P=="number"||typeof P=="boolean"?L[N]=P:L[N]=P.clone(),!0;{let F=L[N];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return L[N]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function _(b){let M=b.uniforms,y=0,L=16;for(let N=0,F=M.length;N<F;N++){let w=Array.isArray(M[N])?M[N]:[M[N]];for(let v=0,D=w.length;v<D;v++){let nt=w[v],q=Array.isArray(nt.value)?nt.value:[nt.value];for(let tt=0,Z=q.length;tt<Z;tt++){let W=q[tt],yt=x(W),ht=y%L,z=ht%yt.boundary,et=ht+z;y+=z,et!==0&&L-et<yt.storage&&(y+=L-et),nt.__data=new Float32Array(yt.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=y,y+=yt.storage}}}let P=y%L;return P>0&&(y+=L-P),b.__size=y,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function f(b){let M=b.target;M.removeEventListener("dispose",f);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var oa=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),x=new Int32Array(4),f=null,u=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=as,this.toneMappingExposure=1;let y=this,L=!1,P=0,N=0,F=null,w=-1,v=null,D=new Ge,nt=new Ge,q=null,tt=new Me(0),Z=0,W=e.width,yt=e.height,ht=1,z=null,et=null,wt=new Ge(0,0,W,yt),Wt=new Ge(0,0,W,yt),jt=!1,pt=new $r,Dt=!1,Xt=!1,It=new Pe,ne=new Pe,fe=new j,we=new Ge,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function rn(){return F===null?ht:1}let H=n;function fn(T,X){return e.getContext(T,X)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",bt,!1),H===null){let X="webgl2";if(H=fn(X,T),H===null)throw fn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ee,Te,ue,De,le,I,S,st,gt,Ct,St,ie,Ot,Ut,me,Pt,Yt,ce,de,Kt,Re,xe,ze,V;function kt(){Ee=new a1(H),Ee.init(),xe=new z_(H,Ee),Te=new e1(H,Ee,t,xe),ue=new F_(H,Ee),Te.reverseDepthBuffer&&p&&ue.buffers.depth.setReversed(!0),De=new h1(H),le=new b_,I=new B_(H,Ee,ue,le,Te,xe,De),S=new i1(y),st=new o1(y),gt=new _m(H),ze=new Qg(H,gt),Ct=new l1(H,gt,De,ze),St=new f1(H,Ct,gt,De),de=new u1(H,Te,I),Pt=new n1(le),ie=new S_(y,S,st,Ee,Te,ze,Pt),Ot=new W_(y,le),Ut=new A_,me=new P_(Ee),ce=new jg(y,S,st,ue,St,m,l),Yt=new U_(y,St,Te),V=new X_(H,De,Te,ue),Kt=new t1(H,Ee,De),Re=new c1(H,Ee,De),De.programs=ie.programs,y.capabilities=Te,y.extensions=Ee,y.properties=le,y.renderLists=Ut,y.shadowMap=Yt,y.state=ue,y.info=De}kt();let mt=new Mc(y,H);this.xr=mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let T=Ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T!==void 0&&(ht=T,this.setSize(W,yt,!1))},this.getSize=function(T){return T.set(W,yt)},this.setSize=function(T,X,lt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=T,yt=X,e.width=Math.floor(T*ht),e.height=Math.floor(X*ht),lt===!0&&(e.style.width=T+"px",e.style.height=X+"px"),this.setViewport(0,0,T,X)},this.getDrawingBufferSize=function(T){return T.set(W*ht,yt*ht).floor()},this.setDrawingBufferSize=function(T,X,lt){W=T,yt=X,ht=lt,e.width=Math.floor(T*lt),e.height=Math.floor(X*lt),this.setViewport(0,0,T,X)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(wt)},this.setViewport=function(T,X,lt,ct){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,X,lt,ct),ue.viewport(D.copy(wt).multiplyScalar(ht).round())},this.getScissor=function(T){return T.copy(Wt)},this.setScissor=function(T,X,lt,ct){T.isVector4?Wt.set(T.x,T.y,T.z,T.w):Wt.set(T,X,lt,ct),ue.scissor(nt.copy(Wt).multiplyScalar(ht).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(T){ue.setScissorTest(jt=T)},this.setOpaqueSort=function(T){z=T},this.setTransparentSort=function(T){et=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(T=!0,X=!0,lt=!0){let ct=0;if(T){let Y=!1;if(F!==null){let Nt=F.texture.format;Y=Nt===Hc||Nt===Vc||Nt===kc}if(Y){let Nt=F.texture.type,qt=Nt===Yi||Nt===Ts||Nt===qr||Nt===mr||Nt===Bc||Nt===zc,se=ce.getClearColor(),re=ce.getClearAlpha(),pe=se.r,Se=se.g,oe=se.b;qt?(_[0]=pe,_[1]=Se,_[2]=oe,_[3]=re,H.clearBufferuiv(H.COLOR,0,_)):(x[0]=pe,x[1]=Se,x[2]=oe,x[3]=re,H.clearBufferiv(H.COLOR,0,x))}else ct|=H.COLOR_BUFFER_BIT}X&&(ct|=H.DEPTH_BUFFER_BIT),lt&&(ct|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),Ut.dispose(),me.dispose(),le.dispose(),S.dispose(),st.dispose(),St.dispose(),ze.dispose(),V.dispose(),ie.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",xn),mt.removeEventListener("sessionend",dn),Ye.stop()};function At(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=De.autoReset,X=Yt.enabled,lt=Yt.autoUpdate,ct=Yt.needsUpdate,Y=Yt.type;kt(),De.autoReset=T,Yt.enabled=X,Yt.autoUpdate=lt,Yt.needsUpdate=ct,Yt.type=Y}function bt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){let X=T.target;X.removeEventListener("dispose",Lt),he(X)}function he(T){Ue(T),le.remove(T)}function Ue(T){let X=le.get(T).programs;X!==void 0&&(X.forEach(function(lt){ie.releaseProgram(lt)}),T.isShaderMaterial&&ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,X,lt,ct,Y,Nt){X===null&&(X=Je);let qt=Y.isMesh&&Y.matrixWorld.determinant()<0,se=co(T,X,lt,ct,Y);ue.setMaterial(ct,qt);let re=lt.index,pe=1;if(ct.wireframe===!0){if(re=Ct.getWireframeAttribute(lt),re===void 0)return;pe=2}let Se=lt.drawRange,oe=lt.attributes.position,Oe=Se.start*pe,$e=(Se.start+Se.count)*pe;Nt!==null&&(Oe=Math.max(Oe,Nt.start*pe),$e=Math.min($e,(Nt.start+Nt.count)*pe)),re!==null?(Oe=Math.max(Oe,0),$e=Math.min($e,re.count)):oe!=null&&(Oe=Math.max(Oe,0),$e=Math.min($e,oe.count));let nn=$e-Oe;if(nn<0||nn===1/0)return;ze.setup(Y,ct,se,lt,re);let Fn,ke=Kt;if(re!==null&&(Fn=gt.get(re),ke=Re,ke.setIndex(Fn)),Y.isMesh)ct.wireframe===!0?(ue.setLineWidth(ct.wireframeLinewidth*rn()),ke.setMode(H.LINES)):ke.setMode(H.TRIANGLES);else if(Y.isLine){let $t=ct.linewidth;$t===void 0&&($t=1),ue.setLineWidth($t*rn()),Y.isLineSegments?ke.setMode(H.LINES):Y.isLineLoop?ke.setMode(H.LINE_LOOP):ke.setMode(H.LINE_STRIP)}else Y.isPoints?ke.setMode(H.POINTS):Y.isSprite&&ke.setMode(H.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)ke.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))ke.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let $t=Y._multiDrawStarts,Ie=Y._multiDrawCounts,We=Y._multiDrawCount,jn=re?gt.get(re).bytesPerElement:1,ji=le.get(ct).currentProgram.getUniforms();for(let Xn=0;Xn<We;Xn++)ji.setValue(H,"_gl_DrawID",Xn),ke.render($t[Xn]/jn,Ie[Xn])}else if(Y.isInstancedMesh)ke.renderInstances(Oe,nn,Y.count);else if(lt.isInstancedBufferGeometry){let $t=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Ie=Math.min(lt.instanceCount,$t);ke.renderInstances(Oe,nn,Ie)}else ke.render(Oe,nn)};function Jt(T,X,lt){T.transparent===!0&&T.side===_i&&T.forceSinglePass===!1?(T.side=Jn,T.needsUpdate=!0,pn(T,X,lt),T.side=Ti,T.needsUpdate=!0,pn(T,X,lt),T.side=_i):pn(T,X,lt)}this.compile=function(T,X,lt=null){lt===null&&(lt=T),u=me.get(lt),u.init(X),M.push(u),lt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),T!==lt&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(u.pushLight(Y),Y.castShadow&&u.pushShadow(Y))}),u.setupLights();let ct=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Nt=Y.material;if(Nt)if(Array.isArray(Nt))for(let qt=0;qt<Nt.length;qt++){let se=Nt[qt];Jt(se,lt,Y),ct.add(se)}else Jt(Nt,lt,Y),ct.add(Nt)}),M.pop(),u=null,ct},this.compileAsync=function(T,X,lt=null){let ct=this.compile(T,X,lt);return new Promise(Y=>{function Nt(){if(ct.forEach(function(qt){le.get(qt).currentProgram.isReady()&&ct.delete(qt)}),ct.size===0){Y(T);return}setTimeout(Nt,10)}Ee.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Qe=null;function on(T){Qe&&Qe(T)}function xn(){Ye.stop()}function dn(){Ye.start()}let Ye=new pf;Ye.setAnimationLoop(on),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(T){Qe=T,mt.setAnimationLoop(T),T===null?Ye.stop():Ye.start()},mt.addEventListener("sessionstart",xn),mt.addEventListener("sessionend",dn),this.render=function(T,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(X),X=mt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,X,F),u=me.get(T,M.length),u.init(X),M.push(u),ne.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),pt.setFromProjectionMatrix(ne),Xt=this.localClippingEnabled,Dt=Pt.init(this.clippingPlanes,Xt),f=Ut.get(T,b.length),f.init(),b.push(f),mt.enabled===!0&&mt.isPresenting===!0){let Nt=y.xr.getDepthSensingMesh();Nt!==null&&An(Nt,X,-1/0,y.sortObjects)}An(T,X,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(z,et),be=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,be&&ce.addToRenderList(f,T),this.info.render.frame++,Dt===!0&&Pt.beginShadows();let lt=u.state.shadowsArray;Yt.render(lt,T,X),Dt===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=f.opaque,Y=f.transmissive;if(u.setupLights(),X.isArrayCamera){let Nt=X.cameras;if(Y.length>0)for(let qt=0,se=Nt.length;qt<se;qt++){let re=Nt[qt];En(ct,Y,T,re)}be&&ce.render(T);for(let qt=0,se=Nt.length;qt<se;qt++){let re=Nt[qt];Si(f,T,re,re.viewport)}}else Y.length>0&&En(ct,Y,T,X),be&&ce.render(T),Si(f,T,X);F!==null&&(I.updateMultisampleRenderTarget(F),I.updateRenderTargetMipmap(F)),T.isScene===!0&&T.onAfterRender(y,T,X),ze.resetDefaultState(),w=-1,v=null,M.pop(),M.length>0?(u=M[M.length-1],Dt===!0&&Pt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function An(T,X,lt,ct){if(T.visible===!1)return;if(T.layers.test(X.layers)){if(T.isGroup)lt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(X);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||pt.intersectsSprite(T)){ct&&we.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);let qt=St.update(T),se=T.material;se.visible&&f.push(T,qt,se,lt,we.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||pt.intersectsObject(T))){let qt=St.update(T),se=T.material;if(ct&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),we.copy(T.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),we.copy(qt.boundingSphere.center)),we.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(se)){let re=qt.groups;for(let pe=0,Se=re.length;pe<Se;pe++){let oe=re[pe],Oe=se[oe.materialIndex];Oe&&Oe.visible&&f.push(T,qt,Oe,lt,we.z,oe)}}else se.visible&&f.push(T,qt,se,lt,we.z,null)}}let Nt=T.children;for(let qt=0,se=Nt.length;qt<se;qt++)An(Nt[qt],X,lt,ct)}function Si(T,X,lt,ct){let Y=T.opaque,Nt=T.transmissive,qt=T.transparent;u.setupLightsView(lt),Dt===!0&&Pt.setGlobalState(y.clippingPlanes,lt),ct&&ue.viewport(D.copy(ct)),Y.length>0&&Nn(Y,X,lt),Nt.length>0&&Nn(Nt,X,lt),qt.length>0&&Nn(qt,X,lt),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function En(T,X,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ct.id]===void 0&&(u.state.transmissionRenderTarget[ct.id]=new Zi(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?Us:Yi,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));let Nt=u.state.transmissionRenderTarget[ct.id],qt=ct.viewport||D;Nt.setSize(qt.z,qt.w);let se=y.getRenderTarget();y.setRenderTarget(Nt),y.getClearColor(tt),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),be&&ce.render(lt);let re=y.toneMapping;y.toneMapping=as;let pe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),u.setupLightsView(ct),Dt===!0&&Pt.setGlobalState(y.clippingPlanes,ct),Nn(T,lt,ct),I.updateMultisampleRenderTarget(Nt),I.updateRenderTargetMipmap(Nt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let oe=0,Oe=X.length;oe<Oe;oe++){let $e=X[oe],nn=$e.object,Fn=$e.geometry,ke=$e.material,$t=$e.group;if(ke.side===_i&&nn.layers.test(ct.layers)){let Ie=ke.side;ke.side=Jn,ke.needsUpdate=!0,Tn(nn,lt,ct,Fn,ke,$t),ke.side=Ie,ke.needsUpdate=!0,Se=!0}}Se===!0&&(I.updateMultisampleRenderTarget(Nt),I.updateRenderTargetMipmap(Nt))}y.setRenderTarget(se),y.setClearColor(tt,Z),pe!==void 0&&(ct.viewport=pe),y.toneMapping=re}function Nn(T,X,lt){let ct=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Nt=T.length;Y<Nt;Y++){let qt=T[Y],se=qt.object,re=qt.geometry,pe=ct===null?qt.material:ct,Se=qt.group;se.layers.test(lt.layers)&&Tn(se,X,lt,re,pe,Se)}}function Tn(T,X,lt,ct,Y,Nt){T.onBeforeRender(y,X,lt,ct,Y,Nt),T.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(y,X,lt,ct,T,Nt),Y.transparent===!0&&Y.side===_i&&Y.forceSinglePass===!1?(Y.side=Jn,Y.needsUpdate=!0,y.renderBufferDirect(lt,X,ct,Y,T,Nt),Y.side=Ti,Y.needsUpdate=!0,y.renderBufferDirect(lt,X,ct,Y,T,Nt),Y.side=_i):y.renderBufferDirect(lt,X,ct,Y,T,Nt),T.onAfterRender(y,X,lt,ct,Y,Nt)}function pn(T,X,lt){X.isScene!==!0&&(X=Je);let ct=le.get(T),Y=u.state.lights,Nt=u.state.shadowsArray,qt=Y.state.version,se=ie.getParameters(T,Y.state,Nt,X,lt),re=ie.getProgramCacheKey(se),pe=ct.programs;ct.environment=T.isMeshStandardMaterial?X.environment:null,ct.fog=X.fog,ct.envMap=(T.isMeshStandardMaterial?st:S).get(T.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&T.envMap===null?X.environmentRotation:T.envMapRotation,pe===void 0&&(T.addEventListener("dispose",Lt),pe=new Map,ct.programs=pe);let Se=pe.get(re);if(Se!==void 0){if(ct.currentProgram===Se&&ct.lightsStateVersion===qt)return Fi(T,se),Se}else se.uniforms=ie.getUniforms(T),T.onBeforeCompile(se,y),Se=ie.acquireProgram(se,re),pe.set(re,Se),ct.uniforms=se.uniforms;let oe=ct.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(oe.clippingPlanes=Pt.uniform),Fi(T,se),ct.needsLights=Pr(T),ct.lightsStateVersion=qt,ct.needsLights&&(oe.ambientLightColor.value=Y.state.ambient,oe.lightProbe.value=Y.state.probe,oe.directionalLights.value=Y.state.directional,oe.directionalLightShadows.value=Y.state.directionalShadow,oe.spotLights.value=Y.state.spot,oe.spotLightShadows.value=Y.state.spotShadow,oe.rectAreaLights.value=Y.state.rectArea,oe.ltc_1.value=Y.state.rectAreaLTC1,oe.ltc_2.value=Y.state.rectAreaLTC2,oe.pointLights.value=Y.state.point,oe.pointLightShadows.value=Y.state.pointShadow,oe.hemisphereLights.value=Y.state.hemi,oe.directionalShadowMap.value=Y.state.directionalShadowMap,oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,oe.spotShadowMap.value=Y.state.spotShadowMap,oe.spotLightMatrix.value=Y.state.spotLightMatrix,oe.spotLightMap.value=Y.state.spotLightMap,oe.pointShadowMap.value=Y.state.pointShadowMap,oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),ct.currentProgram=Se,ct.uniformsList=null,Se}function kn(T){if(T.uniformsList===null){let X=T.currentProgram.getUniforms();T.uniformsList=ur.seqWithValue(X.seq,T.uniforms)}return T.uniformsList}function Fi(T,X){let lt=le.get(T);lt.outputColorSpace=X.outputColorSpace,lt.batching=X.batching,lt.batchingColor=X.batchingColor,lt.instancing=X.instancing,lt.instancingColor=X.instancingColor,lt.instancingMorph=X.instancingMorph,lt.skinning=X.skinning,lt.morphTargets=X.morphTargets,lt.morphNormals=X.morphNormals,lt.morphColors=X.morphColors,lt.morphTargetsCount=X.morphTargetsCount,lt.numClippingPlanes=X.numClippingPlanes,lt.numIntersection=X.numClipIntersection,lt.vertexAlphas=X.vertexAlphas,lt.vertexTangents=X.vertexTangents,lt.toneMapping=X.toneMapping}function co(T,X,lt,ct,Y){X.isScene!==!0&&(X=Je),I.resetTextureUnits();let Nt=X.fog,qt=ct.isMeshStandardMaterial?X.environment:null,se=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Mr,re=(ct.isMeshStandardMaterial?st:S).get(ct.envMap||qt),pe=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Se=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),oe=!!lt.morphAttributes.position,Oe=!!lt.morphAttributes.normal,$e=!!lt.morphAttributes.color,nn=as;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(nn=y.toneMapping);let Fn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ke=Fn!==void 0?Fn.length:0,$t=le.get(ct),Ie=u.state.lights;if(Dt===!0&&(Xt===!0||T!==v)){let qn=T===v&&ct.id===w;Pt.setState(ct,T,qn)}let We=!1;ct.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ie.state.version||$t.outputColorSpace!==se||Y.isBatchedMesh&&$t.batching===!1||!Y.isBatchedMesh&&$t.batching===!0||Y.isBatchedMesh&&$t.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&$t.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&$t.instancing===!1||!Y.isInstancedMesh&&$t.instancing===!0||Y.isSkinnedMesh&&$t.skinning===!1||!Y.isSkinnedMesh&&$t.skinning===!0||Y.isInstancedMesh&&$t.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&$t.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&$t.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&$t.instancingMorph===!1&&Y.morphTexture!==null||$t.envMap!==re||ct.fog===!0&&$t.fog!==Nt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==Pt.numPlanes||$t.numIntersection!==Pt.numIntersection)||$t.vertexAlphas!==pe||$t.vertexTangents!==Se||$t.morphTargets!==oe||$t.morphNormals!==Oe||$t.morphColors!==$e||$t.toneMapping!==nn||$t.morphTargetsCount!==ke)&&(We=!0):(We=!0,$t.__version=ct.version);let jn=$t.currentProgram;We===!0&&(jn=pn(ct,X,Y));let ji=!1,Xn=!1,Ws=!1,tn=jn.getUniforms(),ri=$t.uniforms;if(ue.useProgram(jn.program)&&(ji=!0,Xn=!0,Ws=!0),ct.id!==w&&(w=ct.id,Xn=!0),ji||v!==T){ue.buffers.depth.getReversed()?(It.copy(T.projectionMatrix),Jp(It),$p(It),tn.setValue(H,"projectionMatrix",It)):tn.setValue(H,"projectionMatrix",T.projectionMatrix),tn.setValue(H,"viewMatrix",T.matrixWorldInverse);let bi=tn.map.cameraPosition;bi!==void 0&&bi.setValue(H,fe.setFromMatrixPosition(T.matrixWorld)),Te.logarithmicDepthBuffer&&tn.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&tn.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Xn=!0,Ws=!0)}if(Y.isSkinnedMesh){tn.setOptional(H,Y,"bindMatrix"),tn.setOptional(H,Y,"bindMatrixInverse");let qn=Y.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),tn.setValue(H,"boneTexture",qn.boneTexture,I))}Y.isBatchedMesh&&(tn.setOptional(H,Y,"batchingTexture"),tn.setValue(H,"batchingTexture",Y._matricesTexture,I),tn.setOptional(H,Y,"batchingIdTexture"),tn.setValue(H,"batchingIdTexture",Y._indirectTexture,I),tn.setOptional(H,Y,"batchingColorTexture"),Y._colorsTexture!==null&&tn.setValue(H,"batchingColorTexture",Y._colorsTexture,I));let fs=lt.morphAttributes;if((fs.position!==void 0||fs.normal!==void 0||fs.color!==void 0)&&de.update(Y,lt,jn),(Xn||$t.receiveShadow!==Y.receiveShadow)&&($t.receiveShadow=Y.receiveShadow,tn.setValue(H,"receiveShadow",Y.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ri.envMap.value=re,ri.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&X.environment!==null&&(ri.envMapIntensity.value=X.environmentIntensity),Xn&&(tn.setValue(H,"toneMappingExposure",y.toneMappingExposure),$t.needsLights&&ho(ri,Ws),Nt&&ct.fog===!0&&Ot.refreshFogUniforms(ri,Nt),Ot.refreshMaterialUniforms(ri,ct,ht,yt,u.state.transmissionRenderTarget[T.id]),ur.upload(H,kn($t),ri,I)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(ur.upload(H,kn($t),ri,I),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&tn.setValue(H,"center",Y.center),tn.setValue(H,"modelViewMatrix",Y.modelViewMatrix),tn.setValue(H,"normalMatrix",Y.normalMatrix),tn.setValue(H,"modelMatrix",Y.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let qn=ct.uniformsGroups;for(let bi=0,hi=qn.length;bi<hi;bi++){let Xs=qn[bi];V.update(Xs,jn),V.bind(Xs,jn)}}return jn}function ho(T,X){T.ambientLightColor.needsUpdate=X,T.lightProbe.needsUpdate=X,T.directionalLights.needsUpdate=X,T.directionalLightShadows.needsUpdate=X,T.pointLights.needsUpdate=X,T.pointLightShadows.needsUpdate=X,T.spotLights.needsUpdate=X,T.spotLightShadows.needsUpdate=X,T.rectAreaLights.needsUpdate=X,T.hemisphereLights.needsUpdate=X}function Pr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,X,lt){le.get(T.texture).__webglTexture=X,le.get(T.depthTexture).__webglTexture=lt;let ct=le.get(T);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||Ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,X){let lt=le.get(T);lt.__webglFramebuffer=X,lt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(T,X=0,lt=0){F=T,P=X,N=lt;let ct=!0,Y=null,Nt=!1,qt=!1;if(T){let re=le.get(T);if(re.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(H.FRAMEBUFFER,null),ct=!1;else if(re.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(re.__hasExternalTextures)I.rebindTextures(T,le.get(T.texture).__webglTexture,le.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let oe=T.depthTexture;if(re.__boundDepthTexture!==oe){if(oe!==null&&le.has(oe)&&(T.width!==oe.image.width||T.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let pe=T.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(qt=!0);let Se=le.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Se[X])?Y=Se[X][lt]:Y=Se[X],Nt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?Y=le.get(T).__webglMultisampledFramebuffer:Array.isArray(Se)?Y=Se[lt]:Y=Se,D.copy(T.viewport),nt.copy(T.scissor),q=T.scissorTest}else D.copy(wt).multiplyScalar(ht).floor(),nt.copy(Wt).multiplyScalar(ht).floor(),q=jt;if(ue.bindFramebuffer(H.FRAMEBUFFER,Y)&&ct&&ue.drawBuffers(T,Y),ue.viewport(D),ue.scissor(nt),ue.setScissorTest(q),Nt){let re=le.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+X,re.__webglTexture,lt)}else if(qt){let re=le.get(T.texture),pe=X||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,re.__webglTexture,lt||0,pe)}w=-1},this.readRenderTargetPixels=function(T,X,lt,ct,Y,Nt,qt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qt!==void 0&&(se=se[qt]),se){ue.bindFramebuffer(H.FRAMEBUFFER,se);try{let re=T.texture,pe=re.format,Se=re.type;if(!Te.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=T.width-ct&&lt>=0&&lt<=T.height-Y&&H.readPixels(X,lt,ct,Y,xe.convert(pe),xe.convert(Se),Nt)}finally{let re=F!==null?le.get(F).__webglFramebuffer:null;ue.bindFramebuffer(H.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(T,X,lt,ct,Y,Nt,qt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=le.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qt!==void 0&&(se=se[qt]),se){let re=T.texture,pe=re.format,Se=re.type;if(!Te.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=T.width-ct&&lt>=0&&lt<=T.height-Y){ue.bindFramebuffer(H.FRAMEBUFFER,se);let oe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,oe),H.bufferData(H.PIXEL_PACK_BUFFER,Nt.byteLength,H.STREAM_READ),H.readPixels(X,lt,ct,Y,xe.convert(pe),xe.convert(Se),0);let Oe=F!==null?le.get(F).__webglFramebuffer:null;ue.bindFramebuffer(H.FRAMEBUFFER,Oe);let $e=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Zp(H,$e,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,oe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Nt),H.deleteBuffer(oe),H.deleteSync($e),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,X=null,lt=0){T.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1]);let ct=Math.pow(2,-lt),Y=Math.floor(T.image.width*ct),Nt=Math.floor(T.image.height*ct),qt=X!==null?X.x:0,se=X!==null?X.y:0;I.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,lt,0,0,qt,se,Y,Nt),ue.unbindTexture()},this.copyTextureToTexture=function(T,X,lt=null,ct=null,Y=0){T.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,T=arguments[1],X=arguments[2],Y=arguments[3]||0,lt=null);let Nt,qt,se,re,pe,Se,oe,Oe,$e,nn=T.isCompressedTexture?T.mipmaps[Y]:T.image;lt!==null?(Nt=lt.max.x-lt.min.x,qt=lt.max.y-lt.min.y,se=lt.isBox3?lt.max.z-lt.min.z:1,re=lt.min.x,pe=lt.min.y,Se=lt.isBox3?lt.min.z:0):(Nt=nn.width,qt=nn.height,se=nn.depth||1,re=0,pe=0,Se=0),ct!==null?(oe=ct.x,Oe=ct.y,$e=ct.z):(oe=0,Oe=0,$e=0);let Fn=xe.convert(X.format),ke=xe.convert(X.type),$t;X.isData3DTexture?(I.setTexture3D(X,0),$t=H.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),$t=H.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),$t=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,X.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,X.unpackAlignment);let Ie=H.getParameter(H.UNPACK_ROW_LENGTH),We=H.getParameter(H.UNPACK_IMAGE_HEIGHT),jn=H.getParameter(H.UNPACK_SKIP_PIXELS),ji=H.getParameter(H.UNPACK_SKIP_ROWS),Xn=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,nn.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,nn.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,re),H.pixelStorei(H.UNPACK_SKIP_ROWS,pe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Se);let Ws=T.isDataArrayTexture||T.isData3DTexture,tn=X.isDataArrayTexture||X.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ri=le.get(T),fs=le.get(X),qn=le.get(ri.__renderTarget),bi=le.get(fs.__renderTarget);ue.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let hi=0;hi<se;hi++)Ws&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(T).__webglTexture,Y,Se+hi),T.isDepthTexture?(tn&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.get(X).__webglTexture,Y,$e+hi),H.blitFramebuffer(re,pe,Nt,qt,oe,Oe,Nt,qt,H.DEPTH_BUFFER_BIT,H.NEAREST)):tn?H.copyTexSubImage3D($t,Y,oe,Oe,$e+hi,re,pe,Nt,qt):H.copyTexSubImage2D($t,Y,oe,Oe,$e+hi,re,pe,Nt,qt);ue.bindFramebuffer(H.READ_FRAMEBUFFER,null),ue.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else tn?T.isDataTexture||T.isData3DTexture?H.texSubImage3D($t,Y,oe,Oe,$e,Nt,qt,se,Fn,ke,nn.data):X.isCompressedArrayTexture?H.compressedTexSubImage3D($t,Y,oe,Oe,$e,Nt,qt,se,Fn,nn.data):H.texSubImage3D($t,Y,oe,Oe,$e,Nt,qt,se,Fn,ke,nn):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Y,oe,Oe,Nt,qt,Fn,ke,nn.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Y,oe,Oe,nn.width,nn.height,Fn,nn.data):H.texSubImage2D(H.TEXTURE_2D,Y,oe,Oe,Nt,qt,Fn,ke,nn);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ie),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,We),H.pixelStorei(H.UNPACK_SKIP_PIXELS,jn),H.pixelStorei(H.UNPACK_SKIP_ROWS,ji),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Xn),Y===0&&X.generateMipmaps&&H.generateMipmap($t),ue.unbindTexture()},this.copyTextureToTexture3D=function(T,X,lt=null,ct=null,Y=0){return T.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,T=arguments[2],X=arguments[3],Y=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,X,lt,ct,Y)},this.initRenderTarget=function(T){le.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){P=0,N=0,F=null,ue.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=He._getDrawingBufferColorSpace(t),e.unpackColorSpace=He._getUnpackColorSpace()}};var aa=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new j,Ri=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fu=new j,Ou=new Ge,Bu=new Ge,q_=new j,zu=new Pe,Oo=new j,xl=new li,ku=new Pe,vl=new Zr,xr=class extends vn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Pe,this.bindMatrixInverse=new Pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oo),this.boundingSphere.expandByPoint(Oo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(s),t.ray.intersectsSphere(xl)!==!1&&(ku.copy(s).invert(),vl.copy(t.ray).applyMatrix4(ku),!(this.boundingBox!==null&&vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ge,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ou.fromBufferAttribute(s.attributes.skinIndex,t),Bu.fromBufferAttribute(s.attributes.skinWeight,t),Fu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Bu.getComponent(r);if(o!==0){let a=Ou.getComponent(r);zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(q_.copy(Fu).applyMatrix4(zu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Is=class extends $n{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ni,h=ni,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new Pe,Y_=new Pe,la=class i{constructor(t=[],e=[]){this.uuid=Ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Y_;Vu.multiplyMatrices(a,e[r]),Vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Is(e,t,t,Zn,wi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new Pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var jr=class extends Ji{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hu=new Pe,bc=new Zr,Bo=new li,zo=new j,ca=class extends Mn{constructor(t=new zn,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Hu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=p,x=m;_<x;_++){let f=c.getX(_);zo.fromBufferAttribute(d,f),Gu(zo,f,l,s,t,e,this)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=p,x=m;_<x;_++)zo.fromBufferAttribute(d,_),Gu(zo,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gu(i,t,e,n,s,r,o){let a=bc.distanceSqToPoint(i);if(a<e){let l=new j;bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends $n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ua=class i extends zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new j,p=new j,m=[],_=[],x=[],f=[];for(let u=0;u<=n;u++){let b=[],M=u/n,y=0;u===0&&o===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let P=L/e;d.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),_.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),f.push(P+y,1-M),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let M=h[u][b+1],y=h[u][b],L=h[u+1][b],P=h[u+1][b+1];(u!==0||o>0)&&m.push(M,y,P),(u!==n-1||l<Math.PI)&&m.push(y,L,P)}this.setIndex(m),this.setAttribute("position",new yn(_,3)),this.setAttribute("normal",new yn(x,3)),this.setAttribute("uv",new yn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fa=class i extends zn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new j,d=new j,p=new j;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let x=_/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let x=(s+1)*m+_-1,f=(s+1)*(m-1)+_-1,u=(s+1)*(m-1)+_,b=(s+1)*m+_;o.push(x,f,b),o.push(f,u,b)}this.setIndex(o),this.setAttribute("position",new yn(a,3)),this.setAttribute("normal",new yn(l,3)),this.setAttribute("uv",new yn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var da=class extends zn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new j,r=new j;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],p=d.start,m=d.count;for(let _=p,x=p+m;_<x;_+=3)for(let f=0;f<3;f++){let u=a.getX(_+f),b=a.getX(_+(f+1)%3);s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,b),Wu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Wu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new yn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Wu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var pa=class extends Ji{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Me(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Qr=class extends Ji{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ma=class extends Qr{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return In(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Z_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=t,a=2*e-n;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,l=2*n-e;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),x=_*_,f=x*_,u=-p*f+2*p*x-p*_,b=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*_+1,M=(-1-m)*f+(1.5+m)*x+.5*_,y=m*f-m*x;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+b*o[c+L]+M*o[l+L]+y*o[d+L];return r}},Ac=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},Ec=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case sc:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Z_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,m=d+n;for(let _=0;_!==n;++_){let x=e[d+_];if(x!==e[p+_]||x!==e[m+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=sc;var Ps=class extends vi{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Yo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends vi{};Tc.prototype.ValueTypeName="color";var Cc=class extends vi{};Cc.prototype.ValueTypeName="number";var Rc=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)cs.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends vi{InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends vi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Yo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends vi{};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},J_=new Pc,Lc=class{constructor(t){this.manager=t!==void 0?t:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends Mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yl=new Pe,Xu=new j,qu=new j,Dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uc=class extends Dc{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var va=class extends zn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xc="\\[\\]\\.:\\/",$_=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",K_="[^"+Xc.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",qc),Q_=/(WCOD+)?/.source.replace("WCOD",K_),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),nx=new RegExp("^"+j_+Q_+tx+ex+"$"),ix=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let s=n||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},cn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($_,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Nc;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var Ds=class extends Sc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Yu=new j,Vo=new j,ya=class{constructor(t=new j,e=new j){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Yu.subVectors(t,this.start),Vo.subVectors(this.end,this.start);let n=Vo.dot(Vo),r=Vo.dot(Yu)/n;return e&&(r=In(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{cos:eo,sin:Ns,atan2:sx,min:rx,max:yf}=Math,ox=2*Math.PI,ci=128,Yc=new Map,Mf=["tail","wispL","wispR"],Sf=["quillL","quillR"],bf=["fringeL","fringeR"];function wf(i,t){for(let e of Mf.slice(1))for(let n=0;n<=7;n++)i[e+n]=i["tail"+n].slice(),t[e+n]="tail"+n;for(let e of Sf)for(let n=0;n<=5;n++)i[e+n]=i["crest"+n].slice(),t[e+n]="crest"+n;for(let e of bf)i[e]=[.998,0,2.029],t[e]="poll"}var no=21,ax=no+12+2;function lx(i,t,e,n,s){let r=t/ci,o=e/15,a=Math.sqrt(o),l=Array.from({length:ci},(f,u)=>n(u/ci)),c=l.map((f,u)=>f.map((b,M)=>{let y=l[(u+ci-1)%ci][M],L=l[(u+1)%ci][M];return(2*b-y-L)/(r*r)})),h=2*ax,d=new Float64Array(ci*h),p=new Float64Array(h),m=new Float64Array(h),_=[];for(let f=0;f<3;f++)for(let u=0;u<7;u++){let b=u/6,M=f===0?0:f===1?-1:1,y=f*7+u,L=e*e*(.134-.028*b)*(1+.19*M*b),P=u<2?22-11*u:3.6-2*b,N=P*eo(s[u])+L,F=P*Ns(s[u])-9.81*(.18+.82*b),w=sx(F,N)+a*(u===0?.22:u===1?.21:0)-o*.177*Ns(b*5.96-.64);_.push({id:y,side:M,t:b,w:(37-18*b+o*4)*(1+.1*M),k:w,up:u!==0}),p[y*2]=w}function x(f,u,b,M){m[f]+=r*u*(u*(b-p[f])-2*M*m[f]),p[f]+=r*m[f]}for(let f=0;f<9;f++)for(let u=0;u<ci;u++){let b=c[u],M=ox*u/ci,y=u*h;for(let{id:L,side:P,t:N,w:F,k:w,up:v}of _){let D=L*2,nt=v?p[D-2]-_[L-1].k:0,q=-Ns(w)*-b[0]+eo(w)*b[2],tt=a*(.083+.021*P)*Ns(2*M-6.5*N+P*1.63),Z=(.014+.001*N)*q+tt+P*N*.076*o,W=-b[1]*.026+(.065+.03*P)*a*eo(M*2-1.6*N+P);x(D,F,w+(v?.9*nt+.32*Z:Z),.79),x(D+1,F*.8,(v?.71*p[D-1]+.44*W:W)+.012*P*N,.82)}for(let L=0;L<2;L++){let P=L?1:-1;for(let F=0;F<6;F++){let w=2*(no+L*6+F),v=3*(F+1),D=43+4*L+6*Ns(F*1.98),q=(.7-.22*L)*o**.62+.23*Math.tanh(b[v+2]*.048)+a*.146*Ns(3*M+F*1.64+L),tt=P*a*.126+a*.143*eo(2*M+F*1.31+L*2.13)-b[v+1]*.02;x(w,D,yf(-.08,rx(1.115,q)),.69),x(w+1,D*.83,tt,.78)}let N=2*(no+12+L);x(N,48,-yf(.004,.12*o+.004*b[23]+.032*a*eo(2*M+L)),.86),x(N+1,40,P*a*.06+.11*a*Ns(2*M-L)-.012*b[22],.71)}f===8&&d.set(p,y)}return f=>{let u=ci*f,b=Math.floor(u),M=b%ci*h,y=(b+1)%ci*h,L=u-b;return P=>d[M+P]+L*(d[y+P]-d[M+P])}}function Af(i,t,e,n,s){let{P:r,GAITS:o,rootAt:a,add:l,sub:c,mul:h,product:d,ry:p,rz:m,toward:_}=i,x=i.links,f=i.rest,u=t!=="Stand";u&&!Yc.has(t)&&Yc.set(t,lx(t,...o[t],M=>a(t,M),f));let b=u?Yc.get(t)(e):()=>0;for(let M=0;M<3;M++){let y=Mf[M];n[y+0]=n.tail0;for(let L=0;L<7;L++){let P=2*(M*7+L),N=y+L,F=u?b(P):f[L],w=b(P+1);s[N]=d(p(F),d(m(w),p(-f[L]))),n[y+(L+1)]=l(n[N],h(s[N],x[L]))}s[y+7]=s[y+6].slice();for(let L=1;L<7;L++){let P=y+(L-1),N=y+(L+1);s[y+L]=_(c(r[N],r[P]),c(n[N],n[P]))}}for(let M=0;M<2;M++){for(let P=0;P<6;P++){let N=2*(no+M*6+P),F=Sf[M]+P,w="crest"+P;n[F]=n[w],s[F]=d(s[w],d(m(b(N+1)),p(b(N))))}let y=bf[M],L=2*(no+12+M);n[y]=l(n.poll,h(s.poll,c(r[y],r.poll))),s[y]=d(s.poll,d(m(b(L+1)),p(b(L))))}}var{PI:jc,sin:ln,cos:Le,atan2:If,max:Ea,min:Pf,abs:cx,sqrt:hx,hypot:Ef,floor:Lf}=Math,Qc=2*jc,io=jc/180,hs=192,th=i=>i-Lf(i),Df=i=>Ea(0,Pf(1,i)),Tf=i=>(i=Df(i),i*i*(3-2*i)),br=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Ii=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],so=(i,t)=>[i[0]*t[0]+i[1]*t[1]+i[2]*t[2],i[3]*t[0]+i[4]*t[1]+i[5]*t[2],i[6]*t[0]+i[7]*t[1]+i[8]*t[2]];function $c(i,t){let e=new Array(9);for(let n=0;n<9;n+=3)for(let s=0;s<3;s++)e[n+s]=i[n]*t[s]+i[n+1]*t[s+3]+i[n+2]*t[s+6];return e}var ux=i=>[1,0,0,0,Le(i),-ln(i),0,ln(i),Le(i)],Uf=i=>[Le(i),0,ln(i),0,1,0,-ln(i),0,Le(i)],fx=i=>[Le(i),-ln(i),0,ln(i),Le(i),0,0,0,1];function Kc(i,t){let e=i[1]*t[2]-i[2]*t[1],n=i[2]*t[0]-i[0]*t[2],s=i[0]*t[1]-i[1]*t[0],r=Ef(...i)*Ef(...t)+i[0]*t[0]+i[1]*t[1]+i[2]*t[2],o=2/(e*e+n*n+s*s+r*r);return[1-o*(n*n+s*s),o*(e*n-s*r),o*(e*s+n*r),o*(e*n+s*r),1-o*(e*e+s*s),o*(n*s-e*r),o*(e*s-n*r),o*(n*s+e*r),1-o*(e*e+n*n)]}function dx(i){for(let t=0;t<4;t++){let[e,n,s,r,o,a,l,c,h]=i,d=[o*h-a*c,a*l-r*h,r*c-o*l,s*c-n*h,e*h-s*l,n*l-e*c,n*a-s*o,s*r-e*a,e*o-n*r],p=1/(e*d[0]+n*d[1]+s*d[2]);for(let m=0;m<9;m++)i[m]=(i[m]+d[m]*p)*.5}return i}var us={Walk:[1.08,1.55],Trot:[.72,3.5],Canter:[.61,6.4],Gallop:[.438,15]},px=Object.keys(us),eh=["FL","FR","HL","HR"],nh={Walk:{HR:0,HL:.5,FR:.25,FL:.75},Trot:{HR:0,HL:.5,FR:.5,FL:0},Canter:{HR:0,HL:.242,FR:.242,FL:.475},Gallop:{HR:0,HL:.21,FR:.355,FL:.552}},ih={Walk:[.633,.61],Trot:[.437,.42],Canter:[.31,.334],Gallop:[.191,.209]},$i={pelvis:[-.56,1.34],spine:[-.04,1.31],withers:[.36,1.52],neck:[.72,1.74],poll:[1.01,1.975],muzzle:[1.397,1.525]},Nf={shoulder:[.68,1.22],elbow:[.44,.962],knee:[.615,.582],fetlock:[.612,.182],coronet:[.664,.082],hoof:[.695,0]},Ff={hip:[-.602,1.335],stifle:[-.377,.922],hock:[-.762,.553],fetlock:[-.738,.18],coronet:[-.683,.08],hoof:[-.651,0]},Fe={},yi={},Aa={};function sh(i){for(let t=1;t<i.length;t++)yi[i[t]]=i[t-1],Aa[i[t-1]]=i[t]}for(let[i,[t,e]]of Object.entries($i))Fe[i]=[t,0,e];sh(Object.keys($i));for(let i of eh){let t=i[0]==="F",e=t?Nf:Ff,n=Object.keys(e).map(s=>i+"_"+s);for(let[s,[r,o]]of Object.entries(e))Fe[i+"_"+s]=[r,i[1]==="L"?.147:-.147,o];sh(n),yi[n[0]]=t?"withers":"pelvis"}var ro=Object.keys(Fe),rh=[[-.897,1.461],[-1.039,1.404],[-1.103,1.258],[-1.126,1.067],[-1.132,.874],[-1.139,.686],[-1.158,.511],[-1.206,.353]];rh.forEach(([i,t],e)=>Fe["tail"+e]=[i,0,t]);sh(rh.map((i,t)=>"tail"+t));yi.tail0="pelvis";var Zc=[1.651,1.666,1.691,1.722,1.75,1.782,1.813,1.845,1.875,1.9,1.925,1.95,1.971,1.991,2.018,2.048,2.06],Of=[.391,.511,.641,.761,.868,.95];Of.forEach((i,t)=>{let e=(i-.34)/.04,n=Lf(e);Fe["crest"+t]=[i,0,Zc[n]+(e-n)*(Zc[n+1]-Zc[n])-.02],yi["crest"+t]=t<3?"withers":"neck"});Fe.earL=[.991,.069,2.016];Fe.earR=[.991,-.069,2.016];yi.earL=yi.earR="poll";wf(Fe,yi);var mx=Object.keys(Fe);function Fs(i,t=null,e=null){let n=t==null,s=i.length-(n?1:0),r=i[0].length-1,o=i.map(b=>b[0]),a=o.slice(1).map((b,M)=>b-o[M]),l=i.map(b=>b.slice(1)),c=s-1,h=new Float64Array(s),d=new Float64Array(s),p=new Float64Array(s),m=n?a[c]:0;for(let b=0;b<s;b++){let M=2*((b?a[b-1]:m)+(a[b]||0));(!b||b===c)&&(M-=m),d[b]=b?a[b-1]*h[b-1]:0,h[b]=1/(M-(b?d[b]*a[b-1]:0))}function _(b){for(let M=1;M<s;M++)b[M]-=d[M]*b[M-1];b[c]*=h[c];for(let M=c-1;M>=0;M--)b[M]=(b[M]-a[M]*b[M+1])*h[M]}n&&(p[0]=1,p[c]=1,_(p));let x=m/(1+m*(p[0]+p[c])),f=Array.from({length:s},()=>new Float64Array(r)),u=new Float64Array(s);for(let b=0;b<r;b++){let M=n?(l[0][b]-l[c][b])/a[c]:t[b];for(let L=0;L<s;L++){let P=L===c&&!n?e[b]:(l[L+1][b]-l[L][b])/a[L];u[L]=P-M,M=P}_(u);let y=x*(u[0]+u[c]);for(let L=0;L<s;L++)f[L][b]=u[L]-y*p[L]}return n&&f.push(f[0]),function(b){let M=0,y=o.length-1;for(;y-M>1;){let q=M+y>>1;o[q]<=b?M=q:y=q}let L=M,P=M+1,N=a[L],F=(b-o[L])/N,w=1-F,v=(w*w-1)*w*N*N,D=(F*F-1)*F*N*N,nt=new Array(r);for(let q=0;q<r;q++)nt[q]=l[L][q]*w+l[P][q]*F+f[L][q]*v+f[P][q]*D;return nt}}var gx=Fs([[0,-28,37,33,27,0],[.28,-34,24,15,41,0],[.55,-44,13,-2,44,0],[.88,-54,0,-17,18,0],[1,-54,-4,-28,-9,-30],[1.15,-51,8,-53,-61,-76],[1.32,-43,39,-44,-63,-71],[1.51,-27,57,-4,-22,-45],[1.69,-19,53,25,7,-16],[1.84,-20,44,40,23,1],[1.95,-25,39,37,26,2],[2,-28,37,33,27,0]]),_x=Fs([[0,-19,39,34,31,0],[.23,-29,25,17,48,0],[.52,-42,7,-4,62,0],[.82,-53,-9,-21,24,0],[1,-54,-4,-39,-36,-46],[1.11,-54,16,-72,-85,-100],[1.24,-52,32,-79,-105,-121],[1.4,-42,56,-77,-112,-125],[1.52,-20,73,-36,-89,-105],[1.64,-12,78,11,-25,-44],[1.73,-5,74,53,34,-10],[1.83,-7,65,57,45,1],[1.92,-15,50,48,38,5],[2,-19,39,34,31,0]]),xx=Fs([[0,43,-20,30,35,0],[.29,35,-31,22,44,0],[.5,26,-42,8,47,0],[.88,12,-51,-10,21,0],[1,7,-53,-17,-4,-30],[1.16,12,-63,-13,-52,-79],[1.32,28,-65,7,-29,-71],[1.5,46,-53,25,1,-44],[1.69,54,-36,39,26,-19],[1.84,52,-24,39,36,0],[1.94,47,-21,35,34,2],[2,43,-20,30,35,0]]),vx=Fs([[0,55,-17,40,39,0],[.28,45,-34,30,56,0],[.54,29,-46,9,60,0],[.82,10,-54,-13,25,0],[1,-7,-58,-26,-16,-37],[1.12,-32,-65,-51,-55,-79],[1.24,-20,-76,-41,-66,-96],[1.43,18,-80,-8,-62,-110],[1.6,57,-59,35,3,-52],[1.74,69,-33,52,31,-20],[1.84,69,-19,55,45,0],[1.93,63,-14,48,43,6],[2,55,-17,40,39,0]]),yx=Fs([[0,.9],[.5,.05],[1,-.93],[1.25,-.9],[1.52,.04],[1.8,1],[2,.9]]);function Bf(i,t){let e=Qc*t,n,s,r,o,a,l,c,h;if(i==="Walk")n=-.023+.011*Le(2*e+.9),s=.031*Le(2*e-.53),r=-.085+.073*Le(2*e-.27),o=-.041+.059*Le(2*e-.32),a=.025-.05*Le(2*e-.75),l=.016*ln(e-.36),c=.032*Le(e-.5),h=.006*ln(2*e-.35);else if(i==="Trot")n=-.021-.041*Le(2*e-2.58),s=.014*Le(2*e-1.93),r=.05+.032*Le(2*e-2.3),o=.01+.018*Le(2*e-2),a=-.049-.032*Le(2*e-1.3),l=.006*ln(e-.33),c=.018*Le(e-.6),h=.007*ln(2*e-2.67);else{let x=i==="Gallop";n=(x?-.053:-.042)+(x?.044:.052)*Le(e+.47),s=(x?.105:.083)*Le(e-.68),r=(x?-.35:-.178)+(x?.092:.114)*Le(e+.515),o=(x?-.32:-.133)+(x?.078:.083)*Le(e+.065),a=(x?.24:.086)-.082*Le(e+.18),l=.0045*Le(e+.75),c=.016*Le(e-1.04),h=-.013*ln(e+.23)}let d=Le(s),p=ln(s),m={};for(let x of["pelvis","spine","withers"]){let[f,u]=$i[x],b=f*d-(u-1.31)*p+h;m[x]=[b*Le(c),l+b*ln(c),1.31+n+f*p+(u-1.31)*d]}function _(x,f,u,b){let M=$i[f][0]-$i[x][0],y=$i[f][1]-$i[x][1],L=M*Le(u)-y*ln(u);m[f]=br(m[x],[L*Le(b),L*ln(b),M*ln(u)+y*Le(u)])}return _("withers","neck",r+.48*s,-.47*c),_("neck","poll",o+.22*s,-.82*c),_("poll","muzzle",a,-c),{q:m,ct:d,st:p,yaw:c}}function Cf(i,t,e,n,s,r,o){let a=e-t,l=(i-t)/a,c=1-l;return n*c*c*(1+2*l)+s*l*l*(1+2*c)+a*(r*l*c*c-o*c*l*l)}function Mx(i,t,e,n){let s=t?gx:xx,r=t?_x:vx,o=e*(.84-.096*n),a=e+.115*(1-e),l=(-30*(1-n)+n*(t?-46:-37))*io,c=(s(1.115)[4]*(1-n)+r(1.115)[4]*n)*io,h=Ea(3.26*(c-l)/(a-o),1.52*l/(e-o)),d=i.map(f=>{let u=f<e?f/e:1+(f-e)/(1-e),b=s(u),M=r(u);for(let y=0;y<5;y++)b[y]=(b[y]+(M[y]-b[y])*n)*io;return f<o?b[4]=0:f<e?b[4]=Cf(f,o,e,0,l,0,h):f<a&&(b[4]=Cf(f,e,a,l,c,h,.77*(c-l)/(a-e))),b}),p=hs*(.013+.006*n),m=Math.round(p*4),_=Array.from({length:2*m+1},(f,u)=>Math.exp(-.5*((u-m)/p)**2)),x=1/_.reduce((f,u)=>f+u,0);return d.map((f,u)=>{let b=[0,0,0,0,f[4]];for(let M=0;M<_.length;M++){let y=d[(u+M+hs-m)%hs],L=_[M]*x;for(let P=0;P<4;P++)b[P]+=L*y[P]}return b})}function Sx(i,t,e,n,s){let r=e+n*t*.5,o=e-n*t*.5,a=n*(1-t),l=.063,c=(-30*(1-s)+s*(i?-46:-37))*io,h=[0,o+l*(1-Le(c)),-l*ln(c)],d=Fs(i?[h,[.11,o-.061-.128*s,.105+.204*s],[.24,o+.049-.073*s,.153+.325*s],[.41,e-.259-.034*s,.141+.376*s],[.56,e+.102+.118*s,.106+.44*s],[.72,r-.155+.322*s,.111+.395*s],[.865,r+.022+.303*s,.077+.231*s],[.96,r+.022+.143*s,.019+.061*s],[1,r,0]]:[h,[.12,o-.06-.433*s,.103+.258*s],[.225,o+.01-.5*s,.145+.37*s],[.4,e-.25-.595*s,.165+.301*s],[.57,e+.082-.152*s,.119+.104*s],[.73,r-.115-.025*s,.087+.051*s],[.865,r+.02+.18*s,.054+.052*s],[.96,r+.022+.13*s,.016+.022*s],[1,r,0]],[-.84*a,.55+s*1.12],[-a,-.24-(i?.64:.53)*s]);return(p,m)=>{let _=l*cx(ln(m));if(p<t)return[r-n*p+l*(1-Le(m)),_];let x=d((p-t)/(1-t));return x[1]=Ea(_,x[1]),x}}function zf(i){let t=i.map((n,s)=>s<4?n*io:n),e=[.28,.62,.27,0,0];return{var:t.map(n=>n*n),off:e.map((n,s)=>t[s]*t[s+1]*n)}}var bx=zf([14,11,12,15,.044,.04]),wx=zf([9,11,11,13,.009,.009]);function Ax(i){let t=i?bx:wx,e=[0,0,0,0,1,0],n=[0,0,0,0,0,1],s=new Float64Array(6),r=new Float64Array(6);return function(o,a,l,c,h,d){let p=[o[0],o[1],o[2],o[3],a,l],m=p.slice(),_=h[0]-c[4]*ln(o[4]),x=h[1]+c[4]*Le(o[4]),f=(.036*d)**2+1e-8;for(let u=0;u<21;u++){let b=_-m[4],M=x-m[5];for(let v=0;v<4;v++)e[v]=c[v]*Le(m[v]),n[v]=c[v]*ln(m[v]),b-=n[v],M+=e[v];let y=f,L=0,P=f;for(let v=0;v<6;v++){let D=t.var[v]*e[v],nt=t.var[v]*n[v];v>0&&(D+=t.off[v-1]*e[v-1],nt+=t.off[v-1]*n[v-1]),v<5&&(D+=t.off[v]*e[v+1],nt+=t.off[v]*n[v+1]),s[v]=D,r[v]=nt,y+=e[v]*D,L+=e[v]*nt,P+=n[v]*nt,b+=e[v]*(m[v]-p[v]),M+=n[v]*(m[v]-p[v])}let N=y*P-L*L,F=(P*b-L*M)/N,w=(y*M-L*b)/N;for(let v=0;v<6;v++)m[v]=.51*m[v]+.49*(p[v]+s[v]*F+r[v]*w)}return m}}function Ex(i){let t=px.indexOf(i),e=[0,.315,.635,1][t],[n,s]=us[i],r=Array.from({length:hs},(a,l)=>Bf(i,l/hs));for(let a of eh){let l=a[0]==="F",c=a[1]==="L"?1:-1,h=r.map((F,w)=>th(w/hs-nh[i][a])),d=ih[i][l?0:1],p=Mx(h,l,d,e),m=(l?[.673,.727,.665,.685]:[-.595,-.637,-.585,-.628])[t];t>=2&&(m+=c*(l?.031:.039));let _=Sx(l,d,m,s*n,e),x=l?Nf:Ff,f=Object.keys(x),u=l?"withers":"pelvis",b=x[f[0]][0]-$i[u][0],M=x[f[0]][1]-$i[u][1],y=f.map(F=>Fe[a+"_"+F]),L=y.slice(1).map((F,w)=>(F[0]-y[w][0])**2+(F[2]-y[w][2])**2),P=If(y[5][0]-y[4][0],y[4][2]-y[5][2]),N=Ax(l);for(let F=0;F<hs;F++){let{q:w,ct:v,st:D,yaw:nt}=r[F],q=w[u],tt=h[F],Z=q[0]+v*b-D*M-c*.147*ln(nt),W=q[2]+v*M+D*b,yt=(tt-d)/(1-d);if(l){let It=yx(tt<d?tt/d:1+yt)[0];Z+=(.048+.068*e)*It+.017*e,W+=(.035+.019*e)*It+.039*e-.015*e*It}else Z+=(.009+.012*e)*Le(Qc*(tt+.036));let ht=q[1]+c*.147+b*ln(nt),z=c*(l?.138:.154),et=ln(jc*Df(yt))**2,wt=(.009+.014*e)*c*et,Wt=[ht,ht+wt*.4+c*.011,.48*ht+.52*z+wt,.09*ht+.91*z+wt,z+wt,z+wt],jt=L.map((It,ne)=>hx(It-(Wt[ne+1]-Wt[ne])**2)),pt=p[F],Dt=_(tt,pt[4]);pt[4]+=P;let Xt=N(pt,Z,W,jt,Dt,et);Z=Xt[4],W=Xt[5];for(let It=0;It<6&&(w[a+"_"+f[It]]=[Z,Wt[It],W],It!==5);It++){let ne=It===4?pt[4]:Xt[It];Z+=jt[It]*ln(ne),W-=jt[It]*Le(ne)}}}let o=r.map(({q:a},l)=>{let c=[l/hs];for(let h of ro)c.push(...a[h]);return c});return o.push([1,...o[0].slice(1)]),Fs(o)}var Jc=new Map;function Tx(i,t){let e={};if(i==="Stand")for(let n of ro)e[n]=Fe[n].slice();else{if(!us[i])throw Error("Unknown gait "+i);Jc.has(i)||Jc.set(i,Ex(i));let n=Jc.get(i)(th(t));for(let s=0;s<ro.length;s++)e[ro[s]]=n.slice(s*3,s*3+3)}return e}var Rf=rh.slice(0,-1).map((i,t)=>Ii(Fe["tail"+(t+1)],Fe["tail"+t])),kf=Of.map((i,t)=>{let e=Fe["crest"+t][2],n=Tf((i-.555+.42*(e-1.715))/.306),s=Tf((i-.898-(e-1.75)*.02)/.17);return[(1-n)*(1-s),n*(1-s),s]}),Cx={P:Fe,GAITS:us,add:br,sub:Ii,mul:so,product:$c,ry:Uf,rz:fx,toward:Kc,links:Rf,rest:Rf.map(i=>If(i[2],-i[0])),rootAt(i,t){let{q:e}=Bf(i,t),n=(r,o)=>br(e[r],so(Kc(Ii(Fe[Aa[r]],Fe[r]),Ii(e[Aa[r]],e[r])),Ii(o,Fe[r]))),s=n("pelvis",Fe.tail0);for(let r=0;r<6;r++){let o=[0,0,0],a=Fe["crest"+r];for(let[l,c]of["withers","neck","poll"].entries()){let h=kf[r][l];if(h){let d=n(c,a);for(let p=0;p<3;p++)o[p]+=d[p]*h}}s.push(...o)}return s.concat(e.poll)}},Rx={Stand:0,Walk:.2,Trot:.43,Canter:.7,Gallop:1};function Vf(i="Stand",t=0){t=th(t);let e=Tx(i,t),n={},s={};for(let a of mx)s[a]=[1,1,1];for(let a of ro){let l=Aa[a];n[a]=l?Kc(Ii(Fe[l],Fe[a]),Ii(e[l],e[a])):n[yi[a]].slice()}let r=Rx[i],o=Qc*t;e.tail0=br(e.pelvis,so(n.pelvis,Ii(Fe.tail0,Fe.pelvis)));for(let a=0;a<6;a++){let l="crest"+a,c=kf[a],h=[0,0,0],d=new Array(9).fill(0);for(let p=0;p<3;p++){let m=["withers","neck","poll"][p],_=c[p];if(_===0)continue;let x=br(e[m],so(n[m],Ii(Fe[l],Fe[m])));for(let f=0;f<3;f++)h[f]+=_*x[f];for(let f=0;f<9;f++)d[f]+=_*n[m][f]}e[l]=h,n[l]=dx(d)}Af(Cx,i,t,e,n);for(let a of[1,-1]){let l=a>0?"earL":"earR";e[l]=br(e.poll,so(n.poll,Ii(Fe[l],Fe.poll)));let c=.7*r**1.75-.105*r*Le(o-a)*(r>.9?.65:1);n[l]=$c(n.poll,$c(Uf(-c),ux(.1*r*Le(o+a))))}for(let a of eh){let l=a[0]==="F",c=a+(l?"_shoulder":"_hip"),h=Ea(-.055,Pf(.075,n[c][2]*(l?.15:-.13)));s[c]=[1+.42*h,1+h,1]}return s.spine[1]=1+.018*r*ln(o+.5),{Q:e,R:n,S:s}}var Ta=["spine","FL_shoulder","FR_shoulder","HL_hip","HR_hip"];function Hf(i){return[...Object.keys(i),...Ta.map(t=>"flex_"+t)]}var Mi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);var{min:Ix,max:ah,abs:Wf,exp:Xf,round:Px,sqrt:Lx,cos:Dx,sin:Ux}=Math,Ra=i=>{let t=Wf(i);if(t<.8)return i;let e=ah(0,1.2-t);return Math.sign(i)*(1-1.25*e*e)},qf=i=>Ix(1,ah(-1,i)),Gf=i=>Px(32767*qf(i)),oh=i=>i-Math.floor(i),Nx={Walk:.54,Trot:.73,Canter:.88,Gallop:1};function wn(i,t,e,n,s){let r=e*Math.PI/180,o=Dx(r),a=Ux(r);return(l,c)=>{let h=l-i,d=c-t,p=(h*o+d*a)/n,m=(d*o-h*a)/s,_=p*p+m*m;return _>12?0:Xf(-_)}}var Fx=wn(.48,1.335,-54,.245,.116),Ox=wn(.426,1.34,-58,.193,.061),Bx=wn(.555,1.345,-54,.192,.066),zx=wn(.546,1.178,54,.141,.075),kx=wn(.69,1.438,56,.232,.073),Vx=wn(.768,1.58,56,.186,.054),Hx=wn(.425,1.148,-79,.17,.075),Gx=wn(.516,1.115,61,.148,.064),Wx=wn(.474,1.157,79,.146,.035),Xx=wn(.686,1.195,-43,.161,.11),qx=wn(.533,.866,-67,.147,.046),Yx=wn(-.613,1.396,11,.235,.11),Zx=wn(-.732,1.187,-60,.242,.09),Jx=wn(-.84,1.158,-61,.216,.062),$x=wn(-.79,1.155,-61,.224,.037),Kx=wn(-.546,1.143,57,.187,.069),jx=wn(-.44,1.082,57,.194,.087),Qx=wn(-.371,1.037,-52,.155,.088),tv=wn(-.553,.812,49,.148,.058);function ev(i){let t=Array.from({length:3},()=>new Float32Array(i.length)),[e,n,s]=t;for(let r=0;r<i.length;r+=3){let o=i[r],a=Wf(i[r+1]),l=i[r+2],c=i[r+1]<0?-1:1;if(l<=.69||l>=1.81||a<=.066||o>.87||o<-.9)continue;let h=Mi((a-.066)/.133)*Mi((l-.69)/.116);if(o>.185){let d=h*Mi((o-.185)/.174)*Mi((.87-o)/.093)*Mi((1.81-l)/.164),p=Fx(o,l),m=zx(o,l),_=Ra((1.223-l)/.167);e[r]=d*(.047*_*p+.015*m),e[r+1]=d*c*(.0145*Ox(o,l)-.0125*Bx(o,l)+.011*m+.009*kx(o,l)-.005*Vx(o,l)),e[r+2]=d*(.019*p-.01*m);let x=Hx(o,l),f=Gx(o,l),u=Xx(o,l);n[r]=d*(-.01*x+.012*u),n[r+1]=d*c*(.023*x+.016*f-.01*Wx(o,l)-.006*m+.014*u+.007*qx(o,l)),n[r+2]=d*(.016*(x+f)*qf((1.16-l)/.15)-.01*u)}else if(o<-.167){let d=1-Mi((l-.988)/.129)*Mi((o+.477)/.105),p=h*d*Mi((-.167-o)/.18)*Mi((o+.9)/.116)*Mi((1.59-l)/.126),m=Yx(o,l),_=Zx(o,l),x=Jx(o,l),f=jx(o,l);s[r]=p*(-.012*m-.009*_-.014*x-.009*f),s[r+1]=p*c*(.02*m+.02*_+.013*x-.011*$x(o,l)-.009*Kx(o,l)-.013*f+.007*Qx(o,l)+.006*tv(o,l)),s[r+2]=p*(.014*m+.023*(_+x)*(1.203-l)/.249+.008*f)}}return t}function nv(i,t,e,n){let s=new Float32Array(i.length);for(let r=0;r<t.length;r+=3){let o=t[r]*3,a=t[r+1]*3,l=t[r+2]*3,c=i[a]-i[o],h=i[a+1]-i[o+1],d=i[a+2]-i[o+2],p=i[l]-i[o],m=i[l+1]-i[o+1],_=i[l+2]-i[o+2];if(n){let F=h*_-d*m,w=d*p-c*_,v=c*m-h*p,D=Lx(F*F+w*w+v*v);n[o/3]+=D,n[a/3]+=D,n[l/3]+=D}let x=e[a]-e[o],f=e[a+1]-e[o+1],u=e[a+2]-e[o+2],b=e[l]-e[o],M=e[l+1]-e[o+1],y=e[l+2]-e[o+2],L=f*_-u*m+h*y-d*M,P=u*p-x*_+d*b-c*y,N=x*m-f*p+c*M-h*b;for(let F=r;F<r+3;F++){let w=t[F]*3;s[w]+=L,s[w+1]+=P,s[w+2]+=N}}return s}var iv=["blade","triceps","haunch"];function Yf(i){let t=i.attributes.position.array,e=i.attributes.normal.array,n=i.index.array,s=new Float32Array(t.length/3),r=ev(t),o=[],a=[];for(let l=0;l<3;l++){let c=r[l],h=nv(t,n,c,l===0?s:null);for(let d=0;d<2;d++){let p=new Int16Array(t.length),m=new Int16Array(t.length);for(let f=0;f<t.length;f+=3){if(d?t[f+1]>=0:t[f+1]<=0)continue;let u=h[f]*e[f]+h[f+1]*e[f+1]+h[f+2]*e[f+2],b=1/ah(1e-10,s[f/3]);for(let M=f;M<f+3;M++)p[M]=Gf(c[M]),m[M]=Gf((h[M]-u*e[M])*b)}let _=new un(p,3,!0),x=new un(m,3,!0);_.name=x.name=iv[l]+(d?"R":"L"),o.push(_),a.push(x)}}return i.morphAttributes.position=o,i.morphAttributes.normal=a,i.morphTargetsRelative=!0,ov}var sv=["FL","FR"],rv=["HL","HR"];function Ca(i,t,e){let n=(oh(i-t+.5)-.5)/e;return Xf(-n*n)}function ov(i,t,e,n,s,r){let o=i.morphTargetInfluences,a=Nx[t];if(!a){o.fill(0);return}let l=nh[t],[c,h]=ih[t],d=s.spine,p=(m,_)=>d[0]*(m[0]-_[0])+d[3]*(m[1]-_[1])+d[6]*(m[2]-_[2]);for(let m=0;m<2;m++){let _=sv[m],x=rv[m],f=oh(e-l[_]),u=oh(e-l[x]),b=n[_+"_shoulder"],M=n[_+"_elbow"],y=(p(b,n.withers)-.32)/.116,L=(p(M,b)+.24)/.164,P=Ca(f,.53*c,.44*c+.043),N=Ca(f,c+.45*(1-c),.195*(1-c));o[m]=Ra(.9*y+.24*L),o[2+m]=a*Ra(1.06*P-.52*N-.13*L);let F=(.225-p(n[x+"_stifle"],n[x+"_hip"]))/.28,w=Ca(u,.82*h,.5*h+.052),v=Ca(u,h+.71*(1-h),.225*(1-h));o[4+m]=Ra(a*(.97*w-.59*v)+.59*F)}}function Jf(i){let t=Yf(i),{position:e,normal:n}=i.morphAttributes;for(let s=0;s<3;s++)for(let[r,o]of[[e,"dx"],[n,"dn"]]){let a=r[2*s].array,l=r[2*s+1].array;for(let c=0;c<a.length;c++)a[c]+=l[c];i.setAttribute(o+s,new un(a,3,!0))}return i.morphAttributes={},i.morphTargetsRelative=!1,t}var av=`
    transformed+=fit27;
    vec3 p30=position;
    float depth27=abs(position.y);
    float chest27=smoothstep(.10,.24,depth27);
    float pit27=(1.0-chest27)*smoothstep(.50,.83,position.z)*(1.0-smoothstep(.97,1.18,position.z))*smoothstep(.07,.31,position.x);
    float face27=smoothstep(.93,1.20,position.x);
    float fringe27=(1.-face27)*smoothstep(.44,.98,position.z);
    float flank27=fringe27*smoothstep(.06,.26,depth27);
    float shoulder30=smoothstep(.15,.48,p30.x)*(1.-smoothstep(.68,.94,p30.x))*smoothstep(.73,1.06,p30.z);
    float neck30=smoothstep(.21,.77,p30.x)*smoothstep(1.29,1.72,p30.z)*(1.-face27);
    float thigh30=(1.-smoothstep(-.66,-.29,p30.x))*smoothstep(.55,.93,p30.z);
    float back30=smoothstep(1.26,1.55,p30.z)*(1.-smoothstep(.37,.69,p30.x));
    float belly30=(1.-smoothstep(.1,.49,abs(p30.x)))*(1.-smoothstep(.96,1.38,p30.z))*fringe27;
    float wet30=max(max(.98*shoulder30,.95*neck30),.7*belly30+.26*thigh30);
    wet30*=smoothstep(.055,.18,depth27)*(1.-.7*back30)*(1.-smoothstep(1.63,1.91,p30.z));
    float nose30=dot(p30.xz-vec2(1.01,1.975),vec2(.66,-.75127));
    float muzzle30=smoothstep(.38,.51,nose30)*smoothstep(1.134,1.29,p30.x);
    surface27=vec4(cavity,face27,pit27,fringe27);
    tension27=clamp(dot(normal,fit27)*15.0,-.11,.21);
    zone30=vec4(wet30,muzzle30,shoulder30,thigh30);
    rest30=p30;
    vec3 fibre30=mix(vec3(-.04,0.,-1.),vec3(-1.,-.36*p30.y,-.24),smoothstep(.45,1.2,p30.z));
    fibre30=mix(fibre30,vec3(-.53+.5*(p30.z-1.),-.51*p30.y,-1.),shoulder30);
    fibre30=mix(fibre30,vec3(-.65,-.19*p30.y,-.90),neck30);
    fibre30=mix(fibre30,vec3(-.56+.70*(1.2-p30.z),-.54*p30.y,-.97),thigh30);
    fibre30=mix(fibre30,vec3(-1.,.59*p30.y,-.10),back30);
    fibre30=mix(fibre30,vec3(.66,-.09*p30.y,-.75),face27);
    flow27=normalMatrix*mat3(skinMatrix)*fibre30;
    float inside27=1.-smoothstep(.054,.19,depth27);
    float fold27=inside27*(1.-smoothstep(.79,1.19,position.z))*(.10+.3*smoothstep(.22,.82,position.z));
    vColor.rgb*=1.+.105*flank27+.55*tension27-fold27;
`,Zf=`
  varying vec4 surface27,zone30;
  varying vec3 flow27,rest30;
  varying float tension27;
`,lv=`
#ifdef USE_ANISOTROPY
  float ridge30(float d,float w,float lo,float hi,float t) {
    float a=clamp(1.-d*d/(w*w),0.,1.);
    return a*a*a*smoothstep(lo,lo+.042,t)*(1.-smoothstep(hi-.087,hi,t));
  }
  float height30(vec3 p){
    float x=p.x,z=p.z+.008*sign(p.y);
    float a=x-.574+.168*(z-1.)+.045*sin(10.4*z+.42)+.006*sin(39.*z+2.1)+.003*sin(82.*z);
    float b=z-.970-.049*x-.009*sin(17.*x+.2)-.004*sin(43.*x);
    float c=x-.628-.037*sin(13.*z)-.004*sin(77.*z);
    float h=.00054*ridge30(a,.0105,.78,1.43,z);
    h=max(h,.00029*ridge30(a+.55*(z-1.109)+.004*sin(22.*z),.0068,1.02,1.35,z));
    h=max(h,.00034*ridge30(b,.0088,-.43,.41,x));
    h=max(h,.00022*ridge30(b-.37*(x+.22)-.004*sin(38.*x),.006,-.30,.036,x));
    h=max(h,.00030*ridge30(c,.0074,.60,1.009,z));
    return h*smoothstep(.069,.16,abs(p.y))*(1.+tension27);
  }
  vec3 belowSkin30(vec3 n,vec3 p,vec3 surface){
    float h=height30(p);
    vec3 a=dFdx(surface),b=dFdy(surface);
    vec3 x=cross(b,n),y=cross(n,a);
    float det=dot(a,x);
    float fade=1.-smoothstep(.003,.011,max(length(a),length(b)));
    vec3 gradient=sign(det)*(dFdx(h)*x+dFdy(h)*y)/max(abs(det),1.e-10);
    return normalize(n-gradient*fade);
  }
#endif
`,cv=`
    float recess=surface27.x,faceSkin=surface27.y,armpit=surface27.z;
    float effort30=film30.x,sprint30=film30.y;
    float strain30=clamp(.72*effort30+.67*sprint30,0.,1.);
    float noseWet30=zone30.y*(1.-recess);
    float lather30=zone30.x*strain30;
    float bead30=0.;
    vec2 beadBend30=vec2(0.);
    vec4 hair30=texture2D(normalMap,vNormalMapUv);
    #ifdef USE_ANISOTROPY
      // The short coat of the face resolves to a finer scale under
      // the orbital lens. Use a second set of continuous rest-space
      // coordinates, rotated with the cheek and feathered into the neck.
      if(film30.z>.5){
        vec2 muzzleUV30=mat2(.67,.742,-.742,.67)*rest30.xz;
        muzzleUV30+=vec2(.29,-.35)*rest30.y;
        muzzleUV30.y+=.003*sin(33.*muzzleUV30.x+21.*muzzleUV30.y);
        vec4 fineFur30=texture2D(normalMap,muzzleUV30*vec2(8.5,19.4));
        float resolve30=faceSkin*(1.-smoothstep(.00042,.0018,max(length(dFdx(rest30)),length(dFdy(rest30)))));
        hair30.rg=mix(hair30.rg,fineFur30.rg,.83*resolve30);
        hair30.a=mix(hair30.a,.5+(fineFur30.a-.5)*2.96,.88*resolve30);
      }
      // Both sides use independent fields. Pigmentation, lather and tiny
      // beads stay anchored through stride, neck bend and rib expansion.
      vec2 uv30=rest30.xz+vec2(.27,-.17)*rest30.y;
      uv30.x+=.017*sin(19.*uv30.y+8.*uv30.x)+.18*(1.21-uv30.y);
      vec4 patch30=texture2D(normalMap,uv30*vec2(.94,.57));
      float run30=texture2D(normalMap,uv30*vec2(4.15,.67)+vec2(.086*patch30.b,.19)).b;
      float surfaceWet30=smoothstep(.21,.74,.64*patch30.b+.36*run30+.12*strain30);
      lather30*=.36+.73*surfaceWet30;
      float pixel30=max(length(dFdx(uv30)),length(dFdy(uv30)));
      float focus30=1.-smoothstep(.0018,.0054,pixel30);
      vec2 cells30=uv30*vec2(79.,68.);
      vec2 cell30=floor(cells30);
      vec3 random30=fract(vec3(cell30.xyx)*vec3(.1031,.1030,.0973));
      random30+=dot(random30,random30.yxz+33.33);
      random30=fract((random30.xxy+random30.yxx)*random30.zyx);
      vec2 rad30=(fract(cells30)-.5-(random30.xy-.5)*.57)*vec2(5.85,4.7);
      bead30=focus30*smoothstep(.64,.84,random30.z)*(1.-smoothstep(.04,1.,dot(rad30,rad30)));
      beadBend30=rad30*bead30;
      lather30=clamp(lather30*(.85+.32*run30+bead30),0.,1.);
    #endif
    float wet30=max(lather30,.82*noseWet30);
    float dry30=roughnessFactor-.029+.047*faceSkin+.18*recess-.051*surface27.w-.17*tension27;
    dry30+=.049*(.5-hair30.a)+.038*zone30.w;
    roughnessFactor=mix(mix(clamp(dry30,.323,.78),.88,armpit),.191,wet30);
    diffuseColor.rgb*=1.-.286*lather30-.121*noseWet30;
    diffuseColor.rgb*=1.+(.164+.08*zone30.z)*(hair30.a-.5);
`,hv=`
    vec3 skinBase=normal;
    #ifdef USE_ANISOTROPY
      if(film30.z>.5)skinBase=belowSkin30(normal,rest30,-vViewPosition);
    #endif
    vec3 along30=flow27-skinBase*dot(skinBase,flow27);
    if(dot(along30,along30)<1.e-7)along30=cross(skinBase,abs(skinBase.y)<.9?vec3(0,1,0):vec3(0,0,1));
    along30=normalize(along30);
    vec3 across30=cross(skinBase,along30);
    vec2 roughFibre30=(hair30.rg*2.-1.)*normalScale;
    roughFibre30*=1.-.59*faceSkin-.39*lather30;
    normal=normalize(skinBase+along30*roughFibre30.x+across30*roughFibre30.y);
`,uv=`
    #ifdef USE_ANISOTROPY
      // Align the GGX *narrow* axis with the growing hair. A wet coat
      // forms bundles, narrowing the broad axis towards a circular glint.
      material.anisotropyB=normalize(along30-normal*dot(along30,normal));
      material.anisotropyT=cross(material.anisotropyB,normal);
      material.specularColor*=1.21;
      material.anisotropy*=clamp(.62+.34*surface27.w+.15*zone30.z-.39*wet30,.18,1.);
      material.alphaT=mix(pow2(material.roughness),1.,pow2(material.anisotropy));
      material.sheenColor*=mix(vec3(.56),sqrt(max(diffuseColor.rgb,vec3(.01))),.69)*(1.-.69*wet30);
      material.clearcoat*=min(1.,.036+.79*wet30+.86*bead30*lather30);
      material.clearcoatRoughness=clamp(.285-.141*wet30-.084*bead30+.37*geometryRoughness,.064,.55);
    #endif
`,fv=`
    vec3 eye27=normalize(vViewPosition);
    float graze30=1.-clamp(dot(eye27,skinBase),0.,1.);
    vec3 light30=vec3(.26,.83,-.43);
    #if NUM_DIR_LIGHTS > 1
      light30=directionalLights[1].direction;
    #elif NUM_DIR_LIGHTS == 1
      light30=directionalLights[0].direction;
    #endif
    float scatter30=smoothstep(-.22,.73,dot(skinBase,light30));
    vec3 tint27=mix(vec3(.63,.50,.43),sqrt(max(vec3(.001),diffuseColor.rgb)),.55);
    outgoingLight+=rim30*tint27*surface27.w*(1.-armpit)*(.056+.45*scatter30)*graze30*graze30*graze30;
    outgoingLight*=1.-.95*recess;
    #include <opaque_fragment>
    #ifdef USE_CLEARCOAT
      if(film30.w>.5){
        vec3 shine30=material.clearcoat*(clearcoatSpecularDirect+clearcoatSpecularIndirect)+totalSpecular*.23;
        float mask30=smoothstep(.046,.384,max3(shine30))*smoothstep(.016,.42,lather30);
        gl_FragColor.a=-mask30;
      }
    #endif
`;function $f(i,t,e){i.uniforms.left27={value:t.subarray(0,3)},i.uniforms.right27={value:t.subarray(3)},i.uniforms.film30={value:e.film},i.uniforms.rim30={value:e.rim},i.vertexShader=Zf+`
    uniform vec3 left27, right27;
    attribute vec3 dx0,dx1,dx2,dn0,dn1,dn2;
    attribute float cavity;
  `+i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    vec3 w27=position.y>0.0?left27:right27;
    vec3 fit27=dx0*w27.x+dx1*w27.y+dx2*w27.z;
    objectNormal=normalize(objectNormal+dn0*w27.x+dn1*w27.y+dn2*w27.z);
    `).replace("#include <begin_vertex>",`#include <begin_vertex>
`+av),i.fragmentShader=Zf+`uniform vec4 film30; uniform vec3 rim30;
`+lv+i.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+cv).replace("#include <normal_fragment_maps>",hv).replace("#include <clearcoat_normal_fragment_maps>",`
      #ifdef USE_CLEARCOAT
        clearcoatNormal=normalize(mix(skinBase,normal,.36)+lather30*.47*(along30*beadBend30.x+across30*beadBend30.y));
      #endif`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+uv).replace("#include <opaque_fragment>",fv)}function Kf(i,t){i.uniforms.rim30={value:t.rim},i.vertexShader=`varying vec3 strand27;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
    vec3 hairDir27=mix(vec3(-.55,0.,-.84),vec3(-.04,0.,-1.),1.-smoothstep(.95,1.42,position.z));
    hairDir27=mix(hairDir27,position.x>1.?vec3(.68,0.,-.76):vec3(-.86,-.35,-.39),smoothstep(-.7,.32,position.x));
    strand27=normalMatrix*mat3(skinMatrix)*hairDir27;`),i.fragmentShader=`varying vec3 strand27; uniform vec3 rim30;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 t27=normalize(strand27),eye30=normalize(vViewPosition);
      vec3 light30=vec3(.26,.83,-.43);
      #if NUM_DIR_LIGHTS > 1
        light30=directionalLights[1].direction;
      #elif NUM_DIR_LIGHTS == 1
        light30=directionalLights[0].direction;
      #endif
      vec3 h27=normalize(eye30+light30);
      float tilt27=dot(t27,h27);
      float ribbon27=exp(-18.*(tilt27-.07)*(tilt27-.07));
      float glint27=exp(-67.*(tilt27+.19)*(tilt27+.19));
      float fibre27=.48+.52*abs(dot(h27,normal));
      vec3 gloss27=.056*sqrt(max(diffuseColor.rgb,vec3(.001)))+vec3(.011,.010,.009);
      float fresnel30=1.-abs(dot(normal,eye30));
      float transmission30=smoothstep(-.15,.79,-dot(eye30,light30));
      float scatter30=.018+.102*fresnel30*fresnel30+.087*(1.-diffuseColor.a);
      outgoingLight=outgoingLight*1.063+rim30*(gloss27*fibre27*(ribbon27+.64*glint27)+scatter30*transmission30);
      #include <opaque_fragment>`)}function jf(i){i.vertexShader=`varying vec2 irisCoord30;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 irisCoord30=uv;`),i.fragmentShader=`varying vec2 irisCoord30;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec2 ip30=irisCoord30;
    float rad30=length(ip30);
    float pupil30=length(vec2(ip30.x/14.,(ip30.y+.09*ip30.x)/6.28));
    float iris30=smoothstep(.91,1.14,pupil30)*(1.-smoothstep(15.,20.,rad30));
    float a30=atan(ip30.y,ip30.x);
    float line30=sin(61.*a30+.41*rad30)+.53*sin(139.*a30-.28*rad30);
    float detail30=1.-smoothstep(.32,1.37,length(fwidth(ip30)));
    diffuseColor.rgb*=1.+iris30*(.16+.28*line30*detail30);
    `)}var ao=[["\u6DF1\u68D7\u8272",[139,68,42],[36,25,22],"#84432d"],["\u6817\u8272",[183,91,44],[92,44,28],"#be693c"],["\u9752\u6BDB",[54,48,50],[24,22,26],"#28252c"],["\u8606\u6BDB",[213,208,196],[89,85,81],"#cfccc1"],["\u91D1\u6817\u8272",[213,153,77],[198,166,121],"#daaa60"],["\u9ED1\u68D7\u8272",[88,51,41],[31,23,23],"#503023"]],ch=["\u7D20\u9762","\u767D\u661F","\u6D41\u661F","\u5927\u767D\u6D41\u661F","\u83F1\u661F\u9F3B\u767D","\u504F\u6D41\u661F","\u9F3B\u767D","\u767D\u9762"],Bs=[["height","\u80A9\u9AD8",154,174,161,"cm"],["muscle","\u808C\u8089\u91CF",65,135,94,"%"],["girth","\u80F8\u8179\u539A\u5EA6",82,118,96,"%"],["mane","\u9B03\u6BDB\u9577\u5EA6",75,135,114,"%"],["tail","\u5C3E\u6BDB\u9577\u5EA6",85,115,92,"%"]],si=[["faceLength","\u81C9\u9577",82,114,86,"%"],["browWidth","\u984D\u95CA",85,115,105,"%"],["jawWidth","\u4E0B\u984E\u539A\u5EA6",80,120,95,"%"],["noseCurve","\u9F3B\u6A11\u5F27\u5EA6",0,100,63,""],["muzzleWidth","\u53E3\u9F3B\u95CA\u5EA6",80,120,88,"%"],["nostril","\u9F3B\u7FFC\u5F35\u5E45",75,125,113,"%"],["eyeSize","\u773C\u775B\u5927\u5C0F",85,115,106,"%"],["earLength","\u8033\u9577",78,122,112,"%"],["earTilt","\u96D9\u8033\u958B\u5408",0,100,51,""]],Pi=[["\u7AF6\u8CFD\u76F4\u9F3B",[101,100,103,50,98,108,102,98,61]],["\u79C0\u6C23\u51F9\u9F3B",[91,109,88,7,85,94,112,84,82]],["\u96C4\u6E3E\u62F1\u9F3B",[112,103,117,98,114,119,95,105,37]],["\u4FEE\u9577\u7A84\u9762",[111,87,90,46,84,94,98,117,71]],["\u77ED\u9762\u95CA\u984D",[87,114,113,60,115,105,109,86,19]],["\u92B3\u8033\u9AD8\u9874",[98,96,116,28,94,122,107,118,94]]].map(([i,t])=>[i,Object.fromEntries(si.map(([e],n)=>[e,t[n]]))]),hh=["\u6DF1\u8910","\u7425\u73C0","\u699B\u7DA0","\u51B0\u85CD"],Ia=["\u8F15\u77ED","\u5DE6\u64A5","\u53F3\u64A5","\u4E2D\u5206","\u9577\u984D\u9AEE"],uh=[[0,1,1,1],[3,3,3,0],[2,1,2,3],[4,2,4,4],[1,0,0,5],[5,1,3,7]].map(([i,t,e,n],s)=>({...Pi[s][1],coat:i,iris:t,bang:e,mark:n}));function Os(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function oo(i){return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),(i^i>>>16)>>>0}function Qf(i){let t=Os(oo(i)^3760563),e=(a,l)=>Math.floor(a+t()*(l-a+1)),n={seed:i,coat:e(0,5),mark:e(0,3),socks:e(0,15),height:e(155,174),muscle:e(67,134),girth:e(83,118),mane:e(75,135),tail:e(85,115)};i===3218&&Object.assign(n,{coat:0,mark:1,socks:0,height:165,muscle:104,girth:100,mane:109,tail:101});let s=Os(oo(i)^244130644),r=i===3218?0:Math.floor(s()*Pi.length),o=Pi[r][1];for(let[a,,l,c]of si){a==="faceLength"&&(l=86);let h=i===3218?0:Math.round((s()-.5)*.33*(c-l));n[a]=Math.min(c,Math.max(l,o[a]+h))}return n.iris=i===3218?1:s()<.66?0:s()<.65?1:s()<.75?2:3,n.bang=i===3218?1:Math.floor(s()*Ia.length),i!==3218&&s()<.43&&(n.mark=4+Math.floor(s()*4)),n}var fh=[...Bs,...si],Ki=Object.freeze({seed:3218,coat:0,mark:1,socks:0,iris:1,bang:1,...Object.fromEntries(fh.map(([i,,,,t])=>[i,t]))}),zs=Object.freeze({height:6,muscle:18,girth:9,mane:15,tail:6,faceLength:4,browWidth:8,jawWidth:10,noseCurve:24,muzzleWidth:7,nostril:10,eyeSize:7,earLength:9,earTilt:23}),td=[16747,16778,16741,16753,16755,51501,51502],ed=td.map(()=>({}));for(let[i,[t]]of fh.entries()){let e=Os(oo(i+42891)),n=[-3,-2,-1,0,1,2,3];for(let s=6;s>0;s--){let r=Math.floor(e()*(s+1));[n[s],n[r]]=[n[r],n[s]]}for(let s=0;s<7;s++)ed[s][t]=Ki[t]+Math.round(n[s]*zs[t]/3)}function ks(i){if(i===Ki.seed)return{...Ki};let t=Qf(i),e=td.indexOf(i);if(e!==-1)return Object.assign(t,ed[e]);let n=Os(oo(i)^1367130551);for(let[s]of fh)t[s]=Ki[s]+Math.round((n()-n())*zs[s]);return t}function nd(i){if(i===3218)return"\u6E2F\u5C71\u50B3\u5947";let t=["\u8D64\u5DBA","\u661F\u6CB3","\u6E2F\u5CF6","\u9577\u98A8","\u98DB\u96F2","\u6D77\u89D2","\u91D1\u947D","\u9F8D\u57CE","\u5357\u5C71","\u9280\u6708","\u6771\u65B9","\u5929\u969B","\u7DAD\u6E2F","\u66C9\u65E5","\u69AE\u8000","\u6D6A\u6FE4"],e=["\u99FF\u5F71","\u6D41\u661F","\u5954\u96F7","\u5148\u92D2","\u98DB\u5C07","\u8D64\u7130","\u8FFD\u98A8","\u52C7\u58EB","\u5FEB\u8ECA","\u6CF0\u6597","\u75BE\u98A8","\u596A\u51A0","\u98DB\u99B3","\u9A30\u9F8D","\u98A8\u91C7","\u795E\u91C7"],n=Os(oo(i)^472237);return t[~~(n()*t.length)]+e[~~(n()*e.length)]}var lh=[["coat",0,5],["mark",0,ch.length-1],["socks",0,15],...Bs.map(([i,t,e,n])=>[i,e,n])],id=[...lh,...si.map(([i,t,e,n])=>[i,e,n]),["iris",0,hh.length-1],["bang",0,Ia.length-1]];function Pa(i){return[String(i.seed).padStart(6,"0"),...id.map(([t])=>i[t])].join("-")}function lo(i){let t=i.trim();if(!/^\d{1,6}(-\d{1,3})*$/.test(t)||t.length>100)return;let[e,...n]=t.split("-").map(Number);if(!n.length)return ks(e);let s=Qf(e),r=n.length===lh.length?lh:id;if(!(n.length!==r.length||r.some(([,o,a],l)=>n[l]<o||n[l]>a)))return r.forEach(([o],a)=>s[o]=n[a]),s}var dv;function pv(){let t=new Float32Array(65536),e=new Uint8Array(256*256*4),n=Os(719);for(let o=0;o<t.length;o++)t[o]=n()+n()+n()-1.5;let s=new Float32Array(t.length);for(let o=0;o<256;o++)for(let a=0;a<256;a++)for(let l=-7;l<=7;l++)s[o*256+a]+=t[o*256+(a+l+256)%256]*Math.exp(-l*l/16)*.22;let r=(o,a,l)=>{let c=o-o%l,h=a-a%l,d=(c+l)%256,p=(h+l)%256,m=(o-c)/l,_=(a-h)/l,x=m*m*(3-2*m),f=_*_*(3-2*_);return((1-x)*t[h*256+c]+x*t[h*256+d])*(1-f)+((1-x)*t[p*256+c]+x*t[p*256+d])*f};for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=4*(o*256+a),c=s[o*256+(a+1)%256]-s[o*256+(a+256-1)%256],h=s[(o+1)%256*256+a]-s[(o+256-1)%256*256+a],d=127/Math.hypot(c,h,1.5);e[l]=128+c*d,e[l+1]=128+h*d;let p=.63*r(a,o,32)+.31*r(a,o,16)+.22*r(a,o,8)+.13*r(a,o,4);e[l+2]=Math.min(255,Math.max(0,128+148*p)),e[l+3]=Math.min(255,Math.max(0,128+142*s[o*256+a]))}return e}function mv(){let i=sd(dv??(dv=pv()),256,256);return i.wrapS=i.wrapT=Xr,i}function sd(i,t,e){let n=new Is(i,t,e);return n.generateMipmaps=!0,n.minFilter=Wi,n.magFilter=ai,n.needsUpdate=!0,n}function rd(){let i=new Ai,t=new Map,e=Hf(Fe),n=Object.keys(Fe),s={},r=[],o=e.map(v=>{let D=new Kr;return D.name=v,t.set(v,D),D}),a={},l=new Pe,c=new Pe;for(let v of n){let D=t.get(v);D.matrixAutoUpdate=!1;let nt=yi[v];(nt?t.get(nt):i).add(D),D.matrix.makeTranslation(...Fe[v]),nt&&D.matrix.premultiply(c.makeTranslation(...Fe[nt].map(q=>-q))),a[v]=new Pe}for(let v of Ta)t.get(v).add(t.get("flex_"+v));let h=new Mn;h.name="Saddle_Anchor",t.get("spine").add(h),h.position.set(.052-Fe.spine[0],0,1.545-Fe.spine[2]),t.set(h.name,h),i.updateMatrixWorld(!0);let d=new la(o),p=new Pe;i.rotation.x=-Math.PI/2;let m=mv(),_=new Float32Array(6),x={morphTargetInfluences:new Float32Array(6)},f={film:new Ge,rim:new j(1,.86,.69)},u,b,M=!1,y=!1;function L(v){v.anisotropy=M?.576:0,v.sheen=M?.46:0,v.clearcoat=M?.82:0}function P({lite:v=!0,near:D=!1,effort:nt=0,final400:q=0,night:tt=!1,dawn:Z=!1,bloom:W=!1}={}){let yt=!v;M!==yt&&(M=yt,s.Bay&&L(s.Bay)),y=!0,s.Light&&(s.Light.visible=!1),f.film.set(Math.min(1,Math.max(0,nt||0)),Math.min(1,Math.max(0,q||0)),M&&D?1:0,M&&W?1:0),Z?f.rim.set(1.37,.77,.37):tt?f.rim.set(.68,.89,1.39):f.rim.set(1.03,.91,.76)}function N(v,D,nt,q,tt){if(!b)return;b(x,v,D,nt,q,tt);let Z=x.morphTargetInfluences;_[0]=Z[0],_[1]=Z[2],_[2]=Z[4],_[3]=Z[1],_[4]=Z[3],_[5]=Z[5]}function F(v,D){let{Q:nt,R:q,S:tt}=Vf(v,D);N(v,D,nt,q,tt);for(let Z of n){let W=q[Z],yt=nt[Z];a[Z].set(W[0],W[1],W[2],yt[0],W[3],W[4],W[5],yt[1],W[6],W[7],W[8],yt[2],0,0,0,1)}for(let Z of n){let W=yi[Z],yt=t.get(Z);W?yt.matrix.multiplyMatrices(l.copy(a[W]).invert(),a[Z]):yt.matrix.copy(a[Z])}for(let Z of Ta)t.get("flex_"+Z).scale.fromArray(tt[Z])}function w(v,D){if(v.tex&&!u){let{data:nt,width:q,height:tt}=v.tex;u=sd(nt,q,tt),u.colorSpace=Pn}for(let nt of r)i.remove(nt),nt.geometry.dispose();r.length=0,_.fill(0),b=null;for(let nt of v.meshes){let q=new zn,tt=nt.material;for(let[W,yt]of Object.entries({position:3,color:3,normal:3,skinIndex:4,skinWeight:4,uv:2,cavity:1}))nt[W]&&q.setAttribute(W,new un(nt[W],yt));if(q.setIndex(new un(nt.index,1)),!s[tt]){let W={name:tt,vertexColors:!0,side:tt==="Bay"?Ti:_i,roughness:{Iris:.04,Mane:.53,Cards:.57,Bay:.476,Shoe:.245,Horn:.51,Velvet:.655,Light:.13}[tt],metalness:tt==="Shoe"?.86:0};tt==="Light"&&(W.visible=!y,W.emissive=new Me(.125,.151,.174),W.color=new Me(.32,.34,.38)),tt==="Shoe"&&(W.color=new Me(2.4,2.6,2.9)),tt==="Iris"&&Object.assign(W,{ior:1.385,specularIntensity:1}),tt==="Bay"&&Object.assign(W,{normalMap:m,normalScale:new Ne(.23,.266),ior:1.475,sheenRoughness:.51,sheenColor:new Me(.52,.438,.366)}),tt==="Cards"&&Object.assign(W,{map:u,alphaTest:.32,alphaToCoverage:!0}),s[tt]=tt==="Bay"||tt==="Iris"?new ma(W):new Qr(W),tt==="Bay"&&L(s[tt]),tt==="Iris"&&(s[tt].onBeforeCompile=jf)}tt==="Bay"?(b=Jf(q),s[tt].onBeforeCompile=W=>$f(W,_,f)):(tt==="Cards"||tt==="Mane")&&(s[tt].onBeforeCompile=W=>Kf(W,f));let Z=new xr(q,s[tt]);Z.name=tt,Z.bind(d,p),Z.castShadow=!0,Z.frustumCulled=!1,i.add(Z),r.push(Z)}i.scale.setScalar(D.height/165)}return{horse:i,pose:F,meshes:r,joints:o,nodes:t,replace:w,cinema:P}}function dh(){var i=(()=>{var t=Object.defineProperty,e=Object.getOwnPropertyDescriptor,n=Object.getOwnPropertyNames,s=Object.prototype.hasOwnProperty,r=(g,A)=>{for(var E in A)t(g,E,{get:A[E],enumerable:!0})},o=(g,A,E,C)=>{if(A&&typeof A=="object"||typeof A=="function")for(let R of n(A))!s.call(g,R)&&R!==E&&t(g,R,{get:()=>A[R],enumerable:!(C=e(A,R))||C.enumerable});return g},a=g=>o(t({},"__esModule",{value:!0}),g),l={};r(l,{generate:()=>Uh,listen:()=>Gd});var{cos:c,sin:h,atan2:d,min:p,max:m}=Math,_=2*Math.PI,x=["tail","wispL","wispR"],f=["quillL","quillR"],u=["fringeL","fringeR"];function b(g,A){for(let E of x.slice(1))for(let C=0;C<=7;C++)g[E+C]=g["tail"+C].slice(),A[E+C]="tail"+C;for(let E of f)for(let C=0;C<=5;C++)g[E+C]=g["crest"+C].slice(),A[E+C]="crest"+C;for(let E of u)g[E]=[.998,0,2.029],A[E]="poll"}function M(g,A,E,C,R,U){let $=g.hair27[2*A],K=g.hair27[2*A+1];if(g.tag==="poll"){C[U]=E.poll,C[U+1]=E[u[$]],R[U]=1-K,R[U+1]=K;return}let it=g.tag==="tail",G=it?"tail":"crest",Q=it?x[$]:f[$],_t=m(0,p(it?7:5,g.boneAt[A])),xt=Math.floor(_t),dt=Math.ceil(_t),Rt=_t-xt;C[U]=E[G+xt],C[U+1]=E[G+dt],C[U+2]=E[Q+xt],C[U+3]=E[Q+dt],R[U]=(1-Rt)*(1-K),R[U+1]=Rt*(1-K),R[U+2]=(1-Rt)*K,R[U+3]=Rt*K}var y=21,L=y+12+2,P=Math.sqrt(.5644),{max:N,min:F,abs:w,exp:v,sin:D,cos:nt,hypot:q}=Math,tt=g=>g<0?0:g>1?1:g,Z=g=>g<=0?0:g>=1?1:g*g*(3-2*g),W=g=>v(-g*g),yt=(g,A,E,C)=>v(-g*g/(A*A)-E*E/(C*C));function ht(g){let A=(g.faceLength-100)*.0045,E=(g.browWidth-100)*.01,C=(g.noseCurve-50)*53e-5,R=(g.muzzleWidth-100)*.01,U=(g.jawWidth-100)*.01,$=g.nostril*.01;return function(K,it,G=null){let Q=K[it],_t=K[it+1],xt=K[it+2];if(Q<.876||xt<1.304)return;let dt=Q-1.01,Rt=xt-1.975,J=.66*dt-P*Rt,ot=P*dt+.66*Rt;if(ot<-.315||J<-.26)return;let rt=w(_t),at=_t<0?-1:1,B=Z((Q-.876)/.132)*Z((ot+.315)/.098),k=Z((ot+.14)/.205),Mt=W((J-.359)/.129)*Z((J-.158)/.126)*Z((.559-J)/.157),Ft=Z((J-.193)/.36),ft=yt(J-.154,.124,ot+.143,.101),ut=yt(J-.244,.088,ot+.04+(J-.22)*.18,.021),Et=yt(J-.299,.084,ot+.077+(J-.258)*.1,.035),vt=(1-Z((J-.163)/.248))*Z((ot+.141)/.156),Tt=W((J-.35)/.112),Vt=A*Ft,Ht=C*Mt*(.22+.78*k)-.108*U*ft;Ht+=.0065*W((J-.117)/.071)*k-.004*Tt*k;let ee=rt*(E*vt+R*Z((J-.282)/.247)+U*ft-.017*Tt);ee+=Z(rt/.083)*(.008*ut-.009*Et+.004*ft),ee+=Z(rt/.068)*(.005*yt(J-.089,.057,ot-.043,.027)-.006*yt(J-.025,.05,ot+.004,.047)),Ht+=Tt*k*(.0022*W((rt-.026)/.017)-9e-4*W(rt/.013));let ge=0;if(J>.405&&Q>1.19){let ae=(J-.56)/(.043*$),Qt=(.82*ot-.573*rt-.014-.006*ae+.011*ae*ae)/(.021*$*(.9+.3*tt(ae+.61))),Zt=q(ae,Qt),te=Z((.785*rt+.619*ot-.048)/.045)*Z((rt-.014)/.033),ve=(1-Z((Zt-.48)/.6))*te,Bt=W((Zt-1.14)/.29)*te,Be=(.007+.0022*tt(Qt))*Bt-.016*ve;Ht+=.619*Be,ee+=.785*Be,ee+=.009*($-1)*yt(J-.554,.078,ot-.042,.057);let _e=ot+.024+.013*W((J-.517)/.047)-.0038*W((J-.621)/.028)+.006*W(rt/.042),sn=Z((J-.501)/.067),Ke=sn*W(_e/(g.low?.011:.006)),Ve=Z((J-.628)/.044);if(ee+=(-.0032*Ke+.0015*sn*W((_e+.017)/.014))*Z(rt/.032)*(1-Ve),Vt+=Ve*(.004*W((_e-.015)/.014)-.0048*Ke-.006*W((ot+.058)/.039)),Ht+=.004*yt(J-.607,.036,ot+.084,.049),ge=N(ve,.25*Ke),G){let{mix:Ze}=G,Xe=Z((J-.416+.009*nt(62*rt+15*ot))/.167);Ze(61,51,49,Xe*.95),Ze(108,84,75,.25*sn*W((_e+.019)/.017)),Ze(41,32,30,Bt*.79),Ze(8,5,5,Z((1.16-Zt)/.34)*te),Ze(22,14,13,.69*sn*W(_e/(g.low?.006:.0032))),Ze(23,16,16,.56*yt(J-.512,.018,_e,.012))}}if(K[it]=Q+B*(.66*Vt+P*Ht),K[it+1]=_t+B*at*ee,K[it+2]=xt+B*(-P*Vt+.66*Ht),G){let{mix:ae,phase:Qt,skew:Zt,patch:te,coat:ve,mark:Bt}=G,Be=B*Z((J+.08)/.2);if(ae(53,34,27,Be*(.1*Et+.15*yt(J-.029,.043,ot+.007,.05))),ae(...ve,Be*.12*ut),ae(37,26,22,Be*.63*yt(J-.149,.055,ot-.046,.043)*Z((rt-.055)/.039)),Bt>0&&ot>.003&&J>.035){let _e=Zt+.0055*D(Qt+J*21)+.003*D(65*J+Qt)+.0014*D(123*J),sn=.002*D(175*J+81*_t+Qt)+.0015*nt(209*_t-72*J),Ke=_t+_e+sn,Ve=g.low?.016:.006,Ze=(Ur,mo)=>Z(.5+(mo-w(Ur))/Ve),Xe=Z((ot-.014)/.048),gn=1-w(J-.172+.13*_t)/(.061*te),an=Ze(Ke,gn*.045*te+.0034*nt(104*J+.4)+.002*D(127*_t)),hn=Ze(Ke-.008,.027*te*(1-((J-.576)/.052)**2)),Cn=Z((J-.077)/.084),ui=te*(1+.17*nt(J*25)+.13*D(48*J+Qt)),fi=an;(Bt===2||Bt===3)&&(fi=N(an,Cn*Ze(Ke,ui*(Bt===2?.013:.033))*Z(((Bt===2?.48:.63)-J)/.056))),Bt===4&&(fi=N(an,hn)),Bt===5&&(fi=N(an,Cn*Ze(Ke+.034*D(9*J-1),.019*ui)*Z((.587-J)/.06))),Bt===6&&(fi=hn),Bt===7&&(fi=Ze(Ke,.062*ui+.008)*Z((J-.051)/.046)*Z((.654-J)/.032));let Qn=Z((J-.505)/.092);ae(242-14*Qn,235-62*Qn,217-60*Qn,fi*Xe*(1-Z((ge-.01)/.13))*(1-Z((rt-.049)/.024)*Z((J-.486)/.032)))}return ge}}}var{abs:z,min:et,max:wt,sqrt:Wt,floor:jt,ceil:pt,sin:Dt,cos:Xt,PI:It}=Math;function ne(g){let A=g.length,E=[],C=[];for(let $=0;$<A-1;$++)E.push(g[$+1][0]-g[$][0]);function R($,K,it,G){let Q=((2*$+K)*it-$*G)/($+K);return Q*it<=0?0:it*G<0&&z(Q)>3*z(it)?3*it:Q}for(let $=1;$<=4;$++){let K=[],it=[];for(let G=0;G<A-1;G++)K[G]=((g[G+1][$]||0)-(g[G][$]||0))/E[G];it[0]=R(E[0],E[1],K[0],K[1]),it[A-1]=R(E[A-2],E[A-3],K[A-2],K[A-3]);for(let G=1;G<A-1;G++){let Q=2*E[G]+E[G-1],_t=E[G]+2*E[G-1];it[G]=K[G]*K[G-1]<=0?0:(Q+_t)/(Q/K[G-1]+_t/K[G])}C[$]=it}let U=new Float64Array(4);return function($){let K=0;for(;K<A-2&&g[K+1][0]<$;)K++;let it=et(1,wt(0,($-g[K][0])/E[K])),G=it*it*(3-2*it),Q=E[K]*it*(1-it)*(1-it),_t=E[K]*it*it*(it-1);for(let xt=1;xt<=4;xt++)U[xt-1]=(1-G)*(g[K][xt]||0)+G*(g[K+1][xt]||0)+C[xt][K]*Q+C[xt][K+1]*_t;return U}}function fe(g,A,E,C){let R=pt((E-A)/g)+1,U=pt(C/g)+1,$=pt(.4/g),K=2*$+1,it=U*K,G=new Float32Array(R*it).fill(.5),Q=new Float64Array($+1);function _t(Rt,J,ot,rt,at,B,k=0,Mt=.03,Ft=!1){let ft=k*It/180,ut=Xt(ft),Et=Dt(ft),vt=et(rt,at,B),Tt=Wt(ut*ut*rt*rt+Et*Et*B*B)+2*Mt,Vt=Wt(Et*Et*rt*rt+ut*ut*B*B)+2*Mt,Ht=wt(0,jt((Rt-Tt-A)/g)),ee=et(R-1,pt((Rt+Tt-A)/g)),ge=wt(0,jt((ot-Vt)/g)),ae=et(U-1,pt((ot+Vt)/g)),Qt=et($,pt((J+at+2*Mt)/g)),Zt=1/(4*Mt),te=Ft?-1:1;for(let ve=0;ve<=Qt;ve++){let Bt=(g*ve-J)/at;Q[ve]=Bt*Bt}for(let ve=Ht;ve<=ee;ve++){let Bt=A+ve*g-Rt;for(let Be=ge;Be<=ae;Be++){let _e=Be*g-ot,sn=(Bt*ut+_e*Et)/rt,Ke=(_e*ut-Bt*Et)/B,Ve=sn*sn+Ke*Ke,Ze=ve*it+Be*K+$;for(let Xe=0;Xe<=Qt;Xe++){let gn=(Wt(Ve+Q[Xe])-1)*vt,an=te*G[Ze+Xe];if(gn>=an+Mt)continue;let hn=wt(0,Mt-z(an-gn));G[Ze+Xe]=te*(et(an,gn)-Zt*hn*hn)}}}}function xt(Rt,J,ot,rt,at,B){let k=1/0,Mt=-1/0,Ft=1/0,ft=-1/0,ut=0;for(let te of at){ut=wt(ut,te[3]+(te[4]||0));for(let ve=1;ve<=2;ve++){let Bt=Rt+te[0]*ot-te[ve]*rt,Be=J+te[0]*rt+te[ve]*ot;k=et(k,Bt),Mt=wt(Mt,Bt),Ft=et(Ft,Be),ft=wt(ft,Be)}}let Et=B+.02,vt=ne(at),Tt=at[0][0],Vt=at[at.length-1][0],Ht=wt(0,jt((k-Et-A)/g)),ee=et(R-1,pt((Mt+Et-A)/g)),ge=wt(0,jt((Ft-Et)/g)),ae=et(U-1,pt((ft+Et)/g)),Qt=et($,pt((ut+Et)/g)),Zt=1/(4*B);for(let te=Ht;te<=ee;te++){let ve=A+te*g-Rt;for(let Bt=ge;Bt<=ae;Bt++){let Be=g*Bt-J,_e=ve*ot+Be*rt,sn=Be*ot-ve*rt,Ke=wt(Tt-_e,_e-Vt);if(Ke>B+g)continue;let Ve=vt(_e),Ze=(Ve[1]-Ve[0])*.5,Xe=Ve[2],gn=Ve[3],an=(sn-(Ve[0]+Ve[1])*.5)/Ze,hn=et(Ze,Xe),Cn=te*it+Bt*K+$;for(let ui=0;ui<=Qt;ui++){let fi=(g*ui-gn)/Xe,Qn=wt(Ke,(Wt(an*an+fi*fi)-1)*hn),Ur=G[Cn+ui];if(Qn>=Ur+B)continue;let mo=wt(0,B-z(Ur-Qn));G[Cn+ui]=et(Ur,Qn)-Zt*mo*mo}}}}function dt(Rt,J){let ot=[.085,.15,.205,.27,.42,.555,.645,.79],rt=[0,.092,.106,.16,.17,.085,.073,0];xt(0,0,0,-1,Rt.map(([at,B,k,Mt,Ft])=>{let ft=0;for(;ft<ot.length-2&&at>ot[ft+1];)ft++;let ut=et(1,wt(0,(at-ot[ft])/(ot[ft+1]-ot[ft]))),Et=1+rt[ft]+(rt[ft+1]-rt[ft])*ut,vt=.5*(k+B),Tt=.5*(k-B)*Et;return[-at,vt-Tt,vt+Tt,Mt*Et,Ft]}),J)}return{bulge:_t,section:xt,leg:dt,f:G,nx:R,ny:K,nz:U,plane:it,mid:$,x0:A,step:g}}function we({bulge:g,section:A,leg:E}){A(0,0,1,0,[[-.958,1.246,1.312,.036],[-.944,1.183,1.39,.081],[-.912,1.101,1.48,.177],[-.82,1.088,1.541,.218],[-.69,1.051,1.585,.237],[-.573,1.075,1.595,.241],[-.481,1.037,1.583,.238],[-.36,1.026,1.55,.245],[-.18,.963,1.526,.294],[.012,.893,1.531,.316],[.19,.885,1.58,.31],[.329,.913,1.627,.275],[.45,.941,1.613,.25],[.58,.996,1.56,.212],[.688,1.073,1.484,.187],[.776,1.147,1.387,.121],[.809,1.22,1.3,.054],[.819,1.248,1.258,.025]],.035),g(-.683,.13,1.313,.3,.151,.22,19,.071),g(-.751,.137,1.221,.262,.127,.195,-72,.068),g(-.638,.112,1.431,.269,.142,.136,13,.07),g(-.549,.166,1.188,.293,.115,.187,58,.072),g(-.759,.182,1.182,.258,.084,.132,-58,.044),g(.481,.191,1.342,.303,.121,.135,-57,.06),g(.409,.201,1.244,.245,.104,.113,-83,.055),g(.6,.194,1.252,.204,.11,.14,-37,.058),g(.561,.217,1.139,.214,.091,.13,51,.042),g(.464,.213,1.155,.205,.087,.101,69,.055),g(.677,.168,1.207,.167,.103,.112,50,.05),g(.667,.081,1.122,.171,.104,.099,41,.063),g(.59,.053,1.074,.149,.076,.089,33,.044),g(.715,.057,1.243,.139,.1,.135,32,.07),A(.474,1.544,.8,.6,[[-.265,-.256,.027,.136],[-.126,-.338,.103,.184],[-.014,-.401,.14,.202],[.087,-.385,.145,.2],[.21,-.306,.15,.177],[.345,-.237,.151,.145],[.483,-.183,.139,.114],[.586,-.14,.123,.098],[.69,-.092,.093,.087],[.768,-.058,.052,.045],[.785,-.01,.01,.01]],.068),g(.736,.091,1.646,.329,.057,.085,52,.035),g(.732,.102,1.511,.285,.064,.097,65,.031),g(.655,.105,1.706,.343,.041,.07,40,.032),g(.669,.14,1.445,.243,.068,.103,63,.031),g(.816,.038,1.445,.295,.107,.077,67,.06),g(.796,0,1.377,.219,.132,.095,62,.07);let C=.66,R=Wt(1-C*C),U=($,K,it,G,Q,_t,xt,dt,Rt=!1)=>g(1.01+C*$+R*K,it,1.975-R*$+C*K,G,Q,_t,xt-48.7,dt,Rt);A(1.01,1.975,C,-R,[[-.109,-.019,-.006,.019],[-.093,-.076,.027,.062],[-.054,-.128,.06,.088],[0,-.174,.086,.102],[.058,-.215,.098,.119],[.12,-.249,.106,.135],[.166,-.25,.108,.137],[.224,-.233,.101,.123],[.276,-.198,.092,.1],[.344,-.162,.085,.085],[.425,-.136,.078,.079],[.479,-.112,.076,.081],[.541,-.103,.082,.093],[.591,-.113,.079,.093],[.63,-.101,.066,.086],[.658,-.084,.041,.056],[.671,-.051,.016,.024],[.673,-.02,-.013,.009]],.031),U(.159,-.128,.079,.136,.068,.121,7,.027),U(.194,-.144,.064,.11,.081,.115,4,.028),U(.231,-.039,.091,.114,.035,.036,7,.021),U(.151,-.239,.149,.099,.019,.041,16,.026,!0),g(1.076,.038,1.583,.111,.155,.087,-33,.065,!0),U(.134,.05,.087,.075,.043,.037,-14,.021),U(.103,.055,.095,.055,.023,.021,13,.022),U(.153,.04,.14,.043,.018,.031,12,.008,!0),U(.575,.006,.062,.074,.045,.054,31,.016),U(.598,-.08,0,.058,.076,.047,-13,.02),U(.636,.022,0,.039,.079,.04,-18,.01),U(.563,.043,.062,.064,.044,.042,14,.023),E([[1.37,-.877,-.485,.104,.139],[1.194,-.886,-.407,.145,.153],[1.043,-.82,-.351,.132,.156],[.976,-.788,-.354,.121,.157],[.897,-.764,-.4,.104,.157],[.842,-.762,-.483,.09,.156],[.754,-.777,-.57,.069,.154],[.689,-.798,-.625,.063,.151],[.635,-.815,-.668,.053,.15],[.602,-.834,-.683,.054,.15],[.566,-.818,-.692,.059,.149],[.524,-.803,-.709,.05,.148],[.46,-.802,-.72,.037,.147],[.299,-.776,-.71,.03,.147],[.238,-.777,-.701,.031,.147],[.188,-.791,-.69,.046,.147],[.152,-.77,-.683,.044,.147],[.119,-.753,-.666,.034,.147],[.087,-.742,-.64,.042,.147],[.061,-.727,-.649,.044,.147],[.048,-.7,-.67,.02,.147]],.035),g(-.57,.169,.941,.209,.084,.11,39,.041),g(-.66,.17,.851,.167,.061,.081,59,.032),g(-.62,.167,1.045,.19,.077,.119,26,.035),g(-.788,.148,.387,.129,.025,.021,99,.008),g(-.73,.158,.214,.046,.032,.033,89,.009)}function Je({bulge:g,leg:A}){A([[1.391,.495,.574,.034,.172],[1.354,.413,.675,.086,.195],[1.24,.38,.755,.11,.198],[1.15,.348,.735,.118,.186],[1.026,.37,.653,.105,.184],[.962,.395,.641,.087,.172],[.913,.422,.633,.077,.163],[.843,.464,.643,.066,.154],[.747,.512,.65,.055,.15],[.672,.55,.655,.041,.147],[.627,.55,.665,.048,.147],[.593,.541,.67,.052,.147],[.563,.546,.662,.047,.147],[.51,.561,.65,.035,.147],[.435,.569,.647,.03,.147],[.316,.572,.646,.028,.147],[.235,.569,.649,.032,.147],[.187,.553,.658,.044,.147],[.159,.557,.667,.042,.147],[.12,.589,.69,.035,.147],[.083,.613,.711,.044,.147],[.061,.623,.709,.049,.147],[.047,.655,.687,.025,.147]],.061),g(.551,.175,.914,.199,.061,.075,-65,.039),g(.598,.152,.818,.162,.057,.06,-76,.018),g(.575,.149,.365,.135,.023,.017,89,.008),g(.608,.156,.198,.039,.033,.03,74,.009),g(.502,.208,1.094,.187,.077,.093,66,.044),g(.62,.169,1.105,.182,.077,.099,62,.054),g(.462,.185,1.034,.123,.08,.073,63,.045),g(.586,.18,.385,.127,.008,.007,89,.005,!0)}function be({f:g,nx:A,ny:E,nz:C,plane:R,mid:U,step:$}){let K=[];function it(G,Q,_t){let xt=g[G]<0;if(g[G+Q]<0===xt||g[G+_t]<0===xt||g[G+Q+_t]<0!==xt)return;let dt=xt?G+Q:G,Rt=xt?G+_t:G+Q+_t,J=g[dt]<g[Rt]?dt:Rt;g[J]=-.08*$,K.push(J)}for(let G=0;G<A-1;G++)for(let Q=0;Q<C-1;Q++){let _t=G*R+Q*E+U;for(let xt=0;xt<U;xt++,_t++){let dt=g[_t]<0;g[_t+1]<0!==dt&&(it(_t,1,R),it(_t,1,E)),g[_t+R]<0!==dt&&it(_t,R,E)}}for(;K.length;){let G=K.pop();for(let Q of[-1,1])for(let _t of[-1,1])(Q>0||G%E>U)&&(it(G,Q,_t*E),it(G,Q,_t*R)),it(G,Q*E,_t*R)}}var rn=Array.from({length:256},(g,A)=>{let E=[];for(let C=0;C<8;C++)for(let R of[1,2,4]){let U=C|R;C!==U&&(A>>C^A>>U)&1&&E.push(C,U)}return E});function H(g,A){let{f:E,nx:C,ny:R,nz:U,plane:$,mid:K,x0:it,step:G}=g,Q=new Int32Array($*2),_t=new Float32Array(8),{xyz:xt,quads:dt}=A;function Rt(J,ot,rt,at,B){let k=4*A.nq++;dt[k]=J,dt[k+1]=B?at:ot,dt[k+2]=rt,dt[k+3]=B?ot:at}for(let J=0;J<C-1;J++){let ot=(J&1)*$,rt=ot?$:-$;for(let at=0;at<U-1;at++){let B=J*$+at*R+K,k=E[B],Mt=E[B+$],Ft=E[B+R],ft=E[B+R+$];for(let ut=0;ut<K;ut++){let Et=E[++B],vt=E[B+$],Tt=E[B+R],Vt=E[B+R+$],Ht=k<0|(Mt<0)<<1|(Et<0)<<2|(vt<0)<<3|(Ft<0)<<4|(ft<0)<<5|(Tt<0)<<6|(Vt<0)<<7;if(Ht!==0&&Ht!==255){_t[0]=k,_t[1]=Mt,_t[2]=Et,_t[3]=vt,_t[4]=Ft,_t[5]=ft,_t[6]=Tt,_t[7]=Vt;let ee=rn[Ht],ge=0,ae=0,Qt=0;for(let sn=0;sn<ee.length;sn+=2){let Ke=ee[sn],Ve=ee[sn+1],Ze=_t[Ke],Xe=Ze/(Ze-_t[Ve]);ge+=Ke&1,ae+=Ke>>1&1,Qt+=Ke>>2,Ve-Ke===1?ge+=Xe:Ve-Ke===2?ae+=Xe:Qt+=Xe}let Zt=G*2/ee.length,te=A.nv++,ve=it+J*G+ge*Zt,Bt=ut*G+ae*Zt,Be=at*G+Qt*Zt;xt[te*3]=ve,xt[te*3+1]=Bt,xt[te*3+2]=Be;let _e=ot+at*R+ut;Q[_e]=te,k<0!=Mt<0&&(ut>0?Rt(te,Q[_e-1],Q[_e-1-R],Q[_e-R],k>=0):Rt(te,~te,~Q[_e-R],Q[_e-R],k>=0)),k<0!=Et<0&&Rt(te,Q[_e-R],Q[_e-R-rt],Q[_e-rt],k>=0),k<0!=Ft<0&&(ut>0?Rt(te,Q[_e-rt],Q[_e-1-rt],Q[_e-1],k>=0):Rt(te,Q[_e-rt],~Q[_e-rt],~te,k>=0))}k=Et,Mt=vt,Ft=Tt,ft=Vt}}}}function fn({xyz:g,quads:A,nv:E,nq:C},R){if(E*3>g.length||C*4>A.length)throw new RangeError("Sculpt grid overflow");let U=new Float32Array(E*6),$=new Uint32Array(C*8),K=0;for(let dt=0;dt<E;dt++){let Rt=dt*3,J=Rt+E*3;U[Rt]=U[J]=g[Rt],U[Rt+1]=g[Rt+1],U[J+1]=-g[Rt+1],U[Rt+2]=U[J+2]=g[Rt+2]}for(let dt=0;dt<C;dt++){let Rt=A[dt*4],J=A[dt*4+1],ot=A[dt*4+2],rt=A[dt*4+3];$[K++]=Rt,$[K++]=J<0?E+~J:J,$[K++]=ot<0?E+~ot:ot,$[K++]=rt<0?E+~rt:rt,J>=0&&ot>=0&&rt>=0&&($[K++]=Rt+E,$[K++]=rt+E,$[K++]=ot+E,$[K++]=J+E)}let it=new Float32Array(U.length),G=new Float32Array(2*E);for(let dt=0;dt<K;dt++)G[$[dt]]++;for(let dt=0;dt<G.length;dt++)G[dt]=1/G[dt];let Q=R>.022?2:4;for(let dt=0;dt<Q*2;dt++){it.fill(0);for(let J=0;J<K;J++){let ot=$[J]*3,rt=$[J&-4|J+1&3]*3;it[ot]+=U[rt],it[ot+1]+=U[rt+1],it[ot+2]+=U[rt+2]}let Rt=dt%2?-.565:.53;for(let J=0,ot=0;J<it.length;J+=3,ot++){let rt=G[ot];U[J]+=Rt*(rt*it[J]-U[J]),U[J+1]+=Rt*(rt*it[J+1]-U[J+1]),U[J+2]+=Rt*(rt*it[J+2]-U[J+2])}}let _t=new Uint32Array(K/2*3);function xt(dt,Rt){let J=3*dt,ot=3*Rt,rt=U[J]-U[ot],at=U[J+1]-U[ot+1],B=U[J+2]-U[ot+2];return rt*rt+at*at+B*B}for(let dt=0,Rt=0;dt<K;dt+=4){let J=$[dt],ot=$[dt+1],rt=$[dt+2],at=$[dt+3];if(xt(ot,at)<xt(J,rt)){let B=J;J=ot,ot=rt,rt=at,at=B}_t[Rt++]=J,_t[Rt++]=ot,_t[Rt++]=rt,_t[Rt++]=J,_t[Rt++]=rt,_t[Rt++]=at}return{positions:U,indices:_t}}function Ee(g){let A=pt(11.5/(g*g)),E={xyz:new Float32Array(A*3),quads:new Int32Array(A*4),nv:0,nq:0},C=fe(g,-1.055,1.555,2.135);return we(C),Je(C),be(C),H(C,E),fn(E,g)}function Te({positions:g,indices:A},E,C){let R=g.length/3,U=new Uint8Array(R),$=new Map,K=Array.from(g),it=[];for(let ot=0;ot<R;ot++){let rt=g[3*ot]-1.01,at=g[3*ot+2]-1.975;if(rt<-.13||at<-.61)continue;let B=.66*rt-.75127*at,k=.75127*rt+.66*at;E===0?U[ot]=+(k>-.103&&rt>-.05&&B>-.03):E===1?U[ot]=+(B>.453&&k>-.068||!C&&k>.049&&Math.abs(g[3*ot+1])<.064&&B>.073&&B<.485):U[ot]=+(B>.485&&k>-.044&&rt>.24&&(Math.abs(k+.026)<.018||Math.abs(g[3*ot+1])>.047&&k>.027&&B<.633&&B>.497))}function G(ot,rt){if(!(U[ot]&&U[rt]))return-1;let at=et(ot,rt)*R+wt(ot,rt);if($.has(at))return $.get(at);let B=K.length/3;$.set(at,B);for(let k=0;k<3;k++)K.push(.5*(g[ot*3+k]+g[rt*3+k]));return B}function Q(ot,rt,at,B){it.push(ot,B,at,B,rt,at)}function _t(ot,rt,at,B,k){it.push(B,rt,k,ot,B,at,at,B,k)}for(let ot=0;ot<A.length;ot+=3){let rt=A[ot],at=A[ot+1],B=A[ot+2],k=G(rt,at),Mt=G(at,B),Ft=G(B,rt);k>=0&&Mt>=0&&Ft>=0?it.push(rt,k,Ft,k,at,Mt,Ft,Mt,B,k,Mt,Ft):k>=0&&Mt>=0?_t(rt,at,B,k,Mt):Mt>=0&&Ft>=0?_t(at,B,rt,Mt,Ft):Ft>=0&&k>=0?_t(B,rt,at,Ft,k):k>=0?Q(rt,at,B,k):Mt>=0?Q(at,B,rt,Mt):Ft>=0?Q(B,rt,at,Ft):it.push(rt,at,B)}let xt=Float32Array.from(K),dt=Uint32Array.from(it),Rt=new Float32Array(xt.length),J=new Uint8Array(xt.length/3);for(let ot=0;ot<dt.length;ot++){let rt=dt[ot],at=dt[ot%3===2?ot-2:ot+1];if(!(rt<R&&!U[rt])){J[rt]++;for(let B=0;B<3;B++)Rt[3*rt+B]+=xt[3*at+B]-xt[3*rt+B]}}for(let ot=0;ot<J.length;ot++)if(J[ot]){let rt=(ot<R?.3:.51)/J[ot];for(let at=0;at<3;at++)xt[3*ot+at]+=rt*Rt[3*ot+at]}return{positions:xt,indices:dt}}function ue(g=.015){if(!Number.isFinite(g)||g<.007||g>.037)throw new RangeError("Horse step must be 0.007\u20130.037 m");let A=g>.022,E=Ee(g);for(let C=0;C<(A?2:3);C++)E=Te(E,C,A);return E}var{sin:De,cos:le,PI:I,abs:S,min:st,max:gt,sqrt:Ct,exp:St}=Math,ie=I*2,Ot=g=>gt(0,st(1,g)),Ut=g=>(g=Ot(g),g*g*(3-2*g)),me=(g,A)=>[g[0]*A,g[1]*A,g[2]*A],Pt=(g,A,E)=>[g[0]+E*(A[0]-g[0]),g[1]+E*(A[1]-g[1]),g[2]+E*(A[2]-g[2])],Yt=([g,A,E])=>{let C=1/Ct(g*g+A*A+E*E||1);return[g*C,A*C,E*C]},ce=([g,A,E],[C,R,U])=>[A*U-E*R,E*C-g*U,g*R-A*C],de=(g,A)=>[g[0]-A[0],g[1]-A[1],g[2]-A[2]],Kt=(g,A)=>[g[0]+A[0],g[1]+A[1],g[2]+A[2]];function Re(g){let A=g>>>0;return(E,C)=>{A=A+2654435769|0;let R=Math.imul(A^A>>>16,569420461);return R=Math.imul(R^R>>>15,1935289751),E+(C-E)*((R^R>>>15)>>>0)/4294967296}}function xe(g,A,E){let C=1;for(;C<A.length-1&&g>A[C];)C++;let R=Ot((g-A[C-1])/(A[C]-A[C-1]));return E[C-1]+(E[C]-E[C-1])*R}var ze=new Map;function V(g){return ze.has(g)||ze.set(g,Array.from({length:g},(A,E)=>[le(ie*E/g),De(ie*E/g)])),ze.get(g)}function kt(g,A,E,C,R,U=1,$=0){g.positions.push(A,E,C),g.colors.push(mt(R[0]*U),mt(R[1]*U),mt(R[2]*U)),g.boneAt&&g.boneAt.push($)}function mt(g){return st(255,gt(0,Math.round(g)))}function At(g,A,E,C,R=!1,U=!1){let $=g.indices;for(let K=0;K<C-1;K++)for(let it=0;it<E-(U?1:0);it++){let G=A+K*E+it,Q=it===E-1?G-it:G+1;R?$.push(G,Q+E,Q,G,G+E,Q+E):$.push(G,Q,Q+E,G,Q+E,G+E)}}function O(g,A,E,C,R,U,$,K=1){let it=A.length,G=g.positions.length/3,Q=U,_t=R?V(R):[[-1,0],[0,.24],[1,0]];for(let xt=0;xt<it;xt++){let dt=Yt(de(A[st(it-1,xt+1)],A[gt(0,xt-1)])),[Rt,J,ot]=A[xt],rt=E[xt],at=xt/(it-1);if(!Q){let[ut,Et,vt]=dt.map(S);Q=ut<st(Et,vt)?[1,0,0]:Et<vt?[0,1,0]:[0,0,1]}let B=Yt(ce(dt,Q)),k=Yt(ce(B,dt));Q=k;let Mt=R?k:B,Ft=R?B:me(k,-1),ft=0;for(let[ut,Et]of _t){let vt=ut*rt,Tt=Et*rt*K,Vt=$?.8+.28*Ut(at*3.2)+.08*at+.07*Et:1;kt(g,Rt+vt*Mt[0]+Tt*Ft[0],J+vt*Mt[1]+Tt*Ft[1],ot+vt*Mt[2]+Tt*Ft[2],C,Vt,$?$[xt]:0),R||g.uv.push(.005+.495*ft++,.004+.991*at)}}At(g,G,R||3,it,!1,!R)}var bt=g=>St(-g*g);function Lt(g,A,E,C,R,U){let $=(U.earLength??100)/100,K=((U.earTilt??50)-50)/50,it=.24-.29*K,G=.33-.19*K,Q=le(G),_t=De(G),xt=U.field31?22:E?14:36,dt=U.field31?15:E?10:24,Rt=g.positions.length/3,J=Pt(me(C,.74),[58,42,33],.13),ot=Pt(me(C,.76),[157,113,85],.34),rt=Pt(me(C,.6),[132,85,60],.67),at=Pt(me(C,.3),[40,29,22],.63);function B(k,Mt,Ft){let ft=xe(k,[0,.12,.22,.36,.47,.65,.76,.89,.96,1],[.016,.025,.033,.038,.039,.033,.025,.014,.006,4e-4])*(.72+.28*$),ut=Ut((k-.07)/.29)*Ut((1.05-k)/.27),Et=ft*(Mt*(.79+.04*De(I*k))-1.26*ut*Ut((Mt-.24)/.71)),vt=ft*Ft,Tt=k*(.184*$+.019),Vt=.028*k*k-.028*k**4;return[.974+Tt*(.245+.12*K)+.011*De(3*k)+Et*Q-vt*_t,A*(.061+Tt*it+Vt+vt*Q+Et*_t),1.993+Tt*(.973-.5*it**2)-Et*.23-vt*it]}for(let k=0;k<dt;k++){let Mt=k/(dt-1);for(let[Ft,ft]of V(xt)){let[ut,Et,vt]=B(Mt,Ft,ft),Tt=Pt(J,at,Ut((Mt-.47)/.47));Tt=Pt(Tt,rt,Ut((Ft-.02)/.62)*Ut((Mt-.07)/.19)),Tt=Pt(Tt,ot,bt((Ft-.32)/.18)*Ut((Mt-.12)/.25)*Ut((1-Mt)/.24)*.91),Tt=Pt(Tt,[35,22,18],Ut((Ft-.57)/.4)*Ut((Mt-.04)/.21)*(.96-.62*Mt));let Vt=(.78+.22*Ut(Mt/.25))*(.94+.05*le(9*ft+2*Mt)+R(-.025,.025));kt(g,ut,Et,vt,Tt,Vt)}}if(At(g,Rt,xt,dt,A<0),!E)for(let k=0;k<88;k++){let Mt=R(.18,.91),Ft=k%2?1:-1,ft=R(.38,.83),ut=Ft*Ct(1-ft*ft),Et=R(.003,.013)*De(I*Mt),vt=B(Mt,ft,ut),Tt=Kt(vt,[.0035,A*(-.25*Ft+.14)*Et,Et*.63]),Vt=Kt(vt,[.005,A*(-.59*Ft+.14)*Et,Et]),Ht=Pt(rt,[165,137,107],R(.015,.2));O(g,[vt,Tt,Vt],[25e-5,15e-5,35e-6],Ht,3,[0,0,1])}}var he=[[93,54,29],[136,83,43],[113,112,75],[109,157,186]];function Ue(g,A,E,C,R,U={}){let $=Re(R+A*1023),K=g("Velvet","poll"),it=g("Iris","poll"),G=g("Light","poll");Lt(g("Velvet",A>0?"earL":"earR"),A,E,C,$,U);let Q=(U.eyeSize??100)/100,_t=he[U.iris]||he[0],xt=U.field31?34:E?24:64,dt=U.field31?13:E?8:25,Rt=R%311*.212;function J(ft,ut){return[28.8*ft,(ut>=0?14.6:12.1)*ut*(.7+.3*S(ut))*(1-.1*ft)-1.35*ft*ft*ft]}function ot(ft,ut,Et){let vt=Q*ft,Tt=ut*Q,Vt=E?123.2-.011*vt+.003*vt*vt-.016*gt(0,vt)**2-4.6*Ut((vt+13)/23)-.017*gt(0,Tt+.46*vt-9)**2-.0015*Tt*Tt-.055*Tt:123.5-.044*vt-.00115*vt*vt-.017*gt(0,vt-10)**2+.065*Tt-.002*Tt*Tt-(3.6+gt(0,Tt)*.19)*Ut((vt-15)/22);return[1.143+vt*.001,A*(Vt+Et*Q)*.001,1.889+.001*(Tt-.136*vt)]}function rt(ft,ut){return 10.9-.0092*ft*ft-.028*ut*ut}let at=it.positions.length/3;for(let ft=0;ft<dt;ft++){let ut=2e-4+.9998*ft/(dt-1);for(let[Et,vt]of V(xt)){let[Tt,Vt]=J(Et,vt),Ht=ut*Tt,ee=ut*Vt,ge=Ht-3.18,ae=ee-.16*Ht,Qt=Math.atan2(ae,ge),Zt=Math.hypot(ge*.93,ae),te=.89+.105*De(52*Qt+Rt+.15*Zt)+.085*le(33*Qt-.27*Zt)+.05*De(80*Qt+Zt*.2),ve=1-Ut((Zt-15.8)/5.2),Bt=.68+.35*bt((Zt-11.8)/4.8),Be=me(_t,te*Bt*(.52+.41*Ut((-ee+6)/13))),_e=Pt([29,19,16],Be,ve),sn=(S(ge/14.3)**2.45+S((ae+.09*ge)/6.35)**2.45)**(1/2.45);_e=Pt([6,6,7],_e,Ut((sn-.9)/.21)),_e=Pt(_e,[112,132,149],.2*bt((ae-4+.015*ge*ge)/3.8)*bt((ge+2)/17)),_e=me(_e,1-(.49+.31*vt)*Ut((ut-.68)/.35)),kt(it,...ot(Ht,ee,rt(Ht,ee)),_e)}}At(it,at,xt,dt,A<0);let B=Pt(me(C,.6),[52,35,27],.21),k=Pt(me(C,.24),[31,24,23],.74),Mt=E?[0,2,4,6]:[0,1,2,3,4,5,6],Ft=K.positions.length/3;for(let ft of Mt)for(let[ut,Et]of V(xt)){let[vt,Tt]=J(ut,Et),Vt=rt(vt,Tt),Ht=Et>0,ee=[0,.68,1.55,3.2,4.8,6.4,12.5][ft],ge=[Vt-.12,Vt+.63,Vt+1.22,Vt-.94,Vt-3.43,Vt-3.15,-9][ft],ae=[[20,12,12],[42,29,24],k,[27,16,15],me(B,.6),me(B,.77),me(C,.68)][ft],Qt=ee*(Ht?1:.8),Zt=Pt(ae,me(C,.57),Ut((ft-2)/3)*Ut((ut-.38)/.5));kt(K,...ot(vt+ee*ut*(.68-.24*ut),Tt+Qt*Et,ge),Zt,.91+.15*S(Et))}if(At(K,Ft,xt,Mt.length,A<0),!E)for(let ft=0;ft<43;ft++){let ut=$(.25,2.97),Et=le(ut),vt=De(ut),[Tt,Vt]=J(Et,vt),Ht=ot(Tt+.8*Et,Vt+.8*vt,rt(Tt,Vt)+1),ee=$(.005,.011)*(.43+.62*vt),ge=$(-.65,-.24)+.24*Et;O(K,[Ht,Kt(Ht,[ge*ee*.42,A*ee*.68,-ee*.04]),Kt(Ht,[ge*ee,A*ee,ee*.31])],[59e-5,38e-5,33e-6],[19,15,13],3,[1,0,0])}for(let[ft,ut,Et,vt]of[[-4.3,3.9,3.25,1.77],[1.87,4.6,1.06,.97]]){let Tt=E?7:14,Vt=G.positions.length/3;for(let Ht of[.001,1])for(let[ee,ge]of V(Tt)){let ae=ft+ee*Et*Ht,Qt=ut+(ge*vt+.32*ee)*Ht;kt(G,...ot(ae,Qt,rt(ae,Qt)+.53),[223,225,228])}At(G,Vt,Tt,2,A<0)}}var{sin:Jt,cos:Qe,PI:on,abs:xn,min:dn,max:Ye,sqrt:An,exp:Si}=Math,En=on*2,Nn=g=>Ye(0,dn(1,g)),Tn=g=>(g=Nn(g),g*g*(3-2*g)),pn=(g,A)=>[g[0]*A,g[1]*A,g[2]*A],kn=([g,A,E])=>{let C=1/An(g*g+A*A+E*E||1);return[g*C,A*C,E*C]},Fi=([g,A,E],[C,R,U])=>[A*U-E*R,E*C-g*U,g*R-A*C],co=(g,A)=>[g[0]-A[0],g[1]-A[1],g[2]-A[2]],ho=(g,A)=>[g[0]+A[0],g[1]+A[1],g[2]+A[2]];function Pr(g){let A=g>>>0;return(E,C)=>{A=A+2654435769|0;let R=Math.imul(A^A>>>16,569420461);return R=Math.imul(R^R>>>15,1935289751),E+(C-E)*((R^R>>>15)>>>0)/4294967296}}function T(g,A,E){let C=1;for(;C<A.length-1&&g>A[C];)C++;let R=Nn((g-A[C-1])/(A[C]-A[C-1]));return E[C-1]+(E[C]-E[C-1])*R}function X(){let g=new Uint8Array(524288),A=Pr(502);for(let E=0;E<g.length;E+=4)g[E]=g[E+1]=g[E+2]=255;for(let E=0;E<77;E++){let C=A(-.95,.95),R=A(.83,1.15)-xn(C)*.12,U=A(0,En),$=A(0,En),K=A(.009,.031),it=Math.round(A(216,255));for(let G=0;G<512;G++){let Q=G/511;if(Q>=R)break;let _t=127.5*(1+C+.045*Jt(9*Q+U)+.07*Q*Jt(5*Q+$)),xt=127.5*K*Nn((R-Q)*5);for(let dt=Ye(3,Math.floor(_t-xt));dt<=dn(252,Math.ceil(_t+xt));dt++){let Rt=Math.round(255*Nn(xt-xn(dt-_t)+.44)),J=4*(dt+256*G);g[J+3]>=Rt||(g[J]=g[J+1]=g[J+2]=it,g[J+3]=Rt)}}}return{data:g,width:256,height:512}}var lt=new Map;function ct(g){return lt.has(g)||lt.set(g,Array.from({length:g},(A,E)=>[Qe(En*E/g),Jt(En*E/g)])),lt.get(g)}function Y(){let g=new Map;function A(E,C){let R=E+"-"+C;if(!g.has(R)){let U={material:E,tag:C,positions:[],colors:[],indices:[]};E==="Cards"&&(U.uv=[]),(C==="tail"||C==="mane")&&(U.boneAt=[]),(E==="Mane"||E==="Cards")&&(U.hair27=[]),g.set(R,U)}return g.get(R)}return{part:A,groups:g}}function Nt(g,A,E,C,R,U=1,$=0,K=0,it=0){g.hair27&&g.hair27.push(K,it),g.positions.push(A,E,C),g.colors.push(qt(R[0]*U),qt(R[1]*U),qt(R[2]*U)),g.boneAt&&g.boneAt.push($)}function qt(g){return dn(255,Ye(0,Math.round(g)))}function se(g,A,E,C,R=!1,U=!1){let $=g.indices;for(let K=0;K<C-1;K++)for(let it=0;it<E-(U?1:0);it++){let G=A+K*E+it,Q=it===E-1?G-it:G+1;R?$.push(G,Q+E,Q,G,G+E,Q+E):$.push(G,Q,Q+E,G,Q+E,G+E)}}function re(g,A,E,C,R,U){let $=g.positions.length/3;Nt(g,C[0],C[1],C[2],R);for(let K=0;K<E;K++)g.indices.push(A+K,A+(K+(U?1:E-1))%E,$)}function pe(g,A,E,C,R,U,$,K=1,it=0,G=0){let Q=A.length,_t=g.positions.length/3,xt=U,dt=R?ct(R):[[-1,0],[0,.24],[1,0]];for(let Rt=0;Rt<Q;Rt++){let J=kn(co(A[dn(Q-1,Rt+1)],A[Ye(0,Rt-1)])),[ot,rt,at]=A[Rt],B=E[Rt],k=Rt/(Q-1);if(!xt){let[vt,Tt,Vt]=J.map(xn);xt=vt<dn(Tt,Vt)?[1,0,0]:Tt<Vt?[0,1,0]:[0,0,1]}let Mt=kn(Fi(J,xt)),Ft=kn(Fi(Mt,J));xt=Ft;let ft=R?Ft:Mt,ut=R?Mt:pn(Ft,-1),Et=0;for(let[vt,Tt]of dt){let Vt=vt*B,Ht=Tt*B*K,ee=$?.8+.28*Tn(k*3.2)+.08*k+.07*Tt:1;Nt(g,ot+Vt*ft[0]+Ht*ut[0],rt+Vt*ft[1]+Ht*ut[1],at+Vt*ft[2]+Ht*ut[2],C,ee,$?$[Rt]:0,it,G*Tn((k-.11)/.83)),R||g.uv.push(.005+.495*Et++,.004+.991*k)}}se(g,_t,R||3,Q,!1,!R)}function Se(g,A,E){let C=[[0,.059,.052,0,60],[.003,.062,.055,0,82],[.008,.062,.055,0,77],[.01,.061,.054,0,58]],R=[[.007,.059,.053,0,46],[.012,.064,.057,-.001,55],[.024,.063,.055,-.005,49],[.057,.057,.051,-.021,69],[.072,.053,.048,-.03,58],[.078,.05,.046,-.031,36],[.082,.052,.046,-.032,30],[.09,.043,.039,-.034,29]];for(let U of["FL","FR","HL","HR"]){let[$,K]=A[U+"_hoof"];for(let it of["Shoe","Horn"]){let G=U+"_coronet",Q=g(it,G),_t=E?12:32,xt=it==="Shoe"?C:E?[R[0],R[1],R[3],R[4],R[6],R[7]]:R,dt=Q.positions.length/3;for(let[Rt,J,ot,rt,at]of xt){let B=0;for(let[k,Mt]of ct(_t)){let Ft=En*B++/_t;Nt(Q,$+rt+J*k,K+ot*Mt*(1-.1*k),Rt,[1.17,1.025,.873],at*(1+.055*Jt(14*Ft)+.044*Qe(11*Ft)))}}se(Q,dt,_t,xt.length);for(let Rt of[0,xt.length-1])re(Q,dt+_t*Rt,_t,[$+xt[Rt][3],K,xt[Rt][0]],[53,45,38],Rt>0)}}}function oe(g,A,E,C){if(E)return;let R=Pr(C+A*1023),U=g("Velvet","poll");for(let $=0;$<17;$++){let K=R(.566,.63),it=R(.025,.063),G=-.085-.024*(1-it/.063),Q=[1.01+.66*K+.7513*G,A*it,1.975-.7513*K+.66*G];pe(U,[Q,ho(Q,[-.008,A*.022,-.026]),ho(Q,[R(-.016,.018),A*R(.028,.042),R(-.053,-.034)])],[63e-5,35e-5,3e-5],[63,47,37],3)}}function Oe(g){let A=Array.from({length:8},(C,R)=>g["tail"+R]),E=A.map((C,R)=>pn(co(A[dn(R+1,7)],A[Ye(0,R-1)]),R===0||R===7?1:.5));return C=>{let R=dn(6,Math.floor(C)),U=C-R,$=A[R],K=A[R+1],it=E[R],G=E[R+1],Q=3*(K[0]-$[0])-2*it[0]-G[0],_t=3*(K[2]-$[2])-2*it[2]-G[2],xt=2*($[0]-K[0])+it[0]+G[0],dt=2*($[2]-K[2])+it[2]+G[2],Rt=$[0]+U*(it[0]+U*(Q+U*xt)),J=$[2]+U*(it[2]+U*(_t+U*dt)),ot=it[0]+U*(2*Q+3*U*xt),rt=it[2]+U*(2*_t+3*U*dt),at=1/An(ot*ot+rt*rt);return[Rt,$[1]+U*(K[1]-$[1]),J,-rt*at,ot*at]}}var $e=[1.651,1.666,1.691,1.722,1.75,1.782,1.813,1.845,1.875,1.9,1.925,1.95,1.971,1.991,2.018,2.048,2.06];function nn(g,A,E,C,R,U,$,K,it=!1){let G=Oe(A),Q=Array.from({length:6},(B,k)=>A["crest"+k][0]),_t=B=>Pr(C^Math.imul(B+31,2246822507)),xt=(B,k)=>g(k?"Cards":"Mane",B),dt=pn(R,.96);for(let B=0;B<218;B++){if(it){if(!(B<12||B>=16&&B<67&&B%2===0||B>=67&&B%4===0))continue}else if(E&&!(B<8||B>=16&&B<67&&B%3===0||B>=67&&B%7===0))continue;let k=_t(B),Mt=B<9,Ft=B>=16&&B<67,ft=E?11:Mt?17:21,ut=Ft?0:B<16?E?4:5:3,Et=dn(1.17,(Mt?k(.77,.932):k(.731,1.063))*$),vt=B*2.399963,Tt=k(0,En),Vt=Mt?k(.012,.046):k(.04,.098),Ht=B>105&&B<135?k(.015,.083):B>=135?k(.016,.065):0,ee=k(-.6,1.5),ge=pn(dt,k(.76,1.52)),ae=(Mt?k(.023,.036):B<16?k(.012,.024):Ft?k(.016,.041):k(76e-5,.0022))*(it?1.1:E?1.24:1),Qt=[],Zt=[],te=[];for(let ve=0;ve<=ft;ve++){let Bt=ve/ft,Be=Bt*(1+(Et-1)*Tn(Bt/.8)),_e=7*Be,[sn,Ke,Ve,Ze,Xe]=G(_e),gn=vt+.38*Jt(8.1*Be+Tt)+.23*Be*Jt(16*Be+Tt*1.86),an=Vt*(.31+.6*Jt(on*.9*Bt)+.23*Bt)+.016*Bt*Jt(10*Be+Tt);an+=Ht*(B<135?Bt*Bt:Jt(2.4*Bt)*Bt)+.011*Bt*Jt(21*Be+Tt);let hn=an*Qe(gn);Qt.push([sn+Ze*hn-.043*Bt*Bt*Bt*ee+.049*(1-Tn(Bt/.123)),Ke+an*Jt(gn)+.019*Jt(14*Be+Tt)*Bt,Ve+Xe*hn]),Zt.push(ae*T(Bt,[0,.2,.54,.78,1],[.73,1.08,.94,.55,.008])),te.push(dn(7,_e))}pe(xt("tail",Ft),Qt,Zt,ge,ut,Ft?[Qe(vt),Jt(vt),0]:[0,1,0],te,Ft?1:.75,1+B%2,Mt?.17:B<16?.36:k(.32,1))}let Rt=B=>{let k=(B-.34)/.04,Mt=Math.floor(k),Ft=k-Mt;return $e[Mt]*(1-Ft)+$e[Mt+1]*Ft};function J(B,k,Mt,Ft,ft,ut=1,Et=0){let vt=Tn((B-.392)/.116)*Tn((.962-B)/.102),Tt=k*1.93,Vt=.031+.02*vt,Ht=.012*Qe(Tt)-(.1+.019*vt)*k+1.8*Et*(1-k)-.01*Jt(5*k+39*B)*k+Ft*Jt(2.2*k),ee=B-(.143+.046*U)*k**1.13-.009*Jt(6*k+40*B)*k,ge=Rt(B)-.026+Et*(1-k)+Vt*Jt(3.42*k)-ft*k**2.1+.004*Jt(B*109+5*k)*Jt(3.14*k)+Mt*Jt(3.14*k)-.038*(1-vt);return[ee,ut*Ht,ge]}let ot=B=>T(B,Q,[0,1,2,3,4,5]),rt=it?137:E?88:218,at=it?12:E?11:16;for(let B=0;B<rt;B++){let k=_t(810+B),Mt=.411+.53*((.61803399*B+.43)%1),Ft=k(.003,.0085),ft=pn(dt,k(.89,1.66)),ut=xt("mane",!0),Et=ut.positions.length/3,vt=k(.002,.024),Tt=k(-.04,.017),Vt=k(.099,.188)*U,Ht=B%5<2?-1:1,ee=k(.53,1),ge=k(.73,1.03),ae=k(-.017,.003);for(let Qt=0;Qt<=at;Qt++){let Zt=Qt/at,te=1-.96*Zt*Zt;for(let ve=-1;ve<2;ve++){let Bt=Mt+ve*Ft*te;Nt(ut,...J(Bt,Zt*ge,vt-.001*ve*ve,Tt,Vt,Ht,ae),ft,.68+.4*Jt(2.5*Zt),ot(Bt),B%2,ee*Tn((Zt-.11)/.83)),ut.uv.push(.5+.49*ve,.004+.991*Zt)}}se(ut,Et,3,at+1,!1,!0)}for(let B=0;B<(it?76:E?41:162);B++){let k=_t(1120+B),Mt=k(.405,.95),Ft=k(.009,.029),ft=k(-.034,.034),ut=k(.092,.189)*U,Et=[],vt=[],Tt=[],Vt=k(.63,1.07),Ht=k(-.018,.006);for(let ee=0;ee<=at;ee++)Et.push(J(Mt,ee/at*Vt,Ft,ft,ut,B%5<2?-1:1,Ht)),vt.push(82e-5*(1-.98*(ee/at)**2)),Tt.push(ot(Mt));pe(xt("mane",!1),Et,vt,pn(dt,k(.89,1.82)),3,[1,0,0],Tt,1,B%2,k(.71,1))}for(let B=0;B<(it?39:E?22:93);B++){let k=_t(1550+B),Mt=k(.435,.936),Ft=B%2?-1:1,ft=k(.049,.086),ut=k(.059,.126),Et=k(.03,.066),vt=k(.044,.083),Tt=[],Vt=[],Ht=[],ee=k(47e-5,.00125),ge=E?5:8;for(let ae=0;ae<=ge;ae++){let Qt=ae/ge;Tt.push([Mt-ut*Qt**1.4,Ft*(.009+ft*Qt),Rt(Mt)-.036+Et*Jt(2.78*Qt)-vt*Qt*Qt]),Vt.push(ot(Mt)),Ht.push(ee*(1.02-Qt*Qt))}pe(xt("mane",!1),Tt,Ht,pn(dt,k(.78,1.52)),3,[1,0,0],Vt,1,B%2,k(.16,.41))}for(let B=0;B<92;B++){if(E&&!(B<6||B%4===0))continue;let k=_t(600+B),Mt=B>=8&&B<48,Ft=B<8?4:Mt?0:3,ft=E?7:13,ut=k(0,En),Et=k(-.047,.044),vt=K===1?-.069:K===2?.069:K===3?Et<0?-.087:.087:K===4?-.031:-.014,Tt=([.074,.159,.159,.161,.264][K]||.132)*k(.7,1.18)*(.76+.24*U),Vt=k(.006,.015),Ht=k(.005,.021),ee=(B<8?.0042:Mt?k(.005,.013):k(5e-4,.00155))*(E?1.31:1),ge=[],ae=[];for(let Qt=0;Qt<=ft;Qt++){let Zt=Qt/ft,te=-.061+(Tt+.061)*Zt,ve=Et*(1-.31*Zt)+vt*Tn(Zt)*(.87+.2*Jt(ut))+Vt*Jt(6*Zt+ut)*Jt(2.7*Zt),Bt=T(te,[-.061,-.018,.032,.094,.154,.212,.35],[.015,.076,.094,.106,.109,.104,.086])*An(Ye(.08,1-(ve/.141)**2))+.006*Tn(Zt*5)+Ht*Jt(on*Zt)**.8+.004*Jt(Zt*9+ut)*Zt;ge.push([1.01+.66*te+.75127*Bt,ve,1.975-.75127*te+.66*Bt]),ae.push(ee*(.015+Ye(0,1-Zt**1.5)**.82))}pe(xt("poll",Mt),ge,ae,pn(dt,k(.6,1.19)),Ft,Mt?[.751,0,.66]:[0,1,0],null,.78,Et<0?0:1,k(.63,1))}}function Fn(g,A={}){let{part:E,groups:C}=Y(),{seed:R=7118,low:U=!1,hair:$=[35,24,21],coat:K=[140,68,42],mane:it=1,tail:G=1}=A;Se(E,g,U);for(let Q of[-1,1])Ue(E,Q,U,K,R,A),oe(E,Q,U,R);return nn(E,g,U,R,$,Ye(.75,dn(1.35,it)),Ye(.85,dn(1.15,G)),A.bang||0,A.field31),[...C.values()]}var{PI:ke,sin:$t,cos:Ie,atan2:We,max:jn,min:ji,abs:Xn,sqrt:Ws,hypot:tn,floor:ri}=Math,fs=2*ke,qn=ke/180,bi=g=>jn(0,ji(1,g)),hi=g=>(g=bi(g),g*g*(3-2*g)),Xs=(g,A)=>[g[0]+A[0],g[1]+A[1],g[2]+A[2]],Lr=(g,A)=>[g[0]-A[0],g[1]-A[1],g[2]-A[2]],vh=(g,A)=>[g[0]*A[0]+g[1]*A[1]+g[2]*A[2],g[3]*A[0]+g[4]*A[1]+g[5]*A[2],g[6]*A[0]+g[7]*A[1]+g[8]*A[2]];function md(g,A){let E=new Array(9);for(let C=0;C<9;C+=3)for(let R=0;R<3;R++)E[C+R]=g[C]*A[R]+g[C+1]*A[R+3]+g[C+2]*A[R+6];return E}var gd=g=>[Ie(g),0,$t(g),0,1,0,-$t(g),0,Ie(g)],_d=g=>[Ie(g),-$t(g),0,$t(g),Ie(g),0,0,0,1];function yh(g,A){let E=g[1]*A[2]-g[2]*A[1],C=g[2]*A[0]-g[0]*A[2],R=g[0]*A[1]-g[1]*A[0],U=tn(...g)*tn(...A)+g[0]*A[0]+g[1]*A[1]+g[2]*A[2],$=2/(E*E+C*C+R*R+U*U);return[1-$*(C*C+R*R),$*(E*C-R*U),$*(E*R+C*U),$*(E*C+R*U),1-$*(E*E+R*R),$*(C*R-E*U),$*(E*R-C*U),$*(C*R+E*U),1-$*(E*E+C*C)]}var Mh={Walk:[1.08,1.55],Trot:[.72,3.5],Canter:[.61,6.4],Gallop:[.438,15]},Mv=Object.keys(Mh),xd=["FL","FR","HL","HR"],ds={pelvis:[-.56,1.34],spine:[-.04,1.31],withers:[.36,1.52],neck:[.72,1.74],poll:[1.01,1.975],muzzle:[1.397,1.525]},vd={shoulder:[.68,1.22],elbow:[.44,.962],knee:[.615,.582],fetlock:[.612,.182],coronet:[.664,.082],hoof:[.695,0]},yd={hip:[-.602,1.335],stifle:[-.377,.922],hock:[-.762,.553],fetlock:[-.738,.18],coronet:[-.683,.08],hoof:[-.651,0]},mn={},ps={},Fa={};function Oa(g){for(let A=1;A<g.length;A++)ps[g[A]]=g[A-1],Fa[g[A-1]]=g[A]}for(let[g,[A,E]]of Object.entries(ds))mn[g]=[A,0,E];Oa(Object.keys(ds));for(let g of xd){let A=g[0]==="F",E=A?vd:yd,C=Object.keys(E).map(R=>g+"_"+R);for(let[R,[U,$]]of Object.entries(E))mn[g+"_"+R]=[U,g[1]==="L"?.147:-.147,$];Oa(C),ps[C[0]]=A?"withers":"pelvis"}var Sv=Object.keys(mn),Ba=[[-.897,1.461],[-1.039,1.404],[-1.103,1.258],[-1.126,1.067],[-1.132,.874],[-1.139,.686],[-1.158,.511],[-1.206,.353]];Ba.forEach(([g,A],E)=>mn["tail"+E]=[g,0,A]),Oa(Ba.map((g,A)=>"tail"+A)),ps.tail0="pelvis";var za=[1.651,1.666,1.691,1.722,1.75,1.782,1.813,1.845,1.875,1.9,1.925,1.95,1.971,1.991,2.018,2.048,2.06],Sh=[.391,.511,.641,.761,.868,.95];Sh.forEach((g,A)=>{let E=(g-.34)/.04,C=ri(E);mn["crest"+A]=[g,0,za[C]+(E-C)*(za[C+1]-za[C])-.02],ps["crest"+A]=A<3?"withers":"neck"}),mn.earL=[.991,.069,2.016],mn.earR=[.991,-.069,2.016],ps.earL=ps.earR="poll",b(mn,ps);var bv=Object.keys(mn);function Dr(g,A=null,E=null){let C=A==null,R=g.length-(C?1:0),U=g[0].length-1,$=g.map(at=>at[0]),K=$.slice(1).map((at,B)=>at-$[B]),it=g.map(at=>at.slice(1)),G=R-1,Q=new Float64Array(R),_t=new Float64Array(R),xt=new Float64Array(R),dt=C?K[G]:0;for(let at=0;at<R;at++){let B=2*((at?K[at-1]:dt)+(K[at]||0));(!at||at===G)&&(B-=dt),_t[at]=at?K[at-1]*Q[at-1]:0,Q[at]=1/(B-(at?_t[at]*K[at-1]:0))}function Rt(at){for(let B=1;B<R;B++)at[B]-=_t[B]*at[B-1];at[G]*=Q[G];for(let B=G-1;B>=0;B--)at[B]=(at[B]-K[B]*at[B+1])*Q[B]}C&&(xt[0]=1,xt[G]=1,Rt(xt));let J=dt/(1+dt*(xt[0]+xt[G])),ot=Array.from({length:R},()=>new Float64Array(U)),rt=new Float64Array(R);for(let at=0;at<U;at++){let B=C?(it[0][at]-it[G][at])/K[G]:A[at];for(let Mt=0;Mt<R;Mt++){let Ft=Mt===G&&!C?E[at]:(it[Mt+1][at]-it[Mt][at])/K[Mt];rt[Mt]=Ft-B,B=Ft}Rt(rt);let k=J*(rt[0]+rt[G]);for(let Mt=0;Mt<R;Mt++)ot[Mt][at]=rt[Mt]-k*xt[Mt]}return C&&ot.push(ot[0]),function(at){let B=0,k=$.length-1;for(;k-B>1;){let Ht=B+k>>1;$[Ht]<=at?B=Ht:k=Ht}let Mt=B,Ft=B+1,ft=K[Mt],ut=(at-$[Mt])/ft,Et=1-ut,vt=(Et*Et-1)*Et*ft*ft,Tt=(ut*ut-1)*ut*ft*ft,Vt=new Array(U);for(let Ht=0;Ht<U;Ht++)Vt[Ht]=it[Mt][Ht]*Et+it[Ft][Ht]*ut+ot[Mt][Ht]*vt+ot[Ft][Ht]*Tt;return Vt}}var wv=Dr([[0,-28,37,33,27,0],[.28,-34,24,15,41,0],[.55,-44,13,-2,44,0],[.88,-54,0,-17,18,0],[1,-54,-4,-28,-9,-30],[1.15,-51,8,-53,-61,-76],[1.32,-43,39,-44,-63,-71],[1.51,-27,57,-4,-22,-45],[1.69,-19,53,25,7,-16],[1.84,-20,44,40,23,1],[1.95,-25,39,37,26,2],[2,-28,37,33,27,0]]),Av=Dr([[0,-19,39,34,31,0],[.23,-29,25,17,48,0],[.52,-42,7,-4,62,0],[.82,-53,-9,-21,24,0],[1,-54,-4,-39,-36,-46],[1.11,-54,16,-72,-85,-100],[1.24,-52,32,-79,-105,-121],[1.4,-42,56,-77,-112,-125],[1.52,-20,73,-36,-89,-105],[1.64,-12,78,11,-25,-44],[1.73,-5,74,53,34,-10],[1.83,-7,65,57,45,1],[1.92,-15,50,48,38,5],[2,-19,39,34,31,0]]),Ev=Dr([[0,43,-20,30,35,0],[.29,35,-31,22,44,0],[.5,26,-42,8,47,0],[.88,12,-51,-10,21,0],[1,7,-53,-17,-4,-30],[1.16,12,-63,-13,-52,-79],[1.32,28,-65,7,-29,-71],[1.5,46,-53,25,1,-44],[1.69,54,-36,39,26,-19],[1.84,52,-24,39,36,0],[1.94,47,-21,35,34,2],[2,43,-20,30,35,0]]),Tv=Dr([[0,55,-17,40,39,0],[.28,45,-34,30,56,0],[.54,29,-46,9,60,0],[.82,10,-54,-13,25,0],[1,-7,-58,-26,-16,-37],[1.12,-32,-65,-51,-55,-79],[1.24,-20,-76,-41,-66,-96],[1.43,18,-80,-8,-62,-110],[1.6,57,-59,35,3,-52],[1.74,69,-33,52,31,-20],[1.84,69,-19,55,45,0],[1.93,63,-14,48,43,6],[2,55,-17,40,39,0]]),Cv=Dr([[0,.9],[.5,.05],[1,-.93],[1.25,-.9],[1.52,.04],[1.8,1],[2,.9]]);function Md(g,A){let E=fs*A,C,R,U,$,K,it,G,Q;if(g==="Walk")C=-.023+.011*Ie(2*E+.9),R=.031*Ie(2*E-.53),U=-.085+.073*Ie(2*E-.27),$=-.041+.059*Ie(2*E-.32),K=.025-.05*Ie(2*E-.75),it=.016*$t(E-.36),G=.032*Ie(E-.5),Q=.006*$t(2*E-.35);else if(g==="Trot")C=-.021-.041*Ie(2*E-2.58),R=.014*Ie(2*E-1.93),U=.05+.032*Ie(2*E-2.3),$=.01+.018*Ie(2*E-2),K=-.049-.032*Ie(2*E-1.3),it=.006*$t(E-.33),G=.018*Ie(E-.6),Q=.007*$t(2*E-2.67);else{let J=g==="Gallop";C=(J?-.053:-.042)+(J?.044:.052)*Ie(E+.47),R=(J?.105:.083)*Ie(E-.68),U=(J?-.35:-.178)+(J?.092:.114)*Ie(E+.515),$=(J?-.32:-.133)+(J?.078:.083)*Ie(E+.065),K=(J?.24:.086)-.082*Ie(E+.18),it=.0045*Ie(E+.75),G=.016*Ie(E-1.04),Q=-.013*$t(E+.23)}let _t=Ie(R),xt=$t(R),dt={};for(let J of["pelvis","spine","withers"]){let[ot,rt]=ds[J],at=ot*_t-(rt-1.31)*xt+Q;dt[J]=[at*Ie(G),it+at*$t(G),1.31+C+ot*xt+(rt-1.31)*_t]}function Rt(J,ot,rt,at){let B=ds[ot][0]-ds[J][0],k=ds[ot][1]-ds[J][1],Mt=B*Ie(rt)-k*$t(rt);dt[ot]=Xs(dt[J],[Mt*Ie(at),Mt*$t(at),B*$t(rt)+k*Ie(rt)])}return Rt("withers","neck",U+.48*R,-.47*G),Rt("neck","poll",$+.22*R,-.82*G),Rt("poll","muzzle",K,-G),{q:dt,ct:_t,st:xt,yaw:G}}function bh(g){let A=g.map((C,R)=>R<4?C*qn:C),E=[.28,.62,.27,0,0];return{var:A.map(C=>C*C),off:E.map((C,R)=>A[R]*A[R+1]*C)}}var Rv=bh([14,11,12,15,.044,.04]),Iv=bh([9,11,11,13,.009,.009]),wh=Ba.slice(0,-1).map((g,A)=>Lr(mn["tail"+(A+1)],mn["tail"+A])),Sd=Sh.map((g,A)=>{let E=mn["crest"+A][2],C=hi((g-.555+.42*(E-1.715))/.306),R=hi((g-.898-(E-1.75)*.02)/.17);return[(1-C)*(1-R),C*(1-R),R]}),Pv={P:mn,GAITS:Mh,add:Xs,sub:Lr,mul:vh,product:md,ry:gd,rz:_d,toward:yh,links:wh,rest:wh.map(g=>We(g[2],-g[0])),rootAt(g,A){let{q:E}=Md(g,A),C=(U,$)=>Xs(E[U],vh(yh(Lr(mn[Fa[U]],mn[U]),Lr(E[Fa[U]],E[U])),Lr($,mn[U]))),R=C("pelvis",mn.tail0);for(let U=0;U<6;U++){let $=[0,0,0],K=mn["crest"+U];for(let[it,G]of["withers","neck","poll"].entries()){let Q=Sd[U][it];if(Q){let _t=C(G,K);for(let xt=0;xt<3;xt++)$[xt]+=_t[xt]*Q}}R.push(...$)}return R.concat(E.poll)}},Ah=["spine","FL_shoulder","FR_shoulder","HL_hip","HR_hip"];function bd(g){return[...Object.keys(g),...Ah.map(A=>"flex_"+A)]}function Eh(g){let A=bd(g);return Object.fromEntries(Object.keys(g).map(E=>[E,A.indexOf(Ah.includes(E)?"flex_"+E:E)]))}var ye=g=>g<=0?0:g>=1?1:g*g*(3-2*g);function wd(g,A,E){let{positions:C,indices:R}=g,U=C.length/3,$=Eh(A),K=["pelvis","spine","withers","neck","poll","FL_shoulder","FR_shoulder"];for(let ft of["HL","HR"])for(let ut of["hip","stifle","hock","fetlock","coronet"])K.push(ft+"_"+ut);for(let ft of["FL","FR"])for(let ut of["elbow","knee","fetlock","coronet"])K.push(ft+"_"+ut);let it=K.map(ft=>$[ft]),G=it.length,Q=C.length/3,_t=new Uint8Array(Q*4),xt=new Float32Array(Q*4),dt=new Float32Array(U*G),Rt=new Float32Array(U);for(let ft=0;ft<U;ft++){let ut=C[3*ft],Et=C[3*ft+1],vt=C[3*ft+2],Tt=Math.abs(Et),Vt=ft*G,Ht=ye((ut+.086)/.535),ee=ye((Tt-.012)/.252),ge=ye((.992-vt)/.294)*(1-ye((vt-.695)/.195)*ye((.144-Tt)/.125)),ae=ye((1.447-vt)/.708)*(1-.31*ye((ut-.46)/.41)),Qt=Ht*(ge+(1-ge)*ee*ae);if(Qt>0){let Xe=ye((vt-.726+.076*(ut-.47))/.381),gn=ye((vt-.582+.066)/.132),an=ye((vt-.182+.038)/.076),hn=ye((vt-.082+.009)/.04),Cn=Vt+(Et>0?17:21);dt[Vt+(Et>0?5:6)]=Qt*Xe,dt[Cn]=Qt*(gn-Xe),dt[Cn+1]=Qt*(an-gn),dt[Cn+2]=Qt*(hn-an),dt[Cn+3]=Qt*(1-hn)}let Zt=ye((1.575-vt+.04*(ut+.59))/.8),te=ye((-.136-ut)/.336),ve=ye(Tt/(.065+.055*ye((vt-.81)/.42))),Bt=te*(Zt+(1-Zt)*ye((.955-vt)/.205))*ve;if(Bt>0){let Xe=Vt+(Et>0?7:12),gn=ye((vt-.913-.045*(ut+.39)+.27)/.54),an=ye((vt-.553+.054)/.107),hn=ye((vt-.182+.035)/.073),Cn=ye((vt-.082+.009)/.04);dt[Xe]=Bt*gn,dt[Xe+1]=Bt*(an-gn),dt[Xe+2]=Bt*(hn-an),dt[Xe+3]=Bt*(Cn-hn),dt[Xe+4]=Bt*(1-Cn)}let Be=Math.max(ye((ut-.898-(vt-1.75)*.02)/.17)*ye((vt-1.385)/.218),ye((ut-1.005)/.086)),_e=ye((ut-.555+.45*(vt-1.715))/.35)*ye((vt-1.1)/.6),sn=ye((ut-.175+.3*(vt-1.56))/.47)*ye((vt-.924+.114*(ut-.62))/.915),Ke=ye((-.1-ut)/.41),Ve=1-Qt-Bt;dt[Vt+4]=Ve*Be,Ve*=1-Be,dt[Vt+3]=Ve*_e,Ve*=1-_e,dt[Vt+2]=Ve*sn,Ve*=1-sn,dt[Vt+1]=Ve*(1-Ke),dt[Vt]=Ve*Ke;let Ze=ut>.01&&ut<1.1&&vt<1.62;Rt[ft]=.86*ye((vt-.63)/.21)*(Ze?.18+.82*Ht*ye((1.55-vt)/.2):1)}let J=new Uint32Array(U+1),ot=0;for(;ot<R.length&&R[ot]<U;)J[R[ot]+1]++,ot++;for(let ft=0;ft<U;ft++)J[ft+1]+=J[ft];let rt=J.slice(),at=new Uint32Array(ot);for(let ft=0;ft<ot;ft++)at[rt[R[ft]]++]=R[ft%3===2?ft-2:ft+1]*G;let B=new Float32Array(dt),k=new Uint32Array(U),Mt=0;for(let ft=0;ft<U;ft++){let ut=C[ft*3],Et=C[ft*3+2];ut>.01&&ut<1.1&&Et>.63&&Et<1.62&&(k[Mt++]=ft)}for(let ft=0;ft<(E?9:55);ft++){let ut=ft>=(E?2:12);for(let vt=0;vt<(ut?Mt:U);vt++){let Tt=ut?k[vt]:vt;if(!Rt[Tt])continue;let Vt=Tt*G,Ht=J[Tt],ee=J[Tt+1],ge=Rt[Tt]/Math.max(1,ee-Ht);for(let ae=0;ae<G;ae++){ut&&ae===7&&(ae=17);let Qt=0;for(let Zt=Ht;Zt<ee;Zt++)Qt+=dt[at[Zt]+ae];B[Vt+ae]=(1-Rt[Tt])*dt[Vt+ae]+Qt*ge}}let Et=dt;dt=B,B=Et,ft===(E?1:11)&&B.set(dt)}function Ft(ft,ut,Et){if(Et<=1e-7)return;let vt=ft*4,Tt=vt+3;if(!(Et<=xt[Tt])){for(;Tt>vt&&Et>xt[Tt-1];)xt[Tt]=xt[Tt-1],_t[Tt]=_t[Tt-1],Tt--;xt[Tt]=Et,_t[Tt]=ut}}for(let ft=0;ft<Q;ft++){for(let vt=0;vt<G;vt++)Ft(ft,it[vt],dt[ft*G+vt]);let ut=ft*4,Et=xt[ut]+xt[ut+1]+xt[ut+2]+xt[ut+3];if(!(Et>0))throw Error("Invalid rig influence at "+ft);for(let vt=0;vt<4;vt++)xt[ut+vt]/=Et}return{skinIndex:_t,skinWeight:xt}}var Ad=[["\u6DF1\u68D7\u8272",[139,68,42],[36,25,22],"#84432d"],["\u6817\u8272",[183,91,44],[92,44,28],"#be693c"],["\u9752\u6BDB",[54,48,50],[24,22,26],"#28252c"],["\u8606\u6BDB",[213,208,196],[89,85,81],"#cfccc1"],["\u91D1\u6817\u8272",[213,153,77],[198,166,121],"#daaa60"],["\u9ED1\u68D7\u8272",[88,51,41],[31,23,23],"#503023"]],Ed=["\u7D20\u9762","\u767D\u661F","\u6D41\u661F","\u5927\u767D\u6D41\u661F","\u83F1\u661F\u9F3B\u767D","\u504F\u6D41\u661F","\u9F3B\u767D","\u767D\u9762"],Th=[["height","\u80A9\u9AD8",154,174,161,"cm"],["muscle","\u808C\u8089\u91CF",65,135,94,"%"],["girth","\u80F8\u8179\u539A\u5EA6",82,118,96,"%"],["mane","\u9B03\u6BDB\u9577\u5EA6",75,135,114,"%"],["tail","\u5C3E\u6BDB\u9577\u5EA6",85,115,92,"%"]],ka=[["faceLength","\u81C9\u9577",82,114,86,"%"],["browWidth","\u984D\u95CA",85,115,105,"%"],["jawWidth","\u4E0B\u984E\u539A\u5EA6",80,120,95,"%"],["noseCurve","\u9F3B\u6A11\u5F27\u5EA6",0,100,63,""],["muzzleWidth","\u53E3\u9F3B\u95CA\u5EA6",80,120,88,"%"],["nostril","\u9F3B\u7FFC\u5F35\u5E45",75,125,113,"%"],["eyeSize","\u773C\u775B\u5927\u5C0F",85,115,106,"%"],["earLength","\u8033\u9577",78,122,112,"%"],["earTilt","\u96D9\u8033\u958B\u5408",0,100,51,""]],Td=[["\u7AF6\u8CFD\u76F4\u9F3B",[101,100,103,50,98,108,102,98,61]],["\u79C0\u6C23\u51F9\u9F3B",[91,109,88,7,85,94,112,84,82]],["\u96C4\u6E3E\u62F1\u9F3B",[112,103,117,98,114,119,95,105,37]],["\u4FEE\u9577\u7A84\u9762",[111,87,90,46,84,94,98,117,71]],["\u77ED\u9762\u95CA\u984D",[87,114,113,60,115,105,109,86,19]],["\u92B3\u8033\u9AD8\u9874",[98,96,116,28,94,122,107,118,94]]].map(([g,A])=>[g,Object.fromEntries(ka.map(([E],C)=>[E,A[C]]))]),Cd=["\u6DF1\u8910","\u7425\u73C0","\u699B\u7DA0","\u51B0\u85CD"],Rd=["\u8F15\u77ED","\u5DE6\u64A5","\u53F3\u64A5","\u4E2D\u5206","\u9577\u984D\u9AEE"],Lv=[[0,1,1,1],[3,3,3,0],[2,1,2,3],[4,2,4,4],[1,0,0,5],[5,1,3,7]].map(([g,A,E,C],R)=>({...Td[R][1],coat:g,iris:A,bang:E,mark:C}));function Ch(g){let A=g>>>0;return()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296}function Id(g){return g=Math.imul(g^g>>>16,2146121005),g=Math.imul(g^g>>>15,2221713035),(g^g>>>16)>>>0}var Rh=[...Th,...ka],Pd=Object.freeze({seed:3218,coat:0,mark:1,socks:0,iris:1,bang:1,...Object.fromEntries(Rh.map(([g,,,,A])=>[g,A]))}),Ld=Object.freeze({height:6,muscle:18,girth:9,mane:15,tail:6,faceLength:4,browWidth:8,jawWidth:10,noseCurve:24,muzzleWidth:7,nostril:10,eyeSize:7,earLength:9,earTilt:23}),Dd=[16747,16778,16741,16753,16755,51501,51502],Ud=Dd.map(()=>({}));for(let[g,[A]]of Rh.entries()){let E=Ch(Id(g+42891)),C=[-3,-2,-1,0,1,2,3];for(let R=6;R>0;R--){let U=Math.floor(E()*(R+1));[C[R],C[U]]=[C[U],C[R]]}for(let R=0;R<7;R++)Ud[R][A]=Pd[A]+Math.round(C[R]*Ld[A]/3)}var Nd=[["coat",0,5],["mark",0,Ed.length-1],["socks",0,15],...Th.map(([g,A,E,C])=>[g,E,C])],Dv=[...Nd,...ka.map(([g,A,E,C])=>[g,E,C]),["iris",0,Cd.length-1],["bang",0,Rd.length-1]];function Fd(g,A){let[,E,C]=Ad[g.coat];return{...g,low:A,coatId:g.coat,coat:E,hair:C,mane:g.mane/100,tail:g.tail/100,muscle:(g.muscle-100)/35,girth:(g.girth-100)/18}}var{exp:Ih,cos:uo,sin:qs,abs:Ph,pow:Od,min:Va,max:Lh}=Math,Yn=g=>Ih(-g*g),Ha=g=>Va(1,Lh(0,g)),ms=g=>Od(Ha(g/255),2.2),fo=new Map,Dh=[[.479,1.277,-1.03,.26,.08,.012],[.39,1.27,-1.2,.23,.038,-.012],[.487,1.126,1.16,.18,.069,.012],[.612,1.21,-.66,.153,.056,.008],[.419,1.078,-1.26,.204,.037,-.009],[.528,.975,1.01,.148,.036,-.005],[.563,.875,-1.21,.158,.04,.004],[-.587,1.24,.99,.23,.088,.01],[-.66,1.193,-1.06,.231,.039,-.009],[-.757,1.214,-.93,.26,.067,.011],[-.388,1.267,-1.15,.154,.059,-.006],[.714,1.603,.93,.23,.033,-.005],[.716,1.677,.827,.216,.047,.007],[.088,1.02,.18,.29,.04,-.007]].map(([g,A,E,C,R,U])=>[g,A,uo(E)/C,qs(E)/C,-qs(E)/R,uo(E)/R,U]);function Ga(g,A){let E=new Float32Array(g.length);for(let C=0;C<A.length;C+=3){let R=A[C]*3,U=A[C+1]*3,$=A[C+2]*3,K=g[U]-g[R],it=g[U+1]-g[R+1],G=g[U+2]-g[R+2],Q=g[$]-g[R],_t=g[$+1]-g[R+1],xt=g[$+2]-g[R+2],dt=it*xt-G*_t,Rt=G*Q-K*xt,J=K*_t-it*Q;for(let ot=C;ot<C+3;ot++){let rt=A[ot]*3;E[rt]+=dt,E[rt+1]+=Rt,E[rt+2]+=J}}for(let C=0;C<E.length;C+=3){let R=1/(Math.sqrt(E[C]**2+E[C+1]**2+E[C+2]**2)||1);E[C]*=R,E[C+1]*=R,E[C+2]*=R}return E}function Bd(g){let A=ue(g==="field31"?.0268:g?.035:.0135),E=A.positions,C=Ga(E,A.indices),R=new Float32Array(E.length/3);for(let U=0;U<E.length;U+=3){let $=E[U],K=E[U+1],it=E[U+2];if(it<.72)continue;let G=0;for(let Q=0;Q<Dh.length;Q++){let _t=Dh[Q],xt=$-_t[0],dt=it-_t[1];G+=_t[6]*Ih(-((xt*_t[2]+dt*_t[3])**2+(xt*_t[4]+dt*_t[5])**2))}R[U/3]=G*ye((Ph(K)-.06)/.148)}return{...A,baseNormal:C,bulge:R,...wd(A,mn,g)}}function po(g,A,E){let C=Math.floor(g),R=Math.floor(A),U=ye(g-C),$=ye(A-R);function K(it,G){let Q=Math.imul(it,663913347)^Math.imul(G,312810353)^E;return Q=Math.imul(Q^Q>>>13,2146121005),Q=Math.imul(Q^Q>>>15,2221713035),((Q^Q>>>16)>>>0)/2147483648-1}return(1-$)*((1-U)*K(C,R)+U*K(C+1,R))+$*((1-U)*K(C,R+1)+U*K(C+1,R+1))}function zd(g,A){let{low:E,seed:C,socks:R,coat:U,hair:$}=g,K=A.positions.slice(),it=A.baseNormal,G=new Float32Array(K.length),Q=new Float32Array(K.length/3*2),_t=Ch(C^581963),xt=6.28*_t(),dt=.74+.52*_t(),Rt=.024*(_t()-.5),J=Array.from({length:4},()=>.18+.23*_t()),ot=g.muscle,rt=g.girth,at=g.coatId===3,B=[],k=new Float32Array(K.length/3*4),Mt=at?[135,130,129]:$.map((ut,Et)=>Va(ut,U[Et]*.67)),Ft=(_t()-.5)*.16,ft=1+Ft;_t();for(let ut=0;ut<K.length;ut+=3){let Et=ut/3,vt=A.bulge[Et]*(1+.74*ot),Tt=K[ut]+it[ut]*vt,Vt=K[ut+1]+it[ut+1]*vt,Ht=K[ut+2]+it[ut+2]*vt,ee=Yn((Tt-.505)/.268)*Yn((Ht-1.234)/.386),ge=Yn((Tt+.61)/.33)*Yn((Ht-1.28)/.373),ae=Yn((Tt+.03)/.478)*Yn((Ht-1.206)/.36),Qt=Yn((Tt-.772)/.22)*Yn((Ht-1.641)/.231),Zt=K[ut]=Tt+ot*(.032*ee-.039*ge)+it[ut]*rt*.019*ae,te=K[ut+1]=Vt*(1+ot*(.155*ee+.155*ge+.136*Qt)+rt*.144*ae),ve=Ph(te),Bt=K[ut+2]=Ht+ot*(.038*ge+.024*ee)*ye((Ht-1.21)/.32)-rt*ae*.114*ye((1.46-Ht)/.49),Be=.66*(Zt-1.01)-.75127*(Bt-1.975),_e=Zt*9.3+.54*qs(13*te+Bt*7.3+xt),sn=Bt*10.8+2.5*te+.59*uo(7*Zt+xt),Ke=(po(_e,sn,C)+.6*po(_e*2.06,sn*1.83,C+49)+.29*po(_e*3.6,sn*4.62,C+51))*ye((1.35-Zt)/.6)*ye((Bt-.58)/.39),Ve=(at?.836:.687)+.105*Yn((Bt-1.24)/.34)+.081*Yn((Bt-1.13)/.16)+(at?.087:.04)*Ke+.051*uo(8*Zt-5*Bt);Ve*=1-(at?.09:.28)*ye((Bt-1.3)/.34);let Ze=U[0]*Ve,Xe=U[2]*Ve,gn=U[1]*Ve,an=(Cn,ui,fi,Qn)=>{Qn=Ha(Qn),Ze+=(Cn-Ze)*Qn,gn+=(ui-gn)*Qn,Xe+=(fi-Xe)*Qn};if(an(...Mt,ye((.87-Bt)/.41)),an(30,21,18,.22*ye((Zt-.61)/.22)*ye((1.56-Bt)/.7)),Bt<.55&&R){let Cn=(Zt>0?0:2)+(te>0?0:1);R>>Cn&1&&an(235,227,207,ye((J[Cn]-Bt+.039*qs(Zt*32+xt)+.018*qs(ve*54))/.04))}Zt>.876&&Bt>1.3&&(an(U[0]*.94,U[1]*.96,U[2],ye((Zt-.91)/.24)*.53),B.push(ut));let hn=ft*(.96+.08*_t())*(1-.6*Yn((Zt+.95)/.104)*Yn(ve/.074)*Yn((Bt-1.439)/.08));hn*=1-.21*Yn(ve/.14)*ye((1.1-Bt)/.21),Zt>1.01&&(hn*=1+.028*po(Be*237,te*220,C)),Zt>.876&&Bt>1.3&&(k[4*Et]=Ze,k[4*Et+1]=gn,k[4*Et+2]=Xe,k[4*Et+3]=hn),G[ut]=ms(Ze*hn),G[ut+1]=ms(gn*hn),G[ut+2]=ms(Xe*hn),Q[Et*2]=Zt*1.95+.38*te,Q[Et*2+1]=Bt*2.42+te*.91+.35*qs(4*Zt-2.7*Bt)}return{p:K,head:new Uint32Array(B),paint:k,color:G,uv:Q,phase:xt,patch:dt,skew:Rt}}function kd(g){let{low:A,seed:E,coat:C,mark:R,coatId:U,muscle:$,girth:K,socks:it}=g,G=g.field31?"field31":A;fo.has(G)||fo.set(G,Bd(G));let Q=fo.get(G),_t=Q.indices,xt=[E,U,$,K,it].join("/");xt!==Q.base&&(Q.painted=zd(g,Q),Q.base=xt,Q.face=null);let dt=[R,g.faceLength,g.browWidth,g.jawWidth,g.noseCurve,g.muzzleWidth,g.nostril].join("/"),{head:Rt,paint:J,uv:ot,phase:rt,skew:at,patch:B}=Q.painted;if(Q.face!==dt){let ut=ht(g),Et=Q.painted.p.slice(),vt=Q.painted.color.slice(),Tt=new Float32Array(Et.length/3),Vt,Ht,ee,ge={mix:(ae,Qt,Zt,te)=>{te=Ha(te),Vt+=(ae-Vt)*te,Ht+=(Qt-Ht)*te,ee+=(Zt-ee)*te},phase:rt,skew:at,patch:B,coat:C,mark:R};for(let ae=0;ae<Rt.length;ae++){let Qt=Rt[ae],Zt=Qt/3*4;Vt=J[Zt],Ht=J[Zt+1],ee=J[Zt+2];let te=J[Zt+3];Tt[Qt/3]=ut(Et,Qt,ge)||0,vt[Qt]=ms(Vt*te),vt[Qt+1]=ms(Ht*te),vt[Qt+2]=ms(ee*te)}Q.face=dt,Q.last={p:Et,color:vt,cavity:Tt,normal:Ga(Et,_t)}}let{p:k,color:Mt,cavity:Ft,normal:ft}=Q.last;return{material:"Bay",position:k.slice(),index:_t.slice(),color:Mt.slice(),normal:ft.slice(),uv:ot.slice(),cavity:Ft.slice(),skinIndex:Q.skinIndex.slice(),skinWeight:Q.skinWeight.slice()}}function Vd(g){let A=Eh(mn),E=new Map,C=ht(g);for(let U of Fn(mn,g)){if(U.material==="Iris"){let $=1e3/(g.eyeSize*.01||1),K=U.uv=new Float32Array(U.positions.length/3*2);for(let it=0,G=0;it<U.positions.length;it+=3){let Q=(U.positions[it]-1.143)*$,_t=(U.positions[it+2]-1.889)*$;K[G++]=Q-3.18,K[G++]=_t-.024*Q}}if(["poll","earL","earR"].includes(U.tag))for(let $=0;$<U.positions.length;$+=3)C(U.positions,$);E.has(U.material)||E.set(U.material,[]),E.get(U.material).push(U)}let R=[];for(let[U,$]of E){let K=$.reduce((rt,at)=>rt+at.positions.length,0),it=K/3,G=new Float32Array(K),Q=new Float32Array(K),_t=new Uint32Array($.reduce((rt,at)=>rt+at.indices.length,0)),xt=new Uint8Array(it*4),dt=new Float32Array(it*4),Rt=U==="Cards"||U==="Iris"?new Float32Array(it*2):null,J=0,ot=0;for(let rt of $){G.set(rt.positions,J*3);for(let k=0;k<rt.colors.length;k++)Q[J*3+k]=ms(rt.colors[k]);Rt&&Rt.set(rt.uv,J*2);for(let k=0;k<rt.indices.length;k++)_t[ot++]=rt.indices[k]+J;let at=rt.tag,B=at==="mane"?"crest":at==="tail"?"tail":null;if(!B&&!(at in A))throw Error("Unbound detail "+at);for(let k=0;k<rt.positions.length/3;k++){let Mt=4*(k+J);if(rt.hair27)M(rt,k,A,xt,dt,Mt);else if(B){let Ft=Lh(0,Va(at==="mane"?5:7,rt.boneAt[k])),ft=Math.floor(Ft),ut=Math.ceil(Ft);xt[Mt]=A[B+ft],dt[Mt]=1-(Ft-ft),xt[Mt+1]=A[B+ut],dt[Mt+1]=Ft-ft}else xt[Mt]=A[at],dt[Mt]=1}J+=rt.positions.length/3}R.push({material:U,position:G,index:_t,color:Q,skinIndex:xt,skinWeight:dt,normal:Ga(G,_t),uv:Rt})}return R}function Hd(g,A=!1,E=!1){let C=performance.now(),R=!fo.has(E?"field31":A),U=Fd(g,A);U.field31=E;let $=[kd(U),...Vd(U)],K=R?X():null;return{meshes:$,cold:R,tex:K,ms:performance.now()-C,triangles:$.reduce((it,G)=>it+G.index.length/3,0)}}function Uh(g,A){return Hd(g,A)}function Gd(){self.onmessage=({data:g})=>{try{let A=Uh(g.f,g.low),E=[];for(let C of A.meshes)for(let R of Object.values(C))ArrayBuffer.isView(R)&&E.push(R.buffer);A.tex&&E.push(A.tex.data.buffer),self.postMessage(A,E)}catch(A){self.postMessage({error:String(A)})}}}return a(l)})();return i}function od(){let i,t,e=null;function n(){if(i&&i.terminate(),i=null,t||(t=dh().generate),e){let{resolve:s,reject:r,f:o,low:a}=e;e=null,setTimeout(()=>{try{s(t(o,a))}catch(l){r(l)}},0)}}try{let s=URL.createObjectURL(new Blob(["("+dh.toString()+")().listen();"],{type:"text/javascript"}));i=new Worker(s),URL.revokeObjectURL(s),i.onerror=r=>{r.preventDefault(),n()},i.onmessage=({data:r})=>{let o=e;e=null,r.error?o.reject(new Error(r.error)):o.resolve(r)}}catch{n()}return{build(s,r){return new Promise((o,a)=>{if(e)throw Error("Generator busy");e={resolve:o,reject:a,f:s,low:r},i?i.postMessage({f:s,low:r}):n()})},backend:()=>i?"Worker":"Main"}}var Gt=i=>document.getElementById(i);function Vs(i,t){i.setAttribute("aria-pressed",String(t))}function ad(i,t,e){let n=lo(location.hash.slice(1))||ks(3218),s=!1,r=!1,o=null,a=0,l=od(),c,h=null,d=new Promise(z=>h=z),p=["\u5DE6\u524D","\u53F3\u524D","\u5DE6\u5F8C","\u53F3\u5F8C"];Gt("swatches").innerHTML=ao.map(([z,,,et],wt)=>'<button aria-label="'+z+'" title="'+z+'" style="--c:'+et+'" data-coat="'+wt+'"><i></i></button>').join("");let m=z=>z.map((et,wt)=>'<option value="'+wt+'">'+et+"</option>").join("");Gt("mark").innerHTML=Gt("headMark").innerHTML=m(ch),Gt("headPreset").innerHTML='<option value="-1" disabled>\u81EA\u8A02\u982D\u578B</option><option value="centre">\u6A19\u6E96\u982D\u578B</option><optgroup label="\u53EA\u6539\u982D\u578B">'+m(Pi.map(([z])=>z))+'</optgroup><optgroup label="\u5716\u9451\u914D\u642D \xB7 \u540C\u6642\u6539\u6BDB\u8272\u548C\u4E94\u5B98">'+uh.map((z,et)=>'<option value="look'+et+'">'+Pi[et][0]+" \xB7 "+ao[z.coat][0]+"</option>").join("")+"</optgroup>",Gt("bang").innerHTML=m(Ia),Gt("iris").innerHTML=m(hh);let _=[...Bs,...si],x={body:!1,head:!1};Gt("socks").innerHTML=p.map((z,et)=>'<button data-leg="'+et+'">'+z+"</button>").join("");let f=z=>z.map(([et,wt,Wt,jt,pt,Dt])=>"<label><span>"+wt+'</span><output id="'+et+'Val"></output><input id="'+et+'" type="range" aria-label="'+wt+'" min="'+Wt+'" max="'+jt+'" step="1"></label>').join("");Gt("sliders").innerHTML=f(Bs),Gt("headSliders").innerHTML=f(si);for(let[z,et,wt]of[["noseCurve","\u51F9","\u62F1"],["earTilt","\u5916\u5C55","\u5167\u6536"]]){let Wt=Gt(z),jt=document.createElement("span");jt.className="rangeEnds",Wt.before(jt),jt.append(et,Wt,wt),Wt.title="0 "+et+"  \xB7  100 "+wt,Wt.setAttribute("aria-label",Wt.getAttribute("aria-label")+"\uFF0C"+Wt.title)}let u=([,z])=>si.every(([et])=>z[et]===n[et]),b=[...si.map(z=>z[0]),"mark","iris","bang"];function M(){let z=n;Gt("seed").value=String(z.seed).padStart(6,"0"),Gt("coatName").textContent=ao[z.coat][0],Gt("mark").value=z.mark,document.querySelectorAll("[data-coat]").forEach((et,wt)=>Vs(et,wt===z.coat)),document.querySelectorAll("[data-leg]").forEach((et,wt)=>Vs(et,z.socks&1<<wt)),Gt("headPreset").value=si.every(([et])=>z[et]===Ki[et])?"centre":Pi.findIndex(u),Gt("iris").value=z.iris,Gt("bang").value=z.bang,Gt("headMark").value=z.mark;for(let[et,wt]of[["body",Bs],["head",si]]){wt.some(([jt])=>Math.abs(z[jt]-Ki[jt])>zs[jt])&&(x[et]=!0);let Wt=Gt(et+"Range");Wt.textContent=x[et]?"\u5B8C\u6574\u7BC4\u570D":"\u6A19\u6E96\u7BC4\u570D",Wt.title=x[et]?"\u5207\u63DB\u81F3\u6A19\u6E96\u7BC4\u570D":"\u653E\u5BEC\u81F3\u5168\u90E8\u53EF\u7528\u6578\u503C",Vs(Wt,x[et]);for(let[jt,pt,Dt,Xt,It,ne]of wt){x[et]||(Dt=It-zs[jt],Xt=It+zs[jt]);let fe=Gt(jt);fe.min=Dt,fe.max=Xt,fe.value=z[jt],fe.setAttribute("aria-valuetext",z[jt]+ne+"\uFF0C\u6A19\u6E96 "+It+ne),Gt(jt+"Val").textContent=z[jt]+ne,fe.style.setProperty("--at",100*(z[jt]-Dt)/(Xt-Dt)+"%"),fe.style.setProperty("--mid",100*(It-Dt)/(Xt-Dt)+"%")}}Gt("gene").value=Pa(z),Vs(Gt("near"),!s),Vs(Gt("far"),s)}async function y(){if(!(r||!o)){r=!0,Gt("work").classList.add("running"),Gt("work").textContent="\u5EFA\u6A21\u4E2D";try{for(;o;){let{id:z,f:et,light:wt}=o;o=null;let Wt=performance.now(),jt=await l.build(et,wt);if(jt.tex&&(c=jt.tex),o)continue;c&&(jt.tex=c,c=null),i(jt,et,wt),Gt("horseName").textContent=nd(et.seed),Gt("type").textContent=ao[et.coat][0]+"\u3000"+et.height+" cm\u3000\xB7\u3000"+String(et.seed).padStart(6,"0"),Gt("poly").textContent=jt.triangles.toLocaleString("en-US")+" \u9762",Gt("work").textContent="\u5EFA\u6A21 "+Math.ceil(jt.ms)+" ms";let pt={id:z,traits:{...et},code:Pa(et),low:wt,backend:l.backend(),cold:jt.cold,ms:jt.ms,total:performance.now()-Wt,triangles:jt.triangles};window.buildInfo=pt,h(pt)}}catch(z){t(z)}finally{r=!1,Gt("work").classList.remove("running")}}}function L(){return M(),o={id:++a,f:{...n},light:s},y(),a}function P(z){return n=z,L()}function N(z){Gt("shell").classList.toggle("editing",z),Gt("panel").inert=!z,Vs(Gt("editBtn"),z)}let F=document.querySelectorAll("[data-tab]"),w=document.querySelector(".pbody"),v=Gt("moreHead");function D(){let z=w.scrollHeight-w.clientHeight,et=w.dataset.page==="head"&&z>(v.hidden?6:32);if(v.hidden=!et,et){let wt=z-w.scrollTop>10;v.textContent=wt?"\u5411\u4E0B\u8ABF\u6574\u8F2A\u5ED3\u8207\u773C\u8033\u3000\u2193":"\u8FD4\u56DE\u982D\u578B\u9078\u64C7\u3000\u2191",v.onclick=()=>w.scrollTo({top:wt?w.scrollTop+Math.max(70,w.clientHeight-20):0,behavior:"smooth"})}}new ResizeObserver(D).observe(w),w.addEventListener("scroll",D,{passive:!0});function nt(z){w.dataset.page=z,w.scrollTop=0,Gt("panel").classList.toggle("headMode",z==="head"),F.forEach(et=>Vs(et,et.dataset.tab===z)),Gt("note").textContent="",D(),e(z)}F.forEach(z=>z.onclick=()=>{nt(z.dataset.tab)}),Gt("panel").classList.add("headMode"),N(innerWidth>=1110&&innerHeight>=670),Gt("editBtn").onclick=()=>{let z=!Gt("shell").classList.contains("editing");N(z),z&&w.dataset.page==="head"&&e("head")},Gt("close").onclick=()=>N(!1),Gt("shade").onclick=()=>N(!1),document.addEventListener("keydown",z=>{z.key==="Escape"&&N(!1)});let q=()=>{let z;do z=ks(Math.floor(Math.random()*1e6));while(z.coat===n.coat||z.seed===n.seed);P(z)};Gt("shuffle").onclick=Gt("quick").onclick=q,Gt("original").onclick=()=>{x.body=x.head=!1,P(ks(3218))};for(let[z,et]of[["body",Bs],["head",si]])Gt(z+"Range").onclick=()=>{if(x[z]&&et.some(([wt])=>Math.abs(n[wt]-Ki[wt])>zs[wt])){ht("\u6709\u6578\u503C\u8D85\u51FA\u6A19\u6E96\u7BC4\u570D\uFF0C\u8ACB\u5148\u9084\u539F\u6A19\u6E96\u6216\u624B\u52D5\u8ABF\u4F4E\u5DEE\u8DDD\u3002");return}x[z]=!x[z],M()},Gt(z+"Centre").onclick=()=>{for(let[wt]of et)n[wt]=Ki[wt];x[z]=!1,L()};Gt("replay").onclick=()=>{let z=lo(Gt("seed").value);z?P(z):ht("\u8ACB\u8F38\u5165 1 \u81F3 6 \u4F4D\u6578\u5B57")},Gt("seed").onkeydown=z=>{z.key==="Enter"&&Gt("replay").click()},Gt("seed").onfocus=z=>z.target.select(),document.querySelectorAll("[data-coat]").forEach((z,et)=>z.onclick=()=>{n.coat=et,L()}),document.querySelectorAll("[data-leg]").forEach((z,et)=>z.onclick=()=>{n.socks^=1<<et,L()}),Gt("mark").onchange=()=>{n.mark=+Gt("mark").value,L()};let tt=z=>{Pi[z]&&(Object.assign(n,Pi[z][1]),L())};Gt("headPreset").onchange=z=>{let et=z.target.value;if(et==="centre"){Gt("headCentre").click();return}et.startsWith("look")?(Object.assign(n,uh[+et.slice(4)]),L()):tt(+et)};for(let[z,et]of[["headPrev",-1],["headNext",1]])Gt(z).onclick=()=>{let wt=+Gt("headPreset").value,Wt=Pi.length;tt(!Number.isFinite(wt)||wt<0?et>0?0:Wt-1:(wt+et+Wt)%Wt)};for(let[z,et]of[["iris","iris"],["bang","bang"],["mark","headMark"]])Gt(et).onchange=()=>{n[z]=+Gt(et).value,L()};let Z=z=>{for(let et of b)n[et]=z[et];L()};Gt("resetHead").onclick=()=>Z(ks(n.seed)),Gt("randomHead").onclick=()=>{let z;do z=ks(Math.floor(Math.random()*1e6));while(si.every(([et])=>n[et]===z[et]));Z(z)},_.forEach(([z])=>Gt(z).oninput=()=>{n[z]=+Gt(z).value,L()});function W(z){return s=!!z,L()}Gt("near").onclick=()=>W(0),Gt("far").onclick=()=>W(1);let yt;function ht(z){Gt("note").textContent=z,clearTimeout(yt),yt=setTimeout(()=>Gt("note").textContent="",3100)}return Gt("gene").onfocus=z=>z.target.select(),Gt("restore").onclick=()=>{let z=lo(Gt("gene").value);z?(P(z),ht("\u5DF2\u9084\u539F\u99AC\u5339")):ht("\u8ACB\u78BA\u8A8D\u5B8C\u6574\u99AC\u5339\u4EE3\u78BC")},Gt("copy").onclick=async()=>{Gt("gene").value=Pa(n);try{await navigator.clipboard.writeText(Gt("gene").value),ht("\u5DF2\u8907\u88FD\u5B8C\u6574\u4EE3\u78BC")}catch{Gt("gene").focus(),Gt("gene").select();let z=!1;try{z=document.execCommand("copy")}catch{}ht(z?"\u5DF2\u8907\u88FD\u5B8C\u6574\u4EE3\u78BC":"\u5DF2\u9078\u53D6\u4EE3\u78BC\uFF0C\u53EF\u9577\u6309\u8907\u88FD")}},window.breed=(z,et=s)=>{let wt=lo(String(z));if(!wt)throw Error("Invalid profile");return s=!!et,P(wt)},window.horseDetail=W,L(),d}var ld=new ii,La=new j,wr=class extends va{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new yn(t,3)),this.setAttribute("uv",new yn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Ds(e,6,1);return this.setAttribute("instanceStart",new Ri(n,3,0)),this.setAttribute("instanceEnd",new Ri(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Ds(e,6,1);return this.setAttribute("instanceColorStart",new Ri(n,3,0)),this.setAttribute("instanceColorEnd",new Ri(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new da(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),ld.setFromBufferAttribute(e),this.boundingBox.union(ld))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)La.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(La)),La.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(La));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};zt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ne(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Wn.line={uniforms:ba.merge([zt.common,zt.fog,zt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ar=class extends Kn{static get type(){return"LineMaterial"}constructor(t){super({uniforms:ba.clone(Wn.line.uniforms),vertexShader:Wn.line.vertexShader,fragmentShader:Wn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ph=new Ge,cd=new j,hd=new j,Ln=new Ge,Dn=new Ge,Li=new Ge,mh=new j,gh=new Pe,Un=new ya,ud=new j,Da=new ii,Ua=new li,Di=new Ge,Ui,Hs;function fd(i,t,e){return Di.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Di.multiplyScalar(1/Di.w),Di.x=Hs/e.width,Di.y=Hs/e.height,Di.applyMatrix4(i.projectionMatrixInverse),Di.multiplyScalar(1/Di.w),Math.abs(Math.max(Di.x,Di.y))}function gv(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Un.start.fromBufferAttribute(s,a),Un.end.fromBufferAttribute(r,a),Un.applyMatrix4(e);let c=new j,h=new j;Ui.distanceSqToSegment(Un.start,Un.end,h,c),h.distanceTo(c)<Hs*.5&&t.push({point:h,pointOnLine:c,distance:Ui.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function _v(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;Ui.at(1,Li),Li.w=1,Li.applyMatrix4(t.matrixWorldInverse),Li.applyMatrix4(n),Li.multiplyScalar(1/Li.w),Li.x*=r.x/2,Li.y*=r.y/2,Li.z=0,mh.copy(Li),gh.multiplyMatrices(t.matrixWorldInverse,o);for(let p=0,m=h;p<m;p++){if(Ln.fromBufferAttribute(l,p),Dn.fromBufferAttribute(c,p),Ln.w=1,Dn.w=1,Ln.applyMatrix4(gh),Dn.applyMatrix4(gh),Ln.z>d&&Dn.z>d)continue;if(Ln.z>d){let M=Ln.z-Dn.z,y=(Ln.z-d)/M;Ln.lerp(Dn,y)}else if(Dn.z>d){let M=Dn.z-Ln.z,y=(Dn.z-d)/M;Dn.lerp(Ln,y)}Ln.applyMatrix4(n),Dn.applyMatrix4(n),Ln.multiplyScalar(1/Ln.w),Dn.multiplyScalar(1/Dn.w),Ln.x*=r.x/2,Ln.y*=r.y/2,Dn.x*=r.x/2,Dn.y*=r.y/2,Un.start.copy(Ln),Un.start.z=0,Un.end.copy(Dn),Un.end.z=0;let x=Un.closestPointToPointParameter(mh,!0);Un.at(x,ud);let f=to.lerp(Ln.z,Dn.z,x),u=f>=-1&&f<=1,b=mh.distanceTo(ud)<Hs*.5;if(u&&b){Un.start.fromBufferAttribute(l,p),Un.end.fromBufferAttribute(c,p),Un.start.applyMatrix4(o),Un.end.applyMatrix4(o);let M=new j,y=new j;Ui.distanceSqToSegment(Un.start,Un.end,y,M),e.push({point:y,pointOnLine:M,distance:Ui.origin.distanceTo(y),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var Na=class extends vn{constructor(t=new wr,e=new Ar({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)cd.fromBufferAttribute(e,o),hd.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+cd.distanceTo(hd);let r=new Ds(s,2,1);return t.setAttribute("instanceDistanceStart",new Ri(r,1,0)),t.setAttribute("instanceDistanceEnd",new Ri(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ui=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Hs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ua.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Hs*.5;else{let d=Math.max(s.near,Ua.distanceToPoint(Ui.origin));c=fd(s,d,l.resolution)}if(Ua.radius+=c,Ui.intersectsSphere(Ua)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Da.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Hs*.5;else{let d=Math.max(s.near,Da.distanceToPoint(Ui.origin));h=fd(s,d,l.resolution)}Da.expandByScalar(h),Ui.intersectsBox(Da)!==!1&&(n?gv(this,e):_v(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(ph),this.material.uniforms.resolution.value.set(ph.z,ph.w))}};var dd=i=>document.querySelector(i),Ni=i=>[...document.querySelectorAll(i)],qe=i=>document.getElementById(i),pd=qe("shell"),Er=qe("stage"),_h=qe("loading"),Tr=j,xv=to.degToRad,Gs=to.clamp,vv=["Stand","Walk","Trot","Canter","Gallop"],Cr={Stand:0,Walk:1.55,Trot:3.5,Canter:6.4,Gallop:15},Ir=(i,t)=>{let e=qe(i);e.textContent!==t&&(e.textContent=t)},Rr=(i,t)=>i.setAttribute("aria-pressed",String(t)),xh=i=>{console.error(i),_h.className="fail",_h.style.display="flex",Ir("msg","3D \u986F\u793A\u672A\u80FD\u555F\u52D5\uFF0C\u8ACB\u5C07\u6A94\u6848\u4E0B\u8F09\u5F8C\u4EE5\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u958B\u555F\u3002"),window.horseError=String(i)};window.horseReady=!1;async function yv(){let i=document.createElement("canvas"),t=new oa({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1}),e=new aa,n=new Gn(23,1,.03,60);Er.prepend(i),t.outputColorSpace=Pn,t.toneMapping=Fc,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=gi,i.addEventListener("webglcontextlost",O=>{O.preventDefault(),xh("WebGL context lost")}),i.addEventListener("webglcontextrestored",()=>location.reload());let s=rd(),{horse:r,meshes:o,nodes:a,joints:l}=s;e.add(r);let c=1,h=a.get("Saddle_Anchor"),d=new Ai;for(let[O,bt]of[[new fa(.043,.0045,12,32),16768131],[new ua(.013,20,12),16774623]]){let Lt=new vn(O,new Cs({color:bt,toneMapped:!1,depthTest:!1,transparent:!0}));Lt.renderOrder=35,d.add(Lt)}e.add(d),d.visible=!1;let p=["FL_hoof","FR_hoof","HL_hoof","HR_hoof"].map(O=>a.get(O)),m=a.get("poll"),_=a.get("muzzle"),x="Stand",f=0,u=0,b=1,M=!1,y="side",L=.33,P=.088,N=1,F=1,w=1,v=0,D=!0,nt=!1,q=!1,tt=!1,Z=!0,W={haunch:[0,.046],quarter:[-.81,.085],profile:[0,.022],portrait:[Math.PI/2,.01],cheek:[Math.PI/4,.017],elbow:[0,.02],axangle:[.55,-.049],tail:[-.6,.103],wave:[-.1,.048],seat:[.26,.18],side:[0,.078],angle:[.715,.123],head:[.62,.04],front:[Math.PI/2,.103],back:[-Math.PI/2,.103]},yt=new Tr,ht=new Tr,z=new Tr;function et(){let O=x!=="Stand";Ni("[data-mode]").forEach(Lt=>Rr(Lt,Lt.dataset.mode===x));let bt=["profile","portrait","cheek","head"].includes(y);Ni("[data-view]").forEach(Lt=>Rr(Lt,Lt.dataset.view===y||Lt.dataset.view==="head"&&bt)),Ni("[data-hind]").forEach(Lt=>Lt.onclick=()=>gt(Lt.dataset.hind)),Ni("[data-head-view]").forEach(Lt=>Rr(Lt,Lt.dataset.headView===y)),Ni("[data-rate]").forEach(Lt=>{Rr(Lt,Number(Lt.dataset.rate)===b),Lt.disabled=!O}),Rr(qe("boneBtn"),q),Rr(qe("meshBtn"),tt),qe("seek").disabled=qe("prev").disabled=qe("next").disabled=qe("togglePlay").disabled=!O,qe("togglePlay").setAttribute("aria-label",M?"\u66AB\u505C":"\u64AD\u653E"),dd("#togglePlay use").setAttribute("href",M?"#pause":"#play"),Ir("speed",(Cr[x]*3.6).toFixed(1)),Ir("stride",O?(f*Cr[x]).toFixed(2):"\u2014"),Ir("duration",f.toFixed(2)+" s"),D=!0}function wt(){let O=f?Gs(u/f,0,1):0;Ir("percent",f?Math.round(O*100)+"%":"\u2014"),qe("seek").value=Math.round(O*1e4),qe("fill").style.width=O*100+"%",Ir("phase",u.toFixed(2))}function Wt(O,bt){if(!vv.includes(O))throw Error("Unknown gait: "+O);O!==x&&(x=O,f=us[O]?.[0]||0,u=0),M=!!(bt&&f),et()}let jt=p.map(()=>new Tr(0,5,0)),pt=new Kn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{invProj:{value:n.projectionMatrixInverse},cam:{value:n.matrixWorld},feet:{value:jt},stepM:{value:.125},offset:{value:0},closeup:{value:0}},vertexShader:`varying vec2 uv0;
      void main(){uv0=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 uv0;
      uniform mat4 cam;uniform mat4 invProj;
      uniform vec3 feet[4];uniform float stepM,offset,closeup;
      float line(float v,float w,float a){return 1.-smoothstep(w,w+a,abs(v));}
      void main(){
        vec2 p=uv0*2.-1.;
        vec4 v=invProj*vec4(p,1.,1.);
        vec3 d=normalize(mat3(cam)*(v.xyz/v.w));
        vec3 o=cam[3].xyz;
        vec2 spot=p*vec2(1.18,1.00)-vec2(-.10,-.035);
        float aura=exp(-1.24*dot(spot,spot));
        vec3 dark=vec3(.025,.090,.098), mid=vec3(.270,.392,.365);
        vec3 col=mix(dark,mid,.15+.85*aura);
        col+=vec3(.063,.072,.054)*exp(-3.*dot(p-vec2(-.27,.1),p-vec2(-.27,.1)));
        col+=vec3(.042,.051,.044)*smoothstep(-.19,.14,d.y);
        float hit=-o.y/min(-.0001,d.y);
        vec2 f=o.xz+d.xz*hit;
        float radius=length(f);
        float radial=exp(-.18*dot(f,f));
        vec3 floorCol=mix(vec3(.043,.113,.106),vec3(.30,.418,.37),radial);
        floorCol+=vec3(.027,.025,.017)*exp(-.24*dot(f+vec2(1.4,.7),f+vec2(1.4,.7)));
        // Two calibrated lanes, a major marker every fourth subdivision.
        float tick=(f.x+offset)/stepM;
        float dx=clamp(fwidth(tick),.003,.7);
        float dz=clamp(fwidth(f.y),.0005,.1);
        float r=abs(f.y)-.5;
        float rail=line(r,.0009,dz);
        float primary=line((fract(tick*.25+.5)-.5)*4.,.009,dx)*line(r-.030,.033,dz);
        float minor=line(fract(tick+.5)-.5,.005,dx)*line(r-.014,.015,dz);
        float ink=clamp(.12*rail+.16*minor+.34*primary,0.,.53)*(1.-smoothstep(1.4,2.86,abs(f.x)));
        floorCol=mix(floorCol,vec3(.94,.81,.51),ink);
        float ao=.25*exp(-1.35*dot(f*vec2(1.,2.3),f*vec2(1.,2.3)));
        for(int i=0;i<4;i++){
          vec3 foot=feet[i];vec2 delta=f-foot.xz;
          float h=max(0.,foot.y);
          vec2 a=delta/(vec2(.082,.064)+h*.4);
          ao+=exp(-h*15.)*(.45*exp(-.71*dot(a,a))+.16*exp(-.121*dot(a,a)));
        }
        floorCol*=1.-min(.79,ao);
        float horizon=(1.-smoothstep(2.4,7.2,radius))*(1.-closeup);
        col=mix(col,floorCol,horizon);
        col*=1.-.24*smoothstep(.46,1.48,length(p*vec2(.98,.93)));
        float dither=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
        gl_FragColor=vec4(col+vec3(dither/255.),1.);
      }`}),Dt=new vn(new Rs(2,2),pt);Dt.frustumCulled=!1,Dt.renderOrder=-100,e.add(Dt);let Xt=new vn(new Rs(16,16),new pa({color:465688,transparent:!0,opacity:.36,depthWrite:!1}));Xt.rotation.x=-Math.PI/2,Xt.receiveShadow=!0,Xt.renderOrder=-1,e.add(Xt);let It=new yr(16772818,2.28),ne=new yr(14742783,2.38),fe=new yr(16762770,.96),we=new xa(15924223,8024932,1.36);It.castShadow=!0,It.shadow.mapSize.set(512,512),It.shadow.radius=6.5,It.shadow.blurSamples=9,It.shadow.normalBias=.007,It.shadow.bias=-3e-4,It.target.position.set(0,.82,0),e.add(It.target),Object.assign(It.shadow.camera,{near:.25,far:16,left:-2.45,right:2.45,bottom:-2.6,top:2.6}),It.shadow.camera.updateProjectionMatrix(),e.add(It,ne,fe,we);{let Lt=new Uint16Array(131072),he=0,Ue=ff.toHalfFloat;for(let Qe=0;Qe<128;Qe++)for(let on=0;on<256;on++){let xn=(Qe/128-.5)*Math.PI,dn=(on/256-.5)*Math.PI*2,Ye=Math.cos(dn)*Math.cos(xn),An=Math.sin(xn),Si=Math.sin(dn)*Math.cos(xn),En=Math.max(0,An)*.25+.095,Nn=An>.76&&Math.abs(Ye)<.7&&Math.abs(Si)<.42?1.45:0,Tn=Si<-.5&&An>-.16&&An<.78&&Math.abs(Ye+.23)<.075?4.8:0,pn=Si>.3&&An>.08&&An<.72&&Math.abs(Ye-.41)<.22?3.5:0,kn=Ye<-.5&&An>-.03&&An<.57&&Math.abs(Si)<.13?3.2:0;Lt[he++]=Ue(En+Nn+Tn*.77+pn+kn),Lt[he++]=Ue(En+Nn+Tn*.92+pn*.96+kn*.75),Lt[he++]=Ue(En+Nn+Tn+pn*.89+kn*.53),Lt[he++]=Ue(1)}let Jt=new Is(Lt,256,128,Zn,Us);Jt.mapping=Wr,Jt.needsUpdate=!0,e.environment=Jt,e.environmentIntensity=.76}let Je=l.filter(O=>O.parent?.isBone).map(O=>[O.parent,O]),be=null,rn=null,H=null,fn=[],Ee=new Tr,Te=new Tr(0,1,0),ue=new Float32Array(Je.length*6),De=new Float32Array(l.length*3);function le(){if(!Je.length||be)return;let O=new wr;O.setPositions(ue);let bt=(Qe,on,xn,dn)=>{let Ye=new Na(O,new Ar({color:Qe,linewidth:on,transparent:!0,opacity:xn,toneMapped:!1,depthTest:!1,depthWrite:!1}));return Ye.frustumCulled=!1,Ye.renderOrder=dn,e.add(Ye),Ye.visible=!1,Ye};rn=bt(1516834,4,.79,20),be=bt(16503938,1.9,1,21);let Lt=new zn;Lt.setAttribute("position",new un(De,3));let he=document.createElement("canvas");he.width=he.height=32;let Ue=he.getContext("2d");Ue.beginPath(),Ue.arc(16,16,13,0,2*Math.PI),Ue.fillStyle="#fdf5c9",Ue.fill(),Ue.lineWidth=5,Ue.strokeStyle="#173c32",Ue.stroke();let Jt=new ha(he);Jt.colorSpace=Pn,H=new ca(Lt,new jr({map:Jt,sizeAttenuation:!1,size:8,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),H.frustumCulled=!1,H.renderOrder=22,e.add(H)}function I(O){q=!!O,O&&le(),be&&(be.visible=rn.visible=H.visible=q),et()}function S(){if(!q||!be)return;let O=0;for(let[bt,Lt]of Je)Ee.setFromMatrixPosition(bt.matrixWorld).toArray(ue,O),Ee.setFromMatrixPosition(Lt.matrixWorld).toArray(ue,O+3),O+=6;be.geometry.attributes.instanceStart.data.needsUpdate=!0,l.forEach((bt,Lt)=>Ee.setFromMatrixPosition(bt.matrixWorld).toArray(De,Lt*3)),H.geometry.attributes.position.needsUpdate=!0}function st(O){if(tt=!!O,O&&!fn.length){let bt=new Cs({color:16768928,wireframe:!0,transparent:!0,opacity:.38,depthWrite:!1,toneMapped:!1});for(let Lt of o){let he=Lt.isSkinnedMesh?new xr(Lt.geometry,bt):new vn(Lt.geometry,bt);Lt.isSkinnedMesh&&(he.bindMode=Lt.bindMode,he.bind(Lt.skeleton,Lt.bindMatrix)),Lt.morphTargetInfluences&&(he.morphTargetInfluences=Lt.morphTargetInfluences),he.renderOrder=12,he.frustumCulled=!1,Lt.add(he),fn.push(he)}}for(let bt of fn)bt.visible=tt;et()}function gt(O){y=O,qe("focus").value=typeof O=="string"&&qe("focus").querySelector('option[value="'+O+'"]')?O:"",typeof O=="number"?(L=O,P=.087):[L,P]=W[O]||W.side,N=1,et()}function Ct(){F=Math.max(1,Er.clientWidth),w=Math.max(1,Er.clientHeight),n.aspect=F/w,n.updateProjectionMatrix();let O=Math.max(.62,Math.min(devicePixelRatio||1,2,Math.sqrt(24e5/(F*w))));t.setPixelRatio(O),t.setSize(F,w,!1),D=!0}function St(){s.pose(x,f?u/f:0),r.updateMatrixWorld(!0);let O=["head","profile","portrait","cheek"].includes(y),bt=O||["haunch","quarter","elbow","axangle","tail","wave","seat"].includes(y),Lt=Math.sin(L),he=Math.cos(L),Ue=F>w&&window.innerHeight<=500,Jt=F<=620&&!Ue;d.visible=!!h&&y==="seat",d.visible&&d.position.setFromMatrixPosition(h.matrixWorld);let Qe=O&&m&&_;if(Qe)ht.setFromMatrixPosition(m.matrixWorld),z.setFromMatrixPosition(_.matrixWorld),yt.copy(ht).lerp(z,.465),yt.y+=.015;else if(O)yt.set(1.2,1.77,0);else if(y==="elbow"||y==="axangle")yt.set(.595,.92,0);else if(y==="haunch"||y==="quarter")yt.set(-.602,x==="Gallop"?1.058:1.11,0);else if(y==="tail")yt.set(-.973,1.256,0);else if(y==="wave")yt.set(-1.45,1.203,0);else if(y==="seat"&&h)yt.setFromMatrixPosition(h.matrixWorld);else{let kn={Stand:.01,Walk:-.035,Trot:-.076,Canter:-.105,Gallop:-.145},Fi={Stand:1.07,Walk:1.06,Trot:1.047,Canter:1.02,Gallop:.978};yt.set(kn[x],Fi[x],0)}!Qe&&y!=="seat"&&yt.multiplyScalar(c);let on=Z&&pd.classList.contains("editing")&&matchMedia("(max-width:1109px),(max-height:669px)").matches,xn=on?F*.93:Z?Math.max(150,F-(Jt?32:Ue?185:215)):F*.936,dn=on?w*.9:Z?Math.max(100,w-(Jt?153:Ue?17:70)):w*.935,Ye=Math.abs(Lt),An=x==="Walk"||x==="Stand"?2.47:x==="Trot"?2.46:x==="Gallop"?2.265:2.36,Si={Stand:3.22,Walk:3.3,Trot:3.58,Canter:3.83,Gallop:3.89}[x]*Math.abs(he)+.84*Ye,En={haunch:1.37,quarter:1.53,elbow:.83,axangle:1.01,tail:.879,wave:1.2,seat:.856,profile:1.01,portrait:1.03,cheek:1.025}[y]||1.08,Nn=bt?Math.max(En*w/dn,(y==="wave"?1.76:O&&Z&&Jt&&!on?En*.88:En*1.11)*w/xn):Math.max((An+(.21+.43*Math.abs(Math.sin(P)))*Ye)*w/dn,Math.max(1.7,Si)*w/xn);O&&Jt&&Z&&!on&&(yt.y+=Nn*c*Gs(139/w-.215,0,.094));let Tn=Nn*(bt?c:1.02)/(2*Math.tan(xv(n.fov)/2))/N;n.position.set(Lt*Math.cos(P),Math.sin(P),he*Math.cos(P)).multiplyScalar(Tn).add(yt),n.position.y=Math.max(.095,n.position.y),n.lookAt(yt),n.updateMatrixWorld(),d.visible&&d.quaternion.copy(n.quaternion),It.position.set(3.7,6.3,4.2).applyAxisAngle(Te,L),ne.position.set(-2.1,3.1,-4.8).applyAxisAngle(Te,L),fe.position.set(-4.5,1.25,1.5).applyAxisAngle(Te,L),e.environmentRotation.y=L;let pn=f*Cr[x];pt.uniforms.stepM.value=pn?pn/(4*Math.max(2,Math.round(pn/.5))):.125,pt.uniforms.offset.value=u*Cr[x],pt.uniforms.closeup.value=bt?1:0,Xt.visible=!bt,p.forEach((kn,Fi)=>{kn&&jt[Fi].setFromMatrixPosition(kn.matrixWorld)}),S(),t.render(e,n),wt(),D=!1}function ie(O){if(requestAnimationFrame(ie),nt||document.hidden)return;let bt=v?(O-v)/1e3:0;v=O,M&&f&&(u=(u+b*Math.min(.16,bt))%f),(D||M)&&St()}let Ot=new Map,Ut=0;function me(O){if(!Ot.has(O.pointerId))return;let bt=Ot.get(O.pointerId),Lt=O.clientX-bt[0],he=O.clientY-bt[1];if(Ot.set(O.pointerId,[O.clientX,O.clientY]),Ot.size===2){let[[Ue,Jt],[Qe,on]]=[...Ot.values()],xn=Math.hypot(Qe-Ue,on-Jt);Ut&&xn&&(N=Gs(N*xn/Ut,.49,3.3)),Ut=xn}else L-=Lt*4.3/Math.max(320,F),P=Gs(P+he*1.75/Math.max(285,w),-.2,1.25),["head","profile","portrait","cheek","elbow","tail","wave","seat","axangle"].includes(y)||(y="orbit"),et();D=!0}function Pt(O){Ot.delete(O.pointerId),Ut=0}i.addEventListener("pointerdown",O=>{Ot.set(O.pointerId,[O.clientX,O.clientY]),i.setPointerCapture(O.pointerId)}),i.addEventListener("pointermove",me),["pointerup","pointercancel","lostpointercapture"].forEach(O=>i.addEventListener(O,Pt));function Yt(O){N=Gs(N*O,.49,3.3),D=!0}i.addEventListener("wheel",O=>{O.preventDefault(),Yt(Math.exp(-Gs(O.deltaY,-140,140)*.0015))},{passive:!1});let ce=O=>{f&&(M=!1,u=f*((Math.round(u/f*120)+O+120)%120)/120,et())};qe("prev").onclick=()=>ce(-1),qe("next").onclick=()=>ce(1),qe("minusBtn").onclick=()=>Yt(1/1.18),qe("plusBtn").onclick=()=>Yt(1.18),qe("resetBtn").onclick=()=>gt("side");let de=()=>{M=!!(!M&&f),et()},Kt=ad((O,bt,Lt)=>{for(let he of fn)he.parent.remove(he);fn.length&&fn[0].material.dispose(),fn=[],s.replace(O,bt),c=bt.height/165;for(let he of Object.keys(us))Cr[he]=us[he][1]*c;tt&&st(!0),et(),nt&&St()},xh,O=>{O==="head"&&!["profile","portrait","cheek","head"].includes(y)&&gt("cheek"),(O==="coat"||O==="form")&&gt("side")});Ni("[data-hind]").forEach(O=>O.onclick=()=>gt(O.dataset.hind)),Ni("[data-head-view]").forEach(O=>O.onclick=()=>gt(O.dataset.headView)),qe("focus").onchange=()=>{let O=qe("focus").value;if(O==="haunch"||O==="quarter"){gt(O);return}if(O==="standChest"||O==="foldChest"){Wt(O==="standChest"?"Stand":"Gallop",!1),u=.95*f,gt("elbow"),qe("focus").value=O;return}O==="elbow"||O==="wave"||O==="axangle"?(Wt("Gallop",!1),u=.5*f):O==="tail"?(Wt("Walk",!1),u=0):["profile","portrait","cheek","seat"].includes(O)&&Wt("Stand",!1),gt(O||"side")},qe("togglePlay").onclick=de,qe("seek").addEventListener("input",O=>{M=!1,u=O.target.value/1e4*f,et()}),qe("meshBtn").onclick=()=>st(!tt),qe("boneBtn").onclick=()=>I(!q),Ni("[data-mode]").forEach(O=>O.onclick=()=>Wt(O.dataset.mode,!0)),Ni("[data-rate]").forEach(O=>O.onclick=()=>{b=Number(O.dataset.rate),et()}),Ni("[data-view]").forEach(O=>O.onclick=()=>gt(O.dataset.view)),document.addEventListener("visibilitychange",()=>v=0);let Re=()=>document.fullscreenElement||document.webkitFullscreenElement,xe=document.documentElement,ze=xe.requestFullscreen||xe.webkitRequestFullscreen,V=document.exitFullscreen||document.webkitExitFullscreen;!ze||!V?qe("fullscreen").style.display="none":(qe("fullscreen").onclick=async()=>{try{await(Re()?V.call(document):ze.call(xe))}catch{qe("fullscreen").style.display="none"}},["fullscreenchange","webkitfullscreenchange"].forEach(O=>document.addEventListener(O,()=>{dd("#fullscreen use").setAttribute("href",Re()?"#collapse":"#expand"),Ct()}))),document.addEventListener("keydown",O=>{if(O.metaKey||O.altKey||O.ctrlKey||["SELECT","INPUT","TEXTAREA"].includes(O.target.tagName))return;let bt=O.key.toLowerCase();if(O.target===qe("seek")&&["arrowleft","arrowright"].includes(bt)||bt===" "&&O.target.tagName==="BUTTON"&&O.target.matches(":focus-visible"))return;let Lt={" ":de,arrowleft:()=>ce(-1),arrowright:()=>ce(1),b:()=>I(!q),w:()=>st(!tt),r:()=>gt("side"),f:()=>qe("fullscreen").click(),1:()=>gt("side"),2:()=>gt("angle"),3:()=>gt("head"),"+":()=>Yt(1.2),"-":()=>Yt(1/1.2)};Object.hasOwn(Lt,bt)&&(O.preventDefault(),Lt[bt]())}),new ResizeObserver(()=>{Ct(),nt&&St()}).observe(Er),window.addEventListener("resize",Ct);let mt=O=>{Z!==O&&(Z=O,pd.classList.toggle("clean",!Z),Ct())};window.inspectHorse=(O,bt,Lt="side",he=!0)=>(nt=!0,mt(!!he),(Er.clientWidth!==F||Er.clientHeight!==w)&&Ct(),Wt(O,!1),Array.isArray(Lt)?(gt("cheek"),L=Lt[0],P=Lt[1],N=Lt[2]||1):gt(Lt),u=f*Gs(bt,0,1),St(),{mode:O,duration:f,phase:u/(f||1),speed:Cr[O],width:F,height:w,joints:l.length,triangles:t.info.render.triangles}),window.horseLayers=(O=!1,bt=!1)=>{I(O),st(bt),St()},window.horseResume=()=>{nt=!1,mt(!0),v=0,M=!!f,et()};let At=()=>{nt&&(nt=!1,v=0,D=!0)};["pointerdown","keydown","wheel"].forEach(O=>document.addEventListener(O,At,{capture:!0,passive:!0})),Ct(),await Kt,Wt("Stand",!1),u=0,gt("cheek"),St(),_h.style.display="none",window.horseReady=!0,requestAnimationFrame(ie)}yv().catch(xh);})();
