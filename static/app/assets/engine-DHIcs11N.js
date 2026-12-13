import{a as e,i as t,r as n}from"./index-BVcFYrsI.js";var r=1e3,i=1001,a=1002,o=1003,s=1004,c=1005,l=1006,u=1007,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=1021,T=1022,E=1023,D=1024,O=1025,k=1026,ee=1027,A=1028,te=1029,j=1030,M=1031,N=1033,P=33776,ne=33777,re=33778,F=33779,ie=35840,ae=35841,oe=35842,I=35843,se=36196,ce=37492,le=37496,ue=37808,de=37809,fe=37810,pe=37811,me=37812,L=37813,he=37814,ge=37815,_e=37816,R=37817,ve=37818,z=37819,ye=37820,be=37821,xe=36492,Se=36494,Ce=36495,we=36283,Te=36284,Ee=36285,De=36286,Oe=2300,ke=2301,Ae=2302,je=2400,Me=2401,Ne=2402,Pe=3200,Fe=3201,Ie=`srgb`,Le=`srgb-linear`,Re=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=35048,Ue=2e3,We=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},Ge=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Ke=1234567,qe=Math.PI/180,Je=180/Math.PI;function Ye(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Ge[e&255]+Ge[e>>8&255]+Ge[e>>16&255]+Ge[e>>24&255]+`-`+Ge[t&255]+Ge[t>>8&255]+`-`+Ge[t>>16&15|64]+Ge[t>>24&255]+`-`+Ge[n&63|128]+Ge[n>>8&255]+`-`+Ge[n>>16&255]+Ge[n>>24&255]+Ge[r&255]+Ge[r>>8&255]+Ge[r>>16&255]+Ge[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function Xe(e,t){return(e%t+t)%t}function Ze(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Qe(e,t,n){return e===t?0:(n-e)/(t-e)}function $e(e,t,n){return(1-n)*e+n*t}function et(e,t,n,r){return $e(e,t,1-Math.exp(-n*r))}function tt(e,t=1){return t-Math.abs(Xe(e,t*2)-t)}function nt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function rt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function it(e,t){return e+Math.floor(Math.random()*(t-e+1))}function at(e,t){return e+Math.random()*(t-e)}function ot(e){return e*(.5-Math.random())}function st(e){e!==void 0&&(Ke=e);let t=Ke+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ct(e){return e*qe}function lt(e){return e*Je}function ut(e){return!(e&e-1)&&e!==0}function dt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function ft(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function pt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function mt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function ht(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var gt={DEG2RAD:qe,RAD2DEG:Je,generateUUID:Ye,clamp:B,euclideanModulo:Xe,mapLinear:Ze,inverseLerp:Qe,lerp:$e,damp:et,pingpong:tt,smoothstep:nt,smootherstep:rt,randInt:it,randFloat:at,randFloatSpread:ot,seededRandom:st,degToRad:ct,radToDeg:lt,isPowerOfTwo:ut,ceilPowerOfTwo:dt,floorPowerOfTwo:ft,setQuaternionFromProperEuler:pt,normalize:ht,denormalize:mt},V=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},H=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_t.makeScale(e,t)),this}rotate(e){return this.premultiply(_t.makeRotation(-e)),this}translate(e,t){return this.premultiply(_t.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_t=new H;function vt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bt(){let e=yt(`canvas`);return e.style.display=`block`,e}var xt={};function St(e){e in xt||(xt[e]=!0,console.warn(e))}function Ct(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}function wt(e){let t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tt(e){let t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Et=new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dt=new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ot(){let e={enabled:!0,workingColorSpace:Le,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=At(e.r),e.g=At(e.g),e.b=At(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=jt(e.r),e.g=jt(e.g),e.b=jt(e.b))),e},fromWorkingColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Re:this.spaces[e].transfer},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Le]:{primaries:t,whitePoint:r,transfer:Re,toXYZ:Et,fromXYZ:Dt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:Et,fromXYZ:Dt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),e}var kt=Ot();function At(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function jt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Mt,Nt=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mt===void 0&&(Mt=yt(`canvas`)),Mt.width=e.width,Mt.height=e.height;let n=Mt.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Mt}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=At(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(At(t[e]/255)*255):t[e]=At(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Pt=0,Ft=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pt++}),this.uuid=Ye(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(It(r[t].image)):e.push(It(r[t]))}else e=It(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function It(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Nt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var Lt=0,Rt=class e extends We{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=i,a=i,o=l,s=d,c=E,u=f,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lt++}),this.uuid=Ye(),this.name=``,this.source=new Ft(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=c,this.internalFormat=null,this.type=u,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case r:e.x-=Math.floor(e.x);break;case i:e.x=e.x<0?0:1;break;case a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case r:e.y-=Math.floor(e.y);break;case i:e.y=e.y<0?0:1;break;case a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=300,Rt.DEFAULT_ANISOTROPY=1;var zt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bt=class extends We{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:l,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let i=new Rt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);i.flipY=!1,i.generateMipmaps=n.generateMipmaps,i.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let e=0;e<a;e++)this.textures[e]=i.clone(),this.textures[e].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++)this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ft(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},Vt=class extends Bt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ht=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ut=class extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=o,this.minFilter=o,this.wrapR=i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gt.copy(this).projectOnVector(e),this.sub(Gt)}reflect(e){return this.sub(Gt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gt=new U,Kt=new Wt,qt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Yt):Yt.fromBufferAttribute(r,t),Yt.applyMatrix4(e.matrixWorld),this.expandByPoint(Yt);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Xt.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Xt.copy(e.boundingBox)),Xt.applyMatrix4(e.matrixWorld),this.union(Xt)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yt),Yt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rn),an.subVectors(this.max,rn),Zt.subVectors(e.a,rn),Qt.subVectors(e.b,rn),$t.subVectors(e.c,rn),en.subVectors(Qt,Zt),tn.subVectors($t,Qt),nn.subVectors(Zt,$t);let t=[0,-en.z,en.y,0,-tn.z,tn.y,0,-nn.z,nn.y,en.z,0,-en.x,tn.z,0,-tn.x,nn.z,0,-nn.x,-en.y,en.x,0,-tn.y,tn.x,0,-nn.y,nn.x,0];return!cn(t,Zt,Qt,$t,an)||(t=[1,0,0,0,1,0,0,0,1],!cn(t,Zt,Qt,$t,an))?!1:(on.crossVectors(en,tn),t=[on.x,on.y,on.z],cn(t,Zt,Qt,$t,an))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Jt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Jt=[new U,new U,new U,new U,new U,new U,new U,new U],Yt=new U,Xt=new qt,Zt=new U,Qt=new U,$t=new U,en=new U,tn=new U,nn=new U,rn=new U,an=new U,on=new U,sn=new U;function cn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){sn.fromArray(e,a);let o=i.x*Math.abs(sn.x)+i.y*Math.abs(sn.y)+i.z*Math.abs(sn.z),s=t.dot(sn),c=n.dot(sn),l=r.dot(sn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ln=new qt,un=new U,dn=new U,fn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ln.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;un.subVectors(e,this.center);let t=un.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(un,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(un.copy(e.center).add(dn)),this.expandByPoint(un.copy(e.center).sub(dn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new U,mn=new U,hn=new U,gn=new U,_n=new U,vn=new U,yn=new U,bn=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){mn.copy(e).add(t).multiplyScalar(.5),hn.copy(t).sub(e).normalize(),gn.copy(this.origin).sub(mn);let i=e.distanceTo(t)*.5,a=-this.direction.dot(hn),o=gn.dot(this.direction),s=-gn.dot(hn),c=gn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(mn).addScaledVector(hn,d),f}intersectSphere(e,t){pn.subVectors(e.center,this.origin);let n=pn.dot(this.direction),r=pn.dot(pn)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,n,r,i){_n.subVectors(t,e),vn.subVectors(n,e),yn.crossVectors(_n,vn);let a=this.direction.dot(yn),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;gn.subVectors(this.origin,e);let s=o*this.direction.dot(vn.crossVectors(gn,vn));if(s<0)return null;let c=o*this.direction.dot(_n.cross(gn));if(c<0||s+c>a)return null;let l=-o*gn.dot(yn);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},W=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/xn.setFromMatrixColumn(e,0).length(),i=1/xn.setFromMatrixColumn(e,1).length(),a=1/xn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cn,e,wn)}lookAt(e,t,n){let r=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Tn.crossVectors(n,Dn),Tn.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Tn.crossVectors(n,Dn)),Tn.normalize(),En.crossVectors(Dn,Tn),r[0]=Tn.x,r[4]=En.x,r[8]=Dn.x,r[1]=Tn.y,r[5]=En.y,r[9]=Dn.y,r[2]=Tn.z,r[6]=En.z,r[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],ee=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*ee+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*O+s*te+c*P,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*ee+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*O+d*te+f*P,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*ee+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*O+h*te+g*P,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*ee+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*O+y*te+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=xn.set(r[0],r[1],r[2]).length(),a=xn.set(r[4],r[5],r[6]).length(),o=xn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],Sn.copy(this);let s=1/i,c=1/a,l=1/o;return Sn.elements[0]*=s,Sn.elements[1]*=s,Sn.elements[2]*=s,Sn.elements[4]*=c,Sn.elements[5]*=c,Sn.elements[6]*=c,Sn.elements[8]*=l,Sn.elements[9]*=l,Sn.elements[10]*=l,t.setFromRotationMatrix(Sn),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Ue){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xn=new U,Sn=new W,Cn=new U(0,0,0),wn=new U(1,1,1),Tn=new U,En=new U,Dn=new U,On=new W,kn=new Wt,An=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return On.makeRotationFromQuaternion(e),this.setFromRotationMatrix(On,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kn.setFromEuler(this),this.setFromQuaternion(kn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER=`XYZ`;var jn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Mn=0,Nn=new U,Pn=new Wt,Fn=new W,In=new U,Ln=new U,Rn=new U,zn=new Wt,Bn=new U(1,0,0),Vn=new U(0,1,0),Hn=new U(0,0,1),Un={type:`added`},Wn={type:`removed`},Gn={type:`childadded`,child:null},Kn={type:`childremoved`,child:null},qn=class e extends We{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mn++}),this.uuid=Ye(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new An,r=new Wt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new H}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.multiply(Pn),this}rotateOnWorldAxis(e,t){return Pn.setFromAxisAngle(e,t),this.quaternion.premultiply(Pn),this}rotateX(e){return this.rotateOnAxis(Bn,e)}rotateY(e){return this.rotateOnAxis(Vn,e)}rotateZ(e){return this.rotateOnAxis(Hn,e)}translateOnAxis(e,t){return Nn.copy(e).applyQuaternion(this.quaternion),this.position.add(Nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bn,e)}translateY(e){return this.translateOnAxis(Vn,e)}translateZ(e){return this.translateOnAxis(Hn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?In.copy(e):In.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ln.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(Ln,In,this.up):Fn.lookAt(In,Ln,this.up),this.quaternion.setFromRotationMatrix(Fn),r&&(Fn.extractRotation(r.matrixWorld),Pn.setFromRotationMatrix(Fn),this.quaternion.premultiply(Pn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Un),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wn),Kn.child=e,this.dispatchEvent(Kn),Kn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Un),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,e,Rn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ln,zn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};qn.DEFAULT_UP=new U(0,1,0),qn.DEFAULT_MATRIX_AUTO_UPDATE=!0,qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new U,Yn=new U,Xn=new U,Zn=new U,Qn=new U,$n=new U,er=new U,tr=new U,nr=new U,rr=new U,ir=new zt,ar=new zt,or=new zt,sr=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Jn.subVectors(e,t),r.cross(Jn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Jn.subVectors(r,t),Yn.subVectors(n,t),Xn.subVectors(e,t);let a=Jn.dot(Jn),o=Jn.dot(Yn),s=Jn.dot(Xn),c=Yn.dot(Yn),l=Yn.dot(Xn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Zn)!==null&&Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Zn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Zn.x),s.addScaledVector(a,Zn.y),s.addScaledVector(o,Zn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ir.setScalar(0),ar.setScalar(0),or.setScalar(0),ir.fromBufferAttribute(e,t),ar.fromBufferAttribute(e,n),or.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ir,i.x),a.addScaledVector(ar,i.y),a.addScaledVector(or,i.z),a}static isFrontFacing(e,t,n,r){return Jn.subVectors(n,t),Yn.subVectors(e,t),Jn.cross(Yn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Jn.cross(Yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Qn.subVectors(r,n),$n.subVectors(i,n),tr.subVectors(e,n);let s=Qn.dot(tr),c=$n.dot(tr);if(s<=0&&c<=0)return t.copy(n);nr.subVectors(e,r);let l=Qn.dot(nr),u=$n.dot(nr);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Qn,a);rr.subVectors(e,i);let f=Qn.dot(rr),p=$n.dot(rr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector($n,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return er.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(er,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Qn,a).addScaledVector($n,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cr={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},lr={h:0,s:0,l:0},ur={h:0,s:0,l:0};function dr(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ie){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=kt.workingColorSpace){if(e=Xe(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=dr(i,r,e+1/3),this.g=dr(i,r,e),this.b=dr(i,r,e-1/3)}return kt.toWorkingColorSpace(this,r),this}setStyle(e,t=Ie){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ie){let n=cr[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=At(e.r),this.g=At(e.g),this.b=At(e.b),this}copyLinearToSRGB(e){return this.r=jt(e.r),this.g=jt(e.g),this.b=jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ie){return kt.fromWorkingColorSpace(fr.copy(this),e),Math.round(B(fr.r*255,0,255))*65536+Math.round(B(fr.g*255,0,255))*256+Math.round(B(fr.b*255,0,255))}getHexString(e=Ie){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(fr.copy(this),t);let n=fr.r,r=fr.g,i=fr.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(fr.copy(this),t),e.r=fr.r,e.g=fr.g,e.b=fr.b,e}getStyle(e=Ie){kt.fromWorkingColorSpace(fr.copy(this),e);let t=fr.r,n=fr.g,r=fr.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(ur);let n=$e(lr.h,ur.h,t),r=$e(lr.s,ur.s,t),i=$e(lr.l,ur.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fr=new G;G.NAMES=cr;var pr=0,mr=class extends We{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=Ye(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn(`Material: onBuild() has been removed.`)}},hr=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gr=new U,_r=new V,vr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=v,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXY(t,_r.x,_r.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix3(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyMatrix4(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.applyNormalMatrix(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gr.fromBufferAttribute(this,t),gr.transformDirection(e),this.setXYZ(t,gr.x,gr.y,gr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=mt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mt(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mt(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mt(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),r=ht(r,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},yr=class extends vr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},br=class extends vr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends vr{constructor(e,t,n){super(new Float32Array(e),t,n)}},xr=0,Sr=new W,Cr=new qn,wr=new U,Tr=new qt,Er=new qt,Dr=new U,Or=class e extends We{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=Ye(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(vt(e)?br:yr)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sr.makeRotationFromQuaternion(e),this.applyMatrix4(Sr),this}rotateX(e){return Sr.makeRotationX(e),this.applyMatrix4(Sr),this}rotateY(e){return Sr.makeRotationY(e),this.applyMatrix4(Sr),this}rotateZ(e){return Sr.makeRotationZ(e),this.applyMatrix4(Sr),this}translate(e,t,n){return Sr.makeTranslation(e,t,n),this.applyMatrix4(Sr),this}scale(e,t,n){return Sr.makeScale(e,t,n),this.applyMatrix4(Sr),this}lookAt(e){return Cr.lookAt(e),Cr.updateMatrix(),this.applyMatrix4(Cr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&console.warn(`THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(this.boundingBox.min,Tr.min),this.boundingBox.expandByPoint(Dr),Dr.addVectors(this.boundingBox.max,Tr.max),this.boundingBox.expandByPoint(Dr)):(this.boundingBox.expandByPoint(Tr.min),this.boundingBox.expandByPoint(Tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(Tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Er.setFromBufferAttribute(n),this.morphTargetsRelative?(Dr.addVectors(Tr.min,Er.min),Tr.expandByPoint(Dr),Dr.addVectors(Tr.max,Er.max),Tr.expandByPoint(Dr)):(Tr.expandByPoint(Er.min),Tr.expandByPoint(Er.max))}Tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Dr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Dr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Dr.fromBufferAttribute(a,t),o&&(wr.fromBufferAttribute(e,t),Dr.add(wr)),r=Math.max(r,n.distanceToSquared(Dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new vr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let c=new U,l=new U,u=new U,d=new V,f=new V,p=new V,m=new U,h=new U;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new U,y=new U,b=new U,x=new U;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new vr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dr.fromBufferAttribute(e,t),Dr.normalize(),e.setXYZ(t,Dr.x,Dr.y,Dr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new vr(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},kr=new W,Ar=new bn,jr=new fn,Mr=new U,Nr=new U,Pr=new U,Fr=new U,Ir=new U,Lr=new U,Rr=new U,zr=new U,q=class extends qn{constructor(e=new Or,t=new hr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Lr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ir.fromBufferAttribute(s,e),a?Lr.addScaledVector(Ir,r):Lr.addScaledVector(Ir.sub(t),r))}t.add(Lr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),Ar.copy(e.ray).recast(e.near),jr.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(jr,Mr)===null||Ar.origin.distanceToSquared(Mr)>(e.far-e.near)**2)||(kr.copy(i).invert(),Ar.copy(e.ray).applyMatrix4(kr),(n.boundingBox===null||Ar.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ar)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Vr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Vr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Vr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Vr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Br(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;zr.copy(s),zr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(zr);return l<n.near||l>n.far?null:{distance:l,point:zr.clone(),object:e}}function Vr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Nr),e.getVertexPosition(c,Pr),e.getVertexPosition(l,Fr);let u=Br(e,t,n,r,Nr,Pr,Fr,Rr);if(u){let e=new U;sr.getBarycoord(Rr,Nr,Pr,Fr,e),i&&(u.uv=sr.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=sr.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=sr.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};sr.getNormal(Nr,Pr,Fr,t.normal),u.face=t,u.barycoord=e}return u}var Hr=class e extends Or{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ur(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function Wr(e){let t={};for(let n=0;n<e.length;n++){let r=Ur(e[n]);for(let e in r)t[e]=r[e]}return t}function Gr(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Kr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:kt.workingColorSpace}var qr={clone:Ur,merge:Wr},Jr=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xr=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jr,this.fragmentShader=Yr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=Gr(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Zr=class extends qn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=Ue}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qr=new U,$r=new V,ei=new V,ti=class extends Zr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Je*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qe*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Je*2*Math.atan(Math.tan(qe*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,$r,ei),t.subVectors(ei,$r)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qe*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ni=-90,ri=1,ii=class extends qn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ti(ni,ri,e,t);r.layers=this.layers,this.add(r);let i=new ti(ni,ri,e,t);i.layers=this.layers,this.add(i);let a=new ti(ni,ri,e,t);a.layers=this.layers,this.add(a);let o=new ti(ni,ri,e,t);o.layers=this.layers,this.add(o);let s=new ti(ni,ri,e,t);s.layers=this.layers,this.add(s);let c=new ti(ni,ri,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ai=class extends Rt{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oi=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ai(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?l:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hr(5,5,5),i=new Xr({name:`CubemapFromEquirect`,uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=l),new ii(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},si=class extends qn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=class extends Rt{constructor(e=null,t=1,n=1,r,i,a,s,c,l=o,u=o,d,f){super(null,a,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},li=class extends vr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ui=new W,di=new W,fi=[],pi=new qt,mi=new W,hi=new q,gi=new fn,_i=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,mi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),pi.copy(e.boundingBox).applyMatrix4(ui),this.boundingBox.union(pi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ui),gi.copy(e.boundingSphere).applyMatrix4(ui),this.boundingSphere.union(gi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hi.geometry=this.geometry,hi.material=this.material,hi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gi.copy(this.boundingSphere),gi.applyMatrix4(n),e.ray.intersectsSphere(gi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ui),di.multiplyMatrices(n,ui),hi.matrixWorld=di,hi.raycast(e,fi);for(let e=0,n=fi.length;e<n;e++){let n=fi[e];n.instanceId=i,n.object=this,t.push(n)}fi.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(r*this.count),r,this.count,A,v));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;i[s]=o,i.set(n,s+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},vi=new U,yi=new U,bi=new H,xi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=vi.subVectors(n,t).cross(yi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vi),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bi.getNormalMatrix(e),r=this.coplanarPoint(vi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new fn,Ci=new U,wi=class{constructor(e=new xi,t=new xi,n=new xi,r=new xi,i=new xi,a=new xi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ci.x=r.normal.x>0?e.max.x:e.min.x,Ci.y=r.normal.y>0?e.max.y:e.min.y,Ci.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ci)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ti=class extends mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ei=new U,Di=new U,Oi=new W,ki=new bn,Ai=new fn,ji=new U,Mi=new U,Ni=class extends qn{constructor(e=new Or,t=new Ti){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ei.fromBufferAttribute(t,e-1),Di.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ei.distanceTo(Di);e.setAttribute(`lineDistance`,new K(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ai.copy(n.boundingSphere),Ai.applyMatrix4(r),Ai.radius+=i,e.ray.intersectsSphere(Ai)===!1)return;Oi.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Oi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Pi(this,e,ki,s,n,r);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Pi(this,e,ki,s,i,a);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Pi(this,e,ki,s,i,i+1);n&&t.push(n)}if(this.isLineLoop){let i=Pi(this,e,ki,s,r-1,n);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Pi(e,t,n,r,i,a){let o=e.geometry.attributes.position;if(Ei.fromBufferAttribute(o,i),Di.fromBufferAttribute(o,a),n.distanceSqToSegment(Ei,Di,ji,Mi)>r)return;ji.applyMatrix4(e.matrixWorld);let s=t.ray.origin.distanceTo(ji);if(!(s<t.near||s>t.far))return{distance:s,point:Mi.clone().applyMatrix4(e.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:e}}var Fi=new U,Ii=new U,Li=class extends Ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Fi.fromBufferAttribute(t,e),Ii.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Fi.distanceTo(Ii);e.setAttribute(`lineDistance`,new K(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},J=class extends qn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ri=class extends Rt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zi=class extends Rt{constructor(e,t,n,r,i,a,s,c,l,u=k){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&u===1026&&(n=_),n===void 0&&u===1027&&(n=S),super(null,r,i,a,s,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s===void 0?o:s,this.minFilter=c===void 0?o:c,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200}getPoint(){return console.warn(`THREE.Curve: .getPoint() not implemented.`),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new U);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new U,r=[],i=[],a=[],o=new U,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vi=class extends Bi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hi=class extends Vi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Ui(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Wi=new U,Gi=new Ui,Ki=new Ui,qi=new Ui,Ji=class extends Bi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Wi.subVectors(r[0],r[1]).add(r[0]),c=Wi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Wi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Wi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Gi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ki.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),qi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Gi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ki.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),qi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Gi.calc(s),Ki.calc(s),qi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Xi(e,t){let n=1-e;return n*n*t}function Zi(e,t){return 2*(1-e)*e*t}function Qi(e,t){return e*e*t}function $i(e,t,n,r){return Xi(e,t)+Zi(e,n)+Qi(e,r)}function ea(e,t){let n=1-e;return n*n*n*t}function ta(e,t){let n=1-e;return 3*n*n*e*t}function na(e,t){return 3*(1-e)*e*e*t}function ra(e,t){return e*e*e*t}function ia(e,t,n,r,i){return ea(e,t)+ta(e,n)+na(e,r)+ra(e,i)}var aa=class extends Bi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,i.x,a.x,o.x),ia(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends Bi{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ia(e,r.x,i.x,a.x,o.x),ia(e,r.y,i.y,a.y,o.y),ia(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Bi{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends Bi{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends Bi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set($i(e,r.x,i.x,a.x),$i(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Bi{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set($i(e,r.x,i.x,a.x),$i(e,r.y,i.y,a.y),$i(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Bi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Yi(o,s.x,c.x,l.x,u.x),Yi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},fa=Object.freeze({__proto__:null,ArcCurve:Hi,CatmullRomCurve3:Ji,CubicBezierCurve:aa,CubicBezierCurve3:oa,EllipseCurve:Vi,LineCurve:sa,LineCurve3:ca,QuadraticBezierCurve:la,QuadraticBezierCurve3:ua,SplineCurve:da}),pa=class extends Bi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new fa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new fa[n.type]().fromJSON(n))}return this}},ma=class extends pa{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sa(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new la(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new aa(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new da([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Vi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ha=class e extends Or{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ga=class e extends Or{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_a=class e extends ga{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class e extends Or{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.details)}},ya=new U,ba=new U,xa=new U,Sa=new sr,Ca=class extends Or{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=1e4,r=Math.cos(qe*t),i=e.getIndex(),a=e.getAttribute(`position`),o=i?i.count:a.count,s=[0,0,0],c=[`a`,`b`,`c`],l=[,,,],u={},d=[];for(let e=0;e<o;e+=3){i?(s[0]=i.getX(e),s[1]=i.getX(e+1),s[2]=i.getX(e+2)):(s[0]=e,s[1]=e+1,s[2]=e+2);let{a:t,b:o,c:f}=Sa;if(t.fromBufferAttribute(a,s[0]),o.fromBufferAttribute(a,s[1]),f.fromBufferAttribute(a,s[2]),Sa.getNormal(xa),l[0]=`${Math.round(t.x*n)},${Math.round(t.y*n)},${Math.round(t.z*n)}`,l[1]=`${Math.round(o.x*n)},${Math.round(o.y*n)},${Math.round(o.z*n)}`,l[2]=`${Math.round(f.x*n)},${Math.round(f.y*n)},${Math.round(f.z*n)}`,l[0]!==l[1]&&l[1]!==l[2]&&l[2]!==l[0])for(let e=0;e<3;e++){let t=(e+1)%3,n=l[e],i=l[t],a=Sa[c[e]],o=Sa[c[t]],f=`${n}_${i}`,p=`${i}_${n}`;p in u&&u[p]?(xa.dot(u[p].normal)<=r&&(d.push(a.x,a.y,a.z),d.push(o.x,o.y,o.z)),u[p]=null):f in u||(u[f]={index0:s[e],index1:s[t],normal:xa.clone()})}}for(let e in u)if(u[e]){let{index0:t,index1:n}=u[e];ya.fromBufferAttribute(a,t),ba.fromBufferAttribute(a,n),d.push(ya.x,ya.y,ya.z),d.push(ba.x,ba.y,ba.z)}this.setAttribute(`position`,new K(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},wa=class extends ma{constructor(e){super(e),this.uuid=Ye(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ma().fromJSON(n))}return this}},Ta={triangulate:function(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Ea(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l,u,d,f,p;if(r&&(a=Na(e,t,a,n)),e.length>80*n){s=l=e[0],c=u=e[1];for(let t=n;t<i;t+=n)d=e[t],f=e[t+1],d<s&&(s=d),f<c&&(c=f),d>l&&(l=d),f>u&&(u=f);p=Math.max(l-s,u-c),p=p===0?0:32767/p}return Oa(a,o,n,s,c,p,0),o}};function Ea(e,t,n,r,i){let a,o;if(i===no(e,t,n,r)>0)for(a=t;a<n;a+=r)o=$a(a,e[a],e[a+1],o);else for(a=n-r;a>=t;a-=r)o=$a(a,e[a],e[a+1],o);return o&&Ga(o,o.next)&&(eo(o),o=o.next),o}function Da(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ga(n,n.next)||Wa(n.prev,n,n.next)===0)){if(eo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Oa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ra(e,r,i,a);let s=e,c,l;for(;e.prev!==e.next;)if(c=e.prev,l=e.next,a?Aa(e,r,i,a):ka(e))t.push(c.i/n|0),t.push(e.i/n|0),t.push(l.i/n|0),eo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ja(Da(e),t,n),Oa(e,t,n,r,i,a,2)):o===2&&Ma(e,t,n,r,i,a):Oa(Da(e),t,n,r,i,a,1);break}}function ka(e){let t=e.prev,n=e,r=e.next;if(Wa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=i<a?i<o?i:o:a<o?a:o,d=s<c?s<l?s:l:c<l?c:l,f=i>a?i>o?i:o:a>o?a:o,p=s>c?s>l?s:l:c>l?c:l,m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ha(i,s,a,c,o,l,m.x,m.y)&&Wa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Aa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Wa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=s<c?s<l?s:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,h=s>c?s>l?s:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,_=Ba(p,m,t,n,r),v=Ba(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ha(s,u,c,d,l,f,y.x,y.y)&&Wa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ha(s,u,c,d,l,f,b.x,b.y)&&Wa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ha(s,u,c,d,l,f,y.x,y.y)&&Wa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ha(s,u,c,d,l,f,b.x,b.y)&&Wa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ja(e,t,n){let r=e;do{let i=r.prev,a=r.next.next;!Ga(i,a)&&Ka(i,r,r.next,a)&&Xa(i,a)&&Xa(a,i)&&(t.push(i.i/n|0),t.push(r.i/n|0),t.push(a.i/n|0),eo(r),eo(r.next),r=e=a),r=r.next}while(r!==e);return Da(r)}function Ma(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ua(o,e)){let s=Qa(o,e);o=Da(o,o.next),s=Da(s,s.next),Oa(o,t,n,r,i,a,0),Oa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Na(e,t,n,r){let i=[],a,o,s,c,l;for(a=0,o=t.length;a<o;a++)s=t[a]*r,c=a<o-1?t[a+1]*r:e.length,l=Ea(e,s,c,r,!1),l===l.next&&(l.steiner=!0),i.push(Va(l));for(i.sort(Pa),a=0;a<i.length;a++)n=Fa(i[a],n);return n}function Pa(e,t){return e.x-t.x}function Fa(e,t){let n=Ia(e,t);if(!n)return t;let r=Qa(n,e);return Da(r,r.next),Da(n,n.next)}function Ia(e,t){let n=t,r=-1/0,i,a=e.x,o=e.y;do{if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){let e=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=a&&e>r&&(r=e,i=n.x<n.next.x?n:n.next,e===a))return i}n=n.next}while(n!==t);if(!i)return null;let s=i,c=i.x,l=i.y,u=1/0,d;n=i;do a>=n.x&&n.x>=c&&a!==n.x&&Ha(o<l?a:r,o,c,l,o<l?r:a,o,n.x,n.y)&&(d=Math.abs(o-n.y)/(a-n.x),Xa(n,e)&&(d<u||d===u&&(n.x>i.x||n.x===i.x&&La(i,n)))&&(i=n,u=d)),n=n.next;while(n!==s);return i}function La(e,t){return Wa(e.prev,e,t.prev)<0&&Wa(t.next,e,e.next)<0}function Ra(e,t,n,r){let i=e;do i.z===0&&(i.z=Ba(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,za(i)}function za(e){let t,n,r,i,a,o,s,c,l=1;do{for(n=e,e=null,a=null,o=0;n;){for(o++,r=n,s=0,t=0;t<l&&(s++,r=r.nextZ,r);t++);for(c=l;s>0||c>0&&r;)s!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,s--):(i=r,r=r.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;n=r}a.nextZ=null,l*=2}while(o>1);return e}function Ba(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Va(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ha(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ua(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ya(e,t)&&(Xa(e,t)&&Xa(t,e)&&Za(e,t)&&(Wa(e.prev,e,t.prev)||Wa(e,t.prev,t))||Ga(e,t)&&Wa(e.prev,e,e.next)>0&&Wa(t.prev,t,t.next)>0)}function Wa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ga(e,t){return e.x===t.x&&e.y===t.y}function Ka(e,t,n,r){let i=Ja(Wa(e,t,n)),a=Ja(Wa(e,t,r)),o=Ja(Wa(n,r,e)),s=Ja(Wa(n,r,t));return!!(i!==a&&o!==s||i===0&&qa(e,n,t)||a===0&&qa(e,r,t)||o===0&&qa(n,e,r)||s===0&&qa(n,t,r))}function qa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ja(e){return e>0?1:e<0?-1:0}function Ya(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ka(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Xa(e,t){return Wa(e.prev,e,e.next)<0?Wa(e,t,e.next)>=0&&Wa(e,e.prev,t)>=0:Wa(e,t,e.prev)<0||Wa(e,e.next,t)<0}function Za(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Qa(e,t){let n=new to(e.i,e.x,e.y),r=new to(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function $a(e,t,n,r){let i=new to(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function eo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function to(e,t,n){this.i=e,this.x=t,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function no(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var ro=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];io(e),ao(n,e);let a=e.length;t.forEach(io);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,ao(n,t[e]);let o=Ta.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function io(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function ao(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var oo=class e extends Or{constructor(e=new wa([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?so:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new U,b=new U,x=new U),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!ro.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];ro.isClockWise(t)&&(w[e]=t.reverse())}}let T=ro.triangulateShape(C,w),E=C;for(let e=0,t=w.length;e<t;e++){let t=w[e];C=C.concat(t)}function D(e,t,n){return t||console.error(`THREE.ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let O=C.length,k=T.length;function ee(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let A=[];for(let e=0,t=E.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),A[e]=ee(E[e],E[n],E[r]);let te=[],j,M=A.concat();for(let e=0,t=w.length;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=ee(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}for(let e=0;e<p;e++){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],A[e],r);F(t.x,t.y,-n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],j[e],r);F(i.x,i.y,-n)}}}let N=d+f;for(let e=0;e<O;e++){let t=l?D(C[e],M[e],N):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),F(x.x,x.y,x.z)):F(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<O;t++){let n=l?D(C[t],M[t],N):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),F(x.x,x.y,x.z)):F(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=E.length;e<t;e++){let t=D(E[e],A[e],r);F(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=D(t[e],j[e],r);_?F(i.x,i.y+g[s-1].y,g[s-1].x+n):F(i.x,i.y,c+n)}}}P(),ne();function P(){let e=r.length/3;if(l){let e=0,t=O*e;for(let e=0;e<k;e++){let n=T[e];ie(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=O*e;for(let e=0;e<k;e++){let n=T[e];ie(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<k;e++){let t=T[e];ie(t[2],t[1],t[0])}for(let e=0;e<k;e++){let t=T[e];ie(t[0]+O*s,t[1]+O*s,t[2]+O*s)}}n.addGroup(e,r.length/3-e,0)}function ne(){let e=r.length/3,t=0;re(E,t),t+=E.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=O*e,a=O*(e+1);ae(t+r+n,t+i+n,t+i+a,t+r+a)}}}function F(e,t,n){a.push(e),a.push(t),a.push(n)}function ie(e,t,i){oe(e),oe(t),oe(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function ae(e,t,i,a){oe(e),oe(t),oe(a),oe(t),oe(i),oe(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function oe(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return co(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new fa[i.type]().fromJSON(i)),new e(r,t.options)}},so={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function co(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var lo=class e extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},uo=class e extends va{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fo=class e extends Or{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},po=class e extends Or{constructor(e=new wa([new V(0,.5),new V(-.5,-.5),new V(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new K(r,3)),this.setAttribute(`normal`,new K(i,3)),this.setAttribute(`uv`,new K(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;ro.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];ro.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=ro.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return mo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function mo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var ho=class e extends Or{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},go=class e extends Or{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new U,u=new U,d=new U;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new K(o,3)),this.setAttribute(`normal`,new K(s,3)),this.setAttribute(`uv`,new K(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},_o=class extends mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vo=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Pe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bo(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function xo(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var So=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Co=class extends So{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:je,endingEnd:je}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Me:i=e,o=2*t-n;break;case Ne:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Me:a=e,s=2*n-t;break;case Ne:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},wo=class extends So{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},To=class extends So{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Eo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=bo(t,this.TimeBufferType),this.values=bo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:bo(e.times,Array),values:bo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Co(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oe:t=this.InterpolantFactoryMethodDiscrete;break;case ke:t=this.InterpolantFactoryMethodLinear;break;case Ae:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oe;case this.InterpolantFactoryMethodLinear:return ke;case this.InterpolantFactoryMethodSmooth:return Ae}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&xo(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ae,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};Eo.prototype.TimeBufferType=Float32Array,Eo.prototype.ValueBufferType=Float32Array,Eo.prototype.DefaultInterpolation=ke;var Do=class extends Eo{constructor(e,t,n){super(e,t,n)}};Do.prototype.ValueTypeName=`bool`,Do.prototype.ValueBufferType=Array,Do.prototype.DefaultInterpolation=Oe,Do.prototype.InterpolantFactoryMethodLinear=void 0,Do.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Eo{};Oo.prototype.ValueTypeName=`color`;var ko=class extends Eo{};ko.prototype.ValueTypeName=`number`;var Ao=class extends So{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Wt.slerpFlat(i,0,a,c-o,a,c,s);return i}},jo=class extends Eo{InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName=`quaternion`,jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends Eo{constructor(e,t,n){super(e,t,n)}};Mo.prototype.ValueTypeName=`string`,Mo.prototype.ValueBufferType=Array,Mo.prototype.DefaultInterpolation=Oe,Mo.prototype.InterpolantFactoryMethodLinear=void 0,Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Eo{};No.prototype.ValueTypeName=`vector`;var Po={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Fo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null}}},Io=class{constructor(e){this.manager=e===void 0?Fo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Io.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Lo=class extends Io{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Po.get(e);if(a!==void 0)return i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0),a;let o=yt(`img`);function s(){l(),Po.add(e,this),t&&t(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),i.manager.itemStart(e),o.src=e,o}},Ro=class extends Io{constructor(e){super(e)}load(e,t,n,r){let i=new Rt,a=new Lo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},zo=class extends qn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bo=class extends zo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vo=new W,Ho=new U,Uo=new U,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ho.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ho),Uo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uo),t.updateMatrixWorld(),Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Go=class extends Zr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ko=class extends Wo{constructor(){super(new Go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qo=class extends zo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new Ko}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jo=class extends Or{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Yo=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Xo=`\\[\\]\\.:\\/`,Zo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Qo=`[^\\[\\]\\.:\\/]`,$o=`[^`+Xo.replace(`\\.`,``)+`]`,es=`((?:WC+[\\/:])*)`.replace(`WC`,Qo),ts=`(WCOD+)?`.replace(`WCOD`,$o),ns=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Qo),rs=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Qo),is=RegExp(`^`+es+ts+ns+rs+`$`),as=[`material`,`materials`,`bones`,`map`],os=class{constructor(e,t,n){let r=n||ss.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ss=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Zo,``)}static parseTrackName(e){let t=is.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);as.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ss.Composite=os,ss.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ss.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ss.prototype.GetterByBindingType=[ss.prototype._getValue_direct,ss.prototype._getValue_array,ss.prototype._getValue_arrayElement,ss.prototype._getValue_toArray],ss.prototype.SetterByBindingTypeAndVersioning=[[ss.prototype._setValue_direct,ss.prototype._setValue_direct_setNeedsUpdate,ss.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ss.prototype._setValue_array,ss.prototype._setValue_array_setNeedsUpdate,ss.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ss.prototype._setValue_arrayElement,ss.prototype._setValue_arrayElement_setNeedsUpdate,ss.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ss.prototype._setValue_fromArray,ss.prototype._setValue_fromArray_setNeedsUpdate,ss.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function cs(e,t,n,r){let i=ls(r);switch(n){case w:case D:return e*t;case O:return e*t*2;case A:case te:return e*t/i.components*i.byteLength;case j:case M:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case N:return e*t*4/i.components*i.byteLength;case P:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case I:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case L:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ye:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case xe:case Se:case Ce:return Math.ceil(e/4)*Math.ceil(t/4)*16;case we:case Te:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ls(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`171`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`171`);function us(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ds(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},X={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new H}},envmap:{envMap:{value:null},envMapRotation:{value:new H},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new H},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0},uvTransform:{value:new H}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new H},alphaMap:{value:null},alphaMapTransform:{value:new H},alphaTest:{value:0}}},fs={basic:{uniforms:Wr([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Wr([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Wr([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Wr([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Wr([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new G(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Wr([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Wr([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Wr([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Wr([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Wr([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Wr([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new H}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distanceRGBA:{uniforms:Wr([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distanceRGBA_vert,fragmentShader:Y.distanceRGBA_frag},shadow:{uniforms:Wr([X.lights,X.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};fs.physical={uniforms:Wr([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new H},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new H},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new H},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new H},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new H},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new H},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new H}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var ps={r:0,b:0,g:0},ms=new An,hs=new W;function gs(e,t,n,r,i,a,o){let s=new G(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new q(new Hr(1,1,1),new Xr({name:`BackgroundCubeMaterial`,uniforms:Ur(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),ms.copy(n.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hs.makeRotationFromEuler(ms)),u.material.toneMapped=kt.getTransfer(r.colorSpace)!==ze,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new q(new fo(2,2),new Xr({name:`BackgroundMaterial`,uniforms:Ur(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=kt.getTransfer(r.colorSpace)!==ze,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(ps,Kr(e)),r.buffers.color.setClear(ps.r,ps.g,ps.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function _s(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function vs(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function ys(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(console.warn(`THREE.WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reverseDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function bs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new xi,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function xs(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new oi(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ss=4,Cs=[.125,.215,.35,.446,.526,.582],ws=20,Ts=new Go,Es=new G,Ds=null,Os=0,ks=0,As=!1,js=(1+Math.sqrt(5))/2,Ms=1/js,Ns=[new U(-js,Ms,0),new U(js,Ms,0),new U(-Ms,0,js),new U(Ms,0,js),new U(0,js,-Ms),new U(0,js,Ms),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ds=this._renderer.getRenderTarget(),Os=this._renderer.getActiveCubeFace(),ks=this._renderer.getActiveMipmapLevel(),As=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bs(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ds,Os,ks),this._renderer.xr.enabled=As,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ds=this._renderer.getRenderTarget(),Os=this._renderer.getActiveCubeFace(),ks=this._renderer.getActiveMipmapLevel(),As=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:l,minFilter:l,generateMipmaps:!1,type:y,format:E,colorSpace:Le,depthBuffer:!1},r=Is(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Is(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fs(r)),this._blurMaterial=Rs(r,e,t)}return r}_compileMaterial(e){let t=new q(this._lodPlanes[0],e);this._renderer.compile(t,Ts)}_sceneToCubeUV(e,t,n,r){let i=new ti(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(Es),s.toneMapping=0,s.autoClear=!1;let u=new hr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new q(new Hr,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(Es),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;Ls(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bs()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zs());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new q(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Ls(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Ts)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let t=1;t<r;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),i=Ns[(r-t-1)%Ns.length];this._blur(e,t-1,t,n,i)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new q(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):ws;m>ws&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let h=[],g=0;for(let e=0;e<ws;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Ls(t,3*v*(r>_-Ss?r-_+Ss:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Ts)}};function Fs(e){let t=[],n=[],r=[],i=e,a=e-Ss+1+Cs.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-Ss?s=Cs[o-e+Ss-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Or;h.setAttribute(`position`,new vr(f,3)),h.setAttribute(`uv`,new vr(p,2)),h.setAttribute(`faceIndex`,new vr(m,1)),t.push(h),i>Ss&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}function Is(e,t,n){let r=new Vt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Ls(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Rs(e,t,n){let r=new Float32Array(ws),i=new U(0,1,0);return new Xr({name:`SphericalGaussianBlur`,defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Vs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function zs(){return new Xr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Vs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Bs(){return new Xr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vs(){return`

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
	`}function Hs(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Ps(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Ps(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Us(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function Ws(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(vt(n)?br:yr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Gs(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Ks(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function qs(e,t,n){let r=new WeakMap,i=new zt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Ht(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Js(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Ys=new Rt,Xs=new zi(1,1),Zs=new Ht,Qs=new Ut,$s=new ai,ec=[],tc=[],nc=new Float32Array(16),rc=new Float32Array(9),ic=new Float32Array(4);function ac(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ec[i];if(a===void 0&&(a=new Float32Array(i),ec[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function oc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function sc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function cc(e,t){let n=tc[t];n===void 0&&(n=new Int32Array(t),tc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oc(n,t))return;e.uniform2fv(this.addr,t),sc(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(oc(n,t))return;e.uniform3fv(this.addr,t),sc(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oc(n,t))return;e.uniform4fv(this.addr,t),sc(n,t)}}function pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),sc(n,t)}else{if(oc(n,r))return;ic.set(r),e.uniformMatrix2fv(this.addr,!1,ic),sc(n,r)}}function mc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),sc(n,t)}else{if(oc(n,r))return;rc.set(r),e.uniformMatrix3fv(this.addr,!1,rc),sc(n,r)}}function hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(oc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),sc(n,t)}else{if(oc(n,r))return;nc.set(r),e.uniformMatrix4fv(this.addr,!1,nc),sc(n,r)}}function gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function _c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oc(n,t))return;e.uniform2iv(this.addr,t),sc(n,t)}}function vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oc(n,t))return;e.uniform3iv(this.addr,t),sc(n,t)}}function yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oc(n,t))return;e.uniform4iv(this.addr,t),sc(n,t)}}function bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(oc(n,t))return;e.uniform2uiv(this.addr,t),sc(n,t)}}function Sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(oc(n,t))return;e.uniform3uiv(this.addr,t),sc(n,t)}}function Cc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(oc(n,t))return;e.uniform4uiv(this.addr,t),sc(n,t)}}function wc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Xs.compareFunction=515,a=Xs):a=Ys,n.setTexture2D(t||a,i)}function Tc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Qs,i)}function Ec(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||$s,i)}function Dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Zs,i)}function Oc(e){switch(e){case 5126:return lc;case 35664:return uc;case 35665:return dc;case 35666:return fc;case 35674:return pc;case 35675:return mc;case 35676:return hc;case 5124:case 35670:return gc;case 35667:case 35671:return _c;case 35668:case 35672:return vc;case 35669:case 35673:return yc;case 5125:return bc;case 36294:return xc;case 36295:return Sc;case 36296:return Cc;case 35678:case 36198:case 36298:case 36306:case 35682:return wc;case 35679:case 36299:case 36307:return Tc;case 35680:case 36300:case 36308:case 36293:return Ec;case 36289:case 36303:case 36311:case 36292:return Dc}}function kc(e,t){e.uniform1fv(this.addr,t)}function Ac(e,t){let n=ac(t,this.size,2);e.uniform2fv(this.addr,n)}function jc(e,t){let n=ac(t,this.size,3);e.uniform3fv(this.addr,n)}function Mc(e,t){let n=ac(t,this.size,4);e.uniform4fv(this.addr,n)}function Nc(e,t){let n=ac(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Pc(e,t){let n=ac(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Fc(e,t){let n=ac(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ic(e,t){e.uniform1iv(this.addr,t)}function Lc(e,t){e.uniform2iv(this.addr,t)}function Rc(e,t){e.uniform3iv(this.addr,t)}function zc(e,t){e.uniform4iv(this.addr,t)}function Bc(e,t){e.uniform1uiv(this.addr,t)}function Vc(e,t){e.uniform2uiv(this.addr,t)}function Hc(e,t){e.uniform3uiv(this.addr,t)}function Uc(e,t){e.uniform4uiv(this.addr,t)}function Wc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Ys,a[e])}function Gc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Qs,a[e])}function Kc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||$s,a[e])}function qc(e,t,n){let r=this.cache,i=t.length,a=cc(n,i);oc(r,a)||(e.uniform1iv(this.addr,a),sc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Zs,a[e])}function Jc(e){switch(e){case 5126:return kc;case 35664:return Ac;case 35665:return jc;case 35666:return Mc;case 35674:return Nc;case 35675:return Pc;case 35676:return Fc;case 5124:case 35670:return Ic;case 35667:case 35671:return Lc;case 35668:case 35672:return Rc;case 35669:case 35673:return zc;case 5125:return Bc;case 36294:return Vc;case 36295:return Hc;case 36296:return Uc;case 35678:case 36198:case 36298:case 36306:case 35682:return Wc;case 35679:case 36299:case 36307:return Gc;case 35680:case 36300:case 36308:case 36293:return Kc;case 36289:case 36303:case 36311:case 36292:return qc}}var Yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oc(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jc(t.type)}},Zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Qc=/(\w+)(\])?(\[|\.)?/g;function $c(e,t){e.seq.push(t),e.map[t.id]=t}function el(e,t,n){let r=e.name,i=r.length;for(Qc.lastIndex=0;;){let a=Qc.exec(r),o=Qc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){$c(n,l===void 0?new Yc(s,e,t):new Xc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Zc(s),$c(n,e)),n=e}}}var tl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);el(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var rl=37297,il=0;function al(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ol=new H;function sl(e){kt._getMatrix(ol,kt.workingColorSpace,e);let t=`mat3( ${ol.elements.map(e=>e.toFixed(4))} )`;switch(kt.getTransfer(e)){case Re:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function cl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+al(e.getShaderSource(t),r)}return i}function ll(e,t){let n=sl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function ul(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var dl=new U;function fl(){return kt.getLuminanceCoefficients(dl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${dl.x.toFixed(4)}, ${dl.y.toFixed(4)}, ${dl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function pl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gl).join(`
`)}function ml(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gl(e){return e!==``}function _l(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yl=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(e){return e.replace(yl,Sl)}var xl=new Map;function Sl(e,t){let n=Y[t];if(n===void 0){let e=xl.get(t);if(e!==void 0)n=Y[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return bl(n)}var Cl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(e){return e.replace(Cl,Tl)}function Tl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function El(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function Dl(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function Ol(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function kl(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Al(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function jl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function Ml(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Dl(n),l=Ol(n),u=kl(n),d=Al(n),f=jl(n),p=pl(n),m=ml(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(gl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(gl).join(`
`),_.length>0&&(_+=`
`)):(g=[El(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gl).join(`
`),_=[El(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.reverseDepthBuffer?`#define USE_REVERSEDEPTHBUF`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:ul(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,ll(`linearToOutputTexel`,n.outputColorSpace),fl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gl).join(`
`)),o=bl(o),o=_l(o,n),o=vl(o,n),s=bl(s),s=_l(s,n),s=vl(s,n),o=wl(o),s=wl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=nl(i,i.VERTEX_SHADER,y),S=nl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h).trim(),r=i.getShaderInfoLog(x).trim(),a=i.getShaderInfoLog(S).trim(),o=!0,s=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=cl(i,x,`vertex`),r=cl(i,S,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+n+`
`+e+`
`+r)}}else n===``?(r===``||a===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:g},fragmentShader:{log:a,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new tl(i,h),T=hl(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,rl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=il++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Nl=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=Nl++,this.code=e,this.usedTimes=0}};function Il(e,t,n,r,i,a,o){let s=new jn,c=new Pl,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,O,k,ee;if(C){let e=fs[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),ee=c.getFragmentShaderID(a);let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=_.isInstancedMesh===!0,M=_.isBatchedMesh===!0,N=!!a.map,P=!!a.matcap,ne=!!x,re=!!a.aoMap,F=!!a.lightMap,ie=!!a.bumpMap,ae=!!a.normalMap,oe=!!a.displacementMap,I=!!a.emissiveMap,se=!!a.metalnessMap,ce=!!a.roughnessMap,le=a.anisotropy>0,ue=a.clearcoat>0,de=a.dispersion>0,fe=a.iridescence>0,pe=a.sheen>0,me=a.transmission>0,L=le&&!!a.anisotropyMap,he=ue&&!!a.clearcoatMap,ge=ue&&!!a.clearcoatNormalMap,_e=ue&&!!a.clearcoatRoughnessMap,R=fe&&!!a.iridescenceMap,ve=fe&&!!a.iridescenceThicknessMap,z=pe&&!!a.sheenColorMap,ye=pe&&!!a.sheenRoughnessMap,be=!!a.specularMap,xe=!!a.specularColorMap,Se=!!a.specularIntensityMap,Ce=me&&!!a.transmissionMap,we=me&&!!a.thicknessMap,Te=!!a.gradientMap,Ee=!!a.alphaMap,De=a.alphaTest>0,Oe=!!a.alphaHash,ke=!!a.extensions,Ae=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ae=e.toneMapping);let je={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:M,batchingColor:M&&_._colorsTexture!==null,instancing:j,instancingColor:j&&_.instanceColor!==null,instancingMorph:j&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Le,alphaToCoverage:!!a.alphaToCoverage,map:N,matcap:P,envMap:ne,envMapMode:ne&&x.mapping,envMapCubeUVHeight:S,aoMap:re,lightMap:F,bumpMap:ie,normalMap:ae,displacementMap:f&&oe,emissiveMap:I,normalMapObjectSpace:ae&&a.normalMapType===1,normalMapTangentSpace:ae&&a.normalMapType===0,metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:L,clearcoat:ue,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,dispersion:de,iridescence:fe,iridescenceMap:R,iridescenceThicknessMap:ve,sheen:pe,sheenColorMap:z,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:me,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Oe,combine:a.combine,mapUv:N&&h(a.map.channel),aoMapUv:re&&h(a.aoMap.channel),lightMapUv:F&&h(a.lightMap.channel),bumpMapUv:ie&&h(a.bumpMap.channel),normalMapUv:ae&&h(a.normalMap.channel),displacementMapUv:oe&&h(a.displacementMap.channel),emissiveMapUv:I&&h(a.emissiveMap.channel),metalnessMapUv:se&&h(a.metalnessMap.channel),roughnessMapUv:ce&&h(a.roughnessMap.channel),anisotropyMapUv:L&&h(a.anisotropyMap.channel),clearcoatMapUv:he&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ge&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:R&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:z&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ye&&h(a.sheenRoughnessMap.channel),specularMapUv:be&&h(a.specularMap.channel),specularColorMapUv:xe&&h(a.specularColorMap.channel),specularIntensityMapUv:Se&&h(a.specularIntensityMap.channel),transmissionMapUv:Ce&&h(a.transmissionMap.channel),thicknessMapUv:we&&h(a.thicknessMap.channel),alphaMapUv:Ee&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ae||le),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(N||Ee),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:te,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ae,decodeVideoTexture:N&&a.map.isVideoTexture===!0&&kt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&a.emissiveMap.isVideoTexture===!0&&kt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:ke&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ke&&a.extensions.multiDraw===!0||M)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reverseDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=fs[t];n=qr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new Ml(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Ll(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Rl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function zl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Bl(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Rl),r.length>1&&r.sort(t||zl),i.length>1&&i.sort(t||zl)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Vl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Bl,e.set(t,[i])):n>=r.length?(i=new Bl,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Hl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Ul(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Wl=0;function Gl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Kl(e){let t=new Hl,n=Ul(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Gl);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Wl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function ql(e){let t=new Kl(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Jl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ql(e),t.set(n,[a])):r>=i.length?(a=new ql(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xl=`uniform sampler2D shadow_pass;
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
}`;function Zl(e,t,n){let r=new wi,i=new V,a=new V,s=new zt,c=new vo({depthPacking:Fe}),l=new yo,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:Yl,fragmentShader:Xl}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Or;h.setAttribute(`position`,new vr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new q(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){console.warn(`THREE.WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();if(i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:o,magFilter:o};f.map!==null&&f.map.dispose(),f.map=new Vt(i.x,i.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),p.viewport(s),f.updateMatrices(u,e),r=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Vt(i.x,i.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],i,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Ql={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function $l(e,t){function n(){let t=!1,n=new zt,r=null,i=new zt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let e=t.get(`EXT_clip_control`);r?e.clipControlEXT(e.LOWER_LEFT_EXT,e.ZERO_TO_ONE_EXT):e.clipControlEXT(e.LOWER_LEFT_EXT,e.NEGATIVE_ONE_TO_ONE_EXT);let n=o;o=null,this.setClear(n)}r=e},getReversed:function(){return r},setTest:function(t){t?I(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ql[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?I(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new G(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),te=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),te=j>=1);let N=null,P={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),F=new zt().fromArray(ne),ie=new zt().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),I(e.DEPTH_TEST),o.setFunc(3),L(!1),he(1),I(e.CULL_FACE),pe(0);function I(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function le(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return m!==t&&(e.useProgram(t),m=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(se(e.BLEND),h=!1);else if(h===!1&&(I(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(de[n],de[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function me(t,n){t.side===2?se(e.CULL_FACE):I(e.CULL_FACE);let r=t.side===1;n&&(r=!r),L(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),_e(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?I(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function L(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function he(t){t===0?se(e.CULL_FACE):(I(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function ge(t){t!==O&&(te&&e.lineWidth(t),O=t)}function _e(t,n,r){t?(I(e.POLYGON_OFFSET_FILL),(k!==n||ee!==r)&&(e.polygonOffset(n,r),k=n,ee=r)):se(e.POLYGON_OFFSET_FILL)}function R(t){t?I(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+A-1),N!==t&&(e.activeTexture(t),N=t)}function z(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+A-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function ye(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function be(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function xe(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Se(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ce(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function we(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ee(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function De(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Oe(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function ke(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}}function Ae(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function je(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ne(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},N=null,P={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new G(0,0,0),w=0,T=!1,E=null,D=null,O=null,k=null,ee=null,F.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:I,disable:se,bindFramebuffer:ce,drawBuffers:le,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:L,setCullFace:he,setLineWidth:ge,setPolygonOffset:_e,setScissorTest:R,activeTexture:ve,bindTexture:z,unbindTexture:ye,compressedTexImage2D:be,compressedTexImage3D:xe,texImage2D:Oe,texImage3D:ke,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Se,texSubImage3D:Ce,compressedTexSubImage2D:we,compressedTexSubImage3D:Te,scissor:Ae,viewport:je,reset:Pe}}function eu(e,t,n,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new V,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):yt(`canvas`)}function w(e,t,n){let r=1,i=ve(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o=!1){if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let s=r;if(r===e.RED&&(i===e.FLOAT&&(s=e.R32F),i===e.HALF_FLOAT&&(s=e.R16F),i===e.UNSIGNED_BYTE&&(s=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.R8UI),i===e.UNSIGNED_SHORT&&(s=e.R16UI),i===e.UNSIGNED_INT&&(s=e.R32UI),i===e.BYTE&&(s=e.R8I),i===e.SHORT&&(s=e.R16I),i===e.INT&&(s=e.R32I)),r===e.RG&&(i===e.FLOAT&&(s=e.RG32F),i===e.HALF_FLOAT&&(s=e.RG16F),i===e.UNSIGNED_BYTE&&(s=e.RG8)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RG8UI),i===e.UNSIGNED_SHORT&&(s=e.RG16UI),i===e.UNSIGNED_INT&&(s=e.RG32UI),i===e.BYTE&&(s=e.RG8I),i===e.SHORT&&(s=e.RG16I),i===e.INT&&(s=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGB8UI),i===e.UNSIGNED_SHORT&&(s=e.RGB16UI),i===e.UNSIGNED_INT&&(s=e.RGB32UI),i===e.BYTE&&(s=e.RGB8I),i===e.SHORT&&(s=e.RGB16I),i===e.INT&&(s=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(s=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(s=e.RGBA16UI),i===e.UNSIGNED_INT&&(s=e.RGBA32UI),i===e.BYTE&&(s=e.RGBA8I),i===e.SHORT&&(s=e.RGBA16I),i===e.INT&&(s=e.RGBA32I)),r===e.RGB&&i===e.UNSIGNED_INT_5_9_9_9_REV&&(s=e.RGB9_E5),r===e.RGBA){let t=o?Re:kt.getTransfer(a);i===e.FLOAT&&(s=e.RGBA32F),i===e.HALF_FLOAT&&(s=e.RGBA16F),i===e.UNSIGNED_BYTE&&(s=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(s=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(s=e.RGB5_A1)}return(s===e.R16F||s===e.R32F||s===e.RG16F||s===e.RG32F||s===e.RGBA16F||s===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),s}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,console.warn(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=e.target;t.removeEventListener(`dispose`,te),M(t),t.isVideoTexture&&y.delete(t)}function j(e){let t=e.target;t.removeEventListener(`dispose`,j),P(t)}function M(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&N(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function N(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=x.get(r);delete i[n.__cacheKey],h.memory.textures--}function P(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ne=0;function re(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,r){let i=f.get(t);if(t.isVideoTexture&&_e(t),t.isRenderTargetTexture===!1&&t.version>0&&i.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(i,t,r);return}}n.bindTexture(e.TEXTURE_2D,i.__webglTexture,e.TEXTURE0+r)}let ie={[r]:e.REPEAT,[i]:e.CLAMP_TO_EDGE,[a]:e.MIRRORED_REPEAT},ae={[o]:e.NEAREST,[s]:e.NEAREST_MIPMAP_NEAREST,[c]:e.NEAREST_MIPMAP_LINEAR,[l]:e.LINEAR,[u]:e.LINEAR_MIPMAP_NEAREST,[d]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function I(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&console.warn(`THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,te));let i=n.source,a=x.get(i);a===void 0&&(a={},x.set(i,a));let o=re(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&N(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(t,r,i){let a=e.TEXTURE_2D;(r.isDataArrayTexture||r.isCompressedArrayTexture)&&(a=e.TEXTURE_2D_ARRAY),r.isData3DTexture&&(a=e.TEXTURE_3D);let o=se(t,r),s=r.source;n.bindTexture(a,t.__webglTexture,e.TEXTURE0+i);let c=f.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+i);let t=kt.getPrimaries(kt.workingColorSpace),l=r.colorSpace===``?null:kt.getPrimaries(r.colorSpace),u=r.colorSpace===``||t===l?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,u);let d=w(r.image,!1,p.maxTextureSize);d=R(r,d);let f=m.convert(r.format,r.colorSpace),h=m.convert(r.type),g=O(r.internalFormat,f,h,r.colorSpace,r.isVideoTexture);I(a,r);let _,v=r.mipmaps,y=r.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(r,d);if(r.isDepthTexture)g=k(r.format===ee,r.type),b&&(y?n.texStorage2D(e.TEXTURE_2D,1,g,d.width,d.height):n.texImage2D(e.TEXTURE_2D,0,g,d.width,d.height,0,f,h,null));else if(r.isDataTexture){if(v.length>0){y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data);r.generateMipmaps=!1}else y?(b&&n.texStorage2D(e.TEXTURE_2D,S,g,d.width,d.height),x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,d.width,d.height,f,h,d.data)):n.texImage2D(e.TEXTURE_2D,0,g,d.width,d.height,0,f,h,d.data)}else if(r.isCompressedTexture){if(r.isCompressedArrayTexture){y&&b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,d.depth);for(let t=0,i=v.length;t<i;t++)if(_=v[t],r.format!==1023){if(f!==null){if(y){if(x){if(r.layerUpdates.size>0){let i=cs(_.width,_.height,r.format,r.type);for(let a of r.layerUpdates){let r=_.data.subarray(a*i/_.data.BYTES_PER_ELEMENT,(a+1)*i/_.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,_.width,_.height,1,f,r)}r.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,d.depth,f,_.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,d.depth,0,_.data,0,0)}else console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,_.width,_.height,d.depth,f,h,_.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,g,_.width,_.height,d.depth,0,f,h,_.data)}else{y&&b&&n.texStorage2D(e.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let t=0,i=v.length;t<i;t++)_=v[t],r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,h,_.data):n.texImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,f,h,_.data):f===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,_.width,_.height,f,_.data):n.compressedTexImage2D(e.TEXTURE_2D,t,g,_.width,_.height,0,_.data)}}else if(r.isDataArrayTexture){if(y){if(b&&n.texStorage3D(e.TEXTURE_2D_ARRAY,S,g,d.width,d.height,d.depth),x){if(r.layerUpdates.size>0){let t=cs(d.width,d.height,r.format,r.type);for(let i of r.layerUpdates){let r=d.data.subarray(i*t/d.data.BYTES_PER_ELEMENT,(i+1)*t/d.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,d.width,d.height,1,f,h,r)}r.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,d.width,d.height,d.depth,f,h,d.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,g,d.width,d.height,d.depth,0,f,h,d.data)}else if(r.isData3DTexture)y?(b&&n.texStorage3D(e.TEXTURE_3D,S,g,d.width,d.height,d.depth),x&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,d.width,d.height,d.depth,f,h,d.data)):n.texImage3D(e.TEXTURE_3D,0,g,d.width,d.height,d.depth,0,f,h,d.data);else if(r.isFramebufferTexture){if(b){if(y)n.texStorage2D(e.TEXTURE_2D,S,g,d.width,d.height);else{let t=d.width,r=d.height;for(let i=0;i<S;i++)n.texImage2D(e.TEXTURE_2D,i,g,t,r,0,f,h,null),t>>=1,r>>=1}}}else if(v.length>0){if(y&&b){let t=ve(v[0]);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}for(let t=0,r=v.length;t<r;t++)_=v[t],y?x&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,h,_):n.texImage2D(e.TEXTURE_2D,t,g,f,h,_);r.generateMipmaps=!1}else if(y){if(b){let t=ve(d);n.texStorage2D(e.TEXTURE_2D,S,g,t.width,t.height)}x&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,h,d)}else n.texImage2D(e.TEXTURE_2D,0,g,f,h,d);T(r)&&E(a),c.__version=s.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function le(t,r,i){if(r.image.length!==6)return;let a=se(t,r),o=r.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let s=f.get(o);if(o.version!==s.__version||a===!0){n.activeTexture(e.TEXTURE0+i);let t=kt.getPrimaries(kt.workingColorSpace),c=r.colorSpace===``?null:kt.getPrimaries(r.colorSpace),l=r.colorSpace===``||t===c?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,r.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,r.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let u=r.isCompressedTexture||r.image[0].isCompressedTexture,d=r.image[0]&&r.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!u&&!d?f[e]=w(r.image[e],!0,p.maxCubemapSize):f[e]=d?r.image[e].image:r.image[e],f[e]=R(r,f[e]);let h=f[0],g=m.convert(r.format,r.colorSpace),_=m.convert(r.type),v=O(r.internalFormat,g,_,r.colorSpace),y=r.isVideoTexture!==!0,b=s.__version===void 0||a===!0,x=o.dataReady,S=A(r,h);I(e.TEXTURE_CUBE_MAP,r);let C;if(u){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let i=0;i<C.length;i++){let a=C[i];r.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,g,_,a.data):g===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,i,v,a.width,a.height,0,a.data)}}}else{if(C=r.mipmaps,y&&b){C.length>0&&S++;let t=ve(f[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(d){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(r)&&E(e.TEXTURE_CUBE_MAP),s.__version=o.version,r.onUpdate&&r.onUpdate(r)}t.__version=r.version}function ue(t,r,i,a,o,s){let c=m.convert(i.format,i.colorSpace),l=m.convert(i.type),u=O(i.internalFormat,c,l,i.colorSpace),d=f.get(r),p=f.get(i);if(p.__renderTarget=r,!d.__hasExternalTextures){let t=Math.max(1,r.width>>s),i=Math.max(1,r.height>>s);o===e.TEXTURE_3D||o===e.TEXTURE_2D_ARRAY?n.texImage3D(o,s,u,t,i,r.depth,0,c,l,null):n.texImage2D(o,s,u,t,i,0,c,l,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,a,o,p.__webglTexture,0,he(r)):(o===e.TEXTURE_2D||o>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&o<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,a,o,p.__webglTexture,s),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=he(n);ge(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,c,o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,c,o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=O(a.internalFormat,o,s,a.colorSpace),l=he(n);r&&ge(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,n.width,n.height):ge(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,l,c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,r){if(r&&r.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(r.depthTexture&&r.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let i=f.get(r.depthTexture);i.__renderTarget=r,i.__webglTexture&&r.depthTexture.image.width===r.width&&r.depthTexture.image.height===r.height||(r.depthTexture.image.width=r.width,r.depthTexture.image.height=r.height,r.depthTexture.needsUpdate=!0),F(r.depthTexture,0);let a=i.__webglTexture,o=he(r);if(r.depthTexture.format===1026)ge(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,a,0);else if(r.depthTexture.format===1027)ge(r)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0,o):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,a,0);else throw Error(`Unknown depthTexture format`)}function pe(t){let r=f.get(t),i=t.isWebGLCubeRenderTarget===!0;if(r.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(r.__depthDisposeCallback&&r.__depthDisposeCallback(),e){let t=()=>{delete r.__boundDepthTexture,delete r.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),r.__depthDisposeCallback=t}r.__boundDepthTexture=e}if(t.depthTexture&&!r.__autoAllocateDepthBuffer){if(i)throw Error(`target.depthTexture not supported in Cube render targets`);fe(r.__webglFramebuffer,t)}else if(i){r.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer[i]),r.__webglDepthbuffer[i]===void 0)r.__webglDepthbuffer[i]=e.createRenderbuffer(),de(r.__webglDepthbuffer[i],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=r.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,r.__webglFramebuffer),r.__webglDepthbuffer===void 0)r.__webglDepthbuffer=e.createRenderbuffer(),de(r.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=r.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,i)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[],L=[];function he(e){return Math.min(p.maxSamples,e.samples)}function ge(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function R(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(kt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,n)),t}function ve(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ne;return e>=p.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.setTexture2D=F,this.setTexture2DArray=function(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?ce(i,t,r):n.bindTexture(e.TEXTURE_2D_ARRAY,i.__webglTexture,e.TEXTURE0+r)},this.setTexture3D=function(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?ce(i,t,r):n.bindTexture(e.TEXTURE_3D,i.__webglTexture,e.TEXTURE0+r)},this.setTextureCube=function(t,r){let i=f.get(t);t.version>0&&i.__version!==t.version?le(i,t,r):n.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture,e.TEXTURE0+r)},this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&ue(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&pe(t)},this.setupRenderTarget=function(t){let r=t.texture,i=f.get(t),a=f.get(r);t.addEventListener(`dispose`,j);let o=t.textures,s=t.isWebGLCubeRenderTarget===!0,c=o.length>1;if(c||(a.__webglTexture===void 0&&(a.__webglTexture=e.createTexture()),a.__version=r.version,h.memory.textures++),s){i.__webglFramebuffer=[];for(let t=0;t<6;t++)if(r.mipmaps&&r.mipmaps.length>0){i.__webglFramebuffer[t]=[];for(let n=0;n<r.mipmaps.length;n++)i.__webglFramebuffer[t][n]=e.createFramebuffer()}else i.__webglFramebuffer[t]=e.createFramebuffer()}else{if(r.mipmaps&&r.mipmaps.length>0){i.__webglFramebuffer=[];for(let t=0;t<r.mipmaps.length;t++)i.__webglFramebuffer[t]=e.createFramebuffer()}else i.__webglFramebuffer=e.createFramebuffer();if(c)for(let t=0,n=o.length;t<n;t++){let n=f.get(o[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&ge(t)===!1){i.__webglMultisampledFramebuffer=e.createFramebuffer(),i.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<o.length;n++){let r=o[n];i.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=m.convert(r.format,r.colorSpace),s=m.convert(r.type),c=O(r.internalFormat,a,s,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,i.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(i.__webglDepthRenderbuffer=e.createRenderbuffer(),de(i.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(s){n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),I(e.TEXTURE_CUBE_MAP,r);for(let n=0;n<6;n++)if(r.mipmaps&&r.mipmaps.length>0)for(let a=0;a<r.mipmaps.length;a++)ue(i.__webglFramebuffer[n][a],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,a);else ue(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(r)&&E(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(c){for(let r=0,a=o.length;r<a;r++){let a=o[r],s=f.get(a);n.bindTexture(e.TEXTURE_2D,s.__webglTexture),I(e.TEXTURE_2D,a),ue(i.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+r,e.TEXTURE_2D,0),T(a)&&E(e.TEXTURE_2D)}n.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(o,a.__webglTexture),I(o,r),r.mipmaps&&r.mipmaps.length>0)for(let n=0;n<r.mipmaps.length;n++)ue(i.__webglFramebuffer[n],t,r,e.COLOR_ATTACHMENT0,o,n);else ue(i.__webglFramebuffer,t,r,e.COLOR_ATTACHMENT0,o,0);T(r)&&E(o),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let r=0,i=t.length;r<i;r++){let i=t[r];if(T(i)){let t=D(e),r=f.get(i).__webglTexture;n.bindTexture(t,r),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let r=t.textures,i=t.width,a=t.height,o=e.COLOR_BUFFER_BIT,s=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,c=f.get(t),l=r.length>1;if(l)for(let t=0;t<r.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,c.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglFramebuffer);for(let n=0;n<r.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(o|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(o|=e.STENCIL_BUFFER_BIT)),l){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,c.__webglColorRenderbuffer[n]);let t=f.get(r[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,i,a,0,0,i,a,o,e.NEAREST),_===!0&&(me.length=0,L.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.resolveDepthBuffer===!1&&(me.push(s),L.push(s),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,L)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),l)for(let t=0;t<r.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,c.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,c.__webglColorRenderbuffer[t]);let i=f.get(r[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,c.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,i,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,c.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge}function tu(e,t){function n(n,r=``){let i,a=kt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36492)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var nu={type:`move`},ru=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new J;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},iu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,au=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Rt,i=e.properties.get(r);i.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xr({vertexShader:iu,fragmentShader:au,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new fo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends We{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,p=null,m=null,h=new ou,g=t.getContextAttributes(),v=null,y=null,b=[],x=[],C=new V,w=null,T=new ti;T.viewport=new zt;let D=new ti;D.viewport=new zt;let O=[T,D],A=new Yo,te=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ru,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ru,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ru,b[e]=t),t.getHandSpace()};function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,P);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}te=null,j=null,h.reset(),e.setRenderTarget(v),p=null,d=null,u=null,r=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,P),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),r.renderState.layers===void 0){let n={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Vt(p.framebufferWidth,p.framebufferHeight,{format:E,type:f,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let n=null,a=null,o=null;g.depth&&(o=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=g.stencil?ee:k,a=g.stencil?S:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Vt(d.textureWidth,d.textureHeight,{format:E,type:f,depthTexture:new zi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function P(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let ne=new U,re=new U;function F(e,t,n){ne.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=ne.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=D.near=T.near=t,A.far=D.far=T.far=n,(te!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),te=A.near,j=A.far),T.layers.mask=e.layers.mask|2,D.layers.mask=e.layers.mask|4,A.layers.mask=T.layers.mask|D.layers.mask;let i=e.parent,a=A.cameras;ie(A,i);for(let e=0;e<a.length;e++)ie(a[e],i);a.length===2?F(A,T,D):A.projectionMatrix.copy(T.projectionMatrix),ae(e,A,i)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Je*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||p!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)};let oe=null;function I(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let n=!1;t.length!==A.cameras.length&&(A.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(p!==null)a=p.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(y,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(y))}let o=O[r];o===void 0&&(o=new ti,o.layers.enable(r),o.viewport=new zt,O[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),n===!0&&A.cameras.push(o)}let i=r.enabledFeatures;if(i&&i.includes(`depth-sensing`)){let n=u.getDepthInformation(t[0]);n&&n.isValid&&n.texture&&h.init(e,n,r.renderState)}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let se=new us;se.setAnimationLoop(I),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},cu=new An,lu=new W;function uu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Kr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,cu.copy(o),cu.x*=-1,cu.y*=-1,cu.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(cu.y*=-1,cu.z*=-1),e.envMapRotation.value.setFromMatrix4(lu.makeRotationFromEuler(cu)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function du(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var fu=class{constructor(e={}){let{canvas:t=bt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=new Uint32Array(4),g=new Int32Array(4),_=null,v=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ie,this.toneMapping=0,this.toneMappingExposure=1;let S=this,C=!1,w=0,T=0,E=null,D=-1,O=null,k=new zt,ee=new zt,A=null,te=new G(0),j=0,M=t.width,N=t.height,P=1,ne=null,re=null,F=new zt(0,0,M,N),ie=new zt(0,0,M,N),ae=!1,oe=new wi,I=!1,se=!1,ce=new W,le=new W,ue=new U,de=new zt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function me(){return E===null?P:1}let L=n;function he(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r171`),t.addEventListener(`webglcontextlost`,He,!1),t.addEventListener(`webglcontextrestored`,Ue,!1),t.addEventListener(`webglcontextcreationerror`,We,!1),L===null){let t=`webgl2`;if(L=he(t,e),L===null)throw he(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let ge,_e,R,ve,z,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Re,ze;function Be(){ge=new Us(L),ge.init(),Fe=new tu(L,ge),_e=new ys(L,ge,e,Fe),R=new $l(L,ge),_e.reverseDepthBuffer&&p&&R.buffers.depth.setReversed(!0),ve=new Ks(L),z=new Ll,ye=new eu(L,ge,R,z,_e,Fe,ve),be=new xs(S),xe=new Hs(S),Se=new ds(L),Re=new _s(L,Se),Ce=new Ws(L,Se,ve,Re),we=new Js(L,Ce,Se,ve),Me=new qs(L,_e,ye),ke=new bs(z),Te=new Il(S,be,xe,ge,_e,Re,ke),Ee=new uu(S,z),De=new Vl,Oe=new Jl(ge),je=new gs(S,be,xe,R,we,m,s),Ae=new Zl(S,we,_e),ze=new du(L,ve,_e,R),Ne=new vs(L,ge,ve),Pe=new Gs(L,ge,ve),ve.programs=Te.programs,S.capabilities=_e,S.extensions=ge,S.properties=z,S.renderLists=De,S.shadowMap=Ae,S.state=R,S.info=ve}Be();let Ve=new su(S,L);this.xr=Ve,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ge.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(e){e!==void 0&&(P=e,this.setSize(M,N,!1))},this.getSize=function(e){return e.set(M,N)},this.setSize=function(e,n,r=!0){Ve.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(M=e,N=n,t.width=Math.floor(e*P),t.height=Math.floor(n*P),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(M*P,N*P).floor()},this.setDrawingBufferSize=function(e,n,r){M=e,N=n,P=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(k)},this.getViewport=function(e){return e.copy(F)},this.setViewport=function(e,t,n,r){e.isVector4?F.set(e.x,e.y,e.z,e.w):F.set(e,t,n,r),R.viewport(k.copy(F).multiplyScalar(P).round())},this.getScissor=function(e){return e.copy(ie)},this.setScissor=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),R.scissor(ee.copy(ie).multiplyScalar(P).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(e){R.setScissorTest(ae=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(E!==null){let t=E.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=E.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=je.getClearColor(),r=je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(h[0]=i,h[1]=a,h[2]=o,h[3]=r,L.clearBufferuiv(L.COLOR,0,h)):(g[0]=i,g[1]=a,g[2]=o,g[3]=r,L.clearBufferiv(L.COLOR,0,g))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,He,!1),t.removeEventListener(`webglcontextrestored`,Ue,!1),t.removeEventListener(`webglcontextcreationerror`,We,!1),je.dispose(),De.dispose(),Oe.dispose(),z.dispose(),be.dispose(),xe.dispose(),we.dispose(),Re.dispose(),ze.dispose(),Te.dispose(),Ve.dispose(),Ve.removeEventListener(`sessionstart`,Xe),Ve.removeEventListener(`sessionend`,Ze),Qe.stop()};function He(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),C=!0}function Ue(){console.log(`THREE.WebGLRenderer: Context Restored.`),C=!1;let e=ve.autoReset,t=Ae.enabled,n=Ae.autoUpdate,r=Ae.needsUpdate,i=Ae.type;Be(),ve.autoReset=e,Ae.enabled=t,Ae.autoUpdate=n,Ae.needsUpdate=r,Ae.type=i}function We(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Ge(e){let t=e.target;t.removeEventListener(`dispose`,Ge),Ke(t)}function Ke(e){qe(e),z.remove(e)}function qe(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){Te.releaseProgram(e)}),e.isShaderMaterial&&Te.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=fe);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=st(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ce.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Re.setup(i,r,s,n,c);let h,g=Ne;if(c!==null&&(h=Se.get(c),g=Pe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*me()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*me()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ge.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Se.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Je(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,it(e,t,n),e.side=0,e.needsUpdate=!0,it(e,t,n),e.side=2):it(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),v=Oe.get(n),v.init(t),x.push(v),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(v.pushLight(e),e.castShadow&&v.pushShadow(e))}),v.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];Je(a,n,e),r.add(a)}else Je(t,n,e),r.add(t)}}),x.pop(),v=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){z.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ge.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Ye=null;function B(e){Ye&&Ye(e)}function Xe(){Qe.stop()}function Ze(){Qe.start()}let Qe=new us;Qe.setAnimationLoop(B),typeof self<`u`&&Qe.setContext(self),this.setAnimationLoop=function(e){Ye=e,Ve.setAnimationLoop(e),e===null?Qe.stop():Qe.start()},Ve.addEventListener(`sessionstart`,Xe),Ve.addEventListener(`sessionend`,Ze),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(C===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(t),t=Ve.getCamera()),e.isScene===!0&&e.onBeforeRender(S,e,t,E),v=Oe.get(e,x.length),v.init(t),x.push(v),le.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),oe.setFromProjectionMatrix(le),se=this.localClippingEnabled,I=ke.init(this.clippingPlanes,se),_=De.get(e,b.length),_.init(),b.push(_),Ve.enabled===!0&&Ve.isPresenting===!0){let e=S.xr.getDepthSensingMesh();e!==null&&$e(e,t,-1/0,S.sortObjects)}$e(e,t,0,S.sortObjects),_.finish(),S.sortObjects===!0&&_.sort(ne,re),pe=Ve.enabled===!1||Ve.isPresenting===!1||Ve.hasDepthSensing()===!1,pe&&je.addToRenderList(_,e),this.info.render.frame++,I===!0&&ke.beginShadows();let n=v.state.shadowsArray;Ae.render(n,e,t),I===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=_.opaque,i=_.transmissive;if(v.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)tt(r,i,e,n[t]);pe&&je.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];et(_,e,r,r.viewport)}}else i.length>0&&tt(r,i,e,t),pe&&je.render(e),et(_,e,t);E!==null&&(ye.updateMultisampleRenderTarget(E),ye.updateRenderTargetMipmap(E)),e.isScene===!0&&e.onAfterRender(S,e,t),Re.resetDefaultState(),D=-1,O=null,x.pop(),x.length>0?(v=x[x.length-1],I===!0&&ke.setGlobalState(S.clippingPlanes,v.state.camera)):v=null,b.pop(),_=b.length>0?b[b.length-1]:null};function $e(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)v.pushLight(e),e.castShadow&&v.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||oe.intersectsSprite(e)){r&&de.setFromMatrixPosition(e.matrixWorld).applyMatrix4(le);let t=we.update(e),i=e.material;i.visible&&_.push(e,t,i,n,de.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||oe.intersectsObject(e))){let t=we.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),de.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),de.copy(e.boundingSphere.center)),de.applyMatrix4(e.matrixWorld).applyMatrix4(le)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&_.push(e,t,s,n,de.z,o)}}else i.visible&&_.push(e,t,i,n,de.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)$e(i[e],t,n,r)}function et(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;v.setupLightsView(n),I===!0&&ke.setGlobalState(S.clippingPlanes,n),r&&R.viewport(k.copy(r)),i.length>0&&nt(i,t,n),a.length>0&&nt(a,t,n),o.length>0&&nt(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[r.id]===void 0&&(v.state.transmissionRenderTarget[r.id]=new Vt(1,1,{generateMipmaps:!0,type:ge.has(`EXT_color_buffer_half_float`)||ge.has(`EXT_color_buffer_float`)?y:f,minFilter:d,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let a=v.state.transmissionRenderTarget[r.id],o=r.viewport||k;a.setSize(o.z,o.w);let s=S.getRenderTarget();S.setRenderTarget(a),S.getClearColor(te),j=S.getClearAlpha(),j<1&&S.setClearColor(0xffffff,.5),S.clear(),pe&&je.render(n);let c=S.toneMapping;S.toneMapping=0;let l=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),v.setupLightsView(r),I===!0&&ke.setGlobalState(S.clippingPlanes,r),nt(e,n,r),ye.updateMultisampleRenderTarget(a),ye.updateRenderTargetMipmap(a),ge.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=a.object,s=a.geometry,c=a.material,l=a.group;if(c.side===2&&o.layers.test(r.layers)){let t=c.side;c.side=1,c.needsUpdate=!0,rt(o,n,r,s,c,l),c.side=t,c.needsUpdate=!0,e=!0}}e===!0&&(ye.updateMultisampleRenderTarget(a),ye.updateRenderTargetMipmap(a))}S.setRenderTarget(s),S.setClearColor(te,j),l!==void 0&&(r.viewport=l),S.toneMapping=c}function nt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&rt(o,t,n,s,c,l)}}function rt(e,t,n,r,i,a){e.onBeforeRender(S,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(S,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,S.renderBufferDirect(n,t,r,i,e,a),i.side=2):S.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(S,t,n,r,i,a)}function it(e,t,n){t.isScene!==!0&&(t=fe);let r=z.get(e),i=v.state.lights,a=v.state.shadowsArray,o=i.state.version,s=Te.getParameters(e,i.state,a,t,n),c=Te.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?xe:be).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Ge),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return ot(e,s),u}else s.uniforms=Te.getUniforms(e),e.onBeforeCompile(s,S),u=Te.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=ke.uniform),ot(e,s),r.needsLights=lt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function at(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=tl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ot(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function st(e,t,n,r,i){t.isScene!==!0&&(t=fe),ye.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=E===null?S.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Le,c=(r.isMeshStandardMaterial?xe:be).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(m=S.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=z.get(r),y=v.state.lights;if(I===!0&&(se===!0||e!==O)){let t=e===O&&r.id===D;ke.setState(r,e,t)}let b=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==y.state.version?b=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?b=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ke.numPlanes||_.numIntersection!==ke.numIntersection)?b=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(b=!0):b=!0:b=!0:b=!0:(b=!0,_.__version=r.version);let x=_.currentProgram;b===!0&&(x=it(r,t,i));let C=!1,w=!1,T=!1,k=x.getUniforms(),ee=_.uniforms;if(R.useProgram(x.program)&&(C=!0,w=!0,T=!0),r.id!==D&&(D=r.id,w=!0),C||O!==e){R.buffers.depth.getReversed()?(ce.copy(e.projectionMatrix),wt(ce),Tt(ce),k.setValue(L,`projectionMatrix`,ce)):k.setValue(L,`projectionMatrix`,e.projectionMatrix),k.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(L,ue.setFromMatrixPosition(e.matrixWorld)),_e.logarithmicDepthBuffer&&k.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),O!==e&&(O=e,w=!0,T=!0)}if(i.isSkinnedMesh){k.setOptional(L,i,`bindMatrix`),k.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(L,`boneTexture`,e.boneTexture,ye))}i.isBatchedMesh&&(k.setOptional(L,i,`batchingTexture`),k.setValue(L,`batchingTexture`,i._matricesTexture,ye),k.setOptional(L,i,`batchingIdTexture`),k.setValue(L,`batchingIdTexture`,i._indirectTexture,ye),k.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(L,`batchingColorTexture`,i._colorsTexture,ye));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Me.update(i,n,x),(w||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,k.setValue(L,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(ee.envMap.value=c,ee.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),w&&(k.setValue(L,`toneMappingExposure`,S.toneMappingExposure),_.needsLights&&ct(ee,T),a&&r.fog===!0&&Ee.refreshFogUniforms(ee,a),Ee.refreshMaterialUniforms(ee,r,P,N,v.state.transmissionRenderTarget[e.id]),tl.upload(L,at(_),ee,ye)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(tl.upload(L,at(_),ee,ye),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(L,`center`,i.center),k.setValue(L,`modelViewMatrix`,i.modelViewMatrix),k.setValue(L,`normalMatrix`,i.normalMatrix),k.setValue(L,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ze.update(n,x),ze.bind(n,x)}}return x}function ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(e,t,n){z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=n;let r=z.get(e);r.__hasExternalTextures=!0,r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||ge.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){E=e,w=t,T=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=z.get(e);if(s.__useDefaultFramebuffer!==void 0)R.bindFramebuffer(L.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)ye.setupRenderTarget(e);else if(s.__hasExternalTextures)ye.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);ye.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&ye.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,k.copy(e.viewport),ee.copy(e.scissor),A=e.scissorTest}else k.copy(F).multiplyScalar(P).floor(),ee.copy(ie).multiplyScalar(P).floor(),A=ae;if(R.bindFramebuffer(L.FRAMEBUFFER,i)&&r&&R.drawBuffers(e,i),R.viewport(k),R.scissor(ee),R.setScissorTest(A),a){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=z.get(e.texture),i=t||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}D=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){R.bindFramebuffer(L.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(!_e.textureFormatReadable(s)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!_e.textureTypeReadable(c)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,Fe.convert(s),Fe.convert(c),a)}finally{let e=E===null?null:z.get(E).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let s=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){let o=e.texture,c=o.format,l=o.type;if(!_e.textureFormatReadable(c))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!_e.textureTypeReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){R.bindFramebuffer(L.FRAMEBUFFER,s);let e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,e),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,Fe.convert(c),Fe.convert(l),0);let o=E===null?null:z.get(E).__webglFramebuffer;R.bindFramebuffer(L.FRAMEBUFFER,o);let u=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Ct(L,u,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.deleteBuffer(e),L.deleteSync(u),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){e.isTexture!==!0&&(St(`WebGLRenderer: copyFramebufferToTexture function signature has changed.`),t=arguments[0]||null,e=arguments[1]);let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ye.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()};let ut=L.createFramebuffer(),dt=L.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){e.isTexture!==!0&&(St(`WebGLRenderer: copyTextureToTexture function signature has changed.`),r=arguments[0]||null,e=arguments[1],t=arguments[2],a=arguments[3]||0,n=null),a===null&&(i===0?a=0:(St(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Fe.convert(t.format),_=Fe.convert(t.type),v;t.isData3DTexture?(ye.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ye.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(ye.setTexture2D(t,0),v=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(L.UNPACK_ROW_LENGTH),b=L.getParameter(L.UNPACK_IMAGE_HEIGHT),x=L.getParameter(L.UNPACK_SKIP_PIXELS),S=L.getParameter(L.UNPACK_SKIP_ROWS),C=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,l),L.pixelStorei(L.UNPACK_SKIP_ROWS,u),L.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,o,s,f,p,o,s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,ut),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,dt);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,o,s,f,p,o,s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(L.UNPACK_ROW_LENGTH,y),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(L.UNPACK_SKIP_PIXELS,x),L.pixelStorei(L.UNPACK_SKIP_ROWS,S),L.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&L.generateMipmap(v),R.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n=null,r=null,i=0){return e.isTexture!==!0&&(St(`WebGLRenderer: copyTextureToTexture3D function signature has changed.`),n=arguments[0]||null,r=arguments[1]||null,e=arguments[2],t=arguments[3],i=arguments[4]||0),St(`WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.`),this.copyTextureToTexture(e,t,n,r,i)},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&ye.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ye.setTextureCube(e,0):e.isData3DTexture?ye.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ye.setTexture2DArray(e,0):ye.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,R.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}};function pu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Or,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=mu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=mu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function mu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new vr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var hu=e=>(180+e)/360,gu=e=>(180-180/Math.PI*Math.log(Math.tan(Math.PI/4+e*Math.PI/360)))/360,[_u,vu]=e(n[0],n[1]),yu={x:hu(_u),y:gu(vu),z:0},bu=1/(2*Math.PI*6371008.8)/Math.cos(vu*Math.PI/180);function xu(e,t){return[(hu(e)-yu.x)/bu,(gu(t)-yu.y)/bu]}var Su=xu(...e(0,0)),Cu=xu(...e(1e3,0)),wu=xu(...e(0,1e3)),Tu=[(Cu[0]-Su[0])/1e3,(Cu[1]-Su[1])/1e3],Eu=[(wu[0]-Su[0])/1e3,(wu[1]-Su[1])/1e3],Du=Math.hypot(Tu[0],Tu[1]),Ou=(e,t)=>[Su[0]+Tu[0]*e+Eu[0]*t,Su[1]+Tu[1]*e+Eu[1]*t];function ku(e,t,n,r){let i=r[0]-n[0],a=r[1]-n[1],o=i*i+a*a||1,s=Math.max(0,Math.min(1,((e-n[0])*i+(t-n[1])*a)/o));return Math.hypot(e-n[0]-s*i,t-n[1]-s*a)}function Au(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function ju(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return Math.abs(t)/2}function Mu(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Nu=Tu[0]*Eu[1]-Eu[0]*Tu[1],Pu=(e,t)=>{let n=e-Su[0],r=t-Su[1];return[(n*Eu[1]-Eu[0]*r)/Nu,(Tu[0]*r-n*Tu[1])/Nu]};function Fu(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function Iu(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=Fu(n,r),l=Fu(n+1,r),u=Fu(n,r+1),d=Fu(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}var Lu=(e,t)=>Iu(e,t)*.55+Iu(e*2.1+7,t*2.1+3)*.3+Iu(e*4.3+1,t*4.3+9)*.15,Ru=0xf3f2f2,zu=0xe5534b,Bu=new U(.62,.62,.3).normalize(),Vu=new Map;function Hu(e,t=0,n=1){let r=`${e}|${t}|${n}`,i=Vu.get(r);return i||(i=new _o({color:e,fog:!1}),t&&(i.emissive=new G(t),i.emissiveIntensity=n),Vu.set(r,i)),i}var Uu=new Map;function Wu(e,t=1,n=1,r=!1){let i=`${e}|${t}|${n}|${r}`,a=Uu.get(i);return a||(a=new hr({color:new G(e).multiplyScalar(t),fog:!1,transparent:n<1||r,opacity:n,depthWrite:!(n<1||r),blending:r?2:1}),Uu.set(i,a)),a}new Hr(1,1,1).translate(0,.5,0);var Gu={stage_front:4.4,stage_crowd:2.8,bar:2.2,food:1.4,entrance:1.9,toilets:1.4,camping:.4},Ku=16;function qu(){let e=[];e.push([new Hr(.27,.82,.14).translate(0,.41,0),0]),e.push([new ga(.2,.15,.6,5).scale(1,1,.62).translate(0,1.11,0),0]);for(let t of[-1,1])e.push([new Hr(.075,.58,.085).translate(t*.245,1.12,0),2]);e.push([new uo(.125,0).translate(0,1.55,0),1]);let t=[],n=[],r=[],i=[],a=0;for(let[o,s]of e){let e=o.attributes.position,c=o.attributes.normal;for(let i=0;i<e.count;i++)t.push(e.getX(i),e.getY(i),e.getZ(i)),n.push(c.getX(i),c.getY(i),c.getZ(i)),r.push(s);if(o.index){let e=o.index.array;for(let t=0;t<e.length;t++)i.push(e[t]+a)}else for(let t=0;t<e.count;t++)i.push(t+a);a+=e.count}let o=new Jo;return o.setAttribute(`position`,new K(t,3)),o.setAttribute(`normal`,new K(n,3)),o.setAttribute(`aPart`,new K(r,1)),o.setIndex(i),o}function Ju(e,t,n){let r=1e9;for(let i=0;i<n.length;i++)r=Math.min(r,ku(e,t,n[i],n[(i+1)%n.length]));return Au(e,t,n)?r:-r}var Yu=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)};function Xu(e,t,n,r,i,a){let o=Object.entries(e.zones).slice(0,Ku),s={};o.forEach(([e],t)=>s[e]=t);let c=Du*Du,l=o.map(([,e])=>ju(e.poly)*c*(Gu[e.type]??1.5)),u=l.reduce((e,t)=>e+t,0),d=Math.min(1,a/Math.max(1,u)),f=[];for(let t of e.edges){let n=e.nodes[t.a],r=e.nodes[t.b];n&&r&&f.push({a:[n.x,n.y],b:[r.x,r.y],svc:t.zone==null})}let p=new Map,m=(e,t)=>e*100003+t;for(let e of f){let t=Math.floor(Math.min(e.a[0],e.b[0])/8),n=Math.floor(Math.max(e.a[0],e.b[0])/8),r=Math.floor(Math.min(e.a[1],e.b[1])/8),i=Math.floor(Math.max(e.a[1],e.b[1])/8);for(let a=t;a<=n;a++)for(let t=r;t<=i;t++){let n=m(a,t);p.has(n)||p.set(n,[]),p.get(n).push(e)}}let h=(e,t)=>{let n=1e9,r=Math.floor(e/8),i=Math.floor(t/8);for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)for(let s of p.get(m(r+a,i+o))??[])n=Math.min(n,ku(e,t,s.a,s.b)-(s.svc?2.5:0));return n},g=(e,t)=>n.some(n=>(e-n.x)**2+(t-n.y)**2<n.r*n.r),_=[],v=[],y=Mu(97);o.forEach(([,e],t)=>{let n=Math.round(l[t]*d);if(n<1)return;let a=e.poly.map(e=>e[0]),o=e.poly.map(e=>e[1]),s=Math.min(...a)-9,c=Math.max(...a)+9,u=Math.min(...o)-9,f=Math.max(...o)+9,p=e.type===`stage_front`||e.type===`stage_crowd`,m=(s+c)/2,b=(u+f)/2,x=null,S=1e9;for(let e of r){let t=Math.hypot(e.front[0]-m,e.front[1]-b);t<S&&(S=t,x=e)}let C=i.filter(e=>e.x>s-e.r&&e.x<c+e.r&&e.y>u-e.r&&e.y<f+e.r),w=(n,r)=>{let i=Yu(-9,6,Ju(n,r,e.poly)+(Lu(n/9+11,r/9-5)-.5)*10);if(i<=0||(i*=Yu(1.4,3.6,h(n,r)+(Lu(n/6,r/6)-.5)*2.4),i<=0))return 0;let a;if(p&&x){let e=n-x.front[0],t=r-x.front[1],i=Math.hypot(e,t)||1,o=Yu(-.35,.55,(e*x.dir[0]+t*x.dir[1])/i);a=(.18+.82*Math.exp(-i/(x.main?95:60)))*(.35+.65*o)}else{a=e.type===`camping`?.5:.12;for(let e of C)a=Math.max(a,Math.exp(-((n-e.x)**2+(r-e.y)**2)/(e.r*e.r)))}return i*a*(.45+.9*Lu(n/26+t*3.1,r/26-t*1.7))},T=[],E=0;for(;T.length<n&&E<n*14;){E++;let e=s+y()*(c-s),t=u+y()*(f-u),n=w(e,t);n<=0||y()>n||g(e,t)||T.push({x:e,y:t,score:n*.8+y()*.2})}T.sort((e,t)=>t.score-e.score),T.forEach((e,n)=>{let[r,i]=Ou(e.x,e.y),a=y()*Math.PI*2,o=null;if(p&&x)o=x.front;else if(C.length&&y()<.7){let t=C[0],n=1e9;for(let r of C){let i=(r.x-e.x)**2+(r.y-e.y)**2;i<n&&(n=i,t=r)}n<t.r*t.r*2.5&&(o=[t.x,t.y])}if(o){let[e,t]=Ou(o[0],o[1]);a=Math.atan2(e-r,t-i)+(y()-.5)*(p?.6:1.4)}_.push(r,i,a,.9+y()*.2),v.push(n/T.length,t,y()*6.283,y())})});let b=qu();b.instanceCount=_.length/4,b.setAttribute(`aP`,new li(new Float32Array(_),4)),b.setAttribute(`aQ`,new li(new Float32Array(v),4));let x=new li(new Float32Array(_.length/4*3),3);x.setUsage(He),b.setAttribute(`aPush`,x);let S=[0,1].map(e=>{let t=r[e];if(!t)return new zt(0,0,0,0);let[n,i]=Ou(t.front[0],t.front[1]);return new zt(n,i,t.main?1:.7,0)}),C={uTime:t.uTime,uBeat:t.uBeat,uDrop:t.uDrop,uFrac:{value:Array(Ku).fill(0)},uLvl:{value:Array(Ku).fill(0)},uJump:{value:o.map(([,e])=>e.type===`stage_front`?1:e.type===`stage_crowd`?.6:0).concat(Array(Ku-o.length).fill(0))},uStage:{value:S},uMoon:{value:Bu.clone()},uOpen:{value:0}},w=new q(b,new Xr({uniforms:C,vertexShader:`
      #define MAXZ ${Ku}
      attribute vec4 aP; attribute vec4 aQ; attribute float aPart; attribute vec3 aPush;
      uniform float uOpen; uniform float uTime; uniform float uBeat; uniform float uDrop; uniform float uFrac[MAXZ]; uniform float uLvl[MAXZ]; uniform float uJump[MAXZ];
      varying vec3 vN; varying vec3 vW; varying float vLvl; varying float vHue; varying float vPart; varying float vPhone;
      void main(){
        int zi = int(aQ.y + .5);
        if (aQ.x >= uFrac[zi]) { gl_Position = vec4(0., 0., 2., 1.); return; }
        float j = uJump[zi];
        float hop = j * (.1 + .14 * uDrop) * pow(max(0., sin(uTime * 13.19 + aQ.z)), 3.);
        float sway = (.05 + .08 * j) * sin(uTime * 2.1 + aQ.z);
        // pe culoar: pas lateral, cu fața spre echipa care trece
        float open = uOpen * smoothstep(0., .3, length(aPush.xy));
        float a = mix(aP.z + sway, aPush.z, open * .85);
        float c = cos(a), s = sin(a);
        vec3 p = position;
        // brațele sus la scenă: puțini oricând, mulți pe drop
        float up = step(fract(aQ.w * 37.1), j * (.08 + .5 * uDrop));
        if (aPart > 1.5 && up > .5) { p.y = 2. * 1.41 - p.y + .05; p.x *= 1.25; }
        p *= aP.w;
        p.y += hop;
        vec3 w = vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z) + vec3(aP.x + aPush.x * uOpen, 0., aP.y + aPush.y * uOpen);
        vN = vec3(c * normal.x + s * normal.z, normal.y, -s * normal.x + c * normal.z);
        vW = w; vLvl = uLvl[zi]; vHue = aQ.w; vPart = aPart;
        vPhone = step(.955, fract(aQ.w * 91.7)) * step(.5, j) * step(.5, aPart) * step(aPart, 1.5);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(w, 1.);
      }`,fragmentShader:`
      uniform float uTime; uniform float uBeat; uniform vec4 uStage[2]; uniform vec3 uMoon;
      varying vec3 vN; varying vec3 vW; varying float vLvl; varying float vHue; varying float vPart; varying float vPhone;
      void main(){
        // haine de vară, majoritatea închise, câteva tricouri deschise; pielea pe cap și pe brațe
        vec3 cloth = vec3(.06, .062, .068);
        if (vHue > .42) cloth = vec3(.12, .12, .125);
        if (vHue > .66) cloth = vec3(.08, .095, .13);
        if (vHue > .8) cloth = vec3(.3, .3, .29);
        if (vHue > .9) cloth = vec3(.17, .12, .09);
        vec3 skin = vec3(.42, .31, .25) * (.75 + .5 * fract(vHue * 13.7));
        vec3 base = vPart > .5 ? skin : cloth;
        if (vW.y < .8 && vPart < .5) base = vec3(.07, .075, .09) * (.8 + .6 * fract(vHue * 7.3));
        vec3 n = normalize(vN);
        float l = .3 + .55 * max(0., dot(n, uMoon)) + .12 * n.y;
        vec3 col = base * l;
        // lumina scenelor pe fețele întoarse spre ele
        for (int i = 0; i < 2; i++) {
          vec4 s = uStage[i];
          if (s.z <= 0.) continue;
          vec3 d = vec3(s.x - vW.x, 18., s.y - vW.z);
          float dist = length(d.xz);
          float k = s.z * exp(-dist / 70.) * (.55 + .45 * uBeat) * max(0., dot(n, normalize(d)));
          col += vec3(1., .9, .78) * k * .9 * (base + .08);
        }
        // riscul zonei: chihlimbar sau roșu care pulsează
        if (vLvl > 2.5) col = mix(col, vec3(.9, .33, .29), .38 + .2 * sin(uTime * 4.));
        else if (vLvl > 1.5) col = mix(col, vec3(.88, .65, .26), .3);
        // ecranele telefoanelor ridicate
        col += vec3(.9, .93, 1.) * vPhone * (.6 + .4 * sin(uTime * 3. + vHue * 50.)) * 1.4;
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`}));w.frustumCulled=!1,w.matrixAutoUpdate=!1;let T=_.length/4,E=0,D=``;return{mesh:w,zoneIndex:s,count:T,route:e=>{let t=e?e.slice(1).map(e=>`${e[0].toFixed(0)},${e[1].toFixed(0)}`).join(` `):``;if(t===D||(D=t,E=e&&e.length>1?1:0,!E))return;let n=3.2,r=x.array;for(let t=0;t<T;t++){let i=_[t*4],a=_[t*4+1],o=1e9,s=0,c=0,l=0,u=0;for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[d,f]=e[t],p=d-n,m=f-r,h=p*p+m*m||1,g=Math.max(0,Math.min(1,((i-n)*p+(a-r)*m)/h)),_=n+p*g,v=r+m*g,y=(i-_)**2+(a-v)**2;y<o&&(o=y,s=_,c=v,l=p,u=m)}let d=Math.sqrt(o);if(d<n){let e=i-s,o=a-c;d<.05&&(e=-u,o=l);let f=Math.hypot(e,o)||1,p=n-d+.25+v[t*4+3]*.6;r[t*3]=e/f*p,r[t*3+1]=o/f*p,r[t*3+2]=Math.atan2(-e,-o)}else r[t*3]=0,r[t*3+1]=0,r[t*3+2]=0}x.needsUpdate=!0},tick(e){let t=C.uOpen;t.value+=Math.sign(E-t.value)*Math.min(Math.abs(E-t.value),e/1.4)},set(e){o.forEach(([t,n],r)=>{let i=e[t],a=i?.dens;C.uFrac.value[r]=a==null?0:Math.min(1,a/(Gu[n.type]??1.5)),C.uLvl.value[r]=i?.lvl??0})}}}function Zu(e,t,n,r,i){let[a,o]=Ou(e[0],e[1]),[s,c]=Ou(t[0],t[1]),l=s-a,u=c-o,d=Math.hypot(l,u)||1,f=-u/d*(n/2),p=l/d*(n/2),m=l/d*(n/2),h=u/d*(n/2),g=r.pos.length/3;return r.pos.push(a-f-m,0,o-p-h,a+f-m,0,o+p-h,s-f+m,0,c-p+h,s+f+m,0,c+p+h),r.uv.push(i,0,i,1,i+d,0,i+d,1),r.idx.push(g,g+2,g+1,g+1,g+2,g+3),d}function Qu(e,t,n){return new Xr({transparent:!0,depthWrite:!1,depthTest:!1,side:2,uniforms:{uCol:{value:new G(e)},uA:{value:t},uDash:{value:+!!n}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uCol; uniform float uA; uniform float uDash; varying vec2 vUv;
      void main(){
        float v = abs(vUv.y - .5) * 2.;
        float a = uA * (1. - smoothstep(.7, 1., v));
        vec3 c = uCol;
        // marcajul din mijlocul drumului tehnic
        if (uDash > .5) c += vec3(.5, .36, .12) * step(v, .07) * step(fract(vUv.x / 6.), .45);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`})}function $u(e){let t=new J,n={pos:[],uv:[],idx:[]},r={pos:[],uv:[],idx:[]};for(let t of e.edges){let i=e.nodes[t.a],a=e.nodes[t.b];i&&a&&(t.zone==null?Zu([i.x,i.y],[a.x,a.y],6.5,r,0):Zu([i.x,i.y],[a.x,a.y],4.6,n,0))}let i=(e,t,n)=>{let r=new Or;r.setAttribute(`position`,new K(e.pos,3)),r.setAttribute(`uv`,new K(e.uv,2)),r.setIndex(e.idx);let i=new q(r,t);return i.renderOrder=n,i.frustumCulled=!1,i};return t.add(i(n,Qu(4012082,.34,!1),1)),t.add(i(r,Qu(1513499,.85,!0),2)),t}var ed={lat:43.9643,lon:28.6431},td=[[312.9,-107.3],[356.6,-89.5],[347.6,-68.1],[304,-85.6],[283.5,-36.6],[326.4,-20.2],[314.7,9.2],[271.5,-6.1],[171.8,226.5],[165.2,240.7],[214.3,259.1],[201.1,290.3],[138.3,265.6],[145.8,247.4],[126.5,238.5],[137.7,210.6],[70.5,187],[112.1,85.8],[83,75.3],[78.7,87.5],[65.7,82.9],[29,171.6],[-15.5,155.9],[-59.5,268.1],[-114.7,247.9],[-70.8,136.4],[-90,129.5],[-136.5,239.7],[-158.1,232.6],[-111.3,121.9],[-131.7,114.6],[-176.5,225.5],[-215.8,209.8],[-171.5,100.3],[-251.5,71.4],[-263.1,98.9],[-281.3,91.8],[-317.9,176.3],[-355.2,161.7],[-281.2,-2.4],[-171.9,-247.5],[-158.7,-277.9],[-153.7,-290.6],[34.6,-224.8],[23.3,-193.7],[256.7,-112],[274.7,-155.5],[302.1,-144.8],[323.8,-136.2]],nd=[[[-61.1,-497.2],[-83.4,-438.8],[425.6,-263],[448,-318.7]],[[-70,-425],[420,-262],[395,-190],[30,-300]]],rd=[[561.8,348.7],[564.7,364.4],[626.8,437.4],[639.9,448.4],[649,452.5],[653.5,448],[650.5,436.6],[639.6,422.6],[575.7,354.1]],Z=Math.PI*2,id=`'Figtree Variable', Figtree, system-ui, 'Arial Black', sans-serif`,ad=(e,t)=>`${e} ${t}px ${id}`;function od(e=1){let t=e>>>0||1;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function sd(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function cd(e){let t=1/0,n=1/0,r=-1/0,i=-1/0;for(let[a,o]of e)a<t&&(t=a),a>r&&(r=a),o<n&&(n=o),o>i&&(i=o);return{x0:t,z0:n,x1:r,z1:i}}function ld(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return t/2}function ud(e,t,n){if(e.length<3)return;let r=ro.triangulateShape(e.map(([e,t])=>new V(e,t)),[]);for(let i of r)for(let r of i)n.push(e[r][0],t,e[r][1])}function dd(e){let t=new Or;return t.setAttribute(`position`,new K(e,3)),t}function fd(e,t=.18,n=1){let r=new G(e),i={h:0,s:0,l:0};return r.getHSL(i),r.setHSL(i.h,i.s*(1-t),i.l),r.multiplyScalar(n)}var pd=[],md=!1;function hd(e){let{c:t,text:n,weight:r,px:i,pad:a}=e,o=t.getContext(`2d`);o.clearRect(0,0,t.width,t.height),o.font=ad(r,i);let s=o.measureText(n).width,c=t.width-a*2;o.save(),o.translate(t.width/2,t.height/2),s>c&&o.scale(c/s,1),o.textAlign=`center`,o.textBaseline=`middle`,o.fillStyle=`#fff`,o.fillText(n,0,0),o.restore()}function gd(){if(md||typeof document>`u`||!document.fonts)return;md=!0;let e=()=>{for(let e of pd)hd(e),e.tex.needsUpdate=!0};Promise.all([ad(900,96),ad(800,72)].map(e=>document.fonts.load(e))).then(e,()=>{}),document.fonts.ready.then(e,()=>{})}function _d(e,t=800,n=72,r=12){let i=document.createElement(`canvas`),a=i.getContext(`2d`);a.font=ad(t,n),i.width=Math.ceil(a.measureText(e).width*1.06+r*2),i.height=Math.ceil(n*1.3+r);let o=new Ri(i);o.colorSpace=Ie,o.anisotropy=4;let s={c:i,text:e,weight:t,px:n,pad:r,tex:o};return hd(s),pd.push(s),gd(),{tex:o,aspect:i.width/i.height}}function vd(e){let t=new Ri(e);return t.colorSpace=Ie,t.anisotropy=4,t}function yd(e,t=128){let n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`),i=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);for(let[t,n]of e)i.addColorStop(t,n);return r.fillStyle=i,r.fillRect(0,0,t,t),new Ri(n)}function bd(e){return e.traverse(e=>{e.userData.animated=!0,e.matrixAutoUpdate=!0,e.frustumCulled=!1}),e}var xd=e=>new G(e),Sd={shared:null,U:[],bulbs:[]},Cd=new Map,Q=(e,t={})=>{let n=`l`+e+JSON.stringify(t);return Cd.has(n)||Cd.set(n,new _o({color:fd(e,.1),fog:!1,...t})),Cd.get(n)},wd=(e,t=2)=>{let n=`g`+e+t;return Cd.has(n)||Cd.set(n,new hr({color:fd(e,.2,Math.min(.92,.3+t*.28)),fog:!1,toneMapped:!1})),Cd.get(n)},Td=e=>Math.PI-e*Math.PI/180,Ed=e=>[Math.sin(e*Math.PI/180),-Math.cos(e*Math.PI/180)];function Dd(e,t,n,r){Sd.bulbs.push({obj:e,pts:t,color:n,size:r})}var Od=new An,kd=new Wt,Ad=new U,jd=new U,Md=new U,Nd=new U,Pd=new U,Fd=new U,Id=new U,Ld=new U,Rd=new U,zd=new U;function Bd(){let e=new Map,t=[],n=new W,r=t=>{let n=e.get(t);return n||e.set(t,n={p:[],n:[],u:[]}),n},i=(e,t)=>t.set(e[0],e[1],e[2]).applyMatrix4(n),a=(e,t,n,r,i)=>{e.p.push(t.x,t.y,t.z),e.n.push(n.x,n.y,n.z),e.u.push(r,i)},o={at(e,r,i,a=0,s=0,c=0,l=1){return t.push(n),Od.set(s,a,c,`YXZ`),kd.setFromEuler(Od),Ad.set(e,r,i),jd.set(l,l,l),n=n.clone().multiply(new W().compose(Ad,kd,jd)),o},pop(){return n=t.pop()||new W,o},quad(e,t,s,c,l,u=[0,0,1,1],d){i(t,Md),i(s,Nd),i(c,Pd),i(l,Fd),Id.subVectors(Nd,Md),Ld.subVectors(Fd,Md),Rd.crossVectors(Id,Ld),Rd.lengthSq()<1e-14&&(Id.subVectors(Pd,Md),Rd.crossVectors(Id,Ld)),Rd.normalize();let f=!1;d&&(zd.set(d[0],d[1],d[2]).transformDirection(n),f=Rd.dot(zd)<0);let p=r(e),[m,h,g,_]=u;return f?(Rd.negate(),a(p,Md,Rd,m,h),a(p,Pd,Rd,g,_),a(p,Nd,Rd,g,h),a(p,Md,Rd,m,h),a(p,Fd,Rd,m,_),a(p,Pd,Rd,g,_)):(a(p,Md,Rd,m,h),a(p,Nd,Rd,g,h),a(p,Pd,Rd,g,_),a(p,Md,Rd,m,h),a(p,Pd,Rd,g,_),a(p,Fd,Rd,m,_)),o},tri(e,t,s,c,l){i(t,Md),i(s,Nd),i(c,Pd),Id.subVectors(Nd,Md),Ld.subVectors(Pd,Md),Rd.crossVectors(Id,Ld).normalize();let u=r(e);return l&&Rd.dot(zd.set(l[0],l[1],l[2]).transformDirection(n))<0?(Rd.negate(),a(u,Md,Rd,0,0),a(u,Pd,Rd,0,1),a(u,Nd,Rd,1,0)):(a(u,Md,Rd,0,0),a(u,Nd,Rd,1,0),a(u,Pd,Rd,0,1)),o},box(e,t,n,r,i,a,s,c=0){if(c)return o.at(e,t,n,c),o.box(0,0,0,r,i,a,s),o.pop();let l=r/2,u=i/2,d=a/2,f=(r,i,a)=>[e+r*l,t+i*u,n+a*d];return o.quad(s,f(-1,-1,1),f(1,-1,1),f(1,1,1),f(-1,1,1),[0,0,r,i]),o.quad(s,f(1,-1,-1),f(-1,-1,-1),f(-1,1,-1),f(1,1,-1),[0,0,r,i]),o.quad(s,f(1,-1,1),f(1,-1,-1),f(1,1,-1),f(1,1,1),[0,0,a,i]),o.quad(s,f(-1,-1,-1),f(-1,-1,1),f(-1,1,1),f(-1,1,-1),[0,0,a,i]),o.quad(s,f(-1,1,1),f(1,1,1),f(1,1,-1),f(-1,1,-1),[0,0,r,a]),t-u>.02&&o.quad(s,f(-1,-1,-1),f(1,-1,-1),f(1,-1,1),f(-1,-1,1),[0,0,r,a]),o},beam(e,t,n,r){let i=e[0],a=e[1],s=e[2],c=t[0]-i,l=t[1]-a,u=t[2]-s,d=Math.hypot(c,l,u);if(d<1e-4)return o;let f=[c/d,l/d,u/d],p=Math.abs(f[1])>.95?[1,0,0]:[0,1,0],m=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]],h=Math.hypot(...m);m=m.map(e=>e/h);let g=[m[1]*f[2]-m[2]*f[1],m[2]*f[0]-m[0]*f[2],m[0]*f[1]-m[1]*f[0]],_=n/2,v=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([e,t])=>[_*(e*m[0]+t*g[0]),_*(e*m[1]+t*g[1]),_*(e*m[2]+t*g[2])]);for(let e=0;e<4;e++){let c=v[e],l=v[(e+1)%4];o.quad(r,[i+c[0],a+c[1],s+c[2]],[i+l[0],a+l[1],s+l[2]],[t[0]+l[0],t[1]+l[1],t[2]+l[2]],[t[0]+c[0],t[1]+c[1],t[2]+c[2]],[0,0,n,d],[c[0]+l[0],c[1]+l[1],c[2]+l[2]])}return o},cyl(e,t,n,r,i,a,s,c=r,l=!0){for(let u=0;u<a;u++){let d=u/a*Z,f=(u+1)/a*Z,p=Math.cos(d),m=Math.sin(d),h=Math.cos(f),g=Math.sin(f);o.quad(s,[e+p*r,t,n+m*r],[e+h*r,t,n+g*r],[e+h*c,t+i,n+g*c],[e+p*c,t+i,n+m*c],[u/a*Z*r,0,(u+1)/a*Z*r,i],[p+h,0,m+g]),l&&c>.001&&o.tri(s,[e,t+i,n],[e+p*c,t+i,n+m*c],[e+h*c,t+i,n+g*c],[0,1,0])}return o},plane(e,t,n,r,i,a,s=[0,0,1,1],c=0){return o.at(t,n,r,c),o.quad(e,[-i/2,-a/2,0],[i/2,-a/2,0],[i/2,a/2,0],[-i/2,a/2,0],s),o.pop()},geo(e,t){let i=e.index?e.toNonIndexed():e,s=i.attributes.position,c=i.attributes.normal,l=i.attributes.uv,u=new H().getNormalMatrix(n),d=r(t);for(let e=0;e<s.count;e++)Md.fromBufferAttribute(s,e).applyMatrix4(n),c?Rd.fromBufferAttribute(c,e).applyMatrix3(u).normalize():Rd.set(0,1,0),a(d,Md,Rd,l?l.getX(e):0,l?l.getY(e):0);return o},geometry(t){let n=e.get(t),r=new Or;return r.setAttribute(`position`,new K(n.p,3)),r.setAttribute(`normal`,new K(n.n,3)),r.setAttribute(`uv`,new K(n.u,2)),r},build(t){let n=t||new J;for(let[t,r]of e){if(!r.p.length)continue;let e=o.geometry(t),i=r.p.length/3,a=i>65535?new Uint32Array(i):new Uint16Array(i);for(let e=0;e<i;e++)a[e]=e;e.setIndex(new vr(a,1)),n.add(new q(e,t))}return e.clear(),n}};return o}function Vd(e,t,n,r,i,a=!0){let o=new U(...t),s=new U(...n).sub(o),c=s.length();if(c<.05)return;s.divideScalar(c);let l=Math.abs(s.y)>.95?new U(1,0,0):new U(0,1,0),u=new U().crossVectors(s,l).normalize(),d=new U().crossVectors(u,s).normalize(),f=r/2,p=Math.max(.05,r*.12),m=Math.max(.035,r*.065),h=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([e,t])=>u.clone().multiplyScalar(e*f).addScaledVector(d,t*f)),g=(e,t)=>[o.x+s.x*e+t.x,o.y+s.y*e+t.y,o.z+s.z*e+t.z];for(let t of h)e.beam(g(0,t),g(c,t),p,i);let _=Math.max(1,Math.round(c/(r*1.15))),v=c/_;for(let t=0;t<4;t++){let n=h[t],r=h[(t+1)%4];for(let t=0;t<_;t++)e.beam(g(t*v,t%2?n:r),g((t+1)*v,t%2?r:n),m,i)}if(a)for(let t of[.02,c-.02])for(let n=0;n<4;n++)e.beam(g(t,h[n]),g(t,h[(n+1)%4]),m,i)}var Hd=null;function Ud(){return Hd||={steel:Q(`#aab1ba`),steelD:Q(`#6f767e`),alu:Q(`#9aa1a8`),black:Q(`#0c0d0f`),grille:Q(`#22262b`),dark:Q(`#17191d`),deck:Q(`#2c2f34`),skirt:Q(`#101113`),fabric:Q(`#d3cfc5`),fabricD:Q(`#a9a59b`),wood:Q(`#6e5038`),woodL:Q(`#9a7650`),woodD:Q(`#3e2e22`),glass:Q(`#1b2530`),rubber:Q(`#141414`),white:Q(`#d6d8db`),concrete:Q(`#6d6e70`),red:Q(`#a3242c`),yellow:Q(`#d9b21f`)}}var Wd=null;function Gd(){if(Wd)return Wd;let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=od(77);t.fillStyle=`#3b4045`,t.fillRect(0,0,256,256);for(let e=0;e<90;e++){let e=n()*256,r=n()*256,i=18+n()*46,a=n()*Z;t.save(),t.translate(e,r),t.rotate(a),t.fillStyle=[`#2a2e33`,`#4c5258`,`#5a6066`,`#24282c`,`#33473b`][n()*5|0],t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(i*.5,-i*.36,i,0),t.quadraticCurveTo(i*.5,i*.36,0,0),t.fill(),t.strokeStyle=`rgba(18,20,22,.55)`,t.lineWidth=1,t.beginPath(),t.moveTo(0,0),t.lineTo(i,0),t.stroke(),t.restore()}t.strokeStyle=`rgba(8,9,10,.8)`,t.lineWidth=3,t.strokeRect(0,0,256,256),t.beginPath(),t.moveTo(0,128),t.lineTo(256,128),t.stroke();let i=vd(e);return i.wrapS=i.wrapT=r,i.repeat.set(.25,.25),Wd=new _o({map:i,color:fd(`#ffffff`,.1,.92),fog:!1})}var Kd=null;function qd(){if(Kd)return Kd;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,128,0);n.addColorStop(0,`#2b2e33`),n.addColorStop(.5,`#34383e`),n.addColorStop(1,`#2b2e33`),t.fillStyle=n,t.fillRect(0,0,128,128),t.fillStyle=`#43484f`;for(let e=0;e<128;e+=64)t.fillRect(e,0,3,128);t.fillStyle=`rgba(10,11,13,.5)`,t.fillRect(0,0,128,2),t.fillRect(0,64,128,1);let i=vd(e);return i.wrapS=i.wrapT=r,i.repeat.set(.25,.25),Kd=new _o({map:i,color:fd(`#ffffff`,.1,.85),fog:!1})}var Jd={c:null,tex:null,mat:null,slots:new Map,cx:0,cy:0,draws:[]},Yd=1024,Xd=256,Zd=128;function Qd(){if(Jd.c)return Jd;if(Jd.c=document.createElement(`canvas`),Jd.c.width=Jd.c.height=Yd,Jd.tex=vd(Jd.c),Jd.mat=new hr({map:Jd.tex,color:new G(.78,.78,.78),fog:!1,toneMapped:!1}),typeof document<`u`&&document.fonts){let e=()=>{for(let e of Jd.draws)e();Jd.tex.needsUpdate=!0};Promise.all([ad(900,60),ad(700,30)].map(e=>document.fonts.load(e))).then(e,()=>{}),document.fonts.ready.then(e,()=>{})}return Jd}var $d=()=>Qd().mat;function ef(e,t,n=1){let r=Qd();if(r.slots.has(e))return r.slots.get(e);r.cx+n>Yd/Xd&&(r.cx=0,r.cy++);let i=r.cx*Xd,a=r.cy%(Yd/Zd)*Zd,o=n*Xd;r.cx+=n;let s=()=>{let e=r.c.getContext(`2d`);e.save(),e.translate(i,a),e.beginPath(),e.rect(0,0,o,Zd),e.clip(),e.clearRect(0,0,o,Zd),t(e,o,Zd),e.restore()};s(),r.draws.push(s),r.tex.needsUpdate=!0;let c=[(i+2)/Yd,1-(a+Zd-2)/Yd,(i+o-2)/Yd,1-(a+2)/Yd];return r.slots.set(e,c),c}function tf(e,t=[],n=`#121418`,r=`#f2efe6`,i=`#ffb000`){return ef(`b|`+e+`|`+t.join(`|`)+n+r+i,(a,o,s)=>{a.fillStyle=n,a.fillRect(0,0,o,s),a.strokeStyle=i,a.lineWidth=4,a.strokeRect(4,4,o-8,s-8),a.textAlign=`center`,a.textBaseline=`middle`,a.fillStyle=r,t.length?(a.font=ad(900,34),a.fillStyle=i,a.fillText(e,o/2,26,o-20),a.font=ad(700,19),a.textAlign=`left`,a.fillStyle=r,t.slice(0,4).forEach((e,t)=>{let[n,r]=e.split(`~`);a.fillText(n,16,56+t*20,170),r&&(a.textAlign=`right`,a.fillText(r,o-16,56+t*20),a.textAlign=`left`)})):(a.font=ad(900,64),a.fillText(e,o/2,s/2+3,o-24))})}function nf(e,t,n=0){let r=new Xr({fog:!1,uniforms:{uTime:{value:0},uBeat:{value:0},uA:{value:fd(e[0],.15)},uB:{value:fd(e[1],.15)},uC:{value:fd(e[2],.15)},uLogo:{value:t},uMode:{value:n},uScene:{value:0},uRes:{value:new V(160,90)},uOn:{value:1}},vertexShader:`
      attribute vec4 aLed; uniform vec2 uRes; uniform float uMode; varying vec2 vUv; varying vec4 vL;
      void main(){ vUv = uv; vL = aLed.x > .5 ? aLed : vec4(uRes, 0., uMode); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
      uniform float uTime, uBeat, uScene, uOn; uniform vec3 uA, uB, uC; uniform sampler2D uLogo;
      varying vec2 vUv; varying vec4 vL;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      vec3 pal3(float k){ k = fract(k) * 3.; return k < 1. ? mix(uA, uB, k) : k < 2. ? mix(uB, uC, k - 1.) : mix(uC, uA, k - 2.); }
      float seg(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)); }
      void main(){
        vec2 res = max(vL.xy, vec2(2.)); float seed = vL.z, mode = vL.w;
        vec2 cell = vUv * res, px = (floor(cell) + .5) / res;
        float asp = res.x / res.y, t = uTime + seed * 1.7, s = mod(uScene, 5.);
        vec2 q = (px - .5) * vec2(asp, 1.);
        vec3 col;
        if (mode > 1.5) {
          // IMAG: artistul în contralumină, fum colorat, capetele publicului jos
          vec2 c = (px - vec2(.5, .40)) * vec2(asp, 1.);
          col = mix(uB * .22, uA * .75, smoothstep(-.2, 1., px.y + sin(px.x * 4. + t * .5) * .08));
          col += vec3(.55) * pow(max(0., 1. - abs(c.x + sin(t * .7) * .05) * 2.6), 3.) * smoothstep(-.1, .6, c.y);
          float up = .24 + .05 * sin(t * 2.1);
          float sil = min(length(c - vec2(0., .17)) - .06, seg(c, vec2(0., .08), vec2(0., -.3)) - .075);
          sil = min(sil, min(seg(c, vec2(-.07, .07), vec2(-.19, up)), seg(c, vec2(.07, .07), vec2(.2, up - .1))) - .026);
          col = mix(col, vec3(.015), smoothstep(.008, -.008, sil));
          float crowd = .1 + .025 * sin(px.x * 70.) + .02 * sin(px.x * 23. + 1.) + .03 * h21(vec2(floor(px.x * 30.), 3.));
          col = mix(col, vec3(.01), step(px.y, crowd));
        } else if (s < 1.) {
          float k = sin(q.x * 3.1 + t * .8) + sin(q.y * 4.3 - t * .6 + sin(q.x * 1.7 + t * .3) * 1.6);
          col = pal3(k * .16 + t * .03) * (.45 + .55 * smoothstep(-1.6, 1.6, k));
        } else if (s < 2.) {
          float r = length(q) + .002, a = atan(q.y, q.x), z = .3 / r + t * 1.1;
          col = mix(uA, uB, step(.5, fract(z * 1.2))) * step(.3, fract(a * 1.273 + z * .1)) * smoothstep(0., .35, r);
          col += uC * pow(max(0., 1. - r * 2.5), 4.) * (.4 + uBeat);
        } else if (s < 3.) {
          float n = min(res.x, 40.), i = floor(px.x * n), lv = .12 + .78 * pow(h21(vec2(i + seed, floor(t * 7.))), 1.4) * (.65 + .35 * uBeat);
          col = mix(uA, uB, px.y) * step(px.y, lv) * step(.2, fract(px.x * n)) + uC * step(abs(px.y - lv - .03), .015) + uB * .06;
        } else if (s < 4.) {
          float d = (px.x * asp + px.y), b = fract(d * 2.5 - t * .7);
          col = mix(uC * .1, mix(uA, uB, step(.5, fract(d * 1.25 - t * .35))), smoothstep(0., .05, b) * smoothstep(.6, .5, b));
          col += vec3(.35) * pow(uBeat, 6.);
        } else {
          vec2 bl = floor(px * vec2(14., 8.) + vec2(0., floor(t * 3.)));
          float n = h21(bl + floor(t * 6.) + seed);
          col = mix(uA, uB, n) * step(.32, n); col = mix(col, uC, step(.93, n));
        }
        if (mode < .5 && (s < 1. || s > 3.5)) {
          float lw = asp > 2. ? 1.24 / asp : .86, lh = asp > 2. ? .62 : .43 * asp;
          vec2 lu = (vUv - .5) / vec2(lw, lh) + .5;
          float la = step(0., lu.x) * step(lu.x, 1.) * step(0., lu.y) * step(lu.y, 1.) * texture2D(uLogo, lu).a;
          col = mix(col * .55, vec3(.93), la);
        }
        vec2 g = fract(cell), fw = fwidth(cell);
        float vis = 1. - smoothstep(.18, .55, max(fw.x, fw.y));
        float dots = smoothstep(0., .22, g.x) * smoothstep(1., .78, g.x) * smoothstep(0., .22, g.y) * smoothstep(1., .78, g.y);
        col *= mix(1., .3 + .7 * dots, vis);
        col *= 1. - .3 * pow(length(vUv - .5) * 1.25, 3.);
        col *= (.64 + uBeat * .16) * uOn;
        float l = dot(col, vec3(.299, .587, .114));
        col = clamp(mix(vec3(l), col, .86), 0., 1.);
        gl_FragColor = vec4(col, 1.);
        #include <colorspace_fragment>
      }`});return r.defaultAttributeValues.aLed=[0,0,0,1],Sd.U.push(r.uniforms),r}function rf(e,t,n=0,r=0,i=3.2,a=null){let o=a||new fo(e,t),s=o.attributes.position.count,c=new Float32Array(s*4),l=Math.max(4,Math.round(e*i)),u=Math.max(4,Math.round(t*i));for(let e=0;e<s;e++)c.set([l,u,r,n],e*4);return o.setAttribute(`aLed`,new vr(c,4)),o}var af=(()=>{let e=new ga(.18,1,1,16,1,!0);return e.translate(0,-.5,0),e.rotateX(-Math.PI/2),e})();function of(e){return new Xr({transparent:!0,depthWrite:!1,blending:2,side:2,fog:!1,uniforms:{uCol:{value:fd(e,.2)},uInt:{value:.3},uCam:Sd.shared.uCam},vertexShader:`uniform vec3 uCam; varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){ vT = uv.y; vec4 wp = modelMatrix * vec4(position, 1.);
        vN = normalize(normalMatrix * normal); vV = normalize(uCam - wp.xyz);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uCol; uniform float uInt; varying float vT; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 1.8);
        float vt = clamp(vT, 0., 1.); float a = pow(vt, 2.2) * edge * uInt * .8 + pow(vt, 18.) * uInt;
        a = clamp(a, 0., 1.);
        gl_FragColor = vec4(uCol * a, a); }`})}function sf(e,t=150,n=9){let r=new q(af,of(e));return r.scale.set(n,n,t),r.frustumCulled=!1,r}var cf={};function lf(e=`BEACH, PLEASE!`,t=``){let n=e+t;if(cf[n])return cf[n];let r=document.createElement(`canvas`);r.width=1024,r.height=512;let i=new Ri(r);i.colorSpace=Ie;let a=()=>{let n=r.getContext(`2d`);n.clearRect(0,0,1024,512),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff`,n.font=ad(900,128);let a=e.split(` `);a.length>1?(n.fillText(a[0],512,t?170:200,980),n.fillText(a.slice(1).join(` `),512,t?300:330,980)):n.fillText(e,512,256,980),t&&(n.font=ad(700,56),n.fillText(t,512,420,980)),i.needsUpdate=!0};return a(),typeof document<`u`&&document.fonts&&document.fonts.load(ad(900,128)).then(a,()=>{}),cf[n]=i}function uf(e,t,n=`#ffffff`,r=.9,i=800){let{tex:a,aspect:o}=_d(e,i,i>=900?96:72,10);return new q(new fo(t*o,t),new hr({map:a,color:fd(n,.15,Math.min(.95,r)),transparent:!0,depthWrite:!1,side:2,toneMapped:!1,fog:!1}))}function df(e,t,n,r,i,a=0,o=1){let s=Ud(),c=1.25*o,l=.36*o,u=.72*o;e.at(t,n,r,a),e.box(0,-.12,-u/2,c*1.1,.16,u*1.1,s.steelD),e.beam([-c*.4,0,-u/2],[-c*.4,3,-u/2],.04,s.steelD),e.beam([c*.4,0,-u/2],[c*.4,3,-u/2],.04,s.steelD);let d=-.2,f=0,p=0;for(let t=0;t<i;t++)p+=t<i*.4?.01:t<i*.75?.035:.07,e.at(0,d,f,0,p),e.box(0,-l/2,-u/2,c,l*.97,u,s.black),e.box(0,-l/2,.012,c*.92,l*.78,.03,s.grille),e.pop(),d-=Math.cos(p)*l,f-=Math.sin(p)*l;e.pop()}function ff(e,t,n,r,i,a=0){let o=Ud();e.at(t,0,n,a);for(let t=0;t<r;t++)for(let n=0;n<i;n++){let i=(t-(r-1)/2)*1.18;e.box(i,.46+n*.9,0,1.14,.88,.95,o.black),e.box(i,.46+n*.9,.48,.96,.7,.02,o.grille)}e.pop()}function pf(e,t,n){let r=Ud(),i=Math.hypot(n[0]-t[0],n[1]-t[1]),a=Math.max(1,Math.round(i)),o=Math.atan2(n[0]-t[0],n[1]-t[1])-Math.PI/2;for(let s=0;s<a;s++){let c=(s+.5)/a;e.at(t[0]+(n[0]-t[0])*c,0,t[1]+(n[1]-t[1])*c,o),e.box(0,.62,0,i/a-.04,1.16,.06,r.alu),e.box(0,1.22,-.06,i/a-.02,.07,.22,r.steel),e.box(0,.03,.5,i/a-.04,.06,1,r.alu),e.box(0,.35,.25,.05,.6,.5,r.steelD),e.pop()}}function mf(e,t,n,r=7){let i=Ud(),a=Math.hypot(n[0]-t[0],n[1]-t[1]),o=Math.max(1,Math.round(a/2.3)),s=Math.atan2(n[0]-t[0],n[1]-t[1]);for(let c=0;c<o;c++){let l=(c+.5)/o,u=a/o-.08;e.at(t[0]+(n[0]-t[0])*l,0,t[1]+(n[1]-t[1])*l,s),e.beam([0,1.08,-u/2],[0,1.08,u/2],.045,i.alu),e.beam([0,.14,-u/2],[0,.14,u/2],.045,i.alu);for(let t of[-1,1])e.beam([0,.05,t*u/2],[0,1.08,t*u/2],.05,i.alu),e.box(0,.02,t*(u/2-.12),.55,.04,.06,i.steelD);for(let t=1;t<=r;t++){let n=-u/2+t/(r+1)*u;e.beam([0,.14,n],[0,1.08,n],.025,i.alu)}e.pop()}}function hf(e,t,n,r,i,a,o,s,c=0,l=!0){let u=Ud(),d=r/2,f=i/2;if(e.at(t,0,n,c),l)for(let[t,n]of[[-d,-f],[d,-f],[d,f],[-d,f]])e.box(t*.97,a/2,n*.97,.08,a,.08,u.alu);let p=[0,a+o,0],m=[[-d,a,f],[d,a,f],[d,a,-f],[-d,a,-f]];for(let t=0;t<4;t++)e.tri(s,m[t],m[(t+1)%4],p,[m[t][0]+m[(t+1)%4][0],.5,m[t][2]+m[(t+1)%4][2]]);e.box(0,a-.15,f,r,.3,.03,s),e.box(0,a-.15,-f,r,.3,.03,s),e.box(d,a-.15,0,.03,.3,i,s),e.box(-d,a-.15,0,.03,.3,i,s),e.pop()}function gf(e,t,n,r,i,a=0,o){let s=Ud(),c=Math.max(2,Math.round(i/.19)),l=.28;e.at(t,0,n,a);for(let t=0;t<c;t++)e.box(0,(t+.5)*(i/c),-t*l,r,i/c,l,o||s.steelD);for(let t of[-1,1])e.beam([t*r/2,1,.1],[t*r/2,i+1,-c*l],.05,s.alu);e.pop()}function _f(e,t,n,r,i,a,o=-1){let s=Ud(),c=[[-i/2,a/2],[i/2,a/2],[i/2,-a/2],[-i/2,-a/2]];for(let i=0;i<4;i++){if(i===o)continue;let a=c[i],l=c[(i+1)%4];e.beam([t+a[0],n+1.05,r+a[1]],[t+l[0],n+1.05,r+l[1]],.05,s.alu),e.beam([t+a[0],n+.5,r+a[1]],[t+l[0],n+.5,r+l[1]],.035,s.alu);let u=Math.hypot(l[0]-a[0],l[1]-a[1]),d=Math.max(1,Math.round(u/1.5));for(let i=0;i<=d;i++){let o=i/d;e.beam([t+a[0]+(l[0]-a[0])*o,n,r+a[1]+(l[1]-a[1])*o],[t+a[0]+(l[0]-a[0])*o,n+1.05,r+a[1]+(l[1]-a[1])*o],.045,s.alu)}}}function vf(e){let{w:t=60,h:n=22,d:r=20,pal:i=[`#ff2d8a`,`#ffb000`,`#28d7ff`],kind:a=`main`,name:o=``}=e,s=a===`main`,c=a===`small`,l=new J;l.position.set(e.x,0,e.z),l.rotation.y=Td(e.facing);let u=new J;u.position.copy(l.position),u.rotation.copy(l.rotation);let d=Ud(),f=Bd(),p=d.steel,m=d.black,h=[],g=[],_=[],v=s?.76:c?.4:.52,y=s?2.2:c?1:1.8,b=t*.86,x=t*.43,S=r*.42,C=(e.seed||0)*3.1,w=e.ring||e.id===`arena`||e.logo===`NIBIRU`;f.box(0,y-.1,0,b,.2,r,d.deck),f.box(0,(y-.2)/2,r/2-.05,b,y-.2,.1,d.skirt),f.box(0,(y-.2)/2,-r/2+.05,b,y-.2,.1,d.skirt);for(let e of[-1,1]){f.box(e*(b/2-.05),(y-.2)/2,0,.1,y-.2,r,d.skirt);let n=(t-b)/2+(c?.5:2.5);f.box(e*(b/2+n/2),y*.36,-r*.18,n,y*.72,r*.62,d.dark),c||gf(f,e*(b/2-2),-r/2-.2+Math.round(y/.19)*.28,1.4,y,Math.PI,d.steelD)}for(let e=-3;e<=3;e++)f.box(e*b/7,y-.21,r/2-.4,.02,.02,.02,d.deck);let T=[[-x,-S],[x,-S],[-x,S],[x,S]];s&&T.push([0,-S]);for(let[e,t]of T)if(Vd(f,[e,.3,t],[e,n+v*.5,t],v,p),f.box(e,.15,t,v*2.6,.3,v*2.6,d.steelD),f.box(e,n-v*.3,t,v*1.5,v*1.6,v*1.5,d.steelD),f.box(e,n+v*1.3,t,v*.9,v*1.2,v*.9,d.black),!c)for(let n of[-1,1])f.box(e+n*v*1.6,.35,t,v*1.2,.7,v*1.2,d.concrete);let E=x+v*1.2,D=s?[-x,-x/3,x/3,x]:c||w?[-x,x]:[-x,0,x];if(w)for(let e of[-1,1])for(let t of[-S,S])Vd(f,[e*(x-3),n,t],[e*(x+3),n,t],v,p);else for(let e of[-S,0,S])Vd(f,[-E,n,e],[E,n,e],v,p);for(let e of D)Vd(f,[e,n,-S-v],[e,n,S+v],v*.85,p,!1);let O=qd();if(!w){let e=E*2+v*2,t=S*2+v*3,r=n+v*.6,i=c?.5:s?3.2:1.6;f.quad(O,[-e/2,r,t/2],[e/2,r,t/2],[e/2,r+i,0],[-e/2,r+i,0],[0,0,e,t/2],[0,1,.3]),f.quad(O,[e/2,r,-t/2],[-e/2,r,-t/2],[-e/2,r+i,0],[e/2,r+i,0],[0,0,e,t/2],[0,1,-.3]);for(let n of[-1,1])f.tri(O,[n*e/2,r,t/2],[n*e/2,r,-t/2],[n*e/2,r+i,0],[n,0,0]);s||f.box(0,n-v*.9,S+v*.7,e,v*1.6,.08,m)}let k=Math.round(E*2/(c?1.6:1.9));for(let e of[S,0])for(let t=0;t<k;t++){let r=-E+(t+.5)*(E*2/k);w&&Math.abs(r)<x-3||(f.box(r,n-v*.5-.32,e,.36,.28,.36,m),f.box(r,n-v*.5-.62,e,.3,.34,.3,d.grille))}for(let e of D)for(let t=0;t<4;t++)f.box(e,n-v*.5-.3,-S+(t+.5)*(2*S/4),.5,.3,.4,m);let ee=nf(i,lf(e.logo||`BEACH, PLEASE!`,e.logoSub||``),0);_.push(ee);let A=(e,t,n,r,i,a,o,c=0,u=null)=>{let d=new q(rf(e,t,n,r+C,s?7:9,u),ee);return d.position.set(i,a,o),d.rotation.y=c,l.add(d),d},te=t*(s?.62:.66),j=(n-y-2)*.8,M=y+.8+j/2,N=-r*.4;if(w){let e=(n-y)*.58,r=y+.8+e;A(e*2,e*2,0,0,0,r,N+.4,0,new ha(e*.82,64)),f.at(0,r,N),f.geo(new go(e*.92,e*.1,8,64),Q(`#4a4f57`)),f.geo(new go(e*1.02,e*.05,6,64),d.steelD),f.pop();let a=[];for(let t=0;t<36;t++){let n=t/36*Z;a.push(Math.cos(n)*e*.92,r+Math.sin(n)*e*.92,N+e*.11)}Dd(l,a,i[2],.28);for(let n of[-1,1])for(let r=0;r<2;r++){let i=t*(.62-r*.24),a=3.4-r*.6,o=n*(e+i/2+.5+r*1.5),s=y+2.4+r*4.4;A(i,a,1,r+(n>0?2:0),o,s,N+2+r*.4),f.box(o,s,N+1.6+r*.4,i+.4,a+.4,.5,m),f.box(o,(s-a/2)/2,N+1.6+r*.4,.5,s-a/2,.5,d.steelD)}}else A(te,j,0,0,0,M,N),f.box(0,M,N-.45,te+.8,j+.8,.6,m);for(let e=0;e<=Math.round(te/2.5);e++){let t=-te/2+e*2.5;f.beam([t,y,N-1.4],[t,y+j+1,N-1.4],.05,d.steelD)}for(let e=0;e<=Math.round(j/2);e++)f.beam([-te/2,y+e*2,N-1.4],[te/2,y+e*2,N-1.4],.05,d.steelD);if(a===`second`){let e=s?9:6,i=e*1.55,a=n*.52+2;for(let n of[-1,1]){let o=n*(t*.5+e*.6),s=-r*.1,c=-n*.18;A(e,i,2,n,o,a,s,c),f.box(o-Math.sin(c)*.35,a,s-Math.cos(c)*.35,e+.8,i+.8,.5,m,c);for(let t of[-1,1])Vd(f,[o+t*(e/2+.2)*Math.cos(c),.3,s-.9+e/2*t*-Math.sin(c)],[o+t*(e/2+.2)*Math.cos(c),a+i/2+.8,s-.9+e/2*t*-Math.sin(c)],v*.7,p);f.box(o,.2,s-.9,e+2,.4,2,d.steelD,c)}}if(c)for(let e of[-1,1])ff(f,e*(b/2-.6),r/2-.8,1,1),f.at(0,y,0),f.box(e*(b/2-.6),.45,r/2-.8,.6,.9,.5,m),f.pop();else{let e=s?16:11;for(let t of[-1,1])df(f,t*(te/2+(s?.4:1.8)),n-v,S+.2,e,0,s?1:.85),df(f,t*(x+v*.2),n-v,S-1.6,e-4,t*.5,s?1:.85);let t=s?7:4;for(let e of[-1,1])for(let n=0;n<t;n++)ff(f,e*(2.4+n*(b/2-3)/t),r/2+.9,1,s?2:1)}f.at(0,y,0);let P=c?2.4:s?9:6,ne=c?1.4:s?4:3,re=c?.4:1.2;f.box(0,re/2,-r*.12,P,re,ne,d.dark),f.box(0,re+.5,-r*.12+ne*.25,Math.min(P*.5,3.6),1,.9,m),f.box(0,re+1.02,-r*.12+ne*.25,Math.min(P*.5,3.6)-.2,.06,.7,d.grille);for(let e=-2;e<=2;e++)f.box(e*.62,re+1.1,-r*.12+ne*.25,.4,.08,.45,m);for(let e=0;e<(c?2:6);e++){let t=((e+.5)/(c?2:6)-.5)*b*.8;f.at(t,0,r/2-1.1,0,-.45),f.box(0,.22,0,.75,.42,.6,m),f.pop()}if(!c)for(let e of[-1,1])f.box(e*b*.3,.9,-r*.3,2.2,1.8,1.2,m),f.box(e*b*.42,.6,-r*.18,1.2,1.2,1.4,d.grille);f.pop();let F=wd(i[0],.9);if(f.box(0,y+re-.15,-r*.12+ne/2+.02,P-.2,.12,.04,F),f.box(0,y-.25,r/2+.02,b,.08,.04,F),s){let t=9.5,r=n-v-t/2-.4,a=S+v+.6,o=new Or;o.setAttribute(`position`,new K([-6,t/2,0,0,-4.75,0,6,t/2,0],3)),o.setAttribute(`uv`,new K([0,1,.5,0,1,1],2)),o.setAttribute(`normal`,new K([0,0,1,0,0,1,0,0,1],3));let s=new q(o,new hr({map:Sf(e.title||`BEACH, PLEASE!`,i[0]),color:new G(.85,.85,.85),fog:!1,toneMapped:!1}));s.position.set(0,r,a),l.add(s),f.at(0,r,a-.3);let c=[[-6.5,5.15,0],[6.5,5.15,0],[0,-5.45,0]];for(let e=0;e<3;e++)f.beam(c[e],c[(e+1)%3],.55,Q(`#2c3035`));for(let e=0;e<3;e++)f.beam([c[e][0]*1.02,c[e][1]*1.02,.3],[c[(e+1)%3][0]*1.02,c[(e+1)%3][1]*1.02,.3],.14,wd(i[0],1.2));f.pop(),f.beam([-3,r+t/2+.4,a-.3],[-3,n-v/2,S],.04,d.steelD),f.beam([3,r+t/2+.4,a-.3],[3,n-v/2,S],.04,d.steelD)}else if(o&&!w){let e=uf(o.toUpperCase(),c?.9:1.6,i[0],.9,800);e.position.set(0,n-v*.9,S+v*.7+.06),l.add(e)}let ie=r/2+(c?2:3.5),ae=c?b*.6:b*.55;if(pf(f,[-ae,ie],[ae,ie]),!c)for(let e of[-1,1])pf(f,[e*ae,ie],[e*(ae+4),r/2-1]);let oe=s||a===`second`?4:2,I=s?150:a===`second`?95:55;for(let e=0;e<oe;e++){let a=new qn;a.position.set(w?(e<2?-1:1)*(x+(e%2?1.5:-1.5)):((e+.5)/oe-.5)*t*.82,n-1.6,r*.42);let o=sf(i[e%3],I,s?6:4.5);a.add(o);let c=new q(new Hr(.7,.8,.7),m);a.add(c),l.add(bd(a)),h.push({piv:a,mat:o.material,top:!0,k:e,n:oe,phase:e*.7})}if(s)for(let e=0;e<4;e++){let i=new qn;i.position.set((e/3-.5)*t*.4,n-.8,r*.42);let a=new q(new ga(.06,.06,1,4,1,!0).translate(0,.5,0).rotateX(Math.PI/2),new hr({color:fd(e%2?`#39ff7a`:`#3cf2ff`,.2,.9),transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1,fog:!1}));a.scale.set(1,1,260),a.frustumCulled=!1,i.add(a),i.visible=!1,l.add(bd(i)),g.push({piv:i,mat:a.material,i:e})}let se=new hr({map:yd([[0,`rgba(255,255,255,1)`],[.35,`rgba(255,255,255,.45)`],[1,`rgba(255,255,255,0)`]],256),color:xd(i[0]),transparent:!0,blending:2,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1}),ce=s?95:a===`second`?55:30,le=new q(new fo(ce*2,ce*2.2),se);if(le.rotation.x=-Math.PI/2,le.position.set(0,.25,r/2+ce*.75),le.renderOrder=9,u.add(le),!c){if(!s)yf(f,0,r/2+34,.8);else for(let e of[-1,1])bf(f,e*38,r/2+95);xf(f,-ae-2,ie+2.5,s?1:.75)}f.build(l);let ue=Ed(e.facing);return{group:l,ground:u,beams:h,lasers:g,screens:_,led:ee,wash:se,pal:i.map(e=>fd(e,.2)),spec:e,front:[e.x+ue[0]*(r/2+4),e.z+ue[1]*(r/2+4)],dir:ue,w:t,top:new U(e.x,n+8,e.z)}}function yf(e,t,n,r=1){let i=Ud(),a=11*r,o=8*r;e.at(t,0,n),e.box(0,.45,0,a,.9,o,i.dark),e.box(0,2.1,-o*.3,a,.25,o*.4,i.deck);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0]])e.box(t*(a/2-.1),2.2,n*(o/2-.1),.12,4.4,.12,i.alu);hf(e,0,0,a+.4,o+.4,4.4,1.2,Q(`#1c1e22`),0,!1);for(let[t,n,r,s]of[[-a*.2,.9,o*.22,2.6],[a*.2,.9,o*.22,2.2],[0,2.22,-o*.28,3.2]])e.box(t,n+.42,r,s,.84,1,i.black),e.at(t,n+.9,r,0,-.35),e.box(0,0,0,s-.1,.08,.95,i.grille),e.pop(),e.box(t,n+1.2,r-.45,s*.7,.45,.05,wd(`#8fb8ff`,.45));for(let t of[-1,1])e.box(t*a*.42,1.6,o*.1,.6,1.4,.6,i.black);_f(e,0,2.22,-o*.3,a-.2,o*.4-.2,0),e.pop(),mf(e,[t-a/2-1.5,n+o/2+1.5],[t+a/2+1.5,n+o/2+1.5]),mf(e,[t-a/2-1.5,n-o/2-1.5],[t-a/2-1.5,n+o/2+1.5]),mf(e,[t+a/2+1.5,n+o/2+1.5],[t+a/2+1.5,n-o/2-1.5])}function bf(e,t,n,r=15){let i=Ud();e.box(t,.4,n,3,.8,3,i.concrete),Vd(e,[t,.8,n],[t,r,n],.52,i.steel),Vd(e,[t,r,n-.4],[t,r,n+2.6],.4,i.steel,!1),df(e,t,r-.3,n+2.8,8,0,.9),e.box(t,r+.6,n,.9,.9,.9,i.black)}function xf(e,t,n,r=1){let i=Ud();e.at(t,0,n,.5),e.box(0,.25,0,1.6*r,.3,1.6*r,i.steelD),e.cyl(0,.4,0,.12,2.2*r,6,i.black);let a=9*r,o=.32;e.beam([-a*.25*Math.cos(o),2.6*r-a*.25*Math.sin(o),0],[a*.75*Math.cos(o),2.6*r+a*.75*Math.sin(o),0],.22*r,i.steelD),e.box(-a*.25*Math.cos(o),2.6*r-a*.25*Math.sin(o)-.2,0,.6,.6,.5,i.black),e.box(a*.75*Math.cos(o)+.2,2.6*r+a*.75*Math.sin(o)-.35,0,.5,.4,.35,i.black),e.pop()}function Sf(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=512;let r=vd(n),i=()=>{let i=n.getContext(`2d`),a=i.createLinearGradient(0,0,0,512);a.addColorStop(0,`#2a1a3a`),a.addColorStop(1,`#120c1c`),i.fillStyle=a,i.fillRect(0,0,512,512),i.strokeStyle=t,i.lineWidth=26,i.beginPath(),i.moveTo(20,18),i.lineTo(492,18),i.lineTo(256,500),i.closePath(),i.stroke(),i.fillStyle=t,i.beginPath(),i.moveTo(176,70),i.lineTo(336,70),i.lineTo(256,132),i.closePath(),i.fill(),i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`#f4f4f4`;let o=e.split(` `);i.save(),i.translate(256,200),i.rotate(-.1),i.font=ad(900,70),i.fillText(o[0],0,0,330),i.font=ad(900,64),i.fillText(o.slice(1).join(` `),4,66,300),i.restore(),i.fillStyle=t,i.beginPath(),i.moveTo(226,318),i.lineTo(286,318),i.lineTo(256,352),i.closePath(),i.fill(),r.needsUpdate=!0};return i(),typeof document<`u`&&document.fonts&&document.fonts.load(ad(900,70)).then(i,()=>{}),r}function Cf(e,t,n,r,i=1,a=0){let o=Math.floor(r/8),s=e.pal,c=(o+(e.spec.seed||0))%4,l=a>.5?1.35:1;for(let r of e.beams){let e=(r.k+.5)/r.n-.5,u,d;c===0?(u=Math.sin(t*.7+r.phase)*.55,d=-.55+Math.sin(t*.9+r.phase*1.3)*.25):c===1?(u=e*1.6*Math.cos(t*.5),d=-.9+Math.abs(Math.sin(t*1.2))*.5):c===2?(u=(r.top?1:-1)*Math.sin(t*1.1+e*3)*.7,d=-.35-(r.top?.3:.1)):(u=e*2.2,d=-1.15+Math.sin(t*2.4+e*9)*.12),r.piv.rotation.set(-d-(r.top?.12:-.35),u,0,`YXZ`),r.piv.updateMatrix();let f=(r.k+o)%3;r.mat.uniforms.uCol.value.copy(s[f]);let p=c===3&&a>.5?Math.sin(t*14+r.k)>.2?1:.45:1;r.mat.uniforms.uInt.value=(.12+n*.14)*p*i*l}let u=a>.5;for(let n of e.lasers)n.piv.visible=u,n.mat.opacity=u?.5*i:0,u&&(n.piv.rotation.set(-.08-Math.abs(Math.sin(t*.6+n.i))*.25,(n.i/3-.5)*1.2+Math.sin(t*1.4)*.3,0,`YXZ`),n.piv.updateMatrix());for(let r of e.screens)r.uniforms.uTime.value=t,r.uniforms.uBeat.value=n,r.uniforms.uScene.value=o,r.uniforms.uOn.value=.45+.55*i;e.wash.color.copy(s[o%3]).multiplyScalar((.13+n*.1)*i*l)}function wf(e){let t=e.r||17,n=new J;n.position.set(e.x,0,e.z),n.rotation.y=Td(e.facing||0)+Math.PI/2;let r=Ud(),i=Bd(),a=Q(`#d3d7dd`),o=t+3.5,s=(e,n,r)=>[e*(t*.45*(1-r)+.5*r),.6+(o-.6)*r,n*(3.2*(1-r)+1.9*r)];for(let e of[-1,1]){for(let t of[-1,1])i.beam(s(t,e,0),s(t,e,1),.55,a);for(let t of[.3,.62])i.beam(s(-1,e,t),s(1,e,t),.26,a);i.beam(s(-1,e,.3),s(1,e,.62),.16,a),i.beam(s(1,e,.3),s(-1,e,.62),.16,a)}for(let e of[-1,1])i.beam(s(e,-1,.3),s(e,1,.3),.2,a);i.at(0,o,-2.3,0,Math.PI/2),i.cyl(0,0,0,.5,4.6,10,r.steelD),i.pop(),i.box(0,.6,0,t*1.1,1.2,9,r.dark),i.box(0,1.25,0,t*1.1-.4,.1,8.6,r.deck),_f(i,0,1.3,0,t*1.1-.4,8.6,1),gf(i,t*.55+1.6,0,2.2,1.2,-Math.PI/2),i.box(-t*.55-2.2,1.3,2.5,3,2.6,2.4,Q(`#2a3550`)),i.box(-t*.55-2.2,2.7,2.5,3.3,.2,2.7,r.white),i.plane($d(),-t*.55-2.2,2.05,3.72,2.4,1.2,tf(`BILETE`,[],`#14213d`,`#ffffff`,`#ff3d9a`)),i.build(n);let c=new J;c.position.y=o;let l=Bd();for(let e of[-1.4,1.4])l.at(0,0,e),l.geo(new go(t,.24,6,96),a),l.geo(new go(t-1.1,.13,4,96),a),l.pop();for(let e=0;e<24;e++){let n=e/24*Z,i=(e+.5)/24*Z,o=Math.cos(n),s=Math.sin(n);l.beam([o*t,s*t,-1.4],[o*t,s*t,1.4],.16,a);for(let e of[-1.4,1.4])l.beam([o*t,s*t,e],[Math.cos(i)*(t-1.1),Math.sin(i)*(t-1.1),e],.1,a),l.beam([Math.cos(n-.35)*.9,Math.sin(n-.35)*.9,e*.55],[o*(t-1.1),s*(t-1.1),e],.07,r.steel),l.beam([Math.cos(n+.35)*.9,Math.sin(n+.35)*.9,e*.55],[o*(t-1.1),s*(t-1.1),e],.07,r.steel)}l.at(0,0,-1,0,Math.PI/2),l.cyl(0,0,0,1.3,2,12,r.steelD),l.pop(),l.build(c);let u=new _i(new uo(.32,0),new hr({fog:!1,toneMapped:!1}),120),d=new W,f=new G;for(let e=0;e<120;e++){let n=e/120*Z;d.makeTranslation(Math.cos(n)*t,Math.sin(n)*t,e%2?1.65:-1.65),u.setMatrixAt(e,d),u.setColorAt(e,f.set(0))}c.add(u),n.add(bd(c));let p=Bd(),m=Q(`#ffffff`),h=wd(`#ffd9a0`,.55);p.beam([0,0,0],[0,-.95,0],.12,m),p.cyl(0,-1.25,0,1.08,.38,8,m,.25),p.cyl(0,-2.75,0,1,.75,8,m,1,!1),p.cyl(0,-2,0,.98,.2,8,m,.98,!1),p.cyl(0,-1.45,0,1,.2,8,m,1.06,!1),p.cyl(0,-1.8,0,.96,.35,8,h,.96,!1);let g=new _i(p.geometry(m),m,24),_=new _i(p.geometry(h),h,24),v=[`#e8ebef`,`#ff6fa8`,`#7fd6ff`,`#ffd166`,`#b28dff`,`#7ee08a`];for(let e=0;e<24;e++)g.setColorAt(e,fd(v[e%v.length],.25,.85));n.add(bd(g),bd(_));let y=fd(`#ff3d9a`,.25),b=fd(`#36e2ff`,.25);return{group:n,update(e){let n=e*.045;c.rotation.z=n,c.updateMatrix();for(let e=0;e<24;e++){let r=e/24*Z+n;d.makeRotationY(e*.7).setPosition(Math.cos(r)*t,o+Math.sin(r)*t,0),g.setMatrixAt(e,d),_.setMatrixAt(e,d)}g.instanceMatrix.needsUpdate=!0,_.instanceMatrix.needsUpdate=!0;for(let t=0;t<120;t++){let n=t/120,r=.25+.7*(1-((n*6-e*.35)%1+1)%1)**6;f.copy((n*12+e*.1)%1<.5?y:b).multiplyScalar(r),u.setColorAt(t,f)}u.instanceColor.needsUpdate=!0}}}var Tf=[[`BERE`,[`Ursus 0,5 L~18 lei`,`Ursus Cooler~18 lei`,`Peroni~22 lei`,`Cidru~20 lei`]],[`COCKTAILS`,[`Aperol Spritz~35`,`Cuba Libre~32`,`Gin Tonic~34`,`Mojito~35`]],[`SHOTS`,[`Jägermeister~18`,`Tequila~18`,`Vodka~15`,`Pălincă~15`]],[`SOFT`,[`Apă plată~8`,`Cola~12`,`Energizant~15`,`Limonadă~15`]]];function Ef(e,t,n,r=3){let i=Ud();e.cyl(t,0,n,.25,.03,8,i.black),e.cyl(t,.03,n,.035,1.02,5,i.alu,.035,!1),e.cyl(t,1.05,n,.36,.04,10,i.white);for(let a=0;a<r;a++){let o=a/r*Z+t,s=t+Math.cos(o)*.62,c=n+Math.sin(o)*.62;e.cyl(s,0,c,.03,.74,4,i.black,.03,!1),e.cyl(s,.74,c,.18,.05,8,i.woodL)}}function Df(e){let t=new J;t.position.set(e.x,0,e.z),t.rotation.y=Td(e.facing||0);let n=Ud(),r=Bd(),i=e.w||14,a=i/2,o=e.light||`#ffb45a`,s=Q(e.body||`#2a2420`),c=od(Math.abs(Math.round(e.x*7+e.z*13))+1);r.box(0,.1,.4,i+1.2,.2,7.4,n.woodD),r.box(0,1.65,-2.45,i,3.1,.3,s);for(let e of[-1,1])r.box(e*(a-.15),1.65,-.9,.3,3.1,3.1,s);r.box(0,1.6,-2.28,i-.6,2.8,.04,Q(`#3b3531`));let l=[Q(`#2f5a2a`),Q(`#7a5420`)];for(let e of[1.6,2.2]){r.box(0,e,-2.12,i-2.6,.04,.3,n.alu),r.box(0,e-.03,-2,i-2.6,.03,.03,wd(o,.6));for(let t=-a+1.5;t<a-1.5;t+=.26)r.box(t,e+.17,-2.12,.08,.3,.08,l[c()*2|0])}for(let e of[-1,1])r.box(e*(a-.85),1.05,-1.95,.8,2.1,.6,n.white),r.box(e*(a-.85),1.1,-1.64,.66,1.75,.02,wd(`#d6ecff`,.5));r.box(0,.5,-1.65,i-3,1,.6,n.dark);for(let e=0;e<Math.floor((i-4)/.5);e++)r.cyl(-a+2.2+e*.5,0,-.95,.2,.6,8,n.alu);r.box(0,.58,1.95,i-.4,1,.5,Q(e.front||`#1d1f23`)),r.box(0,1.12,1.9,i-.2,.08,.8,n.woodL),r.box(0,1.03,2.25,i-.5,.05,.03,wd(o,1.2));for(let e=-a+1.2;e<=a-1.2;e+=1.6){r.box(e,1.36,1.72,.55,.4,.12,n.alu);for(let t of[-1,0,1])r.box(e+t*.16,1.62,1.78,.04,.14,.04,n.black)}let u=Math.max(1,Math.round((i+1)/6)),d=(i+1.2)/u;for(let e=0;e<u;e++)hf(r,-((i+1.2)/2)+d*(e+.5),.4,d,7.2,3.5,1.5,n.fabric);let f=tf((e.sign||`BAR`).toUpperCase(),[],`#101216`,e.signCol||`#ffffff`,o),p=Math.min(i*.6,7),m=4.25;r.box(0,m,4.090000000000001,p+.2,p/2+.2,.1,n.black),r.plane($d(),0,m,4.15,p,p/2,f);for(let e of[-1,1])r.beam([e*p*.35,3.4,4.050000000000001],[e*p*.35,m-p/4,4.050000000000001],.06,n.alu);let h=Math.min(3,Math.max(2,Math.round(i/5)));for(let e=0;e<h;e++){let[t,n]=Tf[(e+(c()*4|0))%Tf.length];r.plane($d(),(e-(h-1)/2)*(i/h),2.9,-2.25,1.6,.8,tf(t,n,`#15171b`,`#f2efe6`,o))}for(let[e,t]of[[-a*.6,5.6],[0,6.4],[a*.6,5.6]])Ef(r,e+(c()-.5),t+(c()-.5));return r.cyl(a+.9,0,3.6,.32,.95,8,Q(`#2d5a3a`)),r.build(t),t}function Of(e){let t=new J;t.position.set(e.x,0,e.z),t.rotation.y=Td(e.facing||0);let n=Ud(),r=Bd(),i=e.n||8,a=[`#3b2a2a`,`#2a3340`,`#3a3424`,`#28362c`,`#3a2c3d`,`#30302f`],o=[`BURGER`,`PIZZA`,`LANGOȘI`,`KÜRTŐS`,`SHAORMA`,`TACOS`,`CLĂTITE`,`GELATO`],s=[];for(let e=0;e<i;e++){let t=(e-(i-1)/2)*9.5,c=Q(a[e%a.length]);r.box(t,.45,0,6.6,.4,2.2,n.black);for(let[e,i]of[[-2.2,-1.05],[-2.2,1.05],[2,-1.05],[2,1.05],[3.9,-1.05],[3.9,1.05]])r.at(t+e,.45,i,0,Math.PI/2),r.cyl(0,-.14,0,.45,.28,10,n.rubber),r.pop();r.box(t,2.15,0,6.4,2.7,2.5,c),r.box(t,3.55,0,6.5,.1,2.6,n.white),r.box(t+3.95,1.45,0,1.6,2.1,2.4,Q(`#202326`)),r.box(t+4.76,2,0,.02,.8,2,n.glass),r.plane(wd([`#ffcf8a`,`#ffd9a0`,`#ffe9c4`][e%3],1.3),t-.4,2.25,1.26,3.6,1.1),r.box(t-.4,1.65,1.45,3.8,.06,.45,n.alu),r.at(t-.4,2.85,1.26,0,-1.1),r.box(0,0,.7,4,.06,1.4,Q([`#7a2131`,`#1f4f7a`,`#7a5a1f`,`#23663f`][e%4])),r.pop(),r.plane($d(),t-2.75,2.3,1.27,1.1,.55,tf(o[e%o.length],[],`#111`,`#fff`,`#ffb000`)),r.box(t,3.95,0,3.4,.7,.12,n.black),r.plane($d(),t,3.95,.07,3.2,.6,tf(o[e%o.length],[],`#111`,`#fff`,`#ffb000`));for(let e=0;e<9;e++){let n=e/8;s.push(t-4.7+n*9.5,4.6-Math.sin(n*Math.PI)*.8,4.2)}if(e%2==0){r.box(t,.72,6,2.2,.06,.7,n.wood);for(let e of[-1,1])r.box(t,.45,6+e*.65,2.2,.05,.28,n.wood)}}return Dd(t,s,`#ffd28a`,.26),r.build(t),t}function kf(e){let t=new J;t.position.set(e.x,0,e.z),t.rotation.y=Td(e.facing||0);let n=Ud(),r=Bd(),i=e.n||12,a=od(Math.abs(Math.round(e.x*3+e.z))+7),o=Q(`#1f4f8f`),s=Q(`#2b62a6`),c=Q(`#cfd3d8`),l=Q(`#2f6b3e`),u=wd(`#ff4040`,.7),d=wd(`#40ff70`,.6);for(let e=0;e<2;e++)for(let t=0;t<i;t++){let f=(t-(i-1)/2)*1.32,p=1.4+(e?-.64:.64),m=t===i-1;r.at(f,0,p,e?Math.PI:0),r.box(0,.08,0,1.22,.16,1.22,n.dark),r.box(0,1.22,0,1.14,2.1,1.14,m?l:o),r.box(0,2.33,0,1.24,.14,1.24,c),r.box(0,2.45,0,.86,.12,.86,c),r.box(0,1.17,.585,.88,1.92,.04,m?l:s),r.box(.32,1.12,.615,.05,.16,.04,n.alu),r.box(.32,1.42,.61,.1,.05,.02,a()<.45?u:d),r.box(0,2.02,.6,.5,.12,.02,n.grille),r.cyl(-.38,2.4,-.38,.05,.45,5,n.black),r.pop()}let f=(i-1)/2*1.32+1.5;for(let e of[-1,1]){r.box(e*f,.45,1.4,.75,.9,1.5,n.white);for(let t of[-1,1])r.box(e*f,.93,1.4+t*.38,.55,.06,.5,n.steelD);r.box(e*f,1.25,1.4,.5,.6,1.2,Q(`#e6e8ea`))}r.cyl(-f-1.2,0,1.4,.06,3.4,6,n.steelD);let p=tf(`WC`,[],`#0f2f5f`,`#ffffff`,`#ffffff`);r.plane($d(),-f-1.2,3.1,1.48,1.2,.6,p),r.plane($d(),-f-1.2,3.1,1.32,1.2,.6,p,Math.PI);for(let e of[-1,1])r.box(0,2.26,1.4+e*1.27,i*1.32-.4,.06,.06,wd(`#cfe6ff`,.8));return r.build(t),t}function Af(e){let t=new J;t.position.set(e.x,0,e.z),t.rotation.y=Td(e.facing||0);let n=Ud(),r=Bd(),i=e.w||26,a=e.col||`#ff3d9a`,o=e.lanes||10;for(let e of[-1,1])Vd(r,[e*i/2,.3,0],[e*i/2,8,0],.52,n.steel),r.box(e*i/2,.15,0,1.8,.3,1.8,n.concrete),r.box(e*i/2,7.4,.5,.4,.3,.4,n.black);Vd(r,[-i/2-.4,8,0],[i/2+.4,8,0],.52,n.steel);let s=i*.8,c=s/8;r.box(0,7.6-c/2,0,s+.3,c+.3,.2,n.black),r.plane($d(),0,7.6-c/2,.11,s,c,jf(e.text||`BEACH, PLEASE!`,a)),r.plane($d(),0,7.6-c/2,-.11,s,c,jf(`BINE AȚI VENIT · NIBIRU 2026`,a),Math.PI),r.box(0,7.6-c-.25,.12,s,.08,.04,wd(a,1));let l=(i-2)/o;for(let e=0;e<=o;e++){let t=-i/2+1+e*l;for(let e of[.5,1])r.beam([t,e,-2.6],[t,e,2.6],.05,n.alu);for(let e of[-2.6,0,2.6])r.beam([t,0,e],[t,1.02,e],.06,n.alu);if(e<o){r.box(t+.22,.5,0,.3,1,.8,n.alu),r.box(t+.22,1.03,.2,.22,.06,.22,wd(`#5dff8a`,.6));for(let e=0;e<3;e++){let i=e/3*Z;r.beam([t+.38,.9,0],[t+.38+Math.cos(i)*.05+.45,.9+Math.sin(i)*.3,Math.sin(i)*.05],.035,n.steel)}}}for(let e=0;e<4;e++){let t=(e-1.5)*(i/4.5);r.box(t,.45,-5.5,2.2,.9,.8,n.white),r.box(t,.92,-5.5,2.3,.04,.9,n.steelD)}for(let e=0;e<=o;e+=2){let t=-i/2+1+e*l;mf(r,[t,3],[t,14],6)}return mf(r,[-i/2-1,3],[-i/2-1,16],6),mf(r,[i/2+1,3],[i/2+1,16],6),r.build(t),t}function jf(e,t){return ef(`w|`+e+t,(n,r,i)=>{n.fillStyle=`#0f0d16`,n.fillRect(0,0,r,i),n.fillStyle=t,n.fillRect(0,i-10,r,10),n.fillRect(0,0,r,6),n.fillStyle=`#ffffff`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=ad(900,80),n.fillText(e,r/2,i/2,r-60)},4)}function Mf(e,t=34){let n=[];for(let r of e)for(let e=0;e<r.length-1;e++){let[i,a]=r[e],[o,s]=r[e+1],c=Math.hypot(o-i,s-a);for(let e=t/2;e<c;e+=t)n.push([i+(o-i)*e/c,a+(s-a)*e/c])}let r=new ga(.12,.16,7,5);r.translate(0,3.5,0);let i=new _i(r,Q(`#2a2e33`),n.length),a=new fo(20,20);a.rotateX(-Math.PI/2);let o=new _i(a,new hr({map:yd([[0,`rgba(255,200,140,.32)`],[.5,`rgba(255,170,100,.07)`],[1,`rgba(0,0,0,0)`]]),transparent:!0,depthWrite:!1,depthTest:!1,blending:2,toneMapped:!1,fog:!1}),n.length);o.renderOrder=8;let s=[],c=new W;return n.forEach(([e,t],n)=>{c.makeTranslation(e,0,t),i.setMatrixAt(n,c),c.makeTranslation(e,.2,t),o.setMatrixAt(n,c),s.push(e,7.1,t)}),Dd(null,s,`#ffd9a8`,.4),{top:i,ground:o}}function Nf(e,t={}){let n=od(t.seed||3),r=cd(e),i=[],a=Math.abs(ld(e)),o=Math.min(t.max||4e3,Math.round(a/(t.per||10)));for(let t=0;i.length<o&&t<o*5;t++){let t=r.x0+n()*(r.x1-r.x0),a=r.z0+n()*(r.z1-r.z0);sd(t,a,e)&&i.push([t,a])}let s=new _i(new ho(1,7,3,0,Z,0,Math.PI/2),new _o({flatShading:!0,fog:!1}),i.length),c=[`#2d4f86`,`#8a2f45`,`#2f7550`,`#9a7a2e`,`#563f8a`,`#6d737b`,`#2c6f7a`,`#8a4a2a`],l=new W,u=new Wt,d=new U,f=new U,p=new G,m=new U(0,1,0),h=[];return i.forEach(([e,t],r)=>{let i=1.2+n()*.9;u.setFromAxisAngle(m,n()*Z),d.set(i*(1.2+n()*.4),i*(.8+n()*.3),i),f.set(e,0,t),l.compose(f,u,d),s.setMatrixAt(r,l),p.set(c[n()*c.length|0]).multiplyScalar(.5+n()*.3),s.setColorAt(r,p),n()<.12&&h.push(e+(n()-.5)*3,1.4+n()*.6,t+(n()-.5)*3)}),Dd(null,h,`#ffc77a`,.32),{mesh:s,count:i.length}}function Pf(e,t={}){let n=od(t.seed||9),r=cd(e),i=t.angle||0,a=Math.cos(i),o=Math.sin(i),s=(r.x0+r.x1)/2,c=(r.z0+r.z1)/2,l=Math.hypot(r.x1-r.x0,r.z1-r.z0)/2,u=[];for(let r=-l;r<l;r+=2.7)for(let i=-l;i<l;i+=6.2){if(Math.abs((i/6.2|0)%3)===2)continue;let l=s+r*a-i*o,d=c+r*o+i*a;sd(l,d,e)&&n()<(t.fill||.82)&&u.push([l,d])}let d=new Hr(1.85,.9,4.3);d.translate(0,.65,0);let f=new Hr(1.6,.6,2.2);f.translate(0,1.38,-.2);let p=new _i(pu([d,f]),new _o({fog:!1}),u.length),m=[`#d8dbe0`,`#2b2f36`,`#5b6068`,`#8a1f26`,`#1f3f6e`,`#e8e6df`,`#3b4a3a`,`#6b5a3a`],h=new W,g=new Wt().setFromAxisAngle(new U(0,1,0),-i+(n()<.5?0:Math.PI)),_=new U(1,1,1),v=new U,y=new G;return u.forEach(([e,t],r)=>{v.set(e,0,t),h.compose(v,g,_),p.setMatrixAt(r,h),y.set(m[n()*m.length|0]).multiplyScalar(.45),p.setColorAt(r,y)}),p}var Ff=e=>new G(e);function If(e){let t=e.group,n=e.spec.pal,r=e.spec.w,i=e.spec.d,a=Ud(),o=Bd(),s=Gd(),c=wd(n[0],1),l=e.led;for(let e of[-1,1])for(let n=0;n<5;n++){let i=10.5,u=21-n*2.2,d=e*(r*.5+4+n*10.2),f=-3-n*6.2,p=-e*.52;o.at(d,0,f,p);for(let e of[-1,1])o.box(e*(i/2-1.1),u/2,0,2.2,u,2.2,s),o.box(e*(i/2-1.1),.3,0,2.8,.6,2.8,a.concrete),o.box(e*(i/2-2.25),u/2-.6,1.14,.1,u-3.4,.08,c);o.box(0,u-1.1,0,i,2.2,2.2,s);for(let e of[-1,1])o.at(e*(i/2-2.55),u-2.55,.2,0,0,e*Math.PI/4),o.box(0,0,0,1.4,1.4,1.8,s),o.pop();o.box(0,u-2.25,1.14,6.1,.1,.08,c),o.box(0,u+.05,1,i,.1,.08,c),o.box(0,1.2,.5,6.1,2.4,.4,s);let m=u*.78;for(let e of[-1,1])o.box(e*(i/2-2.8),m/2,-2.4,1.1,m,1.1,s);o.box(0,m-.55,-2.4,6,1.1,1.1,s);let h=Math.min(u*.5,m-4.6),g=new q(rf(4.758,h,n===0?2:1,n*1.3+(e>0?7:0),7),l),_=2.6+h/2+.4,v=Math.cos(p),y=Math.sin(p);g.position.set(d+y*.2,_,f+v*.2),g.rotation.y=p,t.add(g),o.box(0,_,-.1,5.258,h+.5,.4,a.black);let b=-4.6;for(let e=0;e<=5;e++){let t=-4.85+e*9.7/5;o.beam([t,0,b],[t,u-1.4,b],.07,a.steelD)}for(let e=2;e<u-1;e+=2){o.beam([-4.85,e,b],[i/2-.4,e,b],.06,a.steelD);for(let t of[-1,1])o.beam([t*(i/2-1.1),e,-1.1],[t*(i/2-.4),e,b],.05,a.steelD)}for(let e=0;e<5;e++)for(let t=0;t<u-3;t+=4){let n=-4.85+e*9.7/5,r=n+1.94;o.beam([e%2?n:r,t,b],[e%2?r:n,t+4,b],.05,a.steelD)}for(let e=0;e<4;e++)o.box(-3.65+e*7.3/3,u+.35,.3,.45,.5,.45,a.black);o.pop()}let u=i/2,d=i/2+42;o.box(0,.75,(u+d)/2,4,1.5,d-u,Q(`#16191d`)),o.box(0,1.5,(u+d)/2,4.02,.04,d-u,a.deck);for(let e of[-1,1])o.box(e*2,1.45,(u+d)/2,.06,.08,d-u,wd(n[0],.8));pf(o,[-3.6,u+4],[-3.6,d+1]),pf(o,[3.6,d+1],[3.6,u+4]);let f=i/2+46;o.cyl(0,0,f,5.6,1.5,32,Q(`#16191d`)),o.cyl(0,1.5,f,5.5,.03,32,a.deck);let p=new q(new go(5.6,.1,4,48),wd(n[1],1.1));p.rotation.x=-Math.PI/2,p.position.set(0,1.5,f),t.add(p);for(let e=0;e<8;e++){let t=e/8*Z+.2,n=(e+1)/8*Z+.2;e!==6&&pf(o,[Math.cos(n)*8.5,f+Math.sin(n)*8.5],[Math.cos(t)*8.5,f+Math.sin(t)*8.5])}let m=i/2+4;mf(o,[-36,m],[-15,m+52]),mf(o,[-15,m+52],[15,m+52]),mf(o,[15,m+52],[36,m]);for(let[e,t]of[[-55,m+30],[55,m+30]]){o.box(e,.4,t,3.2,.8,3.2,a.concrete),Vd(o,[e,.8,t],[e,16,t],.76,a.steel),o.box(e,16.2,t,2.6,.2,2.6,a.deck),_f(o,e,16.3,t,2.5,2.5);for(let n=0;n<4;n++)o.box(e-.9+n*.6,15.6,t+1.1,.4,.5,.4,a.black)}o.build(t),e.gc={w:72,w2:30,d:52,z0:m}}function Lf(e,t,n=9,r=`#e23cff`){let i=new J;i.position.set(e,0,t);let a=Ud(),o=Bd(),s=n*.35,c=.95,l=new lo(n,n>6?2:1).attributes.position,u=e=>[l.getX(e),l.getY(e)*c+s,l.getZ(e)],d=(e,t)=>{let n=e[1]/(e[1]-t[1]);return[e[0]+(t[0]-e[0])*n,0,e[2]+(t[2]-e[2])*n]},f=new Set,p=Math.max(.06,n*.013),m=new hr({color:fd(r,.2,.3),transparent:!0,opacity:.4,depthWrite:!1,side:2,fog:!1});for(let e=0;e<l.count;e+=3){let t=[u(e),u(e+1),u(e+2)];t.every(e=>e[1]>=-.01)&&o.tri(m,t[0],t[1],t[2]);for(let e=0;e<3;e++){let n=t[e],r=t[(e+1)%3],i=[n,r].map(e=>e.map(e=>e.toFixed(2)).join(`,`)).sort().join(`|`);f.has(i)||(f.add(i),n[1]<0&&r[1]<0||(n[1]<0?n=d(n,r):r[1]<0&&(r=d(r,n)),o.beam(n,r,p,a.white)))}}let h=Math.sqrt(Math.max(1,n*n-s/c*(s/c)));return o.at(0,.15,0,0,Math.PI/2),o.geo(new go(h,Math.max(.15,n*.025),4,48),a.concrete),o.pop(),o.box(0,1.2,h-.2,Math.max(2,n*.3),2.4,1.2,a.black),o.build(i),i}function Rf(e,t,n,r,i,a=`#1f5fbf`,o=`#ffffff`){let s=document.createElement(`canvas`);s.width=256,s.height=128;let c=s.getContext(`2d`);c.fillStyle=a,c.fillRect(0,0,256,128),c.strokeStyle=o,c.lineWidth=3,c.strokeRect(8,8,240,112),c.beginPath(),c.moveTo(128,8),c.lineTo(128,120),c.stroke(),c.beginPath(),c.arc(128,64,18,0,Z),c.stroke();let l=new q(new fo(n,r),new hr({map:vd(s),color:Ff(`#5f6873`),depthWrite:!1,depthTest:!1,fog:!1}));return l.rotation.set(-Math.PI/2,0,i),l.position.set(e,.2,t),l.renderOrder=7,l}function zf(e,t){let n=new q(new ha(13,48),new hr({color:Ff(`#1e1024`),depthWrite:!1,depthTest:!1,fog:!1}));n.rotation.x=-Math.PI/2,n.position.set(e,.15,t),n.renderOrder=7;let r=new J;r.position.set(e,0,t);let i=Ud(),a=Bd();a.cyl(0,0,0,13,1,64,Q(`#d9dde2`,{side:2}),13,!1),a.cyl(0,1,0,13.1,.08,64,i.alu,13.1,!1),a.box(15.5,1.3,4,4,2.6,3,Q(`#3a2347`)),a.plane($d(),15.5,2.1,5.55,2.4,1.2,tf(`ROLLER`,[`Patine~gratuit`,`Cască~inclusă`],`#1a0f24`,`#ffffff`,`#ff4fd8`)),a.build(r);let o=new q(new go(13,.14,4,64),wd(`#ff4fd8`,1.2));o.rotation.x=-Math.PI/2,o.position.y=1.1,r.add(o);let s=new q(new go(6,.1,4,48),wd(`#36e2ff`,1.1));return s.rotation.x=-Math.PI/2,s.position.y=.3,r.add(s),{ground:n,top:r}}function Bf(e,t){let n=new J;n.position.set(e,0,t);let r=Ud(),i=new J;i.position.set(22,0,8);let a=Bd(),o=Q(`#7a2a5a`),s=Q(`#e8e0d0`),c=Q(`#c9a24a`);a.cyl(0,0,0,7.4,.9,32,Q(`#2b2230`),7),a.cyl(0,.9,0,7,.05,32,r.woodL),a.cyl(0,.9,0,1.2,4.2,12,c);for(let e=0;e<16;e++){let t=e/16*Z,n=Math.cos(t),i=Math.sin(t);a.quad(e%2?o:s,[n*8,5.1,i*8],[Math.cos(t+Z/16)*8,5.1,Math.sin(t+Z/16)*8],[0,8,0],[0,8,0],[0,0,1,1],[n,1,i]),a.box(n*7.9,4.8,i*7.9,3.2,.6,.08,e%2?o:s,-t+Math.PI/2);for(let n of[4.2,6.1]){let i=t+(n>5?.2:0),o=Math.cos(i)*n,s=Math.sin(i)*n;a.beam([o,.9,s],[o,5.1,s],.07,c),a.box(o,2+e%3*.25,s,.35,.6,1.3,e%2?r.white:Q(`#5a3a2a`),-i)}}a.build(i);let l=[];for(let e=0;e<48;e++){let t=e/48*Z;l.push(22+Math.cos(t)*8,5,8+Math.sin(t)*8)}Dd(n,l,`#ffd28a`,.3),n.add(bd(i));let u=Bd();u.box(-6,.4,22,6,.8,6,r.concrete),Vd(u,[-6,.8,22],[-6,42,22],2.4,r.steel),u.box(-6,42.5,22,3,1,3,r.white),_f(u,-6,.8,22,5.6,5.6,0),u.build(n);let d=new J;d.position.set(-6,4,22);let f=Bd();f.at(0,0,0,0,Math.PI/2),f.geo(new go(2.9,.45,6,24),Q(`#1f6fbf`)),f.pop();for(let e=0;e<12;e++){let t=e/12*Z;f.box(Math.cos(t)*3.4,-.3,Math.sin(t)*3.4,.7,.9,.6,r.black,-t+Math.PI/2)}f.build(d),n.add(bd(d));let p=new q(new ho(.7,8,6),wd(`#ff3d3d`,1.6));return p.position.set(-6,43.4,22),n.add(p),{group:n,update(e){i.rotation.y=e*.6,i.updateMatrix();let t=e%14/14,n=t<.55?4+t/.55*34:t<.62?38:t<.7?38-((t-.62)/.08)**2*34:4;d.position.y=n,d.updateMatrix()}}}function Vf(e,t){let n=new J;n.position.set(e,0,t);let r=Ud(),i=Bd(),a=2.6,o=Q(`#dfe2e6`),s=[[-2.6,-2.6],[a,-2.6],[a,a],[-2.6,a]];for(let[e,t]of s)i.box(e,.3,t,1.2,.6,1.2,r.concrete),i.beam([e,0,t],[e,29,t],.32,o);for(let e=0;e<29;e+=3.2)for(let t=0;t<4;t++){let[n,r]=s[t],[a,c]=s[(t+1)%4];i.beam([n,e+3.2,r],[a,e+3.2,c],.16,o),i.beam([n,e,r],[a,e+3.2,c],.1,o),i.beam([a,e,c],[n,e+3.2,r],.1,o)}for(let e=0,t=0;e<27;e+=3.2,t++){let n=t%2?1:-1;i.at(0,e+1.6,0,0,n*Math.atan2(3.2,4)),i.box(0,0,0,1.1,.08,5.1,r.steelD),i.pop(),i.box(0,e+3.2,n*2.3,1.3,.1,1.2,r.steelD)}i.box(0,29,0,8,.5,8,Q(`#16306b`)),_f(i,0,29.25,0,7.8,7.8);for(let[e,t]of s)i.beam([e*1.4,29,t*1.4],[e*1.4,32.2,t*1.4],.12,r.alu);hf(i,0,0,8.4,8.4,32.2,1.3,Q(`#0050aa`),0,!1),i.box(0,25,0,5.8,3,5.8,Q(`#0050aa`)),i.box(0,26.65,0,5.9,.3,5.9,wd(`#ffe600`,1));let c=ef(`lidl`,(e,t,n)=>{e.fillStyle=`#0050aa`,e.fillRect(0,0,t,n),e.fillStyle=`#ffe600`,e.beginPath(),e.arc(t/2,n/2,n*.44,0,Z),e.fill(),e.strokeStyle=`#e60a14`,e.lineWidth=5,e.stroke(),e.fillStyle=`#0050aa`,e.font=ad(900,40),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`LIDL`,t/2,n/2+2)});for(let e=0;e<4;e++)i.at(0,25,0,e*Math.PI/2),i.plane($d(),0,0,2.92,5.6,2.8,c),i.pop();return i.build(n),n}function Hf(e,t=29){let n=new J,r=[];for(let[[i,a],[o,s]]of e){let e=[];for(let n=0;n<=24;n++){let r=n/24;e.push(new U(i+(o-i)*r,t-r*(t-4)-Math.sin(r*Math.PI)*3,a+(s-a)*r))}let c=new Ji(e);n.add(new Ni(new Or().setFromPoints(c.getPoints(48)),new Ti({color:Ff(`#7d858f`),fog:!1})));let l=new q(new ho(.5,8,6),wd(`#ffe600`,1.6));n.add(bd(l)),r.push({rider:l,curve:c,off:r.length*.37})}return{group:n,update(e){for(let t of r)t.rider.position.copy(t.curve.getPoint((e*.08+t.off)%1)),t.rider.updateMatrix()}}}function Uf(e,t){let n=new J;n.position.set(e,0,t);let r=Ud(),i=Bd(),a=Q(`#c9a227`);i.box(-14,1.4,0,10,1.6,3.2,a),i.box(-18.2,2.6,0,1.8,1.6,3,r.glass);for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])i.beam([-14+e*3.5,1.2,t*1.5],[-14+e*4.5,.2,t*3.8],.25,a),i.box(-14+e*4.5,.1,t*3.8,1,.2,1,r.steelD);i.box(-12,3,0,3.4,1.6,3.4,a),Vd(i,[-12,3.6,0],[4,47,0],1.3,a),i.beam([4,47,0],[6,41.3,0],.06,r.steelD),i.at(6,40,0),i.box(0,0,0,9,.4,5,r.white),i.box(0,.65,0,6.4,.9,2.2,r.white);for(let e=0;e<11;e++)for(let t of[-1,1])i.box(-3.75+e*.75,.75,t*1.55,.45,1.1,.45,r.black);for(let e of[-1,1])i.beam([-4.4,1.2,e*2.4],[4.4,1.2,e*2.4],.06,r.alu);for(let[e,t]of[[-4.4,-2.4],[4.4,-2.4],[-4.4,2.4],[4.4,2.4]])i.beam([e,.2,t],[0,1.3,0],.05,r.steelD);i.pop(),i.build(n);let o=new q(new Hr(9.3,.12,5.3),wd(`#ffd28a`,1));return o.position.set(6,39.75,0),n.add(o),n}function Wf(e,t){let n=new J;n.position.set(e,0,t),n.rotation.y=Td(20);let r=new q(new Hr(40,8,48),Q(`#0d0e11`));r.position.y=4,n.add(r);let i=new Li(new Ca(new Hr(40.2,8.2,48.2)),new Ti({color:fd(`#e23cff`,.25,.85),toneMapped:!1,fog:!1}));i.position.y=4,n.add(i);let a=nf([`#e23cff`,`#3dff57`,`#ffffff`],lf(`hype`,`PLAY`),0),o=new q(rf(22,8,0,3,4),a);o.position.set(0,12.5,18),n.add(o);let s=Bd(),c=Ud();for(let e of[-1,1])Vd(s,[e*10,8,17.6],[e*10,16.8,17.6],.52,c.steel);s.box(0,12.5,17.6,22.6,8.6,.5,c.black),s.build(n);let l=Lf(-12,18,4.5,`#3dff57`);return l.position.y=8,n.add(l),{group:n,mat:a}}function Gf(e){let t=new J,[n,r,i,a]=e,o=(n[0]+i[0])/2,s=(n[1]+i[1])/2,c=Math.hypot(a[0]-n[0],a[1]-n[1]),l=Math.hypot(r[0]-n[0],r[1]-n[1]),u=Math.atan2(a[0]-n[0],a[1]-n[1]),d=new J;d.position.set(o,0,s),d.rotation.y=u,t.add(d);let f=Ud(),p=Bd(),m=c*.9,h=Q(`#2a2032`),g=Q(`#6a1f3a`),_=Q(`#3a2a46`),v=-l*.5+2;for(let e=0;e<6;e++){let t=.5*(e+1),n=v+e*1;p.box(n+.5,t/2,0,1,t,m,h);for(let r=-m/2+.4;r<m/2-.3;r+=.58)p.box(n+.45,t+.22,r,.42,.06,.46,e%3==2?_:g),p.box(n+.68,t+.48,r,.05,.5,.46,e%3==2?_:g)}p.beam([v,1.05,-m/2],[v,1.05,m/2],.06,f.alu);for(let e=-m/2;e<=m/2;e+=2.5)p.beam([v,0,e],[v,1.05,e],.05,f.alu);for(let e of[-1,1])gf(p,v+3,e*(m/2+1),1.6,3,e>0?-Math.PI/2:Math.PI/2);let y=v+6,b=l*.5-(y-v)+2;p.box(y+b/2,1.5,0,b,3,m,Q(`#3a2a46`)),p.box(y+b/2,3.02,0,b,.04,m,f.woodL),_f(p,y+b/2,3,0,b,m,3);for(let e=0;e<3;e++){let t=(e-1)*m*.33;p.box(y+b-1.4,3.55,t,.7,1.1,6,f.black),p.box(y+b-1.4,4.12,t,.9,.06,6.2,f.woodL),p.box(y+b-1.05,3.9,t,.03,.05,6,wd(`#ffc070`,.9));for(let e=-2;e<=2;e++)Kf(p,y+b*.4,3,t+e*1.8+.9)}let x=Math.max(1,Math.round(m/8));for(let e=0;e<x;e++)hf(p,y+b/2,-m/2+(e+.5)*(m/x),b,m/x,6.2,1.2,f.fabricD);let S=[];for(let e=0;e<7;e++)for(let t=0;t<=30;t++){let n=t/30,r=(e/6-.5)*c*.9;S.push(v-1+n*(y-v+1.5),7-Math.sin(n*Math.PI)*1.6,r+Math.sin(n*9+e)*.3)}Dd(d,S,`#ffc070`,.22);for(let e of[-.45,-.15,.15,.45])for(let t of[v-1,y+.5])p.cyl(t,t>v?3:0,e*c,.12,t>v?4.5:7.5,6,f.steelD);return p.build(d),t}function Kf(e,t,n,r){let i=Ud();e.cyl(t,n,r,.04,1.05,5,i.alu,.04,!1),e.cyl(t,n+1.05,r,.35,.04,10,i.white)}function qf(){return ef(`crucea`,(e,t,n)=>{e.fillStyle=`#f4f4f2`,e.fillRect(0,0,t,n),e.fillStyle=`#d61f2c`;let r=n*.78,i=r/3,a=t/2,o=n/2;e.fillRect(a-i/2,o-r/2,i,r),e.fillRect(a-r/2,o-i/2,r,i)})}function Jf(e,t,n,r){let i=Ud();e.at(t,0,n,r),e.box(0,1.55,-.6,2.1,2.3,4.2,i.white),e.box(0,1.15,2.1,2,1.5,1.4,i.white),e.box(0,1.55,2.82,1.8,.7,.04,i.glass);for(let t of[-1,1])e.box(t*1.06,1,-.2,.02,.3,5.6,i.red);e.box(0,2.78,1.2,1.4,.16,.3,wd(`#3d6bff`,1.1));for(let[t,n]of[[-1,-1.8],[1,-1.8],[-1,1.9],[1,1.9]])e.at(t*.95,.4,n,0,0,Math.PI/2),e.cyl(0,-.13,0,.4,.26,10,i.rubber),e.pop();e.pop()}function Yf(e,t){let n=new J;n.position.set(e,0,t),n.rotation.y=Td(105);let r=Ud(),i=Bd(),a=Q(`#d8dade`),o=Q(`#c8cbd0`);i.box(0,.15,0,23,.3,35,r.woodD),i.box(0,2.1,0,22,3.6,34,a);for(let e of[-1,1])for(let t=0;t<7;t++)i.box(e*11.02,2.4,-14.5+t*29/6,.04,.9,2.2,wd(`#cfe2ff`,.45));let s=3.9;for(let e of[-1,1])i.quad(o,[e*11.4,3.6999999999999997,17.3],[e*11.4,3.6999999999999997,-17.3],[0,6.5,-17.3],[0,6.5,17.3],[0,0,34,11],[e,1,0]);for(let e of[-1,1])i.tri(a,[-11,s,e*34/2],[11,s,e*34/2],[0,6.4,e*34/2],[0,0,e]);let c=qf();for(let e of[-1,1])i.at(e*22*.25,5.15,0,e*Math.PI/2,-Math.atan2(11,2.6)),i.plane($d(),0,0,0,8,4,c),i.pop();i.plane($d(),0,4.8,17.03,3.6,1.8,c),i.plane($d(),0,2,17.03,3.6,1.8,tf(`PUNCT MEDICAL`,[],`#ffffff`,`#c81e28`,`#c81e28`)),hf(i,0,19.6,6,4.4,2.8,1,r.fabric);for(let e of[-1,1])Jf(i,e*5.5,24.5,Math.PI+e*.15);return i.box(-13.5,1,-14,2,2,3.6,Q(`#3d5a3a`)),i.box(-13.5,.6,-10,1.4,1.2,2.2,r.white),i.build(n),n}function Xf(e,t){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#1c2026`,r.beginPath(),r.arc(128,128,126,0,Z),r.fill(),r.strokeStyle=`#cfcfcf`,r.lineWidth=8,r.beginPath(),r.arc(128,128,100,0,Z),r.stroke(),r.fillStyle=`#cfcfcf`,r.font=ad(900,120),r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(`H`,128,134);let i=new q(new ha(14,40),new hr({map:vd(n),transparent:!0,depthWrite:!1,depthTest:!1,fog:!1}));i.rotation.x=-Math.PI/2,i.position.set(e,.2,t),i.renderOrder=7;let a=new J;a.position.set(e,0,t);let o=Ud(),s=Bd();for(let e=0;e<16;e++){let t=e/16*Z;s.box(Math.cos(t)*14.4,.15,Math.sin(t)*14.4,.3,.3,.3,wd(e%2?`#ffd27a`:`#6fff9a`,.9))}s.cyl(18,0,-10,.06,6,5,o.steelD),s.at(18,5.7,-10,.8,0,Math.PI/2-.25),s.cyl(0,0,0,.35,2.4,8,Q(`#ff6a1a`),.12,!1),s.pop(),s.build(a);let c=new J;c.rotation.y=.6;let l=Bd(),u=Q(`#e8e8ec`),d=Q(`#e23cff`);l.at(0,1.9,0,0,0,0),l.geo(new ho(1.6,14,10).scale(.95,.85,1.9),u),l.pop(),l.at(0,2,1.6),l.geo(new ho(1.15,12,8,0,Z,0,Math.PI/2).rotateX(Math.PI/2).scale(1,.8,1.2),o.glass),l.pop(),l.beam([0,2.2,-2.4],[0,2.6,-8],.45,u),l.box(0,3.2,-7.8,.12,1.6,1.2,d),l.box(0,2.6,-7.4,2.2,.08,.7,u),l.box(0,1.7,0,1.94,.14,4,d);for(let e of[-1,1])l.beam([e*1.1,.2,-1.6],[e*1.1,.2,2.2],.12,o.steelD),l.beam([e*1.1,.2,-.9],[e*.6,1.1,-.7],.08,o.steelD),l.beam([e*1.1,.2,1.2],[e*.6,1.1,1],.08,o.steelD);l.cyl(0,3.2,0,.3,.5,8,o.steelD),l.build(c);let f=new J;f.position.y=3.75;let p=Bd();p.box(0,0,0,11,.06,.32,o.rubber),p.box(0,0,0,.32,.06,11,o.rubber),p.build(f),c.add(bd(f));let m=new q(new Hr(.06,1.6,.18),o.rubber);m.position.set(.15,3.2,-7.9),c.add(bd(m));let h=new q(new ho(.2,6,4),wd(`#ff2d3d`,2));return h.position.y=4,c.add(bd(h)),a.add(c),{ground:i,group:a,update(e){f.rotation.y=e*.6,f.updateMatrix(),m.rotation.x=e*3,m.updateMatrix(),h.visible=e*1.2%1<.15}}}function Zf(e,t,n=.7){let r=new J;r.position.set(e,0,t),r.rotation.y=n;let i=Ud(),a=Bd(),o=Q(`#e9ebee`),s=Q(`#14161a`);for(let e=0;e<4;e++){a.at(e*5.5,0,e%2?4:0),a.box(0,.75,0,2.55,.9,12,s),a.box(0,2,0,2.55,1.6,12,o),a.box(0,3,0,2.5,.4,11.9,o),a.box(0,3.25,-1.5,1.6,.2,3,i.alu);for(let e of[-1,1])a.box(e*1.285,2.3,-.4,.02,1,10.4,i.glass),a.box(e*1.29,2.3,-.4,.02,.9,10.2,wd(`#bfe3ff`,.35)),a.box(e*1.29,1.1,0,.02,.18,12,wd(`#3dff57`,.7)),a.box(e*1.4,2.4,5.9,.1,.4,.06,i.black);a.box(0,2.1,6.01,2.3,1.5,.02,i.glass),a.box(0,3,6.02,1.8,.28,.02,wd(`#ffb000`,.9)),a.box(0,3,-6.01,2.3,.5,.02,i.black);for(let e of[-1,1])a.box(e*.95,.9,6.02,.3,.15,.02,wd(`#fff4d6`,1));for(let[e,t]of[[-1,-4],[1,-4],[-1,-2.8],[1,-2.8],[-1,4.3],[1,4.3]])a.at(e*1.12,.5,t,0,0,Math.PI/2),a.cyl(0,-.16,0,.5,.32,10,i.rubber),a.pop();a.pop()}return a.build(r),r}function Qf(){let e=od(21),t=[];for(let n=0;n<140;n++){let n=e()*2-1,r=e()*Z,i=Math.sqrt(1-n*n),a=.75+e()*.25;t.push(new U(Math.cos(r)*i*a,n*a,Math.sin(r)*i*a))}let n=new uo(.55,0),r=new J,i=[];for(let e=0;e<3;e++){let e=new _i(n,new hr({transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,fog:!1}),140);for(let t=0;t<140;t++)e.setColorAt(t,new G(0));e.visible=!1,r.add(e),i.push({m:e,t0:-99,o:new U,col:new G,R:30})}bd(r);let a=new W,o=new U,s=new Wt,c=new U,l=new G,u=new G(.9,.9,.9),d=0,f=0;return{group:r,update(e,n,r,p){if(n>.5&&e>d){let t=i[f++%3];t.t0=e,t.o.set(r.x+(Math.random()-.5)*60,r.y+35+Math.random()*25,r.z+(Math.random()-.5)*30),t.col.copy(p[Math.random()*p.length|0]),t.R=22+Math.random()*14,d=e+2+Math.random()}for(let n of i){let r=e-n.t0,i=r>=0&&r<2.6;if(n.m.visible=i,!i)continue;let d=1-Math.exp(-r*2.2),f=Math.max(0,1-r/2.6);for(let e=0;e<140;e++){let i=t[e];o.set(n.o.x+i.x*n.R*d,n.o.y+i.y*n.R*d-4.5*r*r,n.o.z+i.z*n.R*d);let p=.4+f*.8;c.set(p,p,p),a.compose(o,s,c),n.m.setMatrixAt(e,a);let m=.6+.4*Math.sin(e*7.3+r*30);l.copy(e%7==0?u:n.col).multiplyScalar(f*m*.8),n.m.setColorAt(e,l)}n.m.instanceMatrix.needsUpdate=!0,n.m.instanceColor.needsUpdate=!0}}}}function $f(e,t=`#ffcf7a`){let n=[];for(let t of e)for(let e=0;e<t.length-1;e++){let[r,i]=t[e],[a,o]=t[e+1],s=Math.hypot(a-r,o-i),c=Math.max(2,Math.round(s/16));for(let e=0;e<c;e++){let t=r+(a-r)*e/c,s=i+(o-i)*e/c,l=r+(a-r)*(e+1)/c,u=i+(o-i)*(e+1)/c;for(let e=0;e<12;e++){let r=e/12;n.push(t+(l-t)*r,6-Math.sin(r*Math.PI)*1.6,s+(u-s)*r)}}}Dd(null,n,t,.22)}var ep=[[312.9,-107.3],[356.6,-89.5],[347.6,-68.1],[304,-85.6],[283.5,-36.6],[326.4,-20.2],[314.7,9.2],[271.5,-6.1],[171.8,226.5],[165.2,240.7],[214.3,259.1],[201.1,290.3],[138.3,265.6],[145.8,247.4],[126.5,238.5],[137.7,210.6],[70.5,187],[112.1,85.8],[83,75.3],[78.7,87.5],[65.7,82.9],[29,171.6],[-15.5,155.9],[-59.5,268.1],[-114.7,247.9],[-70.8,136.4],[-90,129.5],[-136.5,239.7],[-158.1,232.6],[-111.3,121.9],[-131.7,114.6],[-176.5,225.5],[-215.8,209.8],[-171.5,100.3],[-251.5,71.4],[-263.1,98.9],[-281.3,91.8],[-317.9,176.3],[-355.2,161.7],[-281.2,-2.4],[-171.9,-247.5],[-158.7,-277.9],[-153.7,-290.6],[34.6,-224.8],[23.3,-193.7],[256.7,-112],[274.7,-155.5],[302.1,-144.8],[323.8,-136.2]],tp=[[-61.1,-497.2],[-83.4,-438.8],[425.6,-263],[448,-318.7]],np=[[-656.7,-668],[-532.6,-1011.6],[-321.7,-936.5],[-445.8,-592.9]],rp=(()=>{let e=ep,t=e.findIndex(e=>Math.abs(e[0]-201.1)<1&&Math.abs(e[1]-290.3)<1),n=e.findIndex(e=>Math.abs(e[0]+354.6)<2&&Math.abs(e[1]-162)<2);return t>0&&n>t?[...e.slice(0,t+1),...e.slice(n)]:e})(),ip={eNW:[-142,-270],a1:[-118,-200],r1:[-102,-107],r2:[-130,12],aA:[-150,62],n1:[-40,-246],n2:[60,-176],n3:[180,-132],n4:[252,-104],r3:[38,-49],c1:[130,-58],c2:[226,-56],r4:[56,40],m1:[-58,112],s1:[22,134],s2:[82,226],eSE:[204,262],e1:[236,160],e2:[258,44],e3:[270,-36],w1:[-200,-60],h1:[100,120]},ap=[[`eNW`,`a1`],[`a1`,`r1`],[`r1`,`r2`],[`r2`,`aA`],[`eNW`,`n1`],[`n1`,`n2`],[`n2`,`n3`],[`n3`,`n4`],[`r1`,`r3`],[`r3`,`c1`],[`c1`,`c2`],[`c2`,`e3`],[`e3`,`n4`],[`r3`,`r4`],[`r4`,`s1`],[`s1`,`m1`],[`m1`,`r2`],[`s1`,`h1`],[`h1`,`s2`],[`s2`,`eSE`],[`eSE`,`e1`],[`e1`,`e2`],[`e2`,`e3`],[`n2`,`r3`],[`a1`,`n1`],[`r1`,`w1`],[`w1`,`r2`],[`r4`,`h1`],[`h1`,`e2`],[`c1`,`r4`]],op=[{id:`bp`,name:`Beach, Please! Stage`,kind:`main`,x:-172,z:77,facing:20,w:46,h:26,d:24,seed:0,pal:[`#3dff57`,`#e23cff`,`#8ff6ff`],title:`BEACH, PLEASE!`},{id:`essence`,name:`Essence Stage`,kind:`second`,x:288,z:-57,facing:235,w:34,h:17,d:16,seed:1,pal:[`#2ad8ff`,`#ffffff`,`#5b6bff`],logo:`ESSENCE`,logoSub:`STAGE`},{id:`arena`,name:`Nibiru Arena`,kind:`second`,x:0,z:163,facing:20,w:38,h:18,d:17,seed:2,pal:[`#ff3dbb`,`#ffb02e`,`#ffe7a3`],logo:`NIBIRU`,logoSub:`ARENA`},{id:`fool`,name:`The Fool Stand-up Comedy`,kind:`small`,x:150,z:88,facing:329,w:12,h:6,d:8,seed:3,pal:[`#ffd23d`,`#ff5a3d`,`#ffffff`],logo:`THE FOOL`}],sp=[{id:`eclipse`,name:`Eclipse Music Spot`,x:99,z:-58},{id:`mitroi`,name:`Domeniile Mitroi`,x:32,z:-172},{id:`bus`,name:`The Bus`,x:-56,z:-63}],cp=[{id:`hype`,x:120,z:158,kind:`hype`},{id:`park`,x:-6,z:-206,kind:`park`},{id:`dinner`,x:-134,z:-155,kind:`dinner`},{id:`wheel`,x:-89,z:-131,kind:`wheel`},{id:`theatre`,x:148,z:20,kind:`theatre`},{id:`lidl`,x:-3,z:-5,kind:`tower`},{id:`roller`,x:-160,z:-123,kind:`rink`},{id:`basket`,x:26,z:-102,kind:`court`},{id:`padel`,x:56,z:-94,kind:`court`}],lp={entrances:[{id:`nw`,x:-160,z:-274,facing:315},{id:`se`,x:206,z:270,facing:150}],vip:{poly:[[-210,-105],[-182,-95],[-209,11],[-237,1]]},hospital:{x:-192,z:-143},lidl:{x:306,z:-16},domes:[[60,11],[94,21]],bars:[[-36,-200],[6,-188],[40,-186],[240,-104],[262,-40],[30,-30],[18,70],[40,118],[92,112],[86,160],[254,60],[-214,-20],[-214,10],[-120,60],[-60,120],[200,230]],toilets:[[-167,-200,300],[210,-119,330],[-231,-68,10],[79,109,20]],food:[],zip:[[[-3,-5],[-32,-112]],[[236,-113],[277,21]]]},up={camping2:[[-70,-425],[420,-262],[395,-190],[30,-300]],busStop:{x:-288,z:-367},heliport:{x:-439,z:-433}},dp=`/static/app/assets/iarba-CMGTSLhE.jpg`,fp=new Ro,pp=new Map;function mp(e){let t=pp.get(e);return t||(t=fp.load(e),t.wrapS=t.wrapT=r,t.colorSpace=Ie,t.anisotropy=8,pp.set(e,t)),t}var hp=()=>mp(dp),gp=`/static/app/assets/pamant-Bf_Ezyg8.jpg`,_p=`/static/app/assets/pavele-AKzis4Vj.jpg`,vp=`/static/app/assets/pietris-4KV4LNAM.jpg`,yp=new Ro,bp=new Map;function xp(e){if(!bp.has(e)){let t=yp.load(e);t.wrapS=t.wrapT=r,t.colorSpace=Ie,t.anisotropy=8,bp.set(e,t)}return bp.get(e)}var Sp=e=>[Math.sin(e*Math.PI/180),-Math.cos(e*Math.PI/180)],Cp=new Set([`n1|n2`,`n2|n3`,`n3|n4`,`r3|c1`,`c1|c2`,`c2|e3`]),wp=new Set([`eNW`,`eSE`]),Tp=ap.map(([e,t])=>{let n=Cp.has(e+`|`+t)||Cp.has(t+`|`+e);return{a:ip[e],b:ip[t],ka:e,kb:t,pave:n,hw:n?6.5:wp.has(e)||wp.has(t)?5:3.6}}),Ep=[...[`r1`,`r2`,`r3`,`r4`].map(e=>[...ip[e],12.5,5.5]),...[`eNW`,`eSE`].map(e=>[...ip[e],17,-1])];function Dp(e,t){let n=[];for(let r of e)for(let e=0;e<r.length-1;e++){let[i,a]=r[e],[o,s]=r[e+1],c=Math.hypot(o-i,s-a);for(let e=t/2;e<c;e+=t)n.push([i+(o-i)*e/c,a+(s-a)*e/c])}return n}var Op=(()=>{let e=cd(rp);return{x0:e.x0-8,z0:e.z0-8,x1:e.x1+8,z1:e.z1+8}})();function kp(e){let t=1024,n=Op.x1-Op.x0,r=Op.z1-Op.z0,a=document.createElement(`canvas`);a.width=a.height=t;let o=a.getContext(`2d`);o.fillStyle=`#000`,o.fillRect(0,0,t,t),o.setTransform(t/n,0,0,t/r,-Op.x0*t/n,-Op.z0*t/r),o.globalCompositeOperation=`lighter`;let s=(e,t)=>e===0?`rgba(255,0,0,${t})`:e===1?`rgba(0,255,0,${t})`:`rgba(0,0,255,${t})`,c=(e,t,n,r,i,a,c,l=.75)=>{o.save(),o.translate(e,t),o.rotate(Math.atan2(-i[0],i[1])),o.scale(n,r);let u=o.createRadialGradient(0,0,0,0,0,1);u.addColorStop(0,s(a,c)),u.addColorStop(.5,s(a,c*l)),u.addColorStop(1,s(a,0)),o.fillStyle=u,o.beginPath(),o.arc(0,0,1,0,Z),o.fill(),o.restore()},l=(e,t,n,r,i)=>{r&&c(e,t,n,n,[0,1],0,r),i&&c(e,t,n*1.8,n*1.8,[0,1],1,i,.6)},u=(e,t,n,r,i)=>{o.strokeStyle=s(r,i),o.lineWidth=n,o.lineCap=`round`,o.beginPath(),o.moveTo(e[0],e[1]),o.lineTo(t[0],t[1]),o.stroke()};for(let e of op){let t=Sp(e.facing),n=e.x+t[0]*e.d/2,r=e.z+t[1]*e.d/2,[i,a]=e.kind===`main`?[42,54]:e.kind===`second`?[27,34]:[10,13];c(n+t[0]*i,r+t[1]*i,a,i*1.05,t,0,.95,.85),c(n+t[0]*i,r+t[1]*i,a*1.4,i*1.45,t,1,.85)}for(let e of sp)if(e.id===`eclipse`){let t=Sp(200);c(e.x+t[0]*12,e.z+t[1]*12,15,13,t,0,.85),c(e.x+t[0]*12,e.z+t[1]*12,24,20,t,1,.7)}else l(e.x,e.z,12,.7,.6);for(let[e,t,n]of[[150,22,46],[3,105,48],[248,-30,40],[150,-100,44],[60,-150,36]])c(e,t,n,n,[0,1],1,.55,.7),c(e,t,n*.75,n*.7,[.3,.95],0,.42,.8);let d={park:[30,.55],theatre:[26,.5],hype:[28,.6],dinner:[14,.4],wheel:[18,.7],tower:[9,.5],rink:[16,.35],court:[16,.3]};for(let e of cp){let[t,n]=d[e.kind]||[14,.4];l(e.x,e.z,t,n,.5)}let f=Object.values(ip),p=(e,t)=>f.reduce((n,r)=>Math.hypot(r[0]-e,r[1]-t)<Math.hypot(n[0]-e,n[1]-t)?r:n,f[0]);for(let[e,t]of lp.bars){if(!sd(e,t,rp))continue;l(e,t,15,.85,.6);let n=p(e,t);u([e,t],n,2.6,0,.42),u([e,t],n,6,1,.35)}for(let e of lp.food){let t=Sp(e.facing);c(e.x+t[0]*6,e.z+t[1]*6,e.n*4.9+4,8,t,0,.7),c(e.x+t[0]*6,e.z+t[1]*6,e.n*5.4+10,16,t,1,.6)}for(let[e,t,n]of lp.toilets){let r=Sp(n);c(e,t,15,11,r,0,.8),c(e,t,22,17,r,1,.55);let i=p(e,t);u([e,t],i,2.4,0,.4),u([e,t],i,5,1,.3)}for(let e of lp.entrances)l(e.x,e.z,22,.75,.6);l(lp.hospital.x,lp.hospital.z,14,.5,.4),o.fillStyle=s(1,.35),o.beginPath(),lp.vip.poly.forEach(([e,t],n)=>n?o.lineTo(e,t):o.moveTo(e,t)),o.closePath(),o.fill();for(let e of Tp)u(e.a,e.b,e.hw*2+7,1,.32),u(e.a,e.b,e.hw*2+2.2,0,.26);for(let[e,t,n]of Ep)l(e,t,n+4,.2,.4);for(let[t,n]of e){let e=o.createRadialGradient(t,n,0,t,n,17);e.addColorStop(0,s(2,1)),e.addColorStop(.18,s(2,.72)),e.addColorStop(.42,s(2,.3)),e.addColorStop(.7,s(2,.08)),e.addColorStop(1,s(2,0)),o.fillStyle=e,o.beginPath(),o.arc(t,n,17,0,Z),o.fill()}let m=new Ri(a);return m.flipY=!1,m.colorSpace=``,m.wrapS=m.wrapT=i,m}var Ap=`
  varying vec2 vP;
  uniform sampler2D tGrass, tDirt, tPave, tGravel, tMap;
  uniform vec3 uAmb, uWarm;
  uniform vec4 uBox, uPk;
  #if MODE == 0
  uniform vec4 uSeg[NSEG]; uniform vec2 uSegK[NSEG]; uniform vec4 uNode[NNODE]; uniform vec4 uFence[NF];
  #endif
  
  float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
    return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }
  float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 5.1; a *= .5; } return s; }
  // textura la două scări rotite, amestecate prin zgomot: fără repetiție vizibilă
  vec3 tx(sampler2D t, vec2 p, float s){
    vec3 a = texture2D(t, p / s).rgb;
    vec3 b = texture2D(t, mat2(.8, .6, -.6, .8) * p / (s * 2.31) + .37).rgb;
    return mix(a, b, smoothstep(.3, .7, vn(p * (.21 / s))));
  }
  // păstrează detaliul texturii, dar pune culoarea aleasă (albedo de zi, liniar); k = cât din nuanța texturii rămâne
  vec3 rc(vec3 t, vec3 avg, vec3 alb, float k){
    float l = pow(dot(t, vec3(.3, .59, .11)) / dot(avg, vec3(.3, .59, .11)), 1.6);
    return alb * mix(vec3(l), t / avg, k);
  }
  float sdSeg(vec2 p, vec4 s){ vec2 pa = p - s.xy, ba = s.zw - s.xy; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h); }
  float smin(float a, float b, float k){ float h = clamp(.5 + .5 * (b - a) / k, 0., 1.); return mix(b, a, h) - k * h * (1. - h); }

  const vec3 A_GRASS = vec3(.0796, .0477, .0077), A_DIRT = vec3(.1932, .1296, .0471), A_PAVE = vec3(.1383, .1137, .088), A_GRAV = vec3(.4056, .385, .3301);
  vec3 lawn(vec2 p, float dry){
    float n1 = fbm(p * .011), n2 = fbm(p * .045 + 7.3), n3 = fbm(p * .23 + 2.1);
    // gazon verde, cu pete mai uscate (iulie, pe litoral), smocuri mai închise și variație mare de ton
    vec3 alb = mix(vec3(.045, .092, .028), vec3(.1, .095, .04), clamp(smoothstep(.36, .74, n1) + dry, 0., 1.));
    // bobul fin (smocuri de 0,5–1 m) se vede doar de aproape; de departe rămân petele mari
    float n4 = vn(p * 1.9) * .6 + vn(p * 5.3) * .4;
    return rc(tx(tGrass, p, 3.3), A_GRASS, alb, .3) * (.66 + .62 * n2) * (.78 + .44 * n3) * (.8 + .4 * n4);
  }
  void main(){
    vec2 p = vP;
    vec3 dirt = rc(tx(tDirt, p, 4.2), A_DIRT, vec3(.21, .165, .11), .35) * (.8 + .4 * fbm(p * .09 + 9.));
    float nA = fbm(p * .16), light = 0.;
  #if MODE == 0
    vec4 M = texture2D(tMap, (p - uBox.xy) * uBox.zw);
    light = M.b;
    float tr = clamp(M.g * (.6 + .8 * fbm(p * .07 + 3.1)), 0., 1.);
    vec3 c = lawn(p, tr * .5);
    // benzile de la tuns (6 m), șterse unde iarba e călcată
    float st = smoothstep(-.3, .3, sin(dot(p, vec2(.94, .34)) * .5236));
    c *= 1. + (st - .5) * .13 * (1. - tr);
    c = mix(c, c * vec3(1.18, 1.08, .8), tr * .7);
    float w = smoothstep(.32, .56, M.r + (nA - .5) * .62 + (vn(p * 1.3) - .5) * .14);
    c = mix(c, dirt, w);
    // drumul de serviciu de lângă gard: două făgașe
    float dE = 1e4;
    for (int i = 0; i < NF; i++) dE = min(dE, sdSeg(p, uFence[i]));
    float ruts = exp(-pow((dE - 2.2) / .5, 2.)) + exp(-pow((dE - 4.) / .5, 2.));
    c = mix(c, c * .55 + dirt * .45, (1. - smoothstep(1., 5.5, dE)) * .55);
    c = mix(c, dirt * .85, clamp(ruts * (.3 + .55 * vn(p * .35)), 0., .75));
    // aleile: câmp de distanță (pietriș + pavele), racordate moale în noduri
    float dP = 1e4, dG = 1e4, best = 1e4; vec2 pd = vec2(1., 0.);
    for (int i = 0; i < NSEG; i++){
      float d = sdSeg(p, uSeg[i]) - uSegK[i].x;
      if (uSegK[i].y > .5){ dP = smin(dP, d, 3.); if (d < best){ best = d; pd = normalize(uSeg[i].zw - uSeg[i].xy); } }
      else dG = smin(dG, d, 2.5);
    }
    float dI = 1e4;
    for (int i = 0; i < NNODE; i++){
      float r = length(p - uNode[i].xy);
      dP = smin(dP, r - uNode[i].z, 4.);
      dI = min(dI, r - uNode[i].w);
    }
    // pietriș bătut, cu marginea neregulată (iarba intră peste el)
    float eG = dG + (vn(p * .7) - .5) * .7 + (vn(p * 2.3) - .5) * .25;
    float aG = fwidth(eG) + .03;
    vec3 gr = rc(tx(tGravel, p, 1.7), A_GRAV, vec3(.29, .275, .245), .3);
    gr = mix(gr, dirt, .2 + .3 * vn(p * .09));
    gr *= 1. - .16 * smoothstep(-1.4, 0., eG);
    c = mix(c, gr, 1. - smoothstep(-aG, aG, eG));
    // pavele aliniate cu aleea + bordura de beton și umbra ei pe iarbă
    float aP = fwidth(dP) * .9 + .005;
    vec2 q = vec2(dot(p, pd), dot(p, vec2(-pd.y, pd.x)));
    vec3 pv = rc(tx(tPave, q, 2.4), A_PAVE, vec3(.27, .265, .25), .15) * (.88 + .24 * fbm(p * .05 + 1.7));
    pv = mix(pv, dirt * 1.1, w * .3);
    vec3 kc = vec3(.3, .295, .28) * (.9 + .18 * vn(p * 4.));
    pv = mix(pv, kc, smoothstep(-.32 - aP, -.32 + aP, dP));
    c *= 1. - .42 * step(0., dP) * (1. - smoothstep(0., .45, dP));
    c = mix(c, pv, 1. - smoothstep(-aP, aP, dP));
    // insulele cu iarbă din sensurile giratorii
    float aI = fwidth(dI) + .005;
    vec3 isl = lawn(p + 31., 0.) * 1.06;
    isl = mix(isl, kc, smoothstep(-.3 - aI, -.3 + aI, dI));
    c = mix(c, isl, 1. - smoothstep(-aI, aI, dI));
    // conturul incintei: o linie foarte discretă
    c = mix(c, vec3(.3, .3, .28), (1. - smoothstep(.2, .55, dE)) * .3);
  #elif MODE == 1
    // camping: iarbă uscată și călcată, pete de pământ, poteci între corturi
    vec3 c = lawn(p, .5) * vec3(1.06, 1.02, .86);
    float w = smoothstep(.48, .66, fbm(p * .045) + (nA - .5) * .35);
    float lane = abs(fract(dot(p, vec2(.94, .34)) / 34.) - .5) * 34.;
    w = max(w, (1. - smoothstep(1.2, 2.6, lane + (vn(p * .5) - .5) * 1.4)) * .8);
    c = mix(c, dirt, w * .85);
  #else
    // parcarea: pietriș, pământ în culoare, marcaje albe tocite
    vec3 c = rc(tx(tGravel, p, 1.6), A_GRAV, vec3(.17, .165, .15), .3);
    c = mix(c, dirt * .85, smoothstep(.45, .75, fbm(p * .03)) * .45);
    float ca = cos(uPk.w), sa = sin(uPk.w);
    vec2 d = p - uPk.xy;
    float u = d.x * ca + d.y * sa, v = -d.x * sa + d.y * ca;
    float j = floor((v + uPk.z) / 6.2 + .5), vj = j * 6.2 - uPk.z;
    float row = trunc(vj / 6.2), m3 = abs(row - 3. * trunc(row / 3.));
    float k = (u + uPk.z) / 2.7 - .5, du = abs(k - floor(k + .5)) * 2.7;
    float fw = fwidth(u) * .8 + .01;
    float mark = (1. - smoothstep(.06, .06 + fw, du)) * step(abs(v - vj), 2.45) * step(m3, 1.5);
    c *= 1. - step(1.5, m3) * .2 * (1. - smoothstep(.4, 1.6, abs(abs(v - vj) - 1.)));
    c = mix(c, vec3(.45, .45, .42), mark * (.45 + .4 * vn(p * .8)));
  #endif
    float lw = light * light * 1.7 + light * .35;
    vec3 col = c * (uAmb + uWarm * lw);
    // vederea de noapte: puțin desaturată în afara luminii calde
    float lum = dot(col, vec3(.2126, .7152, .0722));
    col = mix(vec3(lum) * vec3(.9, .97, 1.12), col, .72 + .28 * clamp(lw, 0., 1.));
    gl_FragColor = vec4(col, 1.);
    #include <colorspace_fragment>
  }`,jp=`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;function Mp(e,t){return new Xr({defines:{MODE:e,NSEG:Tp.length,NNODE:Ep.length,NF:rp.length},uniforms:{tGrass:{value:hp()},tDirt:{value:xp(gp)},tPave:{value:xp(_p)},tGravel:{value:xp(vp)},tMap:{value:null},uBox:{value:new zt(Op.x0,Op.z0,1/(Op.x1-Op.x0),1/(Op.z1-Op.z0))},uPk:{value:new zt},uAmb:{value:new U(.14,.16,.2)},uWarm:{value:new U(1,.7,.42)},...t},vertexShader:jp,fragmentShader:Ap,transparent:!0,depthWrite:!1,depthTest:!1,side:2,fog:!1})}function Np(e){let t=new J,n=(e,n,r)=>{let i=[];for(let t of e)ud(t,0,i);let a=new q(dd(i),n);return a.renderOrder=r,a.frustumCulled=!1,t.add(a),a},r=Mp(0,{uSeg:{value:Tp.map(e=>new zt(e.a[0],e.a[1],e.b[0],e.b[1]))},uSegK:{value:Tp.map(e=>new V(e.hw,+!!e.pave))},uNode:{value:Ep.map(([e,t,n,r])=>new zt(e,t,n,r))},uFence:{value:rp.map((e,t)=>{let n=rp[(t+1)%rp.length];return new zt(e[0],e[1],n[0],n[1])})}});r.uniforms.tMap.value=kp(e),n([rp],r,1.5),n([tp,up.camping2],Mp(1),.5);let i=cd(np),a=Mp(2);return a.uniforms.uPk.value.set((i.x0+i.x1)/2,(i.z0+i.z1)/2,Math.hypot(i.x1-i.x0,i.z1-i.z0)/2,.35),n([np],a,.5),t}var Pp=null;function Fp(){if(Pp)return Pp;let e=512/3.5,t=document.createElement(`canvas`);t.width=512,t.height=296;let n=t.getContext(`2d`),r=od(77);n.clearRect(0,0,512,296),n.fillStyle=`#9aa0a4`;for(let t=0;t<512;t+=.075*e)n.fillRect(t,0,1.6,296);for(let t=0;t<296;t+=.22*e)n.fillRect(0,t,512,1.6);let i=296-1.86*e;n.fillStyle=`#24282b`,n.fillRect(4,i,504,254.5371428571429);for(let e=0;e<900;e++)n.fillStyle=r()<.5?`rgba(255,255,255,.035)`:`rgba(0,0,0,.08)`,n.fillRect(4+r()*504,i+r()*254.5371428571429,2+r()*10,1);for(let e=0;e<7;e++){let e=30+r()*452;n.fillStyle=`rgba(0,0,0,.18)`,n.fillRect(e,i,3+r()*5,254.5371428571429)}n.fillStyle=`rgba(255,255,255,.07)`,n.fillRect(4,i,504,3),n.fillRect(4,275.4457142857143,504,3),n.fillStyle=`#d8d8d2`;for(let e=22;e<502;e+=48)n.fillRect(e,21.908571428571406,3,6),n.fillRect(e,274.4457142857143,3,6);n.fillStyle=`#b4b9bc`;let a=.04*e;return n.fillRect(0,0,a,296),n.fillRect(506.1485714285714,0,a,296),n.fillRect(0,0,512,a),n.fillRect(0,290.1485714285714,512,a),Pp=new Ri(t),Pp.colorSpace=Ie,Pp.anisotropy=8,Pp}function Ip(e,t){let n=od(21),r=[],i=[],a=new Set,o=(e,t)=>Math.round(e/3)+`,`+Math.round(t/3),s=(e,t)=>{let n=Math.round(e/3),r=Math.round(t/3);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)if(a.has(n+e+`,`+(r+t)))return!0;return!1};for(let n of e)for(let e=0;e<n.length;e++){let c=n[e],l=n[(e+1)%n.length],u=l[0]-c[0],d=l[1]-c[1],f=Math.hypot(u,d);if(f<.5)continue;let p=Math.max(1,Math.round(f/3.5)),m=f/p,h=Math.atan2(-d,u);for(let e=0;e<p;e++){let n=c[0]+u*(e+.5)/p,a=c[1]+d*(e+.5)/p;t.some(e=>Math.hypot(n-e.x,a-e.z)<e.r)||s(n,a)||(r.push([n,a,h,m]),i.push([c[0]+u*e/p,c[1]+d*e/p,h]),e===p-1&&i.push([l[0],l[1],h]))}for(let[e,t]of r.slice(-p))a.add(o(e,t))}let c=new fo(3.5,2);c.translate(0,1.1,0);let l=new _i(c,new _o({map:Fp(),alphaTest:.45,side:2,fog:!1}),r.length),u=new Hr(.72,.14,.22);u.translate(0,.07,0);let d=new _i(u,new _o({color:new G(`#5d5f5c`),fog:!1}),i.length),f=new W,p=new Wt,m=new An,h=new U,g=new U;r.forEach(([e,t,r,i],a)=>{m.set((n()-.5)*.035,r,(n()-.5)*.01,`YXZ`),p.setFromEuler(m),h.set(i/3.5*1.004,1,1),g.set(e,0,t),f.compose(g,p,h),l.setMatrixAt(a,f)}),i.forEach(([e,t,r],i)=>{m.set(0,r+Math.PI/2+(n()-.5)*.15,0),p.setFromEuler(m),h.set(1,1,1),g.set(e,0,t),f.compose(g,p,h),d.setMatrixAt(i,f)});let _=new J;return _.add(l,d),_.userData.panels=r.length,_}var Lp=(e,t,n,r)=>{let i=Math.sin(e*12.9898+t*78.233+n*37.719+r*4.581)*43758.5453;return i-Math.floor(i)},Rp=e=>new G(e);function zp(e,t){let n=e.attributes.position,r=new Float32Array(n.count*3),i=new G;for(let e=0;e<n.count;e++)t(n.getX(e),n.getY(e),n.getZ(e),i),r[e*3]=i.r,r[e*3+1]=i.g,r[e*3+2]=i.b;return e.setAttribute(`color`,new vr(r,3)),e}function Bp(e){let t=e.index?e.toNonIndexed():e;for(let e of Object.keys(t.attributes))e!==`position`&&e!==`normal`&&e!==`color`&&e!==`uv`&&t.deleteAttribute(e);return t}function Vp(e,t,n,r,i,a,o=.7){let s=new U(...e),c=new U(...t),l=c.clone().sub(s),u=l.length(),d=new ga(r,n,u,i,1,!0);d.translate(0,u/2,0),d.applyQuaternion(new Wt().setFromUnitVectors(new U(0,1,0),l.normalize())),d.translate(s.x,s.y,s.z);let f=Rp(a);return zp(Bp(d),(e,t,n,r)=>r.copy(f).multiplyScalar(o+(1-o)*gt.clamp((t-s.y)/Math.max(.1,c.y-s.y),0,1)))}function Hp(e,t,n,r){let i=new U,a=1/0,o=-1/0;for(let[t,n,r,s,c=1]of e)i.add(new U(t,n,r)),a=Math.min(a,n-s*c),o=Math.max(o,n+s*c);i.divideScalar(e.length);let s=Rp(t),c=Rp(n),l=new U,u=new U,d=new U,f=new U,p=new G;return e.map(([e,t,n,m,h=1],g)=>{let _=Bp(new lo(1,1)),v=_.attributes.position,y=new Float32Array(v.count*3),b=new Float32Array(v.count*3),x=.86+Lp(g,1,2,r)*.28;for(let _=0;_<v.count;_++){l.fromBufferAttribute(v,_).normalize(),u.copy(l);let S=m*(.8+Lp(Math.round(l.x*1e3),Math.round(l.y*1e3),Math.round(l.z*1e3),r*7+g)*.4);l.multiplyScalar(S),l.y*=h,l.x+=e,l.y+=t,l.z+=n,v.setXYZ(_,l.x,l.y,l.z),d.copy(l).sub(i).normalize(),f.copy(u).multiplyScalar(.45).addScaledVector(d,.55),f.y+=.15,f.normalize(),y[_*3]=f.x,y[_*3+1]=f.y,y[_*3+2]=f.z;let C=gt.clamp((l.y-a)/(o-a),0,1)**.8;p.copy(s).lerp(c,C).multiplyScalar((.6+.4*Math.max(0,u.dot(d)))*x),b[_*3]=p.r,b[_*3+1]=p.g,b[_*3+2]=p.b}return _.setAttribute(`normal`,new vr(y,3)),_.setAttribute(`color`,new vr(b,3)),_.deleteAttribute(`uv`),_})}var Up=e=>e.map(e=>(e.attributes.uv&&e.deleteAttribute(`uv`),e)),Wp={round:()=>Up([Vp([0,0,0],[.1,3.7,0],.22,.14,6,`#4a3b2e`,.55),Vp([.1,3.4,0],[1.3,4.8,.3],.1,.05,4,`#4a3b2e`),Vp([.05,3.5,0],[-1.1,5,.9],.1,.05,4,`#4a3b2e`),Vp([.1,3.6,0],[.2,5,-1.4],.09,.05,4,`#4a3b2e`),...Hp([[0,5.6,0,2.3,.9],[1.7,5,.4,1.6,.85],[-1.4,5.2,1.1,1.7,.85],[.3,5,-1.7,1.6,.85],[-.6,6.9,-.3,1.6,.9],[1,6.5,1.3,1.4,.9],[-1.3,6.2,-1.2,1.3,.9]],`#18261a`,`#56733a`,1)]),tall:()=>Up([Vp([0,0,0],[0,4.4,0],.2,.12,6,`#51463a`,.55),Vp([0,4,0],[.5,6.4,.2],.09,.05,4,`#51463a`),...Hp([[0,5.3,0,1.75,1.1],[.6,6.7,.3,1.5,1.1],[-.5,7.8,-.2,1.3,1.1],[.1,8.9,.2,1,1.1],[-.9,5.7,.8,1.2,1],[.9,5.5,-.7,1.25,1]],`#1b2918`,`#5f7a3c`,2)]),young:()=>Up([Vp([0,0,0],[.04,2.7,0],.07,.045,5,`#5a4a3a`,.6),Vp([.32,0,.05],[.3,1.6,.05],.03,.03,4,`#8a7a62`,.8),Vp([-.3,0,-.05],[-.28,1.6,-.05],.03,.03,4,`#8a7a62`,.8),...Hp([[0,3.35,0,.85,1.05],[.38,3,.25,.62,1],[-.32,3.6,-.2,.6,1],[-.1,2.95,-.4,.5,1]],`#22371c`,`#6d8d43`,3)]),pine:()=>{let e=[[.4,8.7,0,2.2,.48],[2,7.7,.6,1.6,.5],[-1.4,8.1,-.9,1.75,.5],[.9,9.7,-.7,1.5,.5],[-.6,7.3,1.5,1.45,.5],[1.3,9,1.5,1.3,.5],[-1.1,9.5,.6,1.2,.5]],t=`#4b3a2d`;return Up([Vp([0,0,0],[.25,4.5,.05],.27,.2,6,t,.55),Vp([.25,4.5,.05],[.4,8.4,0],.2,.11,6,t,.85),Vp([.3,6.6,0],[1.9,7.6,.6],.09,.05,4,t),Vp([.3,6.9,0],[-1.3,8,-.8],.09,.05,4,t),Vp([.35,7.2,0],[-.5,7.3,1.4],.08,.05,4,t),Vp([.38,7.8,0],[1.2,8.9,1.4],.07,.04,4,t),...Hp(e,`#122017`,`#3b5838`,4)])}};function Gp(e,t=5){let n=od(t),r={round:[],tall:[],young:[],pine:[]};for(let[t,i,a]of e)r[a||(t>190?`pine`:n()<.62?`round`:`tall`)].push([t,i]);let i=new J,a=new W,o=new Wt,s=new An,c=new U,l=new U,u=new G,d=0;for(let[e,t]of Object.entries(r)){if(!t.length)continue;let r=pu(Wp[e]()),f=new _i(r,new _o({vertexColors:!0,fog:!1}),t.length);t.forEach(([t,r],i)=>{let d=e===`young`?.85+n()*.35:e===`pine`?.8+n()*.45:.68+n()*.45;s.set((n()-.5)*.07,n()*Z,(n()-.5)*.07,`YXZ`),o.setFromEuler(s),c.set(d*(.9+n()*.2),d*(.9+n()*.25),d*(.9+n()*.2)),l.set(t,0,r),a.compose(l,o,c),f.setMatrixAt(i,a);let p=n();u.setRGB(.86+p*.3,.9+n()*.2,.82+(1-p)*.25),f.setColorAt(i,u)}),d+=r.attributes.position.count/3*t.length,i.add(f)}return i.userData.tris=d,i}var Kp=null;function qp(){if(Kp)return Kp;let e=document.createElement(`canvas`);e.width=256,e.height=512;let t=e.getContext(`2d`);t.clearRect(0,0,256,512),t.fillStyle=`#fff`,t.fillRect(160,0,96,512),t.fillRect(62,0,4,512);for(let e=14;e<506;e+=7.5){let n=e/512,r=62*Math.sin(Math.PI*Math.min(1,n*1.08+.04))**.6;for(let n of[-1,1])t.beginPath(),t.moveTo(64,e-2.4),t.lineTo(64+n*r,e+r*.62),t.lineTo(64+n*r*.92,e+r*.62+3),t.lineTo(64,e+2.4),t.closePath(),t.fill()}return Kp=new Ri(e),Kp.flipY=!1,Kp.anisotropy=8,Kp.wrapS=Kp.wrapT=i,Kp}function Jp(){let e=[],t=Bp(new ga(.17,.25,8,7,12,!0));t.translate(0,4,0);let n=t.attributes.position,r=t.attributes.uv;for(let e=0;e<n.count;e++){let t=n.getY(e);n.setX(e,n.getX(e)+.55*(t/8)**2),r.setXY(e,.8,.5)}let i=Rp(`#5b4b3a`);zp(t,(e,t,n,r)=>r.copy(i).multiplyScalar((.55+.45*t/8)*(Math.round(t/8*12)%2?.78:1))),e.push(t);let a=new U(.55,8,0),o=Bp(new ho(.34,7,5));o.scale(1,1.5,1),o.translate(a.x,a.y-.15,a.z);{let e=o.attributes.uv;for(let t=0;t<e.count;t++)e.setXY(t,.8,.5)}let s=Rp(`#4d5a30`);zp(o,(e,t,n,r)=>r.copy(s)),e.push(o);let c=od(9),l=new U(0,1,0),u=Rp(`#253f1e`),d=Rp(`#5d7d3a`),f=Rp(`#6a5636`);for(let t=0;t<15;t++){let n=t>=13,r=t*2.39996+c()*.3,i=n?-1.15-c()*.25:.85-t/12*1.05+(c()-.5)*.15,o=n?2.6:3.3+c()*.8,s=n?.02:.1+c()*.06,p=n?.4:.78,m=.42,h=new U(Math.cos(r),0,Math.sin(r)),g=e=>a.clone().addScaledVector(h,e*o*Math.cos(i)).addScaledVector(l,e*o*Math.sin(i)-s*(e*o)**2),_=[],v=[],y=[],b=[];for(let e=0;e<=8;e++){let t=e/8,r=g(t),i=g(Math.min(1,t+.02)).sub(g(Math.max(0,t-.02))).normalize(),a=new U().crossVectors(i,l).normalize(),o=new U().crossVectors(a,i).normalize(),s=p*Math.min(1,t*4+.15),c=r.clone().addScaledVector(a,-s*Math.cos(m)).addScaledVector(o,s*Math.sin(m)),h=r.clone().addScaledVector(a,s*Math.cos(m)).addScaledVector(o,s*Math.sin(m)),x=o.clone().addScaledVector(l,.6).normalize(),S=n?f.clone().multiplyScalar(.7+.3*t):u.clone().lerp(d,t);for(let[e,n]of[[c,0],[r,.25],[h,.5]])_.push(e.x,e.y,e.z),v.push(x.x,x.y,x.z),y.push(S.r,S.g,S.b),b.push(n,t)}let x=[];for(let e=0;e<8;e++)for(let t=0;t<2;t++){let n=e*3+t,r=n+1,i=n+3,a=n+4;x.push(n,i,r,r,i,a)}let S=new Or;S.setAttribute(`position`,new K(_,3)),S.setAttribute(`normal`,new K(v,3)),S.setAttribute(`color`,new K(y,3)),S.setAttribute(`uv`,new K(b,2)),S.setIndex(x),e.push(S.toNonIndexed())}return pu(e)}function Yp(e,t=4){let n=od(t),r=Jp(),i=new _i(r,new _o({vertexColors:!0,map:qp(),alphaTest:.5,side:2,fog:!1}),e.length),a=new W,o=new Wt,s=new An,c=new U,l=new U,u=new G;return e.forEach(([e,t],r)=>{let d=.8+n()*.45;s.set(0,n()*Z,0),o.setFromEuler(s),c.set(d,d*(.9+n()*.25),d),l.set(e,0,t),a.compose(l,o,c),i.setMatrixAt(r,a),u.setRGB(.88+n()*.24,.9+n()*.2,.85+n()*.2),i.setColorAt(r,u)}),i.userData.tris=r.attributes.position.count/3*e.length,i}function Xp(){let e=(e,t,n=1)=>{let r=Rp(t).multiplyScalar(n);return zp(Bp(e),(e,t,n,i)=>i.copy(r))},t=(t,n,r,i,a,o,s,c)=>{let l=new Hr(t,n,r);return l.translate(i,a,o),e(l,s,c)},n=e=>pu(Up(e)),r=`#7a5c40`,i=`#2b2e31`,a=n([...[-.16,0,.16].map(e=>t(1.8,.05,.13,0,.45,e,r,.9+Math.abs(e))),t(1.8,.12,.04,0,.66,-.25,r),t(1.8,.12,.04,0,.82,-.27,r),...[-.75,.75].flatMap(e=>[t(.06,.45,.5,e,.22,0,i),t(.06,.45,.05,e,.68,-.25,i)])]),o=new ga(.3,.27,.95,10);o.translate(0,.475,0);let s=new ga(.33,.33,.07,10);s.translate(0,.98,0);let c=n([e(o,`#2f3b33`),e(s,`#4a4e50`)]),l=new ga(.1,.11,.9,8);l.translate(0,.45,0);let u=new ga(.104,.104,.08,8);return u.translate(0,.76,0),{bench:a,bin:c,bollard:n([e(l,`#3a3d40`),e(u,`#c9c6bb`)])}}function Zp(e){let t=od(61),n=(e,t)=>sd(e,t,rp),r=(t,r,i)=>n(t,r)&&!e.some(([e,n,a])=>Math.hypot(t-e,r-n)<a+i),i={bench:[],bin:[],bollard:[]};for(let e of Tp){let[a,o]=e.a,[s,c]=e.b,l=s-a,u=c-o,d=Math.hypot(l,u),f=l/d,p=u/d,m=-p,h=f,g=e.pave?30:52,_=t()<.5?1:-1;for(let n=16+t()*10;n<d-16;n+=g*(.8+t()*.4)){_=-_;let s=e.hw+.9,c=a+f*n+m*s*_,l=o+p*n+h*s*_;if(!r(c,l,1.5))continue;let u=Math.atan2(-m*_,-h*_);if(i.bench.push([c,l,u]),t()<.75){let e=c+f*1.6,t=l+p*1.6;r(e,t,1)&&i.bin.push([e,t,0])}}for(let n=40+t()*20;n<d-20;n+=70){let t=e.hw+.6,s=a+f*n-m*t,c=o+p*n-h*t;r(s,c,1)&&i.bin.push([s,c,0])}let v=wp.has(e.ka)?0:wp.has(e.kb)?1:-1;if(e.pave||v>=0)for(let t of e.pave?[0,1]:[v]){let r=t===0?e.pave?16:24:d-(e.pave?16:24);for(let t=-e.hw+.8;t<=e.hw-.8+1e-6;t+=1.6){let e=a+f*r+m*t,s=o+p*r+h*t;n(e,s)&&i.bollard.push([e,s,0])}}}let a=Xp(),o=new J,s=new W,c=new Wt,l=new U(0,1,0),u=new U(1,1,1),d=new U,f=(e,t,n)=>{if(!n.length)return null;let r=new _i(e,t,n.length);return n.forEach(([e,t,n],i)=>{c.setFromAxisAngle(l,n),d.set(e,0,t),s.compose(d,c,u),r.setMatrixAt(i,s)}),o.add(r),r},p=new _o({vertexColors:!0,fog:!1});return f(a.bench,p,i.bench),f(a.bin,p,i.bin),f(a.bollard,p,i.bollard),o.userData.counts={benches:i.bench.length,bins:i.bin.length,bollards:i.bollard.length},o}function Qp(e){let t=[],n=od(17);for(let r of Tp){if(!r.pave)continue;let[i,a]=r.a,[o,s]=r.b,c=o-i,l=s-a,u=Math.hypot(c,l),d=c/u,f=l/u;for(let o=12;o<u-10;o+=13+n()*3)for(let n of[-1,1]){let s=r.hw+2.6,c=i+d*o-f*s*n,l=a+f*o+d*s*n;sd(c,l,rp)&&!e.some(([e,t,n])=>Math.hypot(c-e,l-t)<n+1.5)&&t.push([c,l,`young`])}}return t}function $p(e){e.updateMatrixWorld(!0);let t=new W().copy(e.matrixWorld).invert(),n=new Map,r=[],i=a=>{if(a.userData.animated)return;for(let e of a.children)i(e);if(a===e||!a.isMesh||a.isInstancedMesh||Array.isArray(a.material)||a.material.transparent||!a.visible)return;let o=a.geometry;if(o.morphAttributes&&Object.keys(o.morphAttributes).length)return;let s=new W().multiplyMatrices(t,a.matrixWorld);if(s.determinant()<0)return;let c=a.material.uuid+`|`+Object.keys(o.attributes).sort().join(`,`)+`|`+(o.index?`i`:`n`);n.has(c)||n.set(c,{mat:a.material,geos:[]});let l=o.clone();l.clearGroups(),l.applyMatrix4(s),n.get(c).geos.push(l),r.push(a)};i(e);for(let e of r)e.parent?.remove(e);let a=0;for(let{mat:t,geos:r}of n.values()){let n=r.length===1?r[0]:pu(r,!1);if(n)e.add(new q(n,t)),a++;else{for(let n of r)e.add(new q(n,t));a+=r.length}}return{merged:r.length,meshes:a}}function em(e){Sd.shared=e,Sd.U=[],Sd.bulbs=[];let t=new J,n=new J;t.name=`bp-ground`,n.name=`bp-top`;let r=[],i=[],a=[],o=[],s=(e,t)=>sd(e,t,rp),c=ap.map(([e,t])=>[ip[e],ip[t]]);t.add(Np(Dp(c,30)));let l=Ip([tp,up.camping2],[]);n.add(l),r.push(...[`r1`,`r2`,`r3`,`r4`].map(e=>[...ip[e],7]));for(let e of op){let a=vf(e);if(e.kind===`main`&&If(a),n.add(a.group),t.add(a.ground),i.push(a),r.push([e.x,e.z,Math.max(e.w,e.d)*.62]),e.kind===`main`){for(let e=0;e<=46;e+=4)r.push([a.front[0]+a.dir[0]*e,a.front[1]+a.dir[1]*e,e>40?8:3.5]);for(let t of[-1,1])for(let n=0;n<5;n++){let i=t*(e.w*.5+4+n*10.2),a=-3-n*6.2,o=Td(e.facing);r.push([e.x+i*Math.cos(o)+a*Math.sin(o),e.z-i*Math.sin(o)+a*Math.cos(o),8])}}}for(let e of sp){if(e.id===`mitroi`){n.add(Df({x:e.x,z:e.z,facing:200,w:16,sign:`DOMENIILE MITROI`,light:`#ffcf8a`,body:`#5a2a35`})),r.push([e.x,e.z,10]);continue}if(e.id===`bus`){let t=new J;t.position.set(e.x,0,e.z),t.rotation.y=Td(110);let i=new q(new Hr(2.8,4.4,11.5),Q(`#e23cff`));i.position.y=2.5,t.add(i);let a=new q(new Hr(2.86,.9,10.6),wd(`#9ff3ff`,1.2));a.position.y=3.7,t.add(a);let o=a.clone();o.position.y=1.9,t.add(o);let s=new q(new Hr(3.4,.2,7),Q(`#1a1b1f`));s.position.set(0,4.8,-1.5),t.add(s);let c=uf(`THE BUS`,1.2,`#ffffff`,.85);c.position.set(0,5.6,2.2),t.add(c),n.add(t),r.push([e.x,e.z,9]);continue}let a=vf({x:e.x,z:e.z,facing:200,w:11,h:6,d:7,kind:`small`,name:`ECLIPSE`,pal:[`#8a5cff`,`#ff4fd8`,`#ffffff`],logo:`ECLIPSE`,seed:5});n.add(a.group),t.add(a.ground),i.push(a),r.push([e.x,e.z,9])}for(let e of cp){let i=null,s=14;if(e.kind===`wheel`)i=wf({x:e.x,z:e.z,facing:20,r:17}),s=12;else if(e.kind===`park`)i=Bf(e.x+12,e.z),s=30;else if(e.kind===`dinner`)n.add(Uf(e.x,e.z)),s=14;else if(e.kind===`tower`)n.add(Vf(e.x,e.z)),s=6;else if(e.kind===`hype`)i=Wf(e.x,e.z),o.push(i.mat),s=30;else if(e.kind===`theatre`){let t=new J;t.add(Lf(e.x-8,e.z,15,`#b46bff`));let r=new q(new ga(16,16,.6,48),Q(`#2a2238`));r.position.set(e.x+18,.3,e.z+6),t.add(r);let i=new q(new go(16,.15,4,64),wd(`#d77bff`,1.4));i.rotation.x=-Math.PI/2,i.position.set(e.x+18,.65,e.z+6),t.add(i),n.add(t),s=26}else if(e.kind===`rink`){let r=zf(e.x,e.z);t.add(r.ground),n.add(r.top),s=14}else if(e.kind===`court`){let n=-.27;e.id===`basket`?t.add(Rf(e.x,e.z,28,15,n,`#c8642e`)):(t.add(Rf(e.x-6,e.z-3,20,10,n,`#2766c9`)),t.add(Rf(e.x+6,e.z+9,20,10,n,`#2766c9`))),s=15}i&&(n.add(i.group),i.update&&a.push(i.update)),r.push([e.x,e.z,s])}let u=Hf(lp.zip);n.add(u.group),a.push(u.update);for(let[e,t]of lp.domes)n.add(Lf(e,t,9,`#e23cff`)),r.push([e,t,10]);let d=od(31);for(let[e,t]of lp.bars)s(e,t)&&(n.add(Df({x:e,z:t,facing:d()*360|0,w:12,sign:`BAR`,light:d()<.5?`#ffb45a`:`#ff6fb5`,signCol:`#ffffff`})),r.push([e,t,9]));for(let e of lp.food)n.add(Of({x:e.x,z:e.z,facing:e.facing,n:e.n})),r.push([e.x,e.z,e.n*4.6]);for(let[e,t,i]of lp.toilets)n.add(kf({x:e,z:t,facing:i,n:10})),r.push([e,t,9]);for(let e of lp.entrances)n.add(Af({x:e.x,z:e.z,facing:e.facing,w:26,text:`BEACH, PLEASE!`,col:`#e23cff`,lanes:10}));n.add(Gf(lp.vip.poly)),r.push([-222,-12,26],[-226,40,20],[-232,-60,22]),n.add(Yf(lp.hospital.x,lp.hospital.z)),r.push([lp.hospital.x,lp.hospital.z,20]);{let e=new J;e.position.set(lp.lidl.x,0,lp.lidl.z),e.rotation.y=Td(290);let t=new q(new Hr(34,6,22),Q(`#e9e6df`));t.position.y=3,e.add(t);let r=new q(new Hr(34.2,1.4,22.2),Q(`#0050aa`));r.position.y=5.4,e.add(r);let i=uf(`LIDL`,2.4,`#ffe600`,.95,900);i.position.set(0,5.4,11.2),e.add(i),n.add(e)}let f=Nf(tp,{per:7,max:3200,seed:4}),p=Nf(up.camping2,{per:9,max:5200,seed:8});n.add(f.mesh,p.mesh);let m=Pf(np,{angle:.35,fill:.86});n.add(m),n.add(Zf(up.busStop.x,up.busStop.z,.62));let h=Xf(up.heliport.x,up.heliport.z);t.add(h.ground),n.add(h.group),a.push(h.update);let g=0,_=0,v=0;{let e=[],t=od(13);for(let n=0;n<rp.length;n++){let i=rp[n],a=rp[(n+1)%rp.length],o=Math.hypot(a[0]-i[0],a[1]-i[1]);for(let n=5;n<o;n+=7+t()*6){let c=i[0]+(a[0]-i[0])*n/o,l=i[1]+(a[1]-i[1])*n/o,u=-(a[1]-i[1])/o,d=(a[0]-i[0])/o;for(let n of[1,-1]){let i=c+u*7*n,a=l+d*7*n;if(s(i,a)&&!r.some(([e,t,n])=>Math.hypot(i-e,a-t)<n+4)&&!lp.entrances.some(e=>Math.hypot(i-e.x,a-e.z)<30)){e.push([i+(t()-.5)*3,a+(t()-.5)*3]);break}}}}for(let[n,i,a,o]of[[-128,-150,26,26],[-70,-150,22,14],[-180,-40,18,10],[100,70,20,12],[210,110,22,16],[-20,60,18,10],[60,90,14,8],[-250,120,18,12]])for(let c=0;c<o;c++){let o=t()*Z,c=a*Math.sqrt(t()),l=n+Math.cos(o)*c,u=i+Math.sin(o)*c;s(l,u)&&!r.some(([e,t,n])=>Math.hypot(l-e,u-t)<n+2)&&e.push([l,u])}for(let t of[`r1`,`r2`,`r3`,`r4`])e.push(ip[t]);r.push(...e.map(([e,t])=>[e,t,2.5]));let i=Qp(r);r.push(...i.map(([e,t])=>[e,t,1.2]));let a=Gp([...e.map(([t,n],r)=>[t,n,r>=e.length-4?`round`:void 0]),...i]);n.add(a),g=e.length+i.length,v+=a.userData.tris;let o=[];for(let e=0;e<9;e++)o.push([-34+e*8.5,103+Math.sin(e)*4],[-40+e*9,191-e%2*6]);for(let e=0;e<6;e++)o.push([-206+e%2*6,-80+e*26]);for(let e=0;e<6;e++)o.push([238+e*7,-82+e%2*8]);for(let e=0;e<12;e++)o.push([-210-e*7.5,142+e*2.6]);let c=o.filter(([e,t])=>s(e,t)),l=Yp(c);n.add(l),_=c.length,v+=l.userData.tris}let y=Mf(ap.map(([e,t])=>[ip[e],ip[t]]),30);n.add(y.top);let b=Zp(r);n.add(b),$f([[ip.n1,ip.n2,ip.n3],[ip.r3,ip.c1,ip.c2]],`#ffd28a`);let x=Qf();n.add(x.group),n.updateMatrixWorld(!0);let S=0;for(let e of Sd.bulbs)S+=e.pts.length/3;{let e=new _i(new uo(1,0),new hr({fog:!1,toneMapped:!1}),S),t=new U,r=new W,i=0;for(let n of Sd.bulbs){let a=fd(n.color,.15,.85);for(let o=0;o<n.pts.length;o+=3)t.set(n.pts[o],n.pts[o+1],n.pts[o+2]),n.obj&&t.applyMatrix4(n.obj.matrixWorld),r.makeScale(n.size,n.size,n.size).setPosition(t),e.setMatrixAt(i,r),e.setColorAt(i,a),i++}n.add(e)}let C=$p(n),w=(e,t)=>e.traverse(e=>{e.frustumCulled=!1;let n=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(let e of n)e.fog=!1,t&&(e.depthTest=!1,e.depthWrite=!1,e.transparent=!0)});w(n,!1),w(t,!0),bd(x.group);let T=0,E=0;return n.traverse(e=>{(e.isMesh||e.isLine)&&(T++,e.isInstancedMesh&&(E+=e.count))}),t.traverse(e=>{e.isMesh&&(T++,e.isInstancedMesh&&(E+=e.count))}),n.userData.stats={drawCalls:T,instances:E,tents:f.count+p.count,cars:m.count,bulbs:S,trees:g,palms:_,merged:C,terrain:{campingFence:l.userData.panels,furniture:b.userData.counts,vegetationTris:v}},{ground:t,top:n,footprints:r,update(e,t,n,r){i.forEach((i,a)=>{let o=a===0?1:a===1?.9:a===2?.85:.6;Cf(i,e+a*3.1,t,n+a*3,o,r)});for(let r of o)r.uniforms.uTime.value=e,r.uniforms.uBeat.value=t,r.uniforms.uScene.value=Math.floor(n/8);for(let t of a)t(e);x.update(e,r,i[0].top,i[0].pal)}}}var tm=Math.PI*2,nm=`'Figtree Variable', Figtree, system-ui, sans-serif`,rm=e=>Math.PI-e*Math.PI/180;function im(e=1){let t=e>>>0||1;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/4294967296}function am(e,t,n){let r=!1;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[i],[c,l]=n[a];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function om(e,t,n){let r=1/0;for(let i=0,a=n.length-1;i<n.length;a=i++){let[o,s]=n[a],[c,l]=n[i],u=c-o,d=l-s,f=u*u+d*d||1,p=Math.max(0,Math.min(1,((e-o)*u+(t-s)*d)/f));r=Math.min(r,Math.hypot(e-o-u*p,t-s-d*p))}return r}var sm=new Map,cm=null,lm=null;function um(e){if(sm.has(e))return sm.get(e);let t,n={fog:!1,vertexColors:!0};switch(e){case`solid`:t=new _o(n);break;case`solid2`:t=new _o({...n,side:2});break;case`glow`:t=new hr(n);break;case`glow2`:t=new hr({...n,side:2});break;case`sign`:t=new hr({...n,map:Tm().tex});break;case`cut`:t=new hr({...n,map:Tm().tex,alphaTest:.45});break;case`coke`:t=new _o({...n,map:Om()});break;case`g`:t=new hr({...n,depthTest:!1,depthWrite:!1});break;case`gsign`:t=new hr({...n,map:Tm().tex,depthTest:!1,depthWrite:!1,alphaTest:.45});break;default:throw Error(`material necunoscut `+e)}return t.name=`bpmore:`+e,sm.set(e,t),t}var dm={g:6,gsign:7},fm={};function pm(e){let t=e.toNonIndexed();return t.computeVertexNormals(),t}function mm(e){if(fm[e])return fm[e];let t;switch(e){case`box`:t=new Hr(1,1,1).toNonIndexed();break;case`cyl`:t=new ga(1,1,1,10).toNonIndexed();break;case`cyl16`:t=new ga(1,1,1,18).toNonIndexed();break;case`cyl3`:t=new ga(1,1,1,5).toNonIndexed();break;case`cone4`:t=pm(new _a(1,1,4,1).rotateY(Math.PI/4));break;case`cone`:t=new _a(1,1,12,1).toNonIndexed();break;case`sph`:t=new ho(1,14,10).toNonIndexed();break;case`hemi`:t=pm(new ho(1,10,5,0,tm,0,Math.PI/2));break;case`plane`:t=new fo(1,1).toNonIndexed();break;case`gplane`:t=new fo(1,1).rotateX(-Math.PI/2).toNonIndexed();break;default:throw Error(e)}return fm[e]=t,t}var hm=new W,gm=new W,_m=new Wt,vm=new An(0,0,0,`YXZ`),ym=new U,bm=new U,xm=new G,Sm=class{constructor(){this.b=new Map,this.F=new W,this.tris=0}frame(e=0,t=0,n=180,r=0){return this.F.makeRotationY(rm(n)).setPosition(e,r,t),this}frameRot(e,t,n,r=0){return this.F.makeRotationY(n).setPosition(e,r,t),this}add(e,t,n,r,i,a,o=0,s=0,c=0,l=1,u=1,d=1,f=null){vm.set(s,o,c,`YXZ`),_m.setFromEuler(vm),gm.compose(ym.set(r,i,a),_m,bm.set(l,u,d)),hm.multiplyMatrices(this.F,gm);let p=t.clone();p.applyMatrix4(hm);let m=p.attributes.position.count;if(p.attributes.uv||p.setAttribute(`uv`,new K(new Float32Array(m*2),2)),p.attributes.normal||p.computeVertexNormals(),f){let e=p.attributes.uv;for(let t=0;t<m;t++)e.setXY(t,f[0]+e.getX(t)*(f[2]-f[0]),f[1]+e.getY(t)*(f[3]-f[1]))}xm.set(n);let h=new Float32Array(m*3);for(let e=0;e<m;e++)h[e*3]=xm.r,h[e*3+1]=xm.g,h[e*3+2]=xm.b;p.setAttribute(`color`,new vr(h,3));for(let e of Object.keys(p.attributes))[`position`,`normal`,`uv`,`color`].includes(e)||p.deleteAttribute(e);return p.morphAttributes={},this.b.has(e)||this.b.set(e,[]),this.b.get(e).push(p),this.tris+=m/3,this}box(e,t,n,r,i,a,o,s=0,c=`solid`,l=0,u=0){return l||u?this.add(c,mm(`box`),e,i,a+n/2,o,s,l,u,t,n,r):this.add(c,mm(`box`),e,i,a+n/2,o,s,0,0,t,n,r)}bar(e,t,n,r=.1,i=`solid`){let a=n[0]-t[0],o=n[1]-t[1],s=n[2]-t[2],c=Math.hypot(a,o,s)||.001,l=Math.atan2(a,s),u=-Math.asin(o/c)+Math.PI/2;return this.add(i,mm(`cyl3`),e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2,l,u,0,r,c,r)}cyl(e,t,n,r,i,a,o=`solid`,s=null,c=`cyl`){if(s!=null&&s!==t){let l=new ga(s,t,1,c===`cyl16`?18:10).toNonIndexed();return this.add(o,l,e,r,i+n/2,a,0,0,0,1,n,1)}return this.add(o,mm(c),e,r,i+n/2,a,0,0,0,t,n,t)}cone(e,t,n,r,i,a,o=`solid`,s=!1,c=0){return this.add(o,mm(s?`cone4`:`cone`),e,r,i+n/2,a,c,0,0,t,n,t)}sphere(e,t,n,r,i,a=`solid`,o=1){return this.add(a,mm(`sph`),e,n,r,i,0,0,0,t,t*o,t)}hemi(e,t,n,r,i,a=`solid`,o=1){return this.add(a,mm(`hemi`),e,n,r,i,0,0,0,t,t*o,t)}plane(e,t,n,r,i,a,o=0,s=`glow`,c=0){return this.add(s,mm(`plane`),e,r,i,a,o,c,0,t,n,1)}sign(e,t,n,r,i,a,o=0,s=`#d9d9d9`,c=`sign`,l=0){return this.add(c,mm(`plane`),s,r,i,a,o,l,0,t,n,1,e.uv)}gquad(e,t,n,r,i,a=0,o=`g`,s=.04){return this.add(o,mm(`gplane`),e,r,s,i,a,0,0,t,1,n)}gpoly(e,t,n=`g`,r=.04){let i=new po(new wa(t.map(([e,t])=>new V(e,-t)))).rotateX(-Math.PI/2).toNonIndexed();return this.add(n,i,e,0,r,0)}tris3(e,t,n=`solid2`){let r=new Or;return r.setAttribute(`position`,new K(t.flat(),3)),r.computeVertexNormals(),this.add(n,r,e,0,0,0)}build(){let e=[];for(let[t,n]of this.b){if(!n.length)continue;let r=n.length===1?n[0]:pu(n,!1);for(let e of n)e!==r&&e.dispose();let i=new q(r,um(t));i.frustumCulled=!1,i.name=`bpmore:`+t,dm[t]&&(i.renderOrder=dm[t]),i.updateMatrix(),e.push(i)}return this.b.clear(),e}},Cm=2048,wm=2048;function Tm(){if(cm)return cm;let e=document.createElement(`canvas`);e.width=Cm,e.height=wm;let t=e.getContext(`2d`),n=new Ri(e);return n.colorSpace=Ie,n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=d,cm={cv:e,ctx:t,tex:n,x:0,y:0,rowH:0,items:[],keys:new Map},typeof document<`u`&&document.fonts&&document.fonts.load&&Promise.all([document.fonts.load(`800 40px ${nm}`),document.fonts.load(`600 40px ${nm}`)]).then(()=>{t.clearRect(0,0,Cm,wm);for(let e of cm.items)e.draw();n.needsUpdate=!0}).catch(()=>{}),cm}function Em(e,t,n,r,i){let a=r;for(e.font=`${n} ${a}px ${nm}`;a>8&&e.measureText(t).width>i;)a-=2,e.font=`${n} ${a}px ${nm}`;return a}function Dm(e,t={}){let n=Tm(),r=e+`|`+JSON.stringify(t);if(n.keys.has(r))return n.keys.get(r);let i=t.w||256,a=t.h||64;if(n.x+i>Cm&&(n.x=0,n.y+=n.rowH,n.rowH=0),n.y+a>wm)return console.warn(`bpmore: atlasul e plin`),n.items[0].cell;let o=n.x,s=n.y;n.x+=i,n.rowH=Math.max(n.rowH,a);let c={uv:[(o+1)/Cm,1-(s+a-1)/wm,(o+i-1)/Cm,1-(s+1)/wm],aspect:i/a},l=()=>{let r=n.ctx;r.save(),r.beginPath(),r.rect(o,s,i,a),r.clip(),r.clearRect(o,s,i,a),t.clear||(r.fillStyle=t.bg||`#111114`,r.fillRect(o,s,i,a)),t.frame&&(r.strokeStyle=t.frame,r.lineWidth=Math.max(2,a*.06),r.strokeRect(o+3,s+3,i-6,a-6));let c=o+i/2,l=i*.9;if(t.badge!=null){let e=a*.36,n=o+a*.5,u=s+a/2;r.fillStyle=t.badgeBg||`#d21fd8`,r.beginPath(),r.arc(n,u,e,0,tm),r.fill(),r.fillStyle=t.badgeFg||`#ffffff`,r.textAlign=`center`,r.textBaseline=`middle`,Em(r,String(t.badge),800,a*.42,e*1.7),r.fillText(String(t.badge),n,u+1),c=o+a+(i-a)/2,l=(i-a)*.92}r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=t.fg||`#ffffff`;let u=t.sub?.5:.62;Em(r,e,t.weight||800,a*u,l);let d=t.sub?s+a*.38:s+a/2+2;t.stroke&&(r.lineWidth=a*.08,r.strokeStyle=t.stroke,r.strokeText(e,c,d)),r.fillText(e,c,d),t.sub&&(r.fillStyle=t.subFg||t.fg||`#ffffff`,Em(r,t.sub,600,a*.26,l),r.fillText(t.sub,c,s+a*.76)),r.restore()};return l(),n.items.push({draw:l,cell:c}),n.keys.set(r,c),n.tex.needsUpdate=!0,c}function Om(){if(lm)return lm;let e=document.createElement(`canvas`);e.width=1024,e.height=512;let t=e.getContext(`2d`),n=()=>{t.fillStyle=`#c8102e`,t.fillRect(0,0,1024,512),t.fillStyle=`#f4f1ec`;let e=im(7);for(let n=0;n<9;n++)for(let r=0;r<26;r++){let i=(r+n%2*.5)*(1024/26),a=30+n*56;a>200&&a<320||(t.beginPath(),t.arc(i,a,9+e()*4,0,tm),t.fill())}t.fillStyle=`#ffffff`,t.textAlign=`center`,t.textBaseline=`middle`,t.font=`italic 800 92px ${nm}`;for(let e of[256,768])t.fillText(`Coca-Cola`,e,262)};return n(),lm=new Ri(e),lm.colorSpace=Ie,lm.anisotropy=4,document.fonts&&document.fonts.load&&document.fonts.load(`800 40px ${nm}`).then(()=>{n(),lm.needsUpdate=!0}).catch(()=>{}),lm}function km(e){return e.traverse(e=>{e.userData.animated=!0,e.frustumCulled=!1}),e}var Am=[[313,-107],[357,-89],[348,-68],[304,-86],[284,-37],[326,-20],[315,9],[272,-6],[172,227],[165,241],[214,259],[201,290],[-355,162],[-281,-2],[-172,-247],[-159,-278],[-154,-291],[35,-225],[23,-194],[257,-112],[275,-155],[302,-145],[324,-136]],jm=[[-160,-274],[208,274]],Mm=[[[23,-152],[35,-140],[58,-132],[118,-113]],[[58,-132],[103,-131],[107,-127],[118,-113]],[[107,-127],[181,-100]],[[199,-63],[249,-88]],[[268,-25],[230,-37],[208,-45]],[[239,9],[238,5],[235,-15],[230,-37]],[[156,192],[161,168],[180,107],[194,64]],[[32,-58],[4,-86],[-77,-171]],[[-50,64],[-11,-44],[-6,-54]],[[28,-47],[21,-53],[10,-56],[0,-57]],[[4,-86],[-105,-127]],[[62,-143],[32,-153],[23,-152],[-51,-178]],[[180,107],[132,89],[-2,41]],[[72,-172],[71,-169],[62,-143],[58,-132]],[[50,-40],[160,-31]],[[58,-82],[172,-66]],[[176,-62],[214,-18],[216,30],[192,72]],[[-120,-200],[-60,-170],[-20,-160]],[[-90,-104],[-20,-96]]],Nm=`.AMERICAN ICE CREAM.EAT HERE DONUTS.FAMOUS WAFFLES.PIZZA VIBE.NIKOS GREEK TAVERNA.BURGR FACTORY.AUGUST RUMENIT.SPLENDID CHICKEN.CARTOFISSERIE.LA MICI.TREEVI & BAO HOUSE.THE FOOD STORY.SEA YOU NOODLES.DOMINOS.TRENTA PIZZA.SHAORMERIA BANEASA.PIZZA MAFIA.BURGERINI.DABO.KFC.TACO BELL.CANNOLERIA.MACARONI.REINA.BULEVARD DONER.TEXAS BBQ.MEAT INC.PANADRINO.VAFE OBRAZNICE.PURE VIBE.POKKA CHURROS.BUZZ OVER.RUBY.KRANZ.LOTTO.DOOZ.VITIUM BURGERS.BOUTIQUE SWEET.LA BALCI.GALACTIC POPCORN.JAPANOS.GOLD BAKLAVA.SOMBRERO.IKARIA.LE JAMBON.TRANSALPINA.KRUST.PLESCAVITA.5 TO GO.PICK UP COFFEE.TANZ.KAF.DAIANA DINES STORE.BOOK ZONE + COFFEE.DOMENIILE OSTROV.ALTOS BAR`.split(`.`),Pm=`.PORC.BOGAS.NEOVISTA.MADE BY SOCIETY.NORIEL.YOUNG RICH WHITE.ICE CONCEPT.EAU DUBAI.FLASH ART.SECRET FASHION SOCIETY.NIBIRU MERCH STORE.MODISH.LAINER.FDA.PARTY SHOP.URBAN BRANDS.MAWS SHOP.WAVES.GIRL CODE.HAMZA.KAMALION.DAHLIA.ART AREA.SOUTHSIDE.BARNER.GRIM`.split(`.`),Fm={1:[-35,-147],2:[-27,-146],3:[-19,-146],4:[45,-165],5:[57,-161],6:[72,-156],7:[102,-146],8:[114,-142],9:[129,-136],10:[144,-132],11:[162,-126],12:[177,-120],13:[192,-115],14:[40,-124],15:[83,-115],16:[100,-106],17:[32,-86],18:[112,-71],19:[122,-70],20:[130,-59],21:[149,-56],22:[178,-57],23:[184,-49],24:[195,-43],25:[192,-32],26:[202,-26],27:[205,-3],28:[210,4],29:[189,6],30:[198,7],31:[214,13],32:[193,30],33:[191,37],34:[201,28],35:[206,41],36:[193,54],37:[174,51],38:[163,52],39:[162,61],40:[-42,-192],41:[61,-46],42:[62,-38],43:[71,-40],44:[110,-26],45:[119,-22],46:[126,-20],47:[133,-15],48:[-150,-196],49:[98,-74],50:[187,14],51:[146,-44],52:[8,-134],53:[162,-57],54:[76,-103],55:[77,-48],56:[95,-65]},Im=[[49,[49,-48]],[49,[170,-57]]],Lm={1:[53,-118],2:[12,-90],3:[170,-46],4:[202,61],5:[248,86],6:[60,-55],7:[68,-53],8:[83,-49],9:[88,-48],10:[94,-46],11:[100,-44],12:[104,-35],13:[111,-40],14:[112,-33],15:[119,-37],16:[125,-35],17:[125,-29],18:[141,-24],19:[148,-23],20:[155,-42],21:[133,-48],22:[126,-50],23:[119,-52],24:[114,-58],25:[107,-57],26:[101,-53]},Rm={DOMINOS:[`#0b6a9e`,`#ffffff`],KFC:[`#b5121b`,`#ffffff`],"TACO BELL":[`#5d2a86`,`#ffffff`],LOTTO:[`#f2c400`,`#1a1a1a`],"5 TO GO":[`#ffd200`,`#111111`],"PIZZA MAFIA":[`#121212`,`#e8c35a`],"LA MICI":[`#7d2a1c`,`#ffe2b0`],"AMERICAN ICE CREAM":[`#f7a8c8`,`#3a1030`],"EAT HERE DONUTS":[`#ff7eb6`,`#2a0b1c`],"POKKA CHURROS":[`#f39c12`,`#1c1200`],"GALACTIC POPCORN":[`#3b1d6e`,`#ffe866`],"PICK UP COFFEE":[`#2f1d14`,`#f2d1a8`],"DOMENIILE OSTROV":[`#5a1e2e`,`#f6e2c2`],"ALTOS BAR":[`#0e3b43`,`#ffd27a`],"NIBIRU MERCH STORE":[`#d63b7a`,`#ffffff`],PORC:[`#e85a9b`,`#ffffff`],"BOOK ZONE + COFFEE":[`#284b63`,`#ffffff`]},zm=[[`A`,`LIDL`,-52,-94,`#0050aa`,`#ffe600`],[`D`,`BT`,-102,-112,`#123f8c`,`#ffffff`],[`E`,`EMAG`,-73,-153,`#0a5fb4`,`#ffffff`],[`E`,`EMAG`,-3,-66,`#0a5fb4`,`#ffffff`],[`F`,`ESSENCE`,-104,-152,`#f2b6cf`,`#2b2b2b`],[`G`,`GLO HILO · JOIN THE CIRCLE`,-45,64,`#2a1f3d`,`#ff8a1f`],[`H`,`SPRITE`,-73,-140,`#00843d`,`#ffe03a`],[`I`,`BUMP APP`,-52,-136,`#a020c0`,`#ffffff`],[`J`,`HENKEL`,-45,-120,`#d6001c`,`#ffffff`],[`K`,`TAKIS`,-73,-120,`#4b1f78`,`#ffd400`],[`L`,`ASAP ROMANIA`,-60,-108,`#141414`,`#ffffff`],[`M`,`BUMBU`,-38,-108,`#1a1612`,`#d9b36c`],[`N`,`OPPO`,-24,-103,`#0b8a4f`,`#ffffff`],[`O`,`VELO`,-31,-134,`#0094d4`,`#ffffff`],[`P`,`HEAD & SHOULDERS + OLD SPICE`,-17,-122,`#0a4aa0`,`#ffffff`],[`Q`,`JAGERMEISTER`,12,-28,`#0f3b2c`,`#f39a1d`],[`R`,`TUBORG`,-2,-30,`#00843d`,`#ffffff`],[`S`,`HAMA`,9,-14,`#c4161c`,`#ffffff`],[`T`,`RED BULL`,-52,-157,`#0b1f4f`,`#e3173e`],[`T`,`RED BULL`,-3,11,`#0b1f4f`,`#e3173e`],[`T`,`RED BULL`,232,66,`#0b1f4f`,`#e3173e`],[`U`,`KENT`,112,38,`#0b4ea2`,`#ffffff`],[`V`,`PROMOTORS`,178,-35,`#6c2bd9`,`#ffffff`],[`W`,`TACO BELL`,252,41,`#5d2a86`,`#ffffff`]],Bm=[[`K`,`INTERNET CAFE: ARYO GAMING`,197,18,`#101828`,`#39ff88`],[`L`,`SOUNDWAVES TATTOO`,212,34,`#1b1b1b`,`#ff4fa3`],[`M`,`AFRO BRAIDS by NAZRA`,133,-26,`#8a3b12`,`#ffd9a8`],[`♥`,`SEX SHOP by LOVE BEACH`,172,63,`#e0207a`,`#ffffff`]],Vm={topup:[[-92,-252,4],[205,-93,4],[-6,22,2],[192,140,4],[252,20,1]],info:[[256,26]],sgr:[[296,-2],[308,2]],atm:[[-66,-198],[182,166]],mai:[[-110,-224],[176,204]],medical:[[178,182],[262,-76]],caravan:[[198,132]],lockers:[[-156,-254,25],[182,262,110]],water:[[-150,-214],[-60,-176],[40,-96],[150,-82],[222,-24],[60,70],[-120,20],[160,120]],charging:[[-120,-228],[20,-150],[120,-88],[214,52],[-30,40]],checkin:{x:-270,z:-334,n:5,facing:115}},$={arch:{x:-81,z:-222,facing:289},starFlyer:{x:-52,z:-210},pendulum:{x:-62,z:-244,facing:200},coke:{x:-140,z:-132},lattice:{x:-188,z:-252},feathers:{x:-112,z:-100},globe:{x:-112,z:-234},letters:{x:-140,z:-236,facing:300},controlNW:[[-128,-262,115],[-110,-248,115]],controlSE:[[176,252,290],[160,236,300]],fastLane:[[-142,-268,115],[190,262,290]],domeSE:{x:140,z:214,r:6.5},foh:{x:-147,z:6,facing:200},backstage:{x:-196,z:148,facing:20},uvip:{x:-38,z:106,facing:110},vip:{x:64,z:133,facing:290},arenaSand:[[-36,54],[83,84],[64,160],[-55,130]],arenaSwirl:{x:12,z:102},essencePlaza:{x:248,z:-30,r:34}},Hm=[[-118,-200],[-102,-107],[-130,12],[-40,-246],[60,-176],[180,-132],[38,-49],[130,-58],[226,-56],[56,40],[22,134],[82,226],[236,160],[258,44],[100,120]],Um=[[`BEACH, PLEASE! STAGE`,-172,77],[`ESSENCE STAGE`,288,-57],[`NIBIRU ARENA`,0,163],[`THE FOOL`,139,82],[`FOOD COURT`,120,-45],[`AMUSEMENT PARK`,-20,-205],[`HYPE PLAY`,120,158],[`FERRIS WHEEL`,-89,-131],[`SPACE THEATRE`,143,15],[`LIDL TOWER`,-3,-5],[`VIP ZONE`,-210,-48],[`ENTRANCE`,-150,-262],[`ENTRANCE`,200,262]],Wm=[[-20,-168,110],[5,-160,110],[30,-150,110],[80,-134,108],[150,-110,110],[175,-100,110],[188,-78,140],[222,-40,160],[232,0,175],[224,40,195],[205,92,200],[186,120,200],[70,-40,95],[100,-42,95],[130,-38,95],[-8,-44,200],[-18,-10,200],[-28,30,200]],Gm=[[150,-84,8],[40,-148,6],[182,30,6],[-20,-178,6],[86,-30,6],[212,-60,5],[150,40,6],[-8,-150,5]],Km=[[-89,-131,12],[-140,-132,10],[-3,-5,6],[12,-110,16],[41,-99,14],[143,15,20],[288,-57,22],[139,82,14],[99,-58,7],[16,-172,8],[-65,-79,8],[-160,-123,12],[60,11,10],[94,21,10],[-192,-143,22],[-169,-155,8],[-52,-210,7],[-62,-244,8],[-81,-222,6],[306,-16,20],[-112,-100,5]],qm=`#e2e2e2`,Jm=[[`#2b2b31`,`#ffffff`],[`#4a2160`,`#ffffff`],[`#8a1f5c`,`#ffffff`],[`#1d3557`,`#ffffff`],[`#c9a227`,`#1a1a1a`],[`#c4404f`,`#ffffff`],[`#23867a`,`#ffffff`],[`#d9693f`,`#ffffff`],[`#6a4c93`,`#ffffff`],[`#141416`,`#f5d76e`],[`#e8e2d4`,`#1a1a1a`],[`#264653`,`#ffffff`]],Ym=[`#e9e4da`,`#1b1b1b`,`#d6336c`,`#4dabf7`,`#ffd43b`,`#69db7c`,`#845ef7`,`#ff922b`];function Xm(e,t){let n=e,r=t,i=1/0;for(let a of Mm)for(let o=1;o<a.length;o++){let[s,c]=a[o-1],[l,u]=a[o],d=l-s,f=u-c,p=d*d+f*f||1,m=Math.max(0,Math.min(1,((e-s)*d+(t-c)*f)/p)),h=s+d*m,g=c+f*m,_=Math.hypot(e-h,t-g);_<i&&(i=_,n=h,r=g)}return[n,r,i]}var Zm=(e,t,n,r)=>(Math.atan2(n-e,-(r-t))*180/Math.PI+360)%360;function Qm(e,t,n=180){let[r,i,a]=Xm(e,t);return a<.5?n:Zm(e,t,r,i)}var $m=[];function eh(e,t,n,r=4){for(let i=0;i<24;i++){let i=!1;for(let[r,a,o]of[...Km,...$m]){let s=e-r,c=t-a,l=Math.hypot(s,c),u=o+n;if(l<u){let n=l<.001?1:(u-l)/l;e+=(l<.001?.7:s)*n*.6,t+=(l<.001?.3:c)*n*.6,i=!0}}if(!am(e,t,Am)||om(e,t,Am)<r+n){let n=40-e,r=-20-t,a=Math.hypot(n,r)||1;e+=n/a*2,t+=r/a*2,i=!0}if(!i)break}return[e,t]}function th(e,t,n,r,i){return Dm(e,{bg:n,fg:r,badge:t,badgeBg:i?`#0b0b0b`:`#d21fd8`,badgeFg:`#ffffff`,frame:i?`#ffffff`:null})}function nh(e,t,n,r,i,a,o,s){let[c,l]=Rm[a]||Jm[i*7%Jm.length],u=th(a,i,c,l,!1);e.frame(t,n,r);let d=o?3.4:4.4;e.box(`#26272b`,d+.1,.25,2.7,0,0,0),e.box(c,d,2.55,2.6,0,.25,0),e.box(`#1b1b1e`,d+.25,.16,2.85,0,2.8,0),e.plane(`#f0c98a`,d*.7,1.05,0,1.78,1.312,0,`glow`),e.box(`#c9a46a`,d*.82,.1,.5,0,1.1,1.52),e.box(c,d*.82,1.1,.06,0,0,1.75),e.box(l===`#ffffff`?`#e8e2d6`:l,d+.3,.06,1.3,0,2.6,1.92,0,`solid`,.3),e.box(`#141416`,d,.92,.14,0,2.88,1.1800000000000002),e.sign(u,d-.08,(d-.08)/4,0,3.34,1.26,0,qm),e.sign(u,d-.3,(d-.3)/4,0,3,-.1,0,qm,`sign`,-Math.PI/2),e.box(`#1c1c1f`,.75,1.05,.1,d/2-.2,0,3,.2,`solid`,-.12),e.plane(`#ece6d6`,.6,.8,d/2-.2,.62,3.05,.2,`glow`,-.12),e.box(`#e6e6e8`,.7,1.9,.7,-d/2+.2,0,1.85),e.plane(`#bfe0ff`,.55,1.55,-d/2+.2,1.05,2.21,0,`glow`);for(let t of[-1.3,1.4]){let n=4.3+s()*.8;e.cyl(`#2b2b2e`,.05,1.05,t,0,n),e.cyl(`#d8d2c4`,.38,.05,t,1.05,n,`solid`,null,`cyl16`)}if(o||i%3==0){let t=d/2+1.6,n=3.9000000000000004;e.cyl(`#d9d9d9`,.04,2.3,t,0,n),e.cone(o?c:`#f1ede4`,1.5,.55,t,2.1,n);for(let r=0;r<3;r++){let i=r/3*tm+.4;e.cyl(`#3a3a3d`,.2,.7,t+Math.cos(i)*1.1,0,n+Math.sin(i)*1.1,`solid`,null,`cyl16`)}}}function rh(e,t,n,r,i,a,o){let s=i===11?`#d63b7a`:Jm[(i*5+3)%Jm.length][0],c=th(a,i,`#0d0d0f`,`#ffffff`,!0);e.frame(t,n,r);let l=3.6,u=2.35;for(let t of[-1,1])for(let n of[-1,1])e.box(`#c9ccd1`,.07,u,.07,t*l/2,0,n*l/2);e.box(`#f1ede6`,3.68,.3,3.68,0,2.0500000000000003,0),e.cone(`#f4f1ea`,l/Math.SQRT2+.05,1.1,0,u,0,`solid`,!0),e.box(s,l,2.1,.06,0,.05,-1.75),e.box(s,.06,2.1,l*.6,-1.75,.05,-3.6*.2),e.box(`#9aa0a6`,2.8,.04,.04,0,1.7,-.7);for(let t=0;t<8;t++)e.box(Ym[(t+i)%Ym.length],.28,.85,.45,-1.2+t*.34,.82,-.7,(o()-.5)*.3);e.box(`#1d1d20`,1.4,.85,.6,.6,0,.9),e.cyl(`#e9e1d4`,.17,1.15,-1.2,.05,1.1),e.sphere(`#e9e1d4`,.13,-1.2,1.38,1.1),e.cyl(`#3b3b3e`,.28,.05,-1.2,0,1.1,`solid`,null,`cyl16`),e.box(`#0d0d0f`,3.7,.78,.08,0,2.37,1.86),e.sign(c,l,l/4,0,2.7600000000000002,1.9100000000000001,0,qm)}function ih(e,t,n,r,i,a,o,s){let c=Dm(a,{bg:o,fg:s,badge:i,badgeBg:`#0b0b0b`,badgeFg:`#ffffff`,w:384,h:72});e.frame(t,n,r);let l=3.6;e.box(`#2a2a2e`,6.4,.22,6.4,0,0,0),e.box(o,6,3.4,.22,0,.22,-3);for(let t of[-1,1])e.box(o,.22,3.4,3,t*6/2,.22,-1.5);for(let t of[-1,1])e.box(`#d4d7db`,.14,l,.14,t*6/2,.22,3);e.box(o,6.2,.22,6.2,0,l,0),e.box(`#111114`,6.2,1,.18,0,3.7,3.05),e.sign(c,6,1.125,0,4.2,3.15,0,qm),e.sign(c,5.6,1.05,0,3.84,0,0,qm,`sign`,-Math.PI/2),e.sign(c,4.6,331.2/384,0,2.1,-2.87,0,`#bdbdbd`),e.box(s,2.8,1.05,.7,0,.22,1.3),e.box(`#1a1a1c`,3,.08,.85,0,1.27,1.3);for(let t of[-1,1]){let n=t*4.1,r=3.8;e.cyl(`#cfd2d6`,.035,4.4,n,0,r),e.add(`solid2`,new fo(.85,3.3).toNonIndexed(),t>0?o:s,n+.43,2.75,r,.6*t)}for(let t=0;t<3;t++)e.sphere(t%2?s:o,.45,-1.8+t*1.8,.3,5.6,`solid`,.6)}function ah(e,t,n,r,i,a,o,s=`#7be3a0`,c=1.7){let l=Dm(i,{bg:a,fg:o,w:256,h:64});e.frame(t,n,r),e.box(a,c,2.3,1.2,0,0,0),e.box(`#1a1a1c`,c+.15,.12,1.35,0,2.3,0),e.plane(s,c*.55,.55,0,1.35,.61,0,`glow`),e.box(`#2a2a2e`,c*.6,.1,.3,0,.95,.72),e.sign(l,c,c/4,0,2.05,.605,0,qm),e.sign(l,c,c/4,0,2.43,0,0,qm,`sign`,-Math.PI/2)}function oh(e,t){e.frame(t.x,t.z,t.facing);let n=10.5,r=null;for(let t=0;t<=22;t++){let i=t/22*Math.PI,a=[Math.cos(i)*n,Math.sin(i)*n];if(r){let t=(a[0]+r[0])/2,n=(a[1]+r[1])/2,i=Math.hypot(a[0]-r[0],a[1]-r[1])+.15,o=Math.atan2(a[1]-r[1],a[0]-r[0]);e.add(`solid`,ch(),`#262833`,t,n,0,0,0,o,i,2.4,2.8),e.add(`glow`,ch(),`#5d6cff`,t*1.1161904761904762,n*1.1161904761904762,0,0,0,o,i,.14,2.9),e.add(`glow`,ch(),`#c23ee8`,t*.8838095238095238,n*.8838095238095238,0,0,0,o,i,.14,2.9)}r=a}for(let t of[-1,1])e.box(`#1d1f27`,3.2,1.2,3.4,t*n,0,0);for(let t=1;t<6;t++){let n=t/6*Math.PI;e.cone(`#3a3d4a`,.9,1.4,Math.cos(n)*11.7,Math.sin(n)*11.7,0,`solid`,!0)}let i=Dm(`NIBIRU`,{bg:`#101118`,fg:`#ffffff`,sub:`FESTIVAL CITY`,w:512,h:192,frame:`#3a3d55`});e.box(`#101118`,11.5,4.4,.7,0,8.1,0),e.sign(i,11.2,11.2*192/512,0,10.3,.36,0,`#f0f0f0`),e.sign(i,11.2,11.2*192/512,0,10.3,-.36,Math.PI,`#f0f0f0`);let a=14.1,o=1.5;e.box(`#2a2a30`,2.6,1,2.6,a,0,.3),e.cyl(`#e9e9ee`,o,2.6*o,a,1,.3);for(let t of[-.45,.45])e.cyl(`#e2e2e8`,.42*o,1,a+t*o,.05,.3);e.sphere(`#f2f2f5`,1.15*o,a,6.4,.3),e.sphere(`#3b2a6e`,.8*o,a,6.4,1.125,`glow`,.7),e.box(`#c9c9d0`,1.6*o,2*o,.8*o,a,2,.3-1.1*o),e.bar(`#e9e9ee`,[a-1.1*o,4.300000000000001,.3],[a-2.4*o,6.699999999999999,.6],.32*o),e.bar(`#e9e9ee`,[15.75,4.300000000000001,.3],[16.5,2.35,.6],.32*o)}var sh=null;function ch(){return sh||=new Hr(1,1,1).toNonIndexed()}function lh(e,t,n){e.frameRot(t.x,t.z,0);let r=.9;e.cyl(`#2b2d33`,3.4,.8,0,0,0,`solid`,null,`cyl16`);for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.box(`#38d45a`,.12,30,.12,t*r,.8,n*r,0,`glow`);for(let t=2;t<30;t+=2.6)e.box(`#2e7a43`,1.9000000000000001,.1,1.9000000000000001,0,t,0);e.box(`#1f2a22`,r*1.9,30,r*1.9,0,.8,0),e.cone(`#38d45a`,1,4.5,0,30.8,0,`glow`,!0),e.box(`#2b2d33`,5,.4,5,0,.8,0);let i=new Sm,a=6.5;i.cyl(`#2e7a43`,1.6,1.3,0,-.6,0,`solid`,null,`cyl16`);for(let e=0;e<8;e++){let t=e/8*tm,n=Math.cos(t)*a,r=Math.sin(t)*a;i.bar(`#38d45a`,[0,0,0],[n,1.4,r],.16,`glow`);for(let e of[-.22,.22]){let n=t+e,r=Math.cos(n)*a,o=Math.sin(n)*a,s=[Math.cos(n)*9.9,-4.6,Math.sin(n)*9.9];i.bar(`#b8bcc2`,[r,1.4,o],s,.03),i.box(`#e8e3d8`,.55,.5,.55,s[0],s[1]-.5,s[2],-n)}}let o=new J;o.position.set(t.x,23,t.z);for(let e of i.build())o.add(e);return n.add(km(o)),o.updateMatrix(),o.children.forEach(e=>e.updateMatrix()),o}function uh(e,t,n){e.frame(t.x,t.z,t.facing);for(let t of[-4.2,4.2])e.bar(`#d8357a`,[-6,0,t],[0,15,t*.9],.28,`glow`),e.bar(`#d8357a`,[6,0,t],[0,15,t*.9],.28,`glow`),e.bar(`#2a2a30`,[-4,5,t*.97],[4,5,t*.97],.18);e.bar(`#2b2d33`,[0,15,-3.9],[0,15,3.9],.35),e.box(`#25262b`,14,.6,10,0,0,0),e.box(`#3a3d45`,4,1.4,1.6,0,0,3.4);let r=new J;r.position.set(t.x,15,t.z),r.rotation.y=rm(t.facing);let i=new Sm;i.bar(`#2b2d33`,[0,.5,0],[0,-10,0],.5),i.bar(`#3ad06a`,[0,0,.55],[0,-10,.55],.08,`glow`),i.cyl(`#2b2d33`,.8,1.2,0,-.6,0);for(let e of i.build())r.add(e);let a=new J;a.position.y=-10.5;let o=new Sm;o.cyl(`#e9e2d8`,3.4,.7,0,-.35,0,`solid`,null,`cyl16`),o.cyl(`#ff4f8b`,3.45,.12,0,.3,0,`glow`,null,`cyl16`);for(let e=0;e<16;e++){let t=e/16*tm;o.box(`#2b2b30`,.6,.9,.6,Math.cos(t)*2.9,.35,Math.sin(t)*2.9,-t)}for(let e of o.build())a.add(e);return r.add(a),n.add(km(r)),r.updateMatrix(),a.updateMatrix(),r.traverse(e=>e.updateMatrix()),{pivot:r,disc:a}}function dh(e,t){e.frameRot(t.x,t.z,.4),e.cyl(`#b51a2b`,3.2,1.4,0,0,0,`solid`,null,`cyl16`),e.add(`coke`,new ho(1,28,18).toNonIndexed(),`#ffffff`,0,7.9,0,0,0,0,7,7,7),e.cyl(`#f2efea`,9.6,1.05,0,0,0,`solid`,9.6,`cyl16`),e.cyl(`#c8102e`,9.9,.1,0,1.05,0,`solid`,null,`cyl16`),e.cyl(`#ffcf8a`,9.62,.12,0,.82,0,`glow`,null,`cyl16`);for(let t=0;t<18;t++){let n=t/18*tm;e.cyl(`#2a2a2e`,.22,.75,Math.cos(n)*10.8,0,Math.sin(n)*10.8,`solid`,null,`cyl16`)}}function fh(e,t){e.frameRot(t.x,t.z,.35);let n=e=>2.2-e/32*1.6;for(let t=0;t<8;t++){let r=t/8*32,i=(t+1)/8*32,a=n(r),o=n(i),s=t%2?`#eeeeee`:`#c8202a`,c=[[-a,-a],[a,-a],[a,a],[-a,a]],l=[[-o,-o],[o,-o],[o,o],[-o,o]];for(let t=0;t<4;t++){let n=(t+1)%4;e.bar(s,[c[t][0],r,c[t][1]],[l[t][0],i,l[t][1]],.12),e.bar(s,[c[t][0],r,c[t][1]],[l[n][0],i,l[n][1]],.05),e.bar(s,[c[n][0],r,c[n][1]],[l[t][0],i,l[t][1]],.05),e.bar(s,[l[t][0],i,l[t][1]],[l[n][0],i,l[n][1]],.06)}}e.box(`#d8d8d8`,2.2,.15,2.2,0,24,0),e.cyl(`#cccccc`,.06,4,0,32,0),e.sphere(`#ff3030`,.28,0,36.1,0,`glow`),e.box(`#6d7177`,5.6,.3,5.6,0,0,0)}function ph(e,t){e.frameRot(t.x,t.z,.9),e.cyl(`#e9e3d8`,1.6,.7,0,0,0,`solid`,null,`cyl16`);let n=[`#e63946`,`#f77f00`,`#fcbf49`,`#2a9d8f`,`#3a86ff`,`#8338ec`,`#ff006e`];for(let t=0;t<13;t++){let r=(t/12-.5)*2.1,i=6.5+Math.cos(r)*1.5,a=new fo(1.1,i,1,4),o=a.attributes.position;for(let e=0;e<o.count;e++){let t=o.getY(e)/i+.5;o.setX(e,o.getX(e)*Math.sin(Math.PI*Math.min(1,t*1.15))*1.1)}e.add(`solid2`,a.toNonIndexed(),n[t%n.length],Math.sin(r)*(i/2+.4),.7+Math.cos(r)*(i/2+.4),0,t%2*.15,0,-r)}}function mh(e,t){e.frameRot(t.x,t.z,0),e.cyl(`#d8d2c8`,5.2,.6,0,0,0,`solid`,null,`cyl16`),e.cyl(`#4f93b8`,4.8,.06,0,.55,0,`solid`,null,`cyl16`),e.cyl(`#bdb6aa`,.7,1.2,0,.6,0),e.sphere(`#d9336f`,2.7,0,4.4,0),e.add(`solid`,new go(2.75,.1,6,40).rotateX(Math.PI/2).toNonIndexed(),`#f3c6d8`,0,4.4,0)}function hh(e,t){let n=Dm(`NIBIRU`,{clear:!0,fg:`#f0498f`,stroke:`#ffffff`,w:512,h:128});e.frame(t.x,t.z,t.facing),e.box(`#1c1d22`,15.5,.6,1.6,0,0,0),e.sign(n,15,3.75,0,2.45,.12,0,`#f2f2f2`,`cut`),e.sign(n,15,3.75,0,2.45,-.12,Math.PI,`#f2f2f2`,`cut`)}function gh(e,t,n,r,i){let a=Dm(i,{bg:`#e0469a`,fg:`#ffffff`,w:256,h:64});e.frame(t,n,r);for(let t of[-1,1])for(let n of[-1,0,1])e.box(`#d9dce0`,.12,3,.12,t*10/2,0,n*14/2);let o=Math.atan2(1.5999999999999996,5),s=Math.hypot(5,1.5999999999999996)+.2;for(let t of[-1,1])e.add(`solid`,ch(),`#e0469a`,t*10/4,3.8,0,0,0,-t*o,s,.08,14.4);for(let t of[-1,1])e.tris3(`#f07ab8`,[[-5,3,t*14/2],[5,3,t*14/2],[0,4.6,t*14/2]]);e.box(`#ffffff`,10.1,.35,14.1,0,2.65,0,0,`solid2`);for(let t=0;t<=5;t++)e.box(`#9aa0a6`,.06,1,12,-4+t*8/5,0,0);for(let t=0;t<5;t++)e.box(`#3a3d45`,.6,1.2,.5,-3.2+t*8/5,0,0);e.sign(a,4.2,1.05,0,3.55,7.06,0,qm),e.sign(a,4.2,1.05,0,3.55,-7.06,Math.PI,qm)}function _h(e,t,n,r){let i=Dm(`FAST LANE`,{clear:!0,fg:`#3dff57`,w:256,h:64});e.frame(t,n,r);for(let t of[-2.4,0,2.4])e.gquad(`#1fa83a`,.35,16,t,0,0);e.sign(i,6,1.5,0,.06,6.5,0,`#cfcfcf`,`gsign`,-Math.PI/2)}function vh(e,t){e.frame(t.x,t.z,t.facing),e.box(`#18181b`,10,1.3,8,0,0,0);for(let t of[-1,1])for(let n of[-1,1])e.box(`#3a3c42`,.2,6.2,.2,t*4.9,1.3,n*3.9);e.box(`#101012`,11,.3,9,0,7.5,0),e.box(`#1a1a1d`,10,1.4,.06,0,6.1,4),e.box(`#26262a`,6.5,1,1.1,0,1.3,1.6),e.plane(`#5a74c8`,1.2,.5,-1.8,2.6,2.1,0,`glow`,-.4),e.plane(`#5a74c8`,1.2,.5,1.8,2.6,2.1,0,`glow`,-.4);let n=Dm(`FOH`,{bg:`#101012`,fg:`#3dff57`,w:256,h:64});e.sign(n,2.4,.6,0,6.8,4.04,0,qm);for(let[t,n]of[[[-6,-5],[6,-5]],[[6,-5],[6,5]],[[6,5],[-6,5]],[[-6,5],[-6,-5]]]){let r=Math.hypot(n[0]-t[0],n[1]-t[1]);e.box(`#8f969c`,r,1.1,.05,(t[0]+n[0])/2,0,(t[1]+n[1])/2,Math.atan2(n[1]-t[1],n[0]-t[0])*-1)}}function yh(e,t,n,r,i,a=`#f3f1ec`){let o=3.2,s=Math.atan2(2.3999999999999995,r/2),c=Math.hypot(r/2,2.3999999999999995)+.2;e.box(a,r,o,i,t,0,n,0,`solid`);for(let o of[-1,1])e.add(`solid`,ch(),a,t+o*r/4,4.4,n,0,0,-o*s,c,.08,i+.3);for(let a of[-1,1])e.tris3(`#e6e3dc`,[[t-r/2,o,n+a*i/2],[t+r/2,o,n+a*i/2],[t,5.6,n+a*i/2]])}function bh(e,t,n){e.frame(t.x,t.z,t.facing),yh(e,-42,-4,12,22),yh(e,-26,2,10,16),yh(e,46,-2,12,20);let r=[`#e9e9e9`,`#c9cdd2`,`#3c4a5a`,`#7a2a2a`,`#e9e9e9`];for(let t=0;t<12;t++){let n=t%2,i=Math.floor(t/2);e.box(r[t*3%r.length],6.1,2.6,2.44,-8+i*7,0,-10+n*6),t<6&&e.box(`#e9e9e9`,6.1,2.6,2.44,-8+i*7,2.6,-10,0)}for(let t=0;t<4;t++){let n=18+t*4.2;e.box(`#f2f2f2`,2.5,4,13,n,.6,4,0),e.box(`#1e2a3a`,2.5,3.1,2.4,n,.4,12.2),e.box(`#111111`,2.5,.6,15.5,n,0,5.2)}for(let t=0;t<6;t++)e.box(`#f4f4f4`,4,2.8,3,-60+t*5,0,12+(n()-.5));for(let t=0;t<3;t++)e.box(`#5b6168`,3.6,2.2,1.6,34+t*4.5,0,-14)}function xh(e,t,n){let r=Dm(n,{bg:`#141210`,fg:`#e9c46a`,w:256,h:64,frame:`#e9c46a`});e.frame(t.x,t.z,t.facing);let i=1.2;e.box(`#6b4f3a`,16,i,10,0,0,0),e.box(`#2a2420`,3,.6,2.2,0,0,6.1);for(let[t,n]of[[[-8,-5],[8,-5]],[[-8,-5],[-8,5]],[[8,-5],[8,5]],[[-8,5],[-2,5]],[[2,5],[8,5]]]){let r=Math.hypot(n[0]-t[0],n[1]-t[1]);e.box(`#d9d9d9`,r,.06,.06,(t[0]+n[0])/2,2.2,(t[1]+n[1])/2,-Math.atan2(n[1]-t[1],n[0]-t[0])),e.box(`#cfcfcf`,r,1,.02,(t[0]+n[0])/2,i,(t[1]+n[1])/2,-Math.atan2(n[1]-t[1],n[0]-t[0]),`solid2`)}e.box(`#1a1a1a`,7,1.1,.9,0,i,-3.4),e.box(`#ffb45a`,7,.06,.92,0,2.3,-3.4,0,`glow`),e.box(`#2a2420`,7.5,2.4,.4,0,i,-4.7),e.plane(`#d9a25e`,6.8,.9,0,3.0999999999999996,-4.49,0,`glow`);for(let t of[-1,1])e.box(`#3a3c42`,.18,3.6,.18,t*4.5,i,-4.8);e.box(`#141210`,8,1.2,.2,0,4.8,-4.8),e.sign(r,4.8,1.2,0,5.4,-4.68,0,qm),e.sign(r,6,1.5,0,1.23,1,0,qm,`sign`,-Math.PI/2);for(let[t,n]of[[-5.5,1],[-3,3],[3,3],[5.5,1]])e.cyl(`#2b2b2e`,.05,1.05,t,i,n),e.cyl(`#e9e2d2`,.4,.05,t,2.25,n,`solid`,null,`cyl16`);for(let t of[-6.2,6.2])e.cyl(`#d9d9d9`,.05,2.6,t,i,-1.5),e.cone(`#f1ede4`,1.7,.6,t,3.5999999999999996,-1.5)}function Sh(e,t,n,r,i){e.frame(t,n,r);let a=5.5,o=6.4,s=4.6,c=[[-5.5,i%2?o:s,-6],[a,i%2?s:o,-6],[a,i%2?o:s,6],[-5.5,i%2?s:o,6]];for(let[t,n,r]of c)e.cyl(`#cfd3d8`,.1,n+.4,t*1.08,0,r*1.08);e.tris3(`#efece4`,[c[0],c[1],c[2]]),e.tris3(`#efece4`,[c[0],c[2],c[3]])}function Ch(e,t,n,r,i){e.frameRot(t,n,i()*Math.PI);let a=Math.ceil(Math.sqrt(r));for(let t=0;t<r;t++){let n=(t%a-(a-1)/2)*3.4,i=(Math.floor(t/a)-(Math.ceil(r/a)-1)/2)*3.2;e.box(`#9a6b42`,2,.06,.8,n,.72,i);for(let t of[-.68,.68])e.box(`#8a5f3a`,2,.05,.3,n,.44,i+t);for(let t of[-.8,.8])e.box(`#3b3b3e`,.08,.72,1.6,n+t,0,i)}}function wh(e,t,n,r){e.frame(t,n,r),[`#2e7d32`,`#f9a825`,`#1565c0`].forEach((t,n)=>{e.box(t,.55,1,.55,-.62+n*.62,0,0),e.box(`#1c1c1e`,.58,.06,.58,-.62+n*.62,1,0)})}function Th(e,t,n,r,i){let a=Dm(i,{bg:`#0d0d0f`,fg:`#ffffff`,w:256,h:64}),o=Dm(`BEACH, PLEASE!`,{bg:`#0d0d0f`,fg:`#3dff57`,w:256,h:64});e.frame(t,n,r),e.box(`#0d0d0f`,1.1,3.3,.36,0,0,0),e.tris3(`#2bd84a`,[[-.5,3.3,.19],[.5,3.3,.19],[0,2.55,.19]]),e.tris3(`#2bd84a`,[[.5,3.3,-.19],[-.5,3.3,-.19],[0,2.55,-.19]]);for(let[t,n]of[[.185,0],[-.185,Math.PI]])e.sign(a,1.04,.26,0,1.9,t,n,qm),e.sign(o,1.04,.26,0,1.45,t,n,qm)}function Eh(e){let t=0;for(let n=0;n<Am.length;n++){let r=Am[n],i=Am[(n+1)%Am.length],a=Math.hypot(i[0]-r[0],i[1]-r[1]),o=-Math.atan2(i[1]-r[1],i[0]-r[0]);for(let n=1.75;n<a-1;n+=3.5){let s=r[0]+(i[0]-r[0])*(n/a),c=r[1]+(i[1]-r[1])*(n/a);jm.some(([e,t])=>Math.hypot(s-e,c-t)<16)||(e.frameRot(s,c,o),e.box(`#8f969c`,3.45,2,.04,0,.12,0),e.box(t%9==4?`#c724b1`:t%9==0?`#1fbf3a`:`#0e0e10`,3.45,1.15,.05,0,.35,.03),e.box(`#9a9a96`,.62,.14,.22,-1.72,0,0),t++)}}return t}function Dh(e){e.frameRot(0,0,0),e.gpoly(`#e6cf9e`,$.arenaSand,`g`,.03);let{x:t,z:n}=$.arenaSwirl;for(let r=0;r<3;r++){let i=null;for(let a=0;a<46;a++){let o=tm/3*r+a*.16,s=1.5+a*.42,c=[t+Math.cos(o)*s,n+Math.sin(o)*s];if(i){let t=Math.hypot(c[0]-i[0],c[1]-i[1]);e.gquad(`#c99a72`,1.1+a*.02,t+.2,(c[0]+i[0])/2,(c[1]+i[1])/2,Math.atan2(c[0]-i[0],c[1]-i[1]),`g`,.05)}i=c}}}function Oh(e){let{x:t,z:n,r}=$.essencePlaza;e.frameRot(0,0,0);for(let i=0;i<28;i++){let a=i/28*tm;e.gquad(`#b9aa86`,.45,r,t+Math.cos(a)*r/2,n+Math.sin(a)*r/2,Math.atan2(Math.cos(a),Math.sin(a)),`g`,.05)}for(let i of[r*.45,r*.8])for(let r=0;r<48;r++){let a=r/48*tm,o=(r+1)/48*tm,s=[t+Math.cos(a)*i,n+Math.sin(a)*i],c=[t+Math.cos(o)*i,n+Math.sin(o)*i];e.gquad(`#b9aa86`,.5,Math.hypot(c[0]-s[0],c[1]-s[1])+.1,(s[0]+c[0])/2,(s[1]+c[1])/2,Math.atan2(c[0]-s[0],c[1]-s[1]),`g`,.05)}}function kh(e){$m.length=0;let t=new Sm,n=new Sm,r=im(2026),i=new J,a=[],o={},s=(e,t=1)=>{o[e]=(o[e]||0)+t},c=(e,t,n,r=3)=>{let i=eh(e,t,n,r);return $m.push([i[0],i[1],n]),a.push([i[0],i[1],n+1]),i},l=[],u=Object.entries(Fm).map(([e,t])=>[+e,t]).concat(Im);for(let[e,[n,i]]of u){let a=e>=49,[o,u]=c(n,i,a?2.6:3);nh(t,o,u,Qm(o,u),e,Nm[e],a,r),s(a?`cafe`:`food`),e%5==0&&l.push([o,u])}for(let[e,[n,i]]of Object.entries(Lm)){let[a,o]=c(n,i,2.8);rh(t,a,o,Qm(a,o),+e,Pm[+e],r),s(`fashion`)}for(let[e,n,r,i,a,o]of zm){let[l,u]=c(r,i,4.6);ih(t,l,u,Qm(l,u),e,n,a,o),s(`partners`)}for(let[e,n,r,i,a,o]of Bm){let[l,u]=c(r,i,4.6);ih(t,l,u,Qm(l,u),e,n,a,o),s(`experienceStands`)}for(let[e,n,r]of Vm.topup){let[i,a]=c(e,n,r*1.3+.5),o=Qm(i,a),l=rm(o);for(let e=0;e<r;e++){let n=(e-(r-1)/2)*2.3;ah(t,i+Math.cos(l)*n,a-Math.sin(l)*n,o,`TOP-UP $`,`#0f3d22`,`#3dff57`),s(`topup`)}}for(let[e,n]of Vm.info){let[r,i]=c(e,n,2.5);ah(t,r,i,Qm(r,i),`i  INFO`,`#1d4ed8`,`#ffffff`,`#9cc3ff`,3),s(`info`)}for(let[e,n]of Vm.sgr){let[r,i]=c(e,n,1.6,1);ah(t,r,i,Qm(r,i),`SGR · RETURN`,`#1e7d3a`,`#ffe14d`,`#c8f7a0`,2),s(`sgr`)}for(let[e,n]of Vm.atm){let[r,i]=c(e,n,1.5);ah(t,r,i,Qm(r,i),`ATM`,`#123f8c`,`#ffffff`,`#9cc3ff`,1.4),s(`atm`)}for(let[e,n]of Vm.mai){let[r,i]=c(e,n,4.5),a=Qm(r,i),o=Dm(`POLIȚIA · MAI`,{bg:`#0b3d91`,fg:`#ffffff`});t.frame(r,i,a),t.box(`#f2f2f2`,3.2,2.6,2.4,-1.8,0,0),t.box(`#0b3d91`,3.25,.4,2.45,-1.8,1.6,0),t.sign(o,3,.75,-1.8,2.25,1.22,0,qm),t.box(`#f4f4f4`,2,2.1,5,2.2,.3,0),t.box(`#0b3d91`,2.02,.35,5.02,2.2,1,0),t.box(`#1b1b1f`,2.05,.6,1.2,2.2,.9,2),t.box(`#2a5bd7`,1.2,.15,.3,2.2,2.4,1.2,0,`glow`);for(let e of[-1.6,1.6])for(let n of[1.2,3.2])t.cyl(`#111111`,.36,.3,n,0,e);s(`mai`)}for(let[e,n]of Vm.medical){let[r,i]=c(e,n,4),a=Qm(r,i),o=Dm(`MEDICAL`,{bg:`#ffffff`,fg:`#d0021b`});t.frame(r,i,a);for(let e of[-1,1])for(let n of[-1,1])t.box(`#d9dce0`,.1,2.6,.1,e*3,0,n*3);t.box(`#f5f5f5`,6,2.4,.05,0,.2,-3),t.cone(`#f7f7f7`,4.3,1.5,0,2.6,0,`solid`,!0),t.box(`#d0021b`,1.6,.4,.06,0,1.4,-2.95),t.box(`#d0021b`,.4,1.6,.06,0,.8,-2.95),t.sign(o,2.6,.65,0,2.3,3.05,0,qm),t.box(`#f2f2f2`,1.9,.5,.7,-1.4,0,0),t.box(`#f2f2f2`,1.9,.5,.7,1.4,0,0),s(`medical`)}for(let[e,n]of Vm.caravan){let[r,i]=c(e,n,5),a=Qm(r,i),o=Dm(`DOCTORS CARAVAN`,{bg:`#ffffff`,fg:`#d0021b`});t.frame(r,i,a),t.box(`#f4f4f2`,8,2.9,2.5,0,.45,0,0),t.box(`#d0021b`,8.02,.3,2.52,0,1.3,0),t.box(`#f4f4f2`,1.4,.4,1.4,-2,3.35,0),t.box(`#1b1b1f`,2.2,1,.04,2.5,1.7,1.27);for(let e of[-2.6,2.4])for(let n of[-1.2,1.2])t.cyl(`#111111`,.4,.3,e,0,n);t.sign(o,4.4,1.1,-.8,2.6,1.27,0,qm),t.box(`#d0021b`,.9,.25,.04,2.5,2.9,1.27),t.box(`#d0021b`,.25,.9,.04,2.5,2.57,1.27),t.box(`#cfcfcf`,4,.06,2.2,-.5,2.6,2.3,0,`solid2`,.12),s(`caravan`)}for(let[e,n,r]of Vm.lockers){let[i,a]=c(e,n,4,0),o=Dm(`LOCKERS · FANBOX`,{bg:`#1b1b1f`,fg:`#f28c28`});t.frame(i,a,r);for(let e=0;e<3;e++){let n=(e-1)*2.1;t.box(`#f28c28`,2,2.1,.65,n,0,0);for(let e=1;e<4;e++)t.box(`#9a4f0d`,.03,2,.02,n-1+e*.5,.05,.33);for(let e=1;e<5;e++)t.box(`#9a4f0d`,1.96,.03,.02,n,e*.42,.33)}t.box(`#1b1b1f`,6.4,.9,.2,0,2.1,0),t.sign(o,3.6,.9,0,2.55,.11,0,qm),t.plane(`#e9eef2`,.5,.35,-2.7,1.3,.34,0,`glow`),s(`lockers`)}for(let[e,n]of Vm.water){let[r,i]=c(e,n,1.6),a=Qm(r,i),o=Dm(`FREE WATER`,{bg:`#0a63b5`,fg:`#ffffff`});t.frame(r,i,a),t.box(`#9aa3ab`,2.2,.85,.55,0,0,0),t.cyl(`#1c6fc0`,.42,1.7,0,.85,-.05);for(let e=0;e<4;e++)t.box(`#d0d4d8`,.06,.3,.18,-.75+e*.5,.85,.2);t.box(`#2b2b2e`,.08,2.6,.08,1,0,-.2),t.sign(o,1.4,.35,1,2.45,-.15,0,qm),s(`water`)}for(let[e,n]of Vm.charging){let[r,i]=c(e,n,1.2),a=Qm(r,i),o=Dm(`CHARGING`,{bg:`#111114`,fg:`#3ad1ff`});t.frame(r,i,a),t.box(`#111114`,.95,2.3,.5,0,0,0),t.plane(`#58b8d8`,.7,.9,0,1.4,.26,0,`glow`),t.box(`#2b2b2e`,.8,.05,.35,0,.85,.38),t.sign(o,.95,.24,0,2.15,.255,0,qm),t.sign(o,.95,.24,0,2.15,-.255,Math.PI,qm),s(`charging`)}{let{x:e,z:n,n:r,facing:i}=Vm.checkin,o=rm(i),c=Dm(`CHECK-IN`,{bg:`#e23cff`,fg:`#ffffff`});for(let a=0;a<r;a++){let l=(a-(r-1)/2)*4.2,u=e+Math.cos(o)*l,d=n-Math.sin(o)*l;t.frame(u,d,i),t.box(`#f2f2f2`,3,1.1,1,0,0,.6),t.box(`#e8e8e8`,3,2.4,.1,0,0,-.8);for(let e of[-1.45,1.45])t.box(`#cfd2d6`,.08,2.6,.08,e,0,1);t.box(`#e23cff`,3.3,.12,2.4,0,2.6,.2),t.sign(c,2.4,.6,0,2.15,-.74,0,qm),t.plane(`#9cc3ff`,.5,.35,.8,1.35,1.12,0,`glow`,-.5),s(`checkin`)}a.push([e,n,r*2.4])}oh(t,$.arch),a.push([$.arch.x,$.arch.z,4],[$.arch.x+17*Math.cos(rm($.arch.facing)),$.arch.z-17*Math.sin(rm($.arch.facing)),4]),hh(t,$.letters),a.push([$.letters.x,$.letters.z,8]),mh(t,$.globe),a.push([$.globe.x,$.globe.z,6]);for(let[e,n,r]of $.controlNW)gh(t,e,n,r,e===$.controlNW[0][0]?`FAST LANE`:`SECURITY CHECK`),a.push([e,n,8]),s(`controlTents`);for(let[e,n,r]of $.controlSE)gh(t,e,n,r,e===$.controlSE[0][0]?`FAST LANE`:`SECURITY CHECK`),a.push([e,n,8]),s(`controlTents`);for(let[e,t,r]of $.fastLane)_h(n,e,t,r);{let e=$.domeSE;t.frameRot(e.x,e.z,0),t.hemi(`#e0469a`,e.r,0,0,0),t.box(`#2a1a24`,2.2,2.4,.4,0,0,e.r-.1),a.push([e.x,e.z,e.r+1])}let d=lh(t,$.starFlyer,i),f=uh(t,$.pendulum,i);a.push([$.starFlyer.x,$.starFlyer.z,12],[$.pendulum.x,$.pendulum.z,9]),dh(t,$.coke),a.push([$.coke.x,$.coke.z,11]),fh(t,$.lattice),a.push([$.lattice.x,$.lattice.z,4]),ph(t,$.feathers),a.push([$.feathers.x,$.feathers.z,3]),vh(t,$.foh),a.push([$.foh.x,$.foh.z,7]),bh(t,$.backstage,r),a.push([$.backstage.x,$.backstage.z,40]),xh(t,$.uvip,`UVIP`),xh(t,$.vip,`VIP`),a.push([$.uvip.x,$.uvip.z,9],[$.vip.x,$.vip.z,9]),Wm.forEach(([e,n,r],i)=>Sh(t,e,n,r,i)),s(`sails`,Wm.length);for(let[e,n,i]of Gm){let[a,o]=c(e,n,4,2);Ch(t,a,o,i,r),s(`picnicTables`,i)}for(let[e,n]of l){let[r,i]=eh(e+4,n+3,1,1);wh(t,r,i,Qm(r,i)),s(`binTriplets`)}for(let[e,n]of Hm){let[r,i]=eh(e+9,n+4,1,2),a=Um[0],o=1/0;for(let e of Um){let t=Math.hypot(e[1]-r,e[2]-i);t<o&&(o=t,a=e)}Th(t,r,i,Zm(r,i,a[1],a[2])+180,a[0]),s(`totems`)}o.fencePanels=Eh(t),Dh(n),Oh(n),i.name=`bpmore:top`;for(let e of t.build())i.add(e);let p=new J;p.name=`bpmore:ground`;for(let e of n.build())e.material.depthTest=!1,e.material.depthWrite=!1,p.add(e);for(let e of[i,p])e.traverse(e=>{e.frustumCulled=!1,e.userData.animated||e.updateMatrix()});return i.userData.counts=o,{ground:p,top:i,footprints:a,update(e,t,n,r){d.rotation.y=e*.85,d.position.y=23+Math.sin(e*.21)*1.2+r*.6,d.updateMatrix(),f.pivot.rotation.z=Math.sin(e*.72)*(1.05+t*.03),f.pivot.updateMatrix(),f.disc.rotation.y=e*1.4,f.disc.updateMatrix()}}}var Ah={go:4.2,naive:3.2,move:.5};function jh(e,t){let n=e.map(e=>Ou(e[0],e[1])),r=[];for(let e of n)(!r.length||Math.hypot(e[0]-r[r.length-1][0],e[1]-r[r.length-1][1])>.3)&&r.push(e);if(r.length<2)return null;let i=[],a=[],o=[],s=[],c=[],l=0;for(let e=0;e<r.length;e++){let n=r[Math.max(0,e-1)],u=r[Math.min(r.length-1,e+1)],d=u[0]-n[0],f=u[1]-n[1],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=-f,h=d;if(e>0&&e<r.length-1){let t=r[e][0]-r[e-1][0],n=r[e][1]-r[e-1][1],i=Math.hypot(t,n)||1,a=Math.max(.4,-n/i*m+t/i*h);m/=a,h/=a}e>0&&(l+=Math.hypot(r[e][0]-r[e-1][0],r[e][1]-r[e-1][1]));let[g,_]=r[e];if(i.push(g,t,_,g,t,_),a.push(m,h,m,h),o.push(-1,1),s.push(l,0,l,1),e>0){let t=e*2;c.push(t-2,t,t-1,t-1,t,t+1)}}let u=new Or;return u.setAttribute(`position`,new K(i,3)),u.setAttribute(`aSide`,new K(a,2)),u.setAttribute(`aSign`,new K(o,1)),u.setAttribute(`uv`,new K(s,2)),u.setIndex(c),{geo:u,len:l,pts:r}}function Mh(e,t,n){let r=[],i=[],a=[],o=0;e.forEach((s,c)=>{if(c>0&&(o+=Math.hypot(s[0]-e[c-1][0],s[1]-e[c-1][1])),r.push(s[0],t,s[1],s[0],n,s[1]),i.push(o,0,o,1),c>0){let e=c*2;a.push(e-2,e,e-1,e-1,e,e+1)}});let s=new Or;return s.setAttribute(`position`,new K(r,3)),s.setAttribute(`uv`,new K(i,2)),s.setIndex(a),s}var Nh=`uniform float uW; attribute vec2 aSide; attribute float aSign; varying vec2 vUv;
  void main(){
    vUv = uv;
    vec3 p = position + vec3(aSide.x, 0., aSide.y) * aSign * uW * .5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
  }`;function Ph(e,t,n,r,i,a){return new Xr({transparent:!0,depthWrite:!1,depthTest:!a,side:2,blending:n===1?2:1,uniforms:{uTime:e.uTime,uW:t,uStyle:{value:n},uLen:{value:r},uX:{value:+!!a},uCol:{value:new G(i)}},vertexShader:Nh,fragmentShader:`uniform float uTime; uniform float uW; uniform float uStyle; uniform float uLen; uniform float uX; uniform vec3 uCol;
      varying vec2 vUv;
      void main(){
        float s = vUv.x, v = abs(vUv.y - .5) * 2.;
        float aa = fwidth(v) * 1.5 + .002;
        vec3 c = uCol;
        float a;
        if (uStyle < .5) {
          // marginile culoarului, miezul translucid
          float edge = smoothstep(.72 - aa, .72, v) * (1. - smoothstep(1. - aa, 1., v));
          float fill = (1. - smoothstep(.72 - aa, .72, v)) * .26;
          // săgeți (chevroane) la distanță proporțională cu lățimea, care curg spre incident
          float per = uW * 1.7;
          float d = fract((s - uTime * uW * 1.25) / per);
          float x = d - v * .28;
          float arrow = smoothstep(.0, .02, x) * (1. - smoothstep(.16, .18, x)) * (1. - smoothstep(.62 - aa, .62, v));
          // un puls care pleacă de la echipă și ajunge la incident în ~2,4 s
          float p = fract(uTime / 2.4) * (uLen + 40.) - 20.;
          float pulse = exp(-abs(s - p) / max(4., uW * .9));
          // capătul de la incident se aprinde
          float tip = smoothstep(uLen - uW * 3., uLen, s);
          a = max(max(edge, arrow * .95), fill + pulse * .45) + tip * .25 * (1. - v);
          c = mix(uCol, vec3(1.), pulse * .5);
        } else if (uStyle < 1.5) {
          // urma de pe sol: o dâră moale de lumină
          a = exp(-v * v * 3.2) * .38;
          c = uCol * a;
        } else if (uStyle < 2.5) {
          float core = 1. - smoothstep(.5 - aa, .5, v);
          float rim = smoothstep(.62 - aa, .62, v) * (1. - smoothstep(1. - aa, 1., v));
          float dash = step(fract(s / max(4., uW * 2.2)), .55);
          a = (core * .85 + rim * .5) * dash * (.75 + .25 * sin(uTime * 5.));
        } else {
          a = (1. - smoothstep(.6, 1., v)) * step(fract(s / 4.), .55) * .6;
        }
        a = min(a, 1.) * mix(1., .38, uX);
        gl_FragColor = vec4(c, a);
        #include <colorspace_fragment>
      }`})}function Fh(e,t){return new Xr({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:e.uTime,uLen:{value:t}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform float uTime; uniform float uLen; varying vec2 vUv;
      void main(){
        // mai luminoasă jos și sus (unde atinge solul și culoarul), cu dungi verticale rare
        float y = vUv.y;
        float k = .05 + .16 * pow(1. - y, 3.) + .1 * pow(y, 6.);
        float p = fract(uTime / 2.4) * (uLen + 40.) - 20.;
        k += exp(-abs(vUv.x - p) * .14) * .22 * (1. - y * .5);
        k *= .75 + .25 * step(fract(vUv.x / 3.), .5);
        vec3 c = vec3(.95, .95, .97) * k;
        gl_FragColor = vec4(c, k);
        #include <colorspace_fragment>
      }`})}function Ih(e,t){return new Xr({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uCol:{value:new G(e)},uK:{value:t}},vertexShader:`varying float vT; void main(){ vT = uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uCol; uniform float uK; varying float vT;
      void main(){ float a = pow(1. - vT, 2.) * uK; gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`})}function Lh(e,t=!1){return new Xr({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{uCol:{value:new G(e)},uP:{value:0},uK:{value:1},uT:{value:+!!t}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uCol; uniform float uP; uniform float uK; uniform float uT; varying vec2 vUv;
      void main(){
        float r = length(vUv);
        float aa = fwidth(r) * 1.5;
        float ring = exp(-abs(r - uP) * 26.) * (1. - uP);
        float disc = (1. - smoothstep(.0, .28, r)) * .45;
        float a = ring + disc;
        if (uT > .5) {
          // țintă: două cercuri fixe și patru repere
          a += (smoothstep(.36 - aa, .36, r) - smoothstep(.39, .39 + aa, r)) * .8;
          a += (smoothstep(.6 - aa, .6, r) - smoothstep(.615, .615 + aa, r)) * .45;
          float tick = step(min(abs(vUv.x), abs(vUv.y)), .012) * step(.44, r) * step(r, .56);
          a += tick * .9;
        }
        a *= uK * (1. - smoothstep(.96, 1., r));
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`})}function Rh(e){let t=new J,n=new J;t.add(n);let r=``,i={value:9},a={value:4},o=new U,s=!1,c=new ga(1,1,1,20,1,!0).translate(0,.5,0),l=new fo(1,1).rotateX(-Math.PI/2),u=new J,d=new q(c,Ih(zu,.6));d.scale.set(1.6,70,1.6);let f=new q(l,Lh(zu,!0));f.scale.set(44,1,44),f.position.y=.4,f.renderOrder=40,u.add(d,f),u.visible=!1,t.add(u);let p=new J,m=new q(c,Ih(Ru,.5));m.scale.set(.8,40,.8);let h=new q(l,Lh(Ru));h.scale.set(18,1,18),h.position.y=.4,h.renderOrder=40;let g=new wa;g.moveTo(0,1.6),g.lineTo(1.2,-1),g.lineTo(0,-.35),g.lineTo(-1.2,-1),g.closePath();let _=new q(new oo(g,{depth:.35,bevelEnabled:!1}).rotateX(Math.PI/2),new hr({color:Ru,fog:!1}));_.position.y=Ah.go+3;let v=new J;v.add(_),p.add(m,h,v),p.visible=!1,t.add(p);let y=new U,b=new U,x=0,S=0,C=new J;t.add(C);let w=Lh(zu);w.uniforms.uK.value=.5;let T=e=>e.traverse(e=>{let t=e;t.isMesh&&t.geometry!==c&&t.geometry!==l&&(t.geometry.dispose(),t.material.dispose())}),E=(e,t,r)=>{let i=new q(e,t);return i.renderOrder=r,i.frustumCulled=!1,n.add(i),i};return{group:t,set(t,c,d,f){let m=t.map(e=>`${e.kind}:${e.pts.map(e=>`${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(` `)}`).join(`|`);if(m!==r){r=m,T(n),n.clear(),s=!1;let c=new qt;for(let n of t){let t=Ah[n.kind],r=jh(n.pts,t);if(r){for(let[e,n]of r.pts)c.expandByPoint(new U(e,t,n));if(n.kind===`go`){s=!0,E(r.geo,Ph(e,i,0,r.len,Ru,!1),26),E(r.geo.clone(),Ph(e,i,0,r.len,Ru,!0),36);let a=jh(n.pts,.35);a&&E(a.geo,Ph(e,i,1,a.len,Ru,!1),22),E(Mh(r.pts,.35,t),Fh(e,r.len),21);let[o,c]=r.pts;S=Math.atan2(c[0]-o[0],c[1]-o[1])}else n.kind===`naive`?(E(r.geo,Ph(e,a,2,r.len,zu,!1),24),E(r.geo.clone(),Ph(e,a,2,r.len,zu,!0),34)):E(r.geo,Ph(e,a,3,r.len,Ru,!1),23)}}c.isEmpty()||c.getCenter(o)}if(c){let[e,t]=Ou(c.x,c.y);u.position.set(e,0,t),u.visible=!0}else u.visible=!1;if(d){let[e,t]=Ou(d[0],d[1]);b.set(e,0,t),(!p.visible||y.distanceTo(b)>80)&&y.copy(b),p.visible=!0}else p.visible=!1;v.visible=s,C.clear();for(let e of f){let[t,n]=Ou(e[0],e[1]),r=new q(l,w);r.scale.set(18,1,18),r.position.set(t,.25,n),r.renderOrder=39,C.add(r)}},update(t,n){let r=e.uCam.value.distanceTo(o);i.value=Math.max(7,r*.016),a.value=i.value*.42;let s=t*.55%1;f.material.uniforms.uP.value=s,h.material.uniforms.uP.value=t*.7%1,w.uniforms.uP.value=t*.4%1;let c=y.clone();y.lerp(b,Math.min(1,n*4)),p.position.copy(y);let l=b.clone().sub(c);l.lengthSq()>.04&&(S=Math.atan2(l.x,l.z));let u=S-x;u=Math.atan2(Math.sin(u),Math.cos(u)),x+=u*Math.min(1,n*5),v.rotation.y=x;let d=i.value/5;_.scale.set(d,d,d),_.position.y=Ah.go+2+d*1.2+Math.sin(t*3)*.4*d}}}var zh=e=>[e.reduce((e,t)=>e+t[0],0)/e.length,e.reduce((e,t)=>e+t[1],0)/e.length];function Bh(e){return e.stages.map((t,n)=>{let[r,i,a,o]=t.rect,s=r+a/2,c=i+o/2,l=[0,1],u=1e9;for(let t of Object.values(e.zones)){if(t.type!==`stage_front`)continue;let[e,n]=zh(t.poly),r=Math.hypot(e-s,n-c);r<u&&(u=r,l=Math.abs(e-s)>Math.abs(n-c)?[Math.sign(e-s),0]:[0,Math.sign(n-c)])}let d=l[0]===0?a:o,f=l[0]===0?o:a;return{front:[s+l[0]*f/2,c+l[1]*f/2],dir:l,w:d,main:n===0}})}function Vh(e){let t=[];for(let n of Object.values(e.zones)){if(n.type===`stage_front`||n.type===`stage_crowd`||n.type===`camping`)continue;let[e,r]=zh(n.poly),i=n.poly.map(e=>e[0]),a=n.poly.map(e=>e[1]),o=Math.min(Math.max(...i)-Math.min(...i),Math.max(...a)-Math.min(...a));t.push({x:e,y:r,r:Math.max(10,o*.42)})}for(let n of[`G1`,`G2`]){let r=e.nodes[n];r&&t.push({x:r.x,y:r.y,r:18})}return t}var Hh=[-1547.5,1857.8,-.32,-1576.7,1857,2.82,-1600.6,1840.2,-.32,-1629.8,1839.3,2.82,-1653.8,1822.5,-.32,-1683,1821.7,2.82,-1706.9,1804.9,-.32,-1736.1,1804.1,2.82,-1760.2,1787.5,-.31,-1789.4,1787,2.83,-1813.5,1770.5,-.31,-1842.8,1770,2.83,-1866.9,1753.5,-.31,-1896.1,1752.9,2.83,-1920.2,1736.4,-.31,-1030.5,1971.4,.63,-1051.9,1990.4,-2.83,-1081,1987.4,.07,-1109.5,1993.3,2.87,-1134.3,1977.7,-.27,-1163.5,1978.4,2.87,-1188.3,1962.9,-.27,-1217.5,1963.6,2.87,-1242.1,1947.8,-.29,-1271.4,1948,2.86,-1295.9,1932.1,-.29,-1325.1,1932.3,2.86,-1349.6,1916.3,-.29,-1378.8,1916.5,2.86,-1403.3,1900.6,-.29,-1432.6,1900.8,2.86,-1457.1,1884.8,-.29,-1486.3,1885,2.86,-1510.8,1869.1,-.29,-745.4,1729.9,.72,-762.4,1756,-2.42,-790.6,1769.4,.72,-807.9,1795.2,-2.44,-836.2,1808.2,.7,-853.7,1834,-2.44,-882,1847,.7,-899.5,1872.8,-2.44,-927.8,1885.7,.7,-945.3,1911.5,-2.44,-973.6,1924.5,.7,-991.1,1950.3,-2.44,-1019.4,1963.3,.7,-717.5,1715.2,-2.27,-707.4,1686.2,1.09,-686.1,1663,-1.96,-682.6,1632,1.19,-663.5,1607.4,-1.96,-660,1576.4,1.19,-641,1551.8,-1.96,-637.5,1520.8,1.19,-618.4,1496.2,-1.96,-614.9,1465.2,1.19,-595.9,1440.6,-1.96,-1083.2,2333.1,-1.7,-1087.7,2302.3,1.44,-1075.5,2273.6,-1.7,-1080,2242.8,1.44,-1067.9,2214.1,-1.7,-1072.4,2183.3,1.44,-1060.3,2154.6,-1.7,-1064.8,2123.8,1.44,-1052.6,2095.1,-1.7,-1057.1,2064.3,1.44,-1045,2035.6,-1.7,-1526.5,1853.5,-1.91,-1524.2,1822.3,1.19,-1505.2,1797.6,-1.95,-1501.7,1766.6,1.18,-1482.4,1742.1,-1.96,-1478.7,1711.2,1.18,-1459.5,1686.7,-1.96,-1455.8,1655.7,1.18,-1436.6,1631.2,-1.96,-1432.9,1600.3,1.18,-1413.6,1575.8,-1.96,-1409.9,1544.8,1.18,-1390.7,1520.3,-1.96,-1386.9,1489.4,1.16,-1366.3,1467.6,-2.36,-1340.5,1453.5,-.23,-1314.1,1470.1,2.82,-1283,1471.8,-.33,-1257.2,1489.3,2.82,-1227.3,1487,.1,-1206,1469.6,-2,-1201.2,1438.8,1.15,-1181.2,1414.9,-2,-1176.5,1384.1,1.15,-1156.6,1360.1,-1.97,-1152.7,1329.2,1.17,-1133.3,1304.8,-1.97,-1129.5,1273.9,1.17,-1110.1,1249.5,-1.97,-1106.2,1218.6,1.17,-1086.8,1194.2,-1.97,-1082.9,1163.3,1.17,-1063.6,1138.9,-1.97,-1059.2,1107.7,1.07,-1033.2,1098.2,3.07,-373.9,331.8,-2.02,-374.5,301.8,1.64,-384.1,274.5,-.67,-414.5,266.8,2.71,-438.2,246.6,-.43,-468.6,245,3.05,-1076.6,2002,2.72,-1048.3,2014.4,-1.03,-579.9,1400.8,-1.94,-576.8,1369.8,1.2,-558.1,1344.9,-1.94,-554.9,1313.9,1.2,-536.2,1289,-1.94,-533.1,1258,1.2,-514.3,1233.1,-1.94,-510.9,1202.2,1.19,-491.9,1177.5,-1.95,-488.5,1146.6,1.19,-469.5,1121.9,-1.95,-466.1,1090.9,1.19,-448.3,1065.1,-1.79,-452.3,1034.5,1.55,-443.3,1004.7,-1.59,-451.1,974.5,1.55,-442.2,944.6,-1.58,-450.2,914.5,1.56,-441.4,884.6,-1.58,-449.4,854.5,1.56,-440.6,824.6,-1.58,-448.6,794.5,1.56,-439.8,764.6,-1.58,-447.8,734.5,1.56,-438.8,704.7,-1.6,-446.2,674.5,1.54,-436.8,644.8,-1.6,-444.4,614.6,1.57,-435.9,584.7,-1.57,-442.4,553.8,1.32,-431.2,525.3,-1.62,-438.3,494.9,1.53,-428.5,465.3,-1.62,-433.4,433.8,1.17,-412.9,410.2,-2.02,-407.5,379.5,1.12,-386.2,356.6,-2.05,-492.3,246.7,.88,-498.2,278.1,-2,-518.3,301.9,1.15,-523,332.7,-2,-543,356.6,1.15,-547.5,387.4,-1.98,-567.2,411.6,1.16,-571.5,442.4,-1.98,-591.2,466.6,1.16,-595.5,497.4,-1.98,-615.2,521.5,1.16,-619.5,552.4,-1.98,-639.2,576.5,1.16,-643.5,607.4,-1.98,-663.2,631.5,1.16,-667.5,662.4,-1.98,-687.2,686.5,1.16,-691.5,717.4,-1.98,-711.2,741.5,1.16,-715.4,772.4,-1.98,-735.1,796.5,1.16,-739.4,827.4,-1.98,-759,851.6,1.17,-763.1,882.5,-1.97,-782.6,906.8,1.17,-786.7,937.6,-1.97,-806.2,961.9,1.17,-810.3,992.8,-1.97,-829.8,1017.1,1.17,-833.9,1048,-1.97,-853.4,1072.3,1.17,-857.5,1103.1,-1.97,-877,1127.4,1.17,-1018.5,1103.7,2.76,-987.5,1107,-.38,-962.8,1125.9,2.76,-931.8,1129.2,-.38,-907,1148.1,2.76,-2109.8,-1170.6,1.17,-2113.9,-1139.7,-1.98,-2133.4,-1115.4,1.17,-2137.5,-1084.5,-1.98,-2157.1,-1060.3,1.17,-2161.2,-1029.4,-1.98,-2180.7,-1005.1,1.17,-2184.8,-974.2,-1.98,-2204.5,-950.1,1.16,-2208.8,-919.2,-1.98,-2228.5,-895.1,1.16,-2232.8,-864.2,-1.98,-2252.5,-840.1,1.16,-2256.8,-809.2,-1.98,-2276.5,-785.1,1.16,-2280.8,-754.2,-1.98,-2300.4,-730.1,1.16,-2304.7,-699.2,-1.98,-2324.4,-675.1,1.16,-2328.7,-644.2,-1.98,-2348.4,-620.1,1.16,-2352.7,-589.2,-1.98,-2372.4,-565.1,1.16,-2376.7,-534.2,-1.98,-2396.4,-510.1,1.16,-2400.6,-479.2,-1.98,-2420.3,-455.1,1.16,-2424.6,-424.2,-1.98,-2444.3,-400.1,1.16,-2448.6,-369.2,-1.98,-2468.4,-345.1,1.16,-2472.8,-314.3,-1.98,-2492.5,-290.2,1.16,-2496.9,-259.4,-1.98,-2516.6,-235.3,1.16,-2521,-204.4,-1.98,-2540.7,-180.3,1.16,-2545.1,-149.5,-1.98,-2564.9,-125.4,1.16,-2569.2,-94.5,-1.98,-2589,-70.5,1.16,-2593.3,-39.6,-1.98,-1800,-1862.5,-1.98,-1819.7,-1838.3,1.16,-1823.9,-1807.4,-1.98,-1843.6,-1783.3,1.16,-1847.8,-1752.4,-1.98,-1867.5,-1728.2,1.16,-1871.8,-1697.4,-1.98,-1891.4,-1673.2,1.16,-1895.7,-1642.4,-1.98,-1915.3,-1618.2,1.16,-1919.6,-1587.3,-1.98,-1939.2,-1563.2,1.16,-1943.5,-1532.3,-1.98,-1963.2,-1508.1,1.16,-1967.4,-1477.3,-1.98,-1987.1,-1453.1,1.16,-1991.3,-1422.2,-1.98,-2011,-1398.1,1.16,-2015.2,-1367.2,-1.98,-2034.9,-1343,1.16,-2039.2,-1312.2,-1.98,-2058.8,-1288,1.16,-2063.1,-1257.2,-1.98,-2082.7,-1233,1.16,-2087,-1202.1,-1.98,-2030.9,-1153.7,2.8,-1998.9,-1142.3,2.8,-1966.8,-1130.9,2.8,-1934.8,-1119.5,2.8,-1902.8,-1108.1,2.8,-1870.7,-1096.7,2.8,-1838.7,-1085.3,2.8,-1806.7,-1073.9,2.8,-1774.6,-1062.5,2.8,-1742.6,-1051.1,2.8,-1710.6,-1039.7,2.8,-1678.6,-1028.2,2.8,-1646.6,-1016.7,2.8,-1614.7,-1005.1,2.8,-1582.7,-993.6,2.8,-1550.7,-982,2.8,-1518.7,-970.5,2.8,-1486.7,-958.9,2.8,-1454.8,-947.4,2.8,-1422.8,-935.8,2.8,-1390.8,-924.3,2.8,-1358.8,-912.7,2.8,-1326.8,-901.2,2.8,-1294.9,-889.6,2.8,-1262.9,-878.1,2.8,-1230.9,-866.5,2.8,-1198.9,-855,2.8,-1167,-843.4,2.8,-1135,-831.9,2.8,-1103,-820.3,2.8,-1071,-808.8,2.8,-1039,-797.2,2.8,-1007.1,-785.7,2.8,-975.1,-774.1,2.8,-943.1,-762.6,2.8,-911.1,-751,2.8,-879.1,-739.5,2.8,-847.2,-727.9,2.8,-815.2,-716.4,2.8,-783.2,-704.8,2.8,-751.2,-693.3,2.8,-719.3,-681.7,2.8,-687.3,-670.2,2.8,-655.3,-658.6,2.8,-623.3,-647.1,2.8,-591.3,-635.5,2.8,-559.4,-624,2.8,-527.4,-612.4,2.8,-495.4,-600.9,2.8,-463.4,-589.3,2.8,-437.1,-573.3,2.21,-416.8,-546,2.21,-397.1,-518.4,2.19,-377.4,-490.7,2.19,-357.8,-463,2.19,-338.1,-435.2,2.19,-318.4,-407.5,2.19,-298.8,-379.8,2.19,-279.1,-352,2.19,-259.4,-324.3,2.19,-239.8,-296.6,2.19,66.5,-1061.1,-1.63,68.6,-1095,-1.63,70.8,-1128.9,-1.66,73.8,-1162.7,-1.66,76.8,-1196.6,-1.66,79.2,-1230.7,-1.62,80.9,-1264.6,-1.62,82.5,-1298.6,-1.62,84.2,-1332.5,-1.62,85.9,-1366.5,-1.62,87.6,-1400.5,-1.62,89.3,-1434.4,-1.62,90.9,-1468.4,-1.62,92.6,-1502.3,-1.62,94.3,-1536.3,-1.62,96,-1570.2,-1.62,97.7,-1604.2,-1.62,99.4,-1638.2,-1.62,101,-1672.1,-1.62,102.7,-1706.1,-1.62,104.4,-1740,-1.62,106.1,-1774,-1.62,107.8,-1808,-1.62,109.5,-1841.9,-1.62,111.1,-1875.9,-1.62,112.8,-1909.8,-1.62,114.5,-1943.8,-1.62,116.2,-1977.7,-1.62,117.9,-2011.7,-1.62,119.5,-2045.7,-1.62,121.2,-2079.6,-1.62,122.9,-2113.6,-1.62,124.6,-2147.5,-1.62,126.3,-2181.5,-1.62,128,-2215.5,-1.62,129.6,-2249.4,-1.62,131.3,-2283.4,-1.62,133,-2317.3,-1.62,134.7,-2351.3,-1.62,136.4,-2385.2,-1.62,138.1,-2419.2,-1.62,139.7,-2453.2,-1.62,141.4,-2487.1,-1.62,143.1,-2521.1,-1.62,144.8,-2555,-1.62,-1039.7,1080.7,-1.81,-1028.8,1049.4,-1.99,-1015,1018.4,-1.99,-1001.2,987.3,-1.99,-987.4,956.2,-1.99,-475.6,225,-1.6,-463.3,195.3,-2,-449.2,164.3,-2,-435,133.4,-2,-420.9,102.5,-2,-403.4,76.9,-2.6,-371.9,68.8,-2.88,-346.4,43.7,-2,-332.3,12.8,-2,-318.2,-18.2,-2,-304.2,-49.1,-2,-290.1,-80.1,-2,-276,-111,-2,-262,-142,-2,-247.7,-172.7,-2.02,-232.9,-203.4,-2.02,-218.2,-234,-2.02,-203.5,-264.7,-2.01,-189,-295.5,-2.01,-174.6,-326.3,-2.01,-160.1,-357,-2.01,-145.6,-387.8,-2.01,-131.2,-418.6,-2.01,-116.7,-449.3,-2.01,-102.2,-480.1,-2.01,-88.7,-511.4,-1.98,-75.2,-543.2,-1.86,-65.6,-575.8,-1.86,-56.1,-608.4,-1.86,-46.2,-640.9,-1.87,-36.2,-673.4,-1.87,-26.2,-705.9,-1.87,-16.2,-738.4,-1.87,-6.2,-771,-1.85,3.1,-803.7,-1.85,12.5,-836.4,-1.85,21.8,-869.1,-1.85,31.1,-901.8,-1.85,40.5,-934.5,-1.85,49.6,-967.3,-1.83,58.3,-1000.2,-1.83,63.8,-1034.1,-1.73,-1657.8,-1989.6,1.12,-1672.5,-1959,1.12,-1687.3,-1928.4,1.12,-1702,-1897.7,1.12,-1711.2,-1863.3,1.54,-1711.4,-1828.5,1.75,-1696.2,-1795.5,2.35,-1669.1,-1773.8,2.54,-1639.9,-1755.6,2.66,-1609.8,-1739.8,2.66,-1578.4,-1725.8,2.76,-1546.9,-1713.1,2.76,-1515.4,-1700.4,2.76,-1483.8,-1687.7,2.76,-1451.9,-1675,2.84,-1419.4,-1665,2.84,-1386.9,-1655.1,2.84,-1354.8,-1644.3,2.81,-1322.5,-1633.4,2.83,-1290.1,-1623,2.83,-1257.7,-1612.7,2.83,-1225.3,-1602.4,2.83,-1192.9,-1592,2.83,-1160.5,-1581.7,2.83,-1128.1,-1571.3,2.83,-1095.8,-1561,2.82,-1063.5,-1550.3,2.82,-1031.3,-1539.6,2.82,-999,-1528.9,2.82,-966.7,-1518.3,2.82,-934.4,-1507.6,2.82,-902.1,-1496.9,2.82,-869.8,-1486.2,2.82,-837.6,-1475.5,2.82,-805.3,-1464.9,2.82,-772.8,-1454.6,2.84,-740.3,-1444.5,2.84,-707.8,-1434.5,2.84,-675.4,-1424.4,2.84,-642.9,-1414.4,2.84,-610.4,-1404.3,2.84,-577.9,-1394.2,2.84,-545.4,-1384.2,2.84,-513,-1374.1,2.84,-480.7,-1363.6,2.82,-448.4,-1353,2.82,-416.1,-1342.4,2.82,-383.8,-1331.8,2.82,-351.5,-1321.2,2.82,-319.2,-1310.6,2.82,-286.9,-1300.1,2.82,-254.6,-1289.5,2.82,-222.2,-1278.9,2.82,-190.1,-1268.1,2.8,-158,-1256.8,2.8,-125.9,-1245.6,2.8,-93.7,-1234.5,2.83,-61.3,-1224.2,2.83,-28.9,-1213.8,2.83,3.5,-1203.4,2.83,35.9,-1193,2.83,67.5,-1181.4,2.77,744.3,-1002.5,0,710.5,-1002.7,-.05,676.6,-1004.3,-.05,642.6,-1005.9,-.05,608.7,-1007.6,-.05,574.7,-1009.2,-.05,540.7,-1010.9,-.05,506.8,-1012.5,-.05,472.8,-1014.2,-.05,438.9,-1015.8,-.05,404.9,-1017.4,-.05,370.9,-1019.1,-.05,337,-1020.7,-.05,303,-1022.4,-.05,269.1,-1024,-.05,235.1,-1025.7,-.05,203.7,-1029.5,-.54,192.9,-1054.5,-1.61,194.2,-1088.4,-1.61,195.5,-1122.4,-1.61,86.7,-1175.5,2.85,119.8,-1166.9,2.9,153.2,-1159.4,2.94,186.5,-1152.7,2.94,220.2,-1147.1,2.98,253.7,-1141.6,2.98,287.3,-1136.2,2.98,320.9,-1130.7,2.98,354.4,-1125.3,2.98,388,-1119.9,2.98,421.5,-1114.4,2.98,455.1,-1109,2.98,488.7,-1103.5,2.98,522.1,-1098,2.96,555.6,-1092,2.96,589.1,-1085.9,2.96,622.5,-1079.9,2.96,656,-1073.8,2.96,689.4,-1067.8,2.96,722.9,-1061.8,2.96,756.4,-1055.7,2.96,773.8,-1044.8,2.24,771.8,-1015.6,1.26,-2085.4,-1173.1,2.8,-2053.3,-1161.7,2.8,-2055.9,-1149.3,1.18,-2068.8,-1117.8,1.18,-2081.7,-1086.4,1.18,-2094.7,-1055,1.18,-2107.6,-1023.5,1.18,-2120.6,-992.1,1.18,-2116.1,-961.7,2.79,-2084.2,-950,2.79,-2052.2,-938.3,2.79,-2020.3,-926.7,2.79,-1988.4,-915,2.79,-1956.4,-903.3,2.79,-1924.5,-891.6,2.79,-1892.6,-880,2.79,-1860.6,-868.3,2.79,-1828.7,-856.6,2.79,-1796.8,-845,2.79,-1764.8,-833.4,2.8,-1732.8,-821.9,2.8,-1700.8,-810.4,2.8,-1668.8,-798.9,2.8,-1636.8,-787.4,2.8,-1604.8,-775.9,2.8,-1572.8,-764.5,2.8,-1540.8,-753,2.8,-1508.8,-741.5,2.8,-1476.8,-730,2.8,-1444.8,-718.5,2.8,-1412.8,-707,2.8,-1380.8,-695.5,2.8,-1348.8,-684.1,2.8,-1316.8,-672.6,2.8,-1284.8,-661.1,2.8,-1252.8,-649.6,2.8,-1220.8,-638.1,2.8,-1188.8,-626.6,2.8,-1156.7,-615.2,2.8,-1124.7,-603.7,2.8,-1092.7,-592.2,2.8,-1060.7,-580.7,2.8,-1028.7,-569.2,2.8,-996.7,-557.7,2.8,-964.7,-546.2,2.8,-932.7,-534.8,2.8,-900.7,-523.3,2.8,-868.7,-511.8,2.8,-836.7,-500.3,2.8,-804.7,-488.8,2.8,-772.7,-477.3,2.8,-740.7,-465.9,2.8,-708.6,-454.7,2.81,-676.5,-443.5,2.81,-644.4,-432.3,2.81,-612.2,-421.2,2.81,-580.1,-410,2.81,-548,-398.8,2.81,-515.9,-387.7,2.81,-483.8,-376.5,2.81,-451.7,-365.3,2.81,-419.5,-354.2,2.81,-387.4,-343,2.81,-355.3,-331.9,2.81,-323.2,-320.7,2.81,-291.1,-309.5,2.81,-259,-298.4,2.81,-232.6,-285.1,2.08,-216.1,-255.3,2.08,-874.5,1161.4,2.74,-845.1,1173.9,2.74,-815.4,1186.5,2.79,-785.3,1197.5,2.79,-755.3,1208.5,2.79,-725.2,1219.5,2.79,-695.2,1230.5,2.79,-741.9,1709,-.38,-771.6,1697.2,-.38,-801.4,1685.4,-.38,-831.1,1673.6,-.38,-354.7,457.3,1.55,-355.3,489.3,1.55,-355.9,521.3,1.55,-356.5,553.3,1.55,-357.1,585.3,1.55,-357.7,617.3,1.55,-358.5,649.3,1.55,-359.3,681.2,1.55,-360.1,713.2,1.55,-360.9,745.2,1.55,-361.7,777.2,1.55,-362.5,809.2,1.55,-363.3,841.2,1.55,-364.1,873.2,1.55,-364.9,905.2,1.55,-365.7,937.2,1.55,-366.6,969.2,1.55,-257.8,1012.6,-.26,-288.8,1004.5,-.26,-319.4,995.5,-.29,-350.1,986.5,-.29,-380.8,977.5,-.29,-411.5,968.4,-.29,-442.2,959.4,-.29,-155.5,814.6,-.06,-187.5,812.8,-.06,-274.2,485.5,1.55,-274.9,517.5,1.55,-275.5,549.5,1.55,-276.2,581.5,1.55,-276.8,613.5,1.55,-277.5,645.5,1.55,-278.1,677.5,1.55,-278.8,709.5,1.55,-279.4,741.5,1.55,-280.1,773.5,1.55,-280.7,805.4,1.55,-281,837.5,1.57,-281.2,869.5,1.57,-281.3,901.5,1.57,-281.5,933.5,1.57,-281.7,965.5,1.57,-281.8,997.5,1.57,-45.5,565.8,.96,-39.8,598.4,2.19,-26.4,622.8,1.45,-42.2,647.7,.95,-61,673.6,.95,-79.7,699.6,.95,-98.4,726,1.04,-113.4,754.7,1.13,-127.2,783.5,1.13,-141,812.4,1.13,-154,841.8,1.16,-166.7,871.2,1.16,-179.5,900.5,1.16,-191.8,930.1,1.18,-203.9,959.8,1.18,-215.9,989.4,1.18,-236.4,1007.5,.36,-303.7,1304.8,-1.8,-296.4,1273.6,-1.8,-289.1,1242.4,-1.8,-281.9,1211.3,-1.8,-273.5,1180.8,-1.88,-263.6,1150.4,-1.88,-253.8,1120.1,-1.92,-242.9,1090,-1.92,-232.9,1059.2,-1.82,-239,1024.7,-.84,-1274.8,2240.4,-1.76,-1269,2208.9,-1.74,-1263.5,2177.4,-1.74,-1258,2145.9,-1.74,-1252.5,2114.3,-1.74,-1247.1,2082.7,-1.73,-1242.1,2051.1,-1.73,-1237.1,2019.5,-1.73,-1232.2,1987.9,-1.73,-1227.2,1956.3,-1.73,-1380,2170,-1.88,-1370.2,2139.5,-1.88,-1360.5,2109,-1.88,-1350.7,2078.5,-1.88,-1341,2048.1,-1.88,-1331.3,2017.6,-1.88,-1321.5,1987.1,-1.88,-1311.8,1956.6,-1.88,-1466.4,2111.4,-1.89,-1456.5,2081,-1.89,-1446.6,2050.6,-1.89,-1436.6,2020.2,-1.89,-1427.1,1989.5,-1.86,-1417.8,1958.9,-1.86,-1408.5,1928.3,-1.86,-1587.6,2040.9,-1.88,-1577.8,2010.5,-1.88,-1567.9,1980,-1.88,-1558.1,1949.6,-1.88,-1548.2,1919.1,-1.88,-1538.4,1888.7,-1.88,-1255.8,1664.2,-1.86,-1246.8,1633.6,-1.86,-1237.7,1603,-1.88,-1227.9,1572.5,-1.88,-1218,1542.1,-1.88,-1488.1,1787.8,2.87,-1457.4,1796.5,2.87,-1426.6,1805.2,2.87,-1395.8,1813.9,2.87,-1365,1822.6,2.87,-1334.2,1831.3,2.87,-1303.4,1840,2.87,-1272.6,1848.7,2.87,-1241.8,1857.5,2.87,-1211,1866.2,2.87,-1180.2,1874.9,2.87,-1149.4,1883.6,2.87,-1118.6,1892.3,2.87,-1087.8,1901,2.87,-1057.1,1909.7,2.87,-1027.7,1920,2.68,-999,1934.2,2.68,-1424.8,1634.9,2.86,-1394.1,1643.9,2.86,-1363.4,1652.9,2.86,-1332.7,1661.9,2.85,-1302.1,1671.2,2.85,-1271.5,1680.5,2.85,-1240.9,1689.8,2.85,-1210.2,1699.1,2.85,-1179.6,1708.3,2.85,-1149,1717.6,2.85,-1118.3,1726.7,2.86,-1087.5,1735.5,2.86,-1056.7,1744.3,2.86,-1026,1753.1,2.86,-995,1761.8,2.89,-964,1769.7,2.89,-1456.6,1711.5,2.86,-1425.8,1720.3,2.86,-1395.1,1729.1,2.86,-1364.3,1738,2.86,-1333.6,1746.8,2.86,-1302.8,1755.7,2.86,-1272.1,1764.5,2.86,-1241.3,1773.4,2.86,-1210.6,1782.2,2.86,-1179.8,1791,2.87,-1149,1799.7,2.87,-1118.1,1808.3,2.87,-1087.3,1816.9,2.87,-1056.5,1825.5,2.87,-1025.7,1834.2,2.87,-994.9,1842.8,2.87,-964.4,1852,2.84,-1393.5,1559.4,2.82,-1363.2,1569.5,2.82,-1332.8,1579.6,2.82,-1302.1,1589,2.86,-1271.4,1598.1,2.86,-1240.7,1607.1,2.86,-1210,1616.1,2.86,-1179.3,1625.1,2.86,-1148.6,1634.2,2.86,-1117.9,1643.2,2.86,-1087.2,1652.2,2.85,-1056.6,1661.5,2.85,-1026,1670.8,2.85,-995.4,1680.1,2.85,-653.4,1171.1,2.76,-623.7,1183,2.76,-594,1194.9,2.76,-564.2,1206.7,2.76,-534.5,1218.6,2.76,-505,1230.5,2.71,-476,1243.8,2.71,-446.9,1257.2,2.71,-417.8,1270.5,2.71,-388.9,1284.1,2.69,-360.1,1298.1,2.69,-839.9,1839.7,2.73,-810.5,1852.4,2.73,-789.9,1863.8,1.2,-801.5,1893.6,1.2,-813.3,1923.1,1.15,-826.4,1952.3,1.15,-839.6,1981.5,1.15,-852.8,2010.8,1.18,-865.1,2040.3,1.18,-872.9,2072.5,1.48,-872.9,2105.1,1.64,-870.6,2136.7,1.57,-872.6,2167.9,1.42,-868.6,2202,2.16,-843,2223.1,2.5,-820.7,2245,2.33,-787.1,2250.1,3.12,-755.1,2250.8,3.12,-723,2251,-3.13,-691,2250.7,-3.13,-659,2250.5,-3.13,-627.1,2250.6,3.14,-595.1,2250.8,3.14,-563.1,2250.9,3.14,-531.1,2251,3.14,-499.1,2251.2,3.14,-467.1,2251.3,3.14,-452.7,2260.4,1.55,-453.3,2292.4,1.55,-453.9,2324.4,1.55,-454.5,2356.4,1.55,-503,2544.8,-2.4,-479.5,2523.1,-2.4,-456,2501.3,-2.4,-450,2468,-1.61,-448.7,2436,-1.61,-447.3,2404,-1.61,-1222.7,1941.3,-1.86,-1213.6,1910.6,-1.86,-1204.6,1879.9,-1.86,-1195.5,1849.2,-1.86,-1186.4,1818.5,-1.86,-1177.3,1787.8,-1.86,-1168.2,1757.1,-1.86,-1159.1,1726.5,-1.86,-1121.4,1704.9,-1.86,-1112.2,1674.2,-1.86,-1103.1,1643.5,-1.86,-1404.7,1887.9,-1.86,-1395.6,1857.2,-1.86,-1386.6,1826.5,-1.86,-1377.5,1795.8,-1.86,-1368.5,1765.1,-1.86,-1077.5,1634,-1.87,-1068.1,1603.5,-1.87,-391.6,1260.1,-1.96,-379.4,1230.6,-1.96,-367.1,1201,-1.96,-354.9,1171.4,-1.96,-342.7,1141.9,-1.96,-330.4,1112.3,-1.96,-318.2,1082.7,-1.96,-305.9,1053.1,-1.96,-293.7,1023.6,-1.96,-406.1,425.2,2.79,-376,436.3,2.79,-346,447.4,2.8,-315.8,458.1,2.8,-285.7,468.8,2.8,-255.5,479.6,2.8,-225.4,490.3,2.8,-195.5,501.3,2.77,-165.3,512.5,2.8,-135.1,523.1,2.8,-104.9,533.7,2.8,-74.7,544.3,2.8,-44.8,555.4,2.78,-14.9,566.7,2.78,-1069,2313.6,3,-1037.3,2318.2,3,-1005.6,2322.8,3,-974,2327.4,3,-942.3,2332,3,-921,2347.3,1.53,-919.9,2380.2,1.76,-913.8,2411.6,1.76,-868.2,1652.5,-.32,-898.6,1642.3,-.32,-927.2,1630.8,-.55,-1355.3,1720.1,-1.85,-1346.4,1689.4,-1.85,-1337.5,1658.6,-1.85,-1328.6,1627.9,-1.85,-1319.7,1597.2,-1.85,-1310.4,1566.7,-1.88,-1300.7,1536.2,-1.88,-1290.9,1505.7,-1.88,-1048.9,1581,2.83,-1018.4,1590.8,2.83,-988,1600.7,2.83,-970.2,1616.4,1.39,-976.8,1647.5,1.34,-984.2,1678.6,1.34,-992.2,1709.5,1.32,-1000.3,1740.5,1.32,-1008.9,1771.1,1.28,-1018.2,1801.7,1.28,-1027.3,1833,1.41,-1032.3,1864.6,1.41,-1037.4,1896.2,1.41,-1041.6,1928.1,1.47,-1044.9,1959.9,1.47,-850.1,1649.8,-1.73,-841.2,1620,-1.93,-829.8,1590.1,-1.93,-818.4,1560.2,-1.93,-807,1530.3,-1.93,-795.7,1500.4,-1.93,-784.3,1470.5,-1.93,-772.9,1440.7,-1.95,-761.2,1410.9,-1.95,-749.5,1381.1,-1.95,-737.7,1351.3,-1.95,-726,1321.5,-1.95,-714.3,1291.7,-1.95,-702.6,1262,-1.95,-690.9,1232.2,-1.95,-678.9,1202.6,-1.96,-666.9,1172.9,-1.96,-655.1,1143.1,-1.94,-643.6,1113.2,-1.94,-632,1083.4,-1.94,-620.5,1053.6,-1.94,-608.9,1023.7,-1.94,-597.4,993.9,-1.94,-586.1,963.8,-1.92,-575.1,933.8,-1.92,-564,903.8,-1.92,-552.9,873.8,-1.92,-541.8,843.8,-1.92,-530.7,813.7,-1.92,-519.6,783.7,-1.92,-508.6,753.7,-1.92,-497.5,723.7,-1.92,-486.4,693.7,-1.92,-475.3,663.6,-1.92,-464.2,633.6,-1.92,-452.6,603.9,-1.95,-440.7,574.3,-1.95,-729.7,1362.7,2.77,-699.9,1374.4,2.77,-670.1,1386.1,2.77,-640.3,1397.7,2.77,-610.5,1409.4,2.77,-184.4,519.1,1.47,-185.9,551.4,1.55,-186.7,583.4,1.55,-187.5,615.4,1.55,-188.3,647.4,1.55,-189.1,679.4,1.55,-190,711.3,1.54,-191.1,743.3,1.54,-192.3,775.3,1.54,-193.1,807.3,1.55,-193.7,839.3,1.55,-194.2,871.3,1.55,-897.7,1164.4,1.17,-910.1,1193.9,1.17,-922.5,1223.4,1.17,-934.9,1252.9,1.17,-947.4,1282.4,1.17,-959.8,1311.9,1.17,-972.2,1341.4,1.17,-984.6,1370.8,1.17,-997.1,1400.3,1.17,-1009.5,1429.8,1.17,-1021.9,1459.3,1.17,-1034.3,1488.8,1.17,-1046.7,1518.5,1.2,-1058.2,1548.3,1.2,-984.4,1531.2,-.31,-1014.9,1521.5,-.31,-1045.4,1511.8,-.31,-1075.9,1502.1,-.31,-1106.4,1492.4,-.31,-1020.1,1226,1.17,-1032.6,1255.4,1.17,-1045.1,1284.9,1.17,-1057.7,1314.3,1.17,-1070.2,1343.8,1.17,-1082.7,1373.2,1.17,-1095.2,1402.7,1.17,-1107.7,1432.1,1.17,-1117.6,1463,1.26,-1127.2,1493.5,1.26,-1136.9,1524,1.26,-1146.6,1554.5,1.26,-1156.3,1585,1.26,-1166,1615.5,1.26,-1175.5,1646.1,1.27,-1184.8,1676.7,1.27,82.9,413.8,-.35,52.8,402.9,-.35,22.7,391.9,-.35,-7.3,381,-.35,-37.4,370.1,-.35,-67.5,359.1,-.35,-97.5,348.2,-.35,-127.6,337.3,-.35,-157.8,326.5,-.34,-187.9,315.8,-.34,-218.1,305,-.34,-248.2,294.3,-.34,-278.4,283.6,-.34,-308.5,272.9,-.34,-338.7,262.2,-.34,-368.8,251.4,-.34,5.4,479.8,-.35,-24.7,468.9,-.35,-54.8,458.1,-.35,-84.9,447.2,-.35,-115,436.3,-.35,-145.1,425.4,-.35,-175.2,414.6,-.35,-205.3,403.7,-.35,-235.4,392.8,-.35,-265.5,381.9,-.35,-295.6,371.1,-.35,-325.7,360.2,-.35,-355.8,349.3,-.35,-155.8,409,-1.93,-144.5,379,-1.93,-133.3,349.1,-1.93,-122.1,319.1,-1.93,-110.9,289.1,-1.93,-120.2,622.6,-.01,-152.2,622.3,-.01,-184.1,622.1,-.02,-216.1,621.4,-.02,-248.1,620.7,-.02,-280.1,620,-.02,-312.1,619.3,-.02,-344.1,618.6,-.02,-376.1,618.3,-.01,-408.1,618.1,-.01,-440.1,617.9,-.01,-469.8,613.8,-.38,-499.5,602,-.38,-695.9,944.1,2.72,-666.7,957.1,2.72,-637.5,970.2,2.72,-608.3,983.2,2.72,-578.5,995.5,2.76,-548.8,1007.3,2.76,-519,1019.1,2.76,-489.3,1030.9,2.76,-459.6,1042.7,2.76,-429.9,1054.7,2.76,-400.3,1066.8,2.76,-370.6,1078.8,2.76,-341,1090.9,2.76,-311.3,1102.9,2.76,-281.7,1115,2.76,541.9,-136.2,-.45,513,-150,-.45,482.9,-162.1,-.33,452.6,-172.5,-.33,423.1,-184.3,-.38,-108.7,545.6,1.57,-108.8,577.6,1.57,-108.9,609.6,1.57,-109,641.6,1.57,-109.1,673.6,1.57,-109.2,705.6,1.57,-115.3,734.8,1.18,-443.9,2231.3,-1.58,-443.4,2199.3,-1.58,-443,2167.3,-1.58,-444.8,2132.7,-.81,-515.1,2032.1,1.57,-502.5,2062.9,1.9,-494.3,2093.5,1.82,-490.1,2124.2,1.61,-460.3,2137.5,3.09,162.4,349.5,-.35,132.3,338.7,-.35,102.1,327.9,-.35,72,317.1,-.35,41.9,306.2,-.35,11.8,295.4,-.35,-18.3,284.6,-.35,-48.4,273.7,-.35,-78.5,262.9,-.35,-108.6,252.1,-.35,-138.6,241,-.35,-168.7,230,-.35,-198.7,219,-.35,-228.8,207.9,-.35,-258.8,196.9,-.35,-288.8,185.9,-.35,-937.5,1611.6,-1.48,-938.3,1579.9,-1.55,-939.1,1547.9,-1.55,-935.4,1517.1,-1.76,-928,1486.3,-1.84,-919,1455.8,-1.89,-908.8,1425.6,-1.93,-897.7,1395.7,-1.93,-885.7,1366.1,-1.96,-873.7,1336.4,-1.96,-861.7,1306.8,-1.96,-849.7,1277.1,-1.96,-837.7,1247.5,-1.96,-825.7,1217.8,-1.96,-813.7,1188.1,-1.96,-801.7,1158.5,-1.96,-789.4,1129,-1.98,-776.8,1099.6,-1.98,-764.1,1070.2,-1.98,-751.4,1040.9,-1.98,-738.7,1011.5,-1.98,-726.1,982.1,-1.98,-713.2,952.9,-2.01,-699.6,924,-2.01,-686,895,-2.01,-672,866.5,-2.06,-657.7,837.5,-1.98,-644.9,808.2,-1.98,-632,778.9,-1.98,-618.6,749.9,-2.01,-605.1,720.9,-2.01,970.6,-935.4,1.78,978.4,-904,1.86,987.4,-873.3,1.86,991.2,-844.2,1.33,981.2,-814.4,1.21,970,-784.4,1.21,958.8,-754.4,1.21,947.6,-724.4,1.21,936.4,-694.5,1.21,925.2,-664.5,1.21,914.1,-634.5,1.21,902.9,-604.3,1.25,892.9,-574.2,1.2,881.5,-544.3,1.2,870,-514.5,1.18,857.9,-484.9,1.18,846,-455,1.22,835.1,-424.9,1.22,824.1,-394.9,1.22,813.2,-364.8,1.22,802.2,-334.7,1.22,790.9,-304.9,1.2,779.3,-275.1,1.2,768,-245.8,1.05,746.5,-240.5,-.38,716.8,-252.3,-.38,682.4,-252.4,.76,659.2,-230.4,.76,635.9,-208.4,.76,612.7,-186.4,.76,588.8,-165.4,.72,564.8,-144.2,.72,546.2,-116.4,1.17,533.8,-86.9,1.17,522.2,-56.9,1.22,511.2,-26.8,1.22,500.3,3.2,1.22,481.9,27.1,.84,460.5,50.9,.84,440.2,76.2,.94,422.1,102.9,1.02,406.4,131,1.07,391,159.1,1.07,375.7,187.2,1.07,360.3,215.3,1.07,344.1,242.6,1.02,327.3,269.8,1.02,308.7,295.3,.92,289.3,320.3,.83,266.3,341.6,.7,241.8,362.2,.7,218.8,372.4,-.36,189.5,360.2,-.41,186.1,345.8,-1.97,198.6,316.3,-1.97,211,286.9,-1.97,223.5,257.4,-1.97,236,227.9,-1.97,248.4,198.4,-1.96,260.6,168.8,-1.96,272.9,139.3,-1.96,285.1,109.7,-1.96,297.3,80.1,-1.96,309.6,50.5,-1.96,321.8,21,-1.96,334,-8.6,-1.96,346.3,-38.2,-1.96,358.5,-67.7,-1.96,370.6,-97.4,-1.95,382.5,-127.1,-1.95,394.5,-156.8,-1.95,406.4,-186.5,-1.95,418.3,-216.2,-1.95,430.2,-245.9,-1.95,442.2,-275.6,-1.95,454.1,-305.3,-1.95,465.5,-335.3,-1.93,476.7,-365.2,-1.93,487.9,-395.2,-1.93,499.2,-425.2,-1.93,510.4,-455.1,-1.93,521.7,-485.1,-1.93,532.9,-515,-1.93,544.2,-545,-1.93,555.4,-574.9,-1.93,566.7,-604.9,-1.93,577.9,-634.9,-1.93,589.2,-664.8,-1.93,600.4,-694.8,-1.93,-1588,1429.9,2.8,-1557.8,1440.7,2.8,-1527.7,1451.5,2.8,-1497.6,1462.3,2.8,-1467.8,1473.8,2.77,-1438,1485.3,2.77,-1408.2,1496.9,2.77,-1606.7,1482.8,2.79,-1576.6,1493.7,2.79,-1546.5,1504.6,2.79,-1516.4,1515.4,2.79,-1486.3,1526.3,2.79,-1456.2,1537.2,2.79,-1426.1,1548.1,2.79,-1569.5,1377.7,2.78,-1539.6,1389.1,2.78,-1509.7,1400.4,2.78,-1479.8,1411.8,2.78,-1449.9,1423.1,2.78,-1419.9,1434.5,2.78,-1390,1445.8,2.78,-1364.4,1459.5,2.2,-1592.3,1381.8,1.23,-1603,1411.9,1.23,-1613.7,1442.1,1.23,-1624.4,1472.3,1.23,-1635,1502.4,1.23,-1645.8,1532.5,1.21,-1657,1562.5,1.21,-1668.2,1592.4,1.21,-1679.4,1622.4,1.21,-1690.6,1652.4,1.21,-1701.8,1682.4,1.21,-1713,1712.4,1.21,-1724.1,1742.3,1.21,-1735.3,1772.3,1.21,160.9,365.7,.68,136,385.8,.68,111.2,405.9,.68,86.2,425.9,.67,61.1,445.7,.67,35.9,465.4,.67,13.4,489.5,.9,-6.4,514.7,.9,-26.2,539.8,.9,-575.9,1423,2.77,-546.2,1434.7,2.77,-516.4,1446.3,2.77,-486.6,1458,2.77,-456.8,1469.7,2.77,-427,1481.4,2.77,-397.2,1493.1,2.77,-373.2,173.8,1.17,-385.8,203.3,1.17,-398.3,232.7,1.17,-410.8,262.1,1.17,383.1,148.3,-.42,353.9,135.3,-.42,324.7,122.2,-.42,295.5,109.1,-.42,434.3,62.6,-.39,404.8,50.3,-.39,375.3,38,-.39,345.7,25.7,-.39,-256.3,809.9,-.03,-288.3,808.9,-.03,-320.2,808,-.03,-352.2,807,-.03,-384.2,806,-.03,-416.2,805.1,-.03,-775.9,2262,1.51,-777.9,2293.9,1.51,-780,2325.9,1.51,-227.5,1022.9,-.34,894.5,-615.9,-.36,864.5,-627.1,-.36,833.5,-637.3,-.18,644.2,-381.5,1.28,634.5,-351.4,1.2,622.9,-321.5,1.2,615.1,-288.7,1.77,644.2,-270.7,2.82,674.6,-260.5,2.82,406.6,38.1,-1.96,418.6,8.5,-1.96,430.6,-21.2,-1.96,442.6,-50.8,-1.96,454.6,-80.5,-1.96,466.6,-110.2,-1.96,478.7,-139.8,-1.96,-1201.6,1529.2,2.8,-1171.4,1539.8,2.8,-1141.2,1550.4,2.8,-1110.8,1560.5,2.82,-1080.4,1570.6,2.82,728,-366.6,1.21,716.7,-336.7,1.21,705.3,-306.8,1.21,694,-276.8,1.21,816.9,-621.6,1.17,806.1,-591.2,1.23,795.5,-560.9,1.23,785,-530.7,1.23,-967.4,2315.4,1.39,-821.4,1665.8,1.17,-772.7,1685.8,1.19,-839.9,1646.9,2.76,-812.1,1658,2.76,-784.2,1669.1,2.76,-756.3,1680.2,2.76,-727.7,1678,-1.93,-1148.4,2293.6,2.95,-1119,2299.5,2.95,-1089.5,2305.3,2.95,-961.6,1107,-2.13,-949.3,1078.9,-1.98,-937.3,1051.4,-1.98,-925.3,1023.9,-1.98,-913.4,996.4,-1.98,-901.4,968.9,-1.98,-889.4,941.4,-1.98,-877.4,913.9,-1.98,-865.4,886.4,-1.98,-853.5,858.9,-1.98,-841.5,831.4,-1.98,-829.5,803.9,-1.98,-818,776.1,-1.96,-806.5,748.4,-1.96,-1365.5,1489.1,2.83,-1336.9,1498.4,2.83,-1308,1507.2,2.89,247.6,-766.1,2.82,276.1,-756.8,2.82,304.6,-747.4,2.82,333.1,-738,2.82,361.6,-728.7,2.82,390.1,-719.3,2.82,418.3,-709.4,2.8,446.6,-699.3,2.8,474.8,-689.1,2.8,503,-678.9,2.8,531.2,-668.8,2.8,559.5,-658.6,2.8,405,-457.8,2.8,433.2,-447.6,2.8,461.5,-437.5,2.8,489.7,-427.4,2.8,-1285.3,1460.1,-1.98,-1273.3,1432.6,-1.98,-1261.3,1405.1,-1.98,-1249.3,1377.6,-1.98,-1237.4,1350.1,-1.98,-1225.4,1322.6,-1.98,-1213.4,1295.1,-1.98,-450.5,2122.7,-1.6,-449.8,2100.7,-1.6,-449,2078.8,-1.63,-447.7,2056.8,-1.63,-446.4,2034.8,-1.63,-462.5,2022.8,-.07,-484.5,2021.2,-.07,-504.3,2018.4,-.68,-316.6,1329.4,1.3,-322.5,1350.6,1.3,-329.5,1370.6,1.03,-339.5,1390.6,1.21,-347.2,1411.2,1.21,-354.9,1431.8,1.21,-362.6,1452.4,1.21,-370.3,1473,1.21,-379.5,1490.6,.59,-491.8,1728.5,-.4,-513.2,1721.8,-.2,-534.8,1717.5,-.2,-556.3,1713.2,-.2,-576.5,1705.6,-.38,-596.9,1697.5,-.38,-617.4,1689.4,-.38,-637.8,1681.3,-.38,-658.3,1673.2,-.38,-678.7,1665,-.38,-935.5,1643.4,1.12,-941.3,1665.7,1.61,-940.4,1687.6,1.61,-939.5,1709.6,1.61,-938.6,1731.6,1.61,-937.7,1753.6,1.61,-206.7,1021.8,-2.02,-198.9,1000.9,-1.92,-191.4,980.4,-1.98,-182.7,960.2,-1.98,-174,940,-1.98,-165.3,919.8,-1.98,-157.1,899.3,-1.94,-149.1,878.8,-1.94,-140.7,858.7,-2.02,-131.1,838.9,-2.02,-121.4,819.2,-2.02,-111.6,799.5,-2.04,-101.6,779.9,-2.04,-91.7,760.3,-2.04,-81.8,740.6,-2.04,-71.7,721.3,-2.13,-60,702.7,-2.13,-48.3,684.2,-2.18,-35.8,666.1,-2.18,-23,648.4,-2.24,-9.4,631.1,-2.24,6,616.1,-2.45,22.7,601.6,-2.38,38.6,586.4,-2.38,54.5,571.1,-2.38,70.4,555.9,-2.38,86.3,540.7,-2.38,102.1,525.5,-2.38,115.7,507.6,-2.1,130,491.7,-2.33,145.2,475.8,-2.33,161.1,461.4,-2.52,179.1,448.7,-2.52,197,435.9,-2.52,215,423.5,-2.56,233.4,411.4,-2.56,250.8,397.5,-2.45,267.7,383.4,-2.45,291,360.5,-2.33,307.9,347.2,-2.52,325.8,334.3,-2.52,342.6,319.8,-2.42,359.3,305.8,-2.5,373.4,288.2,-2.1,384.4,269.1,-2.07,394.8,249.7,-2.07,405.4,230.5,-2.11,416.7,211.7,-2.11,429.2,193.8,-2.19,441.5,175.2,-2.05,451.6,155.7,-2.05,461.8,136.2,-2.05,472.2,117,-2.13,484.7,99.5,-2.3,499.4,83.1,-2.3,514.7,67.5,-2.36,530.5,52.3,-2.4,546.8,37.5,-2.4,563.7,24.1,-2.53,581.8,11.5,-2.53,597.9,-4.1,-2.33,612,-21.2,-2.24,625,-39.3,-2.07,634.6,-59.4,-1.97,641.5,-79.5,-2.24,655.2,-96.7,-2.24,670.4,-111.3,-2.54,688.5,-123.8,-2.54,706.6,-136.3,-2.54,724.7,-148.8,-2.54,742.8,-161.3,-2.54,761.5,-172.3,-2.63,780.6,-183.7,-2.51,798.5,-196.7,-2.51,815.8,-210.5,-2.43,832.4,-224.9,-2.43,849.1,-239.3,-2.43,865.7,-253.7,-2.43,882.3,-268.1,-2.43,896.7,-285.3,-2.24,908,-304.9,-1.75,911.9,-326.5,-1.75,915.8,-348.2,-1.75,919.7,-369.8,-1.75,922.7,-391.7,-1.7,925.6,-413.6,-1.7,927.1,-435.7,-1.61,927.9,-457.8,-1.57,927.8,-479.8,-1.57,930.4,-500.8,-1.84,937.6,-521.3,-1.95,945.8,-541.7,-1.95,953.1,-562.5,-1.9,960.2,-583.4,-1.9,968.5,-603.6,-1.96,976.9,-623.9,-1.96,985.3,-644.3,-1.96,993.6,-664.6,-1.96,1002,-684.9,-1.96,1010.1,-705.5,-1.93,1017.8,-726.1,-1.93,1024.5,-747.3,-1.84,1031,-768.1,-1.91,1037.7,-789.5,-1.69,1039.7,-811.6,-1.61,1040.6,-833.6,-1.61,1039.8,-855.8,-1.51,1033.9,-877.5,-1.27,1027.4,-898.5,-1.27,1020.9,-919.5,-1.27,1014.5,-940.5,-1.31,1008.8,-961.7,-1.31,1003.1,-983,-1.31,997.5,-1004.3,-1.31,991.8,-1025.5,-1.31,987.4,-1046.9,-1.37,983,-1068.5,-1.37,980.8,-1089.9,-1.55,980.2,-1111.9,-1.55,979.7,-1133.9,-1.55,979.1,-1155.8,-1.55,978.5,-1177.8,-1.55,976.2,-1199.9,-1.44,973.3,-1221.8,-1.44,971.5,-1243,-1.67,973.7,-1264.9,-1.67,978.3,-1286,-1.82,-840.9,2020.3,2.56,-819.9,2026.8,2.72,-803.3,2039.5,2.33,-346.5,1305.6,2.44,-326.6,1316.1,2.77,-508.5,2005.1,-1.57,-507.1,1983.4,-1.66,-505.2,1961.5,-1.66,-503.2,1939.6,-1.66,-501.2,1918.1,-1.84,-797.3,2049.2,2.11,-783.9,2076.1,1.88,-496.8,1894.4,-1.65,-395.2,1905.7,-1.7,-313.1,1969.6,.08,-333.3,1967.4,-.53,-350.3,1954.4,-.74,-366.7,1939.6,-.68,-385,1925.5,-.18,-74.6,1882.2,-.13,-96.4,1879.4,-.13,-118.2,1876.6,-.13,-140.1,1873.8,-.13,-161.9,1871,-.13,-183.7,1868.2,-.13,-205.5,1865.4,-.13,-227.3,1862.6,-.13,-249.2,1859.8,-.13,-271,1857,-.13,-292.8,1854.2,-.13,-314.6,1851.4,-.13,-336.6,1856.5,.42,-356.7,1865.3,.42,-376.9,1874.2,.42,-395.1,1887.4,.68,-493,1871.5,-1.83,-490.5,1849.2,-1.66,-488.6,1827.3,-1.66,-486.7,1805.4,-1.66,-484.9,1783.5,-1.66,-483,1761.6,-1.66,-480.5,1739.8,-1.69,-477.9,1717.9,-1.69,-471.5,1698.2,-2.13,-459.9,1679.5,-2.13,-449.8,1659.7,-1.98,-441,1639.5,-1.98,-432.2,1619.2,-1.93,-424.5,1598.6,-1.93,-416.9,1578,-1.93,-409.2,1557.3,-1.93,-401.5,1536.7,-1.93,-393.8,1516.1,-1.93,-386.2,1495.5,-1.93,-487.4,1884.9,3.05,-465.5,1887,3.05,-443.6,1889.2,3.05,-421.7,1891.3,3.05,-399.8,1893.4,3.05,-399.2,1475.9,-1.93,-391.4,1455.3,-1.93,-383.6,1434.7,-1.93,-375.8,1414.1,-1.93,-368,1393.5,-1.93,-360.3,1373,-1.93,-356.3,1362.7,-1.94,-348.4,1342.2,-1.94,-340.4,1321.5,-1.85,-482.9,703.8,2.79,-462.2,711.3,2.79,-372.9,2504.6,1.69,-370.2,2526.4,1.69,-369.2,2547.9,1.52,-367.6,2570.3,1.74,356.9,317.7,2.06,367.3,337.1,2.06,377.7,356.5,2.06,388.1,375.9,2.06,398.5,395.2,2.06,409,414.6,2.06,419.4,434,2.06,429.8,453.4,2.06,440.2,472.8,2.06,450.6,492.1,2.06,461,511.5,2.06,471.4,530.9,2.06,481.9,550.3,2.06,492.3,569.7,2.06,502.7,589,2.06,513.1,608.4,2.06,523.5,627.8,2.06,-608.1,1754.9,-2.07,-595.7,1739.2,-2.76,-575,1734,-2.98,-553.3,1728.1,-2.63,-177.7,-285.9,-.53,-193.3,-298.9,-1.11,-203,-318.6,-1.11,-212.7,-338.4,-1.11,-222.4,-358.1,-1.11,-232.1,-377.9,-1.11,-241.8,-397.6,-1.11,-251.5,-417.4,-1.11,-261.2,-437.1,-1.11,-270.9,-456.8,-1.11,-280.6,-476.6,-1.11,-290.4,-496.3,-1.11,-300.1,-516.1,-1.11,-311.7,-536.1,-.46,-331.4,-545.9,-.46,-351.1,-555.7,-.46,-370.7,-565.5,-.46,-390.4,-575.4,-.46,-410.1,-585.2,-.46,-429.8,-595,-.46],Uh={origin:[43.9643,28.6431],kx:80125.0736067588,kz:110574,buildings:[[17.6,-720.8,2201.1,-724.2,2200.4,-729,2212,-735.2,2219.6,-743.5,2223.7,-753.1,2225,-764.1,2221.6,-770.3,2214.1,-776.5,2200.4,-776.5,2177.2,-720.1,2177.2],[6,-922,1851.8,-923.1,1854.4,-920.9,1867.2,-919,1870.6,-914,1870.7,-911,1868.4,-912.7,1857.2,-915.5,1857.7,-917.1,1850.5],[7.6,-681.9,2176.2,-682.2,2190,-661.2,2190.5,-656.5,2190.6,-656.2,2176.7],[10.7,-856.7,1888.1,-829.4,1900,-835.2,1913.3,-862.6,1901.3],[7.7,-1185.3,1923.8,-1174.5,1927.2,-1178.9,1941,-1189.7,1937.6],[6.9,-1032.2,2018.8,-1018.1,2023.3,-1021.8,2034.7,-1035.9,2030.2],[5.9,-1167.1,1879.4,-1158.5,1882,-1163.4,1898.3,-1172.1,1895.6],[7.7,-1061.1,1912,-1049.5,1915.9,-1055.8,1934.4,-1067.4,1930.5],[10.5,-897.9,1881,-879.1,1889.3,-873.6,1877,-862.8,1881.8,-873,1904.7,-902.6,1891.6],[7.9,-1143,1936.6,-1131,1940.1,-1135.1,1954,-1147.1,1950.5],[6.5,-674.4,1508.4,-661.8,1513.2,-665.4,1522.3,-678,1517.5],[14.6,-864.7,1715.4,-850.7,1722.3,-856.5,1733.9,-852.1,1736,-848.7,1729.3,-831.7,1737.6,-833.4,1741,-811.6,1751.8,-807.1,1742.8,-794.6,1748.6,-805.6,1771.5,-815.4,1766.2,-817.7,1771.3,-841.9,1760.9,-839.7,1755.8,-853.8,1748.3,-855.3,1745,-874.7,1735.5],[10.3,-1081.2,1940.5,-1048,1949.4,-1050.2,1957.8,-1074.8,1951.3,-1079.1,1967.2,-1087.8,1964.9],[5.5,-1145.2,1906.9,-1126.1,1912.2,-1129.6,1924.6,-1148.7,1919.3],[6.5,-1128.8,1942,-1116.3,1945.6,-1120.4,1958.7,-1132.6,1955.2],[7.7,-1013.9,1716,-1001.9,1719.8,-1009,1742.2,-1021.1,1738.4],[11.9,-781.4,1794,-767.9,1799.9,-778.8,1824.9,-776.5,1825.9,-780.8,1835.9,-798.5,1828.2,-793.8,1817.7,-792.1,1818.4],[7.7,-996.2,1785.7,-991.4,1781.2,-974,1786.8,-977.9,1797.6,-995.1,1791.9],[10.2,-809.4,1660,-771.5,1675.3,-776.7,1688.2,-814.6,1672.8],[8.4,-1040.9,1709,-1017.8,1716,-1022,1729.8,-1045.1,1722.9],[6.3,-1198.9,1918.9,-1188.9,1922,-1193.4,1936.7,-1203.5,1933.6],[7.7,-1171,1928.9,-1166.6,1914.8,-1161.3,1916.4,-1165.8,1930.5],[7.5,-994.5,1856.1,-982.6,1858.3,-986.3,1877.7,-998.2,1875.5],[6.6,-988.3,1813,-975.1,1817.7,-979.6,1830.4,-992.8,1825.7],[10.1,-889.1,2011.9,-871,1972.2,-857.9,1978.5,-876.8,2019.8,-875.1,2020.6,-870.9,2018.4,-866.4,2020.6,-863.8,2024.1,-869.2,2036.1,-906.7,2018.6,-902.2,2009,-897.1,2007,-892,2009.2,-890.7,2013.5,-889.9,2013.8],[6.8,-1157.5,1932.9,-1145.4,1936.8,-1149.7,1949.8,-1161.7,1945.9],[6.2,-641.5,1612.6,-628.4,1617.7,-633.1,1629.7,-646.2,1624.6],[11.2,-625.2,1639,-587.5,1653.7,-591.1,1662.7,-628.8,1648],[14.8,-705.2,1699.9,-689.7,1669.5,-684.5,1668.3,-665.6,1676.4,-667.6,1681.5,-662.2,1683.4,-675.3,1718.6,-687.8,1713.3,-685.6,1708],[7.5,-1211.1,1912.9,-1201.1,1916,-1206.6,1933.4,-1216.6,1930.3],[6.3,-1011.2,1680.6,-994,1686.6,-1000.9,1707.1,-1011.1,1704.1,-1007.1,1691.1,-1013.8,1688.7],[13.2,-760,1680.1,-733.5,1690.2,-719.4,1653.5,-705.9,1658.7,-720.8,1697.4,-727.5,1694.8,-731.4,1705.1,-764.7,1692.4],[4.5,-1198.7,1872.3,-1187.3,1875.8,-1191.9,1890.2,-1203.2,1886.7],[6.8,-1085.6,1903.7,-1076,1906.6,-1080.1,1920.2,-1089.7,1917.4],[6.7,-993.2,1759.6,-970.4,1765.6,-972.6,1773.8,-995.4,1767.8],[5.7,-1115.9,1900.1,-1103.6,1904,-1107.3,1915.8,-1119.6,1912],[17,-842.7,1684.5,-801.9,1700.3,-809.8,1719.9,-820.2,1715.9,-822.9,1722.9,-848.9,1711.2,-844.2,1700.1,-847.9,1698.2],[7.5,-799.2,1717.8,-777.4,1727.8,-786.6,1747.6,-787.8,1750.1,-809.5,1740.1],[6.3,-757.2,1640.5,-745.9,1644.6,-751.5,1659.9,-762.8,1655.8],[10.1,-1052.8,1686.5,-1040.6,1689.8,-1048.1,1717.3,-1060.3,1714],[7.6,-1079.7,1742.7,-1063,1747.8,-1067.4,1762.2,-1084.1,1757.1],[7.9,-836,1653.1,-824.1,1657.5,-826.7,1664.8,-838.7,1660.4],[7.9,-721.5,1643.1,-701,1650.9,-703.7,1657.9,-724.2,1650.1],[7.8,-617,1528.4,-602.6,1534.1,-605.3,1541,-619.8,1535.3],[6.9,-605.1,1493.6,-577.9,1504.5,-580.2,1510.1,-597.8,1503.1,-599.4,1507.2,-609.1,1503.4],[4.7,-603.9,1482.5,-591.1,1487.7,-594.2,1495.4,-607.1,1490.3],[11.4,-611,1513.4,-576.2,1528,-578.2,1532.7,-586.1,1539.7,-591.1,1537.6,-589.1,1532.2,-614.5,1522],[17.1,-445.8,2429,-419,2429.4,-418.9,2425.2,-409,2425.4,-409.5,2463.5,-403.7,2463.6,-403.9,2475.5,-446.5,2474.9],[25.7,-444.2,2505.7,-419.7,2506.7,-419.5,2501.8,-405.6,2502.4,-407.1,2540.1,-397.2,2540.5,-398.3,2567.6,-454,2565.4,-453.6,2555.9,-456.5,2555.8,-456,2543.6,-450.5,2543.8,-449,2505.5],[7.8,-428.2,563.8,-396.5,564.9,-396.7,572.4,-428.5,571.3],[6.4,-426.2,378.4,-415.2,383.4,-422.7,399.8,-433.8,394.8],[5.5,-703.7,1552.1,-694.9,1555.1,-699.8,1569.6,-708.6,1566.6],[5.2,-1245.1,1832.5,-1234.4,1835.1,-1236.7,1844.5,-1247.4,1841.9],[6.7,-637.6,1184.6,-629,1187.6,-636.3,1208.2,-644.9,1205.2],[5.3,-810.3,1550.1,-791,1557.4,-793.4,1563.7,-812.7,1556.4],[7.1,-1195.2,1659.5,-1183.6,1662.7,-1188.6,1680.8,-1200.2,1677.6],[6.8,-1114.1,1498.2,-1103.8,1502.3,-1108.5,1514.1,-1118.8,1510],[5.8,-884.3,1684.6,-874.9,1686.7,-879,1704.8,-888.5,1702.7],[12.8,-557.2,1549,-479.4,1575.3,-487.6,1594.6,-546.4,1572.9,-544.5,1567.6,-561.8,1561.7],[7.8,-376.6,1158.4,-363.8,1163.3,-370.7,1181.2,-383.5,1176.3],[7,-1536.7,1927.7,-1516.7,1935.1,-1519.9,1943.6,-1539.9,1936.1],[21.7,-1125.7,1824.6,-1113.7,1828.3,-1118.5,1843.6,-1130.5,1839.9],[9,-269.9,990.5,-238.4,991.4,-238.7,1003.2,-249.7,1002.9,-249.8,1006.6,-270.4,1006],[6.2,-375.6,600.7,-364.4,601.1,-364.9,613.1,-376,612.6],[6.4,-1092.2,1821.5,-1081.5,1824.9,-1086.1,1839,-1096.8,1835.5],[6,-401.9,986.1,-391,986.3,-391.5,1012.1,-402.5,1011.9],[6.4,-1293.2,1888.8,-1286.5,1890.7,-1291.6,1907.9,-1298.2,1906],[7.4,-497.5,557.6,-491,559.9,-494.2,568.6,-500.7,566.2],[5.3,-1148.4,1853.6,-1137.5,1856.4,-1140.8,1869.4,-1151.8,1866.6],[4.7,-300.9,701.7,-288.9,702.5,-289.6,711.9,-301.5,711.1],[7.4,-1294,1677,-1284.4,1680,-1289,1694.7,-1298.7,1691.7],[6,-700,1593.5,-685.7,1599,-689.3,1608.2,-703.6,1602.7],[5.9,-614,1261.1,-599.9,1266.4,-602.8,1274.2,-617,1268.9],[5.8,-1231,1883.7,-1220.9,1886.4,-1224.1,1898,-1234.2,1895.2],[7.2,-93.1,493.1,-81.8,497,-88.9,517.9,-100.3,514.1],[7.3,-1238.7,1520,-1225.8,1523.6,-1228.3,1532.3,-1241.2,1528.7],[7.4,-390.5,438,-372.7,439.1,-373.3,449.8,-391.1,448.7],[7.9,-1261.7,1601.8,-1248.6,1605.2,-1251.1,1614.7,-1264.2,1611.3],[7.8,-312.9,561.9,-299,561.7,-298.8,575.3,-312.7,575.5],[6.4,-315.3,1150.1,-302,1155.9,-309.2,1172.3,-322.5,1166.5],[7.2,-1438.5,1905.5,-1428.4,1908.3,-1431.8,1920.7,-1441.9,1918],[5.6,-432.6,1213.8,-421.9,1218.3,-426.9,1230,-437.6,1225.6],[7.4,-1320.8,1869.6,-1307.6,1873,-1314.5,1899.8,-1327.8,1896.4],[5.7,-1177.6,1791.2,-1166,1794.6,-1169.9,1807.7,-1181.5,1804.3],[4.5,-252,973.7,-227.4,975,-227.9,985.7,-252.6,984.4],[10.2,-1324.1,1669.1,-1312.6,1672.6,-1319.8,1695.4,-1318,1695.9,-1320.6,1704.1,-1336.4,1699.2,-1333.5,1690.2,-1331,1691],[5.5,-734.1,1481.4,-723,1485.5,-727.5,1497.8,-738.7,1493.8],[4.9,-312.1,716.4,-297.1,716,-296.7,727.9,-311.8,728.3],[5.2,-436,399,-425.1,403.2,-432.4,421.8,-443.4,417.5],[5.9,-720.8,1565.1,-709.5,1568.8,-713.5,1581.4,-724.9,1577.8],[7.3,-275.7,1095.4,-265.3,1099.5,-269.7,1110.6,-280.1,1106.5],[6.3,-1290.2,1568.1,-1279.2,1571.5,-1283,1583.4,-1293.9,1580],[4.9,-817.8,1566.7,-796.8,1574.6,-799.2,1580.9,-820.2,1573],[4.7,-328.4,467.2,-315.1,467.4,-315.4,484.7,-328.7,484.5],[6.2,-1080.5,1834,-1069.7,1837.2,-1073,1848.1,-1083.7,1844.9],[5.8,-1125.3,1526.8,-1112.8,1530.6,-1116.5,1542.3,-1128.9,1538.5],[6.1,-1212.1,1527.6,-1200.3,1531.5,-1202.7,1538.8,-1214.5,1535],[7.8,-328.2,1252.4,-313,1255.8,-315.1,1265.4,-330.4,1262],[7.5,-290.6,1014,-281.4,1017.2,-287,1033.1,-296.2,1029.9],[7.6,-1252.9,1901.6,-1242.8,1904.6,-1247.8,1921.4,-1257.9,1918.4],[9.5,-224.6,549.8,-199.9,550.4,-200.3,563.8,-225,563.2],[4.9,-469.7,726.2,-456.6,729.2,-458.7,738,-471.8,735.1],[6.3,-1308.2,1888.4,-1297.9,1891.3,-1302.4,1906.8,-1312.7,1903.8],[6.1,-1326.5,1834.1,-1315.6,1837.1,-1318.8,1848.9,-1329.8,1846],[6.4,-1308.4,1672.7,-1299.2,1675.5,-1303.5,1689.8,-1312.8,1687],[7.8,-353.5,1059.8,-341,1063.8,-344,1072.7,-356.4,1068.6],[5.7,-1064.8,1597.1,-1052.1,1600.7,-1056.1,1614.2,-1068.7,1610.6],[4.7,-715.5,1478.2,-701.7,1483.1,-705.5,1493.5,-719.2,1488.6],[6.6,-513.5,1254.9,-497.2,1261.5,-502.5,1274.7,-518.8,1268.1],[6.7,-1046.1,1830,-1035.4,1833.2,-1040,1848.4,-1050.7,1845.2],[7.8,-394.7,1200.8,-391.6,1193.8,-383.2,1197.4,-386.3,1204.4],[6.4,-1101.5,1648.2,-1092,1651,-1095.3,1662.1,-1104.8,1659.3],[4.8,-265,760.8,-252.6,761,-252.7,769.9,-265.2,769.7],[5.3,-1287.8,1554.3,-1274.7,1558.3,-1278.2,1569.5,-1291.3,1565.5],[6.2,-390,451.8,-379.5,452.1,-380.1,467.4,-390.6,467],[6.1,-1192.8,1976.4,-1185.7,1978.5,-1190.7,1995.7,-1197.7,1993.6],[4.7,-411.2,435.4,-398.1,436.5,-399.3,450.7,-412.3,449.6],[5.9,-1269.2,1807.2,-1258.7,1810,-1263,1826.3,-1273.5,1823.5],[6.2,-1360.6,1927.5,-1346.7,1931.1,-1349.5,1941.9,-1363.5,1938.3],[7,-1265.4,1740.1,-1254.9,1742.9,-1257.8,1753.6,-1268.3,1750.8],[5.5,-457.5,475.9,-443.5,481.2,-448.2,493.2,-462.1,487.8],[6.7,-678.6,1543.4,-661.4,1549.8,-664.6,1558.3,-681.8,1551.9],[6.5,-1068.2,1513.6,-1057.1,1516.6,-1060.5,1529.1,-1071.6,1526.1],[6.4,-1117.4,1862.9,-1095.8,1868.9,-1099.3,1881.5,-1121,1875.6],[7.6,-531.9,1388.1,-521.2,1391.3,-524.8,1403.3,-535.5,1400.1],[5.6,-295.8,684.9,-283.8,685.5,-284.4,697.5,-296.4,696.8],[6.6,-428.2,639.6,-417.7,640.2,-418.2,648.1,-428.7,647.5],[5.2,-420.8,1237.9,-411.8,1241.5,-417.7,1256,-426.7,1252.4],[7.8,-313.4,1075.8,-305,1079,-309.7,1091,-318,1087.8],[7.6,-1028.3,1558.1,-1015.5,1562.6,-1019.3,1573.5,-1032.2,1569],[7.5,-386,1180.5,-377.2,1184.3,-379.6,1189.6,-388.4,1185.8],[5.4,-567.7,1252.8,-546.9,1260.5,-549.7,1268,-570.5,1260.3],[6.9,-1189.4,2133,-1179.3,2136,-1182.1,2145.2,-1192.1,2142.2],[5.3,-669.9,1195.8,-657.9,1200.3,-661.5,1209.8,-673.5,1205.3],[5.8,-1059,1827.6,-1048.7,1830.8,-1053,1844.5,-1063.3,1841.3],[7.2,-1078.5,1657.2,-1061.8,1661.7,-1064.4,1671.4,-1081.2,1666.9],[4.7,-455.8,450.1,-447,454.1,-452.8,466.6,-461.6,462.5],[6,-1020,1529.6,-1008.8,1532.8,-1012.3,1544.8,-1023.5,1541.6],[4.5,-1282,1896.3,-1272.2,1899.2,-1276.9,1914.6,-1286.7,1911.6],[6.3,-1118,1997.2,-1101.5,2001.9,-1104.4,2012.1,-1120.9,2007.4],[7.9,-1290.2,1711.7,-1278.8,1714.9,-1287.8,1746.4,-1299.1,1743.2],[8.5,-398.9,745.1,-373.6,745.8,-374,758.8,-399.3,758.2],[6.9,-464.8,652.3,-454.3,654.2,-457.3,670.1,-467.8,668.2],[7.4,-311,1017,-303.7,1019.5,-307.9,1031.2,-315.1,1028.6],[6,-1180.4,1979.1,-1165.2,1983.4,-1167.5,1991.8,-1182.8,1987.6],[7.6,-1087.5,1540,-1074.9,1544.5,-1079.4,1557.2,-1092.1,1552.7],[6.2,-1299.9,1843.5,-1286.2,1847.1,-1289.4,1859.1,-1303.1,1855.5],[5.1,-1338.2,1717.9,-1328.8,1720.5,-1332.5,1734,-1341.9,1731.5],[7.7,-432.3,760.1,-419.6,760.6,-420,771.1,-432.6,770.7],[4.6,-566,1265.8,-549.7,1272,-552.4,1279.1,-568.7,1273],[5.8,-928,1550.4,-914.7,1553.9,-917.6,1565.1,-930.9,1561.7],[4.8,-1286.1,1654,-1266.2,1660.2,-1269.5,1670.7,-1289.4,1664.5],[4.6,-511.7,1375.1,-501,1379.6,-504.6,1388.1,-515.4,1383.7],[4.6,-392.3,1193.6,-389,1185.8,-379.3,1189.9,-382.6,1197.6],[5.7,-1214.7,2109.3,-1202.3,2112.5,-1204.4,2120.6,-1216.8,2117.4],[5.6,-310.2,656.9,-294.7,657.2,-294.9,668.9,-310.3,668.7],[7.5,-381.6,716.2,-367.6,716.8,-368.2,728.3,-382.1,727.7],[6.1,-1131.7,2153.4,-1110.3,2159.2,-1113.1,2169.7,-1134.6,2164],[4.8,-536.5,1128.9,-527.1,1132.5,-530.2,1140.6,-539.6,1137],[4.6,-1158.5,1985.5,-1142.9,1990,-1145.7,1999.7,-1161.3,1995.2],[4.9,-383.5,790.3,-368.3,790.7,-368.6,801.4,-383.8,801],[7.6,-462.6,495.5,-447.8,501.1,-451.9,511.9,-466.7,506.4],[7.3,-1185.5,1598.8,-1168.6,1603.9,-1171.3,1612.7,-1188.2,1607.6],[7,-1204.4,1973.4,-1196.3,1975.5,-1198.5,1983.9,-1206.6,1981.8],[7.9,-416.8,449.3,-399,450.7,-400,463.1,-417.8,461.6],[6.9,-678.4,1076.6,-671.3,1079.2,-675.4,1090.3,-682.4,1087.8],[7.8,-1281.8,1736.7,-1269.8,1739.6,-1272.2,1749,-1284.2,1746],[5.3,-349.8,760.5,-331,761.1,-331.4,773.3,-350.3,772.6],[8.5,-1320.8,1616.9,-1292.8,1625,-1295.9,1635.9,-1324,1627.8],[4.6,-342,579.7,-332.8,580.1,-333.4,593,-342.6,592.6],[4.6,-1072.3,1527.6,-1061.4,1531.3,-1065.4,1543.4,-1076.4,1539.7],[4.9,-791.4,1357.8,-777.4,1363.4,-781.5,1373.5,-795.4,1367.9],[11.4,-435.3,714.6,-408.3,714.8,-408.3,726.3,-435.4,726.1],[7.3,-554.6,1235.8,-539.8,1241.1,-544.8,1254.6,-559.5,1249.3],[7.3,-424.9,700.8,-406.2,701.2,-406.5,713,-425.2,712.5],[4.9,-427.5,686.1,-412.9,686.3,-413.1,698.3,-427.6,698.1],[7.2,-774.5,1205,-766.6,1207.5,-770.5,1219.5,-778.4,1217],[5.8,-1197.1,2114.9,-1190.7,2116.6,-1193.2,2125.9,-1199.6,2124.2],[5.9,-310.2,672.5,-295.6,672.7,-295.8,684.9,-310.3,684.7],[7.4,-1110.9,1777.8,-1099.7,1781.2,-1104.5,1796.5,-1115.7,1793.1],[7.2,-387.1,730.4,-374.7,731.1,-375.3,743,-387.8,742.4],[5.1,-1169,1570.9,-1157.7,1574.3,-1161.2,1585.9,-1172.5,1582.4],[5.9,-1061.2,1485.7,-1049.8,1489.3,-1054.1,1502.7,-1065.5,1499.1],[7.7,-330.1,1018,-320,1021,-322.7,1029.9,-332.8,1026.9],[5.4,-826.8,1597.5,-810.5,1603.7,-813.9,1612.5,-830.2,1606.3],[4.5,-1138.6,1990.9,-1123.6,1995.1,-1126.4,2005.2,-1141.5,2000.9],[7.9,-752.6,1109.9,-740.8,1114.5,-745.8,1127,-757.6,1122.3],[8,-397,775.8,-383.5,775.8,-383.5,788,-397,788],[7.7,-304.4,985.7,-290.2,985.7,-290.2,997.4,-304.4,997.4],[5.6,-1211.3,1584.1,-1198.4,1587.9,-1202.1,1600.2,-1215,1596.4],[7.7,-1305,1603.7,-1289.3,1608,-1292.5,1619.6,-1308.2,1615.3],[5.3,-792.8,1520.7,-773,1528,-776,1536,-795.7,1528.7],[7.6,-1284.4,1640.1,-1261.2,1647.4,-1264.7,1658.2,-1287.8,1650.9],[7,-313.2,508.4,-298.2,508.8,-298.6,523.5,-313.6,523.1],[7.1,-764.1,1336.3,-747,1342.5,-749.8,1350.2,-766.9,1344],[7.3,-316.2,691.5,-300.7,691.7,-300.9,701.7,-316.3,701.5],[6.1,-382.9,685.9,-368.9,686.6,-369.5,698.2,-383.4,697.6],[4.9,-1231.2,2104.9,-1217.9,2108.7,-1220,2115.9,-1233.3,2112.1],[5.4,-216.9,629.9,-205.9,629.7,-205.7,642.8,-216.6,643.1],[8.5,-1166,1750.7,-1155.1,1754.1,-1163.2,1780,-1174.2,1776.6],[5.2,-266.8,927.3,-251,927.7,-251.3,937.9,-267.1,937.5],[5,-388.2,700.7,-370.8,701.1,-371.1,712.3,-388.6,711.8],[4.6,-899.2,1739.6,-887.4,1745,-892.4,1755.7,-904.2,1750.4],[5.8,-535,986.2,-521.5,991.3,-524.7,999.7,-538.2,994.6],[5.6,-674.4,1060.3,-646.5,1072,-649.7,1079.3,-677.5,1067.6],[5.3,-1174,1585,-1163.4,1588.2,-1166.9,1599.5,-1177.5,1596.3],[7.6,-266.2,627.8,-254.4,628,-254.6,641,-266.4,640.8],[6.6,-278.2,1024.6,-269.2,1027.2,-273,1040.4,-282,1037.8],[6.7,-760.5,1128.8,-746.8,1134.1,-749.6,1141.4,-763.4,1136.1],[4.6,-685.3,1385.6,-672.9,1390.8,-677,1400.8,-689.5,1395.6],[6.3,-1046.8,2068.2,-1026.8,2074.4,-1029.1,2081.7,-1049.1,2075.5],[4.8,-422.2,624.7,-411.3,624.9,-411.5,636.4,-422.4,636.2],[5,-759.5,1212.6,-750.7,1215.8,-755.2,1227.9,-764,1224.8],[6.7,-181.5,714,-166.5,714.9,-167.4,731.3,-182.4,730.4],[7,-1294.9,1590.5,-1284.8,1595,-1289.5,1605.4,-1299.6,1600.9],[5.5,-608.7,1413,-603.3,1415.2,-607.3,1425.2,-612.7,1423.1],[6.9,-725.6,1327.9,-707.8,1334.7,-711.3,1343.6,-729.1,1336.8],[6.9,-318.7,920.3,-302.4,921.3,-303.2,932.9,-319.5,931.9],[7.2,-515,570.7,-501.4,575.6,-505.3,586,-518.8,581.1],[4.6,-1097.2,1788,-1085.4,1791.2,-1088.6,1802.8,-1100.3,1799.6],[6,-424.9,669.7,-412.7,670.1,-413.1,681.5,-425.3,681],[7.1,-715,1161.2,-705.2,1164.6,-708.2,1173.2,-718,1169.8],[7.3,-1149.1,1753.5,-1138.1,1756.7,-1147,1786.5,-1157.9,1783.3],[4.9,-326.7,627.3,-314,627.3,-314,640.1,-326.7,640.1],[4.6,-1247.5,1635.7,-1235.3,1639.3,-1238.8,1651.1,-1251.1,1647.5],[7.2,-423.1,841.3,-407.6,842,-408.1,853.3,-423.5,852.7],[7.9,-326.9,1004.8,-315.7,1007.8,-318,1016.3,-329.2,1013.3],[6.1,-906.5,1760.5,-898,1764.4,-902.7,1774.8,-911.3,1771],[6.8,-646.4,1440.1,-626.5,1448,-629.8,1456.2,-649.7,1448.3],[6.4,-471.1,979.1,-459.3,983,-462,991.1,-473.7,987.2],[7.9,-561.5,1371.7,-553.3,1374.5,-556.1,1382.6,-564.2,1379.8],[6.5,-306.1,587.3,-290.6,587.5,-290.7,596.7,-306.3,596.5],[6.9,-1040.1,2039,-1026.4,2043.1,-1028.2,2049.2,-1042,2045.1],[6.6,-839.7,1265.3,-827.9,1269.3,-831.3,1279.1,-843.1,1275.1],[10.2,-1321.1,1639.1,-1293.4,1646.8,-1296.6,1658.3,-1324.3,1650.6],[5.4,-254.1,649.2,-233.6,649.5,-233.8,662.2,-254.3,661.8],[8,-524.3,1671.6,-507.5,1670.7,-506.6,1688.9,-523.3,1689.7],[7.3,-1072.5,2026.4,-1059.9,2027.5,-1060.9,2039.9,-1073.6,2038.9],[7.4,-1039.1,1752.4,-1028.3,1755.6,-1031.5,1765.9,-1042.2,1762.7],[6.5,-305.4,789.4,-288.7,789.9,-289.1,802.7,-305.8,802.3],[4.8,-480.3,525.2,-470.3,529.3,-474.1,538.5,-484.1,534.4],[6.2,-625.4,1190.8,-608.7,1197.2,-613.8,1210.4,-630.5,1204.1],[7.1,-312.3,902.8,-294.3,903,-294.5,916.6,-312.5,916.4],[6.7,-1061.6,1878.4,-1051.3,1882,-1056.8,1897.4,-1067.1,1893.8],[7,-483.7,590.9,-468.6,596.6,-472.4,606.4,-487.5,600.7],[4.5,-1074.6,1808.2,-1083.7,1805.3,-1079.6,1792.4,-1070.4,1795.3],[5.9,-383.8,872.6,-372.7,873.1,-373,882.9,-384.2,882.4],[6.5,-1272.6,1612.2,-1255.2,1617.1,-1258.8,1629.5,-1276.1,1624.6],[7.4,-402.3,1420.4,-392.4,1424.2,-404.1,1453.9,-396.7,1456.9,-404.5,1475.7,-426.2,1467.2,-418.2,1448.4,-414,1450.1],[7.1,-714.4,1040,-694.7,1048.1,-697.4,1054.7,-717.1,1046.6],[6.2,-621.5,1410.5,-610.6,1414.7,-613.8,1422.9,-624.8,1418.7],[7,-297.5,626.9,-283.1,627.1,-283.3,639.9,-297.7,639.7],[4.9,-1228,1613.9,-1218.3,1617.1,-1225.8,1639.4,-1235.5,1636.3],[4.8,-432.7,773.6,-419.8,774.2,-420.3,783.4,-433.2,782.8],[7.4,-656.3,1474.6,-634.2,1482.9,-637.6,1492,-659.7,1483.7],[6,-142.7,650.1,-132.8,650.6,-133.6,668.9,-143.5,668.5],[4.8,-500.4,739.6,-488.6,742.6,-491.5,754.1,-503.3,751.1],[6.5,-1358.7,1739.3,-1348.8,1741.9,-1352.8,1757.1,-1362.7,1754.5],[6.7,-993.4,2032.4,-984.8,2035,-988.7,2047.9,-997.3,2045.3],[5.3,-832.6,1239.1,-816.3,1244.6,-818.7,1251.6,-835,1246],[6.5,-207.9,709.6,-195,710,-195.4,722.8,-208.3,722.4],[7.9,-1043.6,1804.2,-1032,1807.8,-1035.6,1819.2,-1047.2,1815.6],[7.7,-398.9,954.6,-386.9,954.8,-387.2,967.1,-399.2,966.9],[4.6,-491.6,570.9,-483,574.5,-486.8,583.4,-495.4,579.8],[6.3,-1099.5,1605.6,-1085.8,1609.5,-1089,1620.7,-1102.7,1616.9],[6,-543.3,573.9,-537.7,576.4,-547.8,598.2,-553.4,595.6],[6.2,-334.2,745.3,-325.2,745.8,-325.7,757.1,-334.7,756.7],[6.6,-1136.5,1761.8,-1125.4,1765.2,-1131.1,1783.7,-1142.2,1780.4],[5,-327.5,792.2,-309.9,792.4,-310.1,805.7,-327.7,805.4],[7.7,-461.5,532.2,-450.9,536.5,-454.8,545.7,-465.3,541.4],[5.2,-1187,1625,-1173.1,1629.1,-1176.5,1640.6,-1190.4,1636.5],[5.4,-711.6,1136.7,-697.9,1142.2,-702.2,1152.7,-715.9,1147.2],[4.6,-1075.1,1870.9,-1065,1873.9,-1069.7,1889.6,-1079.8,1886.6],[6.6,-482,1462.6,-472.8,1466.4,-480.6,1484.9,-489.8,1481.1],[7.8,-1238.1,1654,-1228,1657.2,-1233.3,1673.6,-1243.3,1670.4],[7.5,-303.6,874.5,-291,875,-291.3,885,-303.9,884.6],[4.6,-1270.2,1628.2,-1256.9,1632.7,-1260.7,1643.9,-1274,1639.4],[7.2,-590,1447.1,-564.1,1457.6,-566.6,1463.9,-592.6,1453.4],[5.8,-1247.1,1501.7,-1236.1,1505.1,-1239.5,1515.6,-1250.4,1512.2],[7.3,-292.2,1055.3,-283.8,1058.3,-292.4,1082,-300.7,1079],[5,-413.5,599.6,-401.3,600.1,-401.8,613.1,-414,612.7],[7.5,-210.3,654.3,-195,654.5,-195.1,663.7,-210.4,663.5],[4.8,-1127,1730.1,-1115.2,1733.5,-1119,1746.4,-1130.8,1742.9],[6.3,-423.8,744.1,-409.5,744.5,-409.8,756.9,-424.2,756.5],[7.8,-1370.5,1924.5,-1364.3,1925.8,-1368.1,1944.2,-1374.3,1943],[5.7,-1056.9,1801.2,-1051.3,1802.9,-1055.3,1816,-1060.9,1814.3],[5.6,-346.6,715.3,-333.5,715.3,-333.5,729.4,-346.6,729.4],[5.9,-1251.6,1689.8,-1241.1,1692.8,-1244.9,1706,-1255.4,1703],[5.5,-237.7,937.7,-225.7,938.4,-226.7,958.2,-238.8,957.6],[6.9,-422,1084,-410.2,1087.8,-413.5,1098,-425.3,1094.1],[5.4,-491.2,537,-477.6,542.5,-481.7,552.3,-495.2,546.8],[5.7,-1150.8,1608.6,-1136.4,1613.1,-1139.6,1623.2,-1154,1618.7],[6.4,-1189.4,1886.4,-1179.7,1889.2,-1184,1903.7,-1193.6,1900.9],[7.4,-778.7,1156.9,-766.7,1161.4,-769.9,1169.9,-781.9,1165.4],[7.5,-1194.5,1637.2,-1180.4,1641.2,-1183.5,1652.1,-1197.7,1648],[5.4,-229.7,711.3,-214.7,711.9,-215.2,723.6,-230.2,723],[6.3,-1292.5,1518.3,-1281,1521.5,-1283.7,1531.2,-1295.3,1528],[7.1,-435.2,915.1,-421,916,-422,931.1,-436.1,930.3],[6.2,-542.4,877.2,-524.4,883.4,-527.5,892.4,-545.5,886.2],[5.9,-381.3,586,-366.8,586.4,-367.1,598.1,-381.7,597.7],[6.2,-1424.1,1739.1,-1413.4,1741.7,-1417,1756.7,-1427.7,1754.1],[4.8,-289.4,1113.6,-274.6,1119.8,-281.8,1136.8,-296.6,1130.6],[6,-1268.1,1852.4,-1258.7,1855.1,-1262.1,1866.6,-1271.5,1863.8],[5.7,-431.3,599.4,-419.7,599.9,-420.2,612.6,-431.8,612.2],[7.7,-465.5,1137.2,-441.6,1147.8,-443.5,1154.5,-468.3,1144.2],[6.8,-1105.1,1621.6,-1091,1625.4,-1093.9,1636.2,-1108.1,1632.4],[7.6,-347.5,641.2,-334,641.2,-334,654.8,-347.5,654.8],[5.6,-1224.3,1662.1,-1204.6,1668.1,-1208.5,1680.8,-1228.3,1674.9],[6.2,-832.6,1608.1,-814.2,1614.7,-817.1,1622.6,-835.5,1616],[7.1,-694.9,1171.4,-682.9,1176.1,-685.4,1182.4,-697.4,1177.8],[7.4,-595.4,1457.3,-567.3,1469.1,-570,1475.5,-598.1,1463.8],[4.5,-350.7,733.2,-337.4,733.6,-337.8,746.1,-351.1,745.7],[5.7,-1235.9,1693.4,-1224.6,1697,-1228.9,1710.3,-1240.2,1706.7],[5.5,-571.8,1593.3,-564.3,1596,-572.9,1619,-580.4,1616.2],[5.9,-342.1,776.2,-330.3,776.7,-330.7,788.2,-342.5,787.8],[6.9,-1450,2127.3,-1437.4,2131.4,-1441.1,2142.9,-1453.8,2138.9],[4.8,-629.2,1436.7,-613.7,1443,-617.3,1451.5,-632.7,1445.3],[4.5,-1091,1870.7,-1082,1873.2,-1085.7,1886.3,-1094.7,1883.7],[4.8,-1282.5,1488.4,-1271.3,1492.5,-1275.3,1503.4,-1286.5,1499.4],[6,-432.7,549.2,-409.2,550.1,-409.5,560,-433.1,559.1],[5.1,-1305.8,1810,-1294.9,1812.9,-1298.4,1825.7,-1309.4,1822.7],[6.5,-597.5,1266,-581.7,1272.6,-584.9,1280.4,-600.8,1273.8],[7,-394.9,600.5,-383.1,601.1,-383.7,612.6,-395.5,612],[7.2,-1025.3,1754.6,-1014.2,1757.5,-1017.6,1770.2,-1028.8,1767.3],[7.4,-1239.6,1912.3,-1228.7,1915.7,-1232.5,1927.8,-1243.5,1924.4],[5.4,-1222.4,1697.9,-1211.5,1701.1,-1215.2,1713.7,-1226.2,1710.5],[7.5,-1252.9,1855.8,-1245.8,1857.9,-1251,1874.9,-1258,1872.7],[7.6,-1163.3,1798.6,-1153.5,1801.3,-1156.7,1812.8,-1166.6,1810],[5.5,-586.4,1549.6,-577.6,1553,-583.4,1567.9,-592.2,1564.4],[6.8,-1263.4,1684.9,-1253.3,1687.9,-1257.9,1703.2,-1268,1700.3],[7.7,-455.2,1121.7,-429.7,1131.9,-432.4,1138.5,-457.9,1128.2],[5.2,-348.1,626.5,-334.4,626.9,-334.8,639.1,-348.5,638.7],[5.5,-636.5,1598.2,-607.2,1609.3,-609.6,1615.8,-639,1604.7],[5.4,-548.1,1338.3,-515.3,1350.4,-518,1357.5,-550.8,1345.4],[6.8,-1428.4,1757.4,-1418.5,1760.2,-1425.4,1784.5,-1435.3,1781.7],[7,-428.1,1008.2,-414.2,1012.3,-417,1022,-431,1018],[7,-470.2,543.3,-461.2,546.5,-465,556.9,-474,553.7],[5.5,-230.2,743.2,-214.1,743.4,-214.2,753.9,-230.3,753.7],[5.8,-1179.3,1848.7,-1167.5,1852.1,-1170.9,1863.6,-1182.7,1860.2],[6,-1407.8,2104.7,-1397.9,2108.1,-1402.8,2122,-1412.6,2118.6],[9.5,-1136.2,1806.8,-1123.4,1810.6,-1131,1836,-1144.1,1832.2],[7.3,-692.3,1250.9,-682.2,1254.3,-689,1274.2,-699.1,1270.7],[6.3,-435.4,933.5,-421,933.7,-421.2,947.3,-435.6,947.1],[7,-1238.9,1859.8,-1231.4,1861.7,-1235.9,1879,-1243.4,1877.1],[5.8,-1056.2,2188,-1044.7,2190.2,-1046.6,2200.1,-1058.1,2197.9],[5.7,-1281,2114.6,-1267.4,2118.3,-1270.5,2129.6,-1284.1,2125.8],[6.3,-407,2215.6,-398.2,2215.4,-398,2231,-406.8,2231.1],[5.1,-489.3,1398.3,-466.2,1407.7,-470.6,1418.2,-493.7,1408.8],[7.3,-475.6,2226.8,-475.4,2245.9,-485.7,2246.1,-486.1,2226.7],[7.5,-580.2,1425.7,-567.7,1430.5,-571.6,1440.7,-584.2,1435.9],[5,-417.2,1321.6,-407.8,1325,-414.2,1342.3,-423.5,1338.9],[7,-341.9,998.7,-329.5,1002.1,-337.9,1032.5,-350.3,1029.1],[6.8,-634.8,2285.5,-625.3,2285.7,-625.5,2301.2,-635,2301.1],[4.7,-1111.4,2250.5,-1089.4,2255.4,-1091.7,2265.6,-1113.7,2260.8],[5.8,-427.3,2272.2,-418.9,2271.9,-418.5,2285,-426.8,2285.3],[5.6,-645.3,1581.1,-641.2,1582.5,-645.1,1594.3,-649.3,1592.9],[7.4,-483.2,1343,-474.7,1346.7,-481,1361.2,-489.6,1357.5],[7.9,-594.1,999.8,-582.9,1004.2,-586.1,1012.5,-597.4,1008.2],[7.1,-609,2395.1,-593.2,2395.3,-593.3,2406.2,-609.2,2406],[7.5,-365.9,1051,-354.5,1055.1,-358.7,1066.5,-370.1,1062.3],[5.5,-479.4,2406.7,-493,2406,-491.9,2385,-478.3,2385.7],[5.9,-571.4,2318.3,-558.1,2315.2,-552.2,2328.2,-571.5,2328],[6.2,-642,2128.5,-617.8,2129.4,-618.3,2141.3,-642.5,2140.5],[7.4,-1112.5,2188.9,-1083.7,2196.1,-1086.2,2205.9,-1115,2198.7],[5.8,-536.2,1074.8,-514.6,1083.1,-517.6,1090.8,-539.2,1082.5],[5,-1500,2070.2,-1486.8,2074.3,-1489.8,2083.8,-1503,2079.7],[7.1,-554.9,2117.2,-546.8,2113.9,-540.2,2129.8,-548.3,2133.1],[5,-533.5,2196,-509.2,2197.9,-510.1,2210,-531.3,2208.4,-534.5,2208.2],[6.3,-1044.3,2110.8,-1025.8,2115.9,-1027.6,2122.6,-1046.1,2117.5],[8.2,-695.1,2138.6,-669.3,2139.7,-669.9,2151.9,-695.6,2150.8],[6.2,-1109,2116.7,-1077.5,2125.5,-1079.3,2132,-1110.8,2123.3],[7.5,-970.1,2329.9,-961.3,2332,-965.5,2349.7,-974.3,2347.6],[6.1,-431.2,2289.9,-422.7,2290,-422.9,2307.1,-431.5,2307],[7.6,-639.2,1563.7,-624.6,1569.1,-628.2,1578.6,-642.8,1573.1],[7.9,-1420.5,2011.1,-1410.4,2014,-1413,2023.1,-1423.1,2020.3],[7.8,-457.9,1358.8,-450.7,1361.8,-457.5,1377.6,-464.7,1374.5],[7.9,-591.9,2185.6,-582.9,2186.1,-584,2206,-593,2205.5],[4.7,-458.7,2387.2,-460.1,2406.4,-467.2,2406,-465.9,2386.7],[4.6,-1038.6,2083.1,-1024.5,2087.2,-1026.4,2093.5,-1040.4,2089.4],[5.3,-431.7,1282,-419,1286.7,-422.1,1295,-434.8,1290.4],[5.4,-407.9,2356.6,-400.4,2356.7,-400.6,2379.4,-408.1,2379.3],[8,-652.6,1650.2,-645.9,1653,-653.2,1670.2,-659.9,1667.5],[6.4,-490.7,1283.4,-474.1,1289.9,-477.2,1297.5,-493.7,1291],[7.8,-468.9,1299.5,-456.1,1304.6,-460.2,1314.9,-473,1309.9],[5.3,-957.6,2379.3,-948.4,2380.2,-950,2395.5,-959.1,2394.6],[7.8,-413.2,2400.5,-403.5,2400.9,-403.9,2412.3,-413.6,2411.9],[4.6,-452.4,1385.4,-442.7,1389.8,-450,1405.8,-459.7,1401.4],[5.7,-667.8,2421.5,-649.7,2421.5,-649.7,2432.7,-667.8,2432.7],[4.5,-661.4,2457.8,-650,2458,-650.2,2468.6,-661.6,2468.3],[6.1,-475,1249.3,-460.1,1255.2,-464.1,1265.1,-479,1259.2],[7.8,-509.4,2384.4,-491.9,2385,-492.2,2393.4,-509.7,2392.8],[6.5,-768.8,1356.9,-757.8,1361,-761.1,1369.7,-772.1,1365.6],[5.1,-605.3,1329.5,-596.7,1333,-599.4,1339.4,-607.9,1335.9],[5.1,-734.9,2417.4,-723.2,2417.6,-723.5,2429.9,-735.1,2429.7],[6.1,-1438.1,2036.9,-1423,2041.5,-1425.3,2049.3,-1440.5,2044.7],[7.2,-624.4,2187.8,-602,2189.3,-602.7,2200.1,-625.2,2198.6],[7.8,-667.3,1642.3,-653.9,1647.6,-656.4,1653.9,-669.9,1648.7],[4.6,-587.5,1442.1,-585,1436,-560.8,1445.7,-563.3,1451.7],[6.5,-1288.5,2142.8,-1271.6,2146.5,-1274.6,2160.3,-1291.6,2156.6],[6,-1387.5,2088.8,-1375.2,2092.7,-1378.8,2103.9,-1391.2,2099.9],[7.2,-533.6,2220.8,-504.9,2221.1,-504.9,2216.3,-471.5,2216.6,-471.7,2232.8,-475.6,2232.8,-475.6,2226.8,-496.6,2226.6,-496.6,2230.9,-533.7,2230.5],[5.8,-436.7,1330.4,-427.3,1333.9,-432.6,1347.9,-442,1344.3],[7.6,-639.4,2215.4,-629.1,2215.8,-630,2235.9,-640.3,2235.5],[7.7,-598,2150.2,-587.9,2150.7,-588.8,2167.3,-598.9,2166.8],[6.3,-410.6,1281.2,-401.2,1284.8,-405.4,1295.3,-414.7,1291.7],[14.4,-760.6,2280.5,-719.9,2280.7,-720.1,2314.6,-760.8,2314.4],[5.5,-1046.1,2273.2,-1030.2,2275.8,-1032.1,2286.8,-1047.9,2284.2],[5.9,-440.7,2223.7,-430.6,2223.8,-430.8,2235.4,-440.9,2235.2],[4.5,-774.3,2429,-762.8,2429.2,-763.2,2447.6,-774.6,2447.4],[6.8,-663.6,2141.4,-648,2142.3,-648.9,2158.4,-664.5,2157.6],[7.8,-424,1350,-411.2,1354,-414.3,1363.8,-427,1359.8],[4.6,-336.8,1061.6,-324.6,1065.3,-327.4,1074.7,-339.7,1071],[7.6,-1095.5,2097.1,-1076.2,2103.2,-1079.1,2112.2,-1098.4,2106.1],[5,-653,2102.1,-637,2102.8,-637.7,2119,-653.7,2118.3],[7.5,-629.9,2273.3,-610.1,2273.3,-610.1,2282.9,-629.9,2282.9],[5.1,-696.4,2320.5,-696.2,2312.2,-677.1,2312.6,-677.2,2320.9],[5.7,-789.7,2454.3,-779.1,2455.2,-780,2465.9,-790.6,2465],[7.8,-702.8,2180.1,-687.8,2180.6,-688.1,2191.1,-703.1,2190.6],[5.8,-410.6,1032.6,-397.6,1037.2,-401,1046.8,-414,1042.2],[6.9,-501,1309.4,-484.3,1316.4,-487.4,1323.7,-504.1,1316.7],[5.5,-609.9,2340.9,-591,2340.9,-591,2350.9,-609.9,2350.9],[5.6,-710.3,1608,-688,1616.7,-690.1,1621.8,-712.3,1613.1],[5.3,-611.7,1566.7,-597.1,1571.9,-601.1,1582.8,-615.6,1577.6],[5.2,-704.3,2456.5,-693.5,2456.5,-693.5,2467.2,-704.3,2467.2],[6.4,-1070.3,2284,-1059,2286,-1061,2297.1,-1072.2,2295.1],[5.1,-466.9,1274.8,-457.4,1278.6,-462.4,1291.1,-472,1287.3],[6.2,-422.9,2232.2,-413.2,2232,-413,2246.2,-422.7,2246.4],[5.4,-482.5,1424.4,-471.8,1428.7,-478.8,1446.1,-489.5,1441.9],[6.1,-672.8,1651.7,-657,1658,-661.6,1669.3,-677.4,1663],[7,-950.8,2345,-937.6,2347.4,-939,2355,-952.2,2352.6],[7.4,-610.4,2410.8,-600.1,2411,-600.5,2431,-610.8,2430.7],[5.7,-1101.3,2224.5,-1089.6,2226.7,-1093.1,2245,-1104.7,2242.8],[7.1,-448.6,2397,-438.9,2397.5,-439.6,2410.4,-449.3,2409.9],[6.7,-1502.1,2101.9,-1482.3,2108.2,-1485.3,2117.3,-1505.1,2111],[7.1,-487.8,1368.8,-468.2,1376.7,-472.3,1386.9,-491.9,1379],[6.4,-695.3,2212.9,-686.3,2213.3,-687,2229.3,-696,2228.9],[4.9,-468.2,1432,-447.7,1439.9,-451.9,1450.6,-472.4,1442.8],[7.8,-498.1,997.2,-490.4,1000.2,-495,1011.8,-502.8,1008.8],[5.3,-1055.5,2144.5,-1036.4,2149.3,-1039.1,2160,-1058.2,2155.2],[4.6,-666.2,2376.5,-649.7,2377.4,-650.2,2385.9,-666.7,2385],[7.5,-1375.7,2078.5,-1366,2081.3,-1368.9,2091.3,-1378.6,2088.4],[6.1,-947,2391.6,-930.5,2395.1,-932.6,2404.9,-949.1,2401.4],[6.1,-437.8,2368.6,-428.2,2368.7,-428.4,2392.8,-438.1,2392.7],[7.2,-1471.6,2037.8,-1461,2040.4,-1463.7,2051.1,-1474.3,2048.5],[5.2,-645.8,2190.4,-629.9,2191.3,-630.5,2202.1,-646.4,2201.2],[4.9,-444,1410.2,-435.2,1413.2,-440.9,1429.4,-449.7,1426.3],[5.2,-607.3,1346.5,-604.3,1339.2,-596.1,1342.4,-599,1349.8],[10,-554.4,2195.6,-536.3,2196.7,-536.7,2202.2,-534.1,2202.4,-534.5,2208.2,-531.3,2208.4,-531.6,2213.4,-555.4,2211.9],[5.4,-616.3,1056.2,-599.6,1062.8,-602.7,1070.7,-619.4,1064.2],[5.1,-1045.6,2100.1,-1030,2104.1,-1031.7,2110.6,-1047.3,2106.7],[5.4,-444.4,1292.3,-432.2,1297.2,-435.8,1305.9,-448,1301.1],[6.4,-647.3,1661.8,-638.1,1665.3,-642.3,1676.2,-651.5,1672.7],[5.5,-1356.3,2127,-1340.7,2132.5,-1342.8,2138.6,-1358.4,2133.1],[9.2,-610.1,2215.6,-582.6,2216.4,-583,2227.6,-610.5,2226.8],[5.7,-654.8,1319.4,-638.7,1325.6,-643.9,1339,-660,1332.9],[7.1,-627.5,2410.6,-617,2410.4,-616.6,2428.9,-627.1,2429.1],[4.6,-435.6,1359.9,-424,1363.8,-427.2,1373.1,-438.8,1369.2],[6.7,-674.2,2357.2,-666,2357.1,-665.8,2374,-673.9,2374.1],[5.9,-455.4,1262.6,-434.2,1271.6,-437.9,1280.3,-459.2,1271.3],[7,-621.4,1662,-614,1664.9,-621.7,1684.1,-629.1,1681.2],[7.7,-788.8,2410.6,-778.2,2411,-778.7,2422.6,-789.3,2422.2],[6.6,-683.2,2423.5,-672.2,2423.9,-672.6,2435.5,-683.7,2435.1],[4.9,-415.6,2330.6,-407,2330.6,-407,2345.2,-415.6,2345.2],[7,-378,1357,-366.3,1361.6,-369.4,1369.4,-381.1,1364.8],[4.7,-700.8,2291.9,-692.6,2291.9,-692.6,2309.6,-700.8,2309.6],[7.2,-632.6,2157.2,-613.2,2157.6,-613.4,2166.2,-632.8,2165.7],[7.3,-1105.9,2284.4,-1094.7,2286.8,-1096.6,2295.9,-1107.9,2293.5],[7,-824.9,2450,-814.1,2450.2,-814.5,2467.2,-825.2,2467],[7.7,-1346.6,2116.1,-1326.8,2122,-1330.2,2133.3,-1350,2127.4],[5.3,-578.9,2220.2,-562.4,2220.8,-562.8,2231.4,-579.3,2230.7],[5.4,-493.7,1291,-485.4,1294.2,-492.7,1312.6,-501,1309.4],[5,-801.8,1344.1,-788.8,1349.4,-792.1,1357.5,-805.1,1352.3],[5.1,-472.6,1328.2,-458.3,1334.3,-462.1,1343,-476.4,1336.9],[8.6,-681.6,2104.7,-658.5,2105.8,-659.2,2119.4,-682.3,2118.3],[7,-1111.4,2306.3,-1096.2,2308.9,-1098.4,2321.4,-1113.6,2318.7],[8.1,-1269.3,2250.4,-1255.5,2253.1,-1259.6,2274.1,-1273.5,2271.3],[5.7,-1301.2,2230.9,-1292,2232.8,-1294.5,2244.6,-1303.8,2242.7],[4.7,-1316.6,2228.9,-1307.6,2230.6,-1309.4,2240.1,-1318.5,2238.3],[5.3,-515.1,1351.4,-496.4,1358.9,-498.8,1364.5,-517.5,1357.2],[11.5,-441.6,2071.2,-441.3,2088.3,-430.4,2089.1,-427.7,2092.8,-423.6,2094.9,-420.4,2094.4,-413.4,2091.3,-410.3,2086.1,-410,2079.5,-411.5,2074.6,-415.2,2068.1,-421,2065.1,-425.7,2065.5,-431.1,2068.3,-433.7,2071.3],[6.5,-1130.1,1582,-1133.6,1592.3,-1146.6,1587.8,-1143,1577.5],[7.6,-1272,1916.2,-1261.4,1919.4,-1259.8,1914.4,-1265.6,1912.6,-1262.7,1903.1,-1267.5,1901.6],[11,-1087.8,1964.9,-1092.7,1982.1,-1050.2,1975.7,-1048.6,1974.5,-1048.7,1966.2,-1051.9,1963.2,-1056.2,1962.6,-1059.9,1964.2,-1061.9,1967.9,-1062.6,1972.2,-1079.5,1974.6,-1079.1,1967.2],[5.4,-1237.3,1903.2,-1228.8,1905.5,-1230.9,1913.7,-1239.5,1911.4],[7.5,-1028.1,1895.6,-1016.2,1900,-1017.4,1911.2,-1029,1906.3],[10.2,-981.6,1930.4,-961.3,1912.4,-976,1899.2,-989.9,1912.3,-989.6,1916.9,-993.6,1920.5,-988.5,1926.7],[6.5,-873.3,2050.2,-878.2,2061.4,-899,2052.4,-894,2041.1],[7,594.5,-39.6,598.7,-36,597.2,-34.3,600.8,-31.2,591.8,-20.8,584,-27.4],[6,600.5,-58.1,604.8,-56,598.8,-43.7,588.5,-48.5,596.1,-64.3,602.1,-61.5],[5.9,129.2,540.9,133.3,545.5,129.7,548.7,125.5,544.1],[6.2,230,446,234.7,446.2,236.6,449.5,232.3,454.8,228.4,454.8,226.5,450],[5,49.5,597,53.4,594,54.4,595.3,57.1,593.3,60,597,57.3,599.1,58.5,600.5,54.6,603.5],[6.4,-1165.8,1930.5,-1161.4,1931.9,-1165.9,1945.6,-1175.4,1942.6,-1171,1928.9],[4.8,-60.8,580.6,-54.8,583.6,-56.9,587.7,-62.9,584.6],[5.2,-61.3,594.4,-55.4,597.4,-57.4,601.5,-63.4,598.4],[7.9,-1162.7,1897.7,-1157.7,1899.5,-1163.3,1915.3,-1168.3,1913.6],[6.5,-60.7,573.9,-54.8,577,-56.8,581,-62.8,578],[5.7,-60.3,567.5,-54.3,570.6,-56.4,574.6,-62.4,571.6],[6.6,-61.6,601.6,-55.6,604.6,-57.7,608.6,-63.7,605.6],[6,-61,587.1,-55,590.1,-57.1,594.1,-63,591.1],[6,-1195.7,1905.7,-1182.7,1909.9,-1184.6,1915.6,-1197.6,1911.3],[6.3,-1157.7,1884.1,-1152,1885.9,-1153.4,1890.2,-1148.4,1891.8,-1150.5,1898.3,-1161.2,1894.9],[7.9,-1112.7,2010.7,-1107,2012.2,-1110.5,2025.1,-1105.1,2026.5,-1107.2,2034.3,-1118.2,2031.4],[7.7,-1094.9,2005.6,-1082.5,2008.6,-1083.7,2013.3,-1089.9,2011.8,-1094.9,2032.6,-1088.4,2034.2,-1089.6,2039.1,-1102.3,2036.1],[6.1,-1125.7,1824.6,-1121.5,1811.2,-1109.5,1814.9,-1113.7,1828.3],[5.3,-492.1,1198.8,-474.4,1206.9,-477,1212.7,-494.8,1204.6],[5.6,-488,1185.7,-481.2,1188.5,-484.3,1195.9,-491,1193.1],[11,-977.6,1133.7,-968.9,1137.4,-967.2,1133.4,-975.8,1129.6],[7.9,-1163.7,1817.2,-1165.2,1822.6,-1158.6,1824.5,-1160.5,1831.3,-1173,1827.9,-1169.5,1815.6],[5.3,-1070.4,1795.3,-1059.4,1798.7,-1063.5,1811.7,-1074.6,1808.2],[6.1,-1093.9,1998.9,-1095.5,2005.5,-1082.5,2008.6,-1081.8,2008.7,-1080.3,2002.1],[9.1,-312,232.6,-317.2,246.8,-294.9,254.8,-289.8,240.5],[5.1,-393.1,294.9,-397.4,304.8,-389.2,308.4,-387.2,303.8,-382.7,305.7,-380.4,300.3],[7.9,-1301.5,1946.6,-1305.1,1958.9,-1288.2,1963.8,-1284.5,1951.5],[5.4,-1111.1,1942.2,-1103.6,1944.3,-1104.6,1948,-1100.1,1949.2,-1103.5,1961.2,-1118.1,1957.1,-1115.8,1948.9,-1113.2,1949.7],[5.8,-1094.9,1947.4,-1099.3,1964.9,-1089.4,1967.4,-1085,1949.9],[5,-422.5,370.5,-411.6,375.5,-415,382.8,-425.9,377.8],[4.5,-395.6,519.3,-374.2,520.2,-373.6,507.9,-395.1,507],[11,-1150.1,1649.9,-1136.5,1654.3,-1134.5,1652.2,-1130.5,1652.5,-1127.9,1654.3,-1127.2,1657.3,-1124.1,1658.3,-1123.6,1661.7,-1121.8,1663.7,-1121.7,1666.7,-1123.1,1668.2,-1125.9,1669.3,-1128.5,1672,-1131.4,1671.1,-1134.2,1672.4,-1137.4,1672.4,-1140.3,1670.7,-1140.8,1668,-1154.6,1663.6],[6.6,-1133.4,1642.5,-1126.9,1644.4,-1128.6,1650.3,-1135.2,1648.4],[7.1,-629.1,2512.8,-625.2,2512.8,-625.3,2516.5,-621.4,2516.5,-621.4,2513.7,-617.6,2513.7,-617.6,2516.5,-613,2516.5,-613,2513.4,-608.3,2513.4,-608.4,2526.1,-613.3,2526,-613.3,2524.7,-625.4,2524.6,-625.4,2526.8,-629.4,2526.8,-629.3,2524.4,-631.8,2524.3,-631.7,2514.3,-629.2,2514.4],[6.1,-657.9,2525.1,-654,2525.1,-654,2528.7,-650.1,2528.8,-650.1,2526,-646.3,2526,-646.3,2528.8,-641.7,2528.8,-641.7,2525.7,-637,2525.7,-637.1,2538.3,-642,2538.3,-642,2537,-654.1,2536.9,-654.1,2539.1,-658.1,2539,-658.1,2536.7,-660.5,2536.6,-660.5,2526.6,-657.9,2526.6],[5.2,-689.9,2517.8,-686,2517.8,-686.1,2521.5,-682.2,2521.5,-682.2,2518.7,-678.4,2518.7,-678.4,2521.5,-673.8,2521.5,-673.8,2518.4,-669.1,2518.4,-669.2,2531.1,-674.1,2531,-674.1,2529.7,-686.2,2529.6,-686.2,2531.8,-690.2,2531.8,-690.1,2529.4,-692.6,2529.4,-692.5,2519.4,-690,2519.4],[9.1,-1005,1880.9,-1012.4,1907.3,-1002.2,1910.2,-999,1910.9,-991.4,1884.8],[4.7,-164.8,799.8,-154.5,800,-154.7,813.4,-165,813.2],[5.5,-187.9,332.1,-175.8,336.4,-179.7,347.2,-191.8,343],[5.8,-1404.9,1472.2,-1395.1,1475.5,-1399.1,1487.3,-1408.9,1484.1],[9.5,-535.2,1315,-514.3,1322.9,-523.1,1346.3,-544.1,1338.4],[5.4,-163.2,584,-148,583.8,-147.8,596.1,-163.1,596.3],[6.5,-743.4,1386,-731.9,1390.4,-737.5,1405,-749,1400.7],[6.5,-225.2,568.6,-204.2,568.8,-204.4,581.6,-225.4,581.4],[5.7,-1338.6,1665.2,-1326.7,1668.3,-1331.4,1685.9,-1343.3,1682.8],[5.5,-1537.3,1455.5,-1527.2,1458.9,-1531.9,1472.6,-1542,1469.2],[6.1,-1524.2,1459.9,-1514.6,1463.2,-1519.5,1477.5,-1529.1,1474.3],[5.9,-706.1,1279.3,-688.6,1285.4,-691.4,1293.5,-708.9,1287.5],[7.3,-1268.4,2033.5,-1254,2036.8,-1257.2,2050.7,-1271.7,2047.4],[6.8,-1263.3,1982.2,-1250.4,1985,-1252.9,1996.3,-1265.7,1993.5],[7.1,-1472.4,1422.8,-1463.9,1425.6,-1467.9,1437.7,-1476.4,1434.9],[5.6,-13.1,310,-2.6,314,-9.8,332.7,-20.4,328.7],[7,-1284.5,1850.5,-1272.6,1854,-1275.8,1864.7,-1287.7,1861.2],[5.8,-113.1,361,-105.5,363.7,-110.1,376.3,-117.7,373.6],[6.5,-119.1,377.5,-114,379.5,-118.9,392.3,-123.9,390.5],[4.5,-1153.3,1517.2,-1141.9,1521.2,-1145.9,1532.6,-1157.3,1528.7],[5.5,-1440.7,1457.2,-1430.2,1461.1,-1434.2,1471.5,-1444.6,1467.6],[6.9,-292.7,658.8,-280.8,659.2,-281.2,673.3,-293.2,673],[6.8,-1109.4,1535.3,-1099.6,1538.6,-1103.6,1550.2,-1113.4,1546.9],[7,-295.7,1133.7,-281.8,1139,-288.8,1157.1,-302.7,1151.8],[8,-1340.5,1884.6,-1329.3,1887.8,-1333,1900.7,-1344.3,1897.6],[4.8,-1499.9,1468.5,-1491.5,1471.5,-1496.2,1484.7,-1504.6,1481.7],[7.9,-806,1384.8,-775.9,1396.2,-778.3,1402.7,-808.5,1391.3],[4.8,-1423.8,1858.8,-1411.6,1862,-1416.5,1880.8,-1428.8,1877.6],[5.1,-1011.6,1488.7,-1000.2,1493.8,-1004.6,1503.5,-1016,1498.4],[5.9,-837.7,1357.9,-828.6,1360.7,-832.8,1374.2,-841.9,1371.4],[5.6,-1118.8,2061.8,-1103.4,2065.7,-1106,2075.7,-1121.4,2071.7],[4.7,-1574.4,1444.6,-1563.9,1448.4,-1569.1,1462.5,-1579.5,1458.8],[6.8,-1339.1,1765.4,-1328,1768.6,-1333.2,1785.8,-1344.3,1782.5],[7.8,-1483.9,1417.4,-1473.5,1420.7,-1478.1,1435.3,-1488.6,1432],[11.6,-431.3,1173.8,-405.7,1184.5,-410.4,1195.7,-436.1,1185],[5.5,-1366,2011.9,-1354.1,2015.6,-1357.8,2027.3,-1369.7,2023.6],[7.3,-1347.1,1791.3,-1336.2,1794,-1339.9,1808.9,-1350.8,1806.2],[7.2,-726.4,1502.8,-707.5,1509.8,-712.3,1522.7,-731.2,1515.8],[9.2,-472.2,1158.5,-448.2,1168.3,-452.9,1179.8,-477,1170.1],[4.6,-1376.6,2042.1,-1362.7,2046.7,-1366.2,2056.9,-1380,2052.3],[4.7,-1375.3,1706.9,-1366.3,1709.5,-1370.1,1722.5,-1379,1719.9],[5.6,-1457.5,1428.6,-1448.9,1431.8,-1453.3,1443.8,-1461.9,1440.7],[8.4,-457.5,1185,-431.8,1195.8,-436.7,1207.3,-462.4,1196.4],[6.6,-252.2,361.5,-238.6,366.2,-239.7,369.3,-235.2,370.8,-236.9,375.7,-241.3,374.2,-241.9,375.9,-255.6,371.3],[6.7,-429.7,1112.8,-420.1,1116.8,-426.2,1131.4,-435.8,1127.4],[5.2,-1340.8,1831.9,-1330,1834.9,-1332.9,1845.1,-1343.6,1842.1],[6.3,-1059.7,1582.4,-1029.6,1591.4,-1031.9,1598.8,-1062,1589.7],[5.3,-729.4,1420.3,-720.3,1423.5,-727,1442.6,-736.2,1439.3],[7.5,-1007.4,1560.4,-993.1,1565.7,-998.7,1580.5,-1013,1575.2],[5.2,-354.8,974.2,-342.2,977.2,-344.4,986.3,-357,983.2],[11.7,-219.6,882.8,-207.8,883.2,-208.7,908.5,-220.6,908.1],[7.5,-1570.2,1872.7,-1549.2,1878.5,-1553.3,1893.3,-1574.3,1887.5],[5.1,-674.4,1525.3,-655.4,1532.5,-658.3,1540,-677.2,1532.8],[6.6,-1363.2,1502.8,-1352.8,1505.6,-1357.3,1522.1,-1367.6,1519.3],[6.7,-525.4,1135.8,-501.8,1145.3,-505.2,1153.6,-528.8,1144.1],[6.9,-659.7,1514.9,-648.4,1519.8,-652.2,1528.3,-663.4,1523.4],[5.7,-229.4,685,-217.6,685.4,-218,699.1,-229.9,698.7],[6.4,-1369.9,1779.5,-1359.7,1782.4,-1364.8,1800.5,-1375.1,1797.6],[6.5,-1363.6,1758.2,-1354.9,1760.9,-1359.9,1776.2,-1368.5,1773.5],[7.9,-806.6,2082.6,-795.5,2083.2,-796.7,2107,-807.7,2106.5],[5.8,-1411.7,1446.7,-1400.5,1450.9,-1404.3,1461.1,-1415.5,1456.9],[4.6,-253,584.8,-239,585.1,-239.2,598.1,-253.2,597.9],[7.2,-1256.5,1578.2,-1242.4,1582,-1245.9,1595,-1260,1591.2],[4.8,-953.8,2101,-943.5,2104.2,-948,2118.1,-958.2,2114.9],[13.6,-1343.8,1576.8,-1328.4,1581.4,-1348,1646.8,-1363.4,1642.2],[6.7,-358.3,1188.4,-344.6,1194.1,-351.3,1210.1,-365.1,1204.4],[9.7,-408.3,1504.5,-396.5,1509.2,-408.3,1538.6,-420.1,1533.9],[5.4,-383.5,952.8,-372.8,953.1,-373.2,971.2,-384,970.9],[8.1,-119.1,317.4,-102.8,322.9,-108.7,340.1,-125,334.6],[4.5,-1369,1532.5,-1358.6,1535.3,-1362.5,1549.9,-1373,1547.1],[4.6,-621.4,1548.8,-611.4,1552.3,-615.6,1563.9,-625.6,1560.4],[5.2,-206.6,910.4,-197.1,914.3,-203.4,929.6,-212.9,925.7],[5.3,-138.5,272.8,-127.8,276.5,-132.9,291,-143.7,287.2],[5.3,-1336.3,1477.8,-1317.6,1483.6,-1321.5,1495.8,-1340.2,1490],[17.2,-549.7,1598.9,-566.3,1646.2,-547.2,1652.7,-537.3,1625.5,-520.5,1631.6,-513.3,1611.8],[7,-429.1,2399,-429.1,2410.3,-415.8,2410.5,-415.4,2404.1],[13.7,-534.9,2106.6,-493.4,2095.1,-491.7,2105.1,-492.9,2136.3,-500.5,2141.2,-524.3,2122.7,-525.2,2115,-533.8,2114.3],[8.3,-429.4,2317.8,-429.1,2335.4,-433.5,2335.4,-433.3,2346.2,-431.4,2346.1,-431.2,2357.2,-424.6,2357.1,-425,2338,-419.9,2337.9,-420.3,2317.6],[11,-535.3,2044.7,-528.4,2039.2,-524.3,2034.7,-517.2,2031.5,-513.1,2043.4,-508.9,2052.2,-524.3,2058.8,-531.4,2055.2],[8,154.6,325.5,175.8,332.8,172.5,342.2,151.3,334.9],[15.1,371.9,184.7,361.8,207.4,307.4,183.5,317.5,160.8],[5.7,437.4,-27.2,452.5,-21.8,446.7,-5.9,431.6,-11.4],[5.3,181.1,219.6,191.1,223.8,181.9,245.7,171.9,241.6],[6.8,156.9,380.9,182.3,406,179.4,408.9,173.8,403.4,169.7,407.5,156,393.9,157.2,392.7,151.1,386.6],[6,-795.6,2085.8,-784.3,2086.4,-785.2,2106.6,-785.5,2110.5,-796.8,2110],[7.7,-235.4,778,-236.2,802.2,-244.5,801.9,-243.7,777.7],[7.8,-856,1846,-848.7,1849.2,-856.8,1866.7,-863.7,1863.4],[8,-832.6,1917.3,-819.1,1923,-824.4,1935.2,-837.9,1929.4],[9.4,-850,1956.2,-856.7,1970.5,-876.6,1961.3,-869.9,1947.1],[5.9,-856.8,1866.7,-861.2,1876,-876,1869,-871.5,1859.7],[5.5,-832.8,1888.5,-815.3,1895.9,-812.2,1888.7,-806.8,1891,-812.7,1904.9,-835.7,1895.2],[8.9,-848.6,1912.4,-836.9,1917.1,-844.3,1935.5,-872.1,1924.5,-868.4,1915.3,-852.3,1921.7],[10.1,-216,502.8,-195.4,502.8,-195.5,514.1,-187.4,514.2,-187.4,532.9,-196.6,532.9,-196.5,524.6,-206.4,524.5,-206.4,512.9,-217.3,512.7],[4.7,-1003.1,1011.1,-993.5,1014.4,-996.6,1023.1,-1006.2,1019.8],[6.6,-824.5,1047.7,-829.2,1059.5,-818.1,1063.9,-813.3,1052.2],[5.7,-964.6,1086,-968,1095.8,-976.2,1092.9,-972.7,1083.2],[6.5,-316.2,428.5,-320.4,440.4,-329.9,437.1,-325.6,425.2],[5.5,-259.8,477.6,-226.6,489,-229.3,496.8,-262.5,485.3],[7.8,-284.1,430.8,-288.5,443.1,-300.2,439,-295.8,426.7],[7,-270.2,442.7,-262,445.9,-268.2,461.5,-276.4,458.3],[7.6,-174.5,545,-145.6,544.8,-145.4,561.4,-174.4,561.7],[5.8,-393.1,294.9,-388.9,284.9,-385,286.6,-389.2,296.5],[6.1,-896.6,1089.4,-900.3,1098.7,-885.6,1104.4,-881.9,1095.1],[6,-403.4,278.7,-410.4,293.1,-418,289.4,-414.8,282.8,-416.5,282,-412.7,274.2],[11.1,-216,502.8,-215.6,500,-225,498.7,-229.6,533.2,-220.2,534.5],[10.3,-54.3,613.9,-53.6,642.4,-66.6,642.7,-67.3,614.2],[11.6,-7.8,491,-19.6,522,-27.8,518.9,-20.8,500.7,-23.9,499.5,-19.1,486.8],[7.4,251.3,319,266,325.5,263.2,331.6,248.5,325.1],[7.1,256.4,305.7,273.9,313.7,270.2,321.6,250.2,312.5,252.4,307.8,254.9,309],[6.1,-1052.5,2272.1,-1053.9,2282.7,-1068,2280.8,-1066.6,2270.2],[9.4,-394.2,2169.8,-394.1,2185.3,-399.7,2185.3,-399.7,2193.5,-409.1,2193.6,-409.2,2185.5,-414.1,2185.5,-414.2,2169.8],[5.3,-162,471.6,-152,475.4,-156.2,486.3,-166.1,482.5],[6.4,-99.3,465.3,-89.6,468.7,-94.2,481.8,-103.9,478.4],[5.6,-177,476.3,-168.4,479.4,-174.6,496.5,-183.1,493.4],[7.8,-215,416.4,-207.9,419.3,-212.5,430.7,-219.7,427.8],[5.5,-77.5,478.6,-69.3,481.3,-74.4,496.6,-82.6,493.9],[6.8,-2,530.9,9,537,3.8,546.3,-7.2,540.2],[6.5,-142.2,493.6,-136.6,495.7,-141.5,508.2,-147.1,506],[6.6,7.7,518.4,17.5,525.2,11.1,534.3,1.3,527.5],[4.7,-137.2,480.7,-124.2,485.2,-128.9,498.4,-142.2,493.6],[7.3,-299.9,476.2,-282.3,476.6,-282.6,493.3,-296,493,-295.8,482.5,-300.1,482.4],[4.6,-212.3,458,-199.9,462.1,-203.4,472.9,-208.2,471.3,-212.1,483.2,-219.8,480.7],[7,-324.7,513.1,-324.9,524.1,-340.7,523.8,-340.5,512.8],[5.6,-374,572.3,-374.2,584.3,-396,584,-395.8,572],[7,-319.8,558,-319.7,569.6,-336.7,569.7,-336.7,558.1],[11.7,-460.9,680.2,-453.2,682.4,-460.5,706.9,-486.7,699.2,-484.8,692.7,-466.2,698.1],[7.1,-1495.9,1840.2,-1484.3,1843.3,-1491.4,1869.9,-1508,1865.5,-1504.2,1851.2,-1499.2,1852.5],[6.4,-1124.7,1554.3,-1109,1559.6,-1112,1568.3,-1127.6,1563],[9.2,-1792.7,1806.7,-1801.6,1833.5,-1790.4,1837.2,-1781.4,1810.4],[6.5,-717.9,1626.8,-703.3,1632.7,-707.1,1642.1,-721.8,1636.1],[10.1,-1196,1455.8,-1203.2,1473.7,-1187.4,1480,-1180.1,1462.2],[7.7,-1697,1772.5,-1706,1797.3,-1696.2,1800.8,-1687.2,1776.1],[10.2,-679.1,1468.5,-685.9,1486.9,-690,1485.4,-695,1498.7,-660.4,1511.6,-656.7,1502.7,-658.4,1498.4,-675.2,1492,-669,1476.4,-669.6,1472.1],[7.7,-1287.9,1964.6,-1291.7,1978.9,-1275.5,1983.2,-1274,1977.3,-1284.1,1974.6,-1281.9,1966.2],[7.8,-1306.5,1564.9,-1293.3,1569,-1296.9,1580.3,-1305.7,1577.5,-1304.5,1573.6,-1308.8,1572.2],[7.5,-1355.8,1880.5,-1359.6,1893.8,-1356.4,1894.7,-1357.4,1898.2,-1349.2,1900.5,-1344.4,1883.7],[6.6,-1422.3,1677.7,-1426.8,1691.1,-1416.3,1694.7,-1411.7,1681.3],[4.9,-654.9,1632.8,-635.2,1641.1,-640,1652.4,-659.7,1644.1],[11,-1391.6,1541.4,-1377.3,1546.1,-1379.9,1554.1,-1394.3,1549.4],[6.5,-1384.4,1692.5,-1390.5,1712,-1382,1714.6,-1375.8,1695.2],[6.6,-690.3,1557.2,-667.8,1566.1,-671.7,1576,-694.3,1567.1],[7.9,-859.4,1590.4,-871.9,1622.6,-859.1,1627.5,-846.6,1595.3],[8.4,-1500.4,1701.8,-1516.1,1737.5,-1505,1742.4,-1489.3,1706.7],[4.9,-1370.8,1874.3,-1374.7,1885.9,-1363.5,1889.6,-1359.6,1878],[5.8,-1343.5,1931.3,-1346.4,1940.8,-1325.2,1947.1,-1322.2,1937.1,-1327.2,1935.6,-1328.1,1938.5,-1338.5,1935.4,-1337.7,1933],[9.3,-739,1742.2,-719.1,1751.8,-727.9,1769.8,-747.8,1760.1],[5.1,-989.5,1575.4,-972.5,1581.5,-976.2,1591.7,-993.2,1585.7],[6,-1294.4,1536.1,-1277.2,1541.2,-1280,1550.6,-1297.2,1545.5],[5,-1212.6,1986.6,-1201.3,1989.6,-1205.1,2003.1,-1210.5,2001.7,-1209.7,1998.8,-1215.5,1997.2],[4.8,-1446,1507.7,-1451.5,1524,-1446.6,1525.6,-1445,1520.9,-1440.2,1522.5,-1436.2,1511],[8.4,-548,1695,-526.2,1698.7,-525.3,1693.7,-506.4,1696.9,-510.4,1720,-551.1,1713],[11.4,-503.1,1695.5,-483.5,1702.3,-480.5,1705.1,-480.5,1707,-483.9,1724.7,-485.6,1726.4,-507.6,1723],[8.6,-511.8,1452.6,-519.1,1471,-491.7,1481.7,-484.4,1463.3],[5.3,-534.6,1382,-552.7,1375.1,-555,1381,-536.9,1387.8],[5.8,-501.9,1280.9,-506.1,1290.9,-497,1294.6,-492.8,1284.6],[7.7,-633.1,1356.6,-603.1,1368.8,-606.2,1376.3,-636.2,1364.2],[6.9,-555.1,1436.9,-560.2,1450,-550.9,1453.7,-545.8,1440.5],[7.8,-749.9,1870.8,-770,1862.4,-775.2,1874.6,-755.1,1883],[5.7,-1016.8,1838.5,-994.8,1843.8,-997.1,1853,-1019.1,1847.7],[5.4,-997,1796.8,-979.4,1803.3,-982.8,1812.3,-1000.4,1805.9],[8.9,-879.1,1735.6,-873.3,1738.4,-872.4,1736.6,-855.3,1745,-858.2,1750.3,-867.9,1746,-874.8,1761.7,-876.7,1760.8,-889.6,1789.6,-892.2,1788.6,-894.1,1792,-901.8,1788.1],[5.3,-330.8,453.4,-331.1,464.6,-347.5,464.1,-347.2,452.9],[6.1,-98.7,394.9,-113.1,389.8,-114.6,393.9,-100.2,399],[6.5,-129.3,412.4,-118,416.3,-122.5,429.1,-131.1,426.2,-129.4,421.4,-132.1,420.4],[6.1,-164.2,225.9,-156.2,228.9,-149.6,211.6,-157.6,208.6],[4.7,-229.7,267,-236.2,284,-245.8,280.4,-239.3,263.4],[4.9,-223.3,277.5,-226.4,286.8,-233.2,284.6,-230.1,275.2],[7.1,-221.8,282.5,-202.3,289.5,-196.6,273.9,-216.1,266.9],[6,-266,250.2,-271.6,266.5,-281.8,263,-276.3,246.7],[4.6,-184.4,251.4,-174.6,255.2,-182.1,274.3,-191.9,270.5],[5,-431.5,518.3,-411.7,519.1,-412.1,529.5,-431.9,528.8],[5.1,-1034.8,1607.9,-1050.6,1603.4,-1053.3,1612.7,-1037.5,1617.3],[5.6,-965.8,1736.1,-977.2,1733.3,-982,1736.5,-983.9,1741.2,-985.2,1747.8,-967.8,1751,-965.2,1742.3,-966.9,1741.6],[13.3,-515.4,1474.7,-528.8,1510,-552.1,1501.2,-557.6,1515.7,-566.5,1512.3,-574,1532.1,-562,1536.6,-554.1,1515.9,-534.6,1523.3,-543.7,1547.2,-556.2,1542.5,-558.3,1548,-534.7,1556.9,-529.6,1543.4,-525.2,1545.1,-516.9,1523.4,-522.3,1521.3,-519.9,1514.9,-509.5,1518.8,-501.9,1498.8,-511.2,1495.3,-504.9,1478.7],[6.2,-1151.1,1854.2,-1164.2,1850.7,-1167.8,1863.8,-1158,1866.4,-1156.8,1861.7,-1153.4,1862.6],[5.9,-807.3,1484.2,-827.4,1475.8,-830.3,1482.7,-810.2,1491],[7.6,-738.8,1363.1,-717,1371.4,-718.4,1375,-714.3,1376.5,-718.3,1386.7,-715.5,1387.8,-718.9,1396.8,-727,1393.7,-720.9,1378,-741.6,1370.2],[7,-840.9,1499.2,-817.9,1508,-820.2,1513.9,-843.2,1505.1],[10.6,-507.7,611.9,-515,632.8,-502.1,637.3,-494.7,616.4],[6.5,-512.4,646.9,-517.3,661.4,-500.5,666.9,-495.7,652.4],[6.8,-497.5,672.1,-500.5,681,-514.9,676.2,-512,667.3],[8,-555.5,901.3,-543,906,-540.9,900.5,-527.2,905.6,-533,920.7,-538.8,918.5,-540.8,923.7,-561.1,916],[5.8,-1154.5,2083,-1146.7,2085.3,-1148.8,2092.4,-1156.5,2090.2],[6.1,-1074.5,2061.8,-1065.2,2063.8,-1067.4,2073.4,-1076.6,2071.4],[7.3,-1486.4,2012.1,-1465.9,2018.7,-1469.3,2028.9,-1489.8,2022.3],[6.7,-690.8,1295.2,-674.4,1301.4,-676.6,1307,-693,1300.8],[5.8,-821.7,1421,-812.7,1425,-814.8,1429.8,-823.9,1425.8],[5.4,-1580.7,2028.2,-1566.9,2032.7,-1570.6,2044.1,-1584.4,2039.6],[5.7,-788.7,1500.6,-773.7,1506.3,-775.5,1511,-790.5,1505.2],[6.7,-1203.6,2157.6,-1195,2160.3,-1197,2166.7,-1205.6,2164],[7.6,-1068.3,1844.2,-1061.9,1846,-1066.4,1861.3,-1072.8,1859.5],[7.9,-683.4,1285.3,-665.6,1292.5,-668.6,1299.6,-686.3,1292.5],[5.3,-1040.3,2046.6,-1028.8,2050.1,-1030.7,2056.2,-1042.2,2052.7],[5.2,-670.2,1260,-662.5,1263.2,-666,1271.6,-673.7,1268.4],[6.3,-1158.2,2094.5,-1149.9,2096.7,-1151.7,2103.6,-1160,2101.4],[6.2,-1245.5,1534.5,-1236.7,1537.4,-1239.4,1545.7,-1248.2,1542.9],[7.6,-1364.7,1675.7,-1356.7,1677.8,-1360.1,1690.7,-1368.2,1688.5],[7.8,-1457.2,2095.9,-1448,2098.2,-1450.4,2108.2,-1459.7,2105.9],[5.2,-1066.9,2248.3,-1053.9,2250.2,-1055.2,2258.8,-1068.1,2256.9],[7.6,-1291,1626,-1283.4,1628.2,-1287,1640.6,-1294.6,1638.4],[8,-1491.2,2025.1,-1461.6,2034.1,-1463.2,2039.4,-1492.9,2030.5],[7.8,-841.5,1424.2,-830.8,1428.8,-833.6,1435.3,-844.3,1430.7],[6.6,-1329.3,2193,-1315.7,2197.5,-1318.8,2206.7,-1332.4,2202.2],[6.3,-1117.1,1848.8,-1103.5,1852.2,-1105.3,1858.9,-1118.8,1855.4],[6.2,-1189.9,2072.2,-1181.6,2074.5,-1183.9,2082.6,-1192.1,2080.4],[5.9,-1032.4,2057.3,-1017.6,2062,-1020.6,2071.2,-1035.4,2066.5],[5.2,-1095.1,1669.2,-1086.4,1671.8,-1088.8,1679.8,-1097.5,1677.2],[6.5,-1203.7,1619.6,-1194.6,1622.2,-1197.8,1633.3,-1206.9,1630.7],[5.3,-597.6,1203.3,-592,1204.8,-596.2,1220.4,-601.8,1218.9],[4.7,-1463.3,1750.7,-1448.6,1754.3,-1450.6,1762.3,-1465.3,1758.7],[6.6,-822.1,1527.6,-824.9,1534.1,-841.2,1527.3,-838.4,1520.8],[5.9,-1255.5,2151.7,-1244.2,2154.4,-1246.3,2163.2,-1257.6,2160.6],[7,-940.7,2087.2,-930.8,2090.5,-933.5,2098.5,-943.4,2095.2],[5.4,-1001.6,2031.1,-995.2,2033.2,-1000.1,2048,-1006.5,2045.9],[6.5,-1182.5,1500,-1174.4,1503.2,-1177.7,1511.6,-1185.8,1508.4],[7.4,-1438.5,1634.8,-1428.8,1638.3,-1433.6,1651.4,-1443.3,1647.9],[7.3,-1089.9,2138,-1081.1,2140.1,-1083.5,2150.6,-1092.4,2148.5],[5.1,-1388.1,2053.2,-1368.2,2059.8,-1370.9,2067.9,-1390.8,2061.4],[5.1,-808.8,1438.4,-793.6,1444.8,-795.9,1450.3,-811.1,1443.9],[6.3,-1080.6,2006,-1072.4,2007.8,-1074.9,2019.4,-1083.1,2017.6],[7.9,-1438.5,2069.1,-1417.9,2075.7,-1420.7,2084.2,-1441.3,2077.7],[6.5,-1424.6,1646.6,-1417.3,1649.2,-1421.5,1661.1,-1428.9,1658.5],[6.8,-1103.4,2065.7,-1070.7,2074.3,-1072.4,2080.8,-1105.1,2072.2],[5.4,-1389.7,2063.8,-1377.5,2067.5,-1379.9,2075.1,-1392.1,2071.4],[5.8,-707,1290.2,-694.4,1294.8,-697.3,1302.5,-709.8,1297.9],[7.3,-807.7,1428.1,-795,1433.7,-796.9,1437.8,-809.6,1432.2],[5.1,-783.8,1492.8,-764.6,1499.8,-767,1506.4,-786.2,1499.5],[6.9,-1364.9,2151.5,-1351.5,2158.2,-1354.5,2164.1,-1367.9,2157.4],[5.1,-1105.9,1819.2,-1094.3,1822.7,-1097.9,1834.5,-1109.5,1831],[5.6,-1223.4,2144.6,-1211.7,2148,-1214.5,2157.5,-1226.2,2154],[4.8,-1193.8,2084.7,-1186.1,2086.8,-1187.9,2093.4,-1195.6,2091.2],[7.9,-1423.3,1606.9,-1414.7,1609.5,-1418.8,1623,-1427.4,1620.5],[7.6,-1500.8,2037.5,-1491.1,2040.5,-1493.9,2049.3,-1503.6,2046.2],[7.7,-1155.6,2243.6,-1134.5,2246.4,-1136.3,2259.4,-1157.4,2256.5],[7.6,-785.5,1481.3,-765.9,1489,-768.3,1495,-787.9,1487.2],[7.8,-1070,2075.2,-1063.3,2075.9,-1064.4,2086.6,-1071.1,2085.9],[6.6,-1368.6,2161.1,-1361,2164.4,-1364,2171.2,-1371.6,2168],[5.5,-1178.4,2075.5,-1170.2,2077.7,-1172.5,2086,-1180.6,2083.9],[7.6,-1136.1,2215.7,-1121.3,2218,-1122.7,2227.2,-1137.6,2224.8],[4.6,-1181.8,2088.4,-1173.8,2090.7,-1175.8,2097.7,-1183.9,2095.3],[7.5,-742.9,1374.8,-728.2,1380.7,-730.9,1387.5,-745.6,1381.5],[5.1,-1028.8,2050.1,-1017.6,2053.8,-1019.6,2059.8,-1030.8,2056.1],[5.9,-1166.6,2079.4,-1158.6,2081.5,-1160.6,2089.1,-1168.7,2086.9],[4.6,-1251.4,1705.7,-1243.9,1708,-1246.6,1717.1,-1254.2,1714.8],[7.9,-1169.7,2091.6,-1161.2,2094,-1163.2,2101.3,-1171.8,2099],[8,-852.8,1516.3,-839.7,1521.7,-842.3,1528,-855.4,1522.6],[7.9,-823,1431.6,-809.9,1437.5,-813,1444.3,-826.1,1438.5],[6.6,-773.9,1454,-757.3,1460.4,-758.9,1464.6,-775.5,1458.1],[6.6,-970.6,2400.8,-947.2,2406.7,-949.3,2414.9,-972.7,2409],[5.8,-952.3,2083.4,-942.1,2086.8,-944.8,2094.9,-955,2091.6],[5.9,-1013,1860.1,-1005.6,1861.6,-1004.4,1855.2,-996.8,1856.7,-1000.1,1872.7,-1014.9,1869.7],[9.9,-1185.6,1860.2,-1195,1857.3,-1190.9,1844.1,-1194.7,1842.9,-1191.9,1833.9,-1183.9,1836.4,-1181.9,1830.2,-1175.9,1832.1,-1180.6,1847,-1181.5,1846.8],[6.9,-1058.5,1780.4,-1062.9,1795.2,-1068.7,1793.5,-1064.4,1778.7],[7.2,-1089.5,1755.9,-1092.8,1767.7,-1087.4,1769.2,-1084,1757.4],[4.5,-1321.1,1754.5,-1308.2,1758,-1311.7,1770.6,-1324.5,1767.2],[7.7,-1128.1,1880.1,-1126.6,1874.9,-1122.2,1876.2,-1123.7,1881.3],[6.7,-1223.4,1747.5,-1227.5,1758.6,-1231.8,1757,-1227.6,1746],[5.3,-1224.9,1798.1,-1228,1810.4,-1239.8,1807.4,-1236.7,1795.1],[4.8,-1239.2,1712.3,-1244,1727.8,-1248.6,1726.4,-1243.7,1710.9],[7.4,-1335.2,1705.2,-1343.5,1702.8,-1342.2,1698.4,-1333.9,1700.8],[4.8,-1290.5,1879.4,-1285.2,1880.6,-1286.5,1887.2,-1291.9,1886.1],[5.1,-1248.8,1749.5,-1252,1760.1,-1258.2,1758.3,-1254.9,1747.7],[5.1,-1094.1,1846.7,-1086.8,1848.7,-1088.4,1854,-1095.6,1852],[7.7,-1301.5,1761.2,-1294.3,1763.4,-1297.5,1773.9,-1304.8,1771.6],[7.3,-1213,1797.7,-1196.7,1802.3,-1200.9,1817,-1217.2,1812.4],[7.6,-1250.3,1827,-1253,1836,-1259.5,1834.1,-1256.9,1825.1],[6.9,-1046.1,1861,-1039.8,1863.1,-1041.4,1867.7,-1047.7,1865.5],[5.5,-1316.4,1814.9,-1309.3,1816.6,-1311.2,1824.4,-1318.3,1822.8],[5.7,-1347.3,1727.6,-1348.2,1731.4,-1353.3,1730.3,-1352.4,1726.4],[5.3,-1239.9,1747.8,-1250.9,1744.9,-1248.6,1736.4,-1242.2,1738,-1240,1729.8,-1235.4,1731],[6.6,-1182.9,1828.2,-1181.2,1822.2,-1178.3,1823,-1176.7,1817,-1172.5,1818.1,-1175.8,1830.1],[6.9,-1061.4,1765.2,-1057.9,1753.3,-1050.5,1755.4,-1050.7,1759.1,-1049.3,1762.4,-1051,1768.2],[6.8,-1033.9,1781,-1030.2,1768.1,-1025,1769.6,-1026.6,1775.3,-1022.5,1776.4,-1024.6,1783.7],[4.7,-1275.3,1884.4,-1264.6,1887.6,-1267.2,1896.3,-1271.7,1895,-1271.1,1893,-1277.3,1891.1],[7.8,-1230.2,1848.8,-1236.4,1846.9,-1232.3,1833.9,-1221,1837.4,-1223.2,1844.5,-1228.4,1843],[5.1,-1195.6,1759.5,-1183,1762.9,-1184.1,1766.9,-1181.3,1767.6,-1183.9,1776.9,-1186.9,1776.1,-1187.6,1778.7,-1200,1775.3],[6.6,-1239.1,1794.8,-1243.2,1808.7,-1255.3,1805.2,-1253.2,1797.9,-1250.1,1798.8,-1249.5,1796.7,-1247.2,1797.4,-1245.8,1792.8],[7.6,-397.4,1316.4,-395.3,1310.8,-392.8,1311.8,-385.2,1291,-380.3,1292.8,-382.4,1298.5,-346.1,1311.6,-350.5,1323.6,-368.1,1317.2,-371.3,1325.8],[5,-389.6,1319.2,-392.2,1326.4,-403.8,1322.3,-401.1,1315],[10.5,-397.8,530.1,-398.3,544.2,-432.4,542.9,-432.1,535.6,-431.9,528.8],[7.7,-397.4,519.6,-388.1,520,-388.6,533.2,-397.9,532.8],[7.6,-464.1,519.4,-445.4,527.1,-448.6,535.1,-467.5,527.6],[8.4,-70.7,618.9,-71,630.2,-98.9,629.5,-98.6,618.2],[5.6,-91.2,667.9,-68,670.6,-66.6,659.2,-89.8,656.4],[8.1,-98.6,618.2,-98.3,606.1,-70.4,606.9,-70.7,618.9],[6.7,-77.1,637,-78.3,650.7,-91.3,649.6,-90.6,641.3,-86.6,641.6,-86.1,636.3],[5.3,-45,603.8,-51.2,610.3,-49.8,623.1,-40.3,630.2,-38.5,623.9,-38.6,618.3,-41.2,610.1],[6.2,-124.5,601.2,-144.7,601.2,-144.7,620.1,-134.8,620.1,-134.8,610,-124.5,610],[5,-457.3,582.7,-463.5,598.6,-468.6,596.6,-471.6,595.5,-465.5,579.6],[6.4,-117.6,583,-117.8,596,-135.7,595.8,-135.5,582.8],[5.1,-373.4,538.4,-374.1,554.9,-362.1,555.4,-361.4,538.9],[5.4,-348.7,234.5,-338.6,205.8,-344.4,203.8,-354.5,232.5],[5.6,-29.4,388.4,-32.9,397.6,-23.9,400.9,-20.4,391.6],[5.3,392.4,27.8,389.2,36.3,376.9,31.8,380.1,23.3],[8,-388.8,233.3,-386.1,226.9,-372.9,231.5,-375.4,238],[6.6,-355.7,209.6,-360.8,221,-368.3,217.7,-363.2,206.3],[6.9,453.7,-198.5,484.2,-187.5,481.2,-179.2,450.6,-190.2],[5.1,-37.1,409.5,-28.1,412.7,-31.4,421.8,-40.3,418.6],[5.7,-330.6,183.1,-323.5,185.6,-331.5,208.3,-338.6,205.8],[4.8,463,-422.7,460.3,-414.6,448.8,-418.5,451.5,-426.6],[5.9,191.1,335.5,199.8,317.9,211.8,323.8,203.2,341.3],[7.3,107,349.9,97.8,375.1,91.2,372.8,100.4,347.5],[6,-25.5,402.1,-28.9,410.4,-35.9,407.6,-32.5,399.3],[5.1,-343.3,178.5,-345.3,184.5,-365.1,178,-363.1,171.9],[8,821.7,-503,842,-495.7,837.5,-483.4,831.9,-485.4,830.6,-482,826.8,-483.3,826,-481.1,815.2,-485],[6.7,-312.3,492.1,-297.3,492.5,-297.7,507.3,-312.7,506.8],[5.4,-17.3,570.6,-12.8,577.3,-19.9,582,-24.4,575.3],[8,-32.6,579.3,-27.1,587.7,-32.5,591.2,-38,582.8],[6.3,-216,436.8,-224.6,433.6,-229.7,446.7,-221,450],[5.7,-215.8,460.2,-222.3,478.2,-233.9,474,-227.4,456],[5,-212.9,433.3,-218.4,448.9,-209.4,452.1,-203.8,436.4],[6,-314.1,424.6,-312,418.3,-325.1,414,-328.3,423.4,-324.7,424.5,-323.6,421.4],[7.3,-357.4,402.9,-364.9,422.9,-369.6,421.2,-368.7,418.7,-371.6,417.6,-365.1,400.1],[5.8,-271.6,394,-272.2,395.6,-266.9,397.4,-268.5,402.1,-273.3,400.4,-274.7,404,-279.7,402.2,-276.2,392.4],[9.2,17,356.2,-2,350.7,-7.1,367.7,12,373.2],[6,-290.3,578.6,-290.3,586.5,-306.2,586.6,-306.2,578.7],[4.9,-311.8,539.3,-286.7,539.2,-286.7,550.6,-311.7,550.8],[7,-281.3,604.3,-281.3,617.1,-299.3,617.1,-299.3,604.4],[5.5,-349.6,549.6,-333.9,549.8,-333.9,558.2,-349.6,558],[9.9,-301.6,601.9,-301.6,616.8,-315.5,616.9,-315.7,581.2,-306.9,581.2,-306.8,602],[4.9,-910.1,1106,-915.9,1122.6,-922.9,1120.3,-917.1,1103.6],[4.8,-919.5,1100.2,-924.8,1113.5,-935.9,1109.2,-930.6,1095.9],[6.1,-899,1121.7,-912,1117.4,-907.5,1103.9,-894.5,1108.2],[7.1,-1382.1,911.9,-1384.7,917.7,-1393.3,913.8,-1390.6,908],[6.2,-1392.8,931.1,-1396.1,940.4,-1405.3,937,-1403.5,932,-1410.1,929.6,-1408.6,925.5],[5.6,203.2,341.3,194.8,358.3,182.8,352.4,191.1,335.5],[5.9,456.8,-439.2,452.5,-427.8,448.2,-429.4,452.5,-440.8],[6.9,443.4,-332.3,439.9,-323.1,413.9,-332.7,417.4,-342],[6.1,289.7,203.9,285.3,215.8,290.6,217.7,295,205.8],[6.7,-806.9,1534.3,-784.3,1542.9,-787.7,1551.7,-796,1548.5,-794.9,1545.5,-809.1,1540.1],[6.9,-650.6,1594.3,-653.8,1603.4,-640.9,1608,-637.7,1598.9],[12,-713.5,1709.9,-735.6,1735.1,-721.5,1742.2,-707.9,1712.7],[7.3,-542.8,1441.7,-527.5,1448,-531.4,1457.2,-539.4,1453.9,-537.8,1449.9,-545,1446.9],[7.6,-622.2,1615.2,-625.4,1623.4,-629,1622,-631.6,1628.6,-621.7,1632.4,-615.9,1617.6],[5.7,-614.4,1667.8,-593.3,1676.2,-596.2,1683.4,-617.3,1675],[6.6,-524.2,1448.5,-513.5,1452.9,-516.2,1459.4,-526.9,1455],[8.6,-628.8,1692.7,-604.6,1702.6,-610.1,1715.9,-605.2,1717.9,-608.3,1725.5,-623.5,1719.3,-619.9,1710.5,-633.8,1704.9],[8.2,-644.9,1653.4,-622.8,1662.6,-630.7,1682.2,-639.6,1678.6,-634.4,1666,-647.9,1660.4],[4.5,-817.6,1300.6,-794.8,1309.3,-797.8,1317,-801.9,1315.4,-803.8,1320.2,-819,1314.4,-816.9,1309,-820.3,1307.7],[8.4,-473,1502.6,-477.8,1514.6,-475.5,1515.5,-486.4,1543,-474.2,1547.8,-458.6,1508.2],[8.8,-891.5,1400.1,-860.5,1414.6,-865,1424.1,-896,1409.6],[7.2,-586.2,1688.3,-571.3,1694.2,-575.2,1703.9,-590.1,1698],[8.3,-804,1323.8,-809.6,1338.5,-804.1,1340.5,-801,1332.5,-768.5,1344.7,-766,1338,-773.3,1335.3,-768.4,1322.3,-773.9,1320.3,-778.8,1333.3],[7.5,-605.9,1684,-588.4,1691.1,-591.2,1698.1,-608.7,1691.1],[9.3,-848.3,1309.1,-854.2,1324.4,-843.1,1328.7,-839.5,1319.3,-828.6,1323.4,-831.9,1332,-826.2,1334.2,-820.6,1319.7],[11.3,-602.6,1701.6,-556.4,1720,-558.1,1723.8,-574.6,1727,-592.5,1732,-608,1726.2,-602.8,1714.2,-607.1,1712.7],[6,-490.2,1681.3,-496.2,1696.1,-480.3,1702.1,-473,1687.7],[6.3,-658.8,1681.4,-637.8,1690.2,-642.7,1701.6,-663.7,1692.8],[9.8,-779.9,1750.7,-786.6,1747.6,-777.4,1727.8,-782.2,1725.6,-780.5,1723.2,-778,1721.9,-775.2,1722.1,-771.3,1723.6,-767.4,1726,-764.8,1729.6,-764,1736.9,-765.7,1740.1,-768.5,1742.6,-771.5,1744.1,-776.4,1743.3],[7.3,-560.2,1473.7,-545.3,1479.7,-553.5,1499.6,-568.1,1493.7,-565.2,1486.6,-555.8,1490.4,-553.8,1485.3,-563.3,1481.4],[8,-696,1744.2,-709.7,1738.3,-722.3,1767.1,-708.7,1773],[6.7,-624.8,1424,-611.5,1429.5,-616.4,1441.4,-629.8,1435.8],[8.3,-394.3,1460,-371.3,1469.3,-379.2,1488.3,-398.9,1480.3,-396.7,1474.8,-393.7,1476,-391.1,1469.6,-397.2,1467.1],[8.4,-266.5,1024.8,-274.4,1046.6,-250.8,1054.9,-247.2,1044.8,-263.8,1039,-259.6,1027.3],[5.6,-326.4,1099.4,-332.4,1115.3,-319.1,1120.3,-314.7,1108.8,-319.4,1107.1,-317.7,1102.6],[6.7,-389.1,819.4,-386.7,819.5,-386.7,815.2,-370.8,815.3,-370.9,823.9,-377,823.8,-377,827.6,-389.2,827.6],[11.8,-228.7,909.1,-230.4,937,-218.5,937.7,-216.8,909.8],[11.6,-456.8,996.4,-477.5,990.2,-483.3,1013.3,-457.9,1020.3,-456.6,1013.9,-475.8,1009,-475.1,1005.8,-471.7,1006.7,-470.4,1001.3,-458.8,1004.7],[7.7,-327.6,814.6,-328,827,-316.3,827.3,-315.9,815],[10,-270.4,917.7,-265,917.8,-264.9,910,-245.4,910.2,-245.5,925.4,-270.5,925.1],[5.7,-320.1,1180.6,-328.2,1201.4,-319.4,1204.8,-312.5,1187.1,-316.5,1185.6,-315.3,1182.4],[9.1,-353.8,942.9,-343,943.4,-342.5,930.7,-325.8,931.4,-326.7,953.2,-354.2,952.1],[6.8,-395.2,916.5,-404,916.2,-403.5,905.7,-368.3,907.2,-368.7,917.4,-377.8,917,-377.6,912.4,-395,911.6],[4.8,-437.2,972.2,-440.7,983.6,-424.8,988.3,-420.5,974.2,-426.1,972.5,-427,975.3],[5.6,-259,705.9,-236.3,706.7,-236.7,716.8,-259.3,716.1],[7,-301,816.5,-301.3,826.5,-291.1,826.9,-290.7,816.9],[6.7,-320.6,859.6,-299.8,860.3,-300.1,867.1,-320.8,866.4],[6.4,-302.2,829.4,-290.1,829.7,-290.4,839.8,-302.5,839.4],[6.5,-476.5,806.4,-460,811.3,-463,821.4,-479.5,816.5],[5.1,-357.1,834,-357.1,840.3,-347.9,840.3,-347.9,834],[12,-334.9,690.6,-348.6,690.3,-347.9,657.8,-317.4,658.5,-317.7,673.7,-327.4,673.5,-327.2,667.6,-338,667.4,-338.1,673.3,-334.5,673.4],[11.5,-356.4,844.1,-342.4,844.5,-341.9,829.8,-323.9,830.4,-324.3,842.4,-326.8,842.3,-327.3,856.8,-339.3,856.4,-339.1,851.5,-356.6,851],[11.7,-263.6,499.2,-235.8,499.5,-235.9,512.6,-263.8,512.3],[5.2,-579.1,996,-563.4,1001.9,-566.1,1009,-581.8,1003.2],[5.6,-961.3,1242.1,-953.7,1245.4,-956.5,1251.8,-964.1,1248.5],[4.5,-677.1,1120.9,-665.7,1125.2,-668.1,1131.6,-679.5,1127.3],[7.6,-560,1007.7,-553,1010.1,-558.9,1027.5,-565.9,1025.1],[6.7,-298.6,747.8,-288,748.1,-288.3,756.9,-298.8,756.6],[4.9,-505.5,925.4,-498.1,926.7,-501.8,947.3,-509.2,946],[7.1,-345.4,1092.2,-338.3,1094.6,-341.8,1104.6,-348.9,1102.1],[6.9,-1603.3,1444,-1593.8,1447.2,-1595.7,1452.8,-1605.2,1449.6],[5.5,-247.6,963.3,-231.5,964.4,-232.1,973.2,-248.2,972.1],[4.6,-814,1202.5,-805.5,1205.3,-809.4,1216.8,-817.9,1214],[6.9,-792.8,751.7,-783.5,755.3,-787.3,765,-796.6,761.4],[7.8,-787.1,772.6,-778.2,776.1,-782.5,786.8,-791.4,783.3],[4.6,237.6,313.2,243.4,315.5,240.6,322.4,234.9,320.1],[5.8,-702.6,1104.5,-691.5,1109.1,-696,1120,-707.1,1115.4],[5.1,-1073,1710.1,-1062.8,1713.1,-1066.9,1727.1,-1077.2,1724.1],[5.5,-208.7,685.4,-198.9,685.6,-199.2,698.5,-209,698.3],[6.4,-352.4,904.3,-335.7,904.7,-336,916.6,-352.7,916.2],[4.8,-510.9,1049.5,-500.8,1053.3,-504.7,1063.6,-514.9,1059.8],[6.1,-533.7,1047,-525.6,1049.6,-530.1,1063.3,-538.2,1060.6],[6.9,-467.9,778.3,-455.9,780.2,-457.4,789,-469.4,787.1],[7.9,-125.3,463,-105.1,470.1,-110.2,484.4,-130.3,477.3],[7,-506.2,759.4,-493.4,762.2,-497.1,778.9,-509.9,776.1],[8.8,-1766.9,1631.6,-1705.9,1653.2,-1709.9,1664.2,-1770.8,1642.5],[7.8,-240.8,600.9,-231.4,600.9,-231.4,608.7,-240.8,608.7],[4.6,-1207.5,1545.3,-1195.1,1549,-1198.4,1559.8,-1210.7,1556.1],[4.6,-437.1,743.7,-428.5,744.3,-429.3,755.5,-437.9,754.9],[7.8,-355,874.7,-342,875.1,-342.3,885.4,-355.3,885],[5.6,-972.5,1237.1,-963.1,1241.1,-966.3,1248.5,-975.7,1244.5],[6.7,-1245.8,1552.3,-1237.7,1554.8,-1240.6,1564.3,-1248.7,1561.9],[4.6,-826.8,1229.2,-814,1233.7,-817,1242.2,-829.8,1237.7],[9.3,-1702.7,1448,-1638.8,1469.8,-1642.3,1479.7,-1706.1,1457.9],[6,-802.4,820,-795.6,822.6,-799.4,832.5,-806.3,829.9],[5.1,-1084.6,2085.3,-1063.4,2090.4,-1065.9,2100.5,-1087.1,2095.4],[5,-397.6,631.7,-388.2,631.9,-388.4,641.3,-397.8,641.1],[4.9,-848.5,895.2,-837.3,898.7,-838.9,903.8,-850.1,900.3],[5.5,-595.4,1145.3,-586,1149,-589.8,1158.6,-599.2,1154.9],[7.8,-791.9,1510.7,-779.3,1515.4,-782.5,1523.9,-795.1,1519.2],[7.4,-1733.4,1539.4,-1672.2,1561.7,-1676.3,1572.9,-1737.5,1550.5],[8,-1005.9,1315.8,-999.7,1318.2,-1004.2,1329.6,-1010.5,1327.2],[6,-226.5,585.7,-207.9,586.2,-208.2,596.9,-226.8,596.3],[5.5,-497.4,923.8,-460.2,929.7,-461.2,935.8,-498.3,929.9],[6.2,-1060.4,2214.3,-1052,2217.3,-1054.4,2223.9,-1062.8,2220.9],[7.5,-1568.6,1464.5,-1558,1467.8,-1561.5,1478.6,-1572,1475.2],[6.6,-714,1128.2,-699.3,1134.1,-701.4,1139.2,-716.1,1133.3],[7.9,-581.4,960.3,-565.7,965.6,-568.6,974,-584.3,968.7],[7.7,-594.9,876.6,-571.3,884.9,-573,889.9,-596.7,881.6],[6.7,-703.5,-185.6,-693.2,-181.3,-697.1,-171.9,-707.4,-176.2],[6.4,-853.9,1527.9,-838.6,1534.1,-840.4,1538.5,-855.6,1532.3],[6.3,-938.5,1293.6,-927.6,1297.9,-932.1,1309.3,-943,1305],[7.4,-1347.4,1502.5,-1337,1505.3,-1341.1,1520.9,-1351.6,1518.1],[4.8,-389.2,856.9,-373.4,856.9,-373.4,864.5,-389.2,864.5],[5.1,-952.2,1260.9,-945.1,1263.9,-948.1,1271,-955.1,1268.1],[5.1,-699.1,949,-688.4,953.3,-695.7,971.1,-706.4,966.8],[6.5,-579.5,837.6,-559,844.6,-561.4,851.4,-581.8,844.3],[6.2,-1607.2,1697.2,-1595.4,1700.8,-1600.8,1718.2,-1612.6,1714.6],[6.8,-591.1,990.2,-580.1,994.3,-583.2,1002.6,-594.2,998.5],[5.2,-977.3,1250.5,-964.7,1255.6,-967.9,1263.4,-980.5,1258.4],[7.6,-382.3,1241.9,-371.9,1246.2,-380.9,1268,-391.4,1263.7],[5,-1591.9,1448.2,-1582.6,1451.5,-1584.5,1456.9,-1593.8,1453.6],[7.6,-809.7,1221.6,-799.6,1225.1,-802,1231.8,-812,1228.3],[7.2,-780.4,756.4,-771.7,759.8,-775.4,769.2,-784.2,765.7],[6,-636.6,1100.4,-620.7,1107.1,-624.1,1115.2,-640.1,1108.5],[4.8,-553.9,959.6,-546.7,962,-552.7,979.8,-560,977.3],[6.2,-643.3,1124,-630.1,1129.5,-633.2,1136.8,-646.4,1131.3],[6.8,-271,727.7,-261.1,727.5,-261,736,-270.8,736.2],[5.9,-273.9,871.7,-261.2,872.2,-262,892.1,-274.6,891.6],[5.1,-369.3,1112.9,-346.6,1121,-349.7,1129.4,-372.3,1121.2],[5.4,-1573.1,1403.6,-1564,1406.7,-1567.9,1418.1,-1577,1415],[5.3,-353.6,999.2,-345.3,1000.8,-348.2,1015.2,-356.5,1013.5],[6.5,-399.2,1068.8,-389.3,1072.7,-391.9,1079,-401.7,1075.1],[6.2,-805,746.9,-796,750.4,-799.5,759.4,-808.5,755.9],[6.2,-84.3,463.7,-77,466.4,-80.6,476.2,-87.9,473.5],[6.8,-1141.9,2011,-1132.2,2013.7,-1135.1,2024.3,-1144.8,2021.7],[6.7,-299.1,-279.3,-287.9,-275.5,-292.1,-263.3,-303.3,-267.2],[5.3,-1270.2,1560.6,-1251.6,1566.1,-1254.1,1574.5,-1272.7,1569],[8,-352.8,892.4,-339.7,893,-340,901.7,-353.2,901.1],[5.4,-1334.3,1509,-1323.3,1512.1,-1329.8,1534.8,-1340.8,1531.6],[6,-1120.2,2329.1,-1104.5,2332.2,-1106.8,2343.9,-1122.6,2340.8],[7.9,-1725.3,1494,-1657,1518.4,-1660.7,1528.7,-1729.1,1504.2],[7,-542.7,1031.5,-531,1035.8,-536.3,1050.2,-548,1046],[7.3,-1141.8,2308.6,-1127.9,2310.9,-1129.5,2320.7,-1143.5,2318.3],[4.9,-563,771.5,-535.6,780.9,-538,787.9,-548.1,784.4,-547.6,782.7,-564.9,776.8],[6.6,-628,1122.1,-609.7,1129.5,-612.4,1135.9,-630.6,1128.5],[7.5,-414.9,815.4,-405.6,815.7,-406,826.4,-415.3,826.1],[9.9,-1755.5,1580.8,-1689.1,1605.5,-1693.3,1616.6,-1759.7,1591.9],[6.3,-218,603.5,-209.8,603.8,-210.3,617.7,-218.6,617.4],[7.9,-478.9,754.1,-457.5,760.1,-459,765.4,-480.4,759.4],[7,-1659.2,1714.3,-1648.1,1718.2,-1654.7,1736.8,-1665.8,1733],[5.6,-243.2,910.3,-234.6,910.6,-235,924.7,-243.6,924.4],[8.1,-1593.3,1488.5,-1526.7,1511.8,-1530.3,1521.7,-1596.8,1498.4],[6.4,-832.3,755.4,-822,759.4,-824.9,766.9,-835.2,762.9],[6.1,-446.1,1209.7,-436.9,1213.5,-439.5,1219.7,-448.7,1216],[6.4,-1095.8,2111.9,-1079.1,2116.7,-1081,2122.9,-1097.7,2118],[4.9,-855.5,877.3,-848.9,879.9,-851.2,885.7,-857.8,883.2],[7.8,-912.5,1511.2,-893.7,1517.4,-895.9,1523.9,-914.6,1517.6],[8,-745.1,-95,-736.9,-91.3,-741.5,-81.1,-749.7,-84.8],[6.7,-863,1548.6,-838,1558.1,-840,1563.2,-865,1553.6],[4.6,-1009.2,1329.8,-997.5,1334,-1001.4,1344.7,-1013.1,1340.5],[7.8,-315.1,644.3,-296.9,645,-297.4,656.3,-315.5,655.6],[7,-712,978.1,-702.2,983.2,-706.8,991.9,-716.6,986.8],[7.3,-475.6,852.2,-459.3,858.3,-461.1,863.1,-477.4,857],[6.9,-1103.4,1463.3,-1088.1,1467.7,-1090.3,1475.1,-1105.5,1470.7],[6.3,-465.8,121.6,-453.1,126.4,-456.7,135.6,-469.3,130.8],[7.5,-772.5,1174.4,-762.1,1178.1,-767,1191.5,-777.3,1187.8],[7.9,-605.8,953.9,-596.6,957.3,-602.9,973.9,-612.1,970.5],[7,-559,797.4,-542.7,803.5,-544.6,808.5,-560.9,802.4],[6.9,-569.8,941.6,-553.5,947.5,-556.3,955.1,-572.6,949.3],[4.5,-427.1,730.3,-407.8,730.7,-408.1,743,-427.3,742.6],[7.2,-1494.2,1905.5,-1481.9,1908.7,-1485.3,1921.3,-1497.6,1918.2],[8,-371.1,1209.5,-359.7,1214.1,-364.4,1225.3,-375.8,1220.6],[6,-962,1256.8,-954.6,1259.8,-957.7,1267.5,-965.2,1264.5],[6.4,-834.2,888.4,-829.4,890.2,-832.1,897.3,-836.9,895.5],[6.2,-373.2,1222.8,-361.5,1227.4,-365.9,1238.5,-377.6,1234],[4.8,-547.3,753.3,-525.7,760.9,-527.2,765.2,-548.8,757.6],[5,-1059.9,2203.9,-1061.2,2212.8,-1046.7,2217.2,-1044.8,2211.2,-1051.3,2209.7,-1050.7,2205.5],[6.4,-1115.6,2173.8,-1118.3,2184,-1105.9,2187.2,-1105.1,2184.4,-1088.2,2188.8,-1086.2,2181.5],[14.7,-936.8,1578.1,-935.8,1618,-912.5,1617.4,-913.6,1577.4],[6.8,-860.6,1568.5,-864.6,1579.9,-847.1,1586,-845.1,1580.2,-855.8,1576.5,-853.8,1570.9],[17.2,-626.9,1726.1,-627.3,1717.2,-633.8,1717.6,-641.1,1721,-646.9,1726.1,-650.5,1731.9,-651.8,1738.3,-651.7,1744.6,-650,1750.3,-647.1,1755.4,-643.9,1759.2,-638.1,1762.6,-632.5,1764.1,-631.6,1760.9,-626,1762,-619.6,1760.7,-615.5,1757.7,-611.2,1752.6,-609.4,1747.3,-608.9,1741.5,-609.7,1736.2,-612.3,1731.5,-615.5,1728.5,-621.1,1726.6],[8.5,-903.3,1586.3,-878.3,1595.6,-876,1589.4,-866.4,1593,-869.6,1601.6,-866.7,1602.7,-870.2,1611.8,-876.4,1609.4,-877.2,1611.8,-884.1,1609.2,-883,1606.3,-907.4,1597.2],[7.1,-247,349.7,-240.2,352.1,-243.2,360.2,-249.9,357.8],[8,-205.3,332.8,-214.6,359.2,-224.6,355.8,-213,324.1,-193.2,330.9,-195.1,336.3],[5.1,-139.8,544.6,-139.6,561.5,-122.5,561.3,-122.6,544.4],[6.4,-264.2,378.7,-265.6,382.7,-273.3,380,-271.9,376],[6.1,-741.2,1583,-743.3,1588.8,-740.7,1589.7,-742.9,1595.8,-734.4,1598.8,-734,1597.8,-730.3,1599.1,-728,1592.9,-730,1592.1,-728.4,1587.6],[7.5,-701.3,1163.9,-706.3,1161.9,-703.5,1155,-678.1,1165.3,-680.3,1170.7,-685.3,1168.7,-686.4,1171.4,-690.8,1169.6,-689.6,1166.6,-700.6,1162.1],[5.7,-1337.7,2089.7,-1338.9,2093.6,-1341.1,2093,-1343.7,2101.6,-1331.7,2105.1,-1330.2,2099.8,-1326.7,2100.9,-1325.4,2096.6,-1329.9,2095.3,-1328.9,2092.2],[4.9,-1270.4,2231.9,-1262.2,2233.4,-1262.8,2236.7,-1249.2,2239.2,-1251.8,2253.3,-1264.6,2251,-1263.4,2244.6,-1268.2,2243.8,-1268.6,2245.7,-1272.8,2245],[4.5,-524,1364.9,-545.4,1355.7,-547.2,1359.8,-552.6,1357.4,-555.2,1363.5,-550.9,1365.4,-552,1367.9,-540.8,1372.7,-538,1366.2,-526.7,1371.1],[11.6,-1202.1,2069.9,-1215.4,2066.8,-1217.6,2075.9,-1220.3,2075.3,-1222.9,2086.3,-1206.3,2090.2,-1204.7,2083.2,-1209.4,2082.1,-1208.5,2078.2,-1204.3,2079.2],[7.6,-1014.4,1406.1,-1038.3,1396.2,-1048.3,1420.2,-1042.3,1422.6,-1039.9,1416.7,-1021.6,1424.2,-1018.6,1417.1,-1036.9,1409.6,-1035.1,1405.4,-1017.2,1412.8],[7,-675.3,1041.4,-681.7,1056.3,-684.9,1054.9,-689.1,1064.7,-679.1,1068.9,-675,1059.3,-670.7,1061.2,-667.9,1054.8,-672.1,1053,-668.4,1044.3],[5.6,-1112.8,1395.5,-1117.4,1407.3,-1108.2,1410.9,-1103.6,1399.1],[6.6,-810.6,1464.6,-797.8,1469.7,-800.2,1475.6,-813,1470.5],[5.3,-1409.3,1947,-1387.8,1953.8,-1390.1,1961.2,-1411.6,1954.3],[7.4,-368.8,1101.5,-358.9,1105.1,-362.6,1115.1,-372.5,1111.5],[6.5,-1503.6,1934.9,-1493.6,1939.4,-1498.1,1949.3,-1508.1,1944.8],[7.9,-744.7,1241.8,-736.4,1245.1,-738.9,1251.5,-747.2,1248.3],[6.2,-796.1,1407.5,-780.9,1413.4,-784.7,1422.8,-799.8,1416.9],[7.6,-626.5,1334.4,-615.1,1338.7,-618.1,1346.4,-629.4,1342.1],[7.9,-1413.2,1810.1,-1401.7,1813.6,-1408.2,1834.9,-1419.7,1831.4],[8,-662.2,1091.8,-668,1106.5,-661,1109.3,-655.2,1094.5],[7.4,-108.6,491.1,-96.6,495.1,-100.3,505.9,-112.3,501.8],[7.1,-647.6,1313.2,-625.1,1322,-628.1,1329.5,-650.6,1320.8],[5.4,-472.6,766,-456.4,769.2,-457.4,774,-473.6,770.7],[6.3,-1284.7,1694.6,-1275.3,1697,-1279.5,1713.4,-1289,1711],[6.7,-643.7,832.4,-623.5,840.2,-627.5,850.3,-647.7,842.4],[6.7,-396.6,1371.7,-385.3,1375.8,-387.4,1381.6,-398.8,1377.6],[7.5,-675.3,1462.9,-657.2,1469.6,-658.9,1474,-677,1467.4],[10.2,-478,1758.9,-450.4,1762.9,-454.4,1794.5,-481.9,1790.5],[5.6,-626.3,791,-604.3,799.2,-607.3,806.9,-629.2,798.8],[6.1,-920.5,1826.7,-909.8,1817.8,-905.1,1823.4,-915.9,1832.3],[5.7,-430.2,992.2,-421.4,994.3,-424,1005.4,-432.9,1003.3],[4.8,-671.8,1455.9,-655.9,1462.3,-657.5,1466.2,-673.4,1459.9],[5.9,-1521.7,1966.6,-1513.4,1970.2,-1516.9,1978.1,-1525.2,1974.4],[5.6,-989.2,1416.1,-983.8,1418.3,-987.5,1427.3,-992.9,1425],[4.9,-1297.6,2124.8,-1284.7,2128.4,-1286.9,2136.5,-1299.8,2132.9],[6.8,-1511.4,1915.5,-1502.1,1918.5,-1504.2,1924.6,-1513.4,1921.6],[5.7,-901.5,1448.1,-890.2,1452.4,-892.7,1458.7,-903.9,1454.3],[5.5,-713.5,1066.6,-721.1,1085.1,-713.1,1088.3,-705.6,1069.8],[6.3,-473.4,676.9,-463.9,679.5,-465.8,686.2,-475.3,683.6],[8,-1454.3,1721.1,-1442.9,1724.1,-1447.7,1742,-1459.1,1739],[6.4,-528.5,1406.9,-515.5,1411.9,-517.6,1417.1,-530.5,1412.1],[6.7,-531,641.6,-520.6,644.6,-524.7,658.6,-535.1,655.6],[6.1,-583.3,805.1,-569.9,810.3,-574,820.4,-587.3,815.2],[7.5,-1189.8,1581.4,-1177.3,1585.2,-1179.3,1591.8,-1191.8,1588.1],[6.5,-548.9,980,-543.4,981.9,-547.5,993.2,-553,991.3],[8,-744.7,1422.5,-736.2,1425.8,-739.9,1435.1,-748.4,1431.8],[5.7,-469,1610.5,-452.9,1616.7,-456.9,1627,-472.9,1620.7],[4.9,-1554.9,1972.9,-1545.6,1976.3,-1548.5,1984,-1557.8,1980.6],[5.3,-951.7,1356.1,-946.3,1358.2,-950.5,1369.2,-956,1367.2],[4.8,-1319.1,2159.4,-1313.8,2161.1,-1316.9,2170.2,-1322.2,2168.4],[7.1,-623.1,1322.8,-608.7,1328.4,-611.6,1335.8,-626,1330.2],[7.6,-957.8,1343,-948.2,1347,-951.4,1354.8,-961.1,1350.9],[5,-687.2,1087.7,-672.8,1094,-675.9,1101.2,-690.3,1094.9],[6.2,-805,1466.8,-802.7,1460.9,-795.4,1463.8,-797.8,1469.7],[7.5,-728.1,1248.6,-717.2,1252.7,-719.3,1258.1,-730.1,1254],[6,-1478.6,1742.5,-1466.9,1746.1,-1472.3,1763.8,-1484,1760.2],[7.3,-684.5,1104.1,-669.6,1110.2,-672.3,1116.8,-687.2,1110.8],[4.9,-562.1,1384.2,-541,1393,-544,1400,-565.1,1391.2],[5.2,-512.7,563.2,-501.3,567.7,-503.6,573.3,-514.9,568.9],[5.1,-586.1,796.9,-556.3,808,-558.2,813.1,-588,802.1],[6.2,-602.4,1375.9,-592.4,1379.8,-595.8,1388.4,-605.8,1384.5],[5.6,-609.4,880.7,-602.4,883.1,-606.8,895.2,-613.7,892.7],[7.9,-525.8,1469.5,-517.6,1472.7,-525.7,1492.9,-533.9,1489.7],[7.7,-1461.1,1954.2,-1450.5,1957.4,-1453,1965.7,-1463.6,1962.5],[6.3,-428.9,952.9,-422.2,952.9,-422.2,964.1,-428.9,964.1],[7.7,-1328.5,2159.2,-1322,2161.4,-1325.4,2171.5,-1332,2169.3],[7.1,-955.7,1327.8,-947.5,1331.2,-949.6,1336.2,-957.8,1332.8],[6.8,-635,1112.4,-617.1,1119.4,-619.2,1124.8,-637.1,1117.8],[8,-411.5,1304.3,-400.1,1308.9,-403.8,1318.1,-415.2,1313.5],[5.6,-1452.6,1774.2,-1447.4,1775.6,-1450,1785.1,-1455.3,1783.6],[6.9,-293.1,560.1,-281,559.7,-280.7,567.1,-292.9,567.5],[5.9,-521.9,801.8,-506.1,806.8,-508.5,814.4,-524.3,809.4],[11.6,-609.2,856.6,-581.8,865.4,-585.3,876.3,-612.7,867.5],[8,-363.9,1378.7,-350.6,1383.6,-348.6,1378.3,-343.5,1380.1,-360.7,1426.9,-379.2,1420.2],[4.8,-1286.1,2095.4,-1279.8,2097.1,-1277.9,2090.2,-1260.6,2094.9,-1264.1,2107.5,-1287.7,2101.1],[7,-1278.9,1524.9,-1263.2,1529.4,-1267.2,1543.4,-1273.3,1541.7,-1271.1,1534.2,-1280.8,1531.4],[5.1,-1435.1,1940.9,-1455,1935.6,-1458.7,1949.4,-1452.6,1951,-1450.9,1944.6,-1437.1,1948.3],[7.8,-847.1,1400.5,-865.7,1392.5,-872.5,1408,-857.6,1414.5,-853.3,1404.8,-849.7,1406.3],[5.4,-1046.2,1640.1,-1060.5,1636.1,-1063.7,1647.1,-1053.1,1650.1,-1052.4,1647.7,-1048.7,1648.7],[4.7,-489.3,1601.4,-507.5,1595,-512.5,1609.1,-507,1611,-504.4,1603.9,-491.8,1608.4],[7,-1134.8,1471.2,-1139.5,1483.3,-1137.8,1484,-1140,1489.5,-1133.3,1492,-1126.4,1474.4],[7.1,-1456,1905.5,-1463.4,1929.8,-1452.4,1933.1,-1450.4,1926.5,-1454.9,1925.2,-1449.5,1907.5],[7.4,-639.3,1209.2,-642,1217.6,-646.9,1216,-649.5,1223.7,-639.5,1226.9,-634.2,1210.9],[5.6,-447.1,1320.6,-442.5,1322.4,-440.7,1318.2,-434.6,1320.6,-438.4,1330,-449.2,1325.7],[7,-959.5,1367.4,-964.1,1380.4,-970.6,1378.2,-972.8,1384.5,-959.4,1389.2,-952.4,1369.9],[7.9,-372.8,993.3,-374.2,1005.4,-366.9,1006.2,-366.5,1002.2,-362.9,1002.6,-362,994.5],[6.7,-1101.1,1386.6,-1124.1,1377.8,-1128,1388,-1121.3,1390.6,-1119.6,1386.4,-1103.4,1392.6],[6,-945.5,1310.7,-934.6,1315.1,-940.5,1329.6,-948.4,1326.3,-945.2,1318.4,-948.1,1317.2],[5.1,-1321.1,2087.7,-1309.9,2091.3,-1313.4,2101.8,-1323,2098.7,-1320.9,2092.2,-1322.5,2091.8],[5,-375.6,1011.3,-376.3,1023,-365.2,1023.7,-364.9,1018.3,-368,1018.1,-367.7,1011.7],[10.8,-1150.8,1404,-1159,1425.4,-1128.7,1437,-1126.4,1430.9,-1150.5,1421.7,-1144.6,1406.4],[7.5,-1399.4,1920.6,-1382.8,1925.5,-1387.8,1942,-1393.8,1940.2,-1390.5,1929.3,-1401,1926.1],[5.6,-794.5,1281.3,-784.9,1284.6,-790.3,1299.8,-794.5,1298.3,-792.1,1291.6,-797.5,1289.8],[5.3,-610.9,1150.5,-625.6,1144.3,-635,1166.4,-630,1168.5,-623.1,1152.2,-613.4,1156.3],[4.6,-1327.7,2035.6,-1304.5,2042.3,-1308.8,2057.2,-1316.5,2055,-1314.8,2049,-1330.3,2044.6],[6.6,-818.2,1588.7,-799.6,1595.6,-807.3,1616,-812.9,1613.9,-809,1603.6,-822,1598.7],[4.6,-1133.8,1395.8,-1138.4,1406.8,-1122.2,1413.5,-1120.3,1409,-1126.4,1406.5,-1123.7,1400],[7.5,-1535.5,1913.5,-1517.1,1918.7,-1520.4,1930.4,-1525.8,1929,-1524.4,1924,-1537.5,1920.3],[5.5,-652.5,1045.4,-638.5,1051,-645.1,1067.4,-655.9,1063,-652.8,1055.6,-656.2,1054.2],[4.6,-409.5,1371.6,-404.2,1373.4,-402.6,1368.8,-398.2,1370.3,-403.3,1384.8,-408.4,1383.1,-407.5,1380.6,-412.1,1379],[7.1,-1288.8,2065.5,-1298.3,2096.9,-1292.9,2098.5,-1290.7,2091.4,-1286.6,2092.6,-1281.8,2077,-1285,2076.1,-1282.3,2067.4],[7.6,-917.3,1840,-907.5,1865.6,-886.5,1848.9,-894.1,1838.4,-895.9,1839.9,-908.6,1828.5,-915.1,1833.6,-912.6,1837.5],[7.8,-1016.6,1614.6,-999.6,1619.6,-1002.1,1628.1,-1000.3,1628.7,-1002,1634.3,-1012.7,1631.2,-1011.4,1627,-1019.5,1624.6],[7.5,-980.7,1631.9,-998,1625.6,-1003.3,1642,-989.2,1647.5,-987.9,1643.9,-997.4,1640.3,-996.6,1637.5,-983.9,1642.1],[6.6,-876,1359.6,-863.4,1364.4,-862.7,1362.6,-850.1,1367.4,-853.4,1376.2,-857.6,1374.6,-858.7,1377.4,-879.8,1369.3],[7.8,-695.3,1321.4,-716.7,1313.5,-718.9,1319.5,-714.2,1321.2,-714.9,1323.2,-711.8,1324.4,-710.9,1321.9,-697.3,1326.9],[8,-390.2,1145.4,-385.5,1132.9,-366.6,1140,-370.1,1149.3,-376.5,1146.9,-375.3,1143.6,-381.3,1141.4,-383.7,1147.8],[5.3,-812,1401.1,-818.1,1417,-809,1420.4,-807.1,1415.6,-802.9,1417.2,-800.8,1411.7,-808.5,1408.7,-806.4,1403.3],[10.3,-774.5,1285.9,-779.8,1283.9,-774.5,1269.5,-746.9,1279.6,-753.4,1297,-758.2,1295.3,-754.2,1284.4,-771.6,1278.1],[5.2,-383,1081.7,-387.5,1093.2,-370.3,1099.9,-366.1,1089,-371.3,1086.9,-373.2,1091.5,-378.9,1089.3,-376.8,1084.1],[8,-315,1047.7,-332.2,1042.5,-337.1,1058.5,-324.6,1062.3,-322.8,1056.4,-330,1054.3,-328.7,1050,-316.8,1053.6],[5.1,-990.9,1296.2,-966,1306.5,-968.5,1312.7,-984,1306.3,-985.2,1309.1,-991.3,1306.5,-989.5,1302.3,-992.9,1300.9],[4.9,-422.7,1309.1,-417.8,1310.9,-421.6,1321,-426.3,1319.3,-427,1321.1,-432.1,1319.2,-429.1,1311.2,-424.2,1313.1],[6.3,-393.6,1359.1,-388.8,1360.6,-387.5,1356.4,-383,1357.8,-387.7,1372.7,-393.5,1370.9,-392.5,1367.6,-396,1366.6],[5.9,-1266.9,1963,-1271.2,1978.3,-1265.9,1979.8,-1261.6,1964.5],[7.3,-1068.3,2233.5,-1069.8,2247.1,-1049.9,2250.1,-1049.2,2242.7,-1063,2240.1,-1062.3,2234.5],[4.9,-1236.4,2027.6,-1224.9,2031,-1226.3,2035.6,-1237.8,2032.2],[7.6,-1191.5,1942.6,-1195.6,1954.6,-1189.5,1956.7,-1185.4,1944.6],[6.6,-1259.3,1957.1,-1245,1959.9,-1246.2,1966.3,-1260.6,1963.5],[7.4,-446.3,2311.7,-436.7,2311.9,-436.8,2317.9,-446.5,2317.7],[5.3,-1176.1,2268.1,-1163.6,2270.4,-1165.3,2279.3,-1177.7,2277],[7.6,-1118,2268.1,-1094.4,2271.8,-1095.9,2281.5,-1107.4,2279.7,-1106.7,2275.2,-1118.9,2273.3],[5,-1080.5,2350.2,-1057.8,2353.4,-1059,2362.1,-1081.7,2359],[7.5,-1260.5,2172.3,-1250.5,2174.6,-1251.7,2179.6,-1261.6,2177.3],[7.4,-1033.4,2134.6,-1047.9,2130.1,-1050.6,2138.5,-1045,2140.2,-1043.6,2136,-1034.7,2138.8],[4.5,-1247.6,2175.3,-1237.6,2177.8,-1238.8,2182.6,-1248.8,2180.1],[7.9,-652.4,1463.6,-633,1471.2,-636.4,1479.7,-647.6,1475.3,-646.4,1472.3,-654.6,1469.1],[14.4,-440.6,1474.5,-390.7,1494.4,-396.5,1509.2,-408.3,1504.5,-414,1518.7,-419.4,1516.2,-414.8,1504.4,-447.3,1491.6],[7.8,-578.2,1349.4,-596.1,1342.4,-599,1349.8,-581.1,1356.7],[6.1,-800,1198.3,-804.3,1210.2,-794.8,1213.5,-793.1,1208.9,-797.3,1207.4,-794.6,1200.2],[6.4,-693.7,1246.2,-679.1,1251.6,-676.9,1245.8,-688.9,1241.3,-689.7,1243.4,-692.2,1242.4],[7,-516.1,989.7,-521.2,1004.8,-514.5,1006.9,-513.5,1003.9,-511.9,1004.4,-510,998.6,-512.6,997.8,-510.5,991.5],[6.1,-419.5,872.4,-406.8,873,-407.2,883.3,-419.9,882.8],[5.2,-470,1052,-461.2,1055.7,-463.8,1061.9,-472.6,1058.3],[6.2,-480.7,780,-484,791.7,-467.9,796.3,-466.3,790.8,-477.2,787.7,-475.4,781.5],[7.7,-125.6,693,-144.5,692.2,-145.7,717.6,-134.1,718.1,-133.6,705.7,-130.9,705.8,-130.7,701.3,-125.9,701.5],[6.2,-506.5,983.3,-499.5,985.7,-502.4,994.2,-509.4,991.9],[6,-431,1020.3,-419.5,1024.5,-422.5,1032.8,-434,1028.6],[7.4,-126.8,633.9,-142.7,633.5,-143,648.3,-134.5,648.5,-134.3,641.8,-127,642],[4.7,-522.8,963.5,-529.2,980.3,-521.9,983,-518.4,973.9,-515.3,975,-512.4,967.4],[6.1,-541.3,766.2,-558.4,760.3,-562.1,770.8,-552.4,774.2,-550.3,768.4,-543,770.9],[4.8,-434.4,829.4,-418.9,829.9,-419.1,836.1,-434.6,835.6],[6.3,-440.2,857.4,-420.9,858,-421.7,878.6,-427.7,878.4,-427.3,867.5,-440.6,867],[5.7,-453,1106.3,-457.5,1117.4,-445.3,1122.3,-440.8,1111.2],[7.1,-632.1,1220.9,-635.1,1229.4,-617.6,1235.6,-615.9,1231.1,-626.1,1227.4,-624.7,1223.5],[8,-494.6,1090.6,-490.5,1092.2,-488,1085.8,-481.1,1088.4,-483.2,1093.7,-478.1,1095.7,-480.8,1102.8,-496.9,1096.6],[7,-788.8,1349.9,-769.6,1357.2,-772.6,1364.7,-791.7,1357.4],[7.5,-520.6,1112,-503.5,1119,-505.9,1124.8,-523,1117.8],[6.1,-567,1393,-551.5,1399.6,-553.7,1404.7,-569.2,1398.1],[6.3,-474.5,1037.1,-456.8,1044.2,-460.3,1052.7,-477.9,1045.6],[6.2,-484.5,951.9,-458.1,954.9,-458.8,960.9,-462.8,960.4,-463.2,963.7,-482.1,961.6,-481.7,957.5,-485.1,957.2],[5.5,-526.8,1424.8,-514.8,1429.3,-516.7,1434.4,-528.8,1429.8],[5.2,-484.4,1033.1,-488.9,1044.7,-485.2,1046.2,-483.4,1041.3,-480.5,1042.4,-477.8,1035.6],[7.8,-449.6,1204.2,-479.9,1191.8,-482.8,1198.8,-472.7,1203,-474.1,1206.2,-469.1,1208.3,-467.5,1204.4,-452.3,1210.6],[4.6,-481.1,1045.9,-484,1053.6,-473.9,1057.5,-472,1052.7,-477.6,1050.6,-476.4,1047.6],[9.1,-596.1,899.2,-577.5,906.3,-580,912.9,-581.9,912.1,-586.6,924,-597.5,919.8,-593.6,909.6,-599.2,907.4],[6.9,-604.6,1318.6,-575.3,1330.9,-578.1,1337.4,-601.6,1327.6,-600.5,1325,-606.3,1322.5],[5.3,-644.6,1368.8,-648.5,1378.7,-642.5,1381,-638.7,1371.1],[5.6,-522,1157,-507.5,1162.8,-509.6,1167.9,-524.1,1162.1],[6.6,-394.8,1228.5,-412.8,1221.2,-419.2,1236.5,-410.4,1240.1,-407.5,1233.1,-398.3,1236.9],[8.7,-419.2,1203.7,-391.7,1215,-395.6,1224.4,-423.1,1213],[7.2,684.9,-581,693.9,-577.6,689.4,-565.8,680.4,-569.2],[6.3,679.4,-566.4,691,-561.4,686.4,-550.8,674.8,-555.7],[6.9,-227.5,674.7,-227.8,683.6,-235.6,683.3,-235.2,674.4],[6,-261.5,664.6,-227.1,666,-227.5,674.7,-261.8,673.3],[7,-346.1,693,-334.6,693.4,-334.8,701.4,-346.4,701.1],[7.2,-304.1,762.4,-286.9,763,-287.4,774.5,-304.6,773.9],[7.8,-350.3,919.5,-334.8,919.8,-335,929.5,-350.5,929.2],[6.6,-430,888.4,-403.3,889.7,-403.8,899.8,-430.5,898.5],[4.5,-351,959.7,-339.1,960.3,-339.7,971.6,-351.5,971.1],[6.6,-332.8,1032.3,-320.6,1036.2,-322.8,1043.2,-335.1,1039.3],[6.9,-347.7,1048.8,-338.1,1052.5,-340.6,1058.7,-350.1,1055],[6.8,-441.9,1090.9,-413.1,1102.3,-415.5,1108.2,-444.3,1096.9],[4.7,-631,1092.3,-609.1,1101.4,-611.7,1107.7,-633.6,1098.6],[6.6,-463.1,1208.9,-455.1,1212.2,-461.8,1228,-469.7,1224.7],[4.7,-507.4,1240,-483.4,1250.4,-485.7,1255.7,-509.7,1245.2],[5.4,-727.2,1190,-714,1195.1,-716.4,1201.4,-729.6,1196.2],[6.3,-744.1,1259.5,-722.1,1268.7,-724.4,1274,-746.3,1264.9],[6.3,-735,1279.5,-724.6,1283.5,-732.1,1303,-742.6,1299],[6.2,-828.3,1334.9,-812.5,1341.2,-814.9,1347.2,-830.7,1340.9],[6.4,-693.9,1385,-688.7,1387.1,-701.2,1417.9,-706.4,1415.8],[7.3,-699.7,1381.5,-695.3,1383.3,-701.3,1397.9,-705.7,1396.2],[5.6,-708.1,1378.5,-702.5,1380.7,-708,1394.7,-713.5,1392.5],[5.3,-751.9,1400.9,-726.9,1410.6,-729.2,1416.4,-754.2,1406.7],[6.5,-742.8,1413.2,-730.5,1417.9,-733,1424.3,-745.2,1419.6],[5.1,-763.1,1420.5,-749.2,1425.7,-752.1,1433.3,-766,1428.1],[7.7,-765.6,1432.8,-745.2,1440.6,-747.9,1447.5,-768.3,1439.7],[6.7,-907.8,1501.3,-902.9,1503.3,-903.9,1505.9,-908.9,1503.9],[5.3,-909.7,1494.8,-882.4,1505.8,-884.4,1510.7,-902.9,1503.3,-911.7,1499.7],[6.2,-894.2,1473.3,-895.3,1476.2,-902.7,1473.3,-901.5,1470.4],[7.1,-906.9,1462.4,-892.1,1468.1,-894.2,1473.3,-908.9,1467.5],[7.1,-825.8,1492.9,-827.8,1497.6,-833.7,1495.1,-831.8,1490.4],[4.8,-825.8,1492.9,-814.2,1497.7,-817.7,1505.9,-829.3,1501.1],[6,-774.7,1476.9,-752.6,1484.3,-754.6,1490.2,-776.7,1482.7],[5,-577.8,1566,-562.8,1571.1,-565.4,1578.7,-580.5,1573.6],[4.6,-473.9,1643.8,-464.4,1647.7,-466.9,1654,-476.5,1650.1],[4.9,-464.8,1633.3,-456.2,1636.7,-460.4,1647,-469,1643.5],[5.6,-547,1664.1,-531.9,1669.5,-536.2,1681.4,-551.3,1676],[5.9,-564.9,1686.4,-553.2,1691.4,-561.3,1710.5,-573,1705.5],[5.7,-844.4,1844.8,-826.5,1851.9,-831.6,1864.6,-849.5,1857.5],[7.1,-1055.2,2166.5,-1034.4,2175.1,-1037.6,2182.8,-1058.4,2174.1],[8,-1132.3,2267.3,-1121.5,2268.8,-1122.8,2278.7,-1133.7,2277.2],[4.6,-1125.5,2344.6,-1098.3,2349.2,-1099.5,2355.8,-1126.7,2351.2],[8,-1059.8,2324.5,-1050.2,2325.6,-1052.5,2344,-1062,2342.9],[6,-1072.8,2321.8,-1064.6,2322.5,-1065.2,2330.1,-1073.4,2329.4],[7.8,-1572,2010.9,-1555.6,2017.2,-1557.7,2022.7,-1574.1,2016.4],[5.2,-1568,1991.9,-1546.8,2000.4,-1549,2006,-1570.3,1997.5],[5.4,-983.5,1774.1,-968.1,1778.6,-970.2,1785.6,-985.5,1781.1],[6.4,-849.5,1538.4,-829.9,1546.3,-832.4,1552.3,-851.9,1544.4],[6.8,-767.6,1532.9,-757.5,1536.7,-759.9,1543.2,-770,1539.4],[7.7,-669.6,1539,-658.1,1543.5,-660.2,1548.9,-671.7,1544.4],[5.7,-589,1511.6,-576.6,1516,-579,1522.7,-591.4,1518.3],[7.6,-586.8,1490.2,-557,1504.7,-559,1508.6,-588.7,1494.1],[7.3,-340.7,1328.2,-320.9,1335.2,-324.9,1347,-345,1339.7],[5.3,-335.2,1314.5,-317.5,1321,-320.7,1332,-339.2,1325.6],[4.9,-346.9,1346.9,-327.1,1354.8,-330.6,1363.5,-350.4,1355.6],[6.8,-340.2,1365.2,-335.7,1366.9,-338,1372.7,-342.5,1370.9],[7.1,-396.6,1129.6,-389.3,1132.7,-393.9,1143.5,-401.2,1140.4],[5.6,-331.3,1119.6,-314.9,1126.2,-317.8,1133.2,-334.2,1126.6],[7,-336.8,1131.4,-326.5,1135.7,-330.7,1145.6,-341,1141.3],[5.5,-295.5,1038.7,-284.8,1042.4,-287.8,1051.1,-298.5,1047.4],[6.9,-266.9,953,-271.4,952.9,-271.2,946.6,-266.8,946.7],[5.6,-266.7,943.7,-253.6,944,-253.9,953.3,-266.9,953],[4.7,-181,830.4,-173.9,830.6,-174.3,844.2,-181.4,844],[8,-178.4,849.8,-167.3,849.9,-167.4,857.2,-178.5,857],[6.7,-165.1,782.3,-170,782.2,-169.8,776.3,-164.9,776.4],[10.2,-164.3,759.9,-143.8,760.6,-144.7,785.7,-165.2,785],[5.9,-341.7,603.9,-333.6,603.9,-333.5,616.2,-341.6,616.2],[5.9,-325.2,602.2,-318.5,602.2,-318.5,615.7,-325.2,615.7],[7.3,-370.4,629.8,-363.5,630.2,-364.4,643.7,-371.3,643.2],[4.6,-381.8,634.5,-373.5,634.8,-373.8,643.6,-382.2,643.3],[4.9,-388.5,644.3,-364.2,645.3,-364.4,650.7,-388.7,649.8],[4.7,-374.5,651.2,-362.9,652.1,-363.6,660.6,-375.2,659.7],[6.1,-379.9,665.8,-369.4,666.5,-369.7,672.1,-380.2,671.4],[5,-379.5,659.6,-362.3,660.6,-362.7,666.9,-379.9,665.8],[7.1,-520.9,699.1,-505,704.8,-507.5,711.8,-523.4,706],[7.9,-539.6,706.1,-507.6,718.5,-510,724.8,-542,712.4],[5.3,-541.5,744.1,-520.7,751.2,-522.4,756.1,-543.2,749.1],[6.6,-593.5,818,-581.1,822.5,-583.9,830.2,-596.3,825.7],[5.2,-627.3,809.2,-604.9,817.1,-607.5,824.3,-629.8,816.4],[7.6,-635.4,819.5,-623.4,823.5,-626.4,832.4,-638.4,828.3],[5,-577.4,875.7,-567.1,879.1,-568.8,884.3,-579.1,880.9],[7.9,-678.6,914.3,-670.6,917.9,-680.3,938.8,-688.3,935.2],[6.2,-661,937.1,-647.7,943.1,-652.5,953.6,-665.8,947.7],[5.2,-615.9,939.9,-608.4,943.6,-620,966.5,-627.5,962.7],[7.3,-673.3,967.4,-663.1,971.9,-667,980.5,-677.1,976],[7.5,-672,995.6,-662.9,999.9,-667.9,1010.2,-676.9,1005.9],[7.2,-423.5,904.7,-410.6,905.3,-411.1,913.8,-423.9,913.2],[7.6,-470.8,904.9,-458.6,910,-461.7,917.4,-474,912.3],[6.2,-327.5,875.2,-319.7,875.5,-320.4,891.5,-328.1,891.2],[4.8,-772,1710.2,-794.9,1702.1,-799.2,1714.1,-790.6,1717.1,-789.5,1714,-775.2,1719],[7.6,-639.9,1584.1,-621.2,1591.1,-623.7,1597.7,-642.3,1590.8],[7.6,-358.4,1231.4,-373.7,1269.2,-355.8,1276.4,-350,1262,-356.1,1259.6,-346.5,1236.1],[5.2,-266.1,954.3,-266.2,963,-257.9,963.1,-257.8,954.4],[7.4,-651.6,1429.4,-654.1,1435.8,-637.5,1442.1,-633.2,1430.8,-647,1425.6,-648.8,1430.5],[5.3,-340.7,1232,-344.6,1241.9,-335.1,1245.6,-331.2,1235.7],[4.7,-505.8,947.3,-508,961.2,-497.8,962.8,-496.5,954.8,-491.3,955.6,-489.4,943.2,-498,941.9,-499,948.3],[5,-252.7,1107.6,-242.2,1111.6,-246.3,1122.5,-256.9,1118.6],[5.9,-635.3,975.7,-641.2,988.2,-632.6,992.2,-629.2,984.8,-631.4,983.8,-629,978.6],[10.2,-767.9,958.6,-773,972.2,-762.8,976,-747.2,934.4,-753.3,932.1,-763.8,960.1],[4.6,-502.2,1424.7,-494.8,1427.5,-498.5,1437.2,-503.6,1435.3,-501.6,1430.1,-503.9,1429.2],[4.8,-494.9,1502.7,-481.3,1507.7,-487.9,1525.4,-501.5,1520.4],[4.5,-471,1148.5,-453.4,1156,-455.8,1161.4,-473.4,1154],[6.3,-551.2,1221.5,-532.5,1229.8,-535.3,1236.1,-554,1227.8],[15.5,-457.4,2284.3,-474.7,2282.1,-480.9,2302.9,-490.8,2304.6,-498.8,2318.7,-503.1,2322.2,-539.8,2320.2,-545,2312.9,-551.7,2316.9,-550.9,2328.3,-493.3,2328.3,-494.8,2344.6,-470.2,2346.5,-459.4,2342.6],[17.1,-485.9,1596.3,-475,1572.1,-428.1,1593,-439,1617.2],[10.7,-464.6,2095.4,-462.2,2097.6,-467.3,2100.5,-473.5,2099.8,-480.9,2098.1,-483.9,2099.5,-486.9,2096.4,-489.6,2091.7,-490.9,2088.1,-490.8,2082.8,-489.5,2077.8,-486.2,2072.5,-482.5,2070.1,-477.9,2075.2,-467.9,2072.9,-468,2077.6,-473.8,2079.3,-476.9,2081.7,-479.1,2087,-477.2,2093,-474.8,2096,-470.8,2097.3,-467.6,2096.9],[7.7,-420.4,2094.4,-440.6,2119.8,-449.3,2120,-448.3,2070.9,-441.6,2071.2,-441.3,2088.3,-430.4,2089.1,-427.7,2092.8,-423.6,2094.9],[16.1,-822.5,2230.8,-812.8,2241.5,-803.9,2241.7,-804.4,2270.7,-800.5,2270.7,-800.6,2274.2,-796.6,2274.3,-796.5,2270.9,-785.9,2271,-785.9,2266.2,-783.4,2266.3,-783.2,2259.4,-785.6,2259.4,-785.5,2255.3,-800.7,2255,-800.5,2240.2,-783.2,2240.5,-783.1,2232.9,-785.2,2232.8,-785.1,2230.1,-788.4,2230.1,-788.3,2223,-822.4,2222.5],[7.1,-898.4,2066.3,-897.7,2072.1,-885.6,2070.7,-886.3,2064.9],[5.7,-1159.7,1645.6,-1155.3,1647,-1154.2,1643.5,-1158.5,1642],[5.8,-1015.4,1917.8,-1012.4,1907.3,-1002.2,1910.2,-1005.2,1920.7],[6.6,-1439.3,1888.2,-1438.7,1886.1,-1434.1,1887.3,-1434.7,1889.5],[5.7,-1175.4,1965.6,-1174.7,1963.4,-1169.8,1964.9,-1170.5,1967.1],[7.8,-889.6,1215.6,-873.3,1222.4,-868.2,1210.5,-867.7,1209.4,-884.4,1202.1],[6.6,-872.1,1219.5,-865,1222,-861.2,1213,-868.2,1210.5],[6.9,-881.3,1194.5,-874.7,1197.7,-870.8,1188.5,-877.5,1185.6],[5.4,-1335.2,1951.9,-1321.3,1956.5,-1323.4,1962.7,-1337.3,1958.1],[4.6,-1339.4,1964.7,-1327.8,1968.5,-1329.8,1974.6,-1341.4,1970.8],[6.6,-1362.9,2001,-1366,2010.4,-1351.9,2015,-1349.5,2007.8,-1354,2006.3,-1353.3,2004.1],[4.6,-1659.2,1844.4,-1667.6,1869.4,-1655,1873.6,-1652.6,1866.6,-1656.3,1865.4,-1650.2,1847.4],[8.2,-1775.9,1808,-1788,1847.3,-1745.7,1860.2,-1734.9,1825.2,-1748,1821.3,-1757.1,1850.7,-1780.4,1843.7,-1769.9,1809.8],[5.6,-1473,1906.4,-1476.9,1919.1,-1462.4,1923.4,-1458.5,1910.9,-1462.4,1909.7,-1464.1,1915.3,-1468.4,1914,-1466.7,1908.4],[7.5,-1464.6,1850.6,-1471.1,1871.6,-1461.6,1874.5,-1459.6,1867.8,-1456.7,1868.7,-1452.3,1854.3],[11.3,-563.7,2153.1,-571.6,2161.7,-548.6,2182.8,-543.6,2177.5,-540.1,2180.7,-536.4,2176.7,-538.4,2174.9,-534.8,2171.1,-557,2150.7,-561.2,2155.3],[4.9,-1061.4,2344.1,-1037.8,2347.1,-1038.8,2354.9,-1062.4,2351.9],[5.2,-1064.1,2363.7,-1041.7,2366.4,-1042.6,2373.4,-1065,2370.7],[5.6,-976.5,2366.6,-979.4,2379.5,-970.6,2381.5,-967.7,2368.6],[5.3,-944.1,2407.8,-930.1,2411.2,-933.5,2425.1,-947.5,2421.7],[7.4,-1371.2,2178.6,-1376,2192.8,-1364.7,2196.6,-1359.9,2182.4],[6.3,-1477.8,2064.1,-1465.3,2068.1,-1468,2076.4,-1480.5,2072.4],[7.7,-1481.2,2055.9,-1497.6,2051.1,-1500.1,2059.4,-1488.8,2062.7,-1488.1,2060.5,-1483,2062],[5.1,-1412.1,1959.8,-1400.5,1963.3,-1403.4,1972.9,-1415,1969.4],[11.4,-1409.4,1986.1,-1391.1,1992.1,-1387.8,1982.1,-1379.8,1984.7,-1385.8,2003.1,-1412.2,1994.5],[6,-1379,1922.6,-1385.3,1942.7,-1376.4,1945.5,-1374.8,1940.1,-1376.5,1939.6,-1371.9,1924.9],[5.2,-1406.9,1743.2,-1411.1,1757,-1406.2,1758.5,-1407.5,1762.8,-1402.1,1764.4,-1400.9,1760.3,-1395.9,1761.8,-1391.7,1747.7,-1395.4,1746.6,-1394.7,1744.3,-1402.5,1742,-1403.2,1744.3],[9.3,-1393.4,1600,-1404,1633.8,-1397.4,1635.8,-1391.2,1616,-1383.8,1618.2,-1380.2,1606.6,-1389.2,1603.8,-1388.5,1601.5],[4.6,-1266.2,1518.2,-1268.1,1524.3,-1259.3,1527,-1255.6,1515.3,-1261.9,1513.3,-1263.7,1519],[7.9,-1026.3,1429.2,-1013,1434.6,-1019.1,1449.6,-1026.9,1446.4,-1024.2,1439.9,-1029.8,1437.6],[4.8,-996.6,1424.5,-979.4,1431.2,-984.2,1443.2,-997.1,1438.2,-994.4,1431.5,-998.7,1429.8],[10.5,-1054.9,1418.2,-1061.5,1435.7,-1032,1446.8,-1029.4,1440.1,-1052.1,1431.6,-1048,1420.8],[4.8,-1003.6,1348.8,-984.7,1356.2,-987.3,1362.6,-1006.1,1355.2],[5,-1726.8,1831.3,-1732.4,1848.8,-1725.8,1850.9,-1720.2,1833.4],[5.3,-1734,1855.9,-1724.5,1858.9,-1727.4,1867.6,-1736.8,1864.5],[7.8,-1673.7,1836.4,-1675.6,1840,-1678.4,1838.5,-1687.1,1855.3,-1683.2,1857.3,-1687.3,1865.3,-1676.6,1870.8,-1673.9,1865.7,-1677,1864.1,-1673.6,1857.6,-1673.4,1850.4,-1670.5,1844.8,-1670.9,1841.7,-1669.3,1838.6],[6.7,-997.6,2151.7,-975.7,2163,-980.8,2172.6,-985.3,2170.3,-984.6,2168.9,-996.7,2162.7,-997.5,2164.3,-1002.8,2161.6],[7,967.1,-882.2,950.2,-888,946.4,-877.1,959.7,-872.5,961,-876.3,964.6,-875],[6.8,-579,1152,-587.5,1173.2,-577.3,1177.2,-568.8,1156.1],[10.2,-921.6,1199.8,-924.4,1206.7,-941.4,1199.8,-944.4,1207.3,-927,1214.4,-930.4,1222.6,-958.8,1211.1,-949.6,1188.5],[7.1,-706.6,1192.9,-688.2,1200.1,-691,1207.3,-709.4,1200],[4.8,-665.6,873.4,-671.4,886.3,-660,891.4,-654.2,878.5],[6.7,-803,856.2,-807.3,867.3,-798.4,870.7,-797,867.1,-781.6,873,-778.7,865.5],[7,-308,938,-308.3,952.7,-296.4,952.9,-296.1,938.2],[7.8,-249.6,740.5,-250.2,756.4,-233.8,757,-233.3,741],[7.4,697.7,-390,691.4,-371.8,696.1,-370.1,696.8,-372.2,710.5,-367.4,716.2,-383.6],[7.1,853.3,-428.7,844.4,-404.4,857.1,-399.8,866,-424.1],[10.4,338.2,-132,332.2,-116,361.8,-104.9,367.1,-118.7,352.3,-124.2,353.2,-126.4],[4.8,385.5,-59.9,381.5,-50,391.4,-46,395.4,-56],[5.6,442,25.7,432.6,48.8,438.8,51.2,443.7,39.1,453.2,42.8,456,35.9,450.5,33.7,452.1,29.7],[5.9,236.7,293.9,226.8,312.6,234.5,316.6,244.4,297.9],[6.6,265.5,217,275,221.1,274.1,223.4,280.7,226.2,276.1,237,259.9,230.1],[9.5,-316.8,286.7,-325.8,311.5,-315,315.4,-305.9,290.7],[5.5,-142.9,403.3,-146.9,414.2,-134.1,418.8,-130.1,407.9],[5.5,-171.6,383.4,-177.6,381.3,-173.5,369.6,-153.6,376.7,-157.7,388.3,-162.6,386.6,-161.3,382.8,-170.2,379.6],[5.4,-178.6,385.8,-182.1,394.9,-171.9,398.8,-168.4,389.7],[5.6,-375.6,392.2,-382.4,409.5,-371.9,413.6,-365.1,396.3],[6.5,-81.5,509.1,-85,519,-75.7,522.2,-72.2,512.4],[5.3,-420.4,576,-401,576,-401,583.2,-420.4,583.2],[4.8,-432.9,2252.5,-440.6,2251.9,-440.9,2257.2,-444.4,2257.2,-444.2,2262.1,-441,2262.1,-440.9,2268.2,-431.8,2268],[5.6,-1033.7,2226.7,-1036.5,2234.1,-1021.3,2239.8,-1018.5,2232.4],[8,-1232.8,2179.5,-1235.1,2189.2,-1227.5,2191,-1226.6,2187.5,-1211.5,2191.1,-1210,2184.8],[7.7,-1325.3,2123,-1329.8,2136.9,-1318.4,2140.4,-1314,2126.5],[7.1,-1099.4,1737.9,-1105.7,1761,-1093.5,1764.3,-1087.2,1741.2],[6.7,-1046.5,1549,-1049.7,1559.6,-1043.3,1561.5,-1044.4,1565.2,-1035.9,1567.7,-1031.6,1553.4],[4.7,-1096.1,1570.6,-1076.3,1576.8,-1080.6,1590.3,-1100.4,1584.2],[5.5,-1110.4,1589.2,-1079.6,1597.5,-1082.1,1606.4,-1112.8,1598.1],[7,-1012.6,1355.6,-1020.6,1373.5,-1007.2,1379.4,-1004.6,1373.5,-1009.7,1371.3,-1004.4,1359.3],[5.4,-646.4,1027.3,-652.1,1040.7,-637.3,1046.9,-631.6,1033.5],[7.1,-659.4,1021,-664.9,1035.8,-653.9,1039.9,-648.4,1025.1],[8,-548.1,1069.1,-552.9,1082.6,-541.3,1086.6,-536.5,1073.1],[9.2,-435,1065.9,-418.7,1072.2,-426.5,1091.9,-443.5,1085.3,-440.7,1078.2,-431.4,1081.8,-429.3,1076.5,-437.8,1073.2],[5.7,-393.8,1035.1,-398.7,1047.7,-391.3,1050.5,-386.4,1038],[10,286,42.5,258.1,31.5,263.3,18.6,291.2,29.7],[10,253.5,126.9,220.1,115.1,215.1,129,248.5,140.8],[4.6,-832.9,1068.4,-821.1,1073,-825,1082.8,-836.8,1078.2],[8.6,-818,1027.6,-823.2,1040.5,-819.9,1041.9,-821.6,1046.2,-815.8,1048.5,-814.3,1044.6,-807.9,1047.1,-800.1,1027.7,-811.7,1023.2,-813.6,1028.1],[7,-898.2,980.6,-901.1,988.1,-890.3,992.3,-889.5,990.4,-869.4,998.3,-867.2,992.6],[7.3,-991.5,1605.9,-995.6,1622.2,-975.3,1630.8,-970.7,1618.2,-981.3,1613.8,-980.6,1609.6],[6.1,-1184,1707.3,-1189.2,1725.3,-1177.3,1728.6,-1172.2,1710.7],[6,-1161.5,1739.6,-1163.5,1745.7,-1149.5,1749.7,-1144.4,1732.4],[6.3,-1091.6,1711.5,-1094.5,1721.2,-1081.7,1724.9,-1077.2,1709.5,-1085.3,1707.1],[5,-1491.1,2088.7,-1493.4,2097.2,-1477.3,2101.5,-1475,2093],[5.3,-550.7,104.3,-535.3,110.2,-539.9,122,-555.3,116.1],[5.4,-213.4,149.7,-199.6,154.9,-204.2,166.9,-218,161.7],[7.8,-226.8,181.1,-234.6,200.6,-219.9,206.4,-217.1,199.4,-227.1,195.5,-222.1,182.9],[5.7,-279.1,172.1,-283,181.5,-276,184.3,-272.2,174.9],[4.6,-282.9,1202,-286.4,1216,-274.4,1218.1,-264.3,1200.5,-271.5,1195.8,-276.8,1204.3],[9.8,530,-203.5,566.5,-189.9,560.3,-173.7,523.8,-187.4],[9.9,-607,1613.4,-612.5,1629.1,-584.9,1638.7,-579.4,1623.1],[5.1,-613.9,1591.4,-601.1,1596,-604.4,1604.8,-617.2,1600.1],[7.8,-892,1814.1,-896.7,1824,-882.7,1835.3,-872.8,1824.8],[6.2,-1142.4,1733.1,-1147,1748.9,-1135.2,1752.3,-1130.6,1736.5],[8.9,-1028.9,1630.2,-1032.7,1643.1,-1040.8,1640.7,-1043.6,1650.2,-1027.9,1654.7,-1025.8,1647.3,-1024.1,1647.8,-1022.9,1643.9,-1018,1645.3,-1014.8,1634.3],[7.8,-731.8,1216.8,-738.7,1235,-732.2,1237.5,-730.8,1234,-724.7,1236.3,-721,1226.4,-704.2,1232.6,-702.3,1227.7],[7.2,-647.1,1134.5,-649.4,1140.1,-645.6,1141.6,-647.2,1145.5,-641.3,1147.9,-640.1,1144.8,-635.5,1146.7,-632.9,1140.3],[10.8,-754.2,878.5,-762.4,897.6,-749.1,903.3,-740.8,884.2],[6.9,-774.2,919.8,-760,926.1,-763.4,933.6,-777.6,927.3],[4.8,-253.4,893.3,-253.7,905.5,-236.9,905.9,-236.5,893.7],[10.4,310.8,129.1,302.8,147.7,331.1,159.6,333.5,154.1,338.3,156.2,343.9,143.1],[11.9,461.8,-296,486.1,-287.2,479.3,-268.7,455,-277.6],[5.4,-1358.3,1840.8,-1362.4,1854.8,-1350.7,1858.2,-1346.6,1844.3],[4.6,-1382.8,1866.2,-1388.4,1885.4,-1376.7,1888.8,-1371,1869.6],[11.3,-361.7,1431.1,-375.3,1466.3,-387.8,1461.5,-374.2,1426.3],[4.9,-521.2,133,-503.6,140.3,-509.1,153.5,-526.8,146.2],[5.3,-276.3,1096.9,-280.1,1106.5,-295.1,1100.6,-291.2,1091],[9.8,837.5,-525.8,829.1,-502.6,840.1,-498.6,841.5,-502.4,844.1,-501.5,849.3,-515.7,846.3,-516.8,848.2,-521.9],[8.7,-865.9,1818.9,-851.8,1805.6,-882.5,1789.4,-890.4,1804.3],[6.6,-991.6,1067.1,-999,1085.4,-989.5,1089.2,-982.1,1070.9],[6,-1016.3,1055.7,-1005.4,1059.7,-1007.5,1065.8,-1018.7,1062.1],[6.8,-1095.7,1093.6,-1098.2,1099.5,-1094.3,1101.1,-1091.8,1095.2],[5.8,-1180.6,1038.2,-1169.6,1042.1,-1173.2,1051.9,-1184.2,1047.9],[5.6,-1273.7,1019.3,-1277.8,1028.7,-1272.8,1030.9,-1268.7,1021.5],[4.8,-1124.9,902.7,-1132.1,921,-1122.9,924.6,-1115.8,906.1],[5.1,-1047.3,1009.4,-1039.4,1012.5,-1041.9,1018.9,-1049.8,1015.8],[6,-948.7,1081.4,-956.6,1101.6,-948.9,1104.6,-941,1084.4],[5.7,-939.8,1084.1,-932,1086.9,-934,1092.2,-941.8,1089.4],[5.9,-856,1113.5,-849.5,1116.2,-852,1122.2,-858.5,1119.6],[6.2,-844.8,1115.3,-848.6,1123.9,-841.6,1126.9,-837.9,1118.3],[7.1,-859.5,1121.1,-852.8,1123.8,-855.2,1129.8,-861.9,1127],[5,-862.2,1128.7,-855.6,1131.5,-858.2,1137.6,-864.8,1134.9],[7.4,-865.7,1136.6,-859,1139.3,-861.3,1145.1,-868,1142.5],[6.7,-823.1,1220.5,-811.8,1224.6,-814.3,1231.2,-825.6,1227.1],[6.4,-786.5,1202,-791.6,1214.9,-786.1,1217.1,-781,1204.1],[5.4,-716.2,1240.5,-719.8,1249.7,-710.8,1253.2,-707.2,1244],[7.7,-685.1,1228.7,-661.4,1237.3,-667.9,1254.9,-675.6,1252.1,-672,1242.2,-687.9,1236.4],[7.8,-681.8,1220,-656.5,1229.8,-659.5,1237.5,-684.9,1227.7],[5.3,-659.6,1253.9,-647.7,1258.3,-650.4,1265.4,-662.3,1261],[11.9,-712.4,1298.7,-675.6,1312.2,-679.7,1323.3,-716.5,1309.8],[5.2,-673.7,1401.5,-663.2,1405.5,-659.1,1394.8,-653.6,1396.8,-660,1413.6,-676,1407.6],[6.6,-652.8,1398.1,-661,1418.6,-647.9,1423.8,-646.6,1420.4,-642.2,1422.1,-639.7,1415.7,-649.8,1411.7,-645.5,1401],[5.1,-634.3,1404.9,-642,1424.6,-634.9,1427.3,-627.2,1407.6],[5.4,-689.5,1322.8,-664.6,1332.3,-671,1349,-676.5,1346.8,-672.9,1337.4,-692.3,1330],[9.9,-662.3,1337.7,-632.1,1349.5,-637.1,1362.3,-667.3,1350.5],[11.9,-632.1,1367.1,-607.3,1376.6,-610.8,1385.4,-616.7,1383.2,-619.7,1391,-627,1388.2,-623.9,1380.1,-635.4,1375.7],[7.7,-693.9,1354.7,-696.3,1360.9,-688.2,1364,-685.7,1357.9],[4.5,-788.7,1374.1,-763.2,1384.1,-766.5,1392.5,-792.1,1382.5],[7.3,-772.5,1374.5,-762.5,1378.6,-764.1,1382.6,-774.1,1378.5],[6.3,-742.9,1441.8,-722.5,1448.7,-724.9,1455.7,-745.3,1448.7],[7.1,-765.6,1442.6,-747.9,1449.1,-750.3,1455.6,-768,1449],[8.1,-745.9,1450,-711.9,1462.3,-715.5,1472.2,-749.5,1459.5],[9,-828.8,1444.6,-832.4,1453.4,-835.7,1452.1,-839.8,1462.1,-823.7,1468.6,-816,1449.8],[6.8,-861.9,1420.5,-870.1,1438.9,-864.2,1441.5,-856,1423.1],[7.1,-866.1,1345.5,-850.2,1351.6,-854.6,1363,-870.5,1357],[7.6,-848.1,1352.4,-837.5,1356,-841.1,1366.4,-846,1364.7,-845.4,1362.9,-851.1,1361],[4.6,-840,1341.9,-843.9,1351.6,-838.1,1353.8,-834.2,1344.2],[6.7,-876.7,1375.5,-867.9,1379,-868.5,1380.5,-856.9,1385.1,-855.2,1380.9,-846.7,1384.3,-851.2,1395.2,-880,1383.6],[5.9,-844.2,1390.6,-832.2,1396,-834.8,1401.7,-846.8,1396.3],[8.5,-599.5,1472.3,-567.4,1485.3,-571,1493.9,-603,1480.9],[5.9,-549.8,1403.4,-554.2,1414.9,-537.5,1421.3,-533.1,1409.7],[8,-595.3,1332.2,-578,1338.8,-581.1,1346.9,-598.4,1340.4],[5.6,-819.4,917.7,-801.1,924.9,-805.6,936.1,-810.2,934.3,-811.1,936.7,-820.7,933,-819.9,931,-824,929.4],[5.3,-947.1,817,-935.7,821.5,-938.9,829.5,-950.3,825],[6.1,-992.2,904.6,-999.6,922.4,-986.3,927.8,-982.2,917.9,-985.5,916.6,-982.2,908.6],[4.6,-823.9,822.5,-810,827.6,-812.1,833.2,-825.9,828],[7.3,-909,873.6,-911.5,879.4,-905.3,881.6,-903.1,875.9],[4.7,-857.2,751.8,-868.1,779,-860.4,782,-855.9,770.7,-858.2,769.8,-851.9,753.9],[7,-846.5,751.2,-850.4,761.1,-843.3,763.9,-839.3,753.9],[4.7,-816.8,786.5,-820,794,-818.5,794.6,-819.6,797,-810.7,800.7,-806.5,790.8],[9.3,-619.6,841,-624.2,853.9,-613.5,857.6,-611.9,853,-594.6,859.1,-591.7,850.8],[7.1,-524.3,817.1,-511.9,821.3,-514.2,828,-526.6,823.8],[5.1,-608.3,745.7,-589.5,752.9,-592.8,761.4,-611.6,754.2],[6.5,-482.4,735,-484.9,749,-457.4,753.9,-456.2,747.4,-477.1,743.7,-475.7,736.1],[6.4,-482.2,706.5,-485.8,716.2,-474,720.5,-470.4,710.8],[6.7,-424.2,657,-400,657.5,-400.2,668.3,-406.5,668.1,-406.4,665.8,-424.3,665.5],[5.4,-257.2,601.6,-243.7,601.8,-243.9,613.9,-253.1,613.7,-253.1,609.9,-257.3,609.9],[6.8,-229,604.1,-229.1,613.2,-224.8,613.3,-224.9,617.5,-219.6,617.6,-219.4,604.2],[5.4,-204.4,603,-204.6,617.2,-191.2,617.4,-191,603.2],[5.7,-154.4,635.1,-154.8,648.3,-145.9,648.6,-145.7,642.6,-147.7,642.5,-147.5,635.3],[7.2,-123.9,600.5,-109.9,600.4,-109.9,610.4,-123.8,610.4],[4.6,-228.9,761.7,-212.5,762.2,-212.9,774.7,-229.3,774.2],[4.9,-158.4,734.8,-158.6,739.1,-160.7,739,-161.3,754.2,-147.8,754.8,-146.9,735.3],[6.3,-308.3,844.2,-288,844.5,-288.2,857.1,-308.5,856.8],[4.5,-668,1187.9,-657.3,1192.1,-654.8,1185.8,-649.2,1188,-653.9,1199.8,-670.2,1193.4],[6.5,-699.1,1179.1,-685,1184,-686.7,1188.8,-689.9,1187.6,-690.8,1189.8,-701.5,1186],[6.8,-646.8,1189.3,-651.2,1201.2,-646.1,1203.1,-641.6,1191.2],[7.5,-634.2,1153.5,-652.8,1146.3,-657.9,1159.4,-650.5,1162.2,-648.7,1157.4,-651.3,1156.4,-650,1153,-646.5,1154.3,-647.2,1156.3,-644,1157.5,-643.3,1155.7,-636.1,1158.4],[6.6,-774.6,1101.2,-763.5,1105.7,-766.2,1112.3,-777.3,1107.7],[5.2,-730.3,1132.2,-733.7,1140.1,-718.2,1146.8,-716.2,1142.1,-726.4,1137.7,-725,1134.5],[6.6,-738.3,1186.9,-741.4,1196.3,-739.9,1196.8,-741,1200.4,-735.5,1202.2,-734.4,1198.9,-732.9,1199.4,-729.7,1189.6],[7.8,-595.5,1095.1,-587.2,1098.5,-583.9,1090.8,-575.5,1094.3,-581.7,1109.1,-589.5,1105.9,-589.2,1105,-598.1,1101.3],[6.9,-488.1,969.9,-477.8,973.4,-481.3,983.4,-491.5,979.9],[7.6,-576.8,951.5,-556.2,958.7,-558.8,966,-579.4,958.8],[5.6,-599.9,923.9,-603.6,932.9,-593.1,937.1,-591.4,933.1,-588.6,934.3,-586.5,929.3],[4.8,-683.8,953.1,-693.5,974,-684,978.4,-681.2,972.3,-685.5,970.3,-678.6,955.5],[6.9,-654.2,969.2,-661.9,986.9,-653,990.8,-650.5,985.1,-654.2,983.5,-648.9,971.5],[5.5,-641.7,974.8,-645.9,985,-648.4,984,-651.4,991.3,-644.7,994,-637.6,976.4],[6.9,-599.6,1013,-574.8,1022.8,-577.4,1029.5,-602.3,1019.7],[5.9,-641.2,995.8,-628.3,1001.4,-633.5,1013.3,-646.4,1007.7],[4.5,-649.6,1012.8,-626.9,1022.4,-629.6,1028.7,-652.3,1019.1],[9.8,-351.6,267.1,-357.8,284.1,-332.2,293.4,-327.8,281.3,-332.8,279.5,-330.9,274.6],[11.8,-369.4,224.5,-353.6,229.9,-354.5,232.5,-348.7,234.5,-347.9,232.2,-344.7,233.2,-348.6,245.2,-373.8,236.5],[5.8,-274.6,161.1,-278.5,170.5,-271.5,173.3,-267.7,163.9],[6.6,-285.5,159.3,-287.8,165.1,-289.7,164.4,-291,167.5,-284.5,170.1,-280.8,161.2],[10.3,-300.3,384.1,-311.2,414.4,-293.2,420.7,-288.8,408.4,-296.6,405.7,-290.2,387.7],[5.2,-242.5,410.8,-251.3,434.3,-243.9,437,-235.1,413.5],[11.9,-122.6,485.2,-129.8,505.6,-122.6,508.1,-124.5,513.6,-118.9,515.6,-109.7,489.8],[5,-271.6,340.5,-281.1,366.3,-273.9,368.9,-269.3,356.5,-266.9,357.4,-262,344],[5.4,-390.4,376.9,-380.8,380.9,-384,388.5,-393.6,384.5],[5.1,-446.4,428,-451.6,442.4,-447,444,-443.7,435,-439.5,436.5,-437.6,431.1],[6.6,-473.2,509.7,-476.3,517.1,-473.1,518.4,-474.9,522.6,-467.7,525.6,-462.9,513.9],[5.2,-473.7,490.7,-464.3,494.4,-467.3,501.6,-476.6,497.9],[8.7,-486.5,559.3,-489.9,568.6,-477.7,573,-476.6,570,-473.3,571.2,-472.8,569.7,-457.5,575.3,-454.8,568,-478.1,559.6,-478.5,560.7,-482.6,559.3,-483.1,560.5],[8.2,-561.7,655.2,-564.5,662.4,-550.1,667.9,-548.6,664.1,-533.2,670,-535.1,675,-526.3,678.3,-521.6,666.2,-548.3,656,-549.7,659.8],[5.6,-525.3,686.3,-527.7,692.6,-512.4,698.3,-511.5,695.9,-513.6,695.2,-513.1,693.7,-515.2,692.9,-514.4,690.8,-499.7,696.1,-497.8,691,-520.2,682.8,-522,687.5],[7.7,-531,718.5,-514.4,724.8,-516.3,729.6,-532.8,723.3],[7.2,-433.2,793.5,-433.5,801.7,-429.2,801.8,-429.3,803.7,-420.9,804,-420.8,800.7,-415.2,800.9,-414.9,794.4,-420.8,794.2,-420.7,791.7,-429.6,791.4,-429.6,793.6],[6,-437.1,818.3,-423.4,818.8,-423.7,827.9,-437.4,827.5],[5.7,-386.7,829.5,-370.1,830.1,-370.4,837.3,-387,836.6],[4.8,-399.7,814.9,-399.9,822.6,-392.7,822.7,-392.5,815],[4.7,-473.5,837.1,-470.1,837.9,-469.2,834.2,-458.1,836.9,-460.2,845.4,-474.7,842],[6.8,-483,843.5,-485.3,855.3,-479.4,856.4,-477.2,844.6],[6,-502.6,877.4,-505.1,884,-488.5,890.2,-486,883.5],[6.9,-516.3,874.7,-521.3,887.4,-513.5,890.4,-511.7,885.7,-508.5,886.9,-505.4,878.9],[4.8,-566.2,824.3,-568.5,829.8,-553.4,836.1,-551.1,830.6],[5.1,-534.8,836.6,-537.5,844.1,-524.2,848.8,-522.3,843.4,-527.6,841.5,-526.9,839.4],[7.5,-601,799.4,-603.2,805.2,-595.1,808.3,-596.8,812.7,-588.6,815.8,-584.7,805.7],[5.4,-539.6,855.5,-522.9,861.3,-525.1,867.4,-536.9,863.3,-536.5,862.1,-541.4,860.4],[5,-582.4,851.1,-585.3,859.9,-580.1,861.5,-579.3,858.9,-564.2,863.9,-562.2,857.7],[5.3,-538.5,848.2,-540.2,852.6,-523.6,858.9,-520.8,851.6,-529.6,848.2,-530.7,851.1],[9.6,-417.7,936.7,-402.6,936.7,-402.8,967,-418.6,966.9,-418.6,958.9,-412.8,959,-412.7,945.7,-417.7,945.6],[7.7,-410,1022.4,-398.3,1027,-400,1032.1,-412.8,1028],[6.9,-432.3,1055.1,-403.5,1066.2,-405.8,1072.1,-434.5,1061],[11.8,-336,1269.5,-345.3,1294.2,-337.2,1304.9,-316.8,1312.2,-314.8,1306.8,-333.8,1300,-339.1,1292.8,-331.1,1271.3],[6.8,-320.6,1282.2,-324.7,1295.7,-312.9,1299.3,-308.8,1285.7],[6.7,-574.1,1275.4,-577,1283.1,-567.3,1286.7,-566.2,1283.9,-555,1288.1,-553.2,1283.3],[5.9,-618.4,1272.2,-610.3,1275.4,-612.9,1282.5,-621.3,1278.6],[5,-706.3,1336.6,-686,1344.4,-689.4,1353.1,-693,1351.6,-691.7,1348.3,-699.2,1345.4,-700,1347.3,-704.4,1345.6,-703.6,1343.6,-708.4,1341.8],[7.1,-696.6,1422.4,-703.2,1440.3,-699.4,1441.7,-700,1443.4,-696,1444.8,-694.4,1440.5,-697.3,1439.4,-693.3,1428.7,-689.8,1429.9,-690.5,1432,-687.2,1433.2,-684.9,1426.7],[5.3,-1507.8,1489.9,-1511.8,1500.6,-1503.4,1503.7,-1499.4,1493],[5.6,-1488.1,1474.6,-1492.9,1488,-1482.7,1491.6,-1477.9,1478.2],[5.4,-1474.4,1477.5,-1479.3,1492.2,-1470.4,1495.1,-1465.6,1480.4],[4.8,-1463,1483.7,-1467.5,1495.9,-1457.3,1499.7,-1452.8,1487.5],[5.6,-1469,1498.7,-1473.2,1510.7,-1463.5,1514.1,-1459.2,1502.1],[4.6,-1493.9,1489.8,-1499.4,1505.1,-1496.6,1506.1,-1497.6,1508.7,-1489.9,1511.5,-1483.4,1493.5],[7.9,-1432.1,1511.1,-1437.3,1526,-1427.4,1529.4,-1422.2,1514.5],[5.7,-1414.1,1498.5,-1410.2,1499.9,-1409.4,1497.7,-1401.4,1500.6,-1404.8,1509.7,-1416.6,1505.4],[5.1,-1559.3,1443.7,-1564,1456.5,-1555.3,1459.7,-1550.6,1446.9],[7.9,-1451.4,1448.8,-1456.2,1461.1,-1445.9,1465.1,-1441.1,1452.8],[7.3,-1439.4,1434.9,-1433,1437.2,-1432.7,1436.2,-1423.3,1439.5,-1423.6,1440.6,-1416.6,1443.1,-1420.8,1454.9,-1443.7,1446.8],[5.6,-1398,1459.7,-1385.5,1464,-1389,1474,-1401.5,1469.7],[7,-1439.1,1491.8,-1443.3,1502.8,-1436.6,1505.3,-1436,1503.7,-1433.4,1504.6,-1430.9,1497.9,-1433.2,1497,-1432.2,1494.4],[7.4,-1449.3,1481.1,-1442.2,1483.9,-1444.3,1489.5,-1451.5,1487.1],[6,-1542.8,1472.9,-1547.6,1485.9,-1543.2,1487.5,-1542.8,1486.6,-1537,1488.7,-1532.5,1476.7],[8,-1579.1,1460.2,-1569.9,1463.5,-1573.4,1473,-1582.5,1469.7],[5.9,-1518.3,1481.4,-1523.9,1496.2,-1518.3,1498.3,-1517.4,1495.8,-1514.5,1496.9,-1509.8,1484.6],[7.9,-1538.5,1393.8,-1525.8,1398.7,-1531.8,1414.2,-1539,1411.5,-1535.3,1402.1,-1540.9,1400],[7,-1526.3,1402.1,-1531.1,1415.1,-1521.1,1418.8,-1516.3,1405.8],[5.6,-1548.1,1412.4,-1553.9,1426.9,-1544.6,1430.5,-1538.8,1416],[4.7,-1536.1,1416,-1540,1426.9,-1535.3,1428.5,-1536.3,1431.3,-1530.2,1433.5,-1525.3,1419.8],[5.6,-1565.2,1387.4,-1570.1,1401.1,-1561.3,1404.2,-1558,1395.1,-1559.4,1394.6,-1557.8,1390.1],[7.4,-1519.2,1353.8,-1525.7,1370.1,-1516.3,1373.8,-1509.8,1357.5],[7.2,-1352.9,1378.1,-1358.1,1390.8,-1350.4,1393.9,-1345.2,1381.2],[7.5,-1081.2,1244,-1085.5,1254.2,-1076.6,1257.9,-1072.3,1247.7],[4.9,-1023.1,1270.1,-1025.2,1275,-1026.4,1274.5,-1030.4,1283.9,-1019.2,1288.6,-1015.1,1278.9,-1018.3,1277.6,-1016.3,1272.9],[4.6,-1002.5,1277.3,-991.1,1282.1,-1000.2,1303.6,-1011.9,1298.7,-1009.3,1292.6,-1004.2,1294.7,-1000.1,1285,-1004.9,1282.9],[4.7,-733,733.9,-737.7,744.5,-728.5,748.4,-723.8,737.9],[9.4,-477.9,162.6,-485.8,182.6,-471.7,188.2,-463.7,168.1],[8.9,-77.2,408,-89.1,439,-80.1,442.4,-79.6,441.2,-70.1,444.8,-66.3,435.1,-75.6,431.5,-71.6,421,-61.1,425,-57.5,415.5],[7.8,-194.7,423.1,-204.2,450.1,-195.7,453.1,-186.2,426],[5.7,-153,435.9,-158.8,451.6,-151.8,454.2,-146,438.4],[7.7,-116.4,443.7,-121.4,456.6,-117.2,458.3,-114.2,450.6,-112.7,451.2,-110.6,445.9],[8,-343.5,528.2,-327.7,528.6,-327.8,533.1,-325.3,533.2,-325.5,539.6,-343.8,539.1],[6.2,-395.4,675.1,-384.5,675.5,-382.4,678.5,-382.7,685,-395.8,684.4],[11.6,-194.6,778.9,-230.2,778.1,-230.5,788.8,-231.8,788.7,-232.4,812.8,-222.7,813,-222.1,786.8,-202.1,787.2,-202.2,791.4,-194.9,791.5],[6.3,-174.7,786,-160.3,786.1,-160.4,797.7,-174.8,797.6],[8.9,-176.8,691.9,-147.3,692.7,-147.8,711.2,-164.8,710.7,-164.7,707.4,-177.2,707.1],[6.1,-160,652.6,-160.5,665.2,-157.1,665.3,-157.3,669.9,-147.7,670.3,-147.1,656.8,-150.6,656.7,-150.5,653],[7.1,-230.3,645.9,-193.1,646.7,-193.2,653.7,-230.4,652.9],[6.2,-55.6,553,-58.2,560.5,-54.8,561.6,-57,564.9,-51.3,570.1,-44.7,561.5,-46.7,560,-45.4,556.4],[7.1,-66.1,649,-66.6,656,-58.1,656.6,-57.9,653.6,-55.9,653.8,-55.7,649.9,-53.7,650,-53.4,645.7,-62.3,645,-62.6,649.2],[7.5,-1506.7,2058.9,-1497.2,2061.8,-1499.6,2069.3,-1509.1,2066.4],[7.9,-1561.6,2036.3,-1564.4,2044.9,-1555.4,2047.8,-1552.6,2039.2],[7.4,-1471.6,2037.8,-1479.4,2035.7,-1483.2,2049,-1477.3,2050.4,-1475,2042.2,-1472.8,2042.6],[5.3,-1406.5,1999.8,-1396.9,2002.7,-1399.2,2010.5,-1408.9,2007.6],[6.4,-1424.9,1992,-1417.7,1994.3,-1419.6,2000.9,-1427.2,1998.8],[6.7,-1358.7,1963.4,-1349.9,1967.3,-1348.9,1965,-1342.1,1968,-1346.6,1978,-1362.1,1971.2],[7.5,-1374.3,1943,-1377.5,1952.5,-1371.1,1954.7,-1368.1,1944.2],[5.4,-1303.8,1960.9,-1306.6,1970.6,-1294.8,1974,-1292,1964.3],[6.9,-1259.7,1966.5,-1262.7,1978.4,-1257.1,1979.9,-1253.9,1967.9],[5.4,-1220.5,1969.3,-1224.6,1984.3,-1218,1986,-1216.7,1980.9,-1214.8,1981.4,-1212.1,1971.5],[5.1,-1259.1,1875.6,-1264.7,1894,-1250.5,1898.2,-1246.7,1885.6,-1253.9,1883.4,-1252.2,1877.6],[7.6,-1345,1846.4,-1348.8,1859.4,-1336.1,1863.1,-1332.3,1850],[4.9,-1330.4,1850.6,-1333.5,1861.7,-1326.3,1863.7,-1323.2,1852.5],[5.1,-1311.2,1838.6,-1314.3,1849.5,-1306.1,1851.8,-1305.5,1849.6,-1303.1,1850.3,-1301.1,1843,-1302.9,1842.5,-1302.5,1841],[6.1,-1303.2,1867.2,-1289.8,1870.9,-1291.6,1877.3,-1304.9,1873.6],[5.1,-1285.9,1810.3,-1289.7,1824.2,-1278.2,1827.2,-1274.5,1813.3],[6.9,-1353,1760.2,-1357.6,1776.1,-1346.4,1779.3,-1341.8,1763.4],[6.5,-1358.3,1781.8,-1363.9,1802.2,-1354.3,1804.8,-1348.7,1784.4],[6.7,-1211.8,1834.8,-1213.6,1841,-1217.8,1839.8,-1221.4,1852.2,-1207.6,1856.2,-1203.8,1843.5,-1207.5,1842.4,-1205.8,1836.6],[5.3,-1265.4,1740.1,-1254.9,1742.9,-1250.4,1726.1,-1260.9,1723.2],[5.7,-1319.7,1706.9,-1325.1,1724.5,-1315.8,1727.3,-1310.5,1709.7]],green:[[-999.6,1499.2,-994.7,1481.5,-917.8,1292.4,-896.6,1237.9,-858.8,1251.7,-887.7,1324.6,-947.1,1478.2,-950.6,1493.6,-954.2,1520.9,-965.4,1520.1,-963.9,1510.5],[-800.7,2048.7,-814.1,2035.4,-821.6,2030.1,-833.5,2037.2,-847.5,2052,-851.7,2064.1,-852.1,2082.7,-848.1,2119,-847.6,2152.7,-851.3,2161.6,-860.4,2167.6,-861.6,2151.7,-862.6,2075.2,-862.1,2063.1,-858.2,2049.6,-701.4,1716.5,-673.7,1726.7,-662,1701.4,-629.7,1712.8,-648.4,1718.9,-654.9,1726.6,-659.9,1737.3,-658.6,1748.2,-649.9,1766.6,-643.2,1771.9,-610,1766.3,-640.2,1871.4,-645.1,1877.2,-689.9,1898.1,-795.8,2000.2,-799.2,2006,-801.3,2025.2,-789.1,2042.5,-798.5,2049.4],[-1027.3,1919.8,-996.3,1934.8,-993.1,1939.3,-994.2,1941.8,-1016.3,1959.8,-1034.4,1972.6,-1031.1,1936.5],[-780.9,2054.5,-777.7,2055.8,-765.3,2067.5,-742.7,2092.6,-785.2,2106.6,-784.3,2086.4,-789.7,2086.1,-795.6,2085.8,-795.2,2079,-793,2068.5,-793.2,2062.6],[-837.6,2533.5,-831.5,2543.7,-604.8,2548.9,-596.7,2550.8,-527.4,2551.7,-459.7,2493,-455.3,2412.5,-580.7,2410.3,-685.3,2406.6,-827.7,2404.6],[-863.5,1640.9,-867.9,1653.9,-906.7,1641.1,-902.3,1628.1],[-444.9,2209.6,-404.5,2213.4,-392.7,2210.5,-399.7,2269.9,-446.8,2270.2,-446.9,2219.5],[112.1,85.8,132.2,92.9,140.5,96.5,145,99.8,148.4,103.7,151.4,109.4,153.8,117.1,153.6,125.2,143.8,174.5,142.4,176.3,139.8,177,137.4,176.3,126.1,206.5,70.5,187],[30.6,-83.5,33.8,-85.8,39.8,-93.9,53.8,-130.7,-53.4,-168.1,-58.1,-168.2,-59.6,-167.4,-61.3,-164.2,-60.7,-162.4,8.8,-89.4,17.4,-83.6,24.3,-82.3],[219.7,5.6,223.9,-6.5,233.9,-10.2,235.8,2.7],[19.6,-61.2,10.4,-72.2,8.9,-69.7,8.9,-64.5,12.8,-61,15.3,-60.4],[-129.2,-56.4,-128.5,-75.1,-126.9,-85.9,-122.1,-104.8,-115,-120.4,-110.5,-121.5,-106.7,-124.7,-17.2,-91.6,-12.1,-88,-8.8,-81.9,-7.3,-73.8,-8.2,-68.3,-11.3,-62.6,-16.7,-57.6,-31.1,-49.8,-46.7,-44.1,-62.5,-39.7,-78.1,-36.2,-95,-33.7,-112.9,-32.4,-118,-34.2,-122.2,-41,-128.8,-44.7],[-104.9,-129.5,-106.7,-135.5,-104,-139.6,-97.2,-148.6,-90.1,-155.8,-80.2,-163.4,-75.5,-162.1,-14.9,-98.8,-14.8,-97.1,-16.3,-96.7],[52,-102.9,60.9,-127,100.4,-113.6,101.6,-112.2,100.9,-110.5,81.3,-107.9,54.5,-100.6,52.4,-101],[173.1,99.3,176.2,85,153.2,92],[171.8,226.5,177.8,167.3,186.4,122.6,194.8,97.5,205.3,74.8,216.4,54.5,233,26.9,262.4,-9.5,271.5,-6.1],[-30.6,132,-.5,45.7,42.3,61,7.3,145.8],[122.5,-113.7,118.6,-118.4,136.6,-113.3],[-38.7,64.4,-41.1,62.1,-42.4,58.5,-42.4,54.6,-7.9,-42.1,-2.1,-50.4,1.6,-52.2,7.5,-52.7,12.9,-50.8,18.3,-45.8,19.9,-41.7,20,-36.9,-15,64.8,-17.3,68.6,-21,70.4,-24.1,70.3],[1.9,38.8,39.1,-67.6,133.2,-36.2,135,-41.7,42.6,-72.5,43.6,-76.1,51.5,-80.6,73.7,-88.7,81.7,-90,102.8,-91.2,135.1,-85.7,146.2,-81,159.7,-71.9,173.7,-60.6,182,-50,190.5,-35.7,195.5,-22.1,201.2,6.2,201,19.8,198.4,33.5,192.9,48.7,187,59.2,178.9,68.2,170.2,74.5,158.8,79.8,146.9,83.5,134.9,84.1,124,82.1],[61,-150.4,66.7,-165.7,64.1,-172.1,-17,-199.6,-20,-204.3,-10.8,-226.9,-15.5,-236.1,-152.3,-285,-157.3,-281.3,-158.7,-277.9,-151.9,-282.9,-112.2,-269,-94.5,-259.4,-84.2,-251.1,-78.7,-245.2,-69.7,-229.6,-67.3,-222.4,-64.6,-203.7,-63.2,-198.6,-60.4,-194.4],[232.1,-40.3,226.7,-53.2,218.5,-67,218.3,-69.2,220,-71.1,246.9,-84.3,249.7,-84.6,254.8,-80.5,262,-70.9,265.3,-64.7,269.2,-52.3,268.8,-40.8,266,-29.9,263.2,-29.4],[106.2,-124.1,103.1,-128.7,89.6,-129.8],[245.5,.3,263.3,-22.8,262.7,-24,236.6,-33.2,235.3,-32.8,235,-31.2,238.8,-15.7,241.1,-.4,243.3,1.1],[207.8,39.4,217.1,12,233.3,9.2,216.7,39.6],[-124.3,-130.9,-123.8,-126.9,-122.4,-124.4,-130,-107.5,-132.7,-98.6,-136.8,-75.8,-137.1,-44.9,-142.7,-42.4,-145.6,-39.7,-148.6,-34.4,-149.3,-30.5,-148.6,-24.5,-145.7,-19.3,-139.3,-14.6,-131.4,-13.5,-128.8,-10.3,-124.7,-1.9,-112.9,17.8,-102.9,30.6,-93.4,40.7,-81.8,50.5,-65.5,61.6,-51.9,68.1,-26.6,78.3,-24.5,80.2,-22.6,83.5,-22.6,85.9,-26.3,97.2,-96.6,72.8,-94.2,66.7,-281.2,-2.4,-171.9,-247.5,-105.1,-223.8,-97,-219.6,-90.8,-214.5,-86.7,-205.6,-84.8,-196.7,-83.5,-179.1,-81.6,-173.5,-95.7,-162,-103.3,-154.1,-113.8,-139.8,-118.9,-138.8,-122.7,-135.4,-172.3,-153.7,-173.9,-149.3],[156.9,207.3,158.6,206.2,159.8,202.4,157.5,199.1,153.5,198.8,150.8,201.8,151.4,205.7,154.9,207.6],[213.3,-75.4,216.4,-75.1,239.9,-87.6,239.6,-89.9,238.2,-90.6,220,-94.3,199.1,-96.6,197.1,-95.1,197.4,-92.7],[36,-142.9,30.9,-147.9,49.2,-141.5],[279.3,-26.2,304,-85.6,79.3,-166.9,73.2,-163.4,67.5,-147.7,186.6,-104.9,230.8,-99.7,238.2,-98.1,252.6,-91.4,256.9,-88.5,263.5,-81.4,272.2,-67,276.3,-53.4,276.7,-46.4,273.2,-28.6],[-54.4,54.9,-51.6,52.7,-48.6,47,-19.6,-34.5,-18.9,-37.5,-20.4,-41.6,-25.5,-43,-28.7,-42.4,-44,-36.8,-76.6,-28.5,-109.4,-24.7,-115.3,-24,-118.8,-22.5,-120.3,-21,-121.3,-17.3,-120.9,-13.5,-117,-5,-106.1,13.1,-96.2,25.6,-87.7,34.6,-76.5,44.2,-61.4,54.4,-57.9,55.4],[83,75.3,78.7,87.5,65.7,82.9,70,70.8]],trees:[]};function Wh(e,t){let[n,r]=Uh.origin;return xu(r+e/Uh.kx,n-t/Uh.kz)}var Gh=[5196872,4670527,5722958,4341563,4933444,3881528],Kh=[4138527,4729117,3613212,4992548,2829617,3289910];function qh(){return new Xr({uniforms:{uTime:{value:0}},vertexShader:`
      attribute vec3 color; attribute vec3 aWin; attribute float aSeed;
      varying vec3 vCol; varying vec3 vWin; varying float vSeed;
      void main(){ vCol = color; vWin = aWin; vSeed = aSeed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
      uniform float uTime; varying vec3 vCol; varying vec3 vWin; varying float vSeed;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main(){
        vec3 c = vCol;
        if (vWin.z > .5) {
          // ferestre: o grilă de 3,2 × 2,9 m; ~30% aprinse, cald; parterul are vitrine mai late
          vec2 cell = vec2(vWin.x / 3.2, (vWin.y - .4) / 2.9);
          vec2 f = fract(cell), id = floor(cell);
          float ground = step(cell.y, 1.);
          float win = step(.24 - ground * .14, f.x) * step(f.x, .76 + ground * .14) * step(.28, f.y) * step(f.y, .8) * step(0., cell.y);
          float r = h(id + vSeed * 17.3);
          float lit = step(.7, r) * (.85 + .15 * sin(uTime * (.2 + r) + r * 40.));
          vec3 warm = mix(vec3(1., .66, .32), vec3(.98, .86, .66), h(id + 3.7));
          c = mix(c, c * .5 + vec3(.012, .016, .024), win);
          c += win * lit * warm * .9;
          // lumina străzii pe soclu
          c += vec3(.16, .1, .04) * exp(-vWin.y * 1.4) * .5;
        }
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`})}function Jh(e){let t=[],n=[],r=[],i=[],a=[],o=new G,s=Mu(11),c=0;for(let l of Uh.buildings){let u=Math.max(3.2,Math.min(40,l[0]||6)),d=[];for(let e=1;e+1<l.length;e+=2)d.push(Wh(l[e],l[e+1]));if(d.length>3&&d[0][0]===d[d.length-1][0]&&d[0][1]===d[d.length-1][1]&&d.pop(),d.length<3)continue;let f=d.reduce((e,t)=>e+t[0],0)/d.length,p=d.reduce((e,t)=>e+t[1],0)/d.length;if(e(f,p))continue;let m=0;for(let e=0;e<d.length;e++){let[t,n]=d[e],[r,i]=d[(e+1)%d.length];m+=t*i-r*n}let h=m>0,g=s(),_=new G(Gh[Math.floor(g*Gh.length)]),v=new G(Kh[Math.floor(s()*Kh.length)]),y=0;for(let e=0;e<d.length;e++){let s=d[e],l=d[(e+1)%d.length],f=Math.hypot(l[0]-s[0],l[1]-s[1]);if(f<.2)continue;let p=(l[1]-s[1])/f,m=-(l[0]-s[0])/f;h||(p=-p,m=-m);let v=.42+.75*Math.max(0,p*Bu.x+m*Bu.z)+.08*Math.max(0,-m);o.copy(_).multiplyScalar(v),t.push(s[0],0,s[1],l[0],0,l[1],l[0],u,l[1],s[0],u,s[1]);for(let e=0;e<4;e++)n.push(o.r,o.g,o.b);r.push(y,0,1,y+f,0,1,y+f,u,1,y,u,1),i.push(g,g,g,g),h?a.push(c,c+2,c+1,c,c+3,c+2):a.push(c,c+1,c+2,c,c+2,c+3),c+=4,y+=f}let b=(e,s,l,u)=>{let d=s[0]-e[0],f=s[1]-e[1],p=s[2]-e[2],m=l[0]-e[0],h=l[1]-e[1],_=l[2]-e[2],v=f*_-p*h,y=p*m-d*_,b=d*h-f*m,x=Math.hypot(v,y,b)||1;v/=x,y/=x,b/=x;let S=s,C=l;y<0&&(S=l,C=s,v=-v,y=-y,b=-b);let w=.32+.78*Math.max(0,v*Bu.x+y*Bu.y+b*Bu.z);o.copy(u).multiplyScalar(w);for(let a of[e,S,C])t.push(a[0],a[1],a[2]),n.push(o.r,o.g,o.b),r.push(0,0,0),i.push(g);a.push(c,c+1,c+2),c+=3},x=(e,t,n,r,i)=>{b(e,t,n,i),b(e,n,r,i)},S=0;for(let e=0;e<d.length;e++){let[t,n]=d[e],[r,i]=d[(e+1)%d.length];S+=(t*i-r*n)/2}S=Math.abs(S);let C=u<=13&&S<650;if(C&&d.length===4){let[e,t,n,r]=d,i=Math.hypot(t[0]-e[0],t[1]-e[1]),a=Math.hypot(n[0]-t[0],n[1]-t[1]),[o,s,c,l]=i>=a?[e,t,n,r]:[t,n,r,e],f=Math.min(4.2,Math.min(i,a)*.38),p=(e,t)=>[(e[0]+t[0])/2,u+f,(e[1]+t[1])/2],m=p(l,o),h=p(s,c),g=e=>[e[0],u,e[1]];x(g(o),g(s),h,m,v),x(g(c),g(l),m,h,v),b(g(s),g(c),h,_),b(g(l),g(o),m,_)}else if(C&&d.length<=10){let e=[f,u+Math.min(4,Math.sqrt(S)*.3),p];for(let t=0;t<d.length;t++){let n=d[t],r=d[(t+1)%d.length];b([n[0],u,n[1]],[r[0],u,r[1]],e,v)}}else{let e=ro.triangulateShape(d.map(e=>new V(e[0],e[1])),[]);o.copy(v).multiplyScalar(.55+.6*Bu.y);let s=c;for(let e of d)t.push(e[0],u,e[1]),n.push(o.r,o.g,o.b),r.push(0,0,0),i.push(g),c++;for(let t of e){let[e,n,r]=t,i=d[n][0]-d[e][0],o=d[n][1]-d[e][1],c=d[r][0]-d[e][0],l=d[r][1]-d[e][1];o*c-i*l>0?a.push(s+e,s+n,s+r):a.push(s+e,s+r,s+n)}}}let l=new Or;l.setAttribute(`position`,new K(t,3)),l.setAttribute(`color`,new K(n,3)),l.setAttribute(`aWin`,new K(r,3)),l.setAttribute(`aSeed`,new K(i,1)),l.setIndex(a),l.computeBoundingSphere();let u=qh(),d=new q(l,u);return d.matrixAutoUpdate=!1,{mesh:d,mat:u}}function Yh(e,t=[]){let n=Mu(23),r=[],i=()=>{let e=n();return e<.3?`pine`:e<.75?`round`:`tall`};for(let t of Uh.green){let a=[];for(let e=0;e+1<t.length;e+=2)a.push(Wh(t[e],t[e+1]));let o=a.map(e=>e[0]),s=a.map(e=>e[1]),c=Math.min(...o),l=Math.max(...o),u=Math.min(...s),d=Math.max(...s);for(let t=u;t<d;t+=12)for(let o=c;o<l;o+=12){let s=o+(n()-.5)*12*.9,c=t+(n()-.5)*12*.9;if(Au(s,c,a)&&!e(s,c)){if(r.length>1400)break;r.push([s,c,i()])}}}for(let[e,n]of t)r.push([e,n,i()]);let a=Gp(r,23);return a.traverse(e=>e.frustumCulled=!1),a}function Xh(){let e=t.slice(0,t.length-3).map(([e,t])=>xu(e,t)),n=new po(new wa(t.slice(0,t.length-1).map(([e,t])=>xu(e,t)).map(e=>new V(e[0],e[1])))),r=n.attributes.position;for(let e=0;e<r.count;e++)r.setXYZ(e,r.getX(e),.02,r.getY(e));n.computeBoundingSphere();let i=new Xr({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform float uTime; varying vec2 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){
        // valuri lungi dinspre larg și sclipiri mici care apar și se sting
        vec2 q = vP * .045 + vec2(uTime * .05, -uTime * .02);
        float w = n(q) * .6 + n(q * 2.7 + 3.1) * .4;
        float sp = smoothstep(.86, 1., n(vP * .32 + vec2(uTime * .6, uTime * .25))) * smoothstep(.45, .75, w);
        float band = .5 + .5 * sin(vP.x * .012 - vP.y * .02 + uTime * .3);
        float a = sp * (.35 + .65 * band) * .55 + w * .03;
        gl_FragColor = vec4(vec3(.78, .84, .9) * a, a);
        #include <colorspace_fragment>
      }`}),a=new q(n,i);a.renderOrder=-10,a.frustumCulled=!1;let o=[],s=[],c=[],l=0;for(let t=0;t<e.length;t++){let n=e[Math.max(0,t-1)],r=e[Math.min(e.length-1,t+1)],i=r[0]-n[0],a=r[1]-n[1],u=Math.hypot(i,a)||1,d=a/u,f=-i/u;d<0&&(d=-d,f=-f),t>0&&(l+=Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));let[p,m]=e[t];if(o.push(p-d*1.5,.03,m-f*1.5,p+d*16,.03,m+f*16),s.push(l,0,l,1),t>0){let e=t*2;c.push(e-2,e-1,e,e-1,e+1,e)}}let u=new Or;u.setAttribute(`position`,new K(o,3)),u.setAttribute(`uv`,new K(s,2)),u.setIndex(c);let d=new Xr({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform float uTime; varying vec2 vUv;
      void main(){
        float t = uTime * .22 + sin(vUv.x * .013) * 1.7;
        float wave = fract(t);
        float edge = 1. - smoothstep(0., .08, abs(vUv.y - wave * .85));
        float shore = 1. - smoothstep(0., .25, vUv.y);
        float brk = .55 + .45 * sin(vUv.x * .09 + uTime * .7) * sin(vUv.x * .031 - uTime * .4);
        float a = (edge * (1. - wave) * .5 + shore * .22) * brk;
        gl_FragColor = vec4(vec3(.85, .9, .95) * a, a);
        #include <colorspace_fragment>
      }`}),f=new q(u,d);f.renderOrder=-9,f.frustumCulled=!1;let p=new J;return p.add(a,f),{group:p,mats:[i,d]}}function Zh(e){let t=new J;if(e.length<3)return t;let n=e[0],r=e[1],i=0;for(let t of e)for(let a of e){let e=(t[0]-a[0])**2+(t[1]-a[1])**2;e>i&&(i=e,n=t,r=a)}let a=Math.sqrt(i),o=(n[0]+r[0])/2,s=(n[1]+r[1])/2,c=Math.atan2(r[0]-n[0],r[1]-n[1]),l=(r[0]-n[0])/a,u=(r[1]-n[1])/a,d=0;for(let t of e)d=Math.max(d,Math.abs((t[0]-o)*u-(t[1]-s)*l)*2);d=Math.max(8,Math.min(d,a*.2));let f=new _o({color:5911590}),p=new _o({color:2826524}),m=new _o({color:8088156}),h=new wa;h.moveTo(-a/2,-d/2),h.lineTo(a/2-d*.9,-d/2),h.quadraticCurveTo(a/2,-d*.1,a/2+d*.2,0),h.quadraticCurveTo(a/2,d*.1,a/2-d*.9,d/2),h.lineTo(-a/2,d/2),h.lineTo(-a/2,-d/2);let g=new q(new oo(h,{depth:7,bevelEnabled:!1}).rotateX(-Math.PI/2).translate(0,-2.2,0),f),_=new J;_.add(g);let v=new q(new Hr(a*.86,.4,d*.84),p);v.position.set(-a*.02,4.9,0),_.add(v);let y=new q(new Hr(a*.16,7,d*.7),m);y.position.set(-a*.34,8.2,0),y.rotation.z=.12,_.add(y);let b=new q(new ga(1.4,1.7,7,10),p);b.position.set(-a*.24,10.5,0),b.rotation.z=-.25,_.add(b);for(let e of[-.05,.22]){let t=new q(new ga(.35,.45,13,6),p);t.position.set(a*e,11,0),t.rotation.z=.18,_.add(t)}return _.rotation.set(.11,0,.035),_.rotation.order=`YXZ`,_.rotation.y=c-Math.PI/2,_.position.set(o,0,s),t.add(_),t.traverse(e=>{e.frustumCulled=!1,e.updateMatrix(),e.matrixAutoUpdate=!1}),t}function Qh(e){let t=new J,n=new J,r=e.length;if(!r)return{top:t,ground:n};let i=pu([new ga(.09,.13,7.6,6).translate(0,3.8,0),new Hr(.08,.08,1.7).translate(0,7.45,.8)]),a=new Hr(.34,.12,.72).translate(0,7.36,1.55),o=new _i(i,Hu(3816512),r),s=new _i(a,Wu(0xffd7a0,1.1),r),c=new _i(new fo(1,1).rotateX(-Math.PI/2),$h(0xffc58a,.12),r),l=new W,u=new Wt,d=new U(0,1,0),f=Mu(29);e.forEach(([e,t,n],r)=>{u.setFromAxisAngle(d,n),l.compose(new U(e,0,t),u,new U(1,.92+f()*.16,1)),o.setMatrixAt(r,l),s.setMatrixAt(r,l);let i=15+f()*5;l.compose(new U(e+Math.sin(n)*1.6,.15,t+Math.cos(n)*1.6),u,new U(i,1,i)),c.setMatrixAt(r,l)});for(let e of[o,s,c])e.frustumCulled=!1,e.instanceMatrix.needsUpdate=!0;return c.renderOrder=8,t.add(o,s),n.add(c),{top:t,ground:n}}function $h(e,t){return new Xr({transparent:!0,depthWrite:!1,depthTest:!1,blending:2,premultipliedAlpha:!0,uniforms:{uCol:{value:new G(e)},uK:{value:t}},vertexShader:`varying vec2 vUv;
      void main(){ vUv = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uCol; uniform float uK; varying vec2 vUv;
      void main(){
        float r = length(vUv);
        float a = uK * pow(max(0., 1. - r), 2.2);
        gl_FragColor = vec4(uCol * a, a);
        #include <colorspace_fragment>
      }`})}var eg=()=>matchMedia(`(max-width: 767.98px)`).matches,tg=()=>eg()?50:1e3/30,ng=()=>eg()?9e3:24e3,rg=()=>new Promise(e=>setTimeout(e,0)),ig=`3d-oprit`;function ag(e){e.updateMatrixWorld(!0);let t=e.matrixWorld.clone().invert(),n=new Map,r=[],i=new Set;e.traverse(e=>{e.userData.animated&&e.traverse(e=>i.add(e))}),e.traverse(e=>{let a=e;if(!a.isMesh||a.isInstancedMesh||i.has(a))return;let o=a.material;if(Array.isArray(o)||o.isShaderMaterial||o.transparent)return;let s=a.geometry.clone(),c=[`position`,`normal`,`uv`,...o.vertexColors?[`color`]:[]];for(let e of Object.keys(s.attributes))c.includes(e)||s.deleteAttribute(e);s.applyMatrix4(new W().multiplyMatrices(t,a.matrixWorld));let l=`${o.uuid}|${Object.keys(s.attributes).sort().join(`,`)}|${+!!s.index}`;n.has(l)||n.set(l,{mat:o,list:[]}),n.get(l).list.push(s),r.push(a)});for(let e of r)e.parent?.remove(e);for(let{mat:t,list:r}of n.values()){let n=pu(r,!1);if(r.forEach(e=>e.dispose()),!n)continue;let i=new q(n,t);i.matrixAutoUpdate=!1,i.frustumCulled=!1,e.add(i)}}function og(e){e.traverse(e=>{let t=e.material;t&&!Array.isArray(t)&&t.blending===2&&(t.premultipliedAlpha=!0),e.frustumCulled=!1})}async function sg(e,n,r){let i=async()=>{if(await rg(),r())throw Error(ig)},a={uTime:{value:0},uBeat:{value:0},uDrop:{value:0},uCam:{value:new U(0,400,400)}},o=new Zr,s=new si,c=new si;s.matrixWorldAutoUpdate=!1,c.matrixWorldAutoUpdate=!1,c.add(new Bo(9280184,2760728,2.1));let l=new qo(0xc9d6ff,2.4);l.position.copy(Bu).multiplyScalar(500),c.add(l,l.target);let[u,d]=xu(ed.lon,ed.lat),f=111195.08/111320,p=111195.08/110574,m=(e,t)=>[(e-u)/f,(t-d)/p],h=Object.values(n.zones).map(e=>e.poly.map(([e,t])=>Ou(e,t))),g=t.map(([e,t])=>xu(e,t)),_=(e,t)=>{let[n,r]=m(e,t);return Au(n,r,td)||nd.some(e=>Au(n,r,e))||h.some(n=>Au(e,t,n))||Au(e,t,g)},v=$u(n),y=Xh();s.add(y.group,v),og(s);let b=Jh(_),x=Yh(_);await i();let S=em(a);await i();let C=kh(a);await i();for(let e of[S.ground,S.top,C.ground,C.top])e.position.set(u,0,d),e.scale.set(f,1,p),e.updateMatrix();for(let e of[S.ground,C.ground])e.traverse(e=>{let t=e.material;t&&!Array.isArray(t)&&(t.depthTest=!1,t.depthWrite=!1)});s.add(S.ground,C.ground),og(s),ag(S.top),ag(C.top),await i();let w=Xu(n,a,[...S.footprints,...C.footprints].map(([e,t,n])=>{let[r,i]=Pu(u+e*f,d+t*p);return{x:r,y:i,r:n/Du}}),Bh(n),Vh(n),ng());await i();let T=Rh(a),E=Zh(rd.map(([e,t])=>[u+e*f,d+t*p])),D=[];for(let e=0;e+2<Hh.length;e+=3)D.push([u+Hh[e]*f,d+Hh[e+1]*p,Hh[e+2]]);let O=Qh(D);s.add(O.ground),c.add(b.mesh,x,E,O.top,S.top,C.top,w.mesh,T.group),og(c),s.updateMatrixWorld(!0);let k=null,ee=!0,A=0,te=()=>{!A&&ee&&(A=window.setTimeout(()=>{A=0,e.triggerRepaint()},tg()))},j=!0,M=performance.now(),N=M,P=new W,ne=new W().set(bu,0,0,yu.x,0,0,bu,yu.y,0,bu,0,yu.z,0,0,0,1),re=new W,F=new zt,ie=t=>k||(k=new fu({canvas:e.getCanvas(),context:t,antialias:!0}),k.autoClear=!1,k.outputColorSpace=Ie,k),ae=e=>{P.fromArray(e.defaultProjectionData.mainMatrix).multiply(ne),o.projectionMatrix.copy(P),o.projectionMatrixInverse.copy(P).invert(),re.copy(P).invert(),F.set(0,0,1,0).applyMatrix4(re),Math.abs(F.w)>1e-9&&a.uCam.value.set(F.x/F.w,F.y/F.w,F.z/F.w)};return{ground:{id:`bp3d-ground`,type:`custom`,renderingMode:`2d`,render(e,t){if(!ee)return;let n=ie(e);ae(t),n.resetState(),n.render(s,o)}},top:{id:`bp3d-top`,type:`custom`,renderingMode:`3d`,render(e,t){if(!ee)return;let n=ie(e),r=performance.now(),i=Math.min(.1,(r-M)/1e3);M=r;let s=(r-N)/1e3;a.uTime.value=s,a.uBeat.value=Math.max(0,Math.sin(s*13.19))**3,b.mat.uniforms.uTime.value=s;for(let e of y.mats)e.uniforms.uTime.value=s;let l=Math.floor(s*126/60/4);a.uDrop.value=+(l%24>=16),S.update(s,a.uBeat.value,l,a.uDrop.value),C.update(s,a.uBeat.value,l,a.uDrop.value),T.update(s,i),w.tick(i),w.mesh.visible=j,ae(t),n.resetState(),n.clearDepth(),c.updateMatrixWorld(),n.render(c,o),te()}},setVisible(t){ee=t,e.triggerRepaint()},setCrowd(e,t){w.set(e),j=t},setRoutes(e,t,n,r){T.set(e,t,n,r);let i=e.find(e=>e.kind===`go`);w.route(i?i.pts.map(e=>Ou(e[0],e[1])):null)},dispose(){window.clearTimeout(A),A=0;let e=new Set;for(let t of[c,s])t.traverse(t=>{let n=t;n.geometry&&!e.has(n.geometry)&&(e.add(n.geometry),n.geometry.dispose());let r=n.material;r&&!Array.isArray(r)&&!e.has(r)&&(e.add(r),r.dispose())});k?.dispose(),k=null}}}export{sg as createEngine};