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

Draco Geometry Compression, Copyright The Draco Authors.
Distributed under the Apache License, Version 2.0.


                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright [yyyy] [name of copyright owner]

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Wd=0,Nh=1,Xd=2;var Zu=1,qd=2,gi=3,Ti=0,$n=1,_i=2,as=0,cr=1,Fh=2,Oh=3,Bh=4,Yd=5,ws=100,Zd=101,Jd=102,$d=103,Kd=104,jd=200,Qd=201,tp=202,ep=203,Ml=204,Sl=205,np=206,ip=207,sp=208,rp=209,op=210,ap=211,lp=212,cp=213,hp=214,bl=0,wl=1,El=2,dr=3,Al=4,Tl=5,Cl=6,Rl=7,Ju=0,up=1,fp=2,ls=0,dp=1,pp=2,mp=3,Fc=4,gp=5,_p=6,xp=7,zh="attached",vp="detached",$u=300,pr=301,mr=302,Wr=303,Il=304,Ma=306,Xr=1e3,Ts=1001,Pl=1002,ni=1003,yp=1004;var go=1005;var ai=1006,Wa=1007;var Xi=1008;var Zi=1009,Ku=1010,ju=1011,qr=1012,Oc=1013,Cs=1014,wi=1015,Ns=1016,Bc=1017,zc=1018,gr=1020,Qu=35902,tf=1021,ef=1022,Jn=1023,nf=1024,sf=1025,hr=1026,_r=1027,rf=1028,kc=1029,of=1030,Vc=1031;var Hc=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,Ll=35840,Dl=35841,Ul=35842,Nl=35843,Fl=36196,Ol=37492,Bl=37496,zl=37808,kl=37809,Vl=37810,Hl=37811,Gl=37812,Wl=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,$l=37819,Kl=37820,jl=37821,qo=36492,Ql=36494,tc=36495,af=36283,ec=36284,nc=36285,ic=36286;var Yo=2300,sc=2301,Xa=2302,kh=2400,Vh=2401,Hh=2402;var Mp=3200,Sp=3201;var lf=0,bp=1,os="",Pn="srgb",Sr="srgb-linear",Sa="linear",en="srgb";var Zs=7680;var Gh=519,wp=512,Ep=513,Ap=514,cf=515,Tp=516,Cp=517,Rp=518,Ip=519,rc=35044;var Wh="300 es",qi=2e3,Zo=2001,cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Vr=Math.PI/180,Yr=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function In(i,t,e){return Math.max(t,Math.min(e,i))}function Gc(i,t){return(i%t+t)%t}function Pp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Lp(i,t,e){return i!==t?(e-i)/(t-i):0}function Hr(i,t,e){return(1-e)*i+e*t}function Dp(i,t,e,n){return Hr(i,t,1-Math.exp(-e*n))}function Up(i,t=1){return t-Math.abs(Gc(i,t*2)-t)}function Np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Op(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Bp(i,t){return i+Math.random()*(t-i)}function zp(i){return i*(.5-Math.random())}function kp(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vp(i){return i*Vr}function Hp(i){return i*Yr}function Gp(i){return(i&i-1)===0&&i!==0}function Wp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Xp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function qp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var to={DEG2RAD:Vr,RAD2DEG:Yr,generateUUID:Ai,clamp:In,euclideanModulo:Gc,mapLinear:Pp,inverseLerp:Lp,lerp:Hr,damp:Dp,pingpong:Up,smoothstep:Np,smootherstep:Fp,randInt:Op,randFloat:Bp,randFloatSpread:zp,seededRandom:kp,degToRad:Vp,radToDeg:Hp,isPowerOfTwo:Gp,ceilPowerOfTwo:Wp,floorPowerOfTwo:Xp,setQuaternionFromProperEuler:qp,normalize:je,denormalize:xi},Fe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],m=n[5],_=n[8],x=s[0],f=s[3],u=s[6],b=s[1],M=s[4],y=s[7],L=s[2],P=s[5],U=s[8];return r[0]=o*x+a*b+l*L,r[3]=o*f+a*M+l*P,r[6]=o*u+a*y+l*U,r[1]=c*x+h*b+d*L,r[4]=c*f+h*M+d*P,r[7]=c*u+h*y+d*U,r[2]=p*x+m*b+_*L,r[5]=p*f+m*M+_*P,r[8]=p*u+m*y+_*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,m=c*r-o*l,_=e*d+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qa=new Ae;function hf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=Jo("canvas");return i.style.display="block",i}var qh={};function zr(i){i in qh||(qh[i]=!0,console.warn(i))}function Zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Jp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $p(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ve={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===en&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===en&&(i.r=ur(i.r),i.g=ur(i.g),i.b=ur(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===os?Sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yh=[.64,.33,.3,.6,.15,.06],Zh=[.2126,.7152,.0722],Jh=[.3127,.329],$h=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ve.define({[Sr]:{primaries:Yh,whitePoint:Jh,transfer:Sa,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:Zh,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:Yh,whitePoint:Jh,transfer:en,toXYZ:$h,fromXYZ:Kh,luminanceCoefficients:Zh,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}});var Js,oc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Js===void 0&&(Js=Jo("canvas")),Js.width=t.width,Js.height=t.height;let n=Js.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Js}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yi(e[n]/255)*255):e[n]=Yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kp=0,$o=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ya(s[o].image)):r.push(Ya(s[o]))}else r=Ya(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ya(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jp=0,Kn=class i extends cs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=ai,o=Xi,a=Jn,l=Zi,c=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ai(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=$u;Kn.DEFAULT_ANISOTROPY=1;var He=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],x=l[2],f=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-x)<.01&&Math.abs(_-f)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+x)<.1&&Math.abs(_+f)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(m+1)/2,L=(u+1)/2,P=(h+p)/4,U=(d+x)/4,F=(_+f)/4;return M>y&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=P/n,r=U/n):y>L?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=P/s,r=F/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=U/r,s=F/r),this.set(n,s,r,e),this}let b=Math.sqrt((f-_)*(f-_)+(d-x)*(d-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(f-_)/b,this.y=(d-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $o(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ji=class extends ac{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ko=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends Kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==p||c!==m||h!==_){let f=1-a,u=l*p+c*m+h*_+d*x,b=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let L=Math.sqrt(M),P=Math.atan2(L,u*b);f=Math.sin(f*P)/L,a=Math.sin(a*P)/L}let y=a*b;if(l=l*f+p*y,c=c*f+m*y,h=h*f+_*y,d=d*f+x*y,f===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=L,c*=L,h*=L,d*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*d+l*m-c*p,t[e+1]=l*_+h*p+c*d-a*m,t[e+2]=c*_+h*m+a*p-l*d,t[e+3]=h*_-a*d-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*m*_,this._y=c*m*d-p*h*_,this._z=c*h*_+p*m*d,this._w=c*h*d-p*m*_;break;case"YXZ":this._x=p*h*d+c*m*_,this._y=c*m*d-p*h*_,this._z=c*h*_-p*m*d,this._w=c*h*d+p*m*_;break;case"ZXY":this._x=p*h*d-c*m*_,this._y=c*m*d+p*h*_,this._z=c*h*_+p*m*d,this._w=c*h*d-p*m*_;break;case"ZYX":this._x=p*h*d-c*m*_,this._y=c*m*d+p*h*_,this._z=c*h*_-p*m*d,this._w=c*h*d+p*m*_;break;case"YZX":this._x=p*h*d+c*m*_,this._y=c*m*d+p*h*_,this._z=c*h*_-p*m*d,this._w=c*h*d-p*m*_;break;case"XZY":this._x=p*h*d-c*m*_,this._y=c*m*d-p*h*_,this._z=c*h*_+p*m*d,this._w=c*h*d+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Za.copy(this).projectOnVector(t),this.sub(Za)}reflect(t){return this.sub(Za.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Za=new K,jh=new hs,ii=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_o.copy(n.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Nr),xo.subVectors(this.max,Nr),$s.subVectors(t.a,Nr),Ks.subVectors(t.b,Nr),js.subVectors(t.c,Nr),ts.subVectors(Ks,$s),es.subVectors(js,Ks),_s.subVectors($s,js);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-_s.z,_s.y,ts.z,0,-ts.x,es.z,0,-es.x,_s.z,0,-_s.x,-ts.y,ts.x,0,-es.y,es.x,0,-_s.y,_s.x,0];return!Ja(e,$s,Ks,js,xo)||(e=[1,0,0,0,1,0,0,0,1],!Ja(e,$s,Ks,js,xo))?!1:(vo.crossVectors(ts,es),e=[vo.x,vo.y,vo.z],Ja(e,$s,Ks,js,xo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Bi=[new K,new K,new K,new K,new K,new K,new K,new K],di=new K,_o=new ii,$s=new K,Ks=new K,js=new K,ts=new K,es=new K,_s=new K,Nr=new K,xo=new K,vo=new K,xs=new K;function Ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xs.fromArray(i,r);let a=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),l=t.dot(xs),c=e.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Qp=new ii,Fr=new K,$a=new K,li=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fr.subVectors(t,this.center);let e=Fr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fr.copy(t.center).add($a)),this.expandByPoint(Fr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new K,Ka=new K,yo=new K,ns=new K,ja=new K,Mo=new K,Qa=new K,Zr=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ka.copy(t).add(e).multiplyScalar(.5),yo.copy(e).sub(t).normalize(),ns.copy(this.origin).sub(Ka);let r=t.distanceTo(e)*.5,o=-this.direction.dot(yo),a=ns.dot(this.direction),l=-ns.dot(yo),c=ns.lengthSq(),h=Math.abs(1-o*o),d,p,m,_;if(h>0)if(d=o*l-a,p=o*a-l,_=r*h,d>=0)if(p>=-_)if(p<=_){let x=1/h;d*=x,p*=x,m=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;else p<=-_?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c):p<=_?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),m=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ka).addScaledVector(yo,p),m}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){ja.subVectors(e,t),Mo.subVectors(n,t),Qa.crossVectors(ja,Mo);let o=this.direction.dot(Qa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(ns,Mo));if(l<0)return null;let c=a*this.direction.dot(ja.cross(ns));if(c<0||l+c>o)return null;let h=-a*ns.dot(Qa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,p,m,_,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,p,m,_,x,f)}set(t,e,n,s,r,o,a,l,c,h,d,p,m,_,x,f){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=m,u[7]=_,u[11]=x,u[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,m=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,m=l*d,_=c*h,x=c*d;e[0]=p+x*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,m=l*d,_=c*h,x=c*d;e[0]=p-x*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,m=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=_*c-m,e[8]=p*c+x,e[1]=l*d,e[5]=x*c+p,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=x-p*d,e[8]=_*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+_,e[10]=p-x*d}else if(t.order==="XZY"){let p=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+x,e[5]=o*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=x*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),is.crossVectors(n,ti),is.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),is.crossVectors(n,ti)),is.normalize(),So.crossVectors(ti,is),s[0]=is.x,s[4]=So.x,s[8]=ti.x,s[1]=is.y,s[5]=So.y,s[9]=ti.y,s[2]=is.z,s[6]=So.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],m=n[13],_=n[2],x=n[6],f=n[10],u=n[14],b=n[3],M=n[7],y=n[11],L=n[15],P=s[0],U=s[4],F=s[8],w=s[12],v=s[1],D=s[5],it=s[9],Y=s[13],Q=s[2],J=s[6],X=s[10],xt=s[14],ht=s[3],z=s[7],tt=s[11],Et=s[15];return r[0]=o*P+a*v+l*Q+c*ht,r[4]=o*U+a*D+l*J+c*z,r[8]=o*F+a*it+l*X+c*tt,r[12]=o*w+a*Y+l*xt+c*Et,r[1]=h*P+d*v+p*Q+m*ht,r[5]=h*U+d*D+p*J+m*z,r[9]=h*F+d*it+p*X+m*tt,r[13]=h*w+d*Y+p*xt+m*Et,r[2]=_*P+x*v+f*Q+u*ht,r[6]=_*U+x*D+f*J+u*z,r[10]=_*F+x*it+f*X+u*tt,r[14]=_*w+x*Y+f*xt+u*Et,r[3]=b*P+M*v+y*Q+L*ht,r[7]=b*U+M*D+y*J+L*z,r[11]=b*F+M*it+y*X+L*tt,r[15]=b*w+M*Y+y*xt+L*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],m=t[14],_=t[3],x=t[7],f=t[11],u=t[15];return _*(+r*l*d-s*c*d-r*a*p+n*c*p+s*a*m-n*l*m)+x*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*h-r*l*h)+f*(+e*c*d-e*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*p+s*o*d-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],m=t[11],_=t[12],x=t[13],f=t[14],u=t[15],b=d*f*c-x*p*c+x*l*m-a*f*m-d*l*u+a*p*u,M=_*p*c-h*f*c-_*l*m+o*f*m+h*l*u-o*p*u,y=h*x*c-_*d*c+_*a*m-o*x*m-h*a*u+o*d*u,L=_*d*l-h*x*l-_*a*p+o*x*p+h*a*f-o*d*f,P=e*b+n*M+s*y+r*L;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return t[0]=b*U,t[1]=(x*p*r-d*f*r-x*s*m+n*f*m+d*s*u-n*p*u)*U,t[2]=(a*f*r-x*l*r+x*s*c-n*f*c-a*s*u+n*l*u)*U,t[3]=(d*l*r-a*p*r-d*s*c+n*p*c+a*s*m-n*l*m)*U,t[4]=M*U,t[5]=(h*f*r-_*p*r+_*s*m-e*f*m-h*s*u+e*p*u)*U,t[6]=(_*l*r-o*f*r-_*s*c+e*f*c+o*s*u-e*l*u)*U,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*m+e*l*m)*U,t[8]=y*U,t[9]=(_*d*r-h*x*r-_*n*m+e*x*m+h*n*u-e*d*u)*U,t[10]=(o*x*r-_*a*r+_*n*c-e*x*c-o*n*u+e*a*u)*U,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*m-e*a*m)*U,t[12]=L*U,t[13]=(h*x*s-_*d*s+_*n*p-e*x*p-h*n*f+e*d*f)*U,t[14]=(_*a*s-o*x*s-_*n*l+e*x*l+o*n*f-e*a*f)*U,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*p+e*a*p)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,m=r*h,_=r*d,x=o*h,f=o*d,u=a*d,b=l*c,M=l*h,y=l*d,L=n.x,P=n.y,U=n.z;return s[0]=(1-(x+u))*L,s[1]=(m+y)*L,s[2]=(_-M)*L,s[3]=0,s[4]=(m-y)*P,s[5]=(1-(p+u))*P,s[6]=(f+b)*P,s[7]=0,s[8]=(_+M)*U,s[9]=(f-b)*U,s[10]=(1-(p+x))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);let c=1/r,h=1/o,d=1/a;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=d,pi.elements[9]*=d,pi.elements[10]*=d,e.setFromRotationMatrix(pi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=qi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,_;if(a===qi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Zo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=qi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),p=(e+t)*c,m=(n+s)*h,_,x;if(a===qi)_=(o+r)*d,x=-2*d;else if(a===Zo)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qs=new K,pi=new Le,tm=new K(0,0,0),em=new K(1,1,1),is=new K,So=new K,ti=new K,Qh=new Le,tu=new hs,Ci=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(In(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(In(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-In(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0,eu=new K,tr=new hs,ki=new Le,bo=new K,Or=new K,im=new K,sm=new hs,nu=new K(1,0,0),iu=new K(0,1,0),su=new K(0,0,1),ru={type:"added"},rm={type:"removed"},er={type:"childadded",child:null},tl={type:"childremoved",child:null},Sn=class i extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new Ci,n=new hs,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ae}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bo.copy(t):bo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Or,bo,this.up):ki.lookAt(bo,Or,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(ki),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),tl.child=t,this.dispatchEvent(tl),tl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new K(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=new K,Vi=new K,el=new K,Hi=new K,nr=new K,ir=new K,ou=new K,nl=new K,il=new K,sl=new K,rl=new He,ol=new He,al=new He,Es=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mi.subVectors(s,e),Vi.subVectors(n,e),el.subVectors(t,e);let o=mi.dot(mi),a=mi.dot(Vi),l=mi.dot(el),c=Vi.dot(Vi),h=Vi.dot(el),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(c*l-a*h)*p,_=(o*h-a*l)*p;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return rl.setScalar(0),ol.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(t,e),ol.fromBufferAttribute(t,n),al.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(rl,r.x),o.addScaledVector(ol,r.y),o.addScaledVector(al,r.z),o}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),Vi.subVectors(t,e),mi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),mi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;nr.subVectors(s,n),ir.subVectors(r,n),nl.subVectors(t,n);let l=nr.dot(nl),c=ir.dot(nl);if(l<=0&&c<=0)return e.copy(n);il.subVectors(t,s);let h=nr.dot(il),d=ir.dot(il);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(nr,o);sl.subVectors(t,r);let m=nr.dot(sl),_=ir.dot(sl);if(_>=0&&m<=_)return e.copy(r);let x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(ir,a);let f=h*_-m*d;if(f<=0&&d-h>=0&&m-_>=0)return ou.subVectors(r,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(ou,a);let u=1/(f+x+p);return o=x*u,a=p*u,e.copy(n).addScaledVector(nr,o).addScaledVector(ir,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},wo={h:0,s:0,l:0};function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Gc(t,1),e=In(e,0,1),n=In(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ll(o,r,t+1/3),this.g=ll(o,r,t),this.b=ll(o,r,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let n=uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return Ve.fromWorkingColorSpace(Bn.copy(this),t),Math.round(In(Bn.r*255,0,255))*65536+Math.round(In(Bn.g*255,0,255))*256+Math.round(In(Bn.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Bn.copy(this),e);let n=Bn.r,s=Bn.g,r=Bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=Pn){Ve.fromWorkingColorSpace(Bn.copy(this),t);let e=Bn.r,n=Bn.g,s=Bn.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(wo);let n=Hr(ss.h,wo.h,e),s=Hr(ss.s,wo.s,e),r=Hr(ss.l,wo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Se;Se.NAMES=uf;var om=0,$i=class extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ai(),this.name="",this.blending=cr,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=Sl,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zs,this.stencilZFail=Zs,this.stencilZPass=Zs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cr&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ml&&(n.blendSrc=this.blendSrc),this.blendDst!==Sl&&(n.blendDst=this.blendDst),this.blendEquation!==ws&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rs=class extends $i{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wi=am();function am(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function lm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=In(i,-65504,65504),Wi.floatView[0]=i;let t=Wi.uint32View[0],e=t>>23&511;return Wi.baseTable[e]+((t&8388607)>>Wi.shiftTable[e])}function cm(i){let t=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[t]+(i&1023)]+Wi.exponentTable[t],Wi.floatView[0]}var ff={toHalfFloat:lm,fromHalfFloat:cm},xn=new K,Eo=new Fe,hn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rc&&(t.usage=this.usage),t}};var Qo=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mn=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hm=0,oi=new Le,cl=new Sn,sr=new K,ei=new ii,Br=new ii,Rn=new K,zn=class i extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hf(t)?ta:Qo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,n){return oi.makeTranslation(t,e,n),this.applyMatrix4(oi),this}scale(t,e,n){return oi.makeScale(t,e,n),this.applyMatrix4(oi),this}lookAt(t){return cl.lookAt(t),cl.updateMatrix(),this.applyMatrix4(cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mn(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(ei.min,Br.min),ei.expandByPoint(Rn),Rn.addVectors(ei.max,Br.max),ei.expandByPoint(Rn)):(ei.expandByPoint(Br.min),ei.expandByPoint(Br.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rn.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),Rn.add(sr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let F=0;F<n.count;F++)a[F]=new K,l[F]=new K;let c=new K,h=new K,d=new K,p=new Fe,m=new Fe,_=new Fe,x=new K,f=new K;function u(F,w,v){c.fromBufferAttribute(n,F),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,v),p.fromBufferAttribute(r,F),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,v),h.sub(c),d.sub(c),m.sub(p),_.sub(p);let D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),f.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(D),a[F].add(x),a[w].add(x),a[v].add(x),l[F].add(f),l[w].add(f),l[v].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,w=b.length;F<w;++F){let v=b[F],D=v.start,it=v.count;for(let Y=D,Q=D+it;Y<Q;Y+=3)u(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let M=new K,y=new K,L=new K,P=new K;function U(F){L.fromBufferAttribute(s,F),P.copy(L);let w=a[F];M.copy(w),M.sub(L.multiplyScalar(L.dot(w))).normalize(),y.crossVectors(P,w);let D=y.dot(l[F])<0?-1:1;o.setXYZW(F,M.x,M.y,M.z,D)}for(let F=0,w=b.length;F<w;++F){let v=b[F],D=v.start,it=v.count;for(let Y=D,Q=D+it;Y<Q;Y+=3)U(t.getX(Y+0)),U(t.getX(Y+1)),U(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new K,r=new K,o=new K,a=new K,l=new K,c=new K,h=new K,d=new K;if(t)for(let p=0,m=t.count;p<m;p+=3){let _=t.getX(p+0),x=t.getX(p+1),f=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),m=0,_=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let u=0;u<h;u++)p[_++]=c[m++]}return new hn(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,m=d.length;p<m;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new Le,vs=new Zr,Ao=new li,lu=new K,To=new K,Co=new K,Ro=new K,hl=new K,Io=new K,cu=new K,Po=new K,yn=class extends Sn{constructor(t=new zn,e=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(hl.fromBufferAttribute(d,t),o?Io.addScaledVector(hl,h):Io.addScaledVector(hl.sub(e),h))}e.add(Io)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(r),vs.copy(t.ray).recast(t.near),!(Ao.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Ao,lu)===null||vs.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(au.copy(r).invert(),vs.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=p.length;_<x;_++){let f=p[_],u=o[f.materialIndex],b=Math.max(f.start,m.start),M=Math.min(a.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,L=M;y<L;y+=3){let P=a.getX(y),U=a.getX(y+1),F=a.getX(y+2);s=Lo(this,u,t,n,c,h,d,P,U,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let f=_,u=x;f<u;f+=3){let b=a.getX(f),M=a.getX(f+1),y=a.getX(f+2);s=Lo(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=p.length;_<x;_++){let f=p[_],u=o[f.materialIndex],b=Math.max(f.start,m.start),M=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let y=b,L=M;y<L;y+=3){let P=y,U=y+1,F=y+2;s=Lo(this,u,t,n,c,h,d,P,U,F),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let f=_,u=x;f<u;f+=3){let b=f,M=f+1,y=f+2;s=Lo(this,o,t,n,c,h,d,b,M,y),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}};function um(i,t,e,n,s,r,o,a){let l;if(t.side===$n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ti,a),l===null)return null;Po.copy(a),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Lo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,To),i.getVertexPosition(l,Co),i.getVertexPosition(c,Ro);let h=um(i,t,e,n,To,Co,Ro,cu);if(h){let d=new K;Es.getBarycoord(cu,To,Co,Ro,d),s&&(h.uv=Es.getInterpolatedAttribute(s,a,l,c,d,new Fe)),r&&(h.uv1=Es.getInterpolatedAttribute(r,a,l,c,d,new Fe)),o&&(h.normal=Es.getInterpolatedAttribute(o,a,l,c,d,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new K,materialIndex:0};Es.getNormal(To,Co,Ro,p.normal),h.face=p,h.barycoord=d}return h}var Jr=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(h,3)),this.setAttribute("uv",new Mn(d,2));function _(x,f,u,b,M,y,L,P,U,F,w){let v=y/U,D=L/F,it=y/2,Y=L/2,Q=P/2,J=U+1,X=F+1,xt=0,ht=0,z=new K;for(let tt=0;tt<X;tt++){let Et=tt*D-Y;for(let Gt=0;Gt<J;Gt++){let Kt=Gt*v-it;z[x]=Kt*b,z[f]=Et*M,z[u]=Q,c.push(z.x,z.y,z.z),z[x]=0,z[f]=0,z[u]=P>0?1:-1,h.push(z.x,z.y,z.z),d.push(Gt/U),d.push(1-tt/F),xt+=1}}for(let tt=0;tt<F;tt++)for(let Et=0;Et<U;Et++){let Gt=p+Et+J*tt,Kt=p+Et+J*(tt+1),pt=p+(Et+1)+J*(tt+1),Dt=p+(Et+1)+J*tt;l.push(Gt,Kt,Dt),l.push(Kt,pt,Dt),ht+=6}a.addGroup(m,ht,w),m+=ht,p+=xt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Hn(i){let t={};for(let e=0;e<i.length;e++){let n=xr(i[e]);for(let s in n)t[s]=n[s]}return t}function fm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function df(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var ba={clone:xr,merge:Hn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends $i{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=pm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=fm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rs=new K,hu=new Fe,uu=new Fe,Gn=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Yr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,cc=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new Gn(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new Gn(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new Gn(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new Gn(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new Gn(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},na=class extends Kn{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hc=class extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ai}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jr(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:as});r.uniforms.tEquirect.value=e;let o=new yn(s,r),a=e.minFilter;return e.minFilter===Xi&&(e.minFilter=ai),new cc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ul=new K,mm=new K,gm=new Ae,Gi=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ul.subVectors(n,e).cross(mm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ul),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gm.getNormalMatrix(t),s=this.coplanarPoint(ul).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new li,Do=new K,$r=class{constructor(t=new Gi,e=new Gi,n=new Gi,s=new Gi,r=new Gi,o=new Gi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],p=s[7],m=s[8],_=s[9],x=s[10],f=s[11],u=s[12],b=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,p-c,f-m,y-u).normalize(),n[1].setComponents(l+r,p+c,f+m,y+u).normalize(),n[2].setComponents(l+o,p+h,f+_,y+b).normalize(),n[3].setComponents(l-o,p-h,f-_,y-b).normalize(),n[4].setComponents(l-a,p-d,f-x,y-M).normalize(),e===qi)n[5].setComponents(l+a,p+d,f+x,y+M).normalize();else if(e===Zo)n[5].setComponents(a,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){return ys.center.set(0,0,0),ys.radius=.7071067811865476,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Do.x=s.normal.x>0?t.max.x:t.min.x,Do.y=s.normal.y>0?t.max.y:t.min.y,Do.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Do)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _m(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<d.length;m++){let _=d[p],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,d[p]=x)}d.length=p+1;for(let m=0,_=d.length;m<_;m++){let x=d[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Is=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,m=[],_=[],x=[],f=[];for(let u=0;u<h;u++){let b=u*p-o;for(let M=0;M<c;M++){let y=M*d-r;_.push(y,-b,0),x.push(0,0,1),f.push(M/a),f.push(1-u/l)}}for(let u=0;u<l;u++)for(let b=0;b<a;b++){let M=b+c*u,y=b+c*(u+1),L=b+1+c*(u+1),P=b+1+c*u;m.push(M,y,P),m.push(y,L,P)}this.setIndex(m),this.setAttribute("position",new Mn(_,3)),this.setAttribute("normal",new Mn(x,3)),this.setAttribute("uv",new Mn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},xm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Am=`#ifdef USE_BATCHING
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
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
}`,Eg=`#define DISTANCE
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
}`,Ag=`#define DISTANCE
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
}`,Re={alphahash_fragment:xm,alphahash_pars_fragment:vm,alphamap_fragment:ym,alphamap_pars_fragment:Mm,alphatest_fragment:Sm,alphatest_pars_fragment:bm,aomap_fragment:wm,aomap_pars_fragment:Em,batching_pars_vertex:Am,batching_vertex:Tm,begin_vertex:Cm,beginnormal_vertex:Rm,bsdfs:Im,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Um,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Fm,color_fragment:Om,color_pars_fragment:Bm,color_pars_vertex:zm,color_vertex:km,common:Vm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:Wm,displacementmap_vertex:Xm,emissivemap_fragment:qm,emissivemap_pars_fragment:Ym,colorspace_fragment:Zm,colorspace_pars_fragment:Jm,envmap_fragment:$m,envmap_common_pars_fragment:Km,envmap_pars_fragment:jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:f0,lights_phong_fragment:d0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:x0,lights_fragment_end:v0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:S0,logdepthbuf_vertex:b0,map_fragment:w0,map_pars_fragment:E0,map_particle_fragment:A0,map_particle_pars_fragment:T0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:R0,morphinstance_vertex:I0,morphcolor_vertex:P0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:H0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:q0,premultiplied_alpha_fragment:Y0,project_vertex:Z0,dithering_fragment:J0,dithering_pars_fragment:$0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tg,shadowmap_vertex:eg,shadowmask_pars_fragment:ng,skinbase_vertex:ig,skinning_pars_vertex:sg,skinning_vertex:rg,skinnormal_vertex:og,specularmap_fragment:ag,specularmap_pars_fragment:lg,tonemapping_fragment:cg,tonemapping_pars_fragment:hg,transmission_fragment:ug,transmission_pars_fragment:fg,uv_pars_fragment:dg,uv_pars_vertex:pg,uv_vertex:mg,worldpos_vertex:gg,background_vert:_g,background_frag:xg,backgroundCube_vert:vg,backgroundCube_frag:yg,cube_vert:Mg,cube_frag:Sg,depth_vert:bg,depth_frag:wg,distanceRGBA_vert:Eg,distanceRGBA_frag:Ag,equirect_vert:Tg,equirect_frag:Cg,linedashed_vert:Rg,linedashed_frag:Ig,meshbasic_vert:Pg,meshbasic_frag:Lg,meshlambert_vert:Dg,meshlambert_frag:Ug,meshmatcap_vert:Ng,meshmatcap_frag:Fg,meshnormal_vert:Og,meshnormal_frag:Bg,meshphong_vert:zg,meshphong_frag:kg,meshphysical_vert:Vg,meshphysical_frag:Hg,meshtoon_vert:Gg,meshtoon_frag:Wg,points_vert:Xg,points_frag:qg,shadow_vert:Yg,shadow_frag:Zg,sprite_vert:Jg,sprite_frag:$g},zt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},Wn={basic:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Hn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Hn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Se(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Hn([zt.points,zt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Hn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Hn([zt.common,zt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Hn([zt.sprite,zt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:Hn([zt.common,zt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:Hn([zt.lights,zt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Wn.physical={uniforms:Hn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Uo={r:0,b:0,g:0},Ms=new Ci,Kg=new Le;function jg(i,t,e,n,s,r,o){let a=new Se(0),l=r===!0?0:1,c,h,d=null,p=0,m=null;function _(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1,y=_(b);y===null?u(a,l):y&&y.isColor&&(u(y,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(b,M){let y=_(M);y&&(y.isCubeTexture||y.mapping===Ma)?(h===void 0&&(h=new yn(new Jr(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:xr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ms.copy(M.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(Ms)),h.material.toneMapped=Ve.getTransfer(y.colorSpace)!==en,(d!==y||p!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,p=y.version,m=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new yn(new Is(2,2),new jn({name:"BackgroundMaterial",uniforms:xr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ve.getTransfer(y.colorSpace)!==en,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,m=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function u(b,M){b.getRGB(Uo,df(i)),n.buffers.color.setClear(Uo.r,Uo.g,Uo.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,u(a,l)},render:x,addToRenderList:f}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(v,D,it,Y,Q){let J=!1,X=d(Y,it,D);r!==X&&(r=X,c(r.object)),J=m(v,Y,it,Q),J&&_(v,Y,it,Q),Q!==null&&t.update(Q,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,y(v,D,it,Y),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function d(v,D,it){let Y=it.wireframe===!0,Q=n[v.id];Q===void 0&&(Q={},n[v.id]=Q);let J=Q[D.id];J===void 0&&(J={},Q[D.id]=J);let X=J[Y];return X===void 0&&(X=p(l()),J[Y]=X),X}function p(v){let D=[],it=[],Y=[];for(let Q=0;Q<e;Q++)D[Q]=0,it[Q]=0,Y[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:it,attributeDivisors:Y,object:v,attributes:{},index:null}}function m(v,D,it,Y){let Q=r.attributes,J=D.attributes,X=0,xt=it.getAttributes();for(let ht in xt)if(xt[ht].location>=0){let tt=Q[ht],Et=J[ht];if(Et===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),tt===void 0||tt.attribute!==Et||Et&&tt.data!==Et.data)return!0;X++}return r.attributesNum!==X||r.index!==Y}function _(v,D,it,Y){let Q={},J=D.attributes,X=0,xt=it.getAttributes();for(let ht in xt)if(xt[ht].location>=0){let tt=J[ht];tt===void 0&&(ht==="instanceMatrix"&&v.instanceMatrix&&(tt=v.instanceMatrix),ht==="instanceColor"&&v.instanceColor&&(tt=v.instanceColor));let Et={};Et.attribute=tt,tt&&tt.data&&(Et.data=tt.data),Q[ht]=Et,X++}r.attributes=Q,r.attributesNum=X,r.index=Y}function x(){let v=r.newAttributes;for(let D=0,it=v.length;D<it;D++)v[D]=0}function f(v){u(v,0)}function u(v,D){let it=r.newAttributes,Y=r.enabledAttributes,Q=r.attributeDivisors;it[v]=1,Y[v]===0&&(i.enableVertexAttribArray(v),Y[v]=1),Q[v]!==D&&(i.vertexAttribDivisor(v,D),Q[v]=D)}function b(){let v=r.newAttributes,D=r.enabledAttributes;for(let it=0,Y=D.length;it<Y;it++)D[it]!==v[it]&&(i.disableVertexAttribArray(it),D[it]=0)}function M(v,D,it,Y,Q,J,X){X===!0?i.vertexAttribIPointer(v,D,it,Q,J):i.vertexAttribPointer(v,D,it,Y,Q,J)}function y(v,D,it,Y){x();let Q=Y.attributes,J=it.getAttributes(),X=D.defaultAttributeValues;for(let xt in J){let ht=J[xt];if(ht.location>=0){let z=Q[xt];if(z===void 0&&(xt==="instanceMatrix"&&v.instanceMatrix&&(z=v.instanceMatrix),xt==="instanceColor"&&v.instanceColor&&(z=v.instanceColor)),z!==void 0){let tt=z.normalized,Et=z.itemSize,Gt=t.get(z);if(Gt===void 0)continue;let Kt=Gt.buffer,pt=Gt.type,Dt=Gt.bytesPerElement,Wt=pt===i.INT||pt===i.UNSIGNED_INT||z.gpuType===Oc;if(z.isInterleavedBufferAttribute){let It=z.data,ee=It.stride,fe=z.offset;if(It.isInstancedInterleavedBuffer){for(let Ee=0;Ee<ht.locationSize;Ee++)u(ht.location+Ee,It.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Ee=0;Ee<ht.locationSize;Ee++)f(ht.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Ee=0;Ee<ht.locationSize;Ee++)M(ht.location+Ee,Et/ht.locationSize,pt,tt,ee*Dt,(fe+Et/ht.locationSize*Ee)*Dt,Wt)}else{if(z.isInstancedBufferAttribute){for(let It=0;It<ht.locationSize;It++)u(ht.location+It,z.meshPerAttribute);v.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let It=0;It<ht.locationSize;It++)f(ht.location+It);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let It=0;It<ht.locationSize;It++)M(ht.location+It,Et/ht.locationSize,pt,tt,Et*Dt,Et/ht.locationSize*It*Dt,Wt)}}else if(X!==void 0){let tt=X[xt];if(tt!==void 0)switch(tt.length){case 2:i.vertexAttrib2fv(ht.location,tt);break;case 3:i.vertexAttrib3fv(ht.location,tt);break;case 4:i.vertexAttrib4fv(ht.location,tt);break;default:i.vertexAttrib1fv(ht.location,tt)}}}}b()}function L(){F();for(let v in n){let D=n[v];for(let it in D){let Y=D[it];for(let Q in Y)h(Y[Q].object),delete Y[Q];delete D[it]}delete n[v]}}function P(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let it in D){let Y=D[it];for(let Q in Y)h(Y[Q].object),delete Y[Q];delete D[it]}delete n[v.id]}function U(v){for(let D in n){let it=n[D];if(it[v.id]===void 0)continue;let Y=it[v.id];for(let Q in Y)h(Y[Q].object),delete Y[Q];delete it[v.id]}}function F(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:w,dispose:L,releaseStatesOfGeometry:P,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function t1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function l(c,h,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*p[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function e1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Jn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let F=U===Ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Zi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==wi&&!F)}function l(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=_>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:f,maxAttributes:u,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:L,maxSamples:P}}function n1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Gi,a=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,m){let _=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!f)r?h(null):c();else{let b=r?0:n,M=b*4,y=u.clippingState||null;l.value=y,y=h(_,p,M,m);for(let L=0;L!==M;++L)y[L]=e[L];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,m,_){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,_!==!0||f===null){let u=m+x*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<u)&&(f=new Float32Array(u));for(let M=0,y=m;M!==x;++M,y+=4)o.copy(d[M]).applyMatrix4(b,a),o.normal.toArray(f,y),f[y+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function i1(i){let t=new WeakMap;function e(o,a){return a===Wr?o.mapping=pr:a===Il&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wr||a===Il)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lr=4,fu=[.125,.215,.35,.446,.526,.582],As=20,fl=new ia,du=new Se,dl=null,pl=0,ml=0,gl=!1,bs=(1+Math.sqrt(5))/2,ar=1/bs,pu=[new K(-bs,ar,0),new K(bs,ar,0),new K(-ar,0,bs),new K(ar,0,bs),new K(0,bs,-ar),new K(0,bs,ar),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_u(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(dl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,No(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),dl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:Ns,format:Jn,colorSpace:Sr,depthBuffer:!1},s=mu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s1(r)),this._blurMaterial=r1(r,t,e)}return s}_compileMaterial(t){let e=new yn(this._lodPlanes[0],t);this._renderer.compile(e,fl)}_sceneToCubeUV(t,e,n,s){let a=new Gn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(du),h.toneMapping=ls,h.autoClear=!1;let m=new Rs({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),_=new yn(new Jr,m),x=!1,f=t.background;f?f.isColor&&(m.color.copy(f),t.background=null,x=!0):(m.color.copy(du),x=!0);for(let u=0;u<6;u++){let b=u%3;b===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):b===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let M=this._cubeSize;No(s,b*M,u>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=d,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_u()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new yn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;No(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,fl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=pu[(s-r-1)%pu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new yn(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*As-1),x=r/_,f=isFinite(r)?1+Math.floor(h*x):As;f>As&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${As}`);let u=[],b=0;for(let U=0;U<As;++U){let F=U/x,w=Math.exp(-F*F/2);u.push(w),U===0?b+=w:U<f&&(b+=2*w)}for(let U=0;U<u.length;U++)u[U]=u[U]/b;p.envMap.value=t.texture,p.samples.value=f,p.weights.value=u,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=_,p.mipInt.value=M-n;let y=this._sizeLods[s],L=3*y*(s>M-lr?s-M+lr:0),P=4*(this._cubeSize-y);No(e,L,P,3*y,2*y),l.setRenderTarget(e),l.render(d,fl)}};function s1(i){let t=[],e=[],n=[],s=i,r=i-lr+1+fu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-lr?l=fu[o-i+lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,f=2,u=1,b=new Float32Array(x*_*m),M=new Float32Array(f*_*m),y=new Float32Array(u*_*m);for(let P=0;P<m;P++){let U=P%3*2/3-1,F=P>2?0:-1,w=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];b.set(w,x*_*P),M.set(p,f*_*P);let v=[P,P,P,P,P,P];y.set(v,u*_*P)}let L=new zn;L.setAttribute("position",new hn(b,x)),L.setAttribute("uv",new hn(M,f)),L.setAttribute("faceIndex",new hn(y,u)),t.push(L),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mu(i,t,e){let n=new Ji(i,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function No(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function r1(i,t,e){let n=new Float32Array(As),s=new K(0,1,0);return new jn({name:"SphericalGaussianBlur",defines:{n:As,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function gu(){return new jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function _u(){return new jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function o1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Wr||l===Il,h=l===pr||l===mr;if(c||h){let d=t.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new sa(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new sa(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function a1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function l1(i,t,e,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let _ in p.attributes)t.remove(p.attributes[_]);for(let _ in p.morphAttributes){let x=p.morphAttributes[_];for(let f=0,u=x.length;f<u;f++)t.remove(x[f])}p.removeEventListener("dispose",o),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let _ in p)t.update(p[_],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let _ in m){let x=m[_];for(let f=0,u=x.length;f<u;f++)t.update(x[f],i.ARRAY_BUFFER)}}function c(d){let p=[],m=d.index,_=d.attributes.position,x=0;if(m!==null){let b=m.array;x=m.version;for(let M=0,y=b.length;M<y;M+=3){let L=b[M+0],P=b[M+1],U=b[M+2];p.push(L,P,P,U,U,L)}}else if(_!==void 0){let b=_.array;x=_.version;for(let M=0,y=b.length/3-1;M<y;M+=3){let L=M+0,P=M+1,U=M+2;p.push(L,P,P,U,U,L)}}else return;let f=new(hf(p)?ta:Qo)(p,1);f.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,f)}function h(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function c1(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*o,_),e.update(m,n,_))}function h(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let f=0;for(let u=0;u<_;u++)f+=m[u];e.update(f,n,1)}function d(p,m,_,x){if(_===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let u=0;u<p.length;u++)c(p[u]/o,m[u],x[u]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,x,0,_);let u=0;for(let b=0;b<_;b++)u+=m[b]*x[b];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function h1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function u1(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let w=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;m===!0&&(M=1),_===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,L=1;y>t.maxTextureSize&&(L=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let P=new Float32Array(y*L*4*d),U=new Ko(P,y,L,d);U.type=wi,U.needsUpdate=!0;let F=M*4;for(let v=0;v<d;v++){let D=f[v],it=u[v],Y=b[v],Q=y*L*4*v;for(let J=0;J<D.count;J++){let X=J*F;m===!0&&(s.fromBufferAttribute(D,J),P[Q+X+0]=s.x,P[Q+X+1]=s.y,P[Q+X+2]=s.z,P[Q+X+3]=0),_===!0&&(s.fromBufferAttribute(it,J),P[Q+X+4]=s.x,P[Q+X+5]=s.y,P[Q+X+6]=s.z,P[Q+X+7]=0),x===!0&&(s.fromBufferAttribute(Y,J),P[Q+X+8]=s.x,P[Q+X+9]=s.y,P[Q+X+10]=s.z,P[Q+X+11]=Y.itemSize===4?s.w:1)}}p={count:d,texture:U,size:new Fe(y,L)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let _=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function f1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ra=class extends Kn{constructor(t,e,n,s,r,o,a,l,c,h=hr){if(h!==hr&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hr&&(n=Cs),n===void 0&&h===_r&&(n=gr),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ni,this.minFilter=l!==void 0?l:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mf=new Kn,xu=new ra(1,1),gf=new Ko,_f=new lc,xf=new na,vu=[],yu=[],Mu=new Float32Array(16),Su=new Float32Array(9),bu=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=vu[s];if(r===void 0&&(r=new Float32Array(s),vu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wa(i,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function d1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),wn(e,n)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;Su.set(n),i.uniformMatrix3fv(this.addr,!1,Su),wn(e,n)}}function v1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(bn(e,n))return;Mu.set(n),i.uniformMatrix4fv(this.addr,!1,Mu),wn(e,n)}}function y1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function M1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function w1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function E1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xu.compareFunction=cf,r=xu):r=mf,e.setTexture2D(t||r,s)}function R1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_f,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xf,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gf,s)}function L1(i){switch(i){case 5126:return d1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return _1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return y1;case 35667:case 35671:return M1;case 35668:case 35672:return S1;case 35669:case 35673:return b1;case 5125:return w1;case 36294:return E1;case 36295:return A1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return I1;case 36289:case 36303:case 36311:case 36292:return P1}}function D1(i,t){i.uniform1fv(this.addr,t)}function U1(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function N1(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function F1(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function O1(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function B1(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k1(i,t){i.uniform1iv(this.addr,t)}function V1(i,t){i.uniform2iv(this.addr,t)}function H1(i,t){i.uniform3iv(this.addr,t)}function G1(i,t){i.uniform4iv(this.addr,t)}function W1(i,t){i.uniform1uiv(this.addr,t)}function X1(i,t){i.uniform2uiv(this.addr,t)}function q1(i,t){i.uniform3uiv(this.addr,t)}function Y1(i,t){i.uniform4uiv(this.addr,t)}function Z1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||mf,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_f,r[o])}function $1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xf,r[o])}function K1(i,t,e){let n=this.cache,s=t.length,r=wa(e,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gf,r[o])}function j1(i){switch(i){case 5126:return D1;case 35664:return U1;case 35665:return N1;case 35666:return F1;case 35674:return O1;case 35675:return B1;case 35676:return z1;case 5124:case 35670:return k1;case 35667:case 35671:return V1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return W1;case 36294:return X1;case 36295:return q1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return K1}}var uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=L1(e.type)}},fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=j1(e.type)}},dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_l=/(\w+)(\])?(\[|\.)?/g;function wu(i,t){i.seq.push(t),i.map[t.id]=t}function Q1(i,t,e){let n=i.name,s=n.length;for(_l.lastIndex=0;;){let r=_l.exec(n),o=_l.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wu(e,c===void 0?new uc(a,i,t):new fc(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new dc(a),wu(e,d)),e=d}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Q1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Au=new Ae;function i_(i){Ve._getMatrix(Au,Ve.workingColorSpace,i);let t=`mat3( ${Au.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(t),o)}else return s}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,t){let e;switch(t){case dp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="Cineon";break;case Fc:e="ACESFilmic";break;case _p:e="AgX";break;case xp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new K;function o_(){Ve.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function l_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function kr(i){return i!==""}function Cu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(i){return i.replace(h_,f_)}var u_=new Map;function f_(i,t){let e=Re[t];if(e===void 0){let n=u_.get(t);if(n!==void 0)e=Re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Iu(i){return i.replace(d_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function __(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function x_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ju:t="ENVMAP_BLENDING_MULTIPLY";break;case up:t="ENVMAP_BLENDING_MIX";break;case fp:t="ENVMAP_BLENDING_ADD";break}return t}function v_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function y_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m_(e),c=g_(e),h=__(e),d=x_(e),p=v_(e),m=a_(e),_=l_(r),x=s.createProgram(),f,u,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(kr).join(`
`),f.length>0&&(f+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(kr).join(`
`),u.length>0&&(u+=`
`)):(f=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),u=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ls?"#define TONE_MAPPING":"",e.toneMapping!==ls?Re.tonemapping_pars_fragment:"",e.toneMapping!==ls?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(kr).join(`
`)),o=pc(o),o=Cu(o,e),o=Ru(o,e),a=pc(a),a=Cu(a,e),a=Ru(a,e),o=Iu(o),a=Iu(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,u=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=b+f+o,y=b+u+a,L=Eu(s,s.VERTEX_SHADER,M),P=Eu(s,s.FRAGMENT_SHADER,y);s.attachShader(x,L),s.attachShader(x,P),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function U(D){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(x).trim(),Y=s.getShaderInfoLog(L).trim(),Q=s.getShaderInfoLog(P).trim(),J=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,P);else{let xt=Tu(s,L,"vertex"),ht=Tu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+it+`
`+xt+`
`+ht)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(Y===""||Q==="")&&(X=!1);X&&(D.diagnostics={runnable:J,programLog:it,vertexShader:{log:Y,prefix:f},fragmentShader:{log:Q,prefix:u}})}s.deleteShader(L),s.deleteShader(P),F=new fr(s,x),w=c_(s,x)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let w;this.getAttributes=function(){return w===void 0&&U(this),w};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,t_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=P,this}var M_=0,mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gc(t),e.set(t,n)),n}},gc=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function S_(i,t,e,n,s,r,o){let a=new jo,l=new mc,c=new Set,h=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,v,D,it,Y){let Q=it.fog,J=Y.geometry,X=w.isMeshStandardMaterial?it.environment:null,xt=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),ht=xt&&xt.mapping===Ma?xt.image.height:null,z=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let tt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Et=tt!==void 0?tt.length:0,Gt=0;J.morphAttributes.position!==void 0&&(Gt=1),J.morphAttributes.normal!==void 0&&(Gt=2),J.morphAttributes.color!==void 0&&(Gt=3);let Kt,pt,Dt,Wt;if(z){let Zt=Wn[z];Kt=Zt.vertexShader,pt=Zt.fragmentShader}else Kt=w.vertexShader,pt=w.fragmentShader,l.update(w),Dt=l.getVertexShaderID(w),Wt=l.getFragmentShaderID(w);let It=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),fe=Y.isInstancedMesh===!0,Ee=Y.isBatchedMesh===!0,$e=!!w.map,we=!!w.matcap,rn=!!xt,G=!!w.aoMap,un=!!w.lightMap,Te=!!w.bumpMap,Ce=!!w.normalMap,ue=!!w.displacementMap,Ue=!!w.emissiveMap,ae=!!w.metalnessMap,I=!!w.roughnessMap,S=w.anisotropy>0,rt=w.clearcoat>0,_t=w.dispersion>0,Rt=w.iridescence>0,bt=w.sheen>0,ne=w.transmission>0,Ot=S&&!!w.anisotropyMap,Ut=rt&&!!w.clearcoatMap,_e=rt&&!!w.clearcoatNormalMap,Pt=rt&&!!w.clearcoatRoughnessMap,qt=Rt&&!!w.iridescenceMap,ce=Rt&&!!w.iridescenceThicknessMap,pe=bt&&!!w.sheenColorMap,$t=bt&&!!w.sheenRoughnessMap,Ie=!!w.specularMap,ve=!!w.specularColorMap,ze=!!w.specularIntensityMap,V=ne&&!!w.transmissionMap,kt=ne&&!!w.thicknessMap,gt=!!w.gradientMap,At=!!w.alphaMap,O=w.alphaTest>0,wt=!!w.alphaHash,Lt=!!w.extensions,he=ls;w.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ne={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:Kt,fragmentShader:pt,defines:w.defines,customVertexShaderID:Dt,customFragmentShaderID:Wt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Ee,batchingColor:Ee&&Y._colorsTexture!==null,instancing:fe,instancingColor:fe&&Y.instanceColor!==null,instancingMorph:fe&&Y.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Sr,alphaToCoverage:!!w.alphaToCoverage,map:$e,matcap:we,envMap:rn,envMapMode:rn&&xt.mapping,envMapCubeUVHeight:ht,aoMap:G,lightMap:un,bumpMap:Te,normalMap:Ce,displacementMap:p&&ue,emissiveMap:Ue,normalMapObjectSpace:Ce&&w.normalMapType===bp,normalMapTangentSpace:Ce&&w.normalMapType===lf,metalnessMap:ae,roughnessMap:I,anisotropy:S,anisotropyMap:Ot,clearcoat:rt,clearcoatMap:Ut,clearcoatNormalMap:_e,clearcoatRoughnessMap:Pt,dispersion:_t,iridescence:Rt,iridescenceMap:qt,iridescenceThicknessMap:ce,sheen:bt,sheenColorMap:pe,sheenRoughnessMap:$t,specularMap:Ie,specularColorMap:ve,specularIntensityMap:ze,transmission:ne,transmissionMap:V,thicknessMap:kt,gradientMap:gt,opaque:w.transparent===!1&&w.blending===cr&&w.alphaToCoverage===!1,alphaMap:At,alphaTest:O,alphaHash:wt,combine:w.combine,mapUv:$e&&x(w.map.channel),aoMapUv:G&&x(w.aoMap.channel),lightMapUv:un&&x(w.lightMap.channel),bumpMapUv:Te&&x(w.bumpMap.channel),normalMapUv:Ce&&x(w.normalMap.channel),displacementMapUv:ue&&x(w.displacementMap.channel),emissiveMapUv:Ue&&x(w.emissiveMap.channel),metalnessMapUv:ae&&x(w.metalnessMap.channel),roughnessMapUv:I&&x(w.roughnessMap.channel),anisotropyMapUv:Ot&&x(w.anisotropyMap.channel),clearcoatMapUv:Ut&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:$t&&x(w.sheenRoughnessMap.channel),specularMapUv:Ie&&x(w.specularMap.channel),specularColorMapUv:ve&&x(w.specularColorMap.channel),specularIntensityMapUv:ze&&x(w.specularIntensityMap.channel),transmissionMapUv:V&&x(w.transmissionMap.channel),thicknessMapUv:kt&&x(w.thicknessMap.channel),alphaMapUv:At&&x(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Ce||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!J.attributes.uv&&($e||At),fog:!!Q,useFog:w.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ee,skinning:Y.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Gt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:$e&&w.map.isVideoTexture===!0&&Ve.getTransfer(w.map.colorSpace)===en,decodeVideoTextureEmissive:Ue&&w.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(w.emissiveMap.colorSpace)===en,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===_i,flipSided:w.side===$n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Lt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&w.extensions.multiDraw===!0||Ee)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function u(w){let v=[];if(w.shaderID?v.push(w.shaderID):(v.push(w.customVertexShaderID),v.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)v.push(D),v.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(b(v,w),M(v,w),v.push(i.outputColorSpace)),v.push(w.customProgramCacheKey),v.join()}function b(w,v){w.push(v.precision),w.push(v.outputColorSpace),w.push(v.envMapMode),w.push(v.envMapCubeUVHeight),w.push(v.mapUv),w.push(v.alphaMapUv),w.push(v.lightMapUv),w.push(v.aoMapUv),w.push(v.bumpMapUv),w.push(v.normalMapUv),w.push(v.displacementMapUv),w.push(v.emissiveMapUv),w.push(v.metalnessMapUv),w.push(v.roughnessMapUv),w.push(v.anisotropyMapUv),w.push(v.clearcoatMapUv),w.push(v.clearcoatNormalMapUv),w.push(v.clearcoatRoughnessMapUv),w.push(v.iridescenceMapUv),w.push(v.iridescenceThicknessMapUv),w.push(v.sheenColorMapUv),w.push(v.sheenRoughnessMapUv),w.push(v.specularMapUv),w.push(v.specularColorMapUv),w.push(v.specularIntensityMapUv),w.push(v.transmissionMapUv),w.push(v.thicknessMapUv),w.push(v.combine),w.push(v.fogExp2),w.push(v.sizeAttenuation),w.push(v.morphTargetsCount),w.push(v.morphAttributeCount),w.push(v.numDirLights),w.push(v.numPointLights),w.push(v.numSpotLights),w.push(v.numSpotLightMaps),w.push(v.numHemiLights),w.push(v.numRectAreaLights),w.push(v.numDirLightShadows),w.push(v.numPointLightShadows),w.push(v.numSpotLightShadows),w.push(v.numSpotLightShadowsWithMaps),w.push(v.numLightProbes),w.push(v.shadowMapType),w.push(v.toneMapping),w.push(v.numClippingPlanes),w.push(v.numClipIntersection),w.push(v.depthPacking)}function M(w,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){let v=_[w.type],D;if(v){let it=Wn[v];D=ba.clone(it.uniforms)}else D=w.uniforms;return D}function L(w,v){let D;for(let it=0,Y=h.length;it<Y;it++){let Q=h[it];if(Q.cacheKey===v){D=Q,++D.usedTimes;break}}return D===void 0&&(D=new y_(i,v,w,r),h.push(D)),D}function P(w){if(--w.usedTimes===0){let v=h.indexOf(w);h[v]=h[h.length-1],h.pop(),w.destroy()}}function U(w){l.remove(w)}function F(){l.dispose()}return{getParameters:f,getProgramCacheKey:u,getUniforms:y,acquireProgram:L,releaseProgram:P,releaseShaderCache:U,programs:h,dispose:F}}function b_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Du(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,m,_,x,f){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:f},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=m,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=x,u.group=f),t++,u}function a(d,p,m,_,x,f){let u=o(d,p,m,_,x,f);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,p,m,_,x,f){let u=o(d,p,m,_,x,f);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,p){e.length>1&&e.sort(d||w_),n.length>1&&n.sort(p||Lu),s.length>1&&s.sort(p||Lu)}function h(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Du,i.set(n,[o])):s>=r.length?(o=new Du,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Se};break;case"SpotLight":e={position:new K,direction:new K,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var C_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function I_(i){let t=new A_,e=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new K);let s=new K,r=new Le,o=new Le;function a(c){let h=0,d=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,x=0,f=0,u=0,b=0,M=0,y=0,L=0,P=0,U=0;c.sort(R_);for(let w=0,v=c.length;w<v;w++){let D=c[w],it=D.color,Y=D.intensity,Q=D.distance,J=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=it.r*Y,d+=it.g*Y,p+=it.b*Y;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],Y);U++}else if(D.isDirectionalLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let xt=D.shadow,ht=e.get(D);ht.shadowIntensity=xt.intensity,ht.shadowBias=xt.bias,ht.shadowNormalBias=xt.normalBias,ht.shadowRadius=xt.radius,ht.shadowMapSize=xt.mapSize,n.directionalShadow[m]=ht,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=D.shadow.matrix,b++}n.directional[m]=X,m++}else if(D.isSpotLight){let X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(it).multiplyScalar(Y),X.distance=Q,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;let xt=D.shadow;if(D.map&&(n.spotLightMap[L]=D.map,L++,xt.updateMatrices(D),D.castShadow&&P++),n.spotLightMatrix[x]=xt.matrix,D.castShadow){let ht=e.get(D);ht.shadowIntensity=xt.intensity,ht.shadowBias=xt.bias,ht.shadowNormalBias=xt.normalBias,ht.shadowRadius=xt.radius,ht.shadowMapSize=xt.mapSize,n.spotShadow[x]=ht,n.spotShadowMap[x]=J,y++}x++}else if(D.isRectAreaLight){let X=t.get(D);X.color.copy(it).multiplyScalar(Y),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=X,f++}else if(D.isPointLight){let X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){let xt=D.shadow,ht=e.get(D);ht.shadowIntensity=xt.intensity,ht.shadowBias=xt.bias,ht.shadowNormalBias=xt.normalBias,ht.shadowRadius=xt.radius,ht.shadowMapSize=xt.mapSize,ht.shadowCameraNear=xt.camera.near,ht.shadowCameraFar=xt.camera.far,n.pointShadow[_]=ht,n.pointShadowMap[_]=J,n.pointShadowMatrix[_]=D.shadow.matrix,M++}n.point[_]=X,_++}else if(D.isHemisphereLight){let X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(Y),X.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[u]=X,u++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==m||F.pointLength!==_||F.spotLength!==x||F.rectAreaLength!==f||F.hemiLength!==u||F.numDirectionalShadows!==b||F.numPointShadows!==M||F.numSpotShadows!==y||F.numSpotMaps!==L||F.numLightProbes!==U)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=f,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+L-P,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=U,F.directionalLength=m,F.pointLength=_,F.spotLength=x,F.rectAreaLength=f,F.hemiLength=u,F.numDirectionalShadows=b,F.numPointShadows=M,F.numSpotShadows=y,F.numSpotMaps=L,F.numLightProbes=U,n.version=C_++)}function l(c,h){let d=0,p=0,m=0,_=0,x=0,f=h.matrixWorldInverse;for(let u=0,b=c.length;u<b;u++){let M=c[u];if(M.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(M.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let y=n.rectArea[_];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function Uu(i){let t=new I_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function P_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Uu(i),t.set(s,[a])):r>=o.length?(a=new Uu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _c=class extends $i{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},xc=class extends $i{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},L_=`void main() {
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
}`;function U_(i,t,e){let n=new $r,s=new Fe,r=new Fe,o=new He,a=new _c({depthPacking:Sp}),l=new xc,c={},h=e.maxTextureSize,d={[Ti]:$n,[$n]:Ti,[_i]:_i},p=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:L_,fragmentShader:D_}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new zn;_.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yn(_,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zu;let u=this.type;this.render=function(P,U,F){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;let w=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),it=i.state;it.setBlending(as),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let Y=u!==gi&&this.type===gi,Q=u===gi&&this.type!==gi;for(let J=0,X=P.length;J<X;J++){let xt=P[J],ht=xt.shadow;if(ht===void 0){console.warn("THREE.WebGLShadowMap:",xt,"has no shadow.");continue}if(ht.autoUpdate===!1&&ht.needsUpdate===!1)continue;s.copy(ht.mapSize);let z=ht.getFrameExtents();if(s.multiply(z),r.copy(ht.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,ht.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,ht.mapSize.y=r.y)),ht.map===null||Y===!0||Q===!0){let Et=this.type!==gi?{minFilter:ni,magFilter:ni}:{};ht.map!==null&&ht.map.dispose(),ht.map=new Ji(s.x,s.y,Et),ht.map.texture.name=xt.name+".shadowMap",ht.camera.updateProjectionMatrix()}i.setRenderTarget(ht.map),i.clear();let tt=ht.getViewportCount();for(let Et=0;Et<tt;Et++){let Gt=ht.getViewport(Et);o.set(r.x*Gt.x,r.y*Gt.y,r.x*Gt.z,r.y*Gt.w),it.viewport(o),ht.updateMatrices(xt,Et),n=ht.getFrustum(),y(U,F,ht.camera,xt,this.type)}ht.isPointLightShadow!==!0&&this.type===gi&&b(ht,F),ht.needsUpdate=!1}u=this.type,f.needsUpdate=!1,i.setRenderTarget(w,v,D)};function b(P,U){let F=t.update(x);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ji(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(U,null,F,p,x,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(U,null,F,m,x,null)}function M(P,U,F,w){let v=null,D=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(D!==void 0)v=D;else if(v=F.isPointLight===!0?l:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let it=v.uuid,Y=U.uuid,Q=c[it];Q===void 0&&(Q={},c[it]=Q);let J=Q[Y];J===void 0&&(J=v.clone(),Q[Y]=J,U.addEventListener("dispose",L)),v=J}if(v.visible=U.visible,v.wireframe=U.wireframe,w===gi?v.side=U.shadowSide!==null?U.shadowSide:U.side:v.side=U.shadowSide!==null?U.shadowSide:d[U.side],v.alphaMap=U.alphaMap,v.alphaTest=U.alphaTest,v.map=U.map,v.clipShadows=U.clipShadows,v.clippingPlanes=U.clippingPlanes,v.clipIntersection=U.clipIntersection,v.displacementMap=U.displacementMap,v.displacementScale=U.displacementScale,v.displacementBias=U.displacementBias,v.wireframeLinewidth=U.wireframeLinewidth,v.linewidth=U.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let it=i.properties.get(v);it.light=F}return v}function y(P,U,F,w,v){if(P.visible===!1)return;if(P.layers.test(U.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&v===gi)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);let Y=t.update(P),Q=P.material;if(Array.isArray(Q)){let J=Y.groups;for(let X=0,xt=J.length;X<xt;X++){let ht=J[X],z=Q[ht.materialIndex];if(z&&z.visible){let tt=M(P,z,w,v);P.onBeforeShadow(i,P,U,F,Y,tt,ht),i.renderBufferDirect(F,null,Y,tt,P,ht),P.onAfterShadow(i,P,U,F,Y,tt,ht)}}}else if(Q.visible){let J=M(P,Q,w,v);P.onBeforeShadow(i,P,U,F,Y,J,null),i.renderBufferDirect(F,null,Y,J,P,null),P.onAfterShadow(i,P,U,F,Y,J,null)}}let it=P.children;for(let Y=0,Q=it.length;Y<Q;Y++)y(it[Y],U,F,w,v)}function L(P){P.target.removeEventListener("dispose",L);for(let F in c){let w=c[F],v=P.target.uuid;v in w&&(w[v].dispose(),delete w[v])}}}var N_={[bl]:wl,[El]:Cl,[Al]:Rl,[dr]:Tl,[wl]:bl,[Cl]:El,[Rl]:Al,[Tl]:dr};function F_(i,t){function e(){let V=!1,kt=new He,gt=null,At=new He(0,0,0,0);return{setMask:function(O){gt!==O&&!V&&(i.colorMask(O,O,O,O),gt=O)},setLocked:function(O){V=O},setClear:function(O,wt,Lt,he,Ne){Ne===!0&&(O*=he,wt*=he,Lt*=he),kt.set(O,wt,Lt,he),At.equals(kt)===!1&&(i.clearColor(O,wt,Lt,he),At.copy(kt))},reset:function(){V=!1,gt=null,At.set(-1,0,0,0)}}}function n(){let V=!1,kt=!1,gt=null,At=null,O=null;return{setReversed:function(wt){if(kt!==wt){let Lt=t.get("EXT_clip_control");kt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT);let he=O;O=null,this.setClear(he)}kt=wt},getReversed:function(){return kt},setTest:function(wt){wt?It(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(wt){gt!==wt&&!V&&(i.depthMask(wt),gt=wt)},setFunc:function(wt){if(kt&&(wt=N_[wt]),At!==wt){switch(wt){case bl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case Al:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Cl:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=wt}},setLocked:function(wt){V=wt},setClear:function(wt){O!==wt&&(kt&&(wt=1-wt),i.clearDepth(wt),O=wt)},reset:function(){V=!1,gt=null,At=null,O=null,kt=!1}}}function s(){let V=!1,kt=null,gt=null,At=null,O=null,wt=null,Lt=null,he=null,Ne=null;return{setTest:function(Zt){V||(Zt?It(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Zt){kt!==Zt&&!V&&(i.stencilMask(Zt),kt=Zt)},setFunc:function(Zt,Qe,on){(gt!==Zt||At!==Qe||O!==on)&&(i.stencilFunc(Zt,Qe,on),gt=Zt,At=Qe,O=on)},setOp:function(Zt,Qe,on){(wt!==Zt||Lt!==Qe||he!==on)&&(i.stencilOp(Zt,Qe,on),wt=Zt,Lt=Qe,he=on)},setLocked:function(Zt){V=Zt},setClear:function(Zt){Ne!==Zt&&(i.clearStencil(Zt),Ne=Zt)},reset:function(){V=!1,kt=null,gt=null,At=null,O=null,wt=null,Lt=null,he=null,Ne=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,m=[],_=null,x=!1,f=null,u=null,b=null,M=null,y=null,L=null,P=null,U=new Se(0,0,0),F=0,w=!1,v=null,D=null,it=null,Y=null,Q=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,xt=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(xt=parseFloat(/^WebGL (\d)/.exec(ht)[1]),X=xt>=1):ht.indexOf("OpenGL ES")!==-1&&(xt=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),X=xt>=2);let z=null,tt={},Et=i.getParameter(i.SCISSOR_BOX),Gt=i.getParameter(i.VIEWPORT),Kt=new He().fromArray(Et),pt=new He().fromArray(Gt);function Dt(V,kt,gt,At){let O=new Uint8Array(4),wt=i.createTexture();i.bindTexture(V,wt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<gt;Lt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(kt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,O):i.texImage2D(kt+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,O);return wt}let Wt={};Wt[i.TEXTURE_2D]=Dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=Dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=Dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=Dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(dr),Te(!1),Ce(Nh),It(i.CULL_FACE),G(as);function It(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ee(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function fe(V,kt){return d[V]!==kt?(i.bindFramebuffer(V,kt),d[V]=kt,V===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=kt),V===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=kt),!0):!1}function Ee(V,kt){let gt=m,At=!1;if(V){gt=p.get(kt),gt===void 0&&(gt=[],p.set(kt,gt));let O=V.textures;if(gt.length!==O.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Lt=O.length;wt<Lt;wt++)gt[wt]=i.COLOR_ATTACHMENT0+wt;gt.length=O.length,At=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,At=!0);At&&i.drawBuffers(gt)}function $e(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let we={[ws]:i.FUNC_ADD,[Zd]:i.FUNC_SUBTRACT,[Jd]:i.FUNC_REVERSE_SUBTRACT};we[$d]=i.MIN,we[Kd]=i.MAX;let rn={[jd]:i.ZERO,[Qd]:i.ONE,[tp]:i.SRC_COLOR,[Ml]:i.SRC_ALPHA,[op]:i.SRC_ALPHA_SATURATE,[sp]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[Sl]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[hp]:i.ONE_MINUS_CONSTANT_ALPHA};function G(V,kt,gt,At,O,wt,Lt,he,Ne,Zt){if(V===as){x===!0&&(ee(i.BLEND),x=!1);return}if(x===!1&&(It(i.BLEND),x=!0),V!==Yd){if(V!==f||Zt!==w){if((u!==ws||y!==ws)&&(i.blendEquation(i.FUNC_ADD),u=ws,y=ws),Zt)switch(V){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fh:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,M=null,L=null,P=null,U.set(0,0,0),F=0,f=V,w=Zt}return}O=O||kt,wt=wt||gt,Lt=Lt||At,(kt!==u||O!==y)&&(i.blendEquationSeparate(we[kt],we[O]),u=kt,y=O),(gt!==b||At!==M||wt!==L||Lt!==P)&&(i.blendFuncSeparate(rn[gt],rn[At],rn[wt],rn[Lt]),b=gt,M=At,L=wt,P=Lt),(he.equals(U)===!1||Ne!==F)&&(i.blendColor(he.r,he.g,he.b,Ne),U.copy(he),F=Ne),f=V,w=!1}function un(V,kt){V.side===_i?ee(i.CULL_FACE):It(i.CULL_FACE);let gt=V.side===$n;kt&&(gt=!gt),Te(gt),V.blending===cr&&V.transparent===!1?G(as):G(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let At=V.stencilWrite;a.setTest(At),At&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ue(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(V){v!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),v=V)}function Ce(V){V!==Wd?(It(i.CULL_FACE),V!==D&&(V===Nh?i.cullFace(i.BACK):V===Xd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),D=V}function ue(V){V!==it&&(X&&i.lineWidth(V),it=V)}function Ue(V,kt,gt){V?(It(i.POLYGON_OFFSET_FILL),(Y!==kt||Q!==gt)&&(i.polygonOffset(kt,gt),Y=kt,Q=gt)):ee(i.POLYGON_OFFSET_FILL)}function ae(V){V?It(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function I(V){V===void 0&&(V=i.TEXTURE0+J-1),z!==V&&(i.activeTexture(V),z=V)}function S(V,kt,gt){gt===void 0&&(z===null?gt=i.TEXTURE0+J-1:gt=z);let At=tt[gt];At===void 0&&(At={type:void 0,texture:void 0},tt[gt]=At),(At.type!==V||At.texture!==kt)&&(z!==gt&&(i.activeTexture(gt),z=gt),i.bindTexture(V,kt||Wt[V]),At.type=V,At.texture=kt)}function rt(){let V=tt[z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _t(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _e(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(V){Kt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Kt.copy(V))}function $t(V){pt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),pt.copy(V))}function Ie(V,kt){let gt=c.get(kt);gt===void 0&&(gt=new WeakMap,c.set(kt,gt));let At=gt.get(V);At===void 0&&(At=i.getUniformBlockIndex(kt,V.name),gt.set(V,At))}function ve(V,kt){let At=c.get(kt).get(V);l.get(kt)!==At&&(i.uniformBlockBinding(kt,At,V.__bindingPointIndex),l.set(kt,At))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,tt={},d={},p=new WeakMap,m=[],_=null,x=!1,f=null,u=null,b=null,M=null,y=null,L=null,P=null,U=new Se(0,0,0),F=0,w=!1,v=null,D=null,it=null,Y=null,Q=null,Kt.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:ee,bindFramebuffer:fe,drawBuffers:Ee,useProgram:$e,setBlending:G,setMaterial:un,setFlipSided:Te,setCullFace:Ce,setLineWidth:ue,setPolygonOffset:Ue,setScissorTest:ae,activeTexture:I,bindTexture:S,unbindTexture:rt,compressedTexImage2D:_t,compressedTexImage3D:Rt,texImage2D:qt,texImage3D:ce,updateUBOMapping:Ie,uniformBlockBinding:ve,texStorage2D:_e,texStorage3D:Pt,texSubImage2D:bt,texSubImage3D:ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Ut,scissor:pe,viewport:$t,reset:ze}}function Nu(i,t,e,n){let s=O_(n);switch(e){case tf:return i*t;case nf:return i*t;case sf:return i*t*2;case rf:return i*t/s.components*s.byteLength;case kc:return i*t/s.components*s.byteLength;case of:return i*t*2/s.components*s.byteLength;case Vc:return i*t*2/s.components*s.byteLength;case ef:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case Hc:return i*t*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Nl:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Ul:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qo:case Ql:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case af:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nc:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O_(i){switch(i){case Zi:case Ku:return{byteLength:1,components:1};case qr:case ju:case Ns:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case Cs:case Oc:case wi:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function B_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,h=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,S){return m?new OffscreenCanvas(I,S):Jo("canvas")}function x(I,S,rt){let _t=1,Rt=ae(I);if((Rt.width>rt||Rt.height>rt)&&(_t=rt/Math.max(Rt.width,Rt.height)),_t<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let bt=Math.floor(_t*Rt.width),ne=Math.floor(_t*Rt.height);d===void 0&&(d=_(bt,ne));let Ot=S?_(bt,ne):d;return Ot.width=bt,Ot.height=ne,Ot.getContext("2d").drawImage(I,0,0,bt,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Rt.width+"x"+Rt.height+") to ("+bt+"x"+ne+")."),Ot}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Rt.width+"x"+Rt.height+")."),I;return I}function f(I){return I.generateMipmaps}function u(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,S,rt,_t,Rt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let bt=S;if(S===i.RED&&(rt===i.FLOAT&&(bt=i.R32F),rt===i.HALF_FLOAT&&(bt=i.R16F),rt===i.UNSIGNED_BYTE&&(bt=i.R8)),S===i.RED_INTEGER&&(rt===i.UNSIGNED_BYTE&&(bt=i.R8UI),rt===i.UNSIGNED_SHORT&&(bt=i.R16UI),rt===i.UNSIGNED_INT&&(bt=i.R32UI),rt===i.BYTE&&(bt=i.R8I),rt===i.SHORT&&(bt=i.R16I),rt===i.INT&&(bt=i.R32I)),S===i.RG&&(rt===i.FLOAT&&(bt=i.RG32F),rt===i.HALF_FLOAT&&(bt=i.RG16F),rt===i.UNSIGNED_BYTE&&(bt=i.RG8)),S===i.RG_INTEGER&&(rt===i.UNSIGNED_BYTE&&(bt=i.RG8UI),rt===i.UNSIGNED_SHORT&&(bt=i.RG16UI),rt===i.UNSIGNED_INT&&(bt=i.RG32UI),rt===i.BYTE&&(bt=i.RG8I),rt===i.SHORT&&(bt=i.RG16I),rt===i.INT&&(bt=i.RG32I)),S===i.RGB_INTEGER&&(rt===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),rt===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),rt===i.UNSIGNED_INT&&(bt=i.RGB32UI),rt===i.BYTE&&(bt=i.RGB8I),rt===i.SHORT&&(bt=i.RGB16I),rt===i.INT&&(bt=i.RGB32I)),S===i.RGBA_INTEGER&&(rt===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),rt===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),rt===i.UNSIGNED_INT&&(bt=i.RGBA32UI),rt===i.BYTE&&(bt=i.RGBA8I),rt===i.SHORT&&(bt=i.RGBA16I),rt===i.INT&&(bt=i.RGBA32I)),S===i.RGB&&rt===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),S===i.RGBA){let ne=Rt?Sa:Ve.getTransfer(_t);rt===i.FLOAT&&(bt=i.RGBA32F),rt===i.HALF_FLOAT&&(bt=i.RGBA16F),rt===i.UNSIGNED_BYTE&&(bt=ne===en?i.SRGB8_ALPHA8:i.RGBA8),rt===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),rt===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function y(I,S){let rt;return I?S===null||S===Cs||S===gr?rt=i.DEPTH24_STENCIL8:S===wi?rt=i.DEPTH32F_STENCIL8:S===qr&&(rt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Cs||S===gr?rt=i.DEPTH_COMPONENT24:S===wi?rt=i.DEPTH_COMPONENT32F:S===qr&&(rt=i.DEPTH_COMPONENT16),rt}function L(I,S){return f(I)===!0||I.isFramebufferTexture&&I.minFilter!==ni&&I.minFilter!==ai?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function P(I){let S=I.target;S.removeEventListener("dispose",P),F(S),S.isVideoTexture&&h.delete(S)}function U(I){let S=I.target;S.removeEventListener("dispose",U),v(S)}function F(I){let S=n.get(I);if(S.__webglInit===void 0)return;let rt=I.source,_t=p.get(rt);if(_t){let Rt=_t[S.__cacheKey];Rt.usedTimes--,Rt.usedTimes===0&&w(I),Object.keys(_t).length===0&&p.delete(rt)}n.remove(I)}function w(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let rt=I.source,_t=p.get(rt);delete _t[S.__cacheKey],o.memory.textures--}function v(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(S.__webglFramebuffer[_t]))for(let Rt=0;Rt<S.__webglFramebuffer[_t].length;Rt++)i.deleteFramebuffer(S.__webglFramebuffer[_t][Rt]);else i.deleteFramebuffer(S.__webglFramebuffer[_t]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[_t])}else{if(Array.isArray(S.__webglFramebuffer))for(let _t=0;_t<S.__webglFramebuffer.length;_t++)i.deleteFramebuffer(S.__webglFramebuffer[_t]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let _t=0;_t<S.__webglColorRenderbuffer.length;_t++)S.__webglColorRenderbuffer[_t]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[_t]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let rt=I.textures;for(let _t=0,Rt=rt.length;_t<Rt;_t++){let bt=n.get(rt[_t]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(rt[_t])}n.remove(I)}let D=0;function it(){D=0}function Y(){let I=D;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),D+=1,I}function Q(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function J(I,S){let rt=n.get(I);if(I.isVideoTexture&&ue(I),I.isRenderTargetTexture===!1&&I.version>0&&rt.__version!==I.version){let _t=I.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pt(rt,I,S);return}}e.bindTexture(i.TEXTURE_2D,rt.__webglTexture,i.TEXTURE0+S)}function X(I,S){let rt=n.get(I);if(I.version>0&&rt.__version!==I.version){pt(rt,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,rt.__webglTexture,i.TEXTURE0+S)}function xt(I,S){let rt=n.get(I);if(I.version>0&&rt.__version!==I.version){pt(rt,I,S);return}e.bindTexture(i.TEXTURE_3D,rt.__webglTexture,i.TEXTURE0+S)}function ht(I,S){let rt=n.get(I);if(I.version>0&&rt.__version!==I.version){Dt(rt,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture,i.TEXTURE0+S)}let z={[Xr]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},tt={[ni]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Wa]:i.LINEAR_MIPMAP_NEAREST,[Xi]:i.LINEAR_MIPMAP_LINEAR},Et={[wp]:i.NEVER,[Ip]:i.ALWAYS,[Ep]:i.LESS,[cf]:i.LEQUAL,[Ap]:i.EQUAL,[Rp]:i.GEQUAL,[Tp]:i.GREATER,[Cp]:i.NOTEQUAL};function Gt(I,S){if(S.type===wi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ai||S.magFilter===Wa||S.magFilter===go||S.magFilter===Xi||S.minFilter===ai||S.minFilter===Wa||S.minFilter===go||S.minFilter===Xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,z[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,z[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,z[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,tt[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,tt[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ni||S.minFilter!==go&&S.minFilter!==Xi||S.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Kt(I,S){let rt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",P));let _t=S.source,Rt=p.get(_t);Rt===void 0&&(Rt={},p.set(_t,Rt));let bt=Q(S);if(bt!==I.__cacheKey){Rt[bt]===void 0&&(Rt[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,rt=!0),Rt[bt].usedTimes++;let ne=Rt[I.__cacheKey];ne!==void 0&&(Rt[I.__cacheKey].usedTimes--,ne.usedTimes===0&&w(S)),I.__cacheKey=bt,I.__webglTexture=Rt[bt].texture}return rt}function pt(I,S,rt){let _t=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_t=i.TEXTURE_3D);let Rt=Kt(I,S),bt=S.source;e.bindTexture(_t,I.__webglTexture,i.TEXTURE0+rt);let ne=n.get(bt);if(bt.version!==ne.__version||Rt===!0){e.activeTexture(i.TEXTURE0+rt);let Ot=Ve.getPrimaries(Ve.workingColorSpace),Ut=S.colorSpace===os?null:Ve.getPrimaries(S.colorSpace),_e=S.colorSpace===os||Ot===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let Pt=x(S.image,!1,s.maxTextureSize);Pt=Ue(S,Pt);let qt=r.convert(S.format,S.colorSpace),ce=r.convert(S.type),pe=M(S.internalFormat,qt,ce,S.colorSpace,S.isVideoTexture);Gt(_t,S);let $t,Ie=S.mipmaps,ve=S.isVideoTexture!==!0,ze=ne.__version===void 0||Rt===!0,V=bt.dataReady,kt=L(S,Pt);if(S.isDepthTexture)pe=y(S.format===_r,S.type),ze&&(ve?e.texStorage2D(i.TEXTURE_2D,1,pe,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,pe,Pt.width,Pt.height,0,qt,ce,null));else if(S.isDataTexture)if(Ie.length>0){ve&&ze&&e.texStorage2D(i.TEXTURE_2D,kt,pe,Ie[0].width,Ie[0].height);for(let gt=0,At=Ie.length;gt<At;gt++)$t=Ie[gt],ve?V&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,$t.width,$t.height,qt,ce,$t.data):e.texImage2D(i.TEXTURE_2D,gt,pe,$t.width,$t.height,0,qt,ce,$t.data);S.generateMipmaps=!1}else ve?(ze&&e.texStorage2D(i.TEXTURE_2D,kt,pe,Pt.width,Pt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt.width,Pt.height,qt,ce,Pt.data)):e.texImage2D(i.TEXTURE_2D,0,pe,Pt.width,Pt.height,0,qt,ce,Pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ve&&ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,pe,Ie[0].width,Ie[0].height,Pt.depth);for(let gt=0,At=Ie.length;gt<At;gt++)if($t=Ie[gt],S.format!==Jn)if(qt!==null)if(ve){if(V)if(S.layerUpdates.size>0){let O=Nu($t.width,$t.height,S.format,S.type);for(let wt of S.layerUpdates){let Lt=$t.data.subarray(wt*O/$t.data.BYTES_PER_ELEMENT,(wt+1)*O/$t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,wt,$t.width,$t.height,1,qt,Lt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,$t.width,$t.height,Pt.depth,qt,$t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,pe,$t.width,$t.height,Pt.depth,0,$t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,$t.width,$t.height,Pt.depth,qt,ce,$t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,pe,$t.width,$t.height,Pt.depth,0,qt,ce,$t.data)}else{ve&&ze&&e.texStorage2D(i.TEXTURE_2D,kt,pe,Ie[0].width,Ie[0].height);for(let gt=0,At=Ie.length;gt<At;gt++)$t=Ie[gt],S.format!==Jn?qt!==null?ve?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,$t.width,$t.height,qt,$t.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,pe,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?V&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,$t.width,$t.height,qt,ce,$t.data):e.texImage2D(i.TEXTURE_2D,gt,pe,$t.width,$t.height,0,qt,ce,$t.data)}else if(S.isDataArrayTexture)if(ve){if(ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,pe,Pt.width,Pt.height,Pt.depth),V)if(S.layerUpdates.size>0){let gt=Nu(Pt.width,Pt.height,S.format,S.type);for(let At of S.layerUpdates){let O=Pt.data.subarray(At*gt/Pt.data.BYTES_PER_ELEMENT,(At+1)*gt/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,Pt.width,Pt.height,1,qt,ce,O)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,qt,ce,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,Pt.width,Pt.height,Pt.depth,0,qt,ce,Pt.data);else if(S.isData3DTexture)ve?(ze&&e.texStorage3D(i.TEXTURE_3D,kt,pe,Pt.width,Pt.height,Pt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,qt,ce,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,pe,Pt.width,Pt.height,Pt.depth,0,qt,ce,Pt.data);else if(S.isFramebufferTexture){if(ze)if(ve)e.texStorage2D(i.TEXTURE_2D,kt,pe,Pt.width,Pt.height);else{let gt=Pt.width,At=Pt.height;for(let O=0;O<kt;O++)e.texImage2D(i.TEXTURE_2D,O,pe,gt,At,0,qt,ce,null),gt>>=1,At>>=1}}else if(Ie.length>0){if(ve&&ze){let gt=ae(Ie[0]);e.texStorage2D(i.TEXTURE_2D,kt,pe,gt.width,gt.height)}for(let gt=0,At=Ie.length;gt<At;gt++)$t=Ie[gt],ve?V&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,qt,ce,$t):e.texImage2D(i.TEXTURE_2D,gt,pe,qt,ce,$t);S.generateMipmaps=!1}else if(ve){if(ze){let gt=ae(Pt);e.texStorage2D(i.TEXTURE_2D,kt,pe,gt.width,gt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,ce,Pt)}else e.texImage2D(i.TEXTURE_2D,0,pe,qt,ce,Pt);f(S)&&u(_t),ne.__version=bt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Dt(I,S,rt){if(S.image.length!==6)return;let _t=Kt(I,S),Rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+rt);let bt=n.get(Rt);if(Rt.version!==bt.__version||_t===!0){e.activeTexture(i.TEXTURE0+rt);let ne=Ve.getPrimaries(Ve.workingColorSpace),Ot=S.colorSpace===os?null:Ve.getPrimaries(S.colorSpace),Ut=S.colorSpace===os||ne===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let _e=S.isCompressedTexture||S.image[0].isCompressedTexture,Pt=S.image[0]&&S.image[0].isDataTexture,qt=[];for(let At=0;At<6;At++)!_e&&!Pt?qt[At]=x(S.image[At],!0,s.maxCubemapSize):qt[At]=Pt?S.image[At].image:S.image[At],qt[At]=Ue(S,qt[At]);let ce=qt[0],pe=r.convert(S.format,S.colorSpace),$t=r.convert(S.type),Ie=M(S.internalFormat,pe,$t,S.colorSpace),ve=S.isVideoTexture!==!0,ze=bt.__version===void 0||_t===!0,V=Rt.dataReady,kt=L(S,ce);Gt(i.TEXTURE_CUBE_MAP,S);let gt;if(_e){ve&&ze&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Ie,ce.width,ce.height);for(let At=0;At<6;At++){gt=qt[At].mipmaps;for(let O=0;O<gt.length;O++){let wt=gt[O];S.format!==Jn?pe!==null?ve?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,0,0,wt.width,wt.height,pe,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,Ie,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,0,0,wt.width,wt.height,pe,$t,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O,Ie,wt.width,wt.height,0,pe,$t,wt.data)}}}else{if(gt=S.mipmaps,ve&&ze){gt.length>0&&kt++;let At=ae(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,Ie,At.width,At.height)}for(let At=0;At<6;At++)if(Pt){ve?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,qt[At].width,qt[At].height,pe,$t,qt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ie,qt[At].width,qt[At].height,0,pe,$t,qt[At].data);for(let O=0;O<gt.length;O++){let Lt=gt[O].image[At].image;ve?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,0,0,Lt.width,Lt.height,pe,$t,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,Ie,Lt.width,Lt.height,0,pe,$t,Lt.data)}}else{ve?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,pe,$t,qt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ie,pe,$t,qt[At]);for(let O=0;O<gt.length;O++){let wt=gt[O];ve?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,0,0,pe,$t,wt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,O+1,Ie,pe,$t,wt.image[At])}}}f(S)&&u(i.TEXTURE_CUBE_MAP),bt.__version=Rt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Wt(I,S,rt,_t,Rt,bt){let ne=r.convert(rt.format,rt.colorSpace),Ot=r.convert(rt.type),Ut=M(rt.internalFormat,ne,Ot,rt.colorSpace),_e=n.get(S),Pt=n.get(rt);if(Pt.__renderTarget=S,!_e.__hasExternalTextures){let qt=Math.max(1,S.width>>bt),ce=Math.max(1,S.height>>bt);Rt===i.TEXTURE_3D||Rt===i.TEXTURE_2D_ARRAY?e.texImage3D(Rt,bt,Ut,qt,ce,S.depth,0,ne,Ot,null):e.texImage2D(Rt,bt,Ut,qt,ce,0,ne,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,Rt,Pt.__webglTexture,0,Te(S)):(Rt===i.TEXTURE_2D||Rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,Rt,Pt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(I,S,rt){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let _t=S.depthTexture,Rt=_t&&_t.isDepthTexture?_t.type:null,bt=y(S.stencilBuffer,Rt),ne=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=Te(S);Ce(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,bt,S.width,S.height):rt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,I)}else{let _t=S.textures;for(let Rt=0;Rt<_t.length;Rt++){let bt=_t[Rt],ne=r.convert(bt.format,bt.colorSpace),Ot=r.convert(bt.type),Ut=M(bt.internalFormat,ne,Ot,bt.colorSpace),_e=Te(S);rt&&Ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,Ut,S.width,S.height):Ce(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,Ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let _t=n.get(S.depthTexture);_t.__renderTarget=S,(!_t.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);let Rt=_t.__webglTexture,bt=Te(S);if(S.depthTexture.format===hr)Ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Rt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Rt,0);else if(S.depthTexture.format===_r)Ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Rt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Rt,0);else throw new Error("Unknown depthTexture format")}function fe(I){let S=n.get(I),rt=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let _t=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_t){let Rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_t.removeEventListener("dispose",Rt)};_t.addEventListener("dispose",Rt),S.__depthDisposeCallback=Rt}S.__boundDepthTexture=_t}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");ee(S.__webglFramebuffer,I)}else if(rt){S.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_t]),S.__webglDepthbuffer[_t]===void 0)S.__webglDepthbuffer[_t]=i.createRenderbuffer(),It(S.__webglDepthbuffer[_t],I,!1);else{let Rt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,bt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,I,!1);else{let _t=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(I,S,rt){let _t=n.get(I);S!==void 0&&Wt(_t.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),rt!==void 0&&fe(I)}function $e(I){let S=I.texture,rt=n.get(I),_t=n.get(S);I.addEventListener("dispose",U);let Rt=I.textures,bt=I.isWebGLCubeRenderTarget===!0,ne=Rt.length>1;if(ne||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=S.version,o.memory.textures++),bt){rt.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(S.mipmaps&&S.mipmaps.length>0){rt.__webglFramebuffer[Ot]=[];for(let Ut=0;Ut<S.mipmaps.length;Ut++)rt.__webglFramebuffer[Ot][Ut]=i.createFramebuffer()}else rt.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){rt.__webglFramebuffer=[];for(let Ot=0;Ot<S.mipmaps.length;Ot++)rt.__webglFramebuffer[Ot]=i.createFramebuffer()}else rt.__webglFramebuffer=i.createFramebuffer();if(ne)for(let Ot=0,Ut=Rt.length;Ot<Ut;Ot++){let _e=n.get(Rt[Ot]);_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ce(I)===!1){rt.__webglMultisampledFramebuffer=i.createFramebuffer(),rt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let Ot=0;Ot<Rt.length;Ot++){let Ut=Rt[Ot];rt.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot]);let _e=r.convert(Ut.format,Ut.colorSpace),Pt=r.convert(Ut.type),qt=M(Ut.internalFormat,_e,Pt,Ut.colorSpace,I.isXRRenderTarget===!0),ce=Te(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,qt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,rt.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(rt.__webglDepthRenderbuffer=i.createRenderbuffer(),It(rt.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,S);for(let Ot=0;Ot<6;Ot++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)Wt(rt.__webglFramebuffer[Ot][Ut],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Ut);else Wt(rt.__webglFramebuffer[Ot],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);f(S)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ne){for(let Ot=0,Ut=Rt.length;Ot<Ut;Ot++){let _e=Rt[Ot],Pt=n.get(_e);e.bindTexture(i.TEXTURE_2D,Pt.__webglTexture),Gt(i.TEXTURE_2D,_e),Wt(rt.__webglFramebuffer,I,_e,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),f(_e)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Ot=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,_t.__webglTexture),Gt(Ot,S),S.mipmaps&&S.mipmaps.length>0)for(let Ut=0;Ut<S.mipmaps.length;Ut++)Wt(rt.__webglFramebuffer[Ut],I,S,i.COLOR_ATTACHMENT0,Ot,Ut);else Wt(rt.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,Ot,0);f(S)&&u(Ot),e.unbindTexture()}I.depthBuffer&&fe(I)}function we(I){let S=I.textures;for(let rt=0,_t=S.length;rt<_t;rt++){let Rt=S[rt];if(f(Rt)){let bt=b(I),ne=n.get(Rt).__webglTexture;e.bindTexture(bt,ne),u(bt),e.unbindTexture()}}}let rn=[],G=[];function un(I){if(I.samples>0){if(Ce(I)===!1){let S=I.textures,rt=I.width,_t=I.height,Rt=i.COLOR_BUFFER_BIT,bt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(I),Ot=S.length>1;if(Ot)for(let Ut=0;Ut<S.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let Ut=0;Ut<S.length;Ut++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Rt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Rt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ut]);let _e=n.get(S[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,rt,_t,0,0,rt,_t,Rt,i.NEAREST),l===!0&&(rn.length=0,G.length=0,rn.push(i.COLOR_ATTACHMENT0+Ut),I.depthBuffer&&I.resolveDepthBuffer===!1&&(rn.push(bt),G.push(bt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Ut=0;Ut<S.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Ut]);let _e=n.get(S[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,_e,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Te(I){return Math.min(s.maxSamples,I.samples)}function Ce(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ue(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Ue(I,S){let rt=I.colorSpace,_t=I.format,Rt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||rt!==Sr&&rt!==os&&(Ve.getTransfer(rt)===en?(_t!==Jn||Rt!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),S}function ae(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=it,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=xt,this.setTextureCube=ht,this.rebindTextures=Ee,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=un,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=Ce}function z_(i,t){function e(n,s=os){let r,o=Ve.getTransfer(s);if(n===Zi)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.BYTE;if(n===ju)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===Cs)return i.UNSIGNED_INT;if(n===wi)return i.FLOAT;if(n===Ns)return i.HALF_FLOAT;if(n===tf)return i.ALPHA;if(n===ef)return i.RGB;if(n===Jn)return i.RGBA;if(n===nf)return i.LUMINANCE;if(n===sf)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===rf)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===of)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===jl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===af||n===ec||n===nc||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vc=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ei=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},k_={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),u=this._getHandJoint(c,x);f!==null&&(u.matrix.fromArray(f.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=f.radius),u.visible=f!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(k_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},V_=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Kn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:V_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yn(new Is(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends cs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,m=null,_=null,x=new yc,f=e.getContextAttributes(),u=null,b=null,M=[],y=[],L=new Fe,P=null,U=new Gn;U.viewport=new He;let F=new Gn;F.viewport=new He;let w=[U,F],v=new vc,D=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let Dt=M[pt];return Dt===void 0&&(Dt=new Gr,M[pt]=Dt),Dt.getTargetRaySpace()},this.getControllerGrip=function(pt){let Dt=M[pt];return Dt===void 0&&(Dt=new Gr,M[pt]=Dt),Dt.getGripSpace()},this.getHand=function(pt){let Dt=M[pt];return Dt===void 0&&(Dt=new Gr,M[pt]=Dt),Dt.getHandSpace()};function Y(pt){let Dt=y.indexOf(pt.inputSource);if(Dt===-1)return;let Wt=M[Dt];Wt!==void 0&&(Wt.update(pt.inputSource,pt.frame,c||o),Wt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function Q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",J);for(let pt=0;pt<M.length;pt++){let Dt=y[pt];Dt!==null&&(y[pt]=null,M[pt].disconnect(Dt))}D=null,it=null,x.reset(),t.setRenderTarget(u),m=null,p=null,d=null,s=null,b=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){a=pt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(pt){c=pt},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",J),f.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){let Dt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Dt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Ji(m.framebufferWidth,m.framebufferHeight,{format:Jn,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let Dt=null,Wt=null,It=null;f.depth&&(It=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=f.stencil?_r:hr,Wt=f.stencil?gr:Cs);let ee={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(ee),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Ji(p.textureWidth,p.textureHeight,{format:Jn,type:Zi,depthTexture:new ra(p.textureWidth,p.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(pt){for(let Dt=0;Dt<pt.removed.length;Dt++){let Wt=pt.removed[Dt],It=y.indexOf(Wt);It>=0&&(y[It]=null,M[It].disconnect(Wt))}for(let Dt=0;Dt<pt.added.length;Dt++){let Wt=pt.added[Dt],It=y.indexOf(Wt);if(It===-1){for(let fe=0;fe<M.length;fe++)if(fe>=y.length){y.push(Wt),It=fe;break}else if(y[fe]===null){y[fe]=Wt,It=fe;break}if(It===-1)break}let ee=M[It];ee&&ee.connect(Wt)}}let X=new K,xt=new K;function ht(pt,Dt,Wt){X.setFromMatrixPosition(Dt.matrixWorld),xt.setFromMatrixPosition(Wt.matrixWorld);let It=X.distanceTo(xt),ee=Dt.projectionMatrix.elements,fe=Wt.projectionMatrix.elements,Ee=ee[14]/(ee[10]-1),$e=ee[14]/(ee[10]+1),we=(ee[9]+1)/ee[5],rn=(ee[9]-1)/ee[5],G=(ee[8]-1)/ee[0],un=(fe[8]+1)/fe[0],Te=Ee*G,Ce=Ee*un,ue=It/(-G+un),Ue=ue*-G;if(Dt.matrixWorld.decompose(pt.position,pt.quaternion,pt.scale),pt.translateX(Ue),pt.translateZ(ue),pt.matrixWorld.compose(pt.position,pt.quaternion,pt.scale),pt.matrixWorldInverse.copy(pt.matrixWorld).invert(),ee[10]===-1)pt.projectionMatrix.copy(Dt.projectionMatrix),pt.projectionMatrixInverse.copy(Dt.projectionMatrixInverse);else{let ae=Ee+ue,I=$e+ue,S=Te-Ue,rt=Ce+(It-Ue),_t=we*$e/I*ae,Rt=rn*$e/I*ae;pt.projectionMatrix.makePerspective(S,rt,_t,Rt,ae,I),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert()}}function z(pt,Dt){Dt===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(Dt.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let Dt=pt.near,Wt=pt.far;x.texture!==null&&(x.depthNear>0&&(Dt=x.depthNear),x.depthFar>0&&(Wt=x.depthFar)),v.near=F.near=U.near=Dt,v.far=F.far=U.far=Wt,(D!==v.near||it!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,it=v.far),U.layers.mask=pt.layers.mask|2,F.layers.mask=pt.layers.mask|4,v.layers.mask=U.layers.mask|F.layers.mask;let It=pt.parent,ee=v.cameras;z(v,It);for(let fe=0;fe<ee.length;fe++)z(ee[fe],It);ee.length===2?ht(v,U,F):v.projectionMatrix.copy(U.projectionMatrix),tt(pt,v,It)};function tt(pt,Dt,Wt){Wt===null?pt.matrix.copy(Dt.matrixWorld):(pt.matrix.copy(Wt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(Dt.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(Dt.projectionMatrix),pt.projectionMatrixInverse.copy(Dt.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=Yr*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(pt){l=pt,p!==null&&(p.fixedFoveation=pt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=pt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let Et=null;function Gt(pt,Dt){if(h=Dt.getViewerPose(c||o),_=Dt,h!==null){let Wt=h.views;m!==null&&(t.setRenderTargetFramebuffer(b,m.framebuffer),t.setRenderTarget(b));let It=!1;Wt.length!==v.cameras.length&&(v.cameras.length=0,It=!0);for(let fe=0;fe<Wt.length;fe++){let Ee=Wt[fe],$e=null;if(m!==null)$e=m.getViewport(Ee);else{let rn=d.getViewSubImage(p,Ee);$e=rn.viewport,fe===0&&(t.setRenderTargetTextures(b,rn.colorTexture,p.ignoreDepthValues?void 0:rn.depthStencilTexture),t.setRenderTarget(b))}let we=w[fe];we===void 0&&(we=new Gn,we.layers.enable(fe),we.viewport=new He,w[fe]=we),we.matrix.fromArray(Ee.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ee.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set($e.x,$e.y,$e.width,$e.height),fe===0&&(v.matrix.copy(we.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),It===!0&&v.cameras.push(we)}let ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")){let fe=d.getDepthInformation(Wt[0]);fe&&fe.isValid&&fe.texture&&x.init(t,fe,s.renderState)}}for(let Wt=0;Wt<M.length;Wt++){let It=y[Wt],ee=M[Wt];It!==null&&ee!==void 0&&ee.update(It,Dt,c||o)}Et&&Et(pt,Dt),Dt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Dt}),_=null}let Kt=new pf;Kt.setAnimationLoop(Gt),this.setAnimationLoop=function(pt){Et=pt},this.dispose=function(){}}},Ss=new Ci,G_=new Le;function W_(i,t){function e(f,u){f.matrixAutoUpdate===!0&&f.updateMatrix(),u.value.copy(f.matrix)}function n(f,u){u.color.getRGB(f.fogColor.value,df(i)),u.isFog?(f.fogNear.value=u.near,f.fogFar.value=u.far):u.isFogExp2&&(f.fogDensity.value=u.density)}function s(f,u,b,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(f,u):u.isMeshToonMaterial?(r(f,u),d(f,u)):u.isMeshPhongMaterial?(r(f,u),h(f,u)):u.isMeshStandardMaterial?(r(f,u),p(f,u),u.isMeshPhysicalMaterial&&m(f,u,y)):u.isMeshMatcapMaterial?(r(f,u),_(f,u)):u.isMeshDepthMaterial?r(f,u):u.isMeshDistanceMaterial?(r(f,u),x(f,u)):u.isMeshNormalMaterial?r(f,u):u.isLineBasicMaterial?(o(f,u),u.isLineDashedMaterial&&a(f,u)):u.isPointsMaterial?l(f,u,b,M):u.isSpriteMaterial?c(f,u):u.isShadowMaterial?(f.color.value.copy(u.color),f.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(f,u){f.opacity.value=u.opacity,u.color&&f.diffuse.value.copy(u.color),u.emissive&&f.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.bumpMap&&(f.bumpMap.value=u.bumpMap,e(u.bumpMap,f.bumpMapTransform),f.bumpScale.value=u.bumpScale,u.side===$n&&(f.bumpScale.value*=-1)),u.normalMap&&(f.normalMap.value=u.normalMap,e(u.normalMap,f.normalMapTransform),f.normalScale.value.copy(u.normalScale),u.side===$n&&f.normalScale.value.negate()),u.displacementMap&&(f.displacementMap.value=u.displacementMap,e(u.displacementMap,f.displacementMapTransform),f.displacementScale.value=u.displacementScale,f.displacementBias.value=u.displacementBias),u.emissiveMap&&(f.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,f.emissiveMapTransform)),u.specularMap&&(f.specularMap.value=u.specularMap,e(u.specularMap,f.specularMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest);let b=t.get(u),M=b.envMap,y=b.envMapRotation;M&&(f.envMap.value=M,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),f.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(Ss)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=u.reflectivity,f.ior.value=u.ior,f.refractionRatio.value=u.refractionRatio),u.lightMap&&(f.lightMap.value=u.lightMap,f.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,f.lightMapTransform)),u.aoMap&&(f.aoMap.value=u.aoMap,f.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,f.aoMapTransform))}function o(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform))}function a(f,u){f.dashSize.value=u.dashSize,f.totalSize.value=u.dashSize+u.gapSize,f.scale.value=u.scale}function l(f,u,b,M){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.size.value=u.size*b,f.scale.value=M*.5,u.map&&(f.map.value=u.map,e(u.map,f.uvTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function c(f,u){f.diffuse.value.copy(u.color),f.opacity.value=u.opacity,f.rotation.value=u.rotation,u.map&&(f.map.value=u.map,e(u.map,f.mapTransform)),u.alphaMap&&(f.alphaMap.value=u.alphaMap,e(u.alphaMap,f.alphaMapTransform)),u.alphaTest>0&&(f.alphaTest.value=u.alphaTest)}function h(f,u){f.specular.value.copy(u.specular),f.shininess.value=Math.max(u.shininess,1e-4)}function d(f,u){u.gradientMap&&(f.gradientMap.value=u.gradientMap)}function p(f,u){f.metalness.value=u.metalness,u.metalnessMap&&(f.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,f.metalnessMapTransform)),f.roughness.value=u.roughness,u.roughnessMap&&(f.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,f.roughnessMapTransform)),u.envMap&&(f.envMapIntensity.value=u.envMapIntensity)}function m(f,u,b){f.ior.value=u.ior,u.sheen>0&&(f.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),f.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(f.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,f.sheenColorMapTransform)),u.sheenRoughnessMap&&(f.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,f.sheenRoughnessMapTransform))),u.clearcoat>0&&(f.clearcoat.value=u.clearcoat,f.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(f.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,f.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(f.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===$n&&f.clearcoatNormalScale.value.negate())),u.dispersion>0&&(f.dispersion.value=u.dispersion),u.iridescence>0&&(f.iridescence.value=u.iridescence,f.iridescenceIOR.value=u.iridescenceIOR,f.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(f.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,f.iridescenceMapTransform)),u.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),u.transmission>0&&(f.transmission.value=u.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),u.transmissionMap&&(f.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,f.transmissionMapTransform)),f.thickness.value=u.thickness,u.thicknessMap&&(f.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=u.attenuationDistance,f.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(f.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(f.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=u.specularIntensity,f.specularColor.value.copy(u.specularColor),u.specularColorMap&&(f.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,f.specularColorMapTransform)),u.specularIntensityMap&&(f.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,f.specularIntensityMapTransform))}function _(f,u){u.matcap&&(f.matcap.value=u.matcap)}function x(f,u){let b=t.get(u).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let y=M.program;n.uniformBlockBinding(b,y)}function c(b,M){let y=s[b.id];y===void 0&&(_(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",f));let L=M.program;n.updateUBOMapping(b,L);let P=t.render.frame;r[b.id]!==P&&(p(b),r[b.id]=P)}function h(b){let M=d();b.__bindingPointIndex=M;let y=i.createBuffer(),L=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,L,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let M=s[b.id],y=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let P=0,U=y.length;P<U;P++){let F=Array.isArray(y[P])?y[P]:[y[P]];for(let w=0,v=F.length;w<v;w++){let D=F[w];if(m(D,P,w,L)===!0){let it=D.__offset,Y=Array.isArray(D.value)?D.value:[D.value],Q=0;for(let J=0;J<Y.length;J++){let X=Y[J],xt=x(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,it+Q,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,Q),Q+=xt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(b,M,y,L){let P=b.value,U=M+"_"+y;if(L[U]===void 0)return typeof P=="number"||typeof P=="boolean"?L[U]=P:L[U]=P.clone(),!0;{let F=L[U];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return L[U]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function _(b){let M=b.uniforms,y=0,L=16;for(let U=0,F=M.length;U<F;U++){let w=Array.isArray(M[U])?M[U]:[M[U]];for(let v=0,D=w.length;v<D;v++){let it=w[v],Y=Array.isArray(it.value)?it.value:[it.value];for(let Q=0,J=Y.length;Q<J;Q++){let X=Y[Q],xt=x(X),ht=y%L,z=ht%xt.boundary,tt=ht+z;y+=z,tt!==0&&L-tt<xt.storage&&(y+=L-tt),it.__data=new Float32Array(xt.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=y,y+=xt.storage}}}let P=y%L;return P>0&&(y+=L-P),b.__size=y,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function f(b){let M=b.target;M.removeEventListener("dispose",f);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}var oa=class{constructor(t={}){let{canvas:e=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let _=new Uint32Array(4),x=new Int32Array(4),f=null,u=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=ls,this.toneMappingExposure=1;let y=this,L=!1,P=0,U=0,F=null,w=-1,v=null,D=new He,it=new He,Y=null,Q=new Se(0),J=0,X=e.width,xt=e.height,ht=1,z=null,tt=null,Et=new He(0,0,X,xt),Gt=new He(0,0,X,xt),Kt=!1,pt=new $r,Dt=!1,Wt=!1,It=new Le,ee=new Le,fe=new K,Ee=new He,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function rn(){return F===null?ht:1}let G=n;function un(T,q){return e.getContext(T,q)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",wt,!1),G===null){let q="webgl2";if(G=un(q,T),G===null)throw un(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Te,Ce,ue,Ue,ae,I,S,rt,_t,Rt,bt,ne,Ot,Ut,_e,Pt,qt,ce,pe,$t,Ie,ve,ze,V;function kt(){Te=new a1(G),Te.init(),ve=new z_(G,Te),Ce=new e1(G,Te,t,ve),ue=new F_(G,Te),Ce.reverseDepthBuffer&&p&&ue.buffers.depth.setReversed(!0),Ue=new h1(G),ae=new b_,I=new B_(G,Te,ue,ae,Ce,ve,Ue),S=new i1(y),rt=new o1(y),_t=new _m(G),ze=new Qg(G,_t),Rt=new l1(G,_t,Ue,ze),bt=new f1(G,Rt,_t,Ue),pe=new u1(G,Ce,I),Pt=new n1(ae),ne=new S_(y,S,rt,Te,Ce,ze,Pt),Ot=new W_(y,ae),Ut=new E_,_e=new P_(Te),ce=new jg(y,S,rt,ue,bt,m,l),qt=new U_(y,bt,Ce),V=new X_(G,Ue,Ce,ue),$t=new t1(G,Te,Ue),Ie=new c1(G,Te,Ue),Ue.programs=ne.programs,y.capabilities=Ce,y.extensions=Te,y.properties=ae,y.renderLists=Ut,y.shadowMap=qt,y.state=ue,y.info=Ue}kt();let gt=new Mc(y,G);this.xr=gt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(T){T!==void 0&&(ht=T,this.setSize(X,xt,!1))},this.getSize=function(T){return T.set(X,xt)},this.setSize=function(T,q,lt=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,xt=q,e.width=Math.floor(T*ht),e.height=Math.floor(q*ht),lt===!0&&(e.style.width=T+"px",e.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(X*ht,xt*ht).floor()},this.setDrawingBufferSize=function(T,q,lt){X=T,xt=q,ht=lt,e.width=Math.floor(T*lt),e.height=Math.floor(q*lt),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Et)},this.setViewport=function(T,q,lt,ct){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,q,lt,ct),ue.viewport(D.copy(Et).multiplyScalar(ht).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,q,lt,ct){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,q,lt,ct),ue.scissor(it.copy(Gt).multiplyScalar(ht).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(T){ue.setScissorTest(Kt=T)},this.setOpaqueSort=function(T){z=T},this.setTransparentSort=function(T){tt=T},this.getClearColor=function(T){return T.copy(ce.getClearColor())},this.setClearColor=function(){ce.setClearColor.apply(ce,arguments)},this.getClearAlpha=function(){return ce.getClearAlpha()},this.setClearAlpha=function(){ce.setClearAlpha.apply(ce,arguments)},this.clear=function(T=!0,q=!0,lt=!0){let ct=0;if(T){let Z=!1;if(F!==null){let Nt=F.texture.format;Z=Nt===Hc||Nt===Vc||Nt===kc}if(Z){let Nt=F.texture.type,Xt=Nt===Zi||Nt===Cs||Nt===qr||Nt===gr||Nt===Bc||Nt===zc,ie=ce.getClearColor(),se=ce.getClearAlpha(),me=ie.r,be=ie.g,re=ie.b;Xt?(_[0]=me,_[1]=be,_[2]=re,_[3]=se,G.clearBufferuiv(G.COLOR,0,_)):(x[0]=me,x[1]=be,x[2]=re,x[3]=se,G.clearBufferiv(G.COLOR,0,x))}else ct|=G.COLOR_BUFFER_BIT}q&&(ct|=G.DEPTH_BUFFER_BIT),lt&&(ct|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ut.dispose(),_e.dispose(),ae.dispose(),S.dispose(),rt.dispose(),bt.dispose(),ze.dispose(),V.dispose(),ne.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",vn),gt.removeEventListener("sessionend",fn),qe.stop()};function At(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let T=Ue.autoReset,q=qt.enabled,lt=qt.autoUpdate,ct=qt.needsUpdate,Z=qt.type;kt(),Ue.autoReset=T,qt.enabled=q,qt.autoUpdate=lt,qt.needsUpdate=ct,qt.type=Z}function wt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Lt(T){let q=T.target;q.removeEventListener("dispose",Lt),he(q)}function he(T){Ne(T),ae.remove(T)}function Ne(T){let q=ae.get(T).programs;q!==void 0&&(q.forEach(function(lt){ne.releaseProgram(lt)}),T.isShaderMaterial&&ne.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,lt,ct,Z,Nt){q===null&&(q=$e);let Xt=Z.isMesh&&Z.matrixWorld.determinant()<0,ie=co(T,q,lt,ct,Z);ue.setMaterial(ct,Xt);let se=lt.index,me=1;if(ct.wireframe===!0){if(se=Rt.getWireframeAttribute(lt),se===void 0)return;me=2}let be=lt.drawRange,re=lt.attributes.position,Be=be.start*me,Ke=(be.start+be.count)*me;Nt!==null&&(Be=Math.max(Be,Nt.start*me),Ke=Math.min(Ke,(Nt.start+Nt.count)*me)),se!==null?(Be=Math.max(Be,0),Ke=Math.min(Ke,se.count)):re!=null&&(Be=Math.max(Be,0),Ke=Math.min(Ke,re.count));let nn=Ke-Be;if(nn<0||nn===1/0)return;ze.setup(Z,ct,ie,lt,se);let Fn,ke=$t;if(se!==null&&(Fn=_t.get(se),ke=Ie,ke.setIndex(Fn)),Z.isMesh)ct.wireframe===!0?(ue.setLineWidth(ct.wireframeLinewidth*rn()),ke.setMode(G.LINES)):ke.setMode(G.TRIANGLES);else if(Z.isLine){let Jt=ct.linewidth;Jt===void 0&&(Jt=1),ue.setLineWidth(Jt*rn()),Z.isLineSegments?ke.setMode(G.LINES):Z.isLineLoop?ke.setMode(G.LINE_LOOP):ke.setMode(G.LINE_STRIP)}else Z.isPoints?ke.setMode(G.POINTS):Z.isSprite&&ke.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)ke.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,Pe=Z._multiDrawCounts,Ge=Z._multiDrawCount,Qn=se?_t.get(se).bytesPerElement:1,Qi=ae.get(ct).currentProgram.getUniforms();for(let Xn=0;Xn<Ge;Xn++)Qi.setValue(G,"_gl_DrawID",Xn),ke.render(Jt[Xn]/Qn,Pe[Xn])}else if(Z.isInstancedMesh)ke.renderInstances(Be,nn,Z.count);else if(lt.isInstancedBufferGeometry){let Jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Pe=Math.min(lt.instanceCount,Jt);ke.renderInstances(Be,nn,Pe)}else ke.render(Be,nn)};function Zt(T,q,lt){T.transparent===!0&&T.side===_i&&T.forceSinglePass===!1?(T.side=$n,T.needsUpdate=!0,dn(T,q,lt),T.side=Ti,T.needsUpdate=!0,dn(T,q,lt),T.side=_i):dn(T,q,lt)}this.compile=function(T,q,lt=null){lt===null&&(lt=T),u=_e.get(lt),u.init(q),M.push(u),lt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),T!==lt&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(q.layers)&&(u.pushLight(Z),Z.castShadow&&u.pushShadow(Z))}),u.setupLights();let ct=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Nt=Z.material;if(Nt)if(Array.isArray(Nt))for(let Xt=0;Xt<Nt.length;Xt++){let ie=Nt[Xt];Zt(ie,lt,Z),ct.add(ie)}else Zt(Nt,lt,Z),ct.add(Nt)}),M.pop(),u=null,ct},this.compileAsync=function(T,q,lt=null){let ct=this.compile(T,q,lt);return new Promise(Z=>{function Nt(){if(ct.forEach(function(Xt){ae.get(Xt).currentProgram.isReady()&&ct.delete(Xt)}),ct.size===0){Z(T);return}setTimeout(Nt,10)}Te.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Qe=null;function on(T){Qe&&Qe(T)}function vn(){qe.stop()}function fn(){qe.start()}let qe=new pf;qe.setAnimationLoop(on),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(T){Qe=T,gt.setAnimationLoop(T),T===null?qe.stop():qe.start()},gt.addEventListener("sessionstart",vn),gt.addEventListener("sessionend",fn),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(q),q=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,q,F),u=_e.get(T,M.length),u.init(q),M.push(u),ee.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),pt.setFromProjectionMatrix(ee),Wt=this.localClippingEnabled,Dt=Pt.init(this.clippingPlanes,Wt),f=Ut.get(T,b.length),f.init(),b.push(f),gt.enabled===!0&&gt.isPresenting===!0){let Nt=y.xr.getDepthSensingMesh();Nt!==null&&An(Nt,q,-1/0,y.sortObjects)}An(T,q,0,y.sortObjects),f.finish(),y.sortObjects===!0&&f.sort(z,tt),we=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,we&&ce.addToRenderList(f,T),this.info.render.frame++,Dt===!0&&Pt.beginShadows();let lt=u.state.shadowsArray;qt.render(lt,T,q),Dt===!0&&Pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ct=f.opaque,Z=f.transmissive;if(u.setupLights(),q.isArrayCamera){let Nt=q.cameras;if(Z.length>0)for(let Xt=0,ie=Nt.length;Xt<ie;Xt++){let se=Nt[Xt];Tn(ct,Z,T,se)}we&&ce.render(T);for(let Xt=0,ie=Nt.length;Xt<ie;Xt++){let se=Nt[Xt];Si(f,T,se,se.viewport)}}else Z.length>0&&Tn(ct,Z,T,q),we&&ce.render(T),Si(f,T,q);F!==null&&(I.updateMultisampleRenderTarget(F),I.updateRenderTargetMipmap(F)),T.isScene===!0&&T.onAfterRender(y,T,q),ze.resetDefaultState(),w=-1,v=null,M.pop(),M.length>0?(u=M[M.length-1],Dt===!0&&Pt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,b.pop(),b.length>0?f=b[b.length-1]:f=null};function An(T,q,lt,ct){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)lt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||pt.intersectsSprite(T)){ct&&Ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);let Xt=bt.update(T),ie=T.material;ie.visible&&f.push(T,Xt,ie,lt,Ee.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||pt.intersectsObject(T))){let Xt=bt.update(T),ie=T.material;if(ct&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ee.copy(T.boundingSphere.center)):(Xt.boundingSphere===null&&Xt.computeBoundingSphere(),Ee.copy(Xt.boundingSphere.center)),Ee.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(ie)){let se=Xt.groups;for(let me=0,be=se.length;me<be;me++){let re=se[me],Be=ie[re.materialIndex];Be&&Be.visible&&f.push(T,Xt,Be,lt,Ee.z,re)}}else ie.visible&&f.push(T,Xt,ie,lt,Ee.z,null)}}let Nt=T.children;for(let Xt=0,ie=Nt.length;Xt<ie;Xt++)An(Nt[Xt],q,lt,ct)}function Si(T,q,lt,ct){let Z=T.opaque,Nt=T.transmissive,Xt=T.transparent;u.setupLightsView(lt),Dt===!0&&Pt.setGlobalState(y.clippingPlanes,lt),ct&&ue.viewport(D.copy(ct)),Z.length>0&&Nn(Z,q,lt),Nt.length>0&&Nn(Nt,q,lt),Xt.length>0&&Nn(Xt,q,lt),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Tn(T,q,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ct.id]===void 0&&(u.state.transmissionRenderTarget[ct.id]=new Ji(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Ns:Zi,minFilter:Xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let Nt=u.state.transmissionRenderTarget[ct.id],Xt=ct.viewport||D;Nt.setSize(Xt.z,Xt.w);let ie=y.getRenderTarget();y.setRenderTarget(Nt),y.getClearColor(Q),J=y.getClearAlpha(),J<1&&y.setClearColor(16777215,.5),y.clear(),we&&ce.render(lt);let se=y.toneMapping;y.toneMapping=ls;let me=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),u.setupLightsView(ct),Dt===!0&&Pt.setGlobalState(y.clippingPlanes,ct),Nn(T,lt,ct),I.updateMultisampleRenderTarget(Nt),I.updateRenderTargetMipmap(Nt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let be=!1;for(let re=0,Be=q.length;re<Be;re++){let Ke=q[re],nn=Ke.object,Fn=Ke.geometry,ke=Ke.material,Jt=Ke.group;if(ke.side===_i&&nn.layers.test(ct.layers)){let Pe=ke.side;ke.side=$n,ke.needsUpdate=!0,Cn(nn,lt,ct,Fn,ke,Jt),ke.side=Pe,ke.needsUpdate=!0,be=!0}}be===!0&&(I.updateMultisampleRenderTarget(Nt),I.updateRenderTargetMipmap(Nt))}y.setRenderTarget(ie),y.setClearColor(Q,J),me!==void 0&&(ct.viewport=me),y.toneMapping=se}function Nn(T,q,lt){let ct=q.isScene===!0?q.overrideMaterial:null;for(let Z=0,Nt=T.length;Z<Nt;Z++){let Xt=T[Z],ie=Xt.object,se=Xt.geometry,me=ct===null?Xt.material:ct,be=Xt.group;ie.layers.test(lt.layers)&&Cn(ie,q,lt,se,me,be)}}function Cn(T,q,lt,ct,Z,Nt){T.onBeforeRender(y,q,lt,ct,Z,Nt),T.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(y,q,lt,ct,T,Nt),Z.transparent===!0&&Z.side===_i&&Z.forceSinglePass===!1?(Z.side=$n,Z.needsUpdate=!0,y.renderBufferDirect(lt,q,ct,Z,T,Nt),Z.side=Ti,Z.needsUpdate=!0,y.renderBufferDirect(lt,q,ct,Z,T,Nt),Z.side=_i):y.renderBufferDirect(lt,q,ct,Z,T,Nt),T.onAfterRender(y,q,lt,ct,Z,Nt)}function dn(T,q,lt){q.isScene!==!0&&(q=$e);let ct=ae.get(T),Z=u.state.lights,Nt=u.state.shadowsArray,Xt=Z.state.version,ie=ne.getParameters(T,Z.state,Nt,q,lt),se=ne.getProgramCacheKey(ie),me=ct.programs;ct.environment=T.isMeshStandardMaterial?q.environment:null,ct.fog=q.fog,ct.envMap=(T.isMeshStandardMaterial?rt:S).get(T.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,me===void 0&&(T.addEventListener("dispose",Lt),me=new Map,ct.programs=me);let be=me.get(se);if(be!==void 0){if(ct.currentProgram===be&&ct.lightsStateVersion===Xt)return Fi(T,ie),be}else ie.uniforms=ne.getUniforms(T),T.onBeforeCompile(ie,y),be=ne.acquireProgram(ie,se),me.set(se,be),ct.uniforms=ie.uniforms;let re=ct.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(re.clippingPlanes=Pt.uniform),Fi(T,ie),ct.needsLights=Lr(T),ct.lightsStateVersion=Xt,ct.needsLights&&(re.ambientLightColor.value=Z.state.ambient,re.lightProbe.value=Z.state.probe,re.directionalLights.value=Z.state.directional,re.directionalLightShadows.value=Z.state.directionalShadow,re.spotLights.value=Z.state.spot,re.spotLightShadows.value=Z.state.spotShadow,re.rectAreaLights.value=Z.state.rectArea,re.ltc_1.value=Z.state.rectAreaLTC1,re.ltc_2.value=Z.state.rectAreaLTC2,re.pointLights.value=Z.state.point,re.pointLightShadows.value=Z.state.pointShadow,re.hemisphereLights.value=Z.state.hemi,re.directionalShadowMap.value=Z.state.directionalShadowMap,re.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,re.spotShadowMap.value=Z.state.spotShadowMap,re.spotLightMatrix.value=Z.state.spotLightMatrix,re.spotLightMap.value=Z.state.spotLightMap,re.pointShadowMap.value=Z.state.pointShadowMap,re.pointShadowMatrix.value=Z.state.pointShadowMatrix),ct.currentProgram=be,ct.uniformsList=null,be}function kn(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=fr.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function Fi(T,q){let lt=ae.get(T);lt.outputColorSpace=q.outputColorSpace,lt.batching=q.batching,lt.batchingColor=q.batchingColor,lt.instancing=q.instancing,lt.instancingColor=q.instancingColor,lt.instancingMorph=q.instancingMorph,lt.skinning=q.skinning,lt.morphTargets=q.morphTargets,lt.morphNormals=q.morphNormals,lt.morphColors=q.morphColors,lt.morphTargetsCount=q.morphTargetsCount,lt.numClippingPlanes=q.numClippingPlanes,lt.numIntersection=q.numClipIntersection,lt.vertexAlphas=q.vertexAlphas,lt.vertexTangents=q.vertexTangents,lt.toneMapping=q.toneMapping}function co(T,q,lt,ct,Z){q.isScene!==!0&&(q=$e),I.resetTextureUnits();let Nt=q.fog,Xt=ct.isMeshStandardMaterial?q.environment:null,ie=F===null?y.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Sr,se=(ct.isMeshStandardMaterial?rt:S).get(ct.envMap||Xt),me=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,be=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),re=!!lt.morphAttributes.position,Be=!!lt.morphAttributes.normal,Ke=!!lt.morphAttributes.color,nn=ls;ct.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(nn=y.toneMapping);let Fn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ke=Fn!==void 0?Fn.length:0,Jt=ae.get(ct),Pe=u.state.lights;if(Dt===!0&&(Wt===!0||T!==v)){let qn=T===v&&ct.id===w;Pt.setState(ct,T,qn)}let Ge=!1;ct.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Pe.state.version||Jt.outputColorSpace!==ie||Z.isBatchedMesh&&Jt.batching===!1||!Z.isBatchedMesh&&Jt.batching===!0||Z.isBatchedMesh&&Jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Jt.instancing===!1||!Z.isInstancedMesh&&Jt.instancing===!0||Z.isSkinnedMesh&&Jt.skinning===!1||!Z.isSkinnedMesh&&Jt.skinning===!0||Z.isInstancedMesh&&Jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Jt.instancingMorph===!1&&Z.morphTexture!==null||Jt.envMap!==se||ct.fog===!0&&Jt.fog!==Nt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Pt.numPlanes||Jt.numIntersection!==Pt.numIntersection)||Jt.vertexAlphas!==me||Jt.vertexTangents!==be||Jt.morphTargets!==re||Jt.morphNormals!==Be||Jt.morphColors!==Ke||Jt.toneMapping!==nn||Jt.morphTargetsCount!==ke)&&(Ge=!0):(Ge=!0,Jt.__version=ct.version);let Qn=Jt.currentProgram;Ge===!0&&(Qn=dn(ct,q,Z));let Qi=!1,Xn=!1,Xs=!1,tn=Qn.getUniforms(),ri=Jt.uniforms;if(ue.useProgram(Qn.program)&&(Qi=!0,Xn=!0,Xs=!0),ct.id!==w&&(w=ct.id,Xn=!0),Qi||v!==T){ue.buffers.depth.getReversed()?(It.copy(T.projectionMatrix),Jp(It),$p(It),tn.setValue(G,"projectionMatrix",It)):tn.setValue(G,"projectionMatrix",T.projectionMatrix),tn.setValue(G,"viewMatrix",T.matrixWorldInverse);let bi=tn.map.cameraPosition;bi!==void 0&&bi.setValue(G,fe.setFromMatrixPosition(T.matrixWorld)),Ce.logarithmicDepthBuffer&&tn.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&tn.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,Xn=!0,Xs=!0)}if(Z.isSkinnedMesh){tn.setOptional(G,Z,"bindMatrix"),tn.setOptional(G,Z,"bindMatrixInverse");let qn=Z.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),tn.setValue(G,"boneTexture",qn.boneTexture,I))}Z.isBatchedMesh&&(tn.setOptional(G,Z,"batchingTexture"),tn.setValue(G,"batchingTexture",Z._matricesTexture,I),tn.setOptional(G,Z,"batchingIdTexture"),tn.setValue(G,"batchingIdTexture",Z._indirectTexture,I),tn.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&tn.setValue(G,"batchingColorTexture",Z._colorsTexture,I));let ds=lt.morphAttributes;if((ds.position!==void 0||ds.normal!==void 0||ds.color!==void 0)&&pe.update(Z,lt,Qn),(Xn||Jt.receiveShadow!==Z.receiveShadow)&&(Jt.receiveShadow=Z.receiveShadow,tn.setValue(G,"receiveShadow",Z.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ri.envMap.value=se,ri.flipEnvMap.value=se.isCubeTexture&&se.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&q.environment!==null&&(ri.envMapIntensity.value=q.environmentIntensity),Xn&&(tn.setValue(G,"toneMappingExposure",y.toneMappingExposure),Jt.needsLights&&ho(ri,Xs),Nt&&ct.fog===!0&&Ot.refreshFogUniforms(ri,Nt),Ot.refreshMaterialUniforms(ri,ct,ht,xt,u.state.transmissionRenderTarget[T.id]),fr.upload(G,kn(Jt),ri,I)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(fr.upload(G,kn(Jt),ri,I),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&tn.setValue(G,"center",Z.center),tn.setValue(G,"modelViewMatrix",Z.modelViewMatrix),tn.setValue(G,"normalMatrix",Z.normalMatrix),tn.setValue(G,"modelMatrix",Z.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){let qn=ct.uniformsGroups;for(let bi=0,hi=qn.length;bi<hi;bi++){let qs=qn[bi];V.update(qs,Qn),V.bind(qs,Qn)}}return Qn}function ho(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function Lr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(T,q,lt){ae.get(T.texture).__webglTexture=q,ae.get(T.depthTexture).__webglTexture=lt;let ct=ae.get(T);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||Te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,q){let lt=ae.get(T);lt.__webglFramebuffer=q,lt.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,lt=0){F=T,P=q,U=lt;let ct=!0,Z=null,Nt=!1,Xt=!1;if(T){let se=ae.get(T);if(se.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(G.FRAMEBUFFER,null),ct=!1;else if(se.__webglFramebuffer===void 0)I.setupRenderTarget(T);else if(se.__hasExternalTextures)I.rebindTextures(T,ae.get(T.texture).__webglTexture,ae.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let re=T.depthTexture;if(se.__boundDepthTexture!==re){if(re!==null&&ae.has(re)&&(T.width!==re.image.width||T.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(T)}}let me=T.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Xt=!0);let be=ae.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(be[q])?Z=be[q][lt]:Z=be[q],Nt=!0):T.samples>0&&I.useMultisampledRTT(T)===!1?Z=ae.get(T).__webglMultisampledFramebuffer:Array.isArray(be)?Z=be[lt]:Z=be,D.copy(T.viewport),it.copy(T.scissor),Y=T.scissorTest}else D.copy(Et).multiplyScalar(ht).floor(),it.copy(Gt).multiplyScalar(ht).floor(),Y=Kt;if(ue.bindFramebuffer(G.FRAMEBUFFER,Z)&&ct&&ue.drawBuffers(T,Z),ue.viewport(D),ue.scissor(it),ue.setScissorTest(Y),Nt){let se=ae.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+q,se.__webglTexture,lt)}else if(Xt){let se=ae.get(T.texture),me=q||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,se.__webglTexture,lt||0,me)}w=-1},this.readRenderTargetPixels=function(T,q,lt,ct,Z,Nt,Xt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(ie=ie[Xt]),ie){ue.bindFramebuffer(G.FRAMEBUFFER,ie);try{let se=T.texture,me=se.format,be=se.type;if(!Ce.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-ct&&lt>=0&&lt<=T.height-Z&&G.readPixels(q,lt,ct,Z,ve.convert(me),ve.convert(be),Nt)}finally{let se=F!==null?ae.get(F).__webglFramebuffer:null;ue.bindFramebuffer(G.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(T,q,lt,ct,Z,Nt,Xt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=ae.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xt!==void 0&&(ie=ie[Xt]),ie){let se=T.texture,me=se.format,be=se.type;if(!Ce.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=T.width-ct&&lt>=0&&lt<=T.height-Z){ue.bindFramebuffer(G.FRAMEBUFFER,ie);let re=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,re),G.bufferData(G.PIXEL_PACK_BUFFER,Nt.byteLength,G.STREAM_READ),G.readPixels(q,lt,ct,Z,ve.convert(me),ve.convert(be),0);let Be=F!==null?ae.get(F).__webglFramebuffer:null;ue.bindFramebuffer(G.FRAMEBUFFER,Be);let Ke=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Zp(G,Ke,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,re),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Nt),G.deleteBuffer(re),G.deleteSync(Ke),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,q=null,lt=0){T.isTexture!==!0&&(zr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1]);let ct=Math.pow(2,-lt),Z=Math.floor(T.image.width*ct),Nt=Math.floor(T.image.height*ct),Xt=q!==null?q.x:0,ie=q!==null?q.y:0;I.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,lt,0,0,Xt,ie,Z,Nt),ue.unbindTexture()},this.copyTextureToTexture=function(T,q,lt=null,ct=null,Z=0){T.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,T=arguments[1],q=arguments[2],Z=arguments[3]||0,lt=null);let Nt,Xt,ie,se,me,be,re,Be,Ke,nn=T.isCompressedTexture?T.mipmaps[Z]:T.image;lt!==null?(Nt=lt.max.x-lt.min.x,Xt=lt.max.y-lt.min.y,ie=lt.isBox3?lt.max.z-lt.min.z:1,se=lt.min.x,me=lt.min.y,be=lt.isBox3?lt.min.z:0):(Nt=nn.width,Xt=nn.height,ie=nn.depth||1,se=0,me=0,be=0),ct!==null?(re=ct.x,Be=ct.y,Ke=ct.z):(re=0,Be=0,Ke=0);let Fn=ve.convert(q.format),ke=ve.convert(q.type),Jt;q.isData3DTexture?(I.setTexture3D(q,0),Jt=G.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(I.setTexture2DArray(q,0),Jt=G.TEXTURE_2D_ARRAY):(I.setTexture2D(q,0),Jt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,q.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,q.unpackAlignment);let Pe=G.getParameter(G.UNPACK_ROW_LENGTH),Ge=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Qn=G.getParameter(G.UNPACK_SKIP_PIXELS),Qi=G.getParameter(G.UNPACK_SKIP_ROWS),Xn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,nn.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,nn.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,se),G.pixelStorei(G.UNPACK_SKIP_ROWS,me),G.pixelStorei(G.UNPACK_SKIP_IMAGES,be);let Xs=T.isDataArrayTexture||T.isData3DTexture,tn=q.isDataArrayTexture||q.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let ri=ae.get(T),ds=ae.get(q),qn=ae.get(ri.__renderTarget),bi=ae.get(ds.__renderTarget);ue.bindFramebuffer(G.READ_FRAMEBUFFER,qn.__webglFramebuffer),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let hi=0;hi<ie;hi++)Xs&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ae.get(T).__webglTexture,Z,be+hi),T.isDepthTexture?(tn&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ae.get(q).__webglTexture,Z,Ke+hi),G.blitFramebuffer(se,me,Nt,Xt,re,Be,Nt,Xt,G.DEPTH_BUFFER_BIT,G.NEAREST)):tn?G.copyTexSubImage3D(Jt,Z,re,Be,Ke+hi,se,me,Nt,Xt):G.copyTexSubImage2D(Jt,Z,re,Be,Ke+hi,se,me,Nt,Xt);ue.bindFramebuffer(G.READ_FRAMEBUFFER,null),ue.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else tn?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Jt,Z,re,Be,Ke,Nt,Xt,ie,Fn,ke,nn.data):q.isCompressedArrayTexture?G.compressedTexSubImage3D(Jt,Z,re,Be,Ke,Nt,Xt,ie,Fn,nn.data):G.texSubImage3D(Jt,Z,re,Be,Ke,Nt,Xt,ie,Fn,ke,nn):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Z,re,Be,Nt,Xt,Fn,ke,nn.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Z,re,Be,nn.width,nn.height,Fn,nn.data):G.texSubImage2D(G.TEXTURE_2D,Z,re,Be,Nt,Xt,Fn,ke,nn);G.pixelStorei(G.UNPACK_ROW_LENGTH,Pe),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ge),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Qn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Qi),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Xn),Z===0&&q.generateMipmaps&&G.generateMipmap(Jt),ue.unbindTexture()},this.copyTextureToTexture3D=function(T,q,lt=null,ct=null,Z=0){return T.isTexture!==!0&&(zr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,T=arguments[2],q=arguments[3],Z=arguments[4]||0),zr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,q,lt,ct,Z)},this.initRenderTarget=function(T){ae.get(T).__webglFramebuffer===void 0&&I.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?I.setTextureCube(T,0):T.isData3DTexture?I.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?I.setTexture2DArray(T,0):I.setTexture2D(T,0),ue.unbindTexture()},this.resetState=function(){P=0,U=0,F=null,ue.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}};var aa=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new K,Ri=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Fu=new K,Ou=new He,Bu=new He,q_=new K,zu=new Le,Oo=new K,xl=new li,ku=new Le,vl=new Zr,vr=class extends yn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zh,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ii),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oo),this.boundingBox.expandByPoint(Oo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Oo),this.boundingSphere.expandByPoint(Oo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(s),t.ray.intersectsSphere(xl)!==!1&&(ku.copy(s).invert(),vl.copy(t.ray).applyMatrix4(ku),!(this.boundingBox!==null&&vl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,vl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new He,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===vp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ou.fromBufferAttribute(s.attributes.skinIndex,t),Bu.fromBufferAttribute(s.attributes.skinWeight,t),Fu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Bu.getComponent(r);if(o!==0){let a=Ou.getComponent(r);zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(q_.copy(Fu).applyMatrix4(zu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Kr=class extends Sn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ps=class extends Kn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=ni,h=ni,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new Le,Y_=new Le,la=class i{constructor(t=[],e=[]){this.uuid=Ai(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Le;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Y_;Vu.multiplyMatrices(a,e[r]),Vu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ps(e,t,t,Jn,wi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Kr),this.bones.push(o),this.boneInverses.push(new Le().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var jr=class extends $i{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hu=new Le,bc=new Zr,Bo=new li,zo=new K,ca=class extends Sn{constructor(t=new zn,e=new jr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;Hu.copy(s).invert(),bc.copy(t.ray).applyMatrix4(Hu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=p,x=m;_<x;_++){let f=c.getX(_);zo.fromBufferAttribute(d,f),Gu(zo,f,l,s,t,e,this)}}else{let p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=p,x=m;_<x;_++)zo.fromBufferAttribute(d,_),Gu(zo,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gu(i,t,e,n,s,r,o){let a=bc.distanceSqToPoint(i);if(a<e){let l=new K;bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ha=class extends Kn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ua=class i extends zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new K,p=new K,m=[],_=[],x=[],f=[];for(let u=0;u<=n;u++){let b=[],M=u/n,y=0;u===0&&o===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let L=0;L<=e;L++){let P=L/e;d.x=-t*Math.cos(s+P*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+P*r)*Math.sin(o+M*a),_.push(d.x,d.y,d.z),p.copy(d).normalize(),x.push(p.x,p.y,p.z),f.push(P+y,1-M),b.push(c++)}h.push(b)}for(let u=0;u<n;u++)for(let b=0;b<e;b++){let M=h[u][b+1],y=h[u][b],L=h[u+1][b],P=h[u+1][b+1];(u!==0||o>0)&&m.push(M,y,P),(u!==n-1||l<Math.PI)&&m.push(y,L,P)}this.setIndex(m),this.setAttribute("position",new Mn(_,3)),this.setAttribute("normal",new Mn(x,3)),this.setAttribute("uv",new Mn(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fa=class i extends zn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new K,d=new K,p=new K;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){let x=_/s*r,f=m/n*Math.PI*2;d.x=(t+e*Math.cos(f))*Math.cos(x),d.y=(t+e*Math.cos(f))*Math.sin(x),d.z=e*Math.sin(f),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(d,h).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){let x=(s+1)*m+_-1,f=(s+1)*(m-1)+_-1,u=(s+1)*(m-1)+_,b=(s+1)*m+_;o.push(x,f,b),o.push(f,u,b)}this.setIndex(o),this.setAttribute("position",new Mn(a,3)),this.setAttribute("normal",new Mn(l,3)),this.setAttribute("uv",new Mn(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var da=class extends zn{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new K,r=new K;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],p=d.start,m=d.count;for(let _=p,x=p+m;_<x;_+=3)for(let f=0;f<3;f++){let u=a.getX(_+f),b=a.getX(_+(f+1)%3);s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,b),Wu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,d=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,d),Wu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Mn(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Wu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var pa=class extends $i{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var Qr=class extends $i{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ma=class extends Qr{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return In(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Z_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var yr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wc=class extends yr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vh:r=t,a=2*e-n;break;case Hh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:o=t,l=2*n-e;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),x=_*_,f=x*_,u=-p*f+2*p*x-p*_,b=(1+p)*f+(-1.5-2*p)*x+(-.5+p)*_+1,M=(-1-m)*f+(1.5+m)*x+.5*_,y=m*f-m*x;for(let L=0;L!==a;++L)r[L]=u*o[h+L]+b*o[c+L]+M*o[l+L]+y*o[d+L];return r}},Ec=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},Ac=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yo:e=this.InterpolantFactoryMethodDiscrete;break;case sc:e=this.InterpolantFactoryMethodLinear;break;case Xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return Xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Z_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,m=d+n;for(let _=0;_!==n;++_){let x=e[d+_];if(x!==e[p+_]||x!==e[m+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=sc;var Ls=class extends vi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Yo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends vi{};Tc.prototype.ValueTypeName="color";var Cc=class extends vi{};Cc.prototype.ValueTypeName="number";var Rc=class extends yr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hs.slerpFlat(r,0,o,c-a,o,c,l);return r}},ga=class extends vi{InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends vi{constructor(t,e,n){super(t,e,n)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Yo;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends vi{};Ic.prototype.ValueTypeName="vector";var Pc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},J_=new Pc,Lc=class{constructor(t){this.manager=t!==void 0?t:J_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xa=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yl=new Le,Xu=new K,qu=new K,Dc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Uc=class extends Dc{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var va=class extends zn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Xc="\\[\\]\\.:\\/",$_=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",K_="[^"+Xc.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",qc),Q_=/(WCOD+)?/.source.replace("WCOD",K_),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),nx=new RegExp("^"+j_+Q_+tx+ex+"$"),ix=["material","materials","bones","map"],Nc=class{constructor(t,e,n){let s=n||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},cn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($_,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Nc;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var Us=class extends Sc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Yu=new K,Vo=new K,ya=class{constructor(t=new K,e=new K){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Yu.subVectors(t,this.start),Vo.subVectors(this.end,this.start);let n=Vo.dot(Vo),r=Vo.dot(Yu)/n;return e&&(r=In(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{cos:eo,sin:Fs,atan2:sx,min:rx,max:yf}=Math,ox=2*Math.PI,ci=128,Yc=new Map,Mf=["tail","wispL","wispR"],Sf=["quillL","quillR"],bf=["fringeL","fringeR"];function wf(i,t){for(let e of Mf.slice(1))for(let n=0;n<=7;n++)i[e+n]=i["tail"+n].slice(),t[e+n]="tail"+n;for(let e of Sf)for(let n=0;n<=5;n++)i[e+n]=i["crest"+n].slice(),t[e+n]="crest"+n;for(let e of bf)i[e]=[.998,0,2.029],t[e]="poll"}var no=21,ax=no+12+2;function lx(i,t,e,n,s){let r=t/ci,o=e/15,a=Math.sqrt(o),l=Array.from({length:ci},(f,u)=>n(u/ci)),c=l.map((f,u)=>f.map((b,M)=>{let y=l[(u+ci-1)%ci][M],L=l[(u+1)%ci][M];return(2*b-y-L)/(r*r)})),h=2*ax,d=new Float64Array(ci*h),p=new Float64Array(h),m=new Float64Array(h),_=[];for(let f=0;f<3;f++)for(let u=0;u<7;u++){let b=u/6,M=f===0?0:f===1?-1:1,y=f*7+u,L=e*e*(.134-.028*b)*(1+.19*M*b),P=u<2?22-11*u:3.6-2*b,U=P*eo(s[u])+L,F=P*Fs(s[u])-9.81*(.18+.82*b),w=sx(F,U)+a*(u===0?.22:u===1?.21:0)-o*.177*Fs(b*5.96-.64);_.push({id:y,side:M,t:b,w:(37-18*b+o*4)*(1+.1*M),k:w,up:u!==0}),p[y*2]=w}function x(f,u,b,M){m[f]+=r*u*(u*(b-p[f])-2*M*m[f]),p[f]+=r*m[f]}for(let f=0;f<9;f++)for(let u=0;u<ci;u++){let b=c[u],M=ox*u/ci,y=u*h;for(let{id:L,side:P,t:U,w:F,k:w,up:v}of _){let D=L*2,it=v?p[D-2]-_[L-1].k:0,Y=-Fs(w)*-b[0]+eo(w)*b[2],Q=a*(.083+.021*P)*Fs(2*M-6.5*U+P*1.63),J=(.014+.001*U)*Y+Q+P*U*.076*o,X=-b[1]*.026+(.065+.03*P)*a*eo(M*2-1.6*U+P);x(D,F,w+(v?.9*it+.32*J:J),.79),x(D+1,F*.8,(v?.71*p[D-1]+.44*X:X)+.012*P*U,.82)}for(let L=0;L<2;L++){let P=L?1:-1;for(let F=0;F<6;F++){let w=2*(no+L*6+F),v=3*(F+1),D=43+4*L+6*Fs(F*1.98),Y=(.7-.22*L)*o**.62+.23*Math.tanh(b[v+2]*.048)+a*.146*Fs(3*M+F*1.64+L),Q=P*a*.126+a*.143*eo(2*M+F*1.31+L*2.13)-b[v+1]*.02;x(w,D,yf(-.08,rx(1.115,Y)),.69),x(w+1,D*.83,Q,.78)}let U=2*(no+12+L);x(U,48,-yf(.004,.12*o+.004*b[23]+.032*a*eo(2*M+L)),.86),x(U+1,40,P*a*.06+.11*a*Fs(2*M-L)-.012*b[22],.71)}f===8&&d.set(p,y)}return f=>{let u=ci*f,b=Math.floor(u),M=b%ci*h,y=(b+1)%ci*h,L=u-b;return P=>d[M+P]+L*(d[y+P]-d[M+P])}}function Ef(i,t,e,n,s){let{P:r,GAITS:o,rootAt:a,add:l,sub:c,mul:h,product:d,ry:p,rz:m,toward:_}=i,x=i.links,f=i.rest,u=t!=="Stand";u&&!Yc.has(t)&&Yc.set(t,lx(t,...o[t],M=>a(t,M),f));let b=u?Yc.get(t)(e):()=>0;for(let M=0;M<3;M++){let y=Mf[M];n[y+0]=n.tail0;for(let L=0;L<7;L++){let P=2*(M*7+L),U=y+L,F=u?b(P):f[L],w=b(P+1);s[U]=d(p(F),d(m(w),p(-f[L]))),n[y+(L+1)]=l(n[U],h(s[U],x[L]))}s[y+7]=s[y+6].slice();for(let L=1;L<7;L++){let P=y+(L-1),U=y+(L+1);s[y+L]=_(c(r[U],r[P]),c(n[U],n[P]))}}for(let M=0;M<2;M++){for(let P=0;P<6;P++){let U=2*(no+M*6+P),F=Sf[M]+P,w="crest"+P;n[F]=n[w],s[F]=d(s[w],d(m(b(U+1)),p(b(U))))}let y=bf[M],L=2*(no+12+M);n[y]=l(n.poll,h(s.poll,c(r[y],r.poll))),s[y]=d(s.poll,d(m(b(L+1)),p(b(L))))}}var{PI:jc,sin:ln,cos:De,atan2:If,max:Aa,min:Pf,abs:cx,sqrt:hx,hypot:Af,floor:Lf}=Math,Qc=2*jc,io=jc/180,us=192,th=i=>i-Lf(i),Df=i=>Aa(0,Pf(1,i)),Tf=i=>(i=Df(i),i*i*(3-2*i)),wr=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Ii=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],so=(i,t)=>[i[0]*t[0]+i[1]*t[1]+i[2]*t[2],i[3]*t[0]+i[4]*t[1]+i[5]*t[2],i[6]*t[0]+i[7]*t[1]+i[8]*t[2]];function $c(i,t){let e=new Array(9);for(let n=0;n<9;n+=3)for(let s=0;s<3;s++)e[n+s]=i[n]*t[s]+i[n+1]*t[s+3]+i[n+2]*t[s+6];return e}var ux=i=>[1,0,0,0,De(i),-ln(i),0,ln(i),De(i)],Uf=i=>[De(i),0,ln(i),0,1,0,-ln(i),0,De(i)],fx=i=>[De(i),-ln(i),0,ln(i),De(i),0,0,0,1];function Kc(i,t){let e=i[1]*t[2]-i[2]*t[1],n=i[2]*t[0]-i[0]*t[2],s=i[0]*t[1]-i[1]*t[0],r=Af(...i)*Af(...t)+i[0]*t[0]+i[1]*t[1]+i[2]*t[2],o=2/(e*e+n*n+s*s+r*r);return[1-o*(n*n+s*s),o*(e*n-s*r),o*(e*s+n*r),o*(e*n+s*r),1-o*(e*e+s*s),o*(n*s-e*r),o*(e*s-n*r),o*(n*s+e*r),1-o*(e*e+n*n)]}function dx(i){for(let t=0;t<4;t++){let[e,n,s,r,o,a,l,c,h]=i,d=[o*h-a*c,a*l-r*h,r*c-o*l,s*c-n*h,e*h-s*l,n*l-e*c,n*a-s*o,s*r-e*a,e*o-n*r],p=1/(e*d[0]+n*d[1]+s*d[2]);for(let m=0;m<9;m++)i[m]=(i[m]+d[m]*p)*.5}return i}var fs={Walk:[1.08,1.55],Trot:[.72,3.5],Canter:[.61,6.4],Gallop:[.438,15]},px=Object.keys(fs),eh=["FL","FR","HL","HR"],nh={Walk:{HR:0,HL:.5,FR:.25,FL:.75},Trot:{HR:0,HL:.5,FR:.5,FL:0},Canter:{HR:0,HL:.242,FR:.242,FL:.475},Gallop:{HR:0,HL:.21,FR:.355,FL:.552}},ih={Walk:[.633,.61],Trot:[.437,.42],Canter:[.31,.334],Gallop:[.191,.209]},Ki={pelvis:[-.56,1.34],spine:[-.04,1.31],withers:[.36,1.52],neck:[.72,1.74],poll:[1.01,1.975],muzzle:[1.397,1.525]},Nf={shoulder:[.68,1.22],elbow:[.44,.962],knee:[.615,.582],fetlock:[.612,.182],coronet:[.664,.082],hoof:[.695,0]},Ff={hip:[-.602,1.335],stifle:[-.377,.922],hock:[-.762,.553],fetlock:[-.738,.18],coronet:[-.683,.08],hoof:[-.651,0]},Oe={},yi={},Ea={};function sh(i){for(let t=1;t<i.length;t++)yi[i[t]]=i[t-1],Ea[i[t-1]]=i[t]}for(let[i,[t,e]]of Object.entries(Ki))Oe[i]=[t,0,e];sh(Object.keys(Ki));for(let i of eh){let t=i[0]==="F",e=t?Nf:Ff,n=Object.keys(e).map(s=>i+"_"+s);for(let[s,[r,o]]of Object.entries(e))Oe[i+"_"+s]=[r,i[1]==="L"?.147:-.147,o];sh(n),yi[n[0]]=t?"withers":"pelvis"}var ro=Object.keys(Oe),rh=[[-.897,1.461],[-1.039,1.404],[-1.103,1.258],[-1.126,1.067],[-1.132,.874],[-1.139,.686],[-1.158,.511],[-1.206,.353]];rh.forEach(([i,t],e)=>Oe["tail"+e]=[i,0,t]);sh(rh.map((i,t)=>"tail"+t));yi.tail0="pelvis";var Zc=[1.651,1.666,1.691,1.722,1.75,1.782,1.813,1.845,1.875,1.9,1.925,1.95,1.971,1.991,2.018,2.048,2.06],Of=[.391,.511,.641,.761,.868,.95];Of.forEach((i,t)=>{let e=(i-.34)/.04,n=Lf(e);Oe["crest"+t]=[i,0,Zc[n]+(e-n)*(Zc[n+1]-Zc[n])-.02],yi["crest"+t]=t<3?"withers":"neck"});Oe.earL=[.991,.069,2.016];Oe.earR=[.991,-.069,2.016];yi.earL=yi.earR="poll";wf(Oe,yi);var mx=Object.keys(Oe);function Os(i,t=null,e=null){let n=t==null,s=i.length-(n?1:0),r=i[0].length-1,o=i.map(b=>b[0]),a=o.slice(1).map((b,M)=>b-o[M]),l=i.map(b=>b.slice(1)),c=s-1,h=new Float64Array(s),d=new Float64Array(s),p=new Float64Array(s),m=n?a[c]:0;for(let b=0;b<s;b++){let M=2*((b?a[b-1]:m)+(a[b]||0));(!b||b===c)&&(M-=m),d[b]=b?a[b-1]*h[b-1]:0,h[b]=1/(M-(b?d[b]*a[b-1]:0))}function _(b){for(let M=1;M<s;M++)b[M]-=d[M]*b[M-1];b[c]*=h[c];for(let M=c-1;M>=0;M--)b[M]=(b[M]-a[M]*b[M+1])*h[M]}n&&(p[0]=1,p[c]=1,_(p));let x=m/(1+m*(p[0]+p[c])),f=Array.from({length:s},()=>new Float64Array(r)),u=new Float64Array(s);for(let b=0;b<r;b++){let M=n?(l[0][b]-l[c][b])/a[c]:t[b];for(let L=0;L<s;L++){let P=L===c&&!n?e[b]:(l[L+1][b]-l[L][b])/a[L];u[L]=P-M,M=P}_(u);let y=x*(u[0]+u[c]);for(let L=0;L<s;L++)f[L][b]=u[L]-y*p[L]}return n&&f.push(f[0]),function(b){let M=0,y=o.length-1;for(;y-M>1;){let Y=M+y>>1;o[Y]<=b?M=Y:y=Y}let L=M,P=M+1,U=a[L],F=(b-o[L])/U,w=1-F,v=(w*w-1)*w*U*U,D=(F*F-1)*F*U*U,it=new Array(r);for(let Y=0;Y<r;Y++)it[Y]=l[L][Y]*w+l[P][Y]*F+f[L][Y]*v+f[P][Y]*D;return it}}var gx=Os([[0,-28,37,33,27,0],[.28,-34,24,15,41,0],[.55,-44,13,-2,44,0],[.88,-54,0,-17,18,0],[1,-54,-4,-28,-9,-30],[1.15,-51,8,-53,-61,-76],[1.32,-43,39,-44,-63,-71],[1.51,-27,57,-4,-22,-45],[1.69,-19,53,25,7,-16],[1.84,-20,44,40,23,1],[1.95,-25,39,37,26,2],[2,-28,37,33,27,0]]),_x=Os([[0,-19,39,34,31,0],[.23,-29,25,17,48,0],[.52,-42,7,-4,62,0],[.82,-53,-9,-21,24,0],[1,-54,-4,-39,-36,-46],[1.11,-54,16,-72,-85,-100],[1.24,-52,32,-79,-105,-121],[1.4,-42,56,-77,-112,-125],[1.52,-20,73,-36,-89,-105],[1.64,-12,78,11,-25,-44],[1.73,-5,74,53,34,-10],[1.83,-7,65,57,45,1],[1.92,-15,50,48,38,5],[2,-19,39,34,31,0]]),xx=Os([[0,43,-20,30,35,0],[.29,35,-31,22,44,0],[.5,26,-42,8,47,0],[.88,12,-51,-10,21,0],[1,7,-53,-17,-4,-30],[1.16,12,-63,-13,-52,-79],[1.32,28,-65,7,-29,-71],[1.5,46,-53,25,1,-44],[1.69,54,-36,39,26,-19],[1.84,52,-24,39,36,0],[1.94,47,-21,35,34,2],[2,43,-20,30,35,0]]),vx=Os([[0,55,-17,40,39,0],[.28,45,-34,30,56,0],[.54,29,-46,9,60,0],[.82,10,-54,-13,25,0],[1,-7,-58,-26,-16,-37],[1.12,-32,-65,-51,-55,-79],[1.24,-20,-76,-41,-66,-96],[1.43,18,-80,-8,-62,-110],[1.6,57,-59,35,3,-52],[1.74,69,-33,52,31,-20],[1.84,69,-19,55,45,0],[1.93,63,-14,48,43,6],[2,55,-17,40,39,0]]),yx=Os([[0,.9],[.5,.05],[1,-.93],[1.25,-.9],[1.52,.04],[1.8,1],[2,.9]]);function Bf(i,t){let e=Qc*t,n,s,r,o,a,l,c,h;if(i==="Walk")n=-.023+.011*De(2*e+.9),s=.031*De(2*e-.53),r=-.085+.073*De(2*e-.27),o=-.041+.059*De(2*e-.32),a=.025-.05*De(2*e-.75),l=.016*ln(e-.36),c=.032*De(e-.5),h=.006*ln(2*e-.35);else if(i==="Trot")n=-.021-.041*De(2*e-2.58),s=.014*De(2*e-1.93),r=.05+.032*De(2*e-2.3),o=.01+.018*De(2*e-2),a=-.049-.032*De(2*e-1.3),l=.006*ln(e-.33),c=.018*De(e-.6),h=.007*ln(2*e-2.67);else{let x=i==="Gallop";n=(x?-.053:-.042)+(x?.044:.052)*De(e+.47),s=(x?.105:.083)*De(e-.68),r=(x?-.35:-.178)+(x?.092:.114)*De(e+.515),o=(x?-.32:-.133)+(x?.078:.083)*De(e+.065),a=(x?.24:.086)-.082*De(e+.18),l=.0045*De(e+.75),c=.016*De(e-1.04),h=-.013*ln(e+.23)}let d=De(s),p=ln(s),m={};for(let x of["pelvis","spine","withers"]){let[f,u]=Ki[x],b=f*d-(u-1.31)*p+h;m[x]=[b*De(c),l+b*ln(c),1.31+n+f*p+(u-1.31)*d]}function _(x,f,u,b){let M=Ki[f][0]-Ki[x][0],y=Ki[f][1]-Ki[x][1],L=M*De(u)-y*ln(u);m[f]=wr(m[x],[L*De(b),L*ln(b),M*ln(u)+y*De(u)])}return _("withers","neck",r+.48*s,-.47*c),_("neck","poll",o+.22*s,-.82*c),_("poll","muzzle",a,-c),{q:m,ct:d,st:p,yaw:c}}function Cf(i,t,e,n,s,r,o){let a=e-t,l=(i-t)/a,c=1-l;return n*c*c*(1+2*l)+s*l*l*(1+2*c)+a*(r*l*c*c-o*c*l*l)}function Mx(i,t,e,n){let s=t?gx:xx,r=t?_x:vx,o=e*(.84-.096*n),a=e+.115*(1-e),l=(-30*(1-n)+n*(t?-46:-37))*io,c=(s(1.115)[4]*(1-n)+r(1.115)[4]*n)*io,h=Aa(3.26*(c-l)/(a-o),1.52*l/(e-o)),d=i.map(f=>{let u=f<e?f/e:1+(f-e)/(1-e),b=s(u),M=r(u);for(let y=0;y<5;y++)b[y]=(b[y]+(M[y]-b[y])*n)*io;return f<o?b[4]=0:f<e?b[4]=Cf(f,o,e,0,l,0,h):f<a&&(b[4]=Cf(f,e,a,l,c,h,.77*(c-l)/(a-e))),b}),p=us*(.013+.006*n),m=Math.round(p*4),_=Array.from({length:2*m+1},(f,u)=>Math.exp(-.5*((u-m)/p)**2)),x=1/_.reduce((f,u)=>f+u,0);return d.map((f,u)=>{let b=[0,0,0,0,f[4]];for(let M=0;M<_.length;M++){let y=d[(u+M+us-m)%us],L=_[M]*x;for(let P=0;P<4;P++)b[P]+=L*y[P]}return b})}function Sx(i,t,e,n,s){let r=e+n*t*.5,o=e-n*t*.5,a=n*(1-t),l=.063,c=(-30*(1-s)+s*(i?-46:-37))*io,h=[0,o+l*(1-De(c)),-l*ln(c)],d=Os(i?[h,[.11,o-.061-.128*s,.105+.204*s],[.24,o+.049-.073*s,.153+.325*s],[.41,e-.259-.034*s,.141+.376*s],[.56,e+.102+.118*s,.106+.44*s],[.72,r-.155+.322*s,.111+.395*s],[.865,r+.022+.303*s,.077+.231*s],[.96,r+.022+.143*s,.019+.061*s],[1,r,0]]:[h,[.12,o-.06-.433*s,.103+.258*s],[.225,o+.01-.5*s,.145+.37*s],[.4,e-.25-.595*s,.165+.301*s],[.57,e+.082-.152*s,.119+.104*s],[.73,r-.115-.025*s,.087+.051*s],[.865,r+.02+.18*s,.054+.052*s],[.96,r+.022+.13*s,.016+.022*s],[1,r,0]],[-.84*a,.55+s*1.12],[-a,-.24-(i?.64:.53)*s]);return(p,m)=>{let _=l*cx(ln(m));if(p<t)return[r-n*p+l*(1-De(m)),_];let x=d((p-t)/(1-t));return x[1]=Aa(_,x[1]),x}}function zf(i){let t=i.map((n,s)=>s<4?n*io:n),e=[.28,.62,.27,0,0];return{var:t.map(n=>n*n),off:e.map((n,s)=>t[s]*t[s+1]*n)}}var bx=zf([14,11,12,15,.044,.04]),wx=zf([9,11,11,13,.009,.009]);function Ex(i){let t=i?bx:wx,e=[0,0,0,0,1,0],n=[0,0,0,0,0,1],s=new Float64Array(6),r=new Float64Array(6);return function(o,a,l,c,h,d){let p=[o[0],o[1],o[2],o[3],a,l],m=p.slice(),_=h[0]-c[4]*ln(o[4]),x=h[1]+c[4]*De(o[4]),f=(.036*d)**2+1e-8;for(let u=0;u<21;u++){let b=_-m[4],M=x-m[5];for(let v=0;v<4;v++)e[v]=c[v]*De(m[v]),n[v]=c[v]*ln(m[v]),b-=n[v],M+=e[v];let y=f,L=0,P=f;for(let v=0;v<6;v++){let D=t.var[v]*e[v],it=t.var[v]*n[v];v>0&&(D+=t.off[v-1]*e[v-1],it+=t.off[v-1]*n[v-1]),v<5&&(D+=t.off[v]*e[v+1],it+=t.off[v]*n[v+1]),s[v]=D,r[v]=it,y+=e[v]*D,L+=e[v]*it,P+=n[v]*it,b+=e[v]*(m[v]-p[v]),M+=n[v]*(m[v]-p[v])}let U=y*P-L*L,F=(P*b-L*M)/U,w=(y*M-L*b)/U;for(let v=0;v<6;v++)m[v]=.51*m[v]+.49*(p[v]+s[v]*F+r[v]*w)}return m}}function Ax(i){let t=px.indexOf(i),e=[0,.315,.635,1][t],[n,s]=fs[i],r=Array.from({length:us},(a,l)=>Bf(i,l/us));for(let a of eh){let l=a[0]==="F",c=a[1]==="L"?1:-1,h=r.map((F,w)=>th(w/us-nh[i][a])),d=ih[i][l?0:1],p=Mx(h,l,d,e),m=(l?[.673,.727,.665,.685]:[-.595,-.637,-.585,-.628])[t];t>=2&&(m+=c*(l?.031:.039));let _=Sx(l,d,m,s*n,e),x=l?Nf:Ff,f=Object.keys(x),u=l?"withers":"pelvis",b=x[f[0]][0]-Ki[u][0],M=x[f[0]][1]-Ki[u][1],y=f.map(F=>Oe[a+"_"+F]),L=y.slice(1).map((F,w)=>(F[0]-y[w][0])**2+(F[2]-y[w][2])**2),P=If(y[5][0]-y[4][0],y[4][2]-y[5][2]),U=Ex(l);for(let F=0;F<us;F++){let{q:w,ct:v,st:D,yaw:it}=r[F],Y=w[u],Q=h[F],J=Y[0]+v*b-D*M-c*.147*ln(it),X=Y[2]+v*M+D*b,xt=(Q-d)/(1-d);if(l){let It=yx(Q<d?Q/d:1+xt)[0];J+=(.048+.068*e)*It+.017*e,X+=(.035+.019*e)*It+.039*e-.015*e*It}else J+=(.009+.012*e)*De(Qc*(Q+.036));let ht=Y[1]+c*.147+b*ln(it),z=c*(l?.138:.154),tt=ln(jc*Df(xt))**2,Et=(.009+.014*e)*c*tt,Gt=[ht,ht+Et*.4+c*.011,.48*ht+.52*z+Et,.09*ht+.91*z+Et,z+Et,z+Et],Kt=L.map((It,ee)=>hx(It-(Gt[ee+1]-Gt[ee])**2)),pt=p[F],Dt=_(Q,pt[4]);pt[4]+=P;let Wt=U(pt,J,X,Kt,Dt,tt);J=Wt[4],X=Wt[5];for(let It=0;It<6&&(w[a+"_"+f[It]]=[J,Gt[It],X],It!==5);It++){let ee=It===4?pt[4]:Wt[It];J+=Kt[It]*ln(ee),X-=Kt[It]*De(ee)}}}let o=r.map(({q:a},l)=>{let c=[l/us];for(let h of ro)c.push(...a[h]);return c});return o.push([1,...o[0].slice(1)]),Os(o)}var Jc=new Map;function Tx(i,t){let e={};if(i==="Stand")for(let n of ro)e[n]=Oe[n].slice();else{if(!fs[i])throw Error("Unknown gait "+i);Jc.has(i)||Jc.set(i,Ax(i));let n=Jc.get(i)(th(t));for(let s=0;s<ro.length;s++)e[ro[s]]=n.slice(s*3,s*3+3)}return e}var Rf=rh.slice(0,-1).map((i,t)=>Ii(Oe["tail"+(t+1)],Oe["tail"+t])),kf=Of.map((i,t)=>{let e=Oe["crest"+t][2],n=Tf((i-.555+.42*(e-1.715))/.306),s=Tf((i-.898-(e-1.75)*.02)/.17);return[(1-n)*(1-s),n*(1-s),s]}),Cx={P:Oe,GAITS:fs,add:wr,sub:Ii,mul:so,product:$c,ry:Uf,rz:fx,toward:Kc,links:Rf,rest:Rf.map(i=>If(i[2],-i[0])),rootAt(i,t){let{q:e}=Bf(i,t),n=(r,o)=>wr(e[r],so(Kc(Ii(Oe[Ea[r]],Oe[r]),Ii(e[Ea[r]],e[r])),Ii(o,Oe[r]))),s=n("pelvis",Oe.tail0);for(let r=0;r<6;r++){let o=[0,0,0],a=Oe["crest"+r];for(let[l,c]of["withers","neck","poll"].entries()){let h=kf[r][l];if(h){let d=n(c,a);for(let p=0;p<3;p++)o[p]+=d[p]*h}}s.push(...o)}return s.concat(e.poll)}},Rx={Stand:0,Walk:.2,Trot:.43,Canter:.7,Gallop:1};function Vf(i="Stand",t=0){t=th(t);let e=Tx(i,t),n={},s={};for(let a of mx)s[a]=[1,1,1];for(let a of ro){let l=Ea[a];n[a]=l?Kc(Ii(Oe[l],Oe[a]),Ii(e[l],e[a])):n[yi[a]].slice()}let r=Rx[i],o=Qc*t;e.tail0=wr(e.pelvis,so(n.pelvis,Ii(Oe.tail0,Oe.pelvis)));for(let a=0;a<6;a++){let l="crest"+a,c=kf[a],h=[0,0,0],d=new Array(9).fill(0);for(let p=0;p<3;p++){let m=["withers","neck","poll"][p],_=c[p];if(_===0)continue;let x=wr(e[m],so(n[m],Ii(Oe[l],Oe[m])));for(let f=0;f<3;f++)h[f]+=_*x[f];for(let f=0;f<9;f++)d[f]+=_*n[m][f]}e[l]=h,n[l]=dx(d)}Ef(Cx,i,t,e,n);for(let a of[1,-1]){let l=a>0?"earL":"earR";e[l]=wr(e.poll,so(n.poll,Ii(Oe[l],Oe.poll)));let c=.7*r**1.75-.105*r*De(o-a)*(r>.9?.65:1);n[l]=$c(n.poll,$c(Uf(-c),ux(.1*r*De(o+a))))}for(let a of eh){let l=a[0]==="F",c=a+(l?"_shoulder":"_hip"),h=Aa(-.055,Pf(.075,n[c][2]*(l?.15:-.13)));s[c]=[1+.42*h,1+h,1]}return s.spine[1]=1+.018*r*ln(o+.5),{Q:e,R:n,S:s}}var Ta=["spine","FL_shoulder","FR_shoulder","HL_hip","HR_hip"];function Hf(i){return[...Object.keys(i),...Ta.map(t=>"flex_"+t)]}var Mi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);var{min:Ix,max:ah,abs:Wf,exp:Xf,round:Px,sqrt:Lx,cos:Dx,sin:Ux}=Math,Ra=i=>{let t=Wf(i);if(t<.8)return i;let e=ah(0,1.2-t);return Math.sign(i)*(1-1.25*e*e)},qf=i=>Ix(1,ah(-1,i)),Gf=i=>Px(32767*qf(i)),oh=i=>i-Math.floor(i),Nx={Walk:.54,Trot:.73,Canter:.88,Gallop:1};function En(i,t,e,n,s){let r=e*Math.PI/180,o=Dx(r),a=Ux(r);return(l,c)=>{let h=l-i,d=c-t,p=(h*o+d*a)/n,m=(d*o-h*a)/s,_=p*p+m*m;return _>12?0:Xf(-_)}}var Fx=En(.48,1.335,-54,.245,.116),Ox=En(.426,1.34,-58,.193,.061),Bx=En(.555,1.345,-54,.192,.066),zx=En(.546,1.178,54,.141,.075),kx=En(.69,1.438,56,.232,.073),Vx=En(.768,1.58,56,.186,.054),Hx=En(.425,1.148,-79,.17,.075),Gx=En(.516,1.115,61,.148,.064),Wx=En(.474,1.157,79,.146,.035),Xx=En(.686,1.195,-43,.161,.11),qx=En(.533,.866,-67,.147,.046),Yx=En(-.613,1.396,11,.235,.11),Zx=En(-.732,1.187,-60,.242,.09),Jx=En(-.84,1.158,-61,.216,.062),$x=En(-.79,1.155,-61,.224,.037),Kx=En(-.546,1.143,57,.187,.069),jx=En(-.44,1.082,57,.194,.087),Qx=En(-.371,1.037,-52,.155,.088),tv=En(-.553,.812,49,.148,.058);function ev(i){let t=Array.from({length:3},()=>new Float32Array(i.length)),[e,n,s]=t;for(let r=0;r<i.length;r+=3){let o=i[r],a=Wf(i[r+1]),l=i[r+2],c=i[r+1]<0?-1:1;if(l<=.69||l>=1.81||a<=.066||o>.87||o<-.9)continue;let h=Mi((a-.066)/.133)*Mi((l-.69)/.116);if(o>.185){let d=h*Mi((o-.185)/.174)*Mi((.87-o)/.093)*Mi((1.81-l)/.164),p=Fx(o,l),m=zx(o,l),_=Ra((1.223-l)/.167);e[r]=d*(.047*_*p+.015*m),e[r+1]=d*c*(.0145*Ox(o,l)-.0125*Bx(o,l)+.011*m+.009*kx(o,l)-.005*Vx(o,l)),e[r+2]=d*(.019*p-.01*m);let x=Hx(o,l),f=Gx(o,l),u=Xx(o,l);n[r]=d*(-.01*x+.012*u),n[r+1]=d*c*(.023*x+.016*f-.01*Wx(o,l)-.006*m+.014*u+.007*qx(o,l)),n[r+2]=d*(.016*(x+f)*qf((1.16-l)/.15)-.01*u)}else if(o<-.167){let d=1-Mi((l-.988)/.129)*Mi((o+.477)/.105),p=h*d*Mi((-.167-o)/.18)*Mi((o+.9)/.116)*Mi((1.59-l)/.126),m=Yx(o,l),_=Zx(o,l),x=Jx(o,l),f=jx(o,l);s[r]=p*(-.012*m-.009*_-.014*x-.009*f),s[r+1]=p*c*(.02*m+.02*_+.013*x-.011*$x(o,l)-.009*Kx(o,l)-.013*f+.007*Qx(o,l)+.006*tv(o,l)),s[r+2]=p*(.014*m+.023*(_+x)*(1.203-l)/.249+.008*f)}}return t}function nv(i,t,e,n){let s=new Float32Array(i.length);for(let r=0;r<t.length;r+=3){let o=t[r]*3,a=t[r+1]*3,l=t[r+2]*3,c=i[a]-i[o],h=i[a+1]-i[o+1],d=i[a+2]-i[o+2],p=i[l]-i[o],m=i[l+1]-i[o+1],_=i[l+2]-i[o+2];if(n){let F=h*_-d*m,w=d*p-c*_,v=c*m-h*p,D=Lx(F*F+w*w+v*v);n[o/3]+=D,n[a/3]+=D,n[l/3]+=D}let x=e[a]-e[o],f=e[a+1]-e[o+1],u=e[a+2]-e[o+2],b=e[l]-e[o],M=e[l+1]-e[o+1],y=e[l+2]-e[o+2],L=f*_-u*m+h*y-d*M,P=u*p-x*_+d*b-c*y,U=x*m-f*p+c*M-h*b;for(let F=r;F<r+3;F++){let w=t[F]*3;s[w]+=L,s[w+1]+=P,s[w+2]+=U}}return s}var iv=["blade","triceps","haunch"];function Yf(i){let t=i.attributes.position.array,e=i.attributes.normal.array,n=i.index.array,s=new Float32Array(t.length/3),r=ev(t),o=[],a=[];for(let l=0;l<3;l++){let c=r[l],h=nv(t,n,c,l===0?s:null);for(let d=0;d<2;d++){let p=new Int16Array(t.length),m=new Int16Array(t.length);for(let f=0;f<t.length;f+=3){if(d?t[f+1]>=0:t[f+1]<=0)continue;let u=h[f]*e[f]+h[f+1]*e[f+1]+h[f+2]*e[f+2],b=1/ah(1e-10,s[f/3]);for(let M=f;M<f+3;M++)p[M]=Gf(c[M]),m[M]=Gf((h[M]-u*e[M])*b)}let _=new hn(p,3,!0),x=new hn(m,3,!0);_.name=x.name=iv[l]+(d?"R":"L"),o.push(_),a.push(x)}}return i.morphAttributes.position=o,i.morphAttributes.normal=a,i.morphTargetsRelative=!0,ov}var sv=["FL","FR"],rv=["HL","HR"];function Ca(i,t,e){let n=(oh(i-t+.5)-.5)/e;return Xf(-n*n)}function ov(i,t,e,n,s,r){let o=i.morphTargetInfluences,a=Nx[t];if(!a){o.fill(0);return}let l=nh[t],[c,h]=ih[t],d=s.spine,p=(m,_)=>d[0]*(m[0]-_[0])+d[3]*(m[1]-_[1])+d[6]*(m[2]-_[2]);for(let m=0;m<2;m++){let _=sv[m],x=rv[m],f=oh(e-l[_]),u=oh(e-l[x]),b=n[_+"_shoulder"],M=n[_+"_elbow"],y=(p(b,n.withers)-.32)/.116,L=(p(M,b)+.24)/.164,P=Ca(f,.53*c,.44*c+.043),U=Ca(f,c+.45*(1-c),.195*(1-c));o[m]=Ra(.9*y+.24*L),o[2+m]=a*Ra(1.06*P-.52*U-.13*L);let F=(.225-p(n[x+"_stifle"],n[x+"_hip"]))/.28,w=Ca(u,.82*h,.5*h+.052),v=Ca(u,h+.71*(1-h),.225*(1-h));o[4+m]=Ra(a*(.97*w-.59*v)+.59*F)}}function Jf(i){let t=Yf(i),{position:e,normal:n}=i.morphAttributes;for(let s=0;s<3;s++)for(let[r,o]of[[e,"dx"],[n,"dn"]]){let a=r[2*s].array,l=r[2*s+1].array;for(let c=0;c<a.length;c++)a[c]+=l[c];i.setAttribute(o+s,new hn(a,3,!0))}return i.morphAttributes={},i.morphTargetsRelative=!1,t}var av=`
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
    `)}var ao=[["\u6DF1\u68D7\u8272",[139,68,42],[36,25,22],"#84432d"],["\u6817\u8272",[183,91,44],[92,44,28],"#be693c"],["\u9752\u6BDB",[54,48,50],[24,22,26],"#28252c"],["\u8606\u6BDB",[213,208,196],[89,85,81],"#cfccc1"],["\u91D1\u6817\u8272",[213,153,77],[198,166,121],"#daaa60"],["\u9ED1\u68D7\u8272",[88,51,41],[31,23,23],"#503023"]],ch=["\u7D20\u9762","\u767D\u661F","\u6D41\u661F","\u5927\u767D\u6D41\u661F","\u83F1\u661F\u9F3B\u767D","\u504F\u6D41\u661F","\u9F3B\u767D","\u767D\u9762"],zs=[["height","\u80A9\u9AD8",154,174,161,"cm"],["muscle","\u808C\u8089\u91CF",65,135,94,"%"],["girth","\u80F8\u8179\u539A\u5EA6",82,118,96,"%"],["mane","\u9B03\u6BDB\u9577\u5EA6",75,135,114,"%"],["tail","\u5C3E\u6BDB\u9577\u5EA6",85,115,92,"%"]],si=[["faceLength","\u81C9\u9577",82,114,86,"%"],["browWidth","\u984D\u95CA",85,115,105,"%"],["jawWidth","\u4E0B\u984E\u539A\u5EA6",80,120,95,"%"],["noseCurve","\u9F3B\u6A11\u5F27\u5EA6",0,100,63,""],["muzzleWidth","\u53E3\u9F3B\u95CA\u5EA6",80,120,88,"%"],["nostril","\u9F3B\u7FFC\u5F35\u5E45",75,125,113,"%"],["eyeSize","\u773C\u775B\u5927\u5C0F",85,115,106,"%"],["earLength","\u8033\u9577",78,122,112,"%"],["earTilt","\u96D9\u8033\u958B\u5408",0,100,51,""]],Pi=[["\u7AF6\u8CFD\u76F4\u9F3B",[101,100,103,50,98,108,102,98,61]],["\u79C0\u6C23\u51F9\u9F3B",[91,109,88,7,85,94,112,84,82]],["\u96C4\u6E3E\u62F1\u9F3B",[112,103,117,98,114,119,95,105,37]],["\u4FEE\u9577\u7A84\u9762",[111,87,90,46,84,94,98,117,71]],["\u77ED\u9762\u95CA\u984D",[87,114,113,60,115,105,109,86,19]],["\u92B3\u8033\u9AD8\u9874",[98,96,116,28,94,122,107,118,94]]].map(([i,t])=>[i,Object.fromEntries(si.map(([e],n)=>[e,t[n]]))]),hh=["\u6DF1\u8910","\u7425\u73C0","\u699B\u7DA0","\u51B0\u85CD"],Ia=["\u8F15\u77ED","\u5DE6\u64A5","\u53F3\u64A5","\u4E2D\u5206","\u9577\u984D\u9AEE"],uh=[[0,1,1,1],[3,3,3,0],[2,1,2,3],[4,2,4,4],[1,0,0,5],[5,1,3,7]].map(([i,t,e,n],s)=>({...Pi[s][1],coat:i,iris:t,bang:e,mark:n}));function Bs(i){let t=i>>>0;return()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296}function oo(i){return i=Math.imul(i^i>>>16,2146121005),i=Math.imul(i^i>>>15,2221713035),(i^i>>>16)>>>0}function Qf(i){let t=Bs(oo(i)^3760563),e=(a,l)=>Math.floor(a+t()*(l-a+1)),n={seed:i,coat:e(0,5),mark:e(0,3),socks:e(0,15),height:e(155,174),muscle:e(67,134),girth:e(83,118),mane:e(75,135),tail:e(85,115)};i===3218&&Object.assign(n,{coat:0,mark:1,socks:0,height:165,muscle:104,girth:100,mane:109,tail:101});let s=Bs(oo(i)^244130644),r=i===3218?0:Math.floor(s()*Pi.length),o=Pi[r][1];for(let[a,,l,c]of si){a==="faceLength"&&(l=86);let h=i===3218?0:Math.round((s()-.5)*.33*(c-l));n[a]=Math.min(c,Math.max(l,o[a]+h))}return n.iris=i===3218?1:s()<.66?0:s()<.65?1:s()<.75?2:3,n.bang=i===3218?1:Math.floor(s()*Ia.length),i!==3218&&s()<.43&&(n.mark=4+Math.floor(s()*4)),n}var fh=[...zs,...si],ji=Object.freeze({seed:3218,coat:0,mark:1,socks:0,iris:1,bang:1,...Object.fromEntries(fh.map(([i,,,,t])=>[i,t]))}),ks=Object.freeze({height:6,muscle:18,girth:9,mane:15,tail:6,faceLength:4,browWidth:8,jawWidth:10,noseCurve:24,muzzleWidth:7,nostril:10,eyeSize:7,earLength:9,earTilt:23}),td=[16747,16778,16741,16753,16755,51501,51502],ed=td.map(()=>({}));for(let[i,[t]]of fh.entries()){let e=Bs(oo(i+42891)),n=[-3,-2,-1,0,1,2,3];for(let s=6;s>0;s--){let r=Math.floor(e()*(s+1));[n[s],n[r]]=[n[r],n[s]]}for(let s=0;s<7;s++)ed[s][t]=ji[t]+Math.round(n[s]*ks[t]/3)}function Vs(i){if(i===ji.seed)return{...ji};let t=Qf(i),e=td.indexOf(i);if(e!==-1)return Object.assign(t,ed[e]);let n=Bs(oo(i)^1367130551);for(let[s]of fh)t[s]=ji[s]+Math.round((n()-n())*ks[s]);return t}function nd(i){if(i===3218)return"\u6E2F\u5C71\u50B3\u5947";let t=["\u8D64\u5DBA","\u661F\u6CB3","\u6E2F\u5CF6","\u9577\u98A8","\u98DB\u96F2","\u6D77\u89D2","\u91D1\u947D","\u9F8D\u57CE","\u5357\u5C71","\u9280\u6708","\u6771\u65B9","\u5929\u969B","\u7DAD\u6E2F","\u66C9\u65E5","\u69AE\u8000","\u6D6A\u6FE4"],e=["\u99FF\u5F71","\u6D41\u661F","\u5954\u96F7","\u5148\u92D2","\u98DB\u5C07","\u8D64\u7130","\u8FFD\u98A8","\u52C7\u58EB","\u5FEB\u8ECA","\u6CF0\u6597","\u75BE\u98A8","\u596A\u51A0","\u98DB\u99B3","\u9A30\u9F8D","\u98A8\u91C7","\u795E\u91C7"],n=Bs(oo(i)^472237);return t[~~(n()*t.length)]+e[~~(n()*e.length)]}var lh=[["coat",0,5],["mark",0,ch.length-1],["socks",0,15],...zs.map(([i,t,e,n])=>[i,e,n])],id=[...lh,...si.map(([i,t,e,n])=>[i,e,n]),["iris",0,hh.length-1],["bang",0,Ia.length-1]];function Pa(i){return[String(i.seed).padStart(6,"0"),...id.map(([t])=>i[t])].join("-")}function lo(i){let t=i.trim();if(!/^\d{1,6}(-\d{1,3})*$/.test(t)||t.length>100)return;let[e,...n]=t.split("-").map(Number);if(!n.length)return Vs(e);let s=Qf(e),r=n.length===lh.length?lh:id;if(!(n.length!==r.length||r.some(([,o,a],l)=>n[l]<o||n[l]>a)))return r.forEach(([o],a)=>s[o]=n[a]),s}var dv;function pv(){let t=new Float32Array(65536),e=new Uint8Array(256*256*4),n=Bs(719);for(let o=0;o<t.length;o++)t[o]=n()+n()+n()-1.5;let s=new Float32Array(t.length);for(let o=0;o<256;o++)for(let a=0;a<256;a++)for(let l=-7;l<=7;l++)s[o*256+a]+=t[o*256+(a+l+256)%256]*Math.exp(-l*l/16)*.22;let r=(o,a,l)=>{let c=o-o%l,h=a-a%l,d=(c+l)%256,p=(h+l)%256,m=(o-c)/l,_=(a-h)/l,x=m*m*(3-2*m),f=_*_*(3-2*_);return((1-x)*t[h*256+c]+x*t[h*256+d])*(1-f)+((1-x)*t[p*256+c]+x*t[p*256+d])*f};for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=4*(o*256+a),c=s[o*256+(a+1)%256]-s[o*256+(a+256-1)%256],h=s[(o+1)%256*256+a]-s[(o+256-1)%256*256+a],d=127/Math.hypot(c,h,1.5);e[l]=128+c*d,e[l+1]=128+h*d;let p=.63*r(a,o,32)+.31*r(a,o,16)+.22*r(a,o,8)+.13*r(a,o,4);e[l+2]=Math.min(255,Math.max(0,128+148*p)),e[l+3]=Math.min(255,Math.max(0,128+142*s[o*256+a]))}return e}function mv(){let i=sd(dv??(dv=pv()),256,256);return i.wrapS=i.wrapT=Xr,i}function sd(i,t,e){let n=new Ps(i,t,e);return n.generateMipmaps=!0,n.minFilter=Xi,n.magFilter=ai,n.needsUpdate=!0,n}function rd(){let i=new Ei,t=new Map,e=Hf(Oe),n=Object.keys(Oe),s={},r=[],o=e.map(v=>{let D=new Kr;return D.name=v,t.set(v,D),D}),a={},l=new Le,c=new Le;for(let v of n){let D=t.get(v);D.matrixAutoUpdate=!1;let it=yi[v];(it?t.get(it):i).add(D),D.matrix.makeTranslation(...Oe[v]),it&&D.matrix.premultiply(c.makeTranslation(...Oe[it].map(Y=>-Y))),a[v]=new Le}for(let v of Ta)t.get(v).add(t.get("flex_"+v));let h=new Sn;h.name="Saddle_Anchor",t.get("spine").add(h),h.position.set(.052-Oe.spine[0],0,1.545-Oe.spine[2]),t.set(h.name,h),i.updateMatrixWorld(!0);let d=new la(o),p=new Le;i.rotation.x=-Math.PI/2;let m=mv(),_=new Float32Array(6),x={morphTargetInfluences:new Float32Array(6)},f={film:new He,rim:new K(1,.86,.69)},u,b,M=!1,y=!1;function L(v){v.anisotropy=M?.576:0,v.sheen=M?.46:0,v.clearcoat=M?.82:0}function P({lite:v=!0,near:D=!1,effort:it=0,final400:Y=0,night:Q=!1,dawn:J=!1,bloom:X=!1}={}){let xt=!v;M!==xt&&(M=xt,s.Bay&&L(s.Bay)),y=!0,s.Light&&(s.Light.visible=!1),f.film.set(Math.min(1,Math.max(0,it||0)),Math.min(1,Math.max(0,Y||0)),M&&D?1:0,M&&X?1:0),J?f.rim.set(1.37,.77,.37):Q?f.rim.set(.68,.89,1.39):f.rim.set(1.03,.91,.76)}function U(v,D,it,Y,Q){if(!b)return;b(x,v,D,it,Y,Q);let J=x.morphTargetInfluences;_[0]=J[0],_[1]=J[2],_[2]=J[4],_[3]=J[1],_[4]=J[3],_[5]=J[5]}function F(v,D){let{Q:it,R:Y,S:Q}=Vf(v,D);U(v,D,it,Y,Q);for(let J of n){let X=Y[J],xt=it[J];a[J].set(X[0],X[1],X[2],xt[0],X[3],X[4],X[5],xt[1],X[6],X[7],X[8],xt[2],0,0,0,1)}for(let J of n){let X=yi[J],xt=t.get(J);X?xt.matrix.multiplyMatrices(l.copy(a[X]).invert(),a[J]):xt.matrix.copy(a[J])}for(let J of Ta)t.get("flex_"+J).scale.fromArray(Q[J])}function w(v,D){if(v.tex&&!u){let{data:it,width:Y,height:Q}=v.tex;u=sd(it,Y,Q),u.colorSpace=Pn}for(let it of r)i.remove(it),it.geometry.dispose();r.length=0,_.fill(0),b=null;for(let it of v.meshes){let Y=new zn,Q=it.material;for(let[X,xt]of Object.entries({position:3,color:3,normal:3,skinIndex:4,skinWeight:4,uv:2,cavity:1}))it[X]&&Y.setAttribute(X,new hn(it[X],xt));if(Y.setIndex(new hn(it.index,1)),!s[Q]){let X={name:Q,vertexColors:!0,side:Q==="Bay"?Ti:_i,roughness:{Iris:.04,Mane:.53,Cards:.57,Bay:.476,Shoe:.245,Horn:.51,Velvet:.655,Light:.13}[Q],metalness:Q==="Shoe"?.86:0};Q==="Light"&&(X.visible=!y,X.emissive=new Se(.125,.151,.174),X.color=new Se(.32,.34,.38)),Q==="Shoe"&&(X.color=new Se(2.4,2.6,2.9)),Q==="Iris"&&Object.assign(X,{ior:1.385,specularIntensity:1}),Q==="Bay"&&Object.assign(X,{normalMap:m,normalScale:new Fe(.23,.266),ior:1.475,sheenRoughness:.51,sheenColor:new Se(.52,.438,.366)}),Q==="Cards"&&Object.assign(X,{map:u,alphaTest:.32,alphaToCoverage:!0}),s[Q]=Q==="Bay"||Q==="Iris"?new ma(X):new Qr(X),Q==="Bay"&&L(s[Q]),Q==="Iris"&&(s[Q].onBeforeCompile=jf)}Q==="Bay"?(b=Jf(Y),s[Q].onBeforeCompile=X=>$f(X,_,f)):(Q==="Cards"||Q==="Mane")&&(s[Q].onBeforeCompile=X=>Kf(X,f));let J=new vr(Y,s[Q]);J.name=Q,J.bind(d,p),J.castShadow=!0,J.frustumCulled=!1,i.add(J),r.push(J)}i.scale.setScalar(D.height/165)}return{horse:i,pose:F,meshes:r,joints:o,nodes:t,replace:w,cinema:P}}function dh(){var i=(()=>{var t=Object.defineProperty,e=Object.getOwnPropertyDescriptor,n=Object.getOwnPropertyNames,s=Object.prototype.hasOwnProperty,r=(g,A)=>{for(var E in A)t(g,E,{get:A[E],enumerable:!0})},o=(g,A,E,C)=>{if(A&&typeof A=="object"||typeof A=="function")for(let R of n(A))!s.call(g,R)&&R!==E&&t(g,R,{get:()=>A[R],enumerable:!(C=e(A,R))||C.enumerable});return g},a=g=>o(t({},"__esModule",{value:!0}),g),l={};r(l,{generate:()=>Uh,listen:()=>Gd});var{cos:c,sin:h,atan2:d,min:p,max:m}=Math,_=2*Math.PI,x=["tail","wispL","wispR"],f=["quillL","quillR"],u=["fringeL","fringeR"];function b(g,A){for(let E of x.slice(1))for(let C=0;C<=7;C++)g[E+C]=g["tail"+C].slice(),A[E+C]="tail"+C;for(let E of f)for(let C=0;C<=5;C++)g[E+C]=g["crest"+C].slice(),A[E+C]="crest"+C;for(let E of u)g[E]=[.998,0,2.029],A[E]="poll"}function M(g,A,E,C,R,N){let H=g.hair27[2*A],nt=g.hair27[2*A+1];if(g.tag==="poll"){C[N]=E.poll,C[N+1]=E[u[H]],R[N]=1-nt,R[N+1]=nt;return}let et=g.tag==="tail",W=et?"tail":"crest",j=et?x[H]:f[H],yt=m(0,p(et?7:5,g.boneAt[A])),ft=Math.floor(yt),ut=Math.ceil(yt),Tt=yt-ft;C[N]=E[W+ft],C[N+1]=E[W+ut],C[N+2]=E[j+ft],C[N+3]=E[j+ut],R[N]=(1-Tt)*(1-nt),R[N+1]=Tt*(1-nt),R[N+2]=(1-Tt)*nt,R[N+3]=Tt*nt}var y=21,L=y+12+2,P=Math.sqrt(.5644),{max:U,min:F,abs:w,exp:v,sin:D,cos:it,hypot:Y}=Math,Q=g=>g<0?0:g>1?1:g,J=g=>g<=0?0:g>=1?1:g*g*(3-2*g),X=g=>v(-g*g),xt=(g,A,E,C)=>v(-g*g/(A*A)-E*E/(C*C));function ht(g){let A=(g.faceLength-100)*.0045,E=(g.browWidth-100)*.01,C=(g.noseCurve-50)*53e-5,R=(g.muzzleWidth-100)*.01,N=(g.jawWidth-100)*.01,H=g.nostril*.01;return function(nt,et,W=null){let j=nt[et],yt=nt[et+1],ft=nt[et+2];if(j<.876||ft<1.304)return;let ut=j-1.01,Tt=ft-1.975,$=.66*ut-P*Tt,ot=P*ut+.66*Tt;if(ot<-.315||$<-.26)return;let st=w(yt),at=yt<0?-1:1,B=J((j-.876)/.132)*J((ot+.315)/.098),k=J((ot+.14)/.205),vt=X(($-.359)/.129)*J(($-.158)/.126)*J((.559-$)/.157),Ft=J(($-.193)/.36),dt=xt($-.154,.124,ot+.143,.101),Mt=xt($-.244,.088,ot+.04+($-.22)*.18,.021),St=xt($-.299,.084,ot+.077+($-.258)*.1,.035),mt=(1-J(($-.163)/.248))*J((ot+.141)/.156),Ct=X(($-.35)/.112),Bt=A*Ft,Yt=C*vt*(.22+.78*k)-.108*N*dt;Yt+=.0065*X(($-.117)/.071)*k-.004*Ct*k;let jt=st*(E*mt+R*J(($-.282)/.247)+N*dt-.017*Ct);jt+=J(st/.083)*(.008*Mt-.009*St+.004*dt),jt+=J(st/.068)*(.005*xt($-.089,.057,ot-.043,.027)-.006*xt($-.025,.05,ot+.004,.047)),Yt+=Ct*k*(.0022*X((st-.026)/.017)-9e-4*X(st/.013));let xe=0;if($>.405&&j>1.19){let oe=($-.56)/(.043*H),Qt=(.82*ot-.573*st-.014-.006*oe+.011*oe*oe)/(.021*H*(.9+.3*Q(oe+.61))),le=Y(oe,Qt),Vt=J((.785*st+.619*ot-.048)/.045)*J((st-.014)/.033),ge=(1-J((le-.48)/.6))*Vt,te=X((le-1.14)/.29)*Vt,de=(.007+.0022*Q(Qt))*te-.016*ge;Yt+=.619*de,jt+=.785*de,jt+=.009*(H-1)*xt($-.554,.078,ot-.042,.057);let ye=ot+.024+.013*X(($-.517)/.047)-.0038*X(($-.621)/.028)+.006*X(st/.042),sn=J(($-.501)/.067),Ye=sn*X(ye/(g.low?.011:.006)),Ze=J(($-.628)/.044);if(jt+=(-.0032*Ye+.0015*sn*X((ye+.017)/.014))*J(st/.032)*(1-Ze),Bt+=Ze*(.004*X((ye-.015)/.014)-.0048*Ye-.006*X((ot+.058)/.039)),Yt+=.004*xt($-.607,.036,ot+.084,.049),xe=U(ge,.25*Ye),W){let{mix:Je}=W,We=J(($-.416+.009*it(62*st+15*ot))/.167);Je(61,51,49,We*.95),Je(108,84,75,.25*sn*X((ye+.019)/.017)),Je(41,32,30,te*.79),Je(8,5,5,J((1.16-le)/.34)*Vt),Je(22,14,13,.69*sn*X(ye/(g.low?.006:.0032))),Je(23,16,16,.56*xt($-.512,.018,ye,.012))}}if(nt[et]=j+B*(.66*Bt+P*Yt),nt[et+1]=yt+B*at*jt,nt[et+2]=ft+B*(-P*Bt+.66*Yt),W){let{mix:oe,phase:Qt,skew:le,patch:Vt,coat:ge,mark:te}=W,de=B*J(($+.08)/.2);if(oe(53,34,27,de*(.1*St+.15*xt($-.029,.043,ot+.007,.05))),oe(...ge,de*.12*Mt),oe(37,26,22,de*.63*xt($-.149,.055,ot-.046,.043)*J((st-.055)/.039)),te>0&&ot>.003&&$>.035){let ye=le+.0055*D(Qt+$*21)+.003*D(65*$+Qt)+.0014*D(123*$),sn=.002*D(175*$+81*yt+Qt)+.0015*it(209*yt-72*$),Ye=yt+ye+sn,Ze=g.low?.016:.006,Je=(fi,mo)=>J(.5+(mo-w(fi))/Ze),We=J((ot-.014)/.048),mn=1-w($-.172+.13*yt)/(.061*Vt),an=Je(Ye,mn*.045*Vt+.0034*it(104*$+.4)+.002*D(127*yt)),gn=Je(Ye-.008,.027*Vt*(1-(($-.576)/.052)**2)),_n=J(($-.077)/.084),Zn=Vt*(1+.17*it($*25)+.13*D(48*$+Qt)),ui=an;(te===2||te===3)&&(ui=U(an,_n*Je(Ye,Zn*(te===2?.013:.033))*J(((te===2?.48:.63)-$)/.056))),te===4&&(ui=U(an,gn)),te===5&&(ui=U(an,_n*Je(Ye+.034*D(9*$-1),.019*Zn)*J((.587-$)/.06))),te===6&&(ui=gn),te===7&&(ui=Je(Ye,.062*Zn+.008)*J(($-.051)/.046)*J((.654-$)/.032));let Oi=J(($-.505)/.092);oe(242-14*Oi,235-62*Oi,217-60*Oi,ui*We*(1-J((xe-.01)/.13))*(1-J((st-.049)/.024)*J(($-.486)/.032)))}return xe}}}var{abs:z,min:tt,max:Et,sqrt:Gt,floor:Kt,ceil:pt,sin:Dt,cos:Wt,PI:It}=Math;function ee(g){let A=g.length,E=[],C=[];for(let H=0;H<A-1;H++)E.push(g[H+1][0]-g[H][0]);function R(H,nt,et,W){let j=((2*H+nt)*et-H*W)/(H+nt);return j*et<=0?0:et*W<0&&z(j)>3*z(et)?3*et:j}for(let H=1;H<=4;H++){let nt=[],et=[];for(let W=0;W<A-1;W++)nt[W]=((g[W+1][H]||0)-(g[W][H]||0))/E[W];et[0]=R(E[0],E[1],nt[0],nt[1]),et[A-1]=R(E[A-2],E[A-3],nt[A-2],nt[A-3]);for(let W=1;W<A-1;W++){let j=2*E[W]+E[W-1],yt=E[W]+2*E[W-1];et[W]=nt[W]*nt[W-1]<=0?0:(j+yt)/(j/nt[W-1]+yt/nt[W])}C[H]=et}let N=new Float64Array(4);return function(H){let nt=0;for(;nt<A-2&&g[nt+1][0]<H;)nt++;let et=tt(1,Et(0,(H-g[nt][0])/E[nt])),W=et*et*(3-2*et),j=E[nt]*et*(1-et)*(1-et),yt=E[nt]*et*et*(et-1);for(let ft=1;ft<=4;ft++)N[ft-1]=(1-W)*(g[nt][ft]||0)+W*(g[nt+1][ft]||0)+C[ft][nt]*j+C[ft][nt+1]*yt;return N}}function fe(g,A,E,C){let R=pt((E-A)/g)+1,N=pt(C/g)+1,H=pt(.4/g),nt=2*H+1,et=N*nt,W=new Float32Array(R*et).fill(.5),j=new Float64Array(H+1);function yt(Tt,$,ot,st,at,B,k=0,vt=.03,Ft=!1){let dt=k*It/180,Mt=Wt(dt),St=Dt(dt),mt=tt(st,at,B),Ct=Gt(Mt*Mt*st*st+St*St*B*B)+2*vt,Bt=Gt(St*St*st*st+Mt*Mt*B*B)+2*vt,Yt=Et(0,Kt((Tt-Ct-A)/g)),jt=tt(R-1,pt((Tt+Ct-A)/g)),xe=Et(0,Kt((ot-Bt)/g)),oe=tt(N-1,pt((ot+Bt)/g)),Qt=tt(H,pt(($+at+2*vt)/g)),le=1/(4*vt),Vt=Ft?-1:1;for(let ge=0;ge<=Qt;ge++){let te=(g*ge-$)/at;j[ge]=te*te}for(let ge=Yt;ge<=jt;ge++){let te=A+ge*g-Tt;for(let de=xe;de<=oe;de++){let ye=de*g-ot,sn=(te*Mt+ye*St)/st,Ye=(ye*Mt-te*St)/B,Ze=sn*sn+Ye*Ye,Je=ge*et+de*nt+H;for(let We=0;We<=Qt;We++){let mn=(Gt(Ze+j[We])-1)*mt,an=Vt*W[Je+We];if(mn>=an+vt)continue;let gn=Et(0,vt-z(an-mn));W[Je+We]=Vt*(tt(an,mn)-le*gn*gn)}}}}function ft(Tt,$,ot,st,at,B){let k=1/0,vt=-1/0,Ft=1/0,dt=-1/0,Mt=0;for(let Vt of at){Mt=Et(Mt,Vt[3]+(Vt[4]||0));for(let ge=1;ge<=2;ge++){let te=Tt+Vt[0]*ot-Vt[ge]*st,de=$+Vt[0]*st+Vt[ge]*ot;k=tt(k,te),vt=Et(vt,te),Ft=tt(Ft,de),dt=Et(dt,de)}}let St=B+.02,mt=ee(at),Ct=at[0][0],Bt=at[at.length-1][0],Yt=Et(0,Kt((k-St-A)/g)),jt=tt(R-1,pt((vt+St-A)/g)),xe=Et(0,Kt((Ft-St)/g)),oe=tt(N-1,pt((dt+St)/g)),Qt=tt(H,pt((Mt+St)/g)),le=1/(4*B);for(let Vt=Yt;Vt<=jt;Vt++){let ge=A+Vt*g-Tt;for(let te=xe;te<=oe;te++){let de=g*te-$,ye=ge*ot+de*st,sn=de*ot-ge*st,Ye=Et(Ct-ye,ye-Bt);if(Ye>B+g)continue;let Ze=mt(ye),Je=(Ze[1]-Ze[0])*.5,We=Ze[2],mn=Ze[3],an=(sn-(Ze[0]+Ze[1])*.5)/Je,gn=tt(Je,We),_n=Vt*et+te*nt+H;for(let Zn=0;Zn<=Qt;Zn++){let ui=(g*Zn-mn)/We,Oi=Et(Ye,(Gt(an*an+ui*ui)-1)*gn),fi=W[_n+Zn];if(Oi>=fi+B)continue;let mo=Et(0,B-z(fi-Oi));W[_n+Zn]=tt(fi,Oi)-le*mo*mo}}}}function ut(Tt,$){let ot=[.085,.15,.205,.27,.42,.555,.645,.79],st=[0,.092,.106,.16,.17,.085,.073,0];ft(0,0,0,-1,Tt.map(([at,B,k,vt,Ft])=>{let dt=0;for(;dt<ot.length-2&&at>ot[dt+1];)dt++;let Mt=tt(1,Et(0,(at-ot[dt])/(ot[dt+1]-ot[dt]))),St=1+st[dt]+(st[dt+1]-st[dt])*Mt,mt=.5*(k+B),Ct=.5*(k-B)*St;return[-at,mt-Ct,mt+Ct,vt*St,Ft]}),$)}return{bulge:yt,section:ft,leg:ut,f:W,nx:R,ny:nt,nz:N,plane:et,mid:H,x0:A,step:g}}function Ee({bulge:g,section:A,leg:E}){A(0,0,1,0,[[-.958,1.246,1.312,.036],[-.944,1.183,1.39,.081],[-.912,1.101,1.48,.177],[-.82,1.088,1.541,.218],[-.69,1.051,1.585,.237],[-.573,1.075,1.595,.241],[-.481,1.037,1.583,.238],[-.36,1.026,1.55,.245],[-.18,.963,1.526,.294],[.012,.893,1.531,.316],[.19,.885,1.58,.31],[.329,.913,1.627,.275],[.45,.941,1.613,.25],[.58,.996,1.56,.212],[.688,1.073,1.484,.187],[.776,1.147,1.387,.121],[.809,1.22,1.3,.054],[.819,1.248,1.258,.025]],.035),g(-.683,.13,1.313,.3,.151,.22,19,.071),g(-.751,.137,1.221,.262,.127,.195,-72,.068),g(-.638,.112,1.431,.269,.142,.136,13,.07),g(-.549,.166,1.188,.293,.115,.187,58,.072),g(-.759,.182,1.182,.258,.084,.132,-58,.044),g(.481,.191,1.342,.303,.121,.135,-57,.06),g(.409,.201,1.244,.245,.104,.113,-83,.055),g(.6,.194,1.252,.204,.11,.14,-37,.058),g(.561,.217,1.139,.214,.091,.13,51,.042),g(.464,.213,1.155,.205,.087,.101,69,.055),g(.677,.168,1.207,.167,.103,.112,50,.05),g(.667,.081,1.122,.171,.104,.099,41,.063),g(.59,.053,1.074,.149,.076,.089,33,.044),g(.715,.057,1.243,.139,.1,.135,32,.07),A(.474,1.544,.8,.6,[[-.265,-.256,.027,.136],[-.126,-.338,.103,.184],[-.014,-.401,.14,.202],[.087,-.385,.145,.2],[.21,-.306,.15,.177],[.345,-.237,.151,.145],[.483,-.183,.139,.114],[.586,-.14,.123,.098],[.69,-.092,.093,.087],[.768,-.058,.052,.045],[.785,-.01,.01,.01]],.068),g(.736,.091,1.646,.329,.057,.085,52,.035),g(.732,.102,1.511,.285,.064,.097,65,.031),g(.655,.105,1.706,.343,.041,.07,40,.032),g(.669,.14,1.445,.243,.068,.103,63,.031),g(.816,.038,1.445,.295,.107,.077,67,.06),g(.796,0,1.377,.219,.132,.095,62,.07);let C=.66,R=Gt(1-C*C),N=(H,nt,et,W,j,yt,ft,ut,Tt=!1)=>g(1.01+C*H+R*nt,et,1.975-R*H+C*nt,W,j,yt,ft-48.7,ut,Tt);A(1.01,1.975,C,-R,[[-.109,-.019,-.006,.019],[-.093,-.076,.027,.062],[-.054,-.128,.06,.088],[0,-.174,.086,.102],[.058,-.215,.098,.119],[.12,-.249,.106,.135],[.166,-.25,.108,.137],[.224,-.233,.101,.123],[.276,-.198,.092,.1],[.344,-.162,.085,.085],[.425,-.136,.078,.079],[.479,-.112,.076,.081],[.541,-.103,.082,.093],[.591,-.113,.079,.093],[.63,-.101,.066,.086],[.658,-.084,.041,.056],[.671,-.051,.016,.024],[.673,-.02,-.013,.009]],.031),N(.159,-.128,.079,.136,.068,.121,7,.027),N(.194,-.144,.064,.11,.081,.115,4,.028),N(.231,-.039,.091,.114,.035,.036,7,.021),N(.151,-.239,.149,.099,.019,.041,16,.026,!0),g(1.076,.038,1.583,.111,.155,.087,-33,.065,!0),N(.134,.05,.087,.075,.043,.037,-14,.021),N(.103,.055,.095,.055,.023,.021,13,.022),N(.153,.04,.14,.043,.018,.031,12,.008,!0),N(.575,.006,.062,.074,.045,.054,31,.016),N(.598,-.08,0,.058,.076,.047,-13,.02),N(.636,.022,0,.039,.079,.04,-18,.01),N(.563,.043,.062,.064,.044,.042,14,.023),E([[1.37,-.877,-.485,.104,.139],[1.194,-.886,-.407,.145,.153],[1.043,-.82,-.351,.132,.156],[.976,-.788,-.354,.121,.157],[.897,-.764,-.4,.104,.157],[.842,-.762,-.483,.09,.156],[.754,-.777,-.57,.069,.154],[.689,-.798,-.625,.063,.151],[.635,-.815,-.668,.053,.15],[.602,-.834,-.683,.054,.15],[.566,-.818,-.692,.059,.149],[.524,-.803,-.709,.05,.148],[.46,-.802,-.72,.037,.147],[.299,-.776,-.71,.03,.147],[.238,-.777,-.701,.031,.147],[.188,-.791,-.69,.046,.147],[.152,-.77,-.683,.044,.147],[.119,-.753,-.666,.034,.147],[.087,-.742,-.64,.042,.147],[.061,-.727,-.649,.044,.147],[.048,-.7,-.67,.02,.147]],.035),g(-.57,.169,.941,.209,.084,.11,39,.041),g(-.66,.17,.851,.167,.061,.081,59,.032),g(-.62,.167,1.045,.19,.077,.119,26,.035),g(-.788,.148,.387,.129,.025,.021,99,.008),g(-.73,.158,.214,.046,.032,.033,89,.009)}function $e({bulge:g,leg:A}){A([[1.391,.495,.574,.034,.172],[1.354,.413,.675,.086,.195],[1.24,.38,.755,.11,.198],[1.15,.348,.735,.118,.186],[1.026,.37,.653,.105,.184],[.962,.395,.641,.087,.172],[.913,.422,.633,.077,.163],[.843,.464,.643,.066,.154],[.747,.512,.65,.055,.15],[.672,.55,.655,.041,.147],[.627,.55,.665,.048,.147],[.593,.541,.67,.052,.147],[.563,.546,.662,.047,.147],[.51,.561,.65,.035,.147],[.435,.569,.647,.03,.147],[.316,.572,.646,.028,.147],[.235,.569,.649,.032,.147],[.187,.553,.658,.044,.147],[.159,.557,.667,.042,.147],[.12,.589,.69,.035,.147],[.083,.613,.711,.044,.147],[.061,.623,.709,.049,.147],[.047,.655,.687,.025,.147]],.061),g(.551,.175,.914,.199,.061,.075,-65,.039),g(.598,.152,.818,.162,.057,.06,-76,.018),g(.575,.149,.365,.135,.023,.017,89,.008),g(.608,.156,.198,.039,.033,.03,74,.009),g(.502,.208,1.094,.187,.077,.093,66,.044),g(.62,.169,1.105,.182,.077,.099,62,.054),g(.462,.185,1.034,.123,.08,.073,63,.045),g(.586,.18,.385,.127,.008,.007,89,.005,!0)}function we({f:g,nx:A,ny:E,nz:C,plane:R,mid:N,step:H}){let nt=[];function et(W,j,yt){let ft=g[W]<0;if(g[W+j]<0===ft||g[W+yt]<0===ft||g[W+j+yt]<0!==ft)return;let ut=ft?W+j:W,Tt=ft?W+yt:W+j+yt,$=g[ut]<g[Tt]?ut:Tt;g[$]=-.08*H,nt.push($)}for(let W=0;W<A-1;W++)for(let j=0;j<C-1;j++){let yt=W*R+j*E+N;for(let ft=0;ft<N;ft++,yt++){let ut=g[yt]<0;g[yt+1]<0!==ut&&(et(yt,1,R),et(yt,1,E)),g[yt+R]<0!==ut&&et(yt,R,E)}}for(;nt.length;){let W=nt.pop();for(let j of[-1,1])for(let yt of[-1,1])(j>0||W%E>N)&&(et(W,j,yt*E),et(W,j,yt*R)),et(W,j*E,yt*R)}}var rn=Array.from({length:256},(g,A)=>{let E=[];for(let C=0;C<8;C++)for(let R of[1,2,4]){let N=C|R;C!==N&&(A>>C^A>>N)&1&&E.push(C,N)}return E});function G(g,A){let{f:E,nx:C,ny:R,nz:N,plane:H,mid:nt,x0:et,step:W}=g,j=new Int32Array(H*2),yt=new Float32Array(8),{xyz:ft,quads:ut}=A;function Tt($,ot,st,at,B){let k=4*A.nq++;ut[k]=$,ut[k+1]=B?at:ot,ut[k+2]=st,ut[k+3]=B?ot:at}for(let $=0;$<C-1;$++){let ot=($&1)*H,st=ot?H:-H;for(let at=0;at<N-1;at++){let B=$*H+at*R+nt,k=E[B],vt=E[B+H],Ft=E[B+R],dt=E[B+R+H];for(let Mt=0;Mt<nt;Mt++){let St=E[++B],mt=E[B+H],Ct=E[B+R],Bt=E[B+R+H],Yt=k<0|(vt<0)<<1|(St<0)<<2|(mt<0)<<3|(Ft<0)<<4|(dt<0)<<5|(Ct<0)<<6|(Bt<0)<<7;if(Yt!==0&&Yt!==255){yt[0]=k,yt[1]=vt,yt[2]=St,yt[3]=mt,yt[4]=Ft,yt[5]=dt,yt[6]=Ct,yt[7]=Bt;let jt=rn[Yt],xe=0,oe=0,Qt=0;for(let sn=0;sn<jt.length;sn+=2){let Ye=jt[sn],Ze=jt[sn+1],Je=yt[Ye],We=Je/(Je-yt[Ze]);xe+=Ye&1,oe+=Ye>>1&1,Qt+=Ye>>2,Ze-Ye===1?xe+=We:Ze-Ye===2?oe+=We:Qt+=We}let le=W*2/jt.length,Vt=A.nv++,ge=et+$*W+xe*le,te=Mt*W+oe*le,de=at*W+Qt*le;ft[Vt*3]=ge,ft[Vt*3+1]=te,ft[Vt*3+2]=de;let ye=ot+at*R+Mt;j[ye]=Vt,k<0!=vt<0&&(Mt>0?Tt(Vt,j[ye-1],j[ye-1-R],j[ye-R],k>=0):Tt(Vt,~Vt,~j[ye-R],j[ye-R],k>=0)),k<0!=St<0&&Tt(Vt,j[ye-R],j[ye-R-st],j[ye-st],k>=0),k<0!=Ft<0&&(Mt>0?Tt(Vt,j[ye-st],j[ye-1-st],j[ye-1],k>=0):Tt(Vt,j[ye-st],~j[ye-st],~Vt,k>=0))}k=St,vt=mt,Ft=Ct,dt=Bt}}}}function un({xyz:g,quads:A,nv:E,nq:C},R){if(E*3>g.length||C*4>A.length)throw new RangeError("Sculpt grid overflow");let N=new Float32Array(E*6),H=new Uint32Array(C*8),nt=0;for(let ut=0;ut<E;ut++){let Tt=ut*3,$=Tt+E*3;N[Tt]=N[$]=g[Tt],N[Tt+1]=g[Tt+1],N[$+1]=-g[Tt+1],N[Tt+2]=N[$+2]=g[Tt+2]}for(let ut=0;ut<C;ut++){let Tt=A[ut*4],$=A[ut*4+1],ot=A[ut*4+2],st=A[ut*4+3];H[nt++]=Tt,H[nt++]=$<0?E+~$:$,H[nt++]=ot<0?E+~ot:ot,H[nt++]=st<0?E+~st:st,$>=0&&ot>=0&&st>=0&&(H[nt++]=Tt+E,H[nt++]=st+E,H[nt++]=ot+E,H[nt++]=$+E)}let et=new Float32Array(N.length),W=new Float32Array(2*E);for(let ut=0;ut<nt;ut++)W[H[ut]]++;for(let ut=0;ut<W.length;ut++)W[ut]=1/W[ut];let j=R>.022?2:4;for(let ut=0;ut<j*2;ut++){et.fill(0);for(let $=0;$<nt;$++){let ot=H[$]*3,st=H[$&-4|$+1&3]*3;et[ot]+=N[st],et[ot+1]+=N[st+1],et[ot+2]+=N[st+2]}let Tt=ut%2?-.565:.53;for(let $=0,ot=0;$<et.length;$+=3,ot++){let st=W[ot];N[$]+=Tt*(st*et[$]-N[$]),N[$+1]+=Tt*(st*et[$+1]-N[$+1]),N[$+2]+=Tt*(st*et[$+2]-N[$+2])}}let yt=new Uint32Array(nt/2*3);function ft(ut,Tt){let $=3*ut,ot=3*Tt,st=N[$]-N[ot],at=N[$+1]-N[ot+1],B=N[$+2]-N[ot+2];return st*st+at*at+B*B}for(let ut=0,Tt=0;ut<nt;ut+=4){let $=H[ut],ot=H[ut+1],st=H[ut+2],at=H[ut+3];if(ft(ot,at)<ft($,st)){let B=$;$=ot,ot=st,st=at,at=B}yt[Tt++]=$,yt[Tt++]=ot,yt[Tt++]=st,yt[Tt++]=$,yt[Tt++]=st,yt[Tt++]=at}return{positions:N,indices:yt}}function Te(g){let A=pt(11.5/(g*g)),E={xyz:new Float32Array(A*3),quads:new Int32Array(A*4),nv:0,nq:0},C=fe(g,-1.055,1.555,2.135);return Ee(C),$e(C),we(C),G(C,E),un(E,g)}function Ce({positions:g,indices:A},E,C){let R=g.length/3,N=new Uint8Array(R),H=new Map,nt=Array.from(g),et=[];for(let ot=0;ot<R;ot++){let st=g[3*ot]-1.01,at=g[3*ot+2]-1.975;if(st<-.13||at<-.61)continue;let B=.66*st-.75127*at,k=.75127*st+.66*at;E===0?N[ot]=+(k>-.103&&st>-.05&&B>-.03):E===1?N[ot]=+(B>.453&&k>-.068||!C&&k>.049&&Math.abs(g[3*ot+1])<.064&&B>.073&&B<.485):N[ot]=+(B>.485&&k>-.044&&st>.24&&(Math.abs(k+.026)<.018||Math.abs(g[3*ot+1])>.047&&k>.027&&B<.633&&B>.497))}function W(ot,st){if(!(N[ot]&&N[st]))return-1;let at=tt(ot,st)*R+Et(ot,st);if(H.has(at))return H.get(at);let B=nt.length/3;H.set(at,B);for(let k=0;k<3;k++)nt.push(.5*(g[ot*3+k]+g[st*3+k]));return B}function j(ot,st,at,B){et.push(ot,B,at,B,st,at)}function yt(ot,st,at,B,k){et.push(B,st,k,ot,B,at,at,B,k)}for(let ot=0;ot<A.length;ot+=3){let st=A[ot],at=A[ot+1],B=A[ot+2],k=W(st,at),vt=W(at,B),Ft=W(B,st);k>=0&&vt>=0&&Ft>=0?et.push(st,k,Ft,k,at,vt,Ft,vt,B,k,vt,Ft):k>=0&&vt>=0?yt(st,at,B,k,vt):vt>=0&&Ft>=0?yt(at,B,st,vt,Ft):Ft>=0&&k>=0?yt(B,st,at,Ft,k):k>=0?j(st,at,B,k):vt>=0?j(at,B,st,vt):Ft>=0?j(B,st,at,Ft):et.push(st,at,B)}let ft=Float32Array.from(nt),ut=Uint32Array.from(et),Tt=new Float32Array(ft.length),$=new Uint8Array(ft.length/3);for(let ot=0;ot<ut.length;ot++){let st=ut[ot],at=ut[ot%3===2?ot-2:ot+1];if(!(st<R&&!N[st])){$[st]++;for(let B=0;B<3;B++)Tt[3*st+B]+=ft[3*at+B]-ft[3*st+B]}}for(let ot=0;ot<$.length;ot++)if($[ot]){let st=(ot<R?.3:.51)/$[ot];for(let at=0;at<3;at++)ft[3*ot+at]+=st*Tt[3*ot+at]}return{positions:ft,indices:ut}}function ue(g=.015){if(!Number.isFinite(g)||g<.007||g>.037)throw new RangeError("Horse step must be 0.007\u20130.037 m");let A=g>.022,E=Te(g);for(let C=0;C<(A?2:3);C++)E=Ce(E,C,A);return E}var{sin:Ue,cos:ae,PI:I,abs:S,min:rt,max:_t,sqrt:Rt,exp:bt}=Math,ne=I*2,Ot=g=>_t(0,rt(1,g)),Ut=g=>(g=Ot(g),g*g*(3-2*g)),_e=(g,A)=>[g[0]*A,g[1]*A,g[2]*A],Pt=(g,A,E)=>[g[0]+E*(A[0]-g[0]),g[1]+E*(A[1]-g[1]),g[2]+E*(A[2]-g[2])],qt=([g,A,E])=>{let C=1/Rt(g*g+A*A+E*E||1);return[g*C,A*C,E*C]},ce=([g,A,E],[C,R,N])=>[A*N-E*R,E*C-g*N,g*R-A*C],pe=(g,A)=>[g[0]-A[0],g[1]-A[1],g[2]-A[2]],$t=(g,A)=>[g[0]+A[0],g[1]+A[1],g[2]+A[2]];function Ie(g){let A=g>>>0;return(E,C)=>{A=A+2654435769|0;let R=Math.imul(A^A>>>16,569420461);return R=Math.imul(R^R>>>15,1935289751),E+(C-E)*((R^R>>>15)>>>0)/4294967296}}function ve(g,A,E){let C=1;for(;C<A.length-1&&g>A[C];)C++;let R=Ot((g-A[C-1])/(A[C]-A[C-1]));return E[C-1]+(E[C]-E[C-1])*R}var ze=new Map;function V(g){return ze.has(g)||ze.set(g,Array.from({length:g},(A,E)=>[ae(ne*E/g),Ue(ne*E/g)])),ze.get(g)}function kt(g,A,E,C,R,N=1,H=0){g.positions.push(A,E,C),g.colors.push(gt(R[0]*N),gt(R[1]*N),gt(R[2]*N)),g.boneAt&&g.boneAt.push(H)}function gt(g){return rt(255,_t(0,Math.round(g)))}function At(g,A,E,C,R=!1,N=!1){let H=g.indices;for(let nt=0;nt<C-1;nt++)for(let et=0;et<E-(N?1:0);et++){let W=A+nt*E+et,j=et===E-1?W-et:W+1;R?H.push(W,j+E,j,W,W+E,j+E):H.push(W,j,j+E,W,j+E,W+E)}}function O(g,A,E,C,R,N,H,nt=1){let et=A.length,W=g.positions.length/3,j=N,yt=R?V(R):[[-1,0],[0,.24],[1,0]];for(let ft=0;ft<et;ft++){let ut=qt(pe(A[rt(et-1,ft+1)],A[_t(0,ft-1)])),[Tt,$,ot]=A[ft],st=E[ft],at=ft/(et-1);if(!j){let[Mt,St,mt]=ut.map(S);j=Mt<rt(St,mt)?[1,0,0]:St<mt?[0,1,0]:[0,0,1]}let B=qt(ce(ut,j)),k=qt(ce(B,ut));j=k;let vt=R?k:B,Ft=R?B:_e(k,-1),dt=0;for(let[Mt,St]of yt){let mt=Mt*st,Ct=St*st*nt,Bt=H?.8+.28*Ut(at*3.2)+.08*at+.07*St:1;kt(g,Tt+mt*vt[0]+Ct*Ft[0],$+mt*vt[1]+Ct*Ft[1],ot+mt*vt[2]+Ct*Ft[2],C,Bt,H?H[ft]:0),R||g.uv.push(.005+.495*dt++,.004+.991*at)}}At(g,W,R||3,et,!1,!R)}var wt=g=>bt(-g*g);function Lt(g,A,E,C,R,N){let H=(N.earLength??100)/100,nt=((N.earTilt??50)-50)/50,et=.24-.29*nt,W=.33-.19*nt,j=ae(W),yt=Ue(W),ft=N.field31?22:E?14:36,ut=N.field31?15:E?10:24,Tt=g.positions.length/3,$=Pt(_e(C,.74),[58,42,33],.13),ot=Pt(_e(C,.76),[157,113,85],.34),st=Pt(_e(C,.6),[132,85,60],.67),at=Pt(_e(C,.3),[40,29,22],.63);function B(k,vt,Ft){let dt=ve(k,[0,.12,.22,.36,.47,.65,.76,.89,.96,1],[.016,.025,.033,.038,.039,.033,.025,.014,.006,4e-4])*(.72+.28*H),Mt=Ut((k-.07)/.29)*Ut((1.05-k)/.27),St=dt*(vt*(.79+.04*Ue(I*k))-1.26*Mt*Ut((vt-.24)/.71)),mt=dt*Ft,Ct=k*(.184*H+.019),Bt=.028*k*k-.028*k**4;return[.974+Ct*(.245+.12*nt)+.011*Ue(3*k)+St*j-mt*yt,A*(.061+Ct*et+Bt+mt*j+St*yt),1.993+Ct*(.973-.5*et**2)-St*.23-mt*et]}for(let k=0;k<ut;k++){let vt=k/(ut-1);for(let[Ft,dt]of V(ft)){let[Mt,St,mt]=B(vt,Ft,dt),Ct=Pt($,at,Ut((vt-.47)/.47));Ct=Pt(Ct,st,Ut((Ft-.02)/.62)*Ut((vt-.07)/.19)),Ct=Pt(Ct,ot,wt((Ft-.32)/.18)*Ut((vt-.12)/.25)*Ut((1-vt)/.24)*.91),Ct=Pt(Ct,[35,22,18],Ut((Ft-.57)/.4)*Ut((vt-.04)/.21)*(.96-.62*vt));let Bt=(.78+.22*Ut(vt/.25))*(.94+.05*ae(9*dt+2*vt)+R(-.025,.025));kt(g,Mt,St,mt,Ct,Bt)}}if(At(g,Tt,ft,ut,A<0),!E)for(let k=0;k<88;k++){let vt=R(.18,.91),Ft=k%2?1:-1,dt=R(.38,.83),Mt=Ft*Rt(1-dt*dt),St=R(.003,.013)*Ue(I*vt),mt=B(vt,dt,Mt),Ct=$t(mt,[.0035,A*(-.25*Ft+.14)*St,St*.63]),Bt=$t(mt,[.005,A*(-.59*Ft+.14)*St,St]),Yt=Pt(st,[165,137,107],R(.015,.2));O(g,[mt,Ct,Bt],[25e-5,15e-5,35e-6],Yt,3,[0,0,1])}}var he=[[93,54,29],[136,83,43],[113,112,75],[109,157,186]];function Ne(g,A,E,C,R,N={}){let H=Ie(R+A*1023),nt=g("Velvet","poll"),et=g("Iris","poll"),W=g("Light","poll");Lt(g("Velvet",A>0?"earL":"earR"),A,E,C,H,N);let j=(N.eyeSize??100)/100,yt=he[N.iris]||he[0],ft=N.field31?34:E?24:64,ut=N.field31?13:E?8:25,Tt=R%311*.212;function $(dt,Mt){return[28.8*dt,(Mt>=0?14.6:12.1)*Mt*(.7+.3*S(Mt))*(1-.1*dt)-1.35*dt*dt*dt]}function ot(dt,Mt,St){let mt=j*dt,Ct=Mt*j,Bt=E?123.2-.011*mt+.003*mt*mt-.016*_t(0,mt)**2-4.6*Ut((mt+13)/23)-.017*_t(0,Ct+.46*mt-9)**2-.0015*Ct*Ct-.055*Ct:123.5-.044*mt-.00115*mt*mt-.017*_t(0,mt-10)**2+.065*Ct-.002*Ct*Ct-(3.6+_t(0,Ct)*.19)*Ut((mt-15)/22);return[1.143+mt*.001,A*(Bt+St*j)*.001,1.889+.001*(Ct-.136*mt)]}function st(dt,Mt){return 10.9-.0092*dt*dt-.028*Mt*Mt}let at=et.positions.length/3;for(let dt=0;dt<ut;dt++){let Mt=2e-4+.9998*dt/(ut-1);for(let[St,mt]of V(ft)){let[Ct,Bt]=$(St,mt),Yt=Mt*Ct,jt=Mt*Bt,xe=Yt-3.18,oe=jt-.16*Yt,Qt=Math.atan2(oe,xe),le=Math.hypot(xe*.93,oe),Vt=.89+.105*Ue(52*Qt+Tt+.15*le)+.085*ae(33*Qt-.27*le)+.05*Ue(80*Qt+le*.2),ge=1-Ut((le-15.8)/5.2),te=.68+.35*wt((le-11.8)/4.8),de=_e(yt,Vt*te*(.52+.41*Ut((-jt+6)/13))),ye=Pt([29,19,16],de,ge),sn=(S(xe/14.3)**2.45+S((oe+.09*xe)/6.35)**2.45)**(1/2.45);ye=Pt([6,6,7],ye,Ut((sn-.9)/.21)),ye=Pt(ye,[112,132,149],.2*wt((oe-4+.015*xe*xe)/3.8)*wt((xe+2)/17)),ye=_e(ye,1-(.49+.31*mt)*Ut((Mt-.68)/.35)),kt(et,...ot(Yt,jt,st(Yt,jt)),ye)}}At(et,at,ft,ut,A<0);let B=Pt(_e(C,.6),[52,35,27],.21),k=Pt(_e(C,.24),[31,24,23],.74),vt=E?[0,2,4,6]:[0,1,2,3,4,5,6],Ft=nt.positions.length/3;for(let dt of vt)for(let[Mt,St]of V(ft)){let[mt,Ct]=$(Mt,St),Bt=st(mt,Ct),Yt=St>0,jt=[0,.68,1.55,3.2,4.8,6.4,12.5][dt],xe=[Bt-.12,Bt+.63,Bt+1.22,Bt-.94,Bt-3.43,Bt-3.15,-9][dt],oe=[[20,12,12],[42,29,24],k,[27,16,15],_e(B,.6),_e(B,.77),_e(C,.68)][dt],Qt=jt*(Yt?1:.8),le=Pt(oe,_e(C,.57),Ut((dt-2)/3)*Ut((Mt-.38)/.5));kt(nt,...ot(mt+jt*Mt*(.68-.24*Mt),Ct+Qt*St,xe),le,.91+.15*S(St))}if(At(nt,Ft,ft,vt.length,A<0),!E)for(let dt=0;dt<43;dt++){let Mt=H(.25,2.97),St=ae(Mt),mt=Ue(Mt),[Ct,Bt]=$(St,mt),Yt=ot(Ct+.8*St,Bt+.8*mt,st(Ct,Bt)+1),jt=H(.005,.011)*(.43+.62*mt),xe=H(-.65,-.24)+.24*St;O(nt,[Yt,$t(Yt,[xe*jt*.42,A*jt*.68,-jt*.04]),$t(Yt,[xe*jt,A*jt,jt*.31])],[59e-5,38e-5,33e-6],[19,15,13],3,[1,0,0])}for(let[dt,Mt,St,mt]of[[-4.3,3.9,3.25,1.77],[1.87,4.6,1.06,.97]]){let Ct=E?7:14,Bt=W.positions.length/3;for(let Yt of[.001,1])for(let[jt,xe]of V(Ct)){let oe=dt+jt*St*Yt,Qt=Mt+(xe*mt+.32*jt)*Yt;kt(W,...ot(oe,Qt,st(oe,Qt)+.53),[223,225,228])}At(W,Bt,Ct,2,A<0)}}var{sin:Zt,cos:Qe,PI:on,abs:vn,min:fn,max:qe,sqrt:An,exp:Si}=Math,Tn=on*2,Nn=g=>qe(0,fn(1,g)),Cn=g=>(g=Nn(g),g*g*(3-2*g)),dn=(g,A)=>[g[0]*A,g[1]*A,g[2]*A],kn=([g,A,E])=>{let C=1/An(g*g+A*A+E*E||1);return[g*C,A*C,E*C]},Fi=([g,A,E],[C,R,N])=>[A*N-E*R,E*C-g*N,g*R-A*C],co=(g,A)=>[g[0]-A[0],g[1]-A[1],g[2]-A[2]],ho=(g,A)=>[g[0]+A[0],g[1]+A[1],g[2]+A[2]];function Lr(g){let A=g>>>0;return(E,C)=>{A=A+2654435769|0;let R=Math.imul(A^A>>>16,569420461);return R=Math.imul(R^R>>>15,1935289751),E+(C-E)*((R^R>>>15)>>>0)/4294967296}}function T(g,A,E){let C=1;for(;C<A.length-1&&g>A[C];)C++;let R=Nn((g-A[C-1])/(A[C]-A[C-1]));return E[C-1]+(E[C]-E[C-1])*R}function q(){let g=new Uint8Array(524288),A=Lr(502);for(let E=0;E<g.length;E+=4)g[E]=g[E+1]=g[E+2]=255;for(let E=0;E<77;E++){let C=A(-.95,.95),R=A(.83,1.15)-vn(C)*.12,N=A(0,Tn),H=A(0,Tn),nt=A(.009,.031),et=Math.round(A(216,255));for(let W=0;W<512;W++){let j=W/511;if(j>=R)break;let yt=127.5*(1+C+.045*Zt(9*j+N)+.07*j*Zt(5*j+H)),ft=127.5*nt*Nn((R-j)*5);for(let ut=qe(3,Math.floor(yt-ft));ut<=fn(252,Math.ceil(yt+ft));ut++){let Tt=Math.round(255*Nn(ft-vn(ut-yt)+.44)),$=4*(ut+256*W);g[$+3]>=Tt||(g[$]=g[$+1]=g[$+2]=et,g[$+3]=Tt)}}}return{data:g,width:256,height:512}}var lt=new Map;function ct(g){return lt.has(g)||lt.set(g,Array.from({length:g},(A,E)=>[Qe(Tn*E/g),Zt(Tn*E/g)])),lt.get(g)}function Z(){let g=new Map;function A(E,C){let R=E+"-"+C;if(!g.has(R)){let N={material:E,tag:C,positions:[],colors:[],indices:[]};E==="Cards"&&(N.uv=[]),(C==="tail"||C==="mane")&&(N.boneAt=[]),(E==="Mane"||E==="Cards")&&(N.hair27=[]),g.set(R,N)}return g.get(R)}return{part:A,groups:g}}function Nt(g,A,E,C,R,N=1,H=0,nt=0,et=0){g.hair27&&g.hair27.push(nt,et),g.positions.push(A,E,C),g.colors.push(Xt(R[0]*N),Xt(R[1]*N),Xt(R[2]*N)),g.boneAt&&g.boneAt.push(H)}function Xt(g){return fn(255,qe(0,Math.round(g)))}function ie(g,A,E,C,R=!1,N=!1){let H=g.indices;for(let nt=0;nt<C-1;nt++)for(let et=0;et<E-(N?1:0);et++){let W=A+nt*E+et,j=et===E-1?W-et:W+1;R?H.push(W,j+E,j,W,W+E,j+E):H.push(W,j,j+E,W,j+E,W+E)}}function se(g,A,E,C,R,N){let H=g.positions.length/3;Nt(g,C[0],C[1],C[2],R);for(let nt=0;nt<E;nt++)g.indices.push(A+nt,A+(nt+(N?1:E-1))%E,H)}function me(g,A,E,C,R,N,H,nt=1,et=0,W=0){let j=A.length,yt=g.positions.length/3,ft=N,ut=R?ct(R):[[-1,0],[0,.24],[1,0]];for(let Tt=0;Tt<j;Tt++){let $=kn(co(A[fn(j-1,Tt+1)],A[qe(0,Tt-1)])),[ot,st,at]=A[Tt],B=E[Tt],k=Tt/(j-1);if(!ft){let[mt,Ct,Bt]=$.map(vn);ft=mt<fn(Ct,Bt)?[1,0,0]:Ct<Bt?[0,1,0]:[0,0,1]}let vt=kn(Fi($,ft)),Ft=kn(Fi(vt,$));ft=Ft;let dt=R?Ft:vt,Mt=R?vt:dn(Ft,-1),St=0;for(let[mt,Ct]of ut){let Bt=mt*B,Yt=Ct*B*nt,jt=H?.8+.28*Cn(k*3.2)+.08*k+.07*Ct:1;Nt(g,ot+Bt*dt[0]+Yt*Mt[0],st+Bt*dt[1]+Yt*Mt[1],at+Bt*dt[2]+Yt*Mt[2],C,jt,H?H[Tt]:0,et,W*Cn((k-.11)/.83)),R||g.uv.push(.005+.495*St++,.004+.991*k)}}ie(g,yt,R||3,j,!1,!R)}function be(g,A,E){let C=[[0,.059,.052,0,60],[.003,.062,.055,0,82],[.008,.062,.055,0,77],[.01,.061,.054,0,58]],R=[[.007,.059,.053,0,46],[.012,.064,.057,-.001,55],[.024,.063,.055,-.005,49],[.057,.057,.051,-.021,69],[.072,.053,.048,-.03,58],[.078,.05,.046,-.031,36],[.082,.052,.046,-.032,30],[.09,.043,.039,-.034,29]];for(let N of["FL","FR","HL","HR"]){let[H,nt]=A[N+"_hoof"];for(let et of["Shoe","Horn"]){let W=N+"_coronet",j=g(et,W),yt=E?12:32,ft=et==="Shoe"?C:E?[R[0],R[1],R[3],R[4],R[6],R[7]]:R,ut=j.positions.length/3;for(let[Tt,$,ot,st,at]of ft){let B=0;for(let[k,vt]of ct(yt)){let Ft=Tn*B++/yt;Nt(j,H+st+$*k,nt+ot*vt*(1-.1*k),Tt,[1.17,1.025,.873],at*(1+.055*Zt(14*Ft)+.044*Qe(11*Ft)))}}ie(j,ut,yt,ft.length);for(let Tt of[0,ft.length-1])se(j,ut+yt*Tt,yt,[H+ft[Tt][3],nt,ft[Tt][0]],[53,45,38],Tt>0)}}}function re(g,A,E,C){if(E)return;let R=Lr(C+A*1023),N=g("Velvet","poll");for(let H=0;H<17;H++){let nt=R(.566,.63),et=R(.025,.063),W=-.085-.024*(1-et/.063),j=[1.01+.66*nt+.7513*W,A*et,1.975-.7513*nt+.66*W];me(N,[j,ho(j,[-.008,A*.022,-.026]),ho(j,[R(-.016,.018),A*R(.028,.042),R(-.053,-.034)])],[63e-5,35e-5,3e-5],[63,47,37],3)}}function Be(g){let A=Array.from({length:8},(C,R)=>g["tail"+R]),E=A.map((C,R)=>dn(co(A[fn(R+1,7)],A[qe(0,R-1)]),R===0||R===7?1:.5));return C=>{let R=fn(6,Math.floor(C)),N=C-R,H=A[R],nt=A[R+1],et=E[R],W=E[R+1],j=3*(nt[0]-H[0])-2*et[0]-W[0],yt=3*(nt[2]-H[2])-2*et[2]-W[2],ft=2*(H[0]-nt[0])+et[0]+W[0],ut=2*(H[2]-nt[2])+et[2]+W[2],Tt=H[0]+N*(et[0]+N*(j+N*ft)),$=H[2]+N*(et[2]+N*(yt+N*ut)),ot=et[0]+N*(2*j+3*N*ft),st=et[2]+N*(2*yt+3*N*ut),at=1/An(ot*ot+st*st);return[Tt,H[1]+N*(nt[1]-H[1]),$,-st*at,ot*at]}}var Ke=[1.651,1.666,1.691,1.722,1.75,1.782,1.813,1.845,1.875,1.9,1.925,1.95,1.971,1.991,2.018,2.048,2.06];function nn(g,A,E,C,R,N,H,nt,et=!1){let W=Be(A),j=Array.from({length:6},(B,k)=>A["crest"+k][0]),yt=B=>Lr(C^Math.imul(B+31,2246822507)),ft=(B,k)=>g(k?"Cards":"Mane",B),ut=dn(R,.96);for(let B=0;B<218;B++){if(et){if(!(B<12||B>=16&&B<67&&B%2===0||B>=67&&B%4===0))continue}else if(E&&!(B<8||B>=16&&B<67&&B%3===0||B>=67&&B%7===0))continue;let k=yt(B),vt=B<9,Ft=B>=16&&B<67,dt=E?11:vt?17:21,Mt=Ft?0:B<16?E?4:5:3,St=fn(1.17,(vt?k(.77,.932):k(.731,1.063))*H),mt=B*2.399963,Ct=k(0,Tn),Bt=vt?k(.012,.046):k(.04,.098),Yt=B>105&&B<135?k(.015,.083):B>=135?k(.016,.065):0,jt=k(-.6,1.5),xe=dn(ut,k(.76,1.52)),oe=(vt?k(.023,.036):B<16?k(.012,.024):Ft?k(.016,.041):k(76e-5,.0022))*(et?1.1:E?1.24:1),Qt=[],le=[],Vt=[];for(let ge=0;ge<=dt;ge++){let te=ge/dt,de=te*(1+(St-1)*Cn(te/.8)),ye=7*de,[sn,Ye,Ze,Je,We]=W(ye),mn=mt+.38*Zt(8.1*de+Ct)+.23*de*Zt(16*de+Ct*1.86),an=Bt*(.31+.6*Zt(on*.9*te)+.23*te)+.016*te*Zt(10*de+Ct);an+=Yt*(B<135?te*te:Zt(2.4*te)*te)+.011*te*Zt(21*de+Ct);let gn=an*Qe(mn);Qt.push([sn+Je*gn-.043*te*te*te*jt+.049*(1-Cn(te/.123)),Ye+an*Zt(mn)+.019*Zt(14*de+Ct)*te,Ze+We*gn]),le.push(oe*T(te,[0,.2,.54,.78,1],[.73,1.08,.94,.55,.008])),Vt.push(fn(7,ye))}me(ft("tail",Ft),Qt,le,xe,Mt,Ft?[Qe(mt),Zt(mt),0]:[0,1,0],Vt,Ft?1:.75,1+B%2,vt?.17:B<16?.36:k(.32,1))}let Tt=B=>{let k=(B-.34)/.04,vt=Math.floor(k),Ft=k-vt;return Ke[vt]*(1-Ft)+Ke[vt+1]*Ft};function $(B,k,vt,Ft,dt,Mt=1,St=0){let mt=Cn((B-.392)/.116)*Cn((.962-B)/.102),Ct=k*1.93,Bt=.031+.02*mt,Yt=.012*Qe(Ct)-(.1+.019*mt)*k+1.8*St*(1-k)-.01*Zt(5*k+39*B)*k+Ft*Zt(2.2*k),jt=B-(.143+.046*N)*k**1.13-.009*Zt(6*k+40*B)*k,xe=Tt(B)-.026+St*(1-k)+Bt*Zt(3.42*k)-dt*k**2.1+.004*Zt(B*109+5*k)*Zt(3.14*k)+vt*Zt(3.14*k)-.038*(1-mt);return[jt,Mt*Yt,xe]}let ot=B=>T(B,j,[0,1,2,3,4,5]),st=et?137:E?88:218,at=et?12:E?11:16;for(let B=0;B<st;B++){let k=yt(810+B),vt=.411+.53*((.61803399*B+.43)%1),Ft=k(.003,.0085),dt=dn(ut,k(.89,1.66)),Mt=ft("mane",!0),St=Mt.positions.length/3,mt=k(.002,.024),Ct=k(-.04,.017),Bt=k(.099,.188)*N,Yt=B%5<2?-1:1,jt=k(.53,1),xe=k(.73,1.03),oe=k(-.017,.003);for(let Qt=0;Qt<=at;Qt++){let le=Qt/at,Vt=1-.96*le*le;for(let ge=-1;ge<2;ge++){let te=vt+ge*Ft*Vt;Nt(Mt,...$(te,le*xe,mt-.001*ge*ge,Ct,Bt,Yt,oe),dt,.68+.4*Zt(2.5*le),ot(te),B%2,jt*Cn((le-.11)/.83)),Mt.uv.push(.5+.49*ge,.004+.991*le)}}ie(Mt,St,3,at+1,!1,!0)}for(let B=0;B<(et?76:E?41:162);B++){let k=yt(1120+B),vt=k(.405,.95),Ft=k(.009,.029),dt=k(-.034,.034),Mt=k(.092,.189)*N,St=[],mt=[],Ct=[],Bt=k(.63,1.07),Yt=k(-.018,.006);for(let jt=0;jt<=at;jt++)St.push($(vt,jt/at*Bt,Ft,dt,Mt,B%5<2?-1:1,Yt)),mt.push(82e-5*(1-.98*(jt/at)**2)),Ct.push(ot(vt));me(ft("mane",!1),St,mt,dn(ut,k(.89,1.82)),3,[1,0,0],Ct,1,B%2,k(.71,1))}for(let B=0;B<(et?39:E?22:93);B++){let k=yt(1550+B),vt=k(.435,.936),Ft=B%2?-1:1,dt=k(.049,.086),Mt=k(.059,.126),St=k(.03,.066),mt=k(.044,.083),Ct=[],Bt=[],Yt=[],jt=k(47e-5,.00125),xe=E?5:8;for(let oe=0;oe<=xe;oe++){let Qt=oe/xe;Ct.push([vt-Mt*Qt**1.4,Ft*(.009+dt*Qt),Tt(vt)-.036+St*Zt(2.78*Qt)-mt*Qt*Qt]),Bt.push(ot(vt)),Yt.push(jt*(1.02-Qt*Qt))}me(ft("mane",!1),Ct,Yt,dn(ut,k(.78,1.52)),3,[1,0,0],Bt,1,B%2,k(.16,.41))}for(let B=0;B<92;B++){if(E&&!(B<6||B%4===0))continue;let k=yt(600+B),vt=B>=8&&B<48,Ft=B<8?4:vt?0:3,dt=E?7:13,Mt=k(0,Tn),St=k(-.047,.044),mt=nt===1?-.069:nt===2?.069:nt===3?St<0?-.087:.087:nt===4?-.031:-.014,Ct=([.074,.159,.159,.161,.264][nt]||.132)*k(.7,1.18)*(.76+.24*N),Bt=k(.006,.015),Yt=k(.005,.021),jt=(B<8?.0042:vt?k(.005,.013):k(5e-4,.00155))*(E?1.31:1),xe=[],oe=[];for(let Qt=0;Qt<=dt;Qt++){let le=Qt/dt,Vt=-.061+(Ct+.061)*le,ge=St*(1-.31*le)+mt*Cn(le)*(.87+.2*Zt(Mt))+Bt*Zt(6*le+Mt)*Zt(2.7*le),te=T(Vt,[-.061,-.018,.032,.094,.154,.212,.35],[.015,.076,.094,.106,.109,.104,.086])*An(qe(.08,1-(ge/.141)**2))+.006*Cn(le*5)+Yt*Zt(on*le)**.8+.004*Zt(le*9+Mt)*le;xe.push([1.01+.66*Vt+.75127*te,ge,1.975-.75127*Vt+.66*te]),oe.push(jt*(.015+qe(0,1-le**1.5)**.82))}me(ft("poll",vt),xe,oe,dn(ut,k(.6,1.19)),Ft,vt?[.751,0,.66]:[0,1,0],null,.78,St<0?0:1,k(.63,1))}}function Fn(g,A={}){let{part:E,groups:C}=Z(),{seed:R=7118,low:N=!1,hair:H=[35,24,21],coat:nt=[140,68,42],mane:et=1,tail:W=1}=A;be(E,g,N);for(let j of[-1,1])Ne(E,j,N,nt,R,A),re(E,j,N,R);return nn(E,g,N,R,H,qe(.75,fn(1.35,et)),qe(.85,fn(1.15,W)),A.bang||0,A.field31),[...C.values()]}var{PI:ke,sin:Jt,cos:Pe,atan2:Ge,max:Qn,min:Qi,abs:Xn,sqrt:Xs,hypot:tn,floor:ri}=Math,ds=2*ke,qn=ke/180,bi=g=>Qn(0,Qi(1,g)),hi=g=>(g=bi(g),g*g*(3-2*g)),qs=(g,A)=>[g[0]+A[0],g[1]+A[1],g[2]+A[2]],Dr=(g,A)=>[g[0]-A[0],g[1]-A[1],g[2]-A[2]],vh=(g,A)=>[g[0]*A[0]+g[1]*A[1]+g[2]*A[2],g[3]*A[0]+g[4]*A[1]+g[5]*A[2],g[6]*A[0]+g[7]*A[1]+g[8]*A[2]];function md(g,A){let E=new Array(9);for(let C=0;C<9;C+=3)for(let R=0;R<3;R++)E[C+R]=g[C]*A[R]+g[C+1]*A[R+3]+g[C+2]*A[R+6];return E}var gd=g=>[Pe(g),0,Jt(g),0,1,0,-Jt(g),0,Pe(g)],_d=g=>[Pe(g),-Jt(g),0,Jt(g),Pe(g),0,0,0,1];function yh(g,A){let E=g[1]*A[2]-g[2]*A[1],C=g[2]*A[0]-g[0]*A[2],R=g[0]*A[1]-g[1]*A[0],N=tn(...g)*tn(...A)+g[0]*A[0]+g[1]*A[1]+g[2]*A[2],H=2/(E*E+C*C+R*R+N*N);return[1-H*(C*C+R*R),H*(E*C-R*N),H*(E*R+C*N),H*(E*C+R*N),1-H*(E*E+R*R),H*(C*R-E*N),H*(E*R-C*N),H*(C*R+E*N),1-H*(E*E+C*C)]}var Mh={Walk:[1.08,1.55],Trot:[.72,3.5],Canter:[.61,6.4],Gallop:[.438,15]},Mv=Object.keys(Mh),xd=["FL","FR","HL","HR"],ps={pelvis:[-.56,1.34],spine:[-.04,1.31],withers:[.36,1.52],neck:[.72,1.74],poll:[1.01,1.975],muzzle:[1.397,1.525]},vd={shoulder:[.68,1.22],elbow:[.44,.962],knee:[.615,.582],fetlock:[.612,.182],coronet:[.664,.082],hoof:[.695,0]},yd={hip:[-.602,1.335],stifle:[-.377,.922],hock:[-.762,.553],fetlock:[-.738,.18],coronet:[-.683,.08],hoof:[-.651,0]},pn={},ms={},Fa={};function Oa(g){for(let A=1;A<g.length;A++)ms[g[A]]=g[A-1],Fa[g[A-1]]=g[A]}for(let[g,[A,E]]of Object.entries(ps))pn[g]=[A,0,E];Oa(Object.keys(ps));for(let g of xd){let A=g[0]==="F",E=A?vd:yd,C=Object.keys(E).map(R=>g+"_"+R);for(let[R,[N,H]]of Object.entries(E))pn[g+"_"+R]=[N,g[1]==="L"?.147:-.147,H];Oa(C),ms[C[0]]=A?"withers":"pelvis"}var Sv=Object.keys(pn),Ba=[[-.897,1.461],[-1.039,1.404],[-1.103,1.258],[-1.126,1.067],[-1.132,.874],[-1.139,.686],[-1.158,.511],[-1.206,.353]];Ba.forEach(([g,A],E)=>pn["tail"+E]=[g,0,A]),Oa(Ba.map((g,A)=>"tail"+A)),ms.tail0="pelvis";var za=[1.651,1.666,1.691,1.722,1.75,1.782,1.813,1.845,1.875,1.9,1.925,1.95,1.971,1.991,2.018,2.048,2.06],Sh=[.391,.511,.641,.761,.868,.95];Sh.forEach((g,A)=>{let E=(g-.34)/.04,C=ri(E);pn["crest"+A]=[g,0,za[C]+(E-C)*(za[C+1]-za[C])-.02],ms["crest"+A]=A<3?"withers":"neck"}),pn.earL=[.991,.069,2.016],pn.earR=[.991,-.069,2.016],ms.earL=ms.earR="poll",b(pn,ms);var bv=Object.keys(pn);function Ur(g,A=null,E=null){let C=A==null,R=g.length-(C?1:0),N=g[0].length-1,H=g.map(at=>at[0]),nt=H.slice(1).map((at,B)=>at-H[B]),et=g.map(at=>at.slice(1)),W=R-1,j=new Float64Array(R),yt=new Float64Array(R),ft=new Float64Array(R),ut=C?nt[W]:0;for(let at=0;at<R;at++){let B=2*((at?nt[at-1]:ut)+(nt[at]||0));(!at||at===W)&&(B-=ut),yt[at]=at?nt[at-1]*j[at-1]:0,j[at]=1/(B-(at?yt[at]*nt[at-1]:0))}function Tt(at){for(let B=1;B<R;B++)at[B]-=yt[B]*at[B-1];at[W]*=j[W];for(let B=W-1;B>=0;B--)at[B]=(at[B]-nt[B]*at[B+1])*j[B]}C&&(ft[0]=1,ft[W]=1,Tt(ft));let $=ut/(1+ut*(ft[0]+ft[W])),ot=Array.from({length:R},()=>new Float64Array(N)),st=new Float64Array(R);for(let at=0;at<N;at++){let B=C?(et[0][at]-et[W][at])/nt[W]:A[at];for(let vt=0;vt<R;vt++){let Ft=vt===W&&!C?E[at]:(et[vt+1][at]-et[vt][at])/nt[vt];st[vt]=Ft-B,B=Ft}Tt(st);let k=$*(st[0]+st[W]);for(let vt=0;vt<R;vt++)ot[vt][at]=st[vt]-k*ft[vt]}return C&&ot.push(ot[0]),function(at){let B=0,k=H.length-1;for(;k-B>1;){let Yt=B+k>>1;H[Yt]<=at?B=Yt:k=Yt}let vt=B,Ft=B+1,dt=nt[vt],Mt=(at-H[vt])/dt,St=1-Mt,mt=(St*St-1)*St*dt*dt,Ct=(Mt*Mt-1)*Mt*dt*dt,Bt=new Array(N);for(let Yt=0;Yt<N;Yt++)Bt[Yt]=et[vt][Yt]*St+et[Ft][Yt]*Mt+ot[vt][Yt]*mt+ot[Ft][Yt]*Ct;return Bt}}var wv=Ur([[0,-28,37,33,27,0],[.28,-34,24,15,41,0],[.55,-44,13,-2,44,0],[.88,-54,0,-17,18,0],[1,-54,-4,-28,-9,-30],[1.15,-51,8,-53,-61,-76],[1.32,-43,39,-44,-63,-71],[1.51,-27,57,-4,-22,-45],[1.69,-19,53,25,7,-16],[1.84,-20,44,40,23,1],[1.95,-25,39,37,26,2],[2,-28,37,33,27,0]]),Ev=Ur([[0,-19,39,34,31,0],[.23,-29,25,17,48,0],[.52,-42,7,-4,62,0],[.82,-53,-9,-21,24,0],[1,-54,-4,-39,-36,-46],[1.11,-54,16,-72,-85,-100],[1.24,-52,32,-79,-105,-121],[1.4,-42,56,-77,-112,-125],[1.52,-20,73,-36,-89,-105],[1.64,-12,78,11,-25,-44],[1.73,-5,74,53,34,-10],[1.83,-7,65,57,45,1],[1.92,-15,50,48,38,5],[2,-19,39,34,31,0]]),Av=Ur([[0,43,-20,30,35,0],[.29,35,-31,22,44,0],[.5,26,-42,8,47,0],[.88,12,-51,-10,21,0],[1,7,-53,-17,-4,-30],[1.16,12,-63,-13,-52,-79],[1.32,28,-65,7,-29,-71],[1.5,46,-53,25,1,-44],[1.69,54,-36,39,26,-19],[1.84,52,-24,39,36,0],[1.94,47,-21,35,34,2],[2,43,-20,30,35,0]]),Tv=Ur([[0,55,-17,40,39,0],[.28,45,-34,30,56,0],[.54,29,-46,9,60,0],[.82,10,-54,-13,25,0],[1,-7,-58,-26,-16,-37],[1.12,-32,-65,-51,-55,-79],[1.24,-20,-76,-41,-66,-96],[1.43,18,-80,-8,-62,-110],[1.6,57,-59,35,3,-52],[1.74,69,-33,52,31,-20],[1.84,69,-19,55,45,0],[1.93,63,-14,48,43,6],[2,55,-17,40,39,0]]),Cv=Ur([[0,.9],[.5,.05],[1,-.93],[1.25,-.9],[1.52,.04],[1.8,1],[2,.9]]);function Md(g,A){let E=ds*A,C,R,N,H,nt,et,W,j;if(g==="Walk")C=-.023+.011*Pe(2*E+.9),R=.031*Pe(2*E-.53),N=-.085+.073*Pe(2*E-.27),H=-.041+.059*Pe(2*E-.32),nt=.025-.05*Pe(2*E-.75),et=.016*Jt(E-.36),W=.032*Pe(E-.5),j=.006*Jt(2*E-.35);else if(g==="Trot")C=-.021-.041*Pe(2*E-2.58),R=.014*Pe(2*E-1.93),N=.05+.032*Pe(2*E-2.3),H=.01+.018*Pe(2*E-2),nt=-.049-.032*Pe(2*E-1.3),et=.006*Jt(E-.33),W=.018*Pe(E-.6),j=.007*Jt(2*E-2.67);else{let $=g==="Gallop";C=($?-.053:-.042)+($?.044:.052)*Pe(E+.47),R=($?.105:.083)*Pe(E-.68),N=($?-.35:-.178)+($?.092:.114)*Pe(E+.515),H=($?-.32:-.133)+($?.078:.083)*Pe(E+.065),nt=($?.24:.086)-.082*Pe(E+.18),et=.0045*Pe(E+.75),W=.016*Pe(E-1.04),j=-.013*Jt(E+.23)}let yt=Pe(R),ft=Jt(R),ut={};for(let $ of["pelvis","spine","withers"]){let[ot,st]=ps[$],at=ot*yt-(st-1.31)*ft+j;ut[$]=[at*Pe(W),et+at*Jt(W),1.31+C+ot*ft+(st-1.31)*yt]}function Tt($,ot,st,at){let B=ps[ot][0]-ps[$][0],k=ps[ot][1]-ps[$][1],vt=B*Pe(st)-k*Jt(st);ut[ot]=qs(ut[$],[vt*Pe(at),vt*Jt(at),B*Jt(st)+k*Pe(st)])}return Tt("withers","neck",N+.48*R,-.47*W),Tt("neck","poll",H+.22*R,-.82*W),Tt("poll","muzzle",nt,-W),{q:ut,ct:yt,st:ft,yaw:W}}function bh(g){let A=g.map((C,R)=>R<4?C*qn:C),E=[.28,.62,.27,0,0];return{var:A.map(C=>C*C),off:E.map((C,R)=>A[R]*A[R+1]*C)}}var Rv=bh([14,11,12,15,.044,.04]),Iv=bh([9,11,11,13,.009,.009]),wh=Ba.slice(0,-1).map((g,A)=>Dr(pn["tail"+(A+1)],pn["tail"+A])),Sd=Sh.map((g,A)=>{let E=pn["crest"+A][2],C=hi((g-.555+.42*(E-1.715))/.306),R=hi((g-.898-(E-1.75)*.02)/.17);return[(1-C)*(1-R),C*(1-R),R]}),Pv={P:pn,GAITS:Mh,add:qs,sub:Dr,mul:vh,product:md,ry:gd,rz:_d,toward:yh,links:wh,rest:wh.map(g=>Ge(g[2],-g[0])),rootAt(g,A){let{q:E}=Md(g,A),C=(N,H)=>qs(E[N],vh(yh(Dr(pn[Fa[N]],pn[N]),Dr(E[Fa[N]],E[N])),Dr(H,pn[N]))),R=C("pelvis",pn.tail0);for(let N=0;N<6;N++){let H=[0,0,0],nt=pn["crest"+N];for(let[et,W]of["withers","neck","poll"].entries()){let j=Sd[N][et];if(j){let yt=C(W,nt);for(let ft=0;ft<3;ft++)H[ft]+=yt[ft]*j}}R.push(...H)}return R.concat(E.poll)}},Eh=["spine","FL_shoulder","FR_shoulder","HL_hip","HR_hip"];function bd(g){return[...Object.keys(g),...Eh.map(A=>"flex_"+A)]}function Ah(g){let A=bd(g);return Object.fromEntries(Object.keys(g).map(E=>[E,A.indexOf(Eh.includes(E)?"flex_"+E:E)]))}var Me=g=>g<=0?0:g>=1?1:g*g*(3-2*g);function wd(g,A,E){let{positions:C,indices:R}=g,N=C.length/3,H=Ah(A),nt=["pelvis","spine","withers","neck","poll","FL_shoulder","FR_shoulder"];for(let dt of["HL","HR"])for(let Mt of["hip","stifle","hock","fetlock","coronet"])nt.push(dt+"_"+Mt);for(let dt of["FL","FR"])for(let Mt of["elbow","knee","fetlock","coronet"])nt.push(dt+"_"+Mt);let et=nt.map(dt=>H[dt]),W=et.length,j=C.length/3,yt=new Uint8Array(j*4),ft=new Float32Array(j*4),ut=new Float32Array(N*W),Tt=new Float32Array(N);for(let dt=0;dt<N;dt++){let Mt=C[3*dt],St=C[3*dt+1],mt=C[3*dt+2],Ct=Math.abs(St),Bt=dt*W,Yt=Me((Mt+.086)/.535),jt=Me((Ct-.012)/.252),xe=Me((.992-mt)/.294)*(1-Me((mt-.695)/.195)*Me((.144-Ct)/.125)),oe=Me((1.447-mt)/.708)*(1-.31*Me((Mt-.46)/.41)),Qt=Yt*(xe+(1-xe)*jt*oe);if(Qt>0){let We=Me((mt-.726+.076*(Mt-.47))/.381),mn=Me((mt-.582+.066)/.132),an=Me((mt-.182+.038)/.076),gn=Me((mt-.082+.009)/.04),_n=Bt+(St>0?17:21);ut[Bt+(St>0?5:6)]=Qt*We,ut[_n]=Qt*(mn-We),ut[_n+1]=Qt*(an-mn),ut[_n+2]=Qt*(gn-an),ut[_n+3]=Qt*(1-gn)}let le=Me((1.575-mt+.04*(Mt+.59))/.8),Vt=Me((-.136-Mt)/.336),ge=Me(Ct/(.065+.055*Me((mt-.81)/.42))),te=Vt*(le+(1-le)*Me((.955-mt)/.205))*ge;if(te>0){let We=Bt+(St>0?7:12),mn=Me((mt-.913-.045*(Mt+.39)+.27)/.54),an=Me((mt-.553+.054)/.107),gn=Me((mt-.182+.035)/.073),_n=Me((mt-.082+.009)/.04);ut[We]=te*mn,ut[We+1]=te*(an-mn),ut[We+2]=te*(gn-an),ut[We+3]=te*(_n-gn),ut[We+4]=te*(1-_n)}let de=Math.max(Me((Mt-.898-(mt-1.75)*.02)/.17)*Me((mt-1.385)/.218),Me((Mt-1.005)/.086)),ye=Me((Mt-.555+.45*(mt-1.715))/.35)*Me((mt-1.1)/.6),sn=Me((Mt-.175+.3*(mt-1.56))/.47)*Me((mt-.924+.114*(Mt-.62))/.915),Ye=Me((-.1-Mt)/.41),Ze=1-Qt-te;ut[Bt+4]=Ze*de,Ze*=1-de,ut[Bt+3]=Ze*ye,Ze*=1-ye,ut[Bt+2]=Ze*sn,Ze*=1-sn,ut[Bt+1]=Ze*(1-Ye),ut[Bt]=Ze*Ye;let Je=Mt>.01&&Mt<1.1&&mt<1.62;Tt[dt]=.86*Me((mt-.63)/.21)*(Je?.18+.82*Yt*Me((1.55-mt)/.2):1)}let $=new Uint32Array(N+1),ot=0;for(;ot<R.length&&R[ot]<N;)$[R[ot]+1]++,ot++;for(let dt=0;dt<N;dt++)$[dt+1]+=$[dt];let st=$.slice(),at=new Uint32Array(ot);for(let dt=0;dt<ot;dt++)at[st[R[dt]]++]=R[dt%3===2?dt-2:dt+1]*W;let B=new Float32Array(ut),k=new Uint32Array(N),vt=0;for(let dt=0;dt<N;dt++){let Mt=C[dt*3],St=C[dt*3+2];Mt>.01&&Mt<1.1&&St>.63&&St<1.62&&(k[vt++]=dt)}for(let dt=0;dt<(E?9:55);dt++){let Mt=dt>=(E?2:12);for(let mt=0;mt<(Mt?vt:N);mt++){let Ct=Mt?k[mt]:mt;if(!Tt[Ct])continue;let Bt=Ct*W,Yt=$[Ct],jt=$[Ct+1],xe=Tt[Ct]/Math.max(1,jt-Yt);for(let oe=0;oe<W;oe++){Mt&&oe===7&&(oe=17);let Qt=0;for(let le=Yt;le<jt;le++)Qt+=ut[at[le]+oe];B[Bt+oe]=(1-Tt[Ct])*ut[Bt+oe]+Qt*xe}}let St=ut;ut=B,B=St,dt===(E?1:11)&&B.set(ut)}function Ft(dt,Mt,St){if(St<=1e-7)return;let mt=dt*4,Ct=mt+3;if(!(St<=ft[Ct])){for(;Ct>mt&&St>ft[Ct-1];)ft[Ct]=ft[Ct-1],yt[Ct]=yt[Ct-1],Ct--;ft[Ct]=St,yt[Ct]=Mt}}for(let dt=0;dt<j;dt++){for(let mt=0;mt<W;mt++)Ft(dt,et[mt],ut[dt*W+mt]);let Mt=dt*4,St=ft[Mt]+ft[Mt+1]+ft[Mt+2]+ft[Mt+3];if(!(St>0))throw Error("Invalid rig influence at "+dt);for(let mt=0;mt<4;mt++)ft[Mt+mt]/=St}return{skinIndex:yt,skinWeight:ft}}var Ed=[["\u6DF1\u68D7\u8272",[139,68,42],[36,25,22],"#84432d"],["\u6817\u8272",[183,91,44],[92,44,28],"#be693c"],["\u9752\u6BDB",[54,48,50],[24,22,26],"#28252c"],["\u8606\u6BDB",[213,208,196],[89,85,81],"#cfccc1"],["\u91D1\u6817\u8272",[213,153,77],[198,166,121],"#daaa60"],["\u9ED1\u68D7\u8272",[88,51,41],[31,23,23],"#503023"]],Ad=["\u7D20\u9762","\u767D\u661F","\u6D41\u661F","\u5927\u767D\u6D41\u661F","\u83F1\u661F\u9F3B\u767D","\u504F\u6D41\u661F","\u9F3B\u767D","\u767D\u9762"],Th=[["height","\u80A9\u9AD8",154,174,161,"cm"],["muscle","\u808C\u8089\u91CF",65,135,94,"%"],["girth","\u80F8\u8179\u539A\u5EA6",82,118,96,"%"],["mane","\u9B03\u6BDB\u9577\u5EA6",75,135,114,"%"],["tail","\u5C3E\u6BDB\u9577\u5EA6",85,115,92,"%"]],ka=[["faceLength","\u81C9\u9577",82,114,86,"%"],["browWidth","\u984D\u95CA",85,115,105,"%"],["jawWidth","\u4E0B\u984E\u539A\u5EA6",80,120,95,"%"],["noseCurve","\u9F3B\u6A11\u5F27\u5EA6",0,100,63,""],["muzzleWidth","\u53E3\u9F3B\u95CA\u5EA6",80,120,88,"%"],["nostril","\u9F3B\u7FFC\u5F35\u5E45",75,125,113,"%"],["eyeSize","\u773C\u775B\u5927\u5C0F",85,115,106,"%"],["earLength","\u8033\u9577",78,122,112,"%"],["earTilt","\u96D9\u8033\u958B\u5408",0,100,51,""]],Td=[["\u7AF6\u8CFD\u76F4\u9F3B",[101,100,103,50,98,108,102,98,61]],["\u79C0\u6C23\u51F9\u9F3B",[91,109,88,7,85,94,112,84,82]],["\u96C4\u6E3E\u62F1\u9F3B",[112,103,117,98,114,119,95,105,37]],["\u4FEE\u9577\u7A84\u9762",[111,87,90,46,84,94,98,117,71]],["\u77ED\u9762\u95CA\u984D",[87,114,113,60,115,105,109,86,19]],["\u92B3\u8033\u9AD8\u9874",[98,96,116,28,94,122,107,118,94]]].map(([g,A])=>[g,Object.fromEntries(ka.map(([E],C)=>[E,A[C]]))]),Cd=["\u6DF1\u8910","\u7425\u73C0","\u699B\u7DA0","\u51B0\u85CD"],Rd=["\u8F15\u77ED","\u5DE6\u64A5","\u53F3\u64A5","\u4E2D\u5206","\u9577\u984D\u9AEE"],Lv=[[0,1,1,1],[3,3,3,0],[2,1,2,3],[4,2,4,4],[1,0,0,5],[5,1,3,7]].map(([g,A,E,C],R)=>({...Td[R][1],coat:g,iris:A,bang:E,mark:C}));function Ch(g){let A=g>>>0;return()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296}function Id(g){return g=Math.imul(g^g>>>16,2146121005),g=Math.imul(g^g>>>15,2221713035),(g^g>>>16)>>>0}var Rh=[...Th,...ka],Pd=Object.freeze({seed:3218,coat:0,mark:1,socks:0,iris:1,bang:1,...Object.fromEntries(Rh.map(([g,,,,A])=>[g,A]))}),Ld=Object.freeze({height:6,muscle:18,girth:9,mane:15,tail:6,faceLength:4,browWidth:8,jawWidth:10,noseCurve:24,muzzleWidth:7,nostril:10,eyeSize:7,earLength:9,earTilt:23}),Dd=[16747,16778,16741,16753,16755,51501,51502],Ud=Dd.map(()=>({}));for(let[g,[A]]of Rh.entries()){let E=Ch(Id(g+42891)),C=[-3,-2,-1,0,1,2,3];for(let R=6;R>0;R--){let N=Math.floor(E()*(R+1));[C[R],C[N]]=[C[N],C[R]]}for(let R=0;R<7;R++)Ud[R][A]=Pd[A]+Math.round(C[R]*Ld[A]/3)}var Nd=[["coat",0,5],["mark",0,Ad.length-1],["socks",0,15],...Th.map(([g,A,E,C])=>[g,E,C])],Dv=[...Nd,...ka.map(([g,A,E,C])=>[g,E,C]),["iris",0,Cd.length-1],["bang",0,Rd.length-1]];function Fd(g,A){let[,E,C]=Ed[g.coat];return{...g,low:A,coatId:g.coat,coat:E,hair:C,mane:g.mane/100,tail:g.tail/100,muscle:(g.muscle-100)/35,girth:(g.girth-100)/18}}var{exp:Ih,cos:uo,sin:Ys,abs:Ph,pow:Od,min:Va,max:Lh}=Math,Yn=g=>Ih(-g*g),Ha=g=>Va(1,Lh(0,g)),gs=g=>Od(Ha(g/255),2.2),fo=new Map,Dh=[[.479,1.277,-1.03,.26,.08,.012],[.39,1.27,-1.2,.23,.038,-.012],[.487,1.126,1.16,.18,.069,.012],[.612,1.21,-.66,.153,.056,.008],[.419,1.078,-1.26,.204,.037,-.009],[.528,.975,1.01,.148,.036,-.005],[.563,.875,-1.21,.158,.04,.004],[-.587,1.24,.99,.23,.088,.01],[-.66,1.193,-1.06,.231,.039,-.009],[-.757,1.214,-.93,.26,.067,.011],[-.388,1.267,-1.15,.154,.059,-.006],[.714,1.603,.93,.23,.033,-.005],[.716,1.677,.827,.216,.047,.007],[.088,1.02,.18,.29,.04,-.007]].map(([g,A,E,C,R,N])=>[g,A,uo(E)/C,Ys(E)/C,-Ys(E)/R,uo(E)/R,N]);function Ga(g,A){let E=new Float32Array(g.length);for(let C=0;C<A.length;C+=3){let R=A[C]*3,N=A[C+1]*3,H=A[C+2]*3,nt=g[N]-g[R],et=g[N+1]-g[R+1],W=g[N+2]-g[R+2],j=g[H]-g[R],yt=g[H+1]-g[R+1],ft=g[H+2]-g[R+2],ut=et*ft-W*yt,Tt=W*j-nt*ft,$=nt*yt-et*j;for(let ot=C;ot<C+3;ot++){let st=A[ot]*3;E[st]+=ut,E[st+1]+=Tt,E[st+2]+=$}}for(let C=0;C<E.length;C+=3){let R=1/(Math.sqrt(E[C]**2+E[C+1]**2+E[C+2]**2)||1);E[C]*=R,E[C+1]*=R,E[C+2]*=R}return E}function Bd(g,A=!1){let E=ue(g==="field31"?.0268:g?.035:.0135),C=E.positions,R=Ga(C,E.indices),N=new Float32Array(C.length/3);for(let H=0;H<C.length;H+=3){let nt=C[H],et=C[H+1],W=C[H+2];if(W<.72)continue;let j=0;for(let yt=0;yt<Dh.length;yt++){let ft=Dh[yt],ut=nt-ft[0],Tt=W-ft[1];j+=ft[6]*Ih(-((ut*ft[2]+Tt*ft[3])**2+(ut*ft[4]+Tt*ft[5])**2))}N[H/3]=j*Me((Ph(et)-.06)/.148)}return A?{positions:C,baseNormal:R,bulge:N}:{...E,baseNormal:R,bulge:N,...wd(E,pn,g)}}function po(g,A,E){let C=Math.floor(g),R=Math.floor(A),N=Me(g-C),H=Me(A-R);function nt(et,W){let j=Math.imul(et,663913347)^Math.imul(W,312810353)^E;return j=Math.imul(j^j>>>13,2146121005),j=Math.imul(j^j>>>15,2221713035),((j^j>>>16)>>>0)/2147483648-1}return(1-H)*((1-N)*nt(C,R)+N*nt(C+1,R))+H*((1-N)*nt(C,R+1)+N*nt(C+1,R+1))}function zd(g,A,E=!1){let{low:C,seed:R,socks:N,coat:H,hair:nt}=g,et=A.positions.slice(),W=A.baseNormal,j=E?null:new Float32Array(et.length),yt=E?null:new Float32Array(et.length/3*2),ft=Ch(R^581963),ut=6.28*ft(),Tt=.74+.52*ft(),$=.024*(ft()-.5),ot=Array.from({length:4},()=>.18+.23*ft()),st=g.muscle,at=g.girth,B=g.coatId===3,k=[],vt=E?null:new Float32Array(et.length/3*4),Ft=B?[135,130,129]:nt.map((St,mt)=>Va(St,H[mt]*.67)),dt=(ft()-.5)*.16,Mt=1+dt;ft();for(let St=0;St<et.length;St+=3){let mt=St/3,Ct=A.bulge[mt]*(1+.74*st),Bt=et[St]+W[St]*Ct,Yt=et[St+1]+W[St+1]*Ct,jt=et[St+2]+W[St+2]*Ct,xe=Yn((Bt-.505)/.268)*Yn((jt-1.234)/.386),oe=Yn((Bt+.61)/.33)*Yn((jt-1.28)/.373),Qt=Yn((Bt+.03)/.478)*Yn((jt-1.206)/.36),le=Yn((Bt-.772)/.22)*Yn((jt-1.641)/.231),Vt=et[St]=Bt+st*(.032*xe-.039*oe)+W[St]*at*.019*Qt,ge=et[St+1]=Yt*(1+st*(.155*xe+.155*oe+.136*le)+at*.144*Qt),te=Ph(ge),de=et[St+2]=jt+st*(.038*oe+.024*xe)*Me((jt-1.21)/.32)-at*Qt*.114*Me((1.46-jt)/.49);if(E){Vt>.876&&de>1.3&&k.push(St);continue}let ye=.66*(Vt-1.01)-.75127*(de-1.975),sn=Vt*9.3+.54*Ys(13*ge+de*7.3+ut),Ye=de*10.8+2.5*ge+.59*uo(7*Vt+ut),Ze=(po(sn,Ye,R)+.6*po(sn*2.06,Ye*1.83,R+49)+.29*po(sn*3.6,Ye*4.62,R+51))*Me((1.35-Vt)/.6)*Me((de-.58)/.39),Je=(B?.836:.687)+.105*Yn((de-1.24)/.34)+.081*Yn((de-1.13)/.16)+(B?.087:.04)*Ze+.051*uo(8*Vt-5*de);Je*=1-(B?.09:.28)*Me((de-1.3)/.34);let We=H[0]*Je,mn=H[2]*Je,an=H[1]*Je,gn=(Zn,ui,Oi,fi)=>{fi=Ha(fi),We+=(Zn-We)*fi,an+=(ui-an)*fi,mn+=(Oi-mn)*fi};if(gn(...Ft,Me((.87-de)/.41)),gn(30,21,18,.22*Me((Vt-.61)/.22)*Me((1.56-de)/.7)),de<.55&&N){let Zn=(Vt>0?0:2)+(ge>0?0:1);N>>Zn&1&&gn(235,227,207,Me((ot[Zn]-de+.039*Ys(Vt*32+ut)+.018*Ys(te*54))/.04))}Vt>.876&&de>1.3&&(gn(H[0]*.94,H[1]*.96,H[2],Me((Vt-.91)/.24)*.53),k.push(St));let _n=Mt*(.96+.08*ft())*(1-.6*Yn((Vt+.95)/.104)*Yn(te/.074)*Yn((de-1.439)/.08));_n*=1-.21*Yn(te/.14)*Me((1.1-de)/.21),Vt>1.01&&(_n*=1+.028*po(ye*237,ge*220,R)),Vt>.876&&de>1.3&&(vt[4*mt]=We,vt[4*mt+1]=an,vt[4*mt+2]=mn,vt[4*mt+3]=_n),j[St]=gs(We*_n),j[St+1]=gs(an*_n),j[St+2]=gs(mn*_n),yt[mt*2]=Vt*1.95+.38*ge,yt[mt*2+1]=de*2.42+ge*.91+.35*Ys(4*Vt-2.7*de)}return{p:et,head:new Uint32Array(k),paint:vt,color:j,uv:yt,phase:ut,patch:Tt,skew:$}}function kd(g){let{low:A,seed:E,coat:C,mark:R,coatId:N,muscle:H,girth:nt,socks:et}=g,W=g.field31?"field31":A;fo.has(W)||fo.set(W,Bd(W));let j=fo.get(W),yt=j.indices,ft=[E,N,H,nt,et].join("/");ft!==j.base&&(j.painted=zd(g,j),j.base=ft,j.face=null);let ut=[R,g.faceLength,g.browWidth,g.jawWidth,g.noseCurve,g.muzzleWidth,g.nostril].join("/"),{head:Tt,paint:$,uv:ot,phase:st,skew:at,patch:B}=j.painted;if(j.face!==ut){let Mt=ht(g),St=j.painted.p.slice(),mt=j.painted.color.slice(),Ct=new Float32Array(St.length/3),Bt,Yt,jt,xe={mix:(oe,Qt,le,Vt)=>{Vt=Ha(Vt),Bt+=(oe-Bt)*Vt,Yt+=(Qt-Yt)*Vt,jt+=(le-jt)*Vt},phase:st,skew:at,patch:B,coat:C,mark:R};for(let oe=0;oe<Tt.length;oe++){let Qt=Tt[oe],le=Qt/3*4;Bt=$[le],Yt=$[le+1],jt=$[le+2];let Vt=$[le+3];Ct[Qt/3]=Mt(St,Qt,xe)||0,mt[Qt]=gs(Bt*Vt),mt[Qt+1]=gs(Yt*Vt),mt[Qt+2]=gs(jt*Vt)}j.face=ut,j.last={p:St,color:mt,cavity:Ct,normal:Ga(St,yt)}}let{p:k,color:vt,cavity:Ft,normal:dt}=j.last;return{material:"Bay",position:k.slice(),index:yt.slice(),color:vt.slice(),normal:dt.slice(),uv:ot.slice(),cavity:Ft.slice(),skinIndex:j.skinIndex.slice(),skinWeight:j.skinWeight.slice()}}function Vd(g){let A=Ah(pn),E=new Map,C=ht(g);for(let N of Fn(pn,g)){if(N.material==="Iris"){let H=1e3/(g.eyeSize*.01||1),nt=N.uv=new Float32Array(N.positions.length/3*2);for(let et=0,W=0;et<N.positions.length;et+=3){let j=(N.positions[et]-1.143)*H,yt=(N.positions[et+2]-1.889)*H;nt[W++]=j-3.18,nt[W++]=yt-.024*j}}if(["poll","earL","earR"].includes(N.tag))for(let H=0;H<N.positions.length;H+=3)C(N.positions,H);E.has(N.material)||E.set(N.material,[]),E.get(N.material).push(N)}let R=[];for(let[N,H]of E){let nt=H.reduce((st,at)=>st+at.positions.length,0),et=nt/3,W=new Float32Array(nt),j=new Float32Array(nt),yt=new Uint32Array(H.reduce((st,at)=>st+at.indices.length,0)),ft=new Uint8Array(et*4),ut=new Float32Array(et*4),Tt=N==="Cards"||N==="Iris"?new Float32Array(et*2):null,$=0,ot=0;for(let st of H){W.set(st.positions,$*3);for(let k=0;k<st.colors.length;k++)j[$*3+k]=gs(st.colors[k]);Tt&&Tt.set(st.uv,$*2);for(let k=0;k<st.indices.length;k++)yt[ot++]=st.indices[k]+$;let at=st.tag,B=at==="mane"?"crest":at==="tail"?"tail":null;if(!B&&!(at in A))throw Error("Unbound detail "+at);for(let k=0;k<st.positions.length/3;k++){let vt=4*(k+$);if(st.hair27)M(st,k,A,ft,ut,vt);else if(B){let Ft=Lh(0,Va(at==="mane"?5:7,st.boneAt[k])),dt=Math.floor(Ft),Mt=Math.ceil(Ft);ft[vt]=A[B+dt],ut[vt]=1-(Ft-dt),ft[vt+1]=A[B+Mt],ut[vt+1]=Ft-dt}else ft[vt]=A[at],ut[vt]=1}$+=st.positions.length/3}R.push({material:N,position:W,index:yt,color:j,skinIndex:ft,skinWeight:ut,normal:Ga(W,yt),uv:Tt})}return R}function Hd(g,A=!1,E=!1){let C=performance.now(),R=!fo.has(E?"field31":A),N=Fd(g,A);N.field31=E;let H=[kd(N),...Vd(N)],nt=R?q():null;return{meshes:H,cold:R,tex:nt,ms:performance.now()-C,triangles:H.reduce((et,W)=>et+W.index.length/3,0)}}function Uh(g,A){return Hd(g,A)}function Gd(){self.onmessage=({data:g})=>{try{let A=Uh(g.f,g.low),E=[];for(let C of A.meshes)for(let R of Object.values(C))ArrayBuffer.isView(R)&&E.push(R.buffer);A.tex&&E.push(A.tex.data.buffer),self.postMessage(A,E)}catch(A){self.postMessage({error:String(A)})}}}return a(l)})();return i}function od(){let i,t,e=null;function n(){if(i&&i.terminate(),i=null,t||(t=dh().generate),e){let{resolve:s,reject:r,f:o,low:a}=e;e=null,setTimeout(()=>{try{s(t(o,a))}catch(l){r(l)}},0)}}try{let s=URL.createObjectURL(new Blob(["("+dh.toString()+")().listen();"],{type:"text/javascript"}));i=new Worker(s),URL.revokeObjectURL(s),i.onerror=r=>{r.preventDefault(),n()},i.onmessage=({data:r})=>{let o=e;e=null,r.error?o.reject(new Error(r.error)):o.resolve(r)}}catch{n()}return{build(s,r){return new Promise((o,a)=>{if(e)throw Error("Generator busy");e={resolve:o,reject:a,f:s,low:r},i?i.postMessage({f:s,low:r}):n()})},backend:()=>i?"Worker":"Main"}}var Ht=i=>document.getElementById(i);function Hs(i,t){i.setAttribute("aria-pressed",String(t))}function ad(i,t,e){let n=lo(location.hash.slice(1))||Vs(3218),s=!1,r=!1,o=null,a=0,l=od(),c,h=null,d=new Promise(z=>h=z),p=["\u5DE6\u524D","\u53F3\u524D","\u5DE6\u5F8C","\u53F3\u5F8C"];Ht("swatches").innerHTML=ao.map(([z,,,tt],Et)=>'<button aria-label="'+z+'" title="'+z+'" style="--c:'+tt+'" data-coat="'+Et+'"><i></i></button>').join("");let m=z=>z.map((tt,Et)=>'<option value="'+Et+'">'+tt+"</option>").join("");Ht("mark").innerHTML=Ht("headMark").innerHTML=m(ch),Ht("headPreset").innerHTML='<option value="-1" disabled>\u81EA\u8A02\u982D\u578B</option><option value="centre">\u6A19\u6E96\u982D\u578B</option><optgroup label="\u53EA\u6539\u982D\u578B">'+m(Pi.map(([z])=>z))+'</optgroup><optgroup label="\u5716\u9451\u914D\u642D \xB7 \u540C\u6642\u6539\u6BDB\u8272\u548C\u4E94\u5B98">'+uh.map((z,tt)=>'<option value="look'+tt+'">'+Pi[tt][0]+" \xB7 "+ao[z.coat][0]+"</option>").join("")+"</optgroup>",Ht("bang").innerHTML=m(Ia),Ht("iris").innerHTML=m(hh);let _=[...zs,...si],x={body:!1,head:!1};Ht("socks").innerHTML=p.map((z,tt)=>'<button data-leg="'+tt+'">'+z+"</button>").join("");let f=z=>z.map(([tt,Et,Gt,Kt,pt,Dt])=>"<label><span>"+Et+'</span><output id="'+tt+'Val"></output><input id="'+tt+'" type="range" aria-label="'+Et+'" min="'+Gt+'" max="'+Kt+'" step="1"></label>').join("");Ht("sliders").innerHTML=f(zs),Ht("headSliders").innerHTML=f(si);for(let[z,tt,Et]of[["noseCurve","\u51F9","\u62F1"],["earTilt","\u5916\u5C55","\u5167\u6536"]]){let Gt=Ht(z),Kt=document.createElement("span");Kt.className="rangeEnds",Gt.before(Kt),Kt.append(tt,Gt,Et),Gt.title="0 "+tt+"  \xB7  100 "+Et,Gt.setAttribute("aria-label",Gt.getAttribute("aria-label")+"\uFF0C"+Gt.title)}let u=([,z])=>si.every(([tt])=>z[tt]===n[tt]),b=[...si.map(z=>z[0]),"mark","iris","bang"];function M(){let z=n;Ht("seed").value=String(z.seed).padStart(6,"0"),Ht("coatName").textContent=ao[z.coat][0],Ht("mark").value=z.mark,document.querySelectorAll("[data-coat]").forEach((tt,Et)=>Hs(tt,Et===z.coat)),document.querySelectorAll("[data-leg]").forEach((tt,Et)=>Hs(tt,z.socks&1<<Et)),Ht("headPreset").value=si.every(([tt])=>z[tt]===ji[tt])?"centre":Pi.findIndex(u),Ht("iris").value=z.iris,Ht("bang").value=z.bang,Ht("headMark").value=z.mark;for(let[tt,Et]of[["body",zs],["head",si]]){Et.some(([Kt])=>Math.abs(z[Kt]-ji[Kt])>ks[Kt])&&(x[tt]=!0);let Gt=Ht(tt+"Range");Gt.textContent=x[tt]?"\u5B8C\u6574\u7BC4\u570D":"\u6A19\u6E96\u7BC4\u570D",Gt.title=x[tt]?"\u5207\u63DB\u81F3\u6A19\u6E96\u7BC4\u570D":"\u653E\u5BEC\u81F3\u5168\u90E8\u53EF\u7528\u6578\u503C",Hs(Gt,x[tt]);for(let[Kt,pt,Dt,Wt,It,ee]of Et){x[tt]||(Dt=It-ks[Kt],Wt=It+ks[Kt]);let fe=Ht(Kt);fe.min=Dt,fe.max=Wt,fe.value=z[Kt],fe.setAttribute("aria-valuetext",z[Kt]+ee+"\uFF0C\u6A19\u6E96 "+It+ee),Ht(Kt+"Val").textContent=z[Kt]+ee,fe.style.setProperty("--at",100*(z[Kt]-Dt)/(Wt-Dt)+"%"),fe.style.setProperty("--mid",100*(It-Dt)/(Wt-Dt)+"%")}}Ht("gene").value=Pa(z),Hs(Ht("near"),!s),Hs(Ht("far"),s)}async function y(){if(!(r||!o)){r=!0,Ht("work").classList.add("running"),Ht("work").textContent="\u5EFA\u6A21\u4E2D";try{for(;o;){let{id:z,f:tt,light:Et}=o;o=null;let Gt=performance.now(),Kt=await l.build(tt,Et);if(Kt.tex&&(c=Kt.tex),o)continue;c&&(Kt.tex=c,c=null),i(Kt,tt,Et),Ht("horseName").textContent=nd(tt.seed),Ht("type").textContent=ao[tt.coat][0]+"\u3000"+tt.height+" cm\u3000\xB7\u3000"+String(tt.seed).padStart(6,"0"),Ht("poly").textContent=Kt.triangles.toLocaleString("en-US")+" \u9762",Ht("work").textContent="\u5EFA\u6A21 "+Math.ceil(Kt.ms)+" ms";let pt={id:z,traits:{...tt},code:Pa(tt),low:Et,backend:l.backend(),cold:Kt.cold,ms:Kt.ms,total:performance.now()-Gt,triangles:Kt.triangles};window.buildInfo=pt,h(pt)}}catch(z){t(z)}finally{r=!1,Ht("work").classList.remove("running")}}}function L(){return M(),o={id:++a,f:{...n},light:s},y(),a}function P(z){return n=z,L()}function U(z){Ht("shell").classList.toggle("editing",z),Ht("panel").inert=!z,Hs(Ht("editBtn"),z)}let F=document.querySelectorAll("[data-tab]"),w=document.querySelector(".pbody"),v=Ht("moreHead");function D(){let z=w.scrollHeight-w.clientHeight,tt=w.dataset.page==="head"&&z>(v.hidden?6:32);if(v.hidden=!tt,tt){let Et=z-w.scrollTop>10;v.textContent=Et?"\u5411\u4E0B\u8ABF\u6574\u8F2A\u5ED3\u8207\u773C\u8033\u3000\u2193":"\u8FD4\u56DE\u982D\u578B\u9078\u64C7\u3000\u2191",v.onclick=()=>w.scrollTo({top:Et?w.scrollTop+Math.max(70,w.clientHeight-20):0,behavior:"smooth"})}}new ResizeObserver(D).observe(w),w.addEventListener("scroll",D,{passive:!0});function it(z){w.dataset.page=z,w.scrollTop=0,Ht("panel").classList.toggle("headMode",z==="head"),F.forEach(tt=>Hs(tt,tt.dataset.tab===z)),Ht("note").textContent="",D(),e(z)}F.forEach(z=>z.onclick=()=>{it(z.dataset.tab)}),Ht("panel").classList.add("headMode"),U(innerWidth>=1110&&innerHeight>=670),Ht("editBtn").onclick=()=>{let z=!Ht("shell").classList.contains("editing");U(z),z&&w.dataset.page==="head"&&e("head")},Ht("close").onclick=()=>U(!1),Ht("shade").onclick=()=>U(!1),document.addEventListener("keydown",z=>{z.key==="Escape"&&U(!1)});let Y=()=>{let z;do z=Vs(Math.floor(Math.random()*1e6));while(z.coat===n.coat||z.seed===n.seed);P(z)};Ht("shuffle").onclick=Ht("quick").onclick=Y,Ht("original").onclick=()=>{x.body=x.head=!1,P(Vs(3218))};for(let[z,tt]of[["body",zs],["head",si]])Ht(z+"Range").onclick=()=>{if(x[z]&&tt.some(([Et])=>Math.abs(n[Et]-ji[Et])>ks[Et])){ht("\u6709\u6578\u503C\u8D85\u51FA\u6A19\u6E96\u7BC4\u570D\uFF0C\u8ACB\u5148\u9084\u539F\u6A19\u6E96\u6216\u624B\u52D5\u8ABF\u4F4E\u5DEE\u8DDD\u3002");return}x[z]=!x[z],M()},Ht(z+"Centre").onclick=()=>{for(let[Et]of tt)n[Et]=ji[Et];x[z]=!1,L()};Ht("replay").onclick=()=>{let z=lo(Ht("seed").value);z?P(z):ht("\u8ACB\u8F38\u5165 1 \u81F3 6 \u4F4D\u6578\u5B57")},Ht("seed").onkeydown=z=>{z.key==="Enter"&&Ht("replay").click()},Ht("seed").onfocus=z=>z.target.select(),document.querySelectorAll("[data-coat]").forEach((z,tt)=>z.onclick=()=>{n.coat=tt,L()}),document.querySelectorAll("[data-leg]").forEach((z,tt)=>z.onclick=()=>{n.socks^=1<<tt,L()}),Ht("mark").onchange=()=>{n.mark=+Ht("mark").value,L()};let Q=z=>{Pi[z]&&(Object.assign(n,Pi[z][1]),L())};Ht("headPreset").onchange=z=>{let tt=z.target.value;if(tt==="centre"){Ht("headCentre").click();return}tt.startsWith("look")?(Object.assign(n,uh[+tt.slice(4)]),L()):Q(+tt)};for(let[z,tt]of[["headPrev",-1],["headNext",1]])Ht(z).onclick=()=>{let Et=+Ht("headPreset").value,Gt=Pi.length;Q(!Number.isFinite(Et)||Et<0?tt>0?0:Gt-1:(Et+tt+Gt)%Gt)};for(let[z,tt]of[["iris","iris"],["bang","bang"],["mark","headMark"]])Ht(tt).onchange=()=>{n[z]=+Ht(tt).value,L()};let J=z=>{for(let tt of b)n[tt]=z[tt];L()};Ht("resetHead").onclick=()=>J(Vs(n.seed)),Ht("randomHead").onclick=()=>{let z;do z=Vs(Math.floor(Math.random()*1e6));while(si.every(([tt])=>n[tt]===z[tt]));J(z)},_.forEach(([z])=>Ht(z).oninput=()=>{n[z]=+Ht(z).value,L()});function X(z){return s=!!z,L()}Ht("near").onclick=()=>X(0),Ht("far").onclick=()=>X(1);let xt;function ht(z){Ht("note").textContent=z,clearTimeout(xt),xt=setTimeout(()=>Ht("note").textContent="",3100)}return Ht("gene").onfocus=z=>z.target.select(),Ht("restore").onclick=()=>{let z=lo(Ht("gene").value);z?(P(z),ht("\u5DF2\u9084\u539F\u99AC\u5339")):ht("\u8ACB\u78BA\u8A8D\u5B8C\u6574\u99AC\u5339\u4EE3\u78BC")},Ht("copy").onclick=async()=>{Ht("gene").value=Pa(n);try{await navigator.clipboard.writeText(Ht("gene").value),ht("\u5DF2\u8907\u88FD\u5B8C\u6574\u4EE3\u78BC")}catch{Ht("gene").focus(),Ht("gene").select();let z=!1;try{z=document.execCommand("copy")}catch{}ht(z?"\u5DF2\u8907\u88FD\u5B8C\u6574\u4EE3\u78BC":"\u5DF2\u9078\u53D6\u4EE3\u78BC\uFF0C\u53EF\u9577\u6309\u8907\u88FD")}},window.breed=(z,tt=s)=>{let Et=lo(String(z));if(!Et)throw Error("Invalid profile");return s=!!tt,P(Et)},window.horseDetail=X,L(),d}var ld=new ii,La=new K,Er=class extends va{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new Mn(t,3)),this.setAttribute("uv",new Mn(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Us(e,6,1);return this.setAttribute("instanceStart",new Ri(n,3,0)),this.setAttribute("instanceEnd",new Ri(n,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=new Us(e,6,1);return this.setAttribute("instanceColorStart",new Ri(n,3,0)),this.setAttribute("instanceColorEnd",new Ri(n,3,3)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new da(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),ld.setFromBufferAttribute(e),this.boundingBox.union(ld))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)La.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(La)),La.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(La));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}};zt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Fe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Wn.line={uniforms:ba.merge([zt.common,zt.fog,zt.line]),vertexShader:`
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
		`};var Ar=class extends jn{static get type(){return"LineMaterial"}constructor(t){super({uniforms:ba.clone(Wn.line.uniforms),vertexShader:Wn.line.vertexShader,fragmentShader:Wn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var ph=new He,cd=new K,hd=new K,Ln=new He,Dn=new He,Li=new He,mh=new K,gh=new Le,Un=new ya,ud=new K,Da=new ii,Ua=new li,Di=new He,Ui,Gs;function fd(i,t,e){return Di.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Di.multiplyScalar(1/Di.w),Di.x=Gs/e.width,Di.y=Gs/e.height,Di.applyMatrix4(i.projectionMatrixInverse),Di.multiplyScalar(1/Di.w),Math.abs(Math.max(Di.x,Di.y))}function gv(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Un.start.fromBufferAttribute(s,a),Un.end.fromBufferAttribute(r,a),Un.applyMatrix4(e);let c=new K,h=new K;Ui.distanceSqToSegment(Un.start,Un.end,h,c),h.distanceTo(c)<Gs*.5&&t.push({point:h,pointOnLine:c,distance:Ui.origin.distanceTo(h),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function _v(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,h=Math.min(a.instanceCount,l.count),d=-t.near;Ui.at(1,Li),Li.w=1,Li.applyMatrix4(t.matrixWorldInverse),Li.applyMatrix4(n),Li.multiplyScalar(1/Li.w),Li.x*=r.x/2,Li.y*=r.y/2,Li.z=0,mh.copy(Li),gh.multiplyMatrices(t.matrixWorldInverse,o);for(let p=0,m=h;p<m;p++){if(Ln.fromBufferAttribute(l,p),Dn.fromBufferAttribute(c,p),Ln.w=1,Dn.w=1,Ln.applyMatrix4(gh),Dn.applyMatrix4(gh),Ln.z>d&&Dn.z>d)continue;if(Ln.z>d){let M=Ln.z-Dn.z,y=(Ln.z-d)/M;Ln.lerp(Dn,y)}else if(Dn.z>d){let M=Dn.z-Ln.z,y=(Dn.z-d)/M;Dn.lerp(Ln,y)}Ln.applyMatrix4(n),Dn.applyMatrix4(n),Ln.multiplyScalar(1/Ln.w),Dn.multiplyScalar(1/Dn.w),Ln.x*=r.x/2,Ln.y*=r.y/2,Dn.x*=r.x/2,Dn.y*=r.y/2,Un.start.copy(Ln),Un.start.z=0,Un.end.copy(Dn),Un.end.z=0;let x=Un.closestPointToPointParameter(mh,!0);Un.at(x,ud);let f=to.lerp(Ln.z,Dn.z,x),u=f>=-1&&f<=1,b=mh.distanceTo(ud)<Gs*.5;if(u&&b){Un.start.fromBufferAttribute(l,p),Un.end.fromBufferAttribute(c,p),Un.start.applyMatrix4(o),Un.end.applyMatrix4(o);let M=new K,y=new K;Ui.distanceSqToSegment(Un.start,Un.end,y,M),e.push({point:y,pointOnLine:M,distance:Ui.origin.distanceTo(y),object:i,face:null,faceIndex:p,uv:null,uv1:null})}}}var Na=class extends yn{constructor(t=new Er,e=new Ar({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)cd.fromBufferAttribute(e,o),hd.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+cd.distanceTo(hd);let r=new Us(s,2,1);return t.setAttribute("instanceDistanceStart",new Ri(r,1,0)),t.setAttribute("instanceDistanceEnd",new Ri(r,1,1)),this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ui=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Gs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Ua.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Gs*.5;else{let d=Math.max(s.near,Ua.distanceToPoint(Ui.origin));c=fd(s,d,l.resolution)}if(Ua.radius+=c,Ui.intersectsSphere(Ua)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Da.copy(a.boundingBox).applyMatrix4(o);let h;if(n)h=Gs*.5;else{let d=Math.max(s.near,Da.distanceToPoint(Ui.origin));h=fd(s,d,l.resolution)}Da.expandByScalar(h),Ui.intersectsBox(Da)!==!1&&(n?gv(this,e):_v(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(ph),this.material.uniforms.resolution.value.set(ph.z,ph.w))}};var dd=i=>document.querySelector(i),Ni=i=>[...document.querySelectorAll(i)],Xe=i=>document.getElementById(i),pd=Xe("shell"),Tr=Xe("stage"),_h=Xe("loading"),Cr=K,xv=to.degToRad,Ws=to.clamp,vv=["Stand","Walk","Trot","Canter","Gallop"],Rr={Stand:0,Walk:1.55,Trot:3.5,Canter:6.4,Gallop:15},Pr=(i,t)=>{let e=Xe(i);e.textContent!==t&&(e.textContent=t)},Ir=(i,t)=>i.setAttribute("aria-pressed",String(t)),xh=i=>{console.error(i),_h.className="fail",_h.style.display="flex",Pr("msg","3D \u986F\u793A\u672A\u80FD\u555F\u52D5\uFF0C\u8ACB\u5C07\u6A94\u6848\u4E0B\u8F09\u5F8C\u4EE5\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u958B\u555F\u3002"),window.horseError=String(i)};window.horseReady=!1;async function yv(){let i=document.createElement("canvas"),t=new oa({canvas:i,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1}),e=new aa,n=new Gn(23,1,.03,60);Tr.prepend(i),t.outputColorSpace=Pn,t.toneMapping=Fc,t.toneMappingExposure=1.02,t.shadowMap.enabled=!0,t.shadowMap.type=gi,i.addEventListener("webglcontextlost",O=>{O.preventDefault(),xh("WebGL context lost")}),i.addEventListener("webglcontextrestored",()=>location.reload());let s=rd(),{horse:r,meshes:o,nodes:a,joints:l}=s;e.add(r);let c=1,h=a.get("Saddle_Anchor"),d=new Ei;for(let[O,wt]of[[new fa(.043,.0045,12,32),16768131],[new ua(.013,20,12),16774623]]){let Lt=new yn(O,new Rs({color:wt,toneMapped:!1,depthTest:!1,transparent:!0}));Lt.renderOrder=35,d.add(Lt)}e.add(d),d.visible=!1;let p=["FL_hoof","FR_hoof","HL_hoof","HR_hoof"].map(O=>a.get(O)),m=a.get("poll"),_=a.get("muzzle"),x="Stand",f=0,u=0,b=1,M=!1,y="side",L=.33,P=.088,U=1,F=1,w=1,v=0,D=!0,it=!1,Y=!1,Q=!1,J=!0,X={haunch:[0,.046],quarter:[-.81,.085],profile:[0,.022],portrait:[Math.PI/2,.01],cheek:[Math.PI/4,.017],elbow:[0,.02],axangle:[.55,-.049],tail:[-.6,.103],wave:[-.1,.048],seat:[.26,.18],side:[0,.078],angle:[.715,.123],head:[.62,.04],front:[Math.PI/2,.103],back:[-Math.PI/2,.103]},xt=new Cr,ht=new Cr,z=new Cr;function tt(){let O=x!=="Stand";Ni("[data-mode]").forEach(Lt=>Ir(Lt,Lt.dataset.mode===x));let wt=["profile","portrait","cheek","head"].includes(y);Ni("[data-view]").forEach(Lt=>Ir(Lt,Lt.dataset.view===y||Lt.dataset.view==="head"&&wt)),Ni("[data-hind]").forEach(Lt=>Lt.onclick=()=>_t(Lt.dataset.hind)),Ni("[data-head-view]").forEach(Lt=>Ir(Lt,Lt.dataset.headView===y)),Ni("[data-rate]").forEach(Lt=>{Ir(Lt,Number(Lt.dataset.rate)===b),Lt.disabled=!O}),Ir(Xe("boneBtn"),Y),Ir(Xe("meshBtn"),Q),Xe("seek").disabled=Xe("prev").disabled=Xe("next").disabled=Xe("togglePlay").disabled=!O,Xe("togglePlay").setAttribute("aria-label",M?"\u66AB\u505C":"\u64AD\u653E"),dd("#togglePlay use").setAttribute("href",M?"#pause":"#play"),Pr("speed",(Rr[x]*3.6).toFixed(1)),Pr("stride",O?(f*Rr[x]).toFixed(2):"\u2014"),Pr("duration",f.toFixed(2)+" s"),D=!0}function Et(){let O=f?Ws(u/f,0,1):0;Pr("percent",f?Math.round(O*100)+"%":"\u2014"),Xe("seek").value=Math.round(O*1e4),Xe("fill").style.width=O*100+"%",Pr("phase",u.toFixed(2))}function Gt(O,wt){if(!vv.includes(O))throw Error("Unknown gait: "+O);O!==x&&(x=O,f=fs[O]?.[0]||0,u=0),M=!!(wt&&f),tt()}let Kt=p.map(()=>new Cr(0,5,0)),pt=new jn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{invProj:{value:n.projectionMatrixInverse},cam:{value:n.matrixWorld},feet:{value:Kt},stepM:{value:.125},offset:{value:0},closeup:{value:0}},vertexShader:`varying vec2 uv0;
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
      }`}),Dt=new yn(new Is(2,2),pt);Dt.frustumCulled=!1,Dt.renderOrder=-100,e.add(Dt);let Wt=new yn(new Is(16,16),new pa({color:465688,transparent:!0,opacity:.36,depthWrite:!1}));Wt.rotation.x=-Math.PI/2,Wt.receiveShadow=!0,Wt.renderOrder=-1,e.add(Wt);let It=new Mr(16772818,2.28),ee=new Mr(14742783,2.38),fe=new Mr(16762770,.96),Ee=new xa(15924223,8024932,1.36);It.castShadow=!0,It.shadow.mapSize.set(512,512),It.shadow.radius=6.5,It.shadow.blurSamples=9,It.shadow.normalBias=.007,It.shadow.bias=-3e-4,It.target.position.set(0,.82,0),e.add(It.target),Object.assign(It.shadow.camera,{near:.25,far:16,left:-2.45,right:2.45,bottom:-2.6,top:2.6}),It.shadow.camera.updateProjectionMatrix(),e.add(It,ee,fe,Ee);{let Lt=new Uint16Array(131072),he=0,Ne=ff.toHalfFloat;for(let Qe=0;Qe<128;Qe++)for(let on=0;on<256;on++){let vn=(Qe/128-.5)*Math.PI,fn=(on/256-.5)*Math.PI*2,qe=Math.cos(fn)*Math.cos(vn),An=Math.sin(vn),Si=Math.sin(fn)*Math.cos(vn),Tn=Math.max(0,An)*.25+.095,Nn=An>.76&&Math.abs(qe)<.7&&Math.abs(Si)<.42?1.45:0,Cn=Si<-.5&&An>-.16&&An<.78&&Math.abs(qe+.23)<.075?4.8:0,dn=Si>.3&&An>.08&&An<.72&&Math.abs(qe-.41)<.22?3.5:0,kn=qe<-.5&&An>-.03&&An<.57&&Math.abs(Si)<.13?3.2:0;Lt[he++]=Ne(Tn+Nn+Cn*.77+dn+kn),Lt[he++]=Ne(Tn+Nn+Cn*.92+dn*.96+kn*.75),Lt[he++]=Ne(Tn+Nn+Cn+dn*.89+kn*.53),Lt[he++]=Ne(1)}let Zt=new Ps(Lt,256,128,Jn,Ns);Zt.mapping=Wr,Zt.needsUpdate=!0,e.environment=Zt,e.environmentIntensity=.76}let $e=l.filter(O=>O.parent?.isBone).map(O=>[O.parent,O]),we=null,rn=null,G=null,un=[],Te=new Cr,Ce=new Cr(0,1,0),ue=new Float32Array($e.length*6),Ue=new Float32Array(l.length*3);function ae(){if(!$e.length||we)return;let O=new Er;O.setPositions(ue);let wt=(Qe,on,vn,fn)=>{let qe=new Na(O,new Ar({color:Qe,linewidth:on,transparent:!0,opacity:vn,toneMapped:!1,depthTest:!1,depthWrite:!1}));return qe.frustumCulled=!1,qe.renderOrder=fn,e.add(qe),qe.visible=!1,qe};rn=wt(1516834,4,.79,20),we=wt(16503938,1.9,1,21);let Lt=new zn;Lt.setAttribute("position",new hn(Ue,3));let he=document.createElement("canvas");he.width=he.height=32;let Ne=he.getContext("2d");Ne.beginPath(),Ne.arc(16,16,13,0,2*Math.PI),Ne.fillStyle="#fdf5c9",Ne.fill(),Ne.lineWidth=5,Ne.strokeStyle="#173c32",Ne.stroke();let Zt=new ha(he);Zt.colorSpace=Pn,G=new ca(Lt,new jr({map:Zt,sizeAttenuation:!1,size:8,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})),G.frustumCulled=!1,G.renderOrder=22,e.add(G)}function I(O){Y=!!O,O&&ae(),we&&(we.visible=rn.visible=G.visible=Y),tt()}function S(){if(!Y||!we)return;let O=0;for(let[wt,Lt]of $e)Te.setFromMatrixPosition(wt.matrixWorld).toArray(ue,O),Te.setFromMatrixPosition(Lt.matrixWorld).toArray(ue,O+3),O+=6;we.geometry.attributes.instanceStart.data.needsUpdate=!0,l.forEach((wt,Lt)=>Te.setFromMatrixPosition(wt.matrixWorld).toArray(Ue,Lt*3)),G.geometry.attributes.position.needsUpdate=!0}function rt(O){if(Q=!!O,O&&!un.length){let wt=new Rs({color:16768928,wireframe:!0,transparent:!0,opacity:.38,depthWrite:!1,toneMapped:!1});for(let Lt of o){let he=Lt.isSkinnedMesh?new vr(Lt.geometry,wt):new yn(Lt.geometry,wt);Lt.isSkinnedMesh&&(he.bindMode=Lt.bindMode,he.bind(Lt.skeleton,Lt.bindMatrix)),Lt.morphTargetInfluences&&(he.morphTargetInfluences=Lt.morphTargetInfluences),he.renderOrder=12,he.frustumCulled=!1,Lt.add(he),un.push(he)}}for(let wt of un)wt.visible=Q;tt()}function _t(O){y=O,Xe("focus").value=typeof O=="string"&&Xe("focus").querySelector('option[value="'+O+'"]')?O:"",typeof O=="number"?(L=O,P=.087):[L,P]=X[O]||X.side,U=1,tt()}function Rt(){F=Math.max(1,Tr.clientWidth),w=Math.max(1,Tr.clientHeight),n.aspect=F/w,n.updateProjectionMatrix();let O=Math.max(.62,Math.min(devicePixelRatio||1,2,Math.sqrt(24e5/(F*w))));t.setPixelRatio(O),t.setSize(F,w,!1),D=!0}function bt(){s.pose(x,f?u/f:0),r.updateMatrixWorld(!0);let O=["head","profile","portrait","cheek"].includes(y),wt=O||["haunch","quarter","elbow","axangle","tail","wave","seat"].includes(y),Lt=Math.sin(L),he=Math.cos(L),Ne=F>w&&window.innerHeight<=500,Zt=F<=620&&!Ne;d.visible=!!h&&y==="seat",d.visible&&d.position.setFromMatrixPosition(h.matrixWorld);let Qe=O&&m&&_;if(Qe)ht.setFromMatrixPosition(m.matrixWorld),z.setFromMatrixPosition(_.matrixWorld),xt.copy(ht).lerp(z,.465),xt.y+=.015;else if(O)xt.set(1.2,1.77,0);else if(y==="elbow"||y==="axangle")xt.set(.595,.92,0);else if(y==="haunch"||y==="quarter")xt.set(-.602,x==="Gallop"?1.058:1.11,0);else if(y==="tail")xt.set(-.973,1.256,0);else if(y==="wave")xt.set(-1.45,1.203,0);else if(y==="seat"&&h)xt.setFromMatrixPosition(h.matrixWorld);else{let kn={Stand:.01,Walk:-.035,Trot:-.076,Canter:-.105,Gallop:-.145},Fi={Stand:1.07,Walk:1.06,Trot:1.047,Canter:1.02,Gallop:.978};xt.set(kn[x],Fi[x],0)}!Qe&&y!=="seat"&&xt.multiplyScalar(c);let on=J&&pd.classList.contains("editing")&&matchMedia("(max-width:1109px),(max-height:669px)").matches,vn=on?F*.93:J?Math.max(150,F-(Zt?32:Ne?185:215)):F*.936,fn=on?w*.9:J?Math.max(100,w-(Zt?153:Ne?17:70)):w*.935,qe=Math.abs(Lt),An=x==="Walk"||x==="Stand"?2.47:x==="Trot"?2.46:x==="Gallop"?2.265:2.36,Si={Stand:3.22,Walk:3.3,Trot:3.58,Canter:3.83,Gallop:3.89}[x]*Math.abs(he)+.84*qe,Tn={haunch:1.37,quarter:1.53,elbow:.83,axangle:1.01,tail:.879,wave:1.2,seat:.856,profile:1.01,portrait:1.03,cheek:1.025}[y]||1.08,Nn=wt?Math.max(Tn*w/fn,(y==="wave"?1.76:O&&J&&Zt&&!on?Tn*.88:Tn*1.11)*w/vn):Math.max((An+(.21+.43*Math.abs(Math.sin(P)))*qe)*w/fn,Math.max(1.7,Si)*w/vn);O&&Zt&&J&&!on&&(xt.y+=Nn*c*Ws(139/w-.215,0,.094));let Cn=Nn*(wt?c:1.02)/(2*Math.tan(xv(n.fov)/2))/U;n.position.set(Lt*Math.cos(P),Math.sin(P),he*Math.cos(P)).multiplyScalar(Cn).add(xt),n.position.y=Math.max(.095,n.position.y),n.lookAt(xt),n.updateMatrixWorld(),d.visible&&d.quaternion.copy(n.quaternion),It.position.set(3.7,6.3,4.2).applyAxisAngle(Ce,L),ee.position.set(-2.1,3.1,-4.8).applyAxisAngle(Ce,L),fe.position.set(-4.5,1.25,1.5).applyAxisAngle(Ce,L),e.environmentRotation.y=L;let dn=f*Rr[x];pt.uniforms.stepM.value=dn?dn/(4*Math.max(2,Math.round(dn/.5))):.125,pt.uniforms.offset.value=u*Rr[x],pt.uniforms.closeup.value=wt?1:0,Wt.visible=!wt,p.forEach((kn,Fi)=>{kn&&Kt[Fi].setFromMatrixPosition(kn.matrixWorld)}),S(),t.render(e,n),Et(),D=!1}function ne(O){if(requestAnimationFrame(ne),it||document.hidden)return;let wt=v?(O-v)/1e3:0;v=O,M&&f&&(u=(u+b*Math.min(.16,wt))%f),(D||M)&&bt()}let Ot=new Map,Ut=0;function _e(O){if(!Ot.has(O.pointerId))return;let wt=Ot.get(O.pointerId),Lt=O.clientX-wt[0],he=O.clientY-wt[1];if(Ot.set(O.pointerId,[O.clientX,O.clientY]),Ot.size===2){let[[Ne,Zt],[Qe,on]]=[...Ot.values()],vn=Math.hypot(Qe-Ne,on-Zt);Ut&&vn&&(U=Ws(U*vn/Ut,.49,3.3)),Ut=vn}else L-=Lt*4.3/Math.max(320,F),P=Ws(P+he*1.75/Math.max(285,w),-.2,1.25),["head","profile","portrait","cheek","elbow","tail","wave","seat","axangle"].includes(y)||(y="orbit"),tt();D=!0}function Pt(O){Ot.delete(O.pointerId),Ut=0}i.addEventListener("pointerdown",O=>{Ot.set(O.pointerId,[O.clientX,O.clientY]),i.setPointerCapture(O.pointerId)}),i.addEventListener("pointermove",_e),["pointerup","pointercancel","lostpointercapture"].forEach(O=>i.addEventListener(O,Pt));function qt(O){U=Ws(U*O,.49,3.3),D=!0}i.addEventListener("wheel",O=>{O.preventDefault(),qt(Math.exp(-Ws(O.deltaY,-140,140)*.0015))},{passive:!1});let ce=O=>{f&&(M=!1,u=f*((Math.round(u/f*120)+O+120)%120)/120,tt())};Xe("prev").onclick=()=>ce(-1),Xe("next").onclick=()=>ce(1),Xe("minusBtn").onclick=()=>qt(1/1.18),Xe("plusBtn").onclick=()=>qt(1.18),Xe("resetBtn").onclick=()=>_t("side");let pe=()=>{M=!!(!M&&f),tt()},$t=ad((O,wt,Lt)=>{for(let he of un)he.parent.remove(he);un.length&&un[0].material.dispose(),un=[],s.replace(O,wt),c=wt.height/165;for(let he of Object.keys(fs))Rr[he]=fs[he][1]*c;Q&&rt(!0),tt(),it&&bt()},xh,O=>{O==="head"&&!["profile","portrait","cheek","head"].includes(y)&&_t("cheek"),(O==="coat"||O==="form")&&_t("side")});Ni("[data-hind]").forEach(O=>O.onclick=()=>_t(O.dataset.hind)),Ni("[data-head-view]").forEach(O=>O.onclick=()=>_t(O.dataset.headView)),Xe("focus").onchange=()=>{let O=Xe("focus").value;if(O==="haunch"||O==="quarter"){_t(O);return}if(O==="standChest"||O==="foldChest"){Gt(O==="standChest"?"Stand":"Gallop",!1),u=.95*f,_t("elbow"),Xe("focus").value=O;return}O==="elbow"||O==="wave"||O==="axangle"?(Gt("Gallop",!1),u=.5*f):O==="tail"?(Gt("Walk",!1),u=0):["profile","portrait","cheek","seat"].includes(O)&&Gt("Stand",!1),_t(O||"side")},Xe("togglePlay").onclick=pe,Xe("seek").addEventListener("input",O=>{M=!1,u=O.target.value/1e4*f,tt()}),Xe("meshBtn").onclick=()=>rt(!Q),Xe("boneBtn").onclick=()=>I(!Y),Ni("[data-mode]").forEach(O=>O.onclick=()=>Gt(O.dataset.mode,!0)),Ni("[data-rate]").forEach(O=>O.onclick=()=>{b=Number(O.dataset.rate),tt()}),Ni("[data-view]").forEach(O=>O.onclick=()=>_t(O.dataset.view)),document.addEventListener("visibilitychange",()=>v=0);let Ie=()=>document.fullscreenElement||document.webkitFullscreenElement,ve=document.documentElement,ze=ve.requestFullscreen||ve.webkitRequestFullscreen,V=document.exitFullscreen||document.webkitExitFullscreen;!ze||!V?Xe("fullscreen").style.display="none":(Xe("fullscreen").onclick=async()=>{try{await(Ie()?V.call(document):ze.call(ve))}catch{Xe("fullscreen").style.display="none"}},["fullscreenchange","webkitfullscreenchange"].forEach(O=>document.addEventListener(O,()=>{dd("#fullscreen use").setAttribute("href",Ie()?"#collapse":"#expand"),Rt()}))),document.addEventListener("keydown",O=>{if(O.metaKey||O.altKey||O.ctrlKey||["SELECT","INPUT","TEXTAREA"].includes(O.target.tagName))return;let wt=O.key.toLowerCase();if(O.target===Xe("seek")&&["arrowleft","arrowright"].includes(wt)||wt===" "&&O.target.tagName==="BUTTON"&&O.target.matches(":focus-visible"))return;let Lt={" ":pe,arrowleft:()=>ce(-1),arrowright:()=>ce(1),b:()=>I(!Y),w:()=>rt(!Q),r:()=>_t("side"),f:()=>Xe("fullscreen").click(),1:()=>_t("side"),2:()=>_t("angle"),3:()=>_t("head"),"+":()=>qt(1.2),"-":()=>qt(1/1.2)};Object.hasOwn(Lt,wt)&&(O.preventDefault(),Lt[wt]())}),new ResizeObserver(()=>{Rt(),it&&bt()}).observe(Tr),window.addEventListener("resize",Rt);let gt=O=>{J!==O&&(J=O,pd.classList.toggle("clean",!J),Rt())};window.inspectHorse=(O,wt,Lt="side",he=!0)=>(it=!0,gt(!!he),(Tr.clientWidth!==F||Tr.clientHeight!==w)&&Rt(),Gt(O,!1),Array.isArray(Lt)?(_t("cheek"),L=Lt[0],P=Lt[1],U=Lt[2]||1):_t(Lt),u=f*Ws(wt,0,1),bt(),{mode:O,duration:f,phase:u/(f||1),speed:Rr[O],width:F,height:w,joints:l.length,triangles:t.info.render.triangles}),window.horseLayers=(O=!1,wt=!1)=>{I(O),rt(wt),bt()},window.horseResume=()=>{it=!1,gt(!0),v=0,M=!!f,tt()};let At=()=>{it&&(it=!1,v=0,D=!0)};["pointerdown","keydown","wheel"].forEach(O=>document.addEventListener(O,At,{capture:!0,passive:!0})),Rt(),await $t,Gt("Stand",!1),u=0,_t("cheek"),bt(),_h.style.display="none",window.horseReady=!0,requestAnimationFrame(ne)}yv().catch(xh);})();
